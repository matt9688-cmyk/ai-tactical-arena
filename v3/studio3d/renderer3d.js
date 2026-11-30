import {
  COLS,
  FOCUS_LABELS,
  MATCH_DURATION_SEC,
  RELAY_RADIUS,
  ROWS,
  STANCE_LABELS,
  TICK_RATE,
  UNIT_SPECS,
  colRowToGrid,
} from '../src/constants.js';
import { EMBEDDED_MESH_ASSETS } from '../../v2/vendor/meshAssets.js';
import { decodeBase64Glb } from './glbLoader.js';

export const STUDIO3D_W = 1920;
export const STUDIO3D_H = 1080;
const TOP_H = 84;
const BOT_H = 116;
const SIDE_W = 420;
const VIEW_W = STUDIO3D_W - SIDE_W; // 1500
const VIEW_H = STUDIO3D_H - TOP_H - BOT_H; // 880

function rawTerrainHeight(terrain) {
  if (terrain === 'high' || terrain === 'turret') return 0.65;
  if (terrain === 'river' || terrain === 'bridge') return -0.36;
  return 0.0;
}

export function evalSmoothTerrainHeight(grid, wx, wy) {
  if (!grid || !grid.length) return 0;
  const gx = wx - 0.5;
  const gy = wy - 0.5;
  const c0 = Math.max(0, Math.min(COLS - 1, Math.floor(gx)));
  const r0 = Math.max(0, Math.min(ROWS - 1, Math.floor(gy)));
  const c1 = Math.max(0, Math.min(COLS - 1, c0 + 1));
  const r1 = Math.max(0, Math.min(ROWS - 1, r0 + 1));

  const fx = Math.max(0, Math.min(1, gx - c0));
  const fy = Math.max(0, Math.min(1, gy - r0));
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);

  const h00 = rawTerrainHeight(grid[r0][c0].terrain);
  const h10 = rawTerrainHeight(grid[r0][c1].terrain);
  const h01 = rawTerrainHeight(grid[r1][c0].terrain);
  const h11 = rawTerrainHeight(grid[r1][c1].terrain);

  const hx0 = h00 + (h10 - h00) * sx;
  const hx1 = h01 + (h11 - h01) * sx;
  return hx0 + (hx1 - hx0) * sy;
}

function getTHREE() {
  return window.THREE;
}

function makeCanvasTexture(drawFn, size = 128, repeatX = 1, repeatY = 1) {
  const THREE = getTHREE();
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  drawFn(ctx, size);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  return tex;
}

export class StudioRenderer3D {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.canvas.width = STUDIO3D_W;
    this.canvas.height = STUDIO3D_H;

    const THREE = getTHREE();
    this.glCanvas = document.createElement('canvas');
    this.glCanvas.width = VIEW_W;
    this.glCanvas.height = VIEW_H;

    this.webglSupported = true;
    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.glCanvas,
        antialias: true,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      });
      this.renderer.setSize(VIEW_W, VIEW_H, false);
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      if (THREE.ACESFilmicToneMapping) {
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.12;
      }
    } catch {
      this.webglSupported = false;
    }

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#0c1726');
    this.scene.fog = new THREE.FogExp2('#0c1726', 0.018);

    this.camera = new THREE.PerspectiveCamera(42, VIEW_W / VIEW_H, 0.2, 120);
    this.zoomCamera = new THREE.PerspectiveCamera(24, 460 / 270, 0.2, 80);

    // Interactive / Cinematic Camera spherical state
    this.camMode = 'auto'; // 'auto' | 'tactical' | 'orbit' | 'free'
    this.camTarget = new THREE.Vector3(0, 0.2, 0);
    this.camYaw = 0.0; // azimuth radians
    this.camPitch = 0.82; // elevation radians from horizon
    this.camDist = 18.5;

    this.userYaw = 0.0;
    this.userPitch = 0.82;
    this.userDist = 18.5;
    this.userTarget = new THREE.Vector3(0, 0.2, 0);

    this._setupLights();
    this._setupSharedAssets();

    this.mapGroup = new THREE.Group();
    this.unitGroup = new THREE.Group();
    this.fxGroup = new THREE.Group();
    this.weatherGroup = new THREE.Group();
    this.wreckGroup = new THREE.Group();
    this.scene.add(this.mapGroup, this.wreckGroup, this.unitGroup, this.fxGroup, this.weatherGroup);

    this.builtMapKey = '';
    this.builtUnitsKey = '';
    this.bridgeGroups = new Map();
    this.relayGroups = new Map();
    this.fogMeshes = [];
    this.unitMeshes = new Map();
  }

  _setupLights() {
    const THREE = getTHREE();
    const hemi = new THREE.HemisphereLight('#d9ecff', '#31402a', 0.78);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight('#fff5e4', 1.55);
    sun.position.set(11, 18, 10);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 48;
    sun.shadow.camera.left = -12;
    sun.shadow.camera.right = 12;
    sun.shadow.camera.top = 10;
    sun.shadow.camera.bottom = -10;
    sun.shadow.bias = -0.0005;
    this.scene.add(sun);

    const rim = new THREE.DirectionalLight('#60a5fa', 0.45);
    rim.position.set(-10, 8, -10);
    this.scene.add(rim);

    // Studio HDRI equirectangular environment reflection via PMREMGenerator
    if (this.webglSupported && this.renderer && typeof THREE.PMREMGenerator === 'function') {
      try {
        const envCanvas = document.createElement('canvas');
        envCanvas.width = 512;
        envCanvas.height = 256;
        const ectx = envCanvas.getContext('2d');
        const grad = ectx.createLinearGradient(0, 0, 0, 256);
        grad.addColorStop(0.0, '#1e3a8a');
        grad.addColorStop(0.38, '#60a5fa');
        grad.addColorStop(0.5, '#cbd5e1');
        grad.addColorStop(0.54, '#334155');
        grad.addColorStop(1.0, '#0f172a');
        ectx.fillStyle = grad;
        ectx.fillRect(0, 0, 512, 256);

        const sunSpot = ectx.createRadialGradient(340, 70, 4, 340, 70, 62);
        sunSpot.addColorStop(0, 'rgba(255, 250, 230, 1.0)');
        sunSpot.addColorStop(0.35, 'rgba(254, 240, 199, 0.55)');
        sunSpot.addColorStop(1, 'rgba(254, 240, 199, 0.0)');
        ectx.fillStyle = sunSpot;
        ectx.fillRect(260, 0, 160, 150);

        const envTex = new THREE.CanvasTexture(envCanvas);
        if (THREE.EquirectangularReflectionMapping !== undefined) {
          envTex.mapping = THREE.EquirectangularReflectionMapping;
        }
        const pmrem = new THREE.PMREMGenerator(this.renderer);
        const envRt = pmrem.fromEquirectangular(envTex);
        this.scene.environment = envRt.texture;
        envTex.dispose();
        pmrem.dispose();
      } catch {
        // Fallback silently if PMREM not supported
      }
    }
  }

  _setupSharedAssets() {
    const THREE = getTHREE();
    this.texGrass = makeCanvasTexture((ctx, s) => {
      ctx.fillStyle = '#577b40';
      ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 240; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(134,185,95,0.22)' : 'rgba(62,88,43,0.25)';
        ctx.fillRect((i * 37) % s, (i * 73) % s, 3, 3);
      }
    });
    this.texHigh = makeCanvasTexture((ctx, s) => {
      ctx.fillStyle = '#b4a068';
      ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = 'rgba(115, 98, 55, 0.28)';
      ctx.lineWidth = 2;
      ctx.strokeRect(8, 8, s - 16, s - 16);
      for (let i = 0; i < 140; i++) {
        ctx.fillStyle = 'rgba(254, 243, 199, 0.16)';
        ctx.fillRect((i * 53) % s, (i * 29) % s, 2, 2);
      }
    });
    this.texWater = makeCanvasTexture((ctx, s) => {
      ctx.fillStyle = '#196494';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = 'rgba(186, 230, 253, 0.25)';
      for (let y = 10; y < s; y += 22) {
        ctx.fillRect(8, y, 42, 4);
        ctx.fillRect(68, y + 10, 44, 3);
      }
    });
    this.texDeck = makeCanvasTexture((ctx, s) => {
      ctx.fillStyle = '#8b4a18';
      ctx.fillRect(0, 0, s, s);
      ctx.fillStyle = '#b45309';
      for (let y = 0; y < s; y += 16) ctx.fillRect(0, y, s, 6);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(0, 0, 10, s);
      ctx.fillRect(s - 10, 0, 10, s);
    });
    this.texGlow = makeCanvasTexture((ctx, s) => {
      const g = ctx.createRadialGradient(s / 2, s / 2, 2, s / 2, s / 2, s / 2);
      g.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
      g.addColorStop(0.32, 'rgba(255, 235, 190, 0.72)');
      g.addColorStop(0.68, 'rgba(251, 146, 60, 0.22)');
      g.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, s, s);
    }, 128);
    this.texGlow.wrapS = THREE.ClampToEdgeWrapping;
    this.texGlow.wrapT = THREE.ClampToEdgeWrapping;

    this.matGrass = new THREE.MeshStandardMaterial({ map: this.texGrass, roughness: 0.9, metalness: 0.05 });
    this.matHigh = new THREE.MeshStandardMaterial({ map: this.texHigh, roughness: 0.85, metalness: 0.05 });
    this.matCliff = new THREE.MeshStandardMaterial({ color: '#6b5b37', roughness: 0.92 });
    this.matRock = new THREE.MeshStandardMaterial({ color: '#78716c', roughness: 0.9, flatShading: true });
    this.matWater = new THREE.MeshStandardMaterial({
      map: this.texWater,
      roughness: 0.14,
      metalness: 0.55,
      envMapIntensity: 1.35,
      transparent: true,
      opacity: 0.92,
    });
    this.matCover = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.75, metalness: 0.15 });
    this.matDeck = new THREE.MeshStandardMaterial({ map: this.texDeck, roughness: 0.65, metalness: 0.25 });
    this.matSteel = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.35, metalness: 0.75 });
    this.matDarkSteel = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.45, metalness: 0.7 });

    // Pre-decode embedded Blender PBR GLB asset templates
    this.glbTemplates = {};
    if (typeof EMBEDDED_MESH_ASSETS !== 'undefined') {
      for (const [key, entry] of Object.entries(EMBEDDED_MESH_ASSETS)) {
        if (!entry?.base64) continue;
        try {
          this.glbTemplates[key] = decodeBase64Glb(entry.base64, THREE);
        } catch {
          // Graceful fallback to procedural geometry if GLB parse fails
        }
      }
    }
  }

  _cloneGlbWithColors(key, primaryColorHex, glowColorHex) {
    const tpl = this.glbTemplates?.[key];
    if (!tpl) return null;
    const cloned = tpl.clone(true);
    cloned.traverse((obj) => {
      if (obj.isMesh && obj.material) {
        const mat = obj.material.clone();
        if (mat.name === 'Mat_TeamPrimary' && primaryColorHex) {
          mat.color.set(primaryColorHex);
          mat.emissive.set(primaryColorHex);
          mat.emissiveIntensity = 0.16;
        } else if (mat.name === 'Mat_TeamGlow' && glowColorHex) {
          mat.color.set(glowColorHex);
          mat.emissive.set(glowColorHex);
          mat.emissiveIntensity = 1.65;
        } else if (mat.name === 'Mat_GlowAccent') {
          mat.emissive.set('#34d399');
          mat.emissiveIntensity = 1.5;
        }
        if (typeof mat.envMapIntensity === 'number') {
          mat.envMapIntensity = 1.25;
        }
        obj.material = mat;
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
    return cloned;
  }

  setCameraMode(mode) {
    this.camMode = mode;
    if (mode === 'tactical') {
      this.userYaw = 0;
      this.userPitch = 0.85;
      this.userDist = 18.2;
      this.userTarget.set(0, 0.2, 0);
    }
  }

  resetCamera() {
    this.userYaw = 0.0;
    this.userPitch = 0.82;
    this.userDist = 18.5;
    this.userTarget.set(0, 0.2, 0);
    this.camYaw = 0.0;
    this.camPitch = 0.82;
    this.camDist = 18.5;
    this.camTarget.set(0, 0.2, 0);
  }

  orbitBy(dx, dy) {
    this.userYaw -= dx * 0.007;
    this.userPitch = Math.max(0.28, Math.min(1.42, this.userPitch + dy * 0.006));
  }

  panBy(dx, dy) {
    const right = new THREE.Vector3(Math.cos(this.camYaw), 0, -Math.sin(this.camYaw));
    const fwd = new THREE.Vector3(-Math.sin(this.camYaw), 0, -Math.cos(this.camYaw));
    const scale = this.userDist * 0.0014;
    this.userTarget.addScaledVector(right, -dx * scale);
    this.userTarget.addScaledVector(fwd, dy * scale);
    this.userTarget.x = Math.max(-7, Math.min(7, this.userTarget.x));
    this.userTarget.z = Math.max(-4.5, Math.min(4.5, this.userTarget.z));
  }

  zoomBy(deltaY) {
    this.userDist = Math.max(7.5, Math.min(28, this.userDist + deltaY * 0.012));
  }

  _clearGroup(group) {
    while (group.children.length > 0) {
      group.remove(group.children[0]);
    }
  }

  _ensureMapBuilt(engine) {
    const key = `${engine.mapId}:${engine.seed}`;
    if (this.builtMapKey === key) return;
    this.builtMapKey = key;

    const THREE = getTHREE();
    this._clearGroup(this.mapGroup);
    this.bridgeGroups.clear();
    this.relayGroups.clear();
    this.fogMeshes = [];

    // Deep earth pedestal under map
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(COLS + 0.4, 0.55, ROWS + 0.4),
      new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.9 })
    );
    slab.position.set(0, -0.78, 0);
    slab.receiveShadow = true;
    this.mapGroup.add(slab);

    // Continuous smoothstep curved-slope terrain mesh (replaces 90-deg stepped blocks)
    const SUBDIV = 4;
    const nx = COLS * SUBDIV + 1;
    const nz = ROWS * SUBDIV + 1;
    const positions = new Float32Array(nx * nz * 3);
    const heights = new Float32Array(nx * nz);
    for (let iz = 0; iz < nz; iz++) {
      const wy = iz / SUBDIV;
      for (let ix = 0; ix < nx; ix++) {
        const wx = ix / SUBDIV;
        const h = evalSmoothTerrainHeight(engine.map.grid, wx, wy);
        const idx = iz * nx + ix;
        heights[idx] = h;
        positions[idx * 3] = wx - COLS / 2;
        positions[idx * 3 + 1] = h;
        positions[idx * 3 + 2] = wy - ROWS / 2;
      }
    }

    const indices = [];
    for (let iz = 0; iz < nz - 1; iz++) {
      for (let ix = 0; ix < nx - 1; ix++) {
        const a = iz * nx + ix;
        const b = a + 1;
        const c = (iz + 1) * nx + ix;
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }

    const terrainGeo = new THREE.BufferGeometry();
    terrainGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    terrainGeo.setIndex(indices);
    terrainGeo.computeVertexNormals();

    const normAttr = terrainGeo.getAttribute('normal');
    const colors = new Float32Array(nx * nz * 3);
    for (let i = 0; i < nx * nz; i++) {
      const h = heights[i];
      const ny = normAttr.getY(i);
      const wx = positions[i * 3] + COLS / 2;
      const wy = positions[i * 3 + 2] + ROWS / 2;
      const tone = Math.sin(wx * 2.1) * Math.cos(wy * 2.3) * 0.022;

      let rCol, gCol, bCol;
      if (h < -0.09) {
        rCol = 0.16; gCol = 0.29; bCol = 0.34;
      } else if (h > 0.48 && ny > 0.90) {
        rCol = 0.72 + tone; gCol = 0.63 + tone; bCol = 0.41 + tone * 0.5;
      } else if (ny < 0.90 || (h > 0.08 && h <= 0.48)) {
        const slopeT = Math.max(0, Math.min(1, h / 0.65));
        rCol = 0.38 + slopeT * 0.24;
        gCol = 0.44 + slopeT * 0.11;
        bCol = 0.26 + slopeT * 0.08;
      } else {
        rCol = 0.34 + tone; gCol = 0.48 + tone; bCol = 0.25 + tone * 0.4;
      }
      colors[i * 3] = rCol;
      colors[i * 3 + 1] = gCol;
      colors[i * 3 + 2] = bCol;
    }
    terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const terrainMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.86,
      metalness: 0.04,
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.castShadow = true;
    terrainMesh.receiveShadow = true;
    this.mapGroup.add(terrainMesh);

    // Outer perimeter skirt closing the curved terrain cleanly onto the pedestal
    const skirtVerts = [];
    const pushSkirtStrip = (samples) => {
      for (let i = 0; i < samples.length - 1; i++) {
        const [x0, y0, z0] = samples[i];
        const [x1, y1, z1] = samples[i + 1];
        skirtVerts.push(
          x0, y0, z0, x0, -0.52, z0, x1, y1, z1,
          x1, y1, z1, x0, -0.52, z0, x1, -0.52, z1
        );
      }
    };
    const edgeN = [], edgeS = [], edgeW = [], edgeE = [];
    for (let ix = 0; ix < nx; ix++) {
      edgeN.push([positions[ix * 3], heights[ix], positions[ix * 3 + 2]]);
      const si = (nz - 1) * nx + ix;
      edgeS.push([positions[si * 3], heights[si], positions[si * 3 + 2]]);
    }
    for (let iz = 0; iz < nz; iz++) {
      const wi = iz * nx;
      edgeW.push([positions[wi * 3], heights[wi], positions[wi * 3 + 2]]);
      const ei = iz * nx + (nx - 1);
      edgeE.push([positions[ei * 3], heights[ei], positions[ei * 3 + 2]]);
    }
    pushSkirtStrip(edgeS);
    pushSkirtStrip(edgeN.reverse());
    pushSkirtStrip(edgeW);
    pushSkirtStrip(edgeE.reverse());
    const skirtGeo = new THREE.BufferGeometry();
    skirtGeo.setAttribute('position', new THREE.Float32BufferAttribute(skirtVerts, 3));
    skirtGeo.computeVertexNormals();
    const skirtMesh = new THREE.Mesh(
      skirtGeo,
      new THREE.MeshStandardMaterial({ color: '#3b3328', roughness: 0.92, side: THREE.DoubleSide })
    );
    skirtMesh.receiveShadow = true;
    this.mapGroup.add(skirtMesh);

    // Subtle draped tactical coordinate lines following smooth terrain arcs
    const gridPts = [];
    for (let c = 1; c < COLS; c++) {
      for (let iz = 0; iz < nz - 1; iz++) {
        const wy0 = iz / SUBDIV;
        const wy1 = (iz + 1) / SUBDIV;
        const h0 = evalSmoothTerrainHeight(engine.map.grid, c, wy0) + 0.015;
        const h1 = evalSmoothTerrainHeight(engine.map.grid, c, wy1) + 0.015;
        gridPts.push(new THREE.Vector3(c - COLS / 2, h0, wy0 - ROWS / 2), new THREE.Vector3(c - COLS / 2, h1, wy1 - ROWS / 2));
      }
    }
    for (let r = 1; r < ROWS; r++) {
      for (let ix = 0; ix < nx - 1; ix++) {
        const wx0 = ix / SUBDIV;
        const wx1 = (ix + 1) / SUBDIV;
        const h0 = evalSmoothTerrainHeight(engine.map.grid, wx0, r) + 0.015;
        const h1 = evalSmoothTerrainHeight(engine.map.grid, wx1, r) + 0.015;
        gridPts.push(new THREE.Vector3(wx0 - COLS / 2, h0, r - ROWS / 2), new THREE.Vector3(wx1 - COLS / 2, h1, r - ROWS / 2));
      }
    }
    this.mapGroup.add(
      new THREE.LineSegments(
        new THREE.BufferGeometry().setFromPoints(gridPts),
        new THREE.LineBasicMaterial({ color: '#0f172a', transparent: true, opacity: 0.20 })
      )
    );

    const waterGeo = new THREE.PlaneGeometry(1.06, 1.06);
    const fogGeo = new THREE.PlaneGeometry(0.99, 0.99);
    const fogMat = new THREE.MeshBasicMaterial({
      color: '#060a12',
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
    });

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const cell = engine.map.grid[r][c];
        const tx = c + 0.5 - COLS / 2;
        const tz = r + 0.5 - ROWS / 2;
        const centerH = evalSmoothTerrainHeight(engine.map.grid, c + 0.5, r + 0.5);

        if (cell.terrain === 'river' || cell.terrain === 'bridge') {
          const wMesh = new THREE.Mesh(waterGeo, this.matWater);
          wMesh.rotation.x = -Math.PI / 2;
          wMesh.position.set(tx, -0.15, tz);
          wMesh.receiveShadow = true;
          this.mapGroup.add(wMesh);

          const arrow = new THREE.Mesh(
            new THREE.ConeGeometry(0.12, 0.34, 4),
            new THREE.MeshBasicMaterial({ color: '#bae6fd', transparent: true, opacity: 0.78 })
          );
          arrow.position.set(tx, -0.12, tz);
          const ang = Math.atan2(cell.fy, cell.fx);
          arrow.rotation.z = -Math.PI / 2;
          arrow.rotation.y = -ang;
          this.mapGroup.add(arrow);
        } else if (cell.terrain === 'turret') {
          const pad = new THREE.Mesh(
            new THREE.CylinderGeometry(0.38, 0.42, 0.08, 8),
            new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.4, metalness: 0.6 })
          );
          pad.position.set(tx, centerH + 0.04, tz);
          pad.receiveShadow = true;
          this.mapGroup.add(pad);
        } else if (cell.terrain === 'mountain') {
          const peak1 = new THREE.Mesh(new THREE.ConeGeometry(0.46, 1.9, 6), this.matRock);
          peak1.position.set(tx - 0.06, centerH + 0.92, tz - 0.04);
          peak1.castShadow = true;
          peak1.receiveShadow = true;
          this.mapGroup.add(peak1);

          const peak2 = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.35, 5), this.matRock);
          peak2.position.set(tx + 0.16, centerH + 0.65, tz + 0.14);
          peak2.castShadow = true;
          peak2.receiveShadow = true;
          this.mapGroup.add(peak2);
        } else if (cell.terrain === 'cover') {
          const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.42, 0.24), this.matCover);
          b1.position.set(tx - 0.18, centerH + 0.20, tz - 0.16);
          b1.castShadow = true;
          b1.receiveShadow = true;
          const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.36), this.matCover);
          b2.position.set(tx + 0.18, centerH + 0.16, tz + 0.12);
          b2.castShadow = true;
          b2.receiveShadow = true;
          this.mapGroup.add(b1, b2);
        }

        // Fog shroud tile draped above local terrain height
        const fMesh = new THREE.Mesh(fogGeo, fogMat);
        fMesh.rotation.x = -Math.PI / 2;
        fMesh.position.set(tx, Math.max(0.18, centerH + 0.12), tz);
        fMesh.visible = false;
        this.mapGroup.add(fMesh);
        this.fogMeshes.push({ c, r, mesh: fMesh });
      }
    }

    // Bridges (Blender GLB intact + broken variants)
    for (const br of engine.map.bridges) {
      const tx = br.c + 0.5 - COLS / 2;
      const tz = br.r + 0.5 - ROWS / 2;

      const intact = this._cloneGlbWithColors('bridge_intact') || new THREE.Group();
      intact.position.set(tx, 0.02, tz);
      if (intact.children.length === 0) {
        const deck = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.14, 0.95), this.matDeck);
        deck.castShadow = true;
        deck.receiveShadow = true;
        intact.add(deck);
      }

      const broken = this._cloneGlbWithColors('bridge_broken') || new THREE.Group();
      broken.position.set(tx, -0.05, tz);
      if (broken.children.length === 0) {
        const stub1 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.45), this.matDarkSteel);
        stub1.position.set(-0.28, 0.05, -0.18);
        stub1.rotation.z = -0.35;
        broken.add(stub1);
      }
      broken.visible = false;

      this.mapGroup.add(intact, broken);
      this.bridgeGroups.set(br.id, { intact, broken });
    }

    // Relays (Satellite Uplink Tower GLB + skyward laser beacon)
    for (const r of engine.map.relays) {
      const tx = r.x - COLS / 2;
      const tz = r.y - ROWS / 2;
      const baseY = evalSmoothTerrainHeight(engine.map.grid, r.x, r.y) + 0.01;

      const g = new THREE.Group();
      g.position.set(tx, baseY, tz);

      const ringMat = new THREE.MeshBasicMaterial({ color: '#facc15', side: THREE.DoubleSide });
      const ring = new THREE.Mesh(new THREE.RingGeometry(RELAY_RADIUS - 0.07, RELAY_RADIUS, 36), ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.03;
      g.add(ring);

      const glowMats = [];
      let crystal = null;
      const relayGlb = this._cloneGlbWithColors('relay', '#cbd5e1', '#facc15');
      if (relayGlb) {
        relayGlb.traverse((obj) => {
          if (obj.isMesh && obj.material && obj.material.name === 'Mat_TeamGlow') {
            glowMats.push(obj.material);
          }
        });
        crystal = relayGlb.getObjectByName('Crystal');
        g.add(relayGlb);
      } else {
        const pylon = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.18, 0.7, 6), this.matDarkSteel);
        pylon.position.y = 0.35;
        const crystalMat = new THREE.MeshStandardMaterial({ color: '#facc15', emissive: '#facc15', emissiveIntensity: 0.7 });
        crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), crystalMat);
        crystal.position.y = 1.25;
        glowMats.push(crystalMat);
        g.add(pylon, crystal);
      }

      // Vertical orbital sky-uplink beam showing it connects to orbit strike
      const skyBeamMat = new THREE.MeshBasicMaterial({
        color: '#facc15',
        transparent: true,
        opacity: 0.20,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const skyBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.08, 5.8, 10), skyBeamMat);
      skyBeam.position.y = 4.1;
      g.add(skyBeam);

      this.mapGroup.add(g);
      this.relayGroups.set(r.id, { group: g, ringMat, glowMats, crystal, skyBeamMat });
    }
  }

  _buildUnitMesh(u) {
    const THREE = getTHREE();
    const isBlue = u.team === 'blue';
    const teamPrimary = isBlue ? '#2563eb' : '#e11d48';
    const teamGlow = isBlue ? '#38bdf8' : '#fb7185';
    const glb = this._cloneGlbWithColors(u.type, teamPrimary, teamGlow);

    const g = new THREE.Group();
    if (glb) {
      g.add(glb);
    } else {
      const fallback = new THREE.Mesh(
        new THREE.BoxGeometry(0.4, 0.25, 0.3),
        new THREE.MeshStandardMaterial({ color: teamGlow, roughness: 0.4, metalness: 0.5 })
      );
      fallback.position.y = 0.15;
      g.add(fallback);
    }

    // Ground team tactical indicator ring
    if (u.type !== 'drone') {
      const ringRadius = u.isHq ? 0.58 : u.type === 'heavy' ? 0.42 : 0.28;
      const tRing = new THREE.Mesh(
        new THREE.RingGeometry(ringRadius - 0.035, ringRadius, 24),
        new THREE.MeshBasicMaterial({ color: teamGlow, transparent: true, opacity: 0.52, side: THREE.DoubleSide })
      );
      tRing.rotation.x = -Math.PI / 2;
      tRing.position.y = 0.015;
      g.add(tRing);
    }

    if (u.type === 'hq') {
      const aura = new THREE.Mesh(
        new THREE.SphereGeometry(0.75, 16, 12),
        new THREE.MeshBasicMaterial({ color: '#34d399', transparent: true, opacity: 0.18, wireframe: true })
      );
      aura.position.y = 0.35;
      aura.visible = false;
      g.add(aura);
      g.userData = {
        radar: g.getObjectByName('Radar'),
        turret: g.getObjectByName('Turret'),
        aura,
      };
    } else if (u.type === 'heavy') {
      const empRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.42, 0.032, 6, 20),
        new THREE.MeshBasicMaterial({ color: '#d8b4fe' })
      );
      empRing.rotation.x = Math.PI / 2;
      empRing.position.y = 0.26;
      empRing.visible = false;
      g.add(empRing);
      g.userData = {
        turret: g.getObjectByName('Turret'),
        empRing,
      };
    } else if (u.type === 'dog') {
      g.userData = {
        legs: [
          g.getObjectByName('Leg_FL'),
          g.getObjectByName('Leg_FR'),
          g.getObjectByName('Leg_BL'),
          g.getObjectByName('Leg_BR'),
        ].filter(Boolean),
      };
    } else if (u.type === 'drone') {
      const tether = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.012, 1.55, 4),
        new THREE.MeshBasicMaterial({ color: teamGlow, transparent: true, opacity: 0.25 })
      );
      tether.position.y = -0.82;
      g.add(tether);
      g.userData = {
        rotors: [
          g.getObjectByName('Rotor_1'),
          g.getObjectByName('Rotor_2'),
          g.getObjectByName('Rotor_3'),
          g.getObjectByName('Rotor_4'),
        ].filter(Boolean),
      };
    } else {
      g.userData = {};
    }

    return g;
  }

  _ensureUnitsBuilt(engine) {
    const key = `${engine.mapId}:${engine.seed}:${engine.units.length}`;
    if (this.builtUnitsKey === key) return;
    this.builtUnitsKey = key;

    this._clearGroup(this.unitGroup);
    this.unitMeshes.clear();

    for (const u of engine.units) {
      const mesh = this._buildUnitMesh(u);
      this.unitGroup.add(mesh);
      this.unitMeshes.set(u.id, mesh);
    }
  }

  _groundYAt(engine, wx, wy) {
    const c = Math.max(0, Math.min(COLS - 1, Math.floor(wx)));
    const r = Math.max(0, Math.min(ROWS - 1, Math.floor(wy)));
    const t = engine.map.grid[r][c].terrain;
    if (t === 'bridge') {
      const br = engine.map.bridges.find((b) => b.c === c && b.r === r);
      return br && br.broken ? -0.15 : 0.09;
    }
    if (t === 'river') return -0.15;
    return evalSmoothTerrainHeight(engine.map.grid, wx, wy);
  }

  _updateDynamic3D(engine, viewMode, highlight) {
    const THREE = getTHREE();
    const tSec = engine.tick / TICK_RATE;

    // Scroll water texture
    this.texWater.offset.x = (tSec * 0.22) % 1;
    this.texWater.offset.y = (tSec * 0.08) % 1;

    // Update bridges
    for (const br of engine.map.bridges) {
      const bg = this.bridgeGroups.get(br.id);
      if (!bg) continue;
      bg.intact.visible = !br.broken;
      bg.broken.visible = br.broken;
    }

    // Update relays
    for (const r of engine.map.relays) {
      const rg = this.relayGroups.get(r.id);
      if (!rg) continue;
      const col = r.owner === 'blue' ? '#38bdf8' : r.owner === 'red' ? '#fb7185' : '#facc15';
      rg.ringMat.color.set(col);
      for (const gm of rg.glowMats || []) {
        gm.color.set(col);
        gm.emissive.set(col);
      }
      if (rg.skyBeamMat) {
        rg.skyBeamMat.color.set(col);
        rg.skyBeamMat.opacity = r.owner ? 0.44 : 0.16;
      }
      if (rg.crystal) {
        rg.crystal.rotation.y = tSec * 2.1;
        rg.crystal.position.y = 1.32 + Math.sin(tSec * 3) * 0.05;
      }
    }

    // Update fog shroud tiles
    for (const fm of this.fogMeshes) {
      if (viewMode === 'god') {
        fm.mesh.visible = false;
      } else {
        fm.mesh.visible = !engine.isCellRevealed(viewMode, fm.c + 0.5, fm.r + 0.5);
      }
    }

    // Update units
    for (const u of engine.units) {
      const mesh = this.unitMeshes.get(u.id);
      if (!mesh) continue;
      const vis = u.alive && (viewMode === 'god' || u.team === viewMode || engine.isCellRevealed(viewMode, u.x, u.y));
      mesh.visible = vis;
      if (!vis) continue;

      const gy = this._groundYAt(engine, u.x, u.y);
      const alt = u.type === 'drone' ? 1.65 : u.type === 'repair' ? 0.65 + Math.sin(u.animPhase || 0) * 0.1 : 0;
      mesh.position.set(u.x - COLS / 2, gy + alt, u.y - ROWS / 2);

      if (!u.isHq) {
        mesh.rotation.y = -(u.heading || 0);
      }

      if (u.type === 'hq') {
        if (mesh.userData.radar) mesh.userData.radar.rotation.y = tSec * 1.5;
        if (mesh.userData.turret) mesh.userData.turret.rotation.y = -(u.turretAngle || 0);
        if (mesh.userData.aura) mesh.userData.aura.visible = engine.hqState[u.team].mode === 'repair_aura';
      } else if (u.type === 'heavy') {
        if (mesh.userData.turret) {
          mesh.userData.turret.rotation.y = -(u.turretAngle || 0) + (u.heading || 0);
        }
        if (mesh.userData.empRing) {
          mesh.userData.empRing.visible = Boolean(u.shieldBroken);
          mesh.userData.empRing.rotation.z = tSec * 5;
        }
      } else if (u.type === 'dog' && mesh.userData.legs?.length >= 4) {
        const s = Math.sin(u.animPhase || 0) * 0.35;
        mesh.userData.legs[0].rotation.z = s;
        mesh.userData.legs[1].rotation.z = -s;
        mesh.userData.legs[2].rotation.z = -s;
        mesh.userData.legs[3].rotation.z = s;
      } else if (u.type === 'drone' && mesh.userData.rotors) {
        for (const rt of mesh.userData.rotors) rt.rotation.y += 0.45;
      }
    }

    // Persistent scorched craters & wreck debris
    this._clearGroup(this.wreckGroup);
    for (const w of engine.wrecks || []) {
      if (viewMode !== 'god' && !engine.isCellRevealed(viewMode, w.x, w.y)) continue;
      const wy = this._groundYAt(engine, w.x, w.y) + 0.02;
      const crater = new THREE.Mesh(
        new THREE.CircleGeometry(0.32, 12),
        new THREE.MeshBasicMaterial({ color: '#111827', transparent: true, opacity: Math.min(0.75, w.ttl / 6), depthWrite: false })
      );
      crater.rotation.x = -Math.PI / 2;
      crater.position.set(w.x - COLS / 2, wy, w.y - ROWS / 2);
      this.wreckGroup.add(crater);

      const scrap = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.08, 0.14),
        this.matDarkSteel
      );
      scrap.position.set(w.x - COLS / 2, wy + 0.03, w.y - ROWS / 2);
      scrap.rotation.set(0.25, w.angle || 0.6, 0.2);
      this.wreckGroup.add(scrap);
    }

    // Volumetric glow beams, muzzle sprites, fireballs & smoke puffs
    this._clearGroup(this.fxGroup);
    for (const f of engine.fx) {
      if (f.type === 'beam' || f.type === 'heal' || f.type === 'orbital') {
        if (
          viewMode !== 'god' &&
          !engine.isCellRevealed(viewMode, f.x1, f.y1) &&
          !engine.isCellRevealed(viewMode, f.x2, f.y2)
        ) {
          continue;
        }
        const y1 = f.type === 'orbital' ? 11 : this._groundYAt(engine, f.x1, f.y1) + 0.36;
        const y2 = this._groundYAt(engine, f.x2, f.y2) + 0.30;
        const p1 = new THREE.Vector3(f.x1 - COLS / 2, y1, f.y1 - ROWS / 2);
        const p2 = new THREE.Vector3(f.x2 - COLS / 2, y2, f.y2 - ROWS / 2);
        const distLen = p1.distanceTo(p2) || 0.1;
        const dir = p2.clone().sub(p1).normalize();
        const coreRad = f.type === 'orbital' ? 0.09 : 0.025;
        const haloRad = f.type === 'orbital' ? 0.28 : 0.075;

        const core = new THREE.Mesh(
          new THREE.CylinderGeometry(coreRad, coreRad, distLen, 6),
          new THREE.MeshBasicMaterial({ color: '#ffffff' })
        );
        core.position.copy(p1).add(p2).multiplyScalar(0.5);
        core.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

        const halo = new THREE.Mesh(
          new THREE.CylinderGeometry(haloRad, haloRad, distLen, 8),
          new THREE.MeshBasicMaterial({
            color: f.color,
            transparent: true,
            opacity: f.type === 'orbital' ? 0.55 : 0.42,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        halo.position.copy(core.position);
        halo.quaternion.copy(core.quaternion);
        this.fxGroup.add(core, halo);

        if (typeof THREE.Sprite === 'function' && this.texGlow) {
          const hitGlow = new THREE.Sprite(
            new THREE.SpriteMaterial({
              map: this.texGlow,
              color: f.color,
              transparent: true,
              opacity: 0.85,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
            })
          );
          hitGlow.position.copy(p2);
          const sScale = f.type === 'orbital' ? 1.6 : 0.55;
          hitGlow.scale.set(sScale, sScale, 1);
          this.fxGroup.add(hitGlow);
        }
      } else if (f.type === 'muzzle') {
        if (viewMode !== 'god' && !engine.isCellRevealed(viewMode, f.x, f.y)) continue;
        if (typeof THREE.Sprite === 'function' && this.texGlow) {
          const y = this._groundYAt(engine, f.x, f.y) + 0.38;
          const flash = new THREE.Sprite(
            new THREE.SpriteMaterial({
              map: this.texGlow,
              color: f.color || '#fde047',
              transparent: true,
              opacity: 0.9,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
            })
          );
          flash.position.set(f.x - COLS / 2, y, f.y - ROWS / 2);
          flash.scale.set(0.42, 0.42, 1);
          this.fxGroup.add(flash);
        }
      } else if (f.type === 'explosion') {
        if (viewMode !== 'god' && !engine.isCellRevealed(viewMode, f.x, f.y)) continue;
        const y = this._groundYAt(engine, f.x, f.y) + 0.35;
        const age = Math.max(0, 1 - f.ttl / 0.5);
        const r = age * 0.65 + 0.22;
        const sphere = new THREE.Mesh(
          new THREE.SphereGeometry(r, 10, 8),
          new THREE.MeshBasicMaterial({ color: '#fb923c', transparent: true, opacity: Math.max(0.2, 0.85 - age * 0.6) })
        );
        sphere.position.set(f.x - COLS / 2, y + age * 0.25, f.y - ROWS / 2);
        this.fxGroup.add(sphere);

        if (typeof THREE.Sprite === 'function' && this.texGlow) {
          const bloom = new THREE.Sprite(
            new THREE.SpriteMaterial({
              map: this.texGlow,
              color: '#fdba74',
              transparent: true,
              opacity: Math.max(0.1, 0.9 - age * 0.8),
              blending: THREE.AdditiveBlending,
              depthWrite: false,
            })
          );
          bloom.position.set(f.x - COLS / 2, y + 0.2, f.y - ROWS / 2);
          const bs = 1.45 + age * 1.1;
          bloom.scale.set(bs, bs, 1);
          this.fxGroup.add(bloom);
        }

        // Expanding dark smoke plume
        for (let k = 0; k < 2; k++) {
          const puff = new THREE.Mesh(
            new THREE.SphereGeometry(0.18 + age * 0.35, 7, 6),
            new THREE.MeshBasicMaterial({ color: '#1e293b', transparent: true, opacity: Math.max(0, 0.45 * (1 - age)) })
          );
          puff.position.set(
            f.x - COLS / 2 + (k === 0 ? -0.14 : 0.16) * (0.4 + age),
            y + 0.32 + age * (0.7 + k * 0.3),
            f.y - ROWS / 2 + (k === 0 ? 0.12 : -0.14)
          );
          this.fxGroup.add(puff);
        }
      } else if (f.type === 'shockwave') {
        if (viewMode !== 'god' && !engine.isCellRevealed(viewMode, f.x, f.y)) continue;
        const y = this._groundYAt(engine, f.x, f.y) + 0.08;
        const prog = Math.max(0.1, 1 - f.ttl / 0.4);
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(prog * f.maxR * 0.85, prog * f.maxR, 24),
          new THREE.MeshBasicMaterial({
            color: f.color,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: f.ttl / 0.4,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(f.x - COLS / 2, y, f.y - ROWS / 2);
        this.fxGroup.add(ring);
      }
    }

    this._clearGroup(this.weatherGroup);
    for (const w of engine.activeWeather) {
      const ww = w.c1 - w.c0 + 1;
      const hh = w.r1 - w.r0 + 1;
      const cx = (w.c0 + w.c1 + 1) / 2 - COLS / 2;
      const cz = (w.r0 + w.r1 + 1) / 2 - ROWS / 2;
      const col = w.type === 'rain' ? '#3b82f6' : w.type === 'static' ? '#a855f7' : w.type === 'sandstorm' ? '#d97706' : '#94a3b8';

      const zone = new THREE.Mesh(
        new THREE.BoxGeometry(ww, 0.05, hh),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.22 })
      );
      zone.position.set(cx, 1.8, cz);
      this.weatherGroup.add(zone);

      if (w.type === 'rain') {
        const pts = [];
        for (let k = 0; k < 45; k++) {
          const rx = cx + ((k * 0.61) % ww) - ww / 2;
          const rz = cz + ((k * 0.83) % hh) - hh / 2;
          const ry = 2.4 - ((tSec * 4 + k * 0.37) % 2.4);
          pts.push(new THREE.Vector3(rx, ry, rz), new THREE.Vector3(rx - 0.12, ry - 0.35, rz));
        }
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        this.weatherGroup.add(new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: '#93c5fd' })));
      }
    }

    // Update camera
    if (this.camMode === 'auto') {
      const targetX = highlight?.active ? Math.max(-5, Math.min(5, highlight.focusX - COLS / 2)) : 0;
      const targetZ = highlight?.active ? Math.max(-3, Math.min(3, highlight.focusY - ROWS / 2)) : 0;
      const targetDist = highlight?.active ? 11.2 : 18.4;
      const targetPitch = highlight?.active ? 0.62 : 0.82;
      const targetYaw = highlight?.active ? Math.sin(tSec * 0.35) * 0.35 : 0;

      this.camTarget.x += (targetX - this.camTarget.x) * 0.06;
      this.camTarget.z += (targetZ - this.camTarget.z) * 0.06;
      this.camDist += (targetDist - this.camDist) * 0.06;
      this.camPitch += (targetPitch - this.camPitch) * 0.06;
      this.camYaw += (targetYaw - this.camYaw) * 0.06;
    } else if (this.camMode === 'orbit') {
      this.camTarget.set(0, 0.2, 0);
      this.camYaw = tSec * 0.18;
      this.camPitch = 0.58;
      this.camDist = 16.5;
    } else {
      this.camTarget.copy(this.userTarget);
      this.camYaw += (this.userYaw - this.camYaw) * 0.18;
      this.camPitch += (this.userPitch - this.camPitch) * 0.18;
      this.camDist += (this.userDist - this.camDist) * 0.18;
    }

    const horiz = Math.cos(this.camPitch) * this.camDist;
    this.camera.position.set(
      this.camTarget.x + Math.sin(this.camYaw) * horiz,
      this.camTarget.y + Math.sin(this.camPitch) * this.camDist,
      this.camTarget.z + Math.cos(this.camYaw) * horiz
    );
    this.camera.lookAt(this.camTarget);
  }

  render(engine, options = {}) {
    const {
      viewMode = 'god',
      highlight = { active: false, reason: '', focusX: 8, focusY: 5 },
      speedLabel = '1x',
      analysis = null,
      activeThoughts = { blue: '', red: '' },
      highlightZoomPip = true,
      slowMo = false,
      bgmTier = 'calm',
      mobileCounts = null,
      scores = null,
    } = options;
    const liveScores = scores || analysis?.getScoreAt?.(engine.tick) || null;

    this._ensureMapBuilt(engine);
    this._ensureUnitsBuilt(engine);
    this._updateDynamic3D(engine, viewMode, highlight);

    if (this.webglSupported && this.renderer) {
      this.renderer.setScissorTest(false);
      this.renderer.setViewport(0, 0, VIEW_W, VIEW_H);
      this.renderer.render(this.scene, this.camera);
    }

    const ctx = this.ctx;
    ctx.save();
    ctx.fillStyle = '#0c1726';
    ctx.fillRect(0, 0, STUDIO3D_W, STUDIO3D_H);

    // Composite 3D viewport
    if (this.webglSupported) {
      ctx.drawImage(this.glCanvas, 0, TOP_H, VIEW_W, VIEW_H);
    }

    // Screen-space projected unit tags (crisp 1080P labels)
    this._drawProjectedUnitLabels(ctx, engine, viewMode);

    if (highlight?.active && highlightZoomPip) {
      this._drawHighlightSlowZoomOverlay(ctx, engine, viewMode, highlight, slowMo);
    }

    this._drawTopBroadcastBar(ctx, engine, viewMode, highlight, speedLabel, bgmTier, mobileCounts, liveScores);
    this._drawRightEsportsPanel(ctx, engine, viewMode, analysis, liveScores);
    this._drawBottomSubtitleBar(ctx, activeThoughts, highlight);

    if (engine.finished) {
      this._drawVictoryBanner(ctx, engine, liveScores);
    }
    ctx.restore();
  }

  _drawProjectedUnitLabels(ctx, engine, viewMode, cam = this.camera, vx = 0, vy = TOP_H, vw = VIEW_W, vh = VIEW_H) {
    const THREE = getTHREE();
    ctx.save();
    ctx.beginPath();
    ctx.rect(vx, vy, vw, vh);
    ctx.clip();

    for (const u of engine.units) {
      if (!u.alive) continue;
      if (viewMode !== 'god' && u.team !== viewMode && !engine.isCellRevealed(viewMode, u.x, u.y)) continue;

      const gy = this._groundYAt(engine, u.x, u.y);
      const yOffset = u.isHq ? 1.05 : u.type === 'drone' ? 2.05 : u.type === 'repair' ? 1.15 : 0.72;
      const v = new THREE.Vector3(u.x - COLS / 2, gy + yOffset, u.y - ROWS / 2);
      v.project(cam);
      if (v.z > 1 || v.z < -1) continue;

      const sx = vx + (v.x * 0.5 + 0.5) * vw;
      const sy = vy + (-v.y * 0.5 + 0.5) * vh;
      if (sx < vx - 30 || sx > vx + vw + 30 || sy < vy - 20 || sy > vy + vh + 20) continue;

      const color = u.team === 'blue' ? '#38bdf8' : '#fb7185';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.strokeStyle = 'rgba(0,0,0,0.9)';
      ctx.lineWidth = 3;
      ctx.strokeText(u.id, sx, sy - 7);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(u.id, sx, sy - 7);

      const bw = u.isHq ? 48 : 34;
      const pct = Math.max(0, u.hp / u.maxHp);
      ctx.fillStyle = '#090e16';
      ctx.fillRect(sx - bw / 2, sy - 3, bw, 5);
      ctx.fillStyle = pct > 0.4 ? color : '#f59e0b';
      ctx.fillRect(sx - bw / 2, sy - 3, bw * pct, 5);
    }

    // Project Satellite Relay Station HUD tags
    for (const rel of engine.map.relays || []) {
      if (viewMode !== 'god' && !engine.isCellRevealed(viewMode, rel.x, rel.y)) continue;
      const gy = evalSmoothTerrainHeight(engine.map.grid, rel.x, rel.y);
      const rv = new THREE.Vector3(rel.x - COLS / 2, gy + 1.75, rel.y - ROWS / 2);
      rv.project(cam);
      if (rv.z > 1 || rv.z < -1) continue;
      const rx = vx + (rv.x * 0.5 + 0.5) * vw;
      const ry = vy + (-rv.y * 0.5 + 0.5) * vh;
      if (rx < vx - 40 || rx > vx + vw + 40 || ry < vy - 20 || ry > vy + vh + 20) continue;

      const rOwner = rel.owner === 'blue' ? '藍方' : rel.owner === 'red' ? '紅方' : '中立';
      const rColor = rel.owner === 'blue' ? '#7dd3fc' : rel.owner === 'red' ? '#fda4af' : '#fde047';
      ctx.font = 'bold 12px "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.strokeStyle = 'rgba(0,0,0,0.92)';
      ctx.lineWidth = 3;
      const label = `📡 中繼點 (${rOwner})`;
      ctx.strokeText(label, rx, ry);
      ctx.fillStyle = rColor;
      ctx.fillText(label, rx, ry);
    }
    ctx.restore();
  }

  _drawHighlightSlowZoomOverlay(ctx, engine, viewMode, highlight, slowMo) {
    const THREE = getTHREE();
    const gy = this._groundYAt(engine, highlight.focusX, highlight.focusY);
    const focusWorld = new THREE.Vector3(highlight.focusX - COLS / 2, gy + 0.28, highlight.focusY - ROWS / 2);
    const tSec = engine.tick / TICK_RATE;

    // 1. Slow-motion framing vignette + pill
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, TOP_H, VIEW_W, VIEW_H);
    ctx.clip();

    if (slowMo) {
      ctx.strokeStyle = 'rgba(249, 115, 22, 0.55)';
      ctx.lineWidth = 6;
      ctx.strokeRect(3, TOP_H + 3, VIEW_W - 6, VIEW_H - 6);

      ctx.fillStyle = 'rgba(124, 45, 18, 0.88)';
      ctx.fillRect(20, TOP_H + 16, 278, 34);
      ctx.strokeStyle = '#fb923c';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(20, TOP_H + 16, 278, 34);
      ctx.fillStyle = '#fed7aa';
      ctx.font = 'bold 14px ui-monospace, "Segoe UI", sans-serif';
      ctx.fillText('⏱ SLOW-MO 0.5x｜高光即時慢放', 32, TOP_H + 38);
    }

    // 2. Project highlight focus onto main camera for tactical crosshair
    const proj = focusWorld.clone().project(this.camera);
    const fx = Math.max(40, Math.min(VIEW_W - 40, (proj.x * 0.5 + 0.5) * VIEW_W));
    const fy = Math.max(TOP_H + 40, Math.min(TOP_H + VIEW_H - 40, TOP_H + (-proj.y * 0.5 + 0.5) * VIEW_H));

    const boxHalf = 44 + Math.sin(tSec * 6) * 4;
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.5;
    const arm = 14;
    // Four target brackets
    ctx.beginPath();
    ctx.moveTo(fx - boxHalf, fy - boxHalf + arm);
    ctx.lineTo(fx - boxHalf, fy - boxHalf);
    ctx.lineTo(fx - boxHalf + arm, fy - boxHalf);
    ctx.moveTo(fx + boxHalf - arm, fy - boxHalf);
    ctx.lineTo(fx + boxHalf, fy - boxHalf);
    ctx.lineTo(fx + boxHalf, fy - boxHalf + arm);
    ctx.moveTo(fx - boxHalf, fy + boxHalf - arm);
    ctx.lineTo(fx - boxHalf, fy + boxHalf);
    ctx.lineTo(fx - boxHalf + arm, fy + boxHalf);
    ctx.moveTo(fx + boxHalf - arm, fy + boxHalf);
    ctx.lineTo(fx + boxHalf, fy + boxHalf);
    ctx.lineTo(fx + boxHalf, fy + boxHalf - arm);
    ctx.stroke();

    // 3. Position zoomCamera & render 2.5x telephoto close-up into PiP
    const pipW = 460;
    const pipH = 270;
    const pipX = 24;
    const pipY = TOP_H + VIEW_H - pipH - 20;

    // Leader line from target bracket to PiP corner
    ctx.setLineDash([6, 5]);
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.78)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(pipX + pipW, pipY + 28);
    ctx.stroke();
    ctx.setLineDash([]);

    const zoomDist = 6.0;
    const zoomPitch = 0.62;
    const zoomYaw = this.camYaw + 0.14;
    const zHoriz = Math.cos(zoomPitch) * zoomDist;
    this.zoomCamera.position.set(
      focusWorld.x + Math.sin(zoomYaw) * zHoriz,
      focusWorld.y + Math.sin(zoomPitch) * zoomDist,
      focusWorld.z + Math.cos(zoomYaw) * zHoriz
    );
    this.zoomCamera.lookAt(focusWorld);
    this.zoomCamera.updateMatrixWorld();

    if (this.webglSupported && this.renderer) {
      this.renderer.setScissorTest(true);
      this.renderer.setViewport(0, VIEW_H - pipH, pipW, pipH);
      this.renderer.setScissor(0, VIEW_H - pipH, pipW, pipH);
      this.renderer.render(this.scene, this.zoomCamera);
      this.renderer.setScissorTest(false);
      this.renderer.setViewport(0, 0, VIEW_W, VIEW_H);

      ctx.fillStyle = '#050911';
      ctx.fillRect(pipX - 3, pipY - 30, pipW + 6, pipH + 33);
      ctx.drawImage(this.glCanvas, 0, 0, pipW, pipH, pipX, pipY, pipW, pipH);
      this._drawProjectedUnitLabels(ctx, engine, viewMode, this.zoomCamera, pipX, pipY, pipW, pipH);
    } else {
      ctx.fillStyle = '#09111e';
      ctx.fillRect(pipX, pipY - 28, pipW, pipH + 28);
    }

    // PiP Header & Border
    ctx.fillStyle = '#7c2d12';
    ctx.fillRect(pipX, pipY - 28, pipW, 28);
    ctx.fillStyle = '#fef3c7';
    ctx.font = 'bold 13px "Segoe UI", sans-serif';
    ctx.fillText(`🔍 局部放大特寫 2.5x｜${highlight.reason}`.slice(0, 34), pipX + 10, pipY - 9);

    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(pipX, pipY - 28, pipW, pipH + 28);
    ctx.restore();
  }

  _drawTopBroadcastBar(ctx, engine, viewMode, highlight, speedLabel, bgmTier = 'calm', mobileCounts = null, liveScores = null) {
    ctx.fillStyle = '#0d1522';
    ctx.fillRect(0, 0, STUDIO3D_W, TOP_H);
    ctx.strokeStyle = '#24354f';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, STUDIO3D_W, TOP_H);

    const blueHq = engine.units.find((u) => u.team === 'blue' && u.isHq);
    const redHq = engine.units.find((u) => u.team === 'red' && u.isHq);
    const counts = mobileCounts || {
      blue: engine.units.filter((u) => u.team === 'blue' && !u.isHq && u.alive).length,
      red: engine.units.filter((u) => u.team === 'red' && !u.isHq && u.alive).length,
    };
    const remSec = Math.max(0, MATCH_DURATION_SEC - Math.floor(engine.tick / TICK_RATE));
    const mm = String(Math.floor(remSec / 60)).padStart(2, '0');
    const ss = String(remSec % 60).padStart(2, '0');

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 16px "Segoe UI", sans-serif';
    ctx.fillText(`3D WebGL 1080P V3.0｜${engine.map.nameZh}`, 20, 30);

    ctx.fillStyle = remSec <= 30 ? '#f87171' : '#f8fafc';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText(`T-${mm}:${ss}`, 20, 66);

    const bProv = liveScores?.blue?.provisional ? '*' : '';
    const rProv = liveScores?.red?.provisional ? '*' : '';
    const bSc = liveScores ? `${liveScores.blue.total}分[${liveScores.blue.grade}${bProv}] ` : '';
    const rSc = liveScores ? `${liveScores.red.total}分[${liveScores.red.grade}${rProv}] ` : '';
    this._drawBigHqBar(ctx, 315, 14, 275, `藍營 ${bSc}(兵:${counts.blue})`, blueHq?.hp ?? 0, blueHq?.maxHp ?? 2400, '#38bdf8', counts.blue < 3);
    this._drawBigHqBar(ctx, 615, 14, 275, `紅營 ${rSc}(兵:${counts.red})`, redHq?.hp ?? 0, redHq?.maxHp ?? 2400, '#fb7185', counts.red < 3);

    const bx = 915;
    const isCrisis = bgmTier === 'crisis';
    ctx.fillStyle = highlight.active ? '#4c1d0b' : isCrisis ? '#450a0a' : '#132238';
    ctx.fillRect(bx, 12, 265, 60);
    ctx.strokeStyle = highlight.active ? '#f97316' : isCrisis ? '#ef4444' : '#334155';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, 12, 265, 60);
    ctx.fillStyle = highlight.active ? '#fdba74' : isCrisis ? '#fca5a5' : '#7dd3fc';
    ctx.font = 'bold 15px "Segoe UI", sans-serif';
    ctx.fillText(highlight.active ? `★ 高光時刻 (${speedLabel})` : `導播速度：${speedLabel}`, bx + 12, 36);
    ctx.fillStyle = isCrisis ? '#fecaca' : '#e2e8f0';
    ctx.font = 'bold 13px "Segoe UI", sans-serif';
    ctx.fillText(
      isCrisis
        ? '🔥 危機 BGM (<3 機動單位)'
        : highlight.active
        ? highlight.reason.slice(0, 17)
        : `視角：${viewMode === 'god' ? '上帝全開' : viewMode === 'blue' ? '藍方迷霧' : '紅方迷霧'}`,
      bx + 12,
      59
    );

    const wx = 1200;
    const ww = 700;
    ctx.fillStyle = engine.activeWeather.length > 0 ? '#361f06' : '#132033';
    ctx.fillRect(wx, 12, ww, 60);
    ctx.strokeStyle = engine.activeWeather.length > 0 ? '#f59e0b' : '#2a3d5a';
    ctx.strokeRect(wx, 12, ww, 60);
    if (engine.activeWeather.length > 0) {
      const w = engine.activeWeather[0];
      const wRem = Math.max(0, Math.ceil((w.endTick - engine.tick) / TICK_RATE));
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 16px "Segoe UI", sans-serif';
      ctx.fillText(`⚠ ${w.nameZh} [${w.zoneLabel}] (剩 ${wRem}s)`, wx + 16, 36);
      ctx.fillStyle = '#fef3c7';
      ctx.font = '14px "Segoe UI", sans-serif';
      ctx.fillText(w.summaryZh, wx + 16, 60);
    } else {
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 15px "Segoe UI", sans-serif';
      ctx.fillText('戰場天候穩定（左鍵拖曳旋轉 / 滾輪縮放 / 右鍵平移）', wx + 16, 36);
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '14px "Segoe UI", sans-serif';
      ctx.fillText(engine.eventLog[0]?.text || '等待戰局推進與動態事件觸發', wx + 16, 60);
    }
  }

  _drawBigHqBar(ctx, x, y, w, label, hp, maxHp, color, lowUnitAlert = false) {
    const pct = Math.max(0, Math.min(1, hp / maxHp));
    ctx.fillStyle = lowUnitAlert ? '#fbbf24' : '#f8fafc';
    ctx.font = 'bold 14px "Segoe UI", sans-serif';
    ctx.fillText(`${label}: ${Math.round(hp)}/${maxHp}`, x, y + 18);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x, y + 28, w, 22);
    ctx.fillStyle = color;
    ctx.fillRect(x, y + 28, w * pct, 22);
    ctx.strokeStyle = lowUnitAlert ? '#f59e0b' : '#475569';
    ctx.strokeRect(x, y + 28, w, 22);
  }

  _drawRightEsportsPanel(ctx, engine, viewMode, analysis, liveScores = null) {
    const x = VIEW_W;
    ctx.fillStyle = '#0f1724';
    ctx.fillRect(x, TOP_H, SIDE_W, STUDIO3D_H - TOP_H - BOT_H);
    ctx.strokeStyle = '#24354f';
    ctx.strokeRect(x, TOP_H, SIDE_W, STUDIO3D_H - TOP_H - BOT_H);

    let cy = TOP_H + 16;
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 15px "Segoe UI", sans-serif';
    ctx.fillText('即時主營血量曲線', x + 18, cy + 12);
    cy += 22;

    const chartW = SIDE_W - 36;
    const chartH = 110;
    ctx.fillStyle = '#09101a';
    ctx.fillRect(x + 18, cy, chartW, chartH);
    ctx.strokeStyle = '#1e2d44';
    ctx.strokeRect(x + 18, cy, chartW, chartH);

    if (analysis?.hpHistory?.length > 1) {
      const maxTicks = Math.max(1, analysis.totalTicks);
      const drawCurve = (field, color) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        let started = false;
        for (const pt of analysis.hpHistory) {
          if (pt.tick > engine.tick) break;
          const px = x + 18 + (pt.tick / maxTicks) * chartW;
          const py = cy + chartH - (pt[field] / 2400) * (chartH - 12) - 6;
          if (!started) {
            ctx.moveTo(px, py);
            started = true;
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
      };
      drawCurve('blueHq', '#38bdf8');
      drawCurve('redHq', '#fb7185');
    }
    cy += chartH + 16;

    // Live Tactical Score Card (Losing is never 0 pts)
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 15px "Segoe UI", sans-serif';
    ctx.fillText('即時戰局評分（輸非零分／滿分100）', x + 18, cy);
    cy += 10;

    const scH = 74;
    ctx.fillStyle = '#09101a';
    ctx.fillRect(x + 18, cy, chartW, scH);
    ctx.strokeStyle = '#1e2d44';
    ctx.strokeRect(x + 18, cy, chartW, scH);
    if (liveScores) {
      const b = liveScores.blue;
      const r = liveScores.red;
      const provTag = b.provisional ? ' 暫定' : '';
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 14px ui-monospace, sans-serif';
      ctx.fillText(`藍方 ${b.total} 分 [${b.grade}${provTag}]`, x + 28, cy + 23);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#fb7185';
      ctx.fillText(`紅方 ${r.total} 分 [${r.grade}${provTag}]`, x + 18 + chartW - 10, cy + 23);
      ctx.textAlign = 'left';

      // Proportion bar
      const sumSc = Math.max(1, b.total + r.total);
      const barW = chartW - 20;
      const bW = (b.total / sumSc) * barW;
      ctx.fillStyle = '#fb7185';
      ctx.fillRect(x + 28, cy + 31, barW, 8);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(x + 28, cy + 31, bW, 8);

      const dFocus = (viewMode === 'red' ? r : b).breakdown;
      const effFocus = (viewMode === 'red' ? r : b).efficiency;
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '11px ui-monospace, "Segoe UI", sans-serif';
      ctx.fillText(
        `營${dFocus.hqDamage} 殲${dFocus.combatElim} 控${dFocus.mapControl} 存${dFocus.survival} 賞${dFocus.tacticalBonus} 勝${dFocus.outcome}｜效率${effFocus}`,
        x + 28,
        cy + 60
      );
    }
    cy += scH + 18;

    const focusTeam = viewMode === 'red' ? 'red' : 'blue';
    ctx.fillStyle = focusTeam === 'blue' ? '#38bdf8' : '#fb7185';
    ctx.font = 'bold 15px "Segoe UI", sans-serif';
    ctx.fillText(`${focusTeam === 'blue' ? '藍方' : '紅方'} 部隊實況`, x + 18, cy);
    cy += 12;

    const units = engine.units.filter((u) => u.team === focusTeam && !u.isHq);
    for (const u of units) {
      ctx.fillStyle = u.alive ? '#152236' : '#1b141a';
      ctx.fillRect(x + 18, cy, chartW, 44);
      ctx.strokeStyle = u.alive ? '#283d5c' : '#43202b';
      ctx.strokeRect(x + 18, cy, chartW, 44);

      const g = colRowToGrid(Math.floor(u.x), Math.floor(u.y));
      ctx.fillStyle = u.alive ? '#f1f5f9' : '#64748b';
      ctx.font = 'bold 13px ui-monospace, monospace';
      ctx.fillText(`${u.id} ${UNIT_SPECS[u.type].shortZh} [${g}->${u.targetGrid}]`, x + 28, cy + 18);

      ctx.fillStyle = u.alive ? '#94a3b8' : '#ef4444';
      ctx.font = '12px "Segoe UI", sans-serif';
      ctx.fillText(
        u.alive ? `HP ${Math.round(u.hp)}/${u.maxHp} | ${STANCE_LABELS[u.stance]}/${FOCUS_LABELS[u.focus]}` : '已陣亡',
        x + 28,
        cy + 36
      );
      cy += 48;
    }

    cy += 8;
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 15px "Segoe UI", sans-serif';
    ctx.fillText('戰局關鍵快報', x + 18, cy);
    cy += 10;

    const recentEvents = (analysis?.events || [])
      .filter((e) => e.tick <= engine.tick)
      .slice(-6)
      .reverse();
    for (const ev of recentEvents) {
      if (cy > STUDIO3D_H - BOT_H - 26) break;
      ctx.fillStyle = ev.kind === 'last_mobile_kill' ? '#fbbf24' : ev.kind === 'bridge_broken' ? '#fb923c' : '#cbd5e1';
      ctx.font = '13px "Segoe UI", sans-serif';
      ctx.fillText(`[${ev.sec}s] ${ev.text}`.slice(0, 32), x + 18, cy + 16);
      cy += 23;
    }
  }

  _drawBottomSubtitleBar(ctx, activeThoughts, highlight) {
    const y = STUDIO3D_H - BOT_H;
    ctx.fillStyle = '#0b121e';
    ctx.fillRect(0, y, STUDIO3D_W, BOT_H);
    ctx.strokeStyle = '#24354f';
    ctx.strokeRect(0, y, STUDIO3D_W, BOT_H);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 17px "Segoe UI", sans-serif';
    ctx.fillText(`藍方指揮獨白：${activeThoughts.blue || '執行戰前既定路線...'}`, 24, y + 44);

    ctx.fillStyle = '#fb7185';
    ctx.font = 'bold 17px "Segoe UI", sans-serif';
    ctx.fillText(`紅方指揮獨白：${activeThoughts.red || '執行高地防禦與推進...'}`, 24, y + 84);

    if (highlight.active) {
      ctx.fillStyle = '#f97316';
      ctx.font = 'bold 18px "Segoe UI", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(`🎬 3D 自動高光慢放：${highlight.reason}`, STUDIO3D_W - 28, y + 66);
      ctx.textAlign = 'left';
    }
  }

  _drawVictoryBanner(ctx, engine, liveScores = null) {
    ctx.fillStyle = 'rgba(5, 8, 15, 0.72)';
    ctx.fillRect(0, TOP_H, VIEW_W, VIEW_H);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(VIEW_W / 2 - 340, TOP_H + VIEW_H / 2 - 120, 680, 240);
    ctx.strokeStyle = engine.winner === 'blue' ? '#38bdf8' : engine.winner === 'red' ? '#fb7185' : '#eab308';
    ctx.lineWidth = 4;
    ctx.strokeRect(VIEW_W / 2 - 340, TOP_H + VIEW_H / 2 - 120, 680, 240);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 40px "Segoe UI", sans-serif';
    ctx.fillText(
      engine.winner === 'blue' ? '藍方獲勝！' : engine.winner === 'red' ? '紅方獲勝！' : '雙方平手！',
      VIEW_W / 2,
      TOP_H + VIEW_H / 2 - 48
    );
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '19px "Segoe UI", sans-serif';
    ctx.fillText(engine.winReason, VIEW_W / 2, TOP_H + VIEW_H / 2 - 6);

    if (liveScores) {
      const b = liveScores.blue;
      const r = liveScores.red;
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 26px ui-monospace, "Segoe UI", sans-serif';
      ctx.fillText(`藍方 ${b.total} 分 [${b.grade}]   vs   紅方 ${r.total} 分 [${r.grade}]`, VIEW_W / 2, TOP_H + VIEW_H / 2 + 46);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '14px "Segoe UI", sans-serif';
      ctx.fillText('勝負佔 25 分（落敗保底 5 分），戰場表現佔 75 分', VIEW_W / 2, TOP_H + VIEW_H / 2 + 84);
    }
    ctx.textAlign = 'left';
  }

  renderPosterToCanvas(targetCanvas, engine, analysis, replay) {
    targetCanvas.width = STUDIO3D_W;
    targetCanvas.height = STUDIO3D_H;
    const ctx = targetCanvas.getContext('2d');
    ctx.fillStyle = '#0b121e';
    ctx.fillRect(0, 0, STUDIO3D_W, STUDIO3D_H);

    ctx.fillStyle = '#131f33';
    ctx.fillRect(40, 36, STUDIO3D_W - 80, 150);
    ctx.strokeStyle = engine.winner === 'blue' ? '#38bdf8' : '#fb7185';
    ctx.lineWidth = 3;
    ctx.strokeRect(40, 36, STUDIO3D_W - 80, 150);

    ctx.fillStyle = '#7dd3fc';
    ctx.font = 'bold 20px "Segoe UI", sans-serif';
    ctx.fillText(`AI 視覺戰術沙盤競技場 3D 版｜戰報總結海報（${engine.map.nameZh}）`, 72, 80);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 46px "Segoe UI", sans-serif';
    const title = engine.winner === 'blue' ? '藍方勝利 VICTORY' : engine.winner === 'red' ? '紅方勝利 VICTORY' : '雙方平手 DRAW';
    ctx.fillText(title, 72, 146);

    const bHq = engine.units.find((u) => u.team === 'blue' && u.isHq);
    const rHq = engine.units.find((u) => u.team === 'red' && u.isHq);
    const fs = analysis?.finalScores;
    ctx.textAlign = 'right';
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 30px ui-monospace, monospace';
    const scoreTag = fs ? `｜評分 ${fs.blue.total}[${fs.blue.grade}] vs ${fs.red.total}[${fs.red.grade}]` : '';
    ctx.fillText(`藍營 ${Math.round(bHq?.hp || 0)}  vs  紅營 ${Math.round(rHq?.hp || 0)}${scoreTag}`, STUDIO3D_W - 72, 118);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '18px "Segoe UI", sans-serif';
    ctx.fillText(`${replay?.winReason || engine.winReason}｜總指令 ${replay?.commands?.length || 0} 筆`, STUDIO3D_W - 72, 156);
    ctx.textAlign = 'left';

    // Embed live 3D snapshot on top-left
    if (this.webglSupported && this.renderer) {
      this._ensureMapBuilt(engine);
      this._ensureUnitsBuilt(engine);
      this._updateDynamic3D(engine, 'god', { active: false });
      this.renderer.render(this.scene, this.camera);
      ctx.drawImage(this.glCanvas, 40, 215, 720, 422);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.strokeRect(40, 215, 720, 422);
    }

    // HP Curve Chart
    const cx = 785;
    const cy = 215;
    const cw = 480;
    const ch = 422;
    ctx.fillStyle = '#111b2b';
    ctx.fillRect(cx, cy, cw, ch);
    ctx.strokeStyle = '#263954';
    ctx.strokeRect(cx, cy, cw, ch);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 20px "Segoe UI", sans-serif';
    ctx.fillText('主營血量戰局走勢圖', cx + 20, cy + 36);

    if (analysis?.hpHistory?.length > 1) {
      const maxT = Math.max(1, analysis.totalTicks);
      for (const [key, col] of [['blueHq', '#38bdf8'], ['redHq', '#fb7185']]) {
        ctx.strokeStyle = col;
        ctx.lineWidth = 4;
        ctx.beginPath();
        analysis.hpHistory.forEach((pt, idx) => {
          const px = cx + 28 + (pt.tick / maxT) * (cw - 56);
          const py = cy + ch - 36 - (pt[key] / 2400) * (ch - 100);
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
      }
    }

    // Right: Highlights Timeline
    const rx = 1290;
    const rw = STUDIO3D_W - rx - 40;
    ctx.fillStyle = '#111b2b';
    ctx.fillRect(rx, cy, rw, 810);
    ctx.strokeStyle = '#263954';
    ctx.strokeRect(rx, cy, rw, 810);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 20px "Segoe UI", sans-serif';
    ctx.fillText('關鍵轉折與擊殺事件', rx + 20, cy + 36);

    let ey = cy + 78;
    for (const ev of (analysis?.events || []).slice(0, 18)) {
      ctx.fillStyle = ev.kind === 'last_mobile_kill' ? '#fbbf24' : '#e2e8f0';
      ctx.font = '16px "Segoe UI", sans-serif';
      ctx.fillText(`[${ev.sec}s] ${ev.text}`.slice(0, 32), rx + 20, ey);
      ey += 38;
    }

    // Bottom Left: Roster
    ctx.fillStyle = '#111b2b';
    ctx.fillRect(40, 665, 1225, 360);
    ctx.strokeStyle = '#263954';
    ctx.strokeRect(40, 665, 1225, 360);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 22px "Segoe UI", sans-serif';
    ctx.fillText('雙方終局參戰陣容', 64, 708);

    const drawTeamSummary = (team, tx, label, color) => {
      const tScore = fs?.[team];
      ctx.fillStyle = color;
      ctx.font = 'bold 20px "Segoe UI", sans-serif';
      ctx.fillText(
        tScore ? `${label} — ${tScore.total} 分 [${tScore.grade}]` : label,
        tx,
        748
      );
      if (tScore) {
        const d = tScore.breakdown;
        ctx.fillStyle = '#94a3b8';
        ctx.font = '14px ui-monospace, "Segoe UI", sans-serif';
        ctx.fillText(
          `營${d.hqDamage} / 殲${d.combatElim} / 控${d.mapControl} / 存${d.survival} / 賞${d.tacticalBonus} / 勝${d.outcome}`,
          tx,
          772
        );
      }
      let uy = 804;
      for (const u of engine.units.filter((x) => x.team === team && !x.isHq)) {
        ctx.fillStyle = u.alive ? '#e2e8f0' : '#64748b';
        ctx.font = '17px ui-monospace, monospace';
        ctx.fillText(`${u.id} ${UNIT_SPECS[u.type].shortZh}: ${u.alive ? `存活 (${Math.round(u.hp)}/${u.maxHp})` : '已陣亡'}`, tx, uy);
        uy += 32;
      }
    };
    drawTeamSummary('blue', 64, `藍方 (${replay?.players?.blue || 'Blue'})`, '#38bdf8');
    drawTeamSummary('red', 640, `紅方 (${replay?.players?.red || 'Red'})`, '#fb7185');
  }
}

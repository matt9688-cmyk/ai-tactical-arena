const COMPONENT_NUM = {
  SCALAR: 1,
  VEC2: 2,
  VEC3: 3,
  VEC4: 4,
  MAT4: 16,
};

function readAccessorArray(gltf, binBuffer, accIdx) {
  const acc = gltf.accessors[accIdx];
  const bv = gltf.bufferViews[acc.bufferView];
  const byteOffset = (bv.byteOffset || 0) + (acc.byteOffset || 0);
  const compCount = COMPONENT_NUM[acc.type] || 3;
  const count = acc.count;
  const dv = new DataView(binBuffer, bv.byteOffset || 0, bv.byteLength);

  if (acc.componentType === 5126) {
    // FLOAT
    const stride = bv.byteStride || compCount * 4;
    const out = new Float32Array(count * compCount);
    let pos = acc.byteOffset || 0;
    for (let i = 0; i < count; i++) {
      for (let c = 0; c < compCount; c++) {
        out[i * compCount + c] = dv.getFloat32(pos + c * 4, true);
      }
      pos += stride;
    }
    return out;
  }

  if (acc.componentType === 5123) {
    // UNSIGNED_SHORT
    const stride = bv.byteStride || compCount * 2;
    const out = new Uint16Array(count * compCount);
    let pos = acc.byteOffset || 0;
    for (let i = 0; i < count; i++) {
      for (let c = 0; c < compCount; c++) {
        out[i * compCount + c] = dv.getUint16(pos + c * 2, true);
      }
      pos += stride;
    }
    return out;
  }

  if (acc.componentType === 5125) {
    // UNSIGNED_INT
    const stride = bv.byteStride || compCount * 4;
    const out = new Uint32Array(count * compCount);
    let pos = acc.byteOffset || 0;
    for (let i = 0; i < count; i++) {
      for (let c = 0; c < compCount; c++) {
        out[i * compCount + c] = dv.getUint32(pos + c * 4, true);
      }
      pos += stride;
    }
    return out;
  }

  if (acc.componentType === 5121) {
    // UNSIGNED_BYTE
    const out = new Uint16Array(count * compCount);
    const bytes = new Uint8Array(binBuffer, byteOffset, count * compCount);
    for (let i = 0; i < bytes.length; i++) out[i] = bytes[i];
    return out;
  }

  throw new Error(`Unsupported GLB componentType: ${acc.componentType}`);
}

function buildMaterials(gltf, THREE) {
  const mats = [];
  for (const m of gltf.materials || []) {
    const pbr = m.pbrMetallicRoughness || {};
    const base = Array.isArray(pbr.baseColorFactor) ? pbr.baseColorFactor : [0.8, 0.8, 0.8, 1];
    const emissive = Array.isArray(m.emissiveFactor) ? m.emissiveFactor : [0, 0, 0];
    const color = new THREE.Color().setRGB(base[0], base[1], base[2]);
    const emColor = new THREE.Color().setRGB(emissive[0], emissive[1], emissive[2]);
    const hasEmissive = emissive[0] + emissive[1] + emissive[2] > 0.01;

    const mat = new THREE.MeshStandardMaterial({
      name: m.name || 'GLB_Mat',
      color,
      metalness: typeof pbr.metallicFactor === 'number' ? pbr.metallicFactor : 0.4,
      roughness: typeof pbr.roughnessFactor === 'number' ? pbr.roughnessFactor : 0.45,
      emissive: emColor,
      emissiveIntensity: hasEmissive ? 1.45 : 0.0,
    });
    if (typeof base[3] === 'number' && base[3] < 0.99) {
      mat.transparent = true;
      mat.opacity = base[3];
    }
    mats.push(mat);
  }
  return mats;
}

export function parseGlbToThreeGroup(arrayBuffer, THREE) {
  const dv = new DataView(arrayBuffer);
  const magic = dv.getUint32(0, true);
  if (magic !== 0x46546c67) {
    throw new Error('Invalid GLB magic header');
  }
  const version = dv.getUint32(4, true);
  if (version !== 2) {
    throw new Error(`Unsupported GLB version: ${version}`);
  }
  const totalLen = dv.getUint32(8, true);

  let offset = 12;
  let gltf = null;
  let binBuffer = null;

  while (offset < totalLen) {
    const chunkLen = dv.getUint32(offset, true);
    const chunkType = dv.getUint32(offset + 4, true);
    const dataStart = offset + 8;
    if (chunkType === 0x4e4f534a) {
      const jsonStr = new TextDecoder().decode(new Uint8Array(arrayBuffer, dataStart, chunkLen));
      gltf = JSON.parse(jsonStr);
    } else if (chunkType === 0x004e4942) {
      binBuffer = arrayBuffer.slice(dataStart, dataStart + chunkLen);
    }
    offset = dataStart + chunkLen;
  }

  if (!gltf || !binBuffer) {
    throw new Error('GLB missing JSON or BIN chunk');
  }

  const materials = buildMaterials(gltf, THREE);
  const defaultMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.4, metalness: 0.5 });

  const createNodeObj = (nodeIdx) => {
    const node = gltf.nodes[nodeIdx];
    let obj;
    if (typeof node.mesh === 'number') {
      const gltfMesh = gltf.meshes[node.mesh];
      if (gltfMesh.primitives.length === 1) {
        obj = createPrimitiveMesh(gltfMesh.primitives[0], node.name || '');
      } else {
        obj = new THREE.Group();
        obj.name = node.name || '';
        for (const prim of gltfMesh.primitives) {
          obj.add(createPrimitiveMesh(prim, ''));
        }
      }
    } else {
      obj = new THREE.Group();
      obj.name = node.name || '';
    }

    if (Array.isArray(node.matrix)) {
      const m = new THREE.Matrix4().fromArray(node.matrix);
      m.decompose(obj.position, obj.quaternion, obj.scale);
    } else {
      if (Array.isArray(node.translation)) {
        obj.position.set(node.translation[0], node.translation[1], node.translation[2]);
      }
      if (Array.isArray(node.rotation)) {
        obj.quaternion.set(node.rotation[0], node.rotation[1], node.rotation[2], node.rotation[3]);
      }
      if (Array.isArray(node.scale)) {
        obj.scale.set(node.scale[0], node.scale[1], node.scale[2]);
      }
    }

    if (Array.isArray(node.children)) {
      for (const chIdx of node.children) {
        obj.add(createNodeObj(chIdx));
      }
    }
    return obj;
  };

  const createPrimitiveMesh = (prim, name) => {
    const geo = new THREE.BufferGeometry();
    const attrs = prim.attributes || {};
    if (typeof attrs.POSITION === 'number') {
      const pos = readAccessorArray(gltf, binBuffer, attrs.POSITION);
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    }
    if (typeof attrs.NORMAL === 'number') {
      const nrm = readAccessorArray(gltf, binBuffer, attrs.NORMAL);
      geo.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
    } else if (typeof geo.computeVertexNormals === 'function') {
      geo.computeVertexNormals();
    }
    if (typeof attrs.TEXCOORD_0 === 'number') {
      const uv = readAccessorArray(gltf, binBuffer, attrs.TEXCOORD_0);
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    }
    if (typeof prim.indices === 'number') {
      const idx = readAccessorArray(gltf, binBuffer, prim.indices);
      geo.setIndex(new THREE.BufferAttribute(idx, 1));
    }

    const mat = typeof prim.material === 'number' && materials[prim.material] ? materials[prim.material] : defaultMat;
    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = name;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };

  const root = new THREE.Group();
  const sceneIdx = typeof gltf.scene === 'number' ? gltf.scene : 0;
  const sceneDef = (gltf.scenes && gltf.scenes[sceneIdx]) || { nodes: [] };
  for (const nIdx of sceneDef.nodes || []) {
    root.add(createNodeObj(nIdx));
  }
  return root;
}

export function decodeBase64Glb(base64, THREE) {
  let bytes;
  if (typeof atob === 'function') {
    const bin = atob(base64);
    bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  } else {
    bytes = new Uint8Array(Buffer.from(base64, 'base64'));
  }
  return parseGlbToThreeGroup(bytes.buffer, THREE);
}

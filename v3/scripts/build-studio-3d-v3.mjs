import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const V3_ROOT = path.resolve(__dirname, '..');
const V2_ROOT = path.resolve(V3_ROOT, '..', 'v2');

const MODULE_FILES = [
  { root: V3_ROOT, rel: 'src/constants.js' },
  { root: V3_ROOT, rel: 'src/maps.js' },
  { root: V3_ROOT, rel: 'src/engine.js' },
  { root: V3_ROOT, rel: 'src/pcCommander.js' },
  { root: V3_ROOT, rel: 'src/scoring.js' },
  { root: V3_ROOT, rel: 'studio/highlightAnalyzer.js' },
  { root: V2_ROOT, rel: 'vendor/audioAssets.js' },
  { root: V2_ROOT, rel: 'vendor/meshAssets.js' },
  { root: V3_ROOT, rel: 'studio3d/audio3d.js' },
  { root: V3_ROOT, rel: 'studio3d/glbLoader.js' },
  { root: V3_ROOT, rel: 'studio/gifEncoder.js' },
  { root: V3_ROOT, rel: 'studio3d/renderer3d.js' },
  { root: V3_ROOT, rel: 'studio3d/studio3dApp.js' },
];

function stripModuleSyntax(code, label) {
  let out = code.replace(/^\s*import\s+(?:[\s\S]*?\s+from\s+)?['"][^'"]+['"];?\s*$/gm, '');
  out = out.replace(/^export\s+(?=(?:async\s+)?function\b|const\b|let\b|var\b|class\b)/gm, '');
  out = out.replace(/<\/script>/gi, '<\\/script>');
  return `\n// === ${label} ===\n${out.trim()}\n`;
}

async function build() {
  const html = await fs.readFile(path.join(V3_ROOT, 'studio3d/index.html'), 'utf8');
  const css = await fs.readFile(path.join(V3_ROOT, 'studio3d/styles.css'), 'utf8');
  const threeCode = (await fs.readFile(path.join(V2_ROOT, 'vendor/three.min.js'), 'utf8')).replace(
    /<\/script>/gi,
    '<\\/script>'
  );

  const chunks = [];
  for (const item of MODULE_FILES) {
    const src = await fs.readFile(path.join(item.root, item.rel), 'utf8');
    chunks.push(stripModuleSyntax(src, item.rel));
  }

  const bundledJs = `(() => {\n'use strict';\n${chunks.join('\n')}\n})();`;

  let outHtml = html.replace(
    '<link rel="stylesheet" href="/styles.css" />',
    `<style>\n${css.trim()}\n  </style>`
  );
  outHtml = outHtml.replace(
    '<script src="/vendor/three.min.js"></script>',
    `<script>\n${threeCode}\n  </script>`
  );
  outHtml = outHtml.replace(
    '<script type="module" src="/studio3dApp.js"></script>',
    `<script>\n${bundledJs}\n  </script>`
  );

  const distDir = path.join(V3_ROOT, 'dist');
  await fs.mkdir(distDir, { recursive: true });
  const outPath = path.join(distDir, 'replay-studio-3d-v3-offline.html');
  await fs.writeFile(outPath, outHtml, 'utf8');

  const stat = await fs.stat(outPath);
  const kb = (stat.size / 1024).toFixed(1);
  console.log(`Built V3 3D Studio offline HTML: ${outPath} (${kb} KB / ${stat.size} bytes)`);
  if (stat.size >= 10 * 1024 * 1024) {
    throw new Error(`V3 3D Studio bundle size ${stat.size} bytes exceeds 10 MB limit!`);
  }
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});

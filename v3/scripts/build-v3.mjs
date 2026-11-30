import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const V3_ROOT = path.resolve(__dirname, '..');

const MODULE_FILES = [
  'src/constants.js',
  'src/maps.js',
  'src/engine.js',
  'src/pcCommander.js',
  'src/scoring.js',
  'public/renderer-v2.js',
  'public/aiClient.js',
  'public/app.js',
];

function stripModuleSyntax(code, label) {
  let out = code.replace(/^\s*import\s+(?:[\s\S]*?\s+from\s+)?['"][^'"]+['"];?\s*$/gm, '');
  out = out.replace(/^export\s+(?=(?:async\s+)?function\b|const\b|let\b|var\b|class\b)/gm, '');
  out = out.replace(/<\/script>/gi, '<\\/script>');
  return `\n// === ${label} ===\n${out.trim()}\n`;
}

async function build() {
  const html = await fs.readFile(path.join(V3_ROOT, 'public/index.html'), 'utf8');
  const css = await fs.readFile(path.join(V3_ROOT, 'public/styles.css'), 'utf8');

  const chunks = [];
  for (const relPath of MODULE_FILES) {
    const src = await fs.readFile(path.join(V3_ROOT, relPath), 'utf8');
    chunks.push(stripModuleSyntax(src, relPath));
  }

  const bundledJs = `(() => {\n'use strict';\n${chunks.join('\n')}\n})();`;

  let outHtml = html.replace(
    '<link rel="stylesheet" href="/styles.css" />',
    `<style>\n${css.trim()}\n  </style>`
  );
  outHtml = outHtml.replace(
    '<script type="module" src="/app.js"></script>',
    `<script>\n${bundledJs}\n  </script>`
  );

  const distDir = path.join(V3_ROOT, 'dist');
  await fs.mkdir(distDir, { recursive: true });
  const outPath = path.join(distDir, 'ai-tactical-arena-v3-offline.html');
  await fs.writeFile(outPath, outHtml, 'utf8');

  const stat = await fs.stat(outPath);
  const kb = (stat.size / 1024).toFixed(1);
  console.log(`Built V3 offline HTML: ${outPath} (${kb} KB / ${stat.size} bytes)`);
  if (stat.size >= 1024 * 1024) {
    throw new Error(`Bundle size ${stat.size} bytes exceeds 1 MB limit!`);
  }
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});

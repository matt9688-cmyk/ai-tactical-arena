/**
 * 發布前檢查：找出 API 金鑰、個人路徑、電子郵件。
 *
 * 用法：
 *   node tools/scan_release.mjs <資料夾>            # 只列出問題
 *   node tools/scan_release.mjs <資料夾> --redact   # 把紀錄檔（.json/.jsonl/.md/.txt）中的個人路徑換成 <local>
 *
 * 結束代碼：0＝沒有問題；1＝發現金鑰或個人資料（--redact 後只剩金鑰才會是 1）
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const SKIP_DIRS = new Set(['node_modules', '.git']);
const TEXT_EXT = new Set(['.js', '.mjs', '.cjs', '.json', '.jsonl', '.md', '.txt', '.yml', '.yaml', '.html', '.css', '.bat', '.ps1', '.patch', '.log']);
const REDACT_EXT = new Set(['.json', '.jsonl', '.md', '.txt', '.log']);

const SECRET_RULES = [
  ['Google API 金鑰', /AIza[0-9A-Za-z_-]{30,}/g],
  ['Anthropic 金鑰', /sk-ant-[A-Za-z0-9_-]{20,}/g],
  ['OpenAI 類金鑰', /\bsk-(?!ant-)[A-Za-z0-9_-]{20,}/g],
  ['GitHub token', /\bgh[pousr]_[A-Za-z0-9]{30,}/g],
  ['金鑰指定', /\b[A-Z_]*API_KEY\s*[=:]\s*["']?[A-Za-z0-9_\-]{16,}/g],
];
const PERSONAL_RULES = [
  ['Windows 使用者路徑', /[A-Za-z]:[\\/]+Users[\\/]+[^\\/\s"'`|)]+/g],
  ['macOS 使用者路徑', /\/Users\/[^/\s"'`|)]+/g],
  ['Linux 家目錄', /\/home\/[A-Za-z0-9._-]+/g],
  ['雲端硬碟路徑', /[A-Za-z]:[\\/]+(我的雲端硬碟|My Drive)[^\s"'`|)]*/g],
  ['電子郵件', /[A-Za-z0-9._%+-]+@(?!example\.)[A-Za-z0-9-]+\.[A-Za-z.]{2,}/g],
];
const ALLOW = [/noreply@anthropic\.com/, /users\.noreply\.github\.com/, /@types\//, /@napi-rs\//];

async function* walk(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

export async function scan(root, { redact = false } = {}) {
  const findings = [];
  let redacted = 0;
  for await (const file of walk(root)) {
    const ext = path.extname(file).toLowerCase();
    if (!TEXT_EXT.has(ext)) continue;
    let text = await fs.readFile(file, 'utf8');
    const rel = path.relative(root, file);
    if (redact && REDACT_EXT.has(ext)) {
      let changed = text;
      for (const [, re] of PERSONAL_RULES.slice(0, 4)) changed = changed.replace(re, '<local>');
      changed = changed.replace(PERSONAL_RULES[4][1], (m) => (ALLOW.some((a) => a.test(m)) ? m : '<email>'));
      if (changed !== text) {
        await fs.writeFile(file, changed);
        redacted++;
        text = changed;
      }
    }
    const lines = text.split(/\r?\n/);
    lines.forEach((line, i) => {
      for (const [kind, re] of [...SECRET_RULES.map((r) => [...r, '金鑰']), ...PERSONAL_RULES.map((r) => [...r, '個人資料'])]) {
        re.lastIndex = 0;
        for (const m of line.matchAll(re)) {
          if (ALLOW.some((a) => a.test(m[0]))) continue;
          findings.push({ file: rel, line: i + 1, kind, match: m[0].slice(0, 60) });
        }
      }
    });
  }
  return { findings, redacted };
}

if (process.argv[1] && path.resolve(process.argv[1]).endsWith(path.join('tools', 'scan_release.mjs'))) {
  const root = path.resolve(process.argv[2] || '.');
  const redact = process.argv.includes('--redact');
  const { findings, redacted } = await scan(root, { redact });
  if (redact) console.log(`已遮蔽個人路徑的檔案：${redacted} 個`);
  if (!findings.length) {
    console.log('✅ 沒有發現金鑰或個人資料');
    process.exit(0);
  }
  console.log(`⚠️ 發現 ${findings.length} 處：`);
  for (const f of findings.slice(0, 200)) console.log(`  [${f.kind}] ${f.file}:${f.line}  ${f.match}`);
  if (findings.length > 200) console.log(`  …另有 ${findings.length - 200} 處`);
  process.exit(1);
}

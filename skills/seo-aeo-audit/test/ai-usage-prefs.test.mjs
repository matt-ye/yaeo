/*
 * AI 使用偏好的規則測試（2026-12 新增）。
 *
 *   L1-BING-AI-PREF-INVALID       — meta Bingbot 的值不在官方清單
 *   L3-AI-GROUNDING-OPTOUT        — 退出（或部分退出）Bing／Copilot 的 AI 回答
 *   SITE-ROBOTS-USAGE-INVALID     — robots.txt 的 __usage_ai-training 寫錯，或寫了不存在的 grounding 版本
 *   SITE-NOARCHIVE-AI-TRANSITION  — 舊的 noarchive／nocache 在 2027-03-01 後不再是 AI 偏好
 *
 * 出處：Bing Search Blog 2026-10-30（逐字核對 2026-12-15）、Google gen-ai-controls。
 *
 * ⚠ 這組規則最容易壞在兩個方向：
 *   1. 拼法。`__usage_ai-training` 是 usage 前兩個底線、後一個——研究代理轉述時
 *      就寫成 `__usage__ai-training`。robots.txt 對不認得的 user-agent 不會報錯，
 *      所以正確拼法要被斷言釘住，不然有人「修正」規則時會把錯的寫法變成標準。
 *   2. 把合法選擇當錯誤。明示 allow、只寫正確的 __usage_ai-training、noindex 頁退出
 *      grounding，都不該報；反向案例才是這支測試真正要守的東西。
 *
 * 零相依，直接跑：node skills/seo-aeo-audit/test/ai-usage-prefs.test.mjs
 */
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const CHECKER = join(HERE, '..', 'scripts', 'seo-check.mjs');
const ROOT = join(tmpdir(), 'yaeo-ai-usage-prefs-test');

const PROSE = `<p>This fixture carries enough ordinary prose that the thin-content rule stays quiet and
  only the rules under test speak up. It describes a small experiment, the conditions it ran under,
  and what came out of it, in plain sentences that a reader could follow without any other page.</p>`;

/** 一頁 HTML；head 放額外的 <meta> */
function html({ title = 'Fixture page for AI usage preferences', head = '' } = {}) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>${title}</title>
<meta name="description" content="A fixture page for the AI usage preference checks, written long enough to keep the description rule quiet.">
<link rel="canonical" href="https://example.com/">
${head}
</head><body><nav><a href="/a/">A</a> <a href="/b/">B</a></nav>
<main><h1>${title}</h1>${PROSE}</main></body></html>`;
}

/** 寫一組檔案，跑檢核器，回傳 findings */
function run(files) {
  rmSync(ROOT, { recursive: true, force: true });
  for (const [p, content] of Object.entries(files)) {
    const full = join(ROOT, p);
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, content, 'utf8');
  }
  let out = '';
  try {
    out = execFileSync(process.execPath, [CHECKER, '--dir', ROOT, '--json'], { encoding: 'utf8' });
  } catch (err) {
    out = (err.stdout ?? '') + (err.stderr ?? '');
  }
  try { return JSON.parse(out).findings ?? []; } catch {
    console.log('      檢核器輸出無法解析為 JSON：', out.slice(0, 300));
    return [];
  }
}

let failed = 0;
const check = (ok, label, detail = '') => {
  console.log(`${ok ? '✓' : '✗'} ${label}`);
  if (!ok) { failed++; if (detail) console.log(`      ${detail}`); }
};
const has = (fs, code) => fs.some((f) => f.code === code);
const levelOf = (fs, code) => (fs.find((f) => f.code === code) ?? {}).level ?? null;
const msgOf = (fs, code) => (fs.find((f) => f.code === code) ?? {}).msg ?? '';
const bing = (content) => `<meta name="Bingbot" content="${content}">`;

/* ── meta Bingbot 的值 ──────────────────────────────────────────────── */
let fs = run({ 'index.html': html({ head: bing('ai-training:disallow') }) });
check(!has(fs, 'L1-BING-AI-PREF-INVALID') && !has(fs, 'L3-AI-GROUNDING-OPTOUT'),
  'ai-training:disallow 是合法值，而且不影響 AI 回答 → 兩條都不報');

fs = run({ 'index.html': html({ head: bing('ai-training:disallowextended') }) });
check(levelOf(fs, 'L1-BING-AI-PREF-INVALID') === 'warn',
  'training 沒有 disallowextended（那是 grounding 才有的）→ L1-BING-AI-PREF-INVALID warn',
  `實際 ${levelOf(fs, 'L1-BING-AI-PREF-INVALID') ?? '（沒報）'}`);

fs = run({ 'index.html': html({ head: bing('ai-grounding:block') }) });
check(has(fs, 'L1-BING-AI-PREF-INVALID') && !has(fs, 'L3-AI-GROUNDING-OPTOUT'),
  '寫錯的值（block）→ 報 INVALID，但不報 OPTOUT：寫錯的值本來就不會生效');

fs = run({ 'index.html': html({ head: bing('AI-Grounding:Disallow') }) });
check(levelOf(fs, 'L3-AI-GROUNDING-OPTOUT') === 'info' && !has(fs, 'L1-BING-AI-PREF-INVALID'),
  '大小寫不同的 ai-grounding:disallow → 視為同一個值，報 OPTOUT info');

fs = run({ 'index.html': html({ head: bing('ai-grounding:disallowextended') }) });
check(/第三方/.test(msgOf(fs, 'L3-AI-GROUNDING-OPTOUT')),
  'disallowextended → 訊息講清楚是「只退第三方 grounding」，不是全退');

/* 官方範例的寫法：training 與 grounding 各一個 <meta name="Bingbot">。第一版只讀第一個 */
fs = run({ 'index.html': html({ head: bing('ai-training:disallow') + bing('ai-grounding:disallow') }) });
check(has(fs, 'L3-AI-GROUNDING-OPTOUT'), '兩個 Bingbot meta（training＋grounding）→ 第二個的 grounding 也要讀到');
fs = run({ 'index.html': html({ head: bing('ai-training:disallow') + bing('ai-grounding:disalow') }) });
check(has(fs, 'L1-BING-AI-PREF-INVALID'), '第二個 Bingbot meta 拼錯（disalow）→ 照樣報 INVALID');

fs = run({ 'index.html': html({ head: bing('ai-grounding:allow') }) });
check(!has(fs, 'L3-AI-GROUNDING-OPTOUT') && !has(fs, 'L1-BING-AI-PREF-INVALID'),
  '⟲ 明示 ai-grounding:allow → 都不報（原文說可以明示允許）');

fs = run({ 'index.html': html({ head: `<meta name="robots" content="noindex">${bing('ai-grounding:disallow')}` }) });
check(!has(fs, 'L3-AI-GROUNDING-OPTOUT'),
  '⟲ noindex 頁退出 grounding → 不報（本來就不會出現，理由同 L3-AI-SNIPPET-BLOCKED）');

/* ── robots.txt 的共用訓練偏好 ──────────────────────────────────────── */
const ROBOTS_OK = 'User-Agent: __usage_ai-training\nDisallow: /\n\nUser-agent: *\nAllow: /\n';
fs = run({ 'index.html': html(), 'robots.txt': ROBOTS_OK });
check(!has(fs, 'SITE-ROBOTS-USAGE-INVALID'), '⟲ 正確的 __usage_ai-training（兩個底線＋一個底線）→ 不報');
check(!has(fs, 'SITE-AI-CRAWLER-UNSPECIFIED'), '⟲ 只寫了 __usage_ai-training 也算對 AI 表態 → 不報「未表態」');
check(/__usage_ai-training：全站 Disallow/.test(msgOf(fs, 'SITE-AI-POLICY')),
  'SITE-AI-POLICY 把共用訓練偏好的狀態列出來', `實際「${msgOf(fs, 'SITE-AI-POLICY')}」`);

fs = run({ 'index.html': html(), 'robots.txt': 'User-Agent: __usage__ai-training\nDisallow: /\n' });
check(levelOf(fs, 'SITE-ROBOTS-USAGE-INVALID') === 'warn',
  'usage 後面兩個底線（__usage__ai-training）→ SITE-ROBOTS-USAGE-INVALID warn',
  `實際 ${levelOf(fs, 'SITE-ROBOTS-USAGE-INVALID') ?? '（沒報）'}`);

fs = run({ 'index.html': html(), 'robots.txt': 'User-Agent: __usage_ai-grounding\nDisallow: /\n' });
check(/沒有 robots\.txt 版本/.test(msgOf(fs, 'SITE-ROBOTS-USAGE-INVALID')),
  'robots.txt 寫 __usage_ai-grounding → 報錯，並說明 grounding 只能逐頁設定');

/* ── noarchive／nocache 的過渡 ─────────────────────────────────────── */
fs = run({
  'a/index.html': html({ title: 'Page with noarchive only', head: '<meta name="robots" content="noarchive">' }),
  'b/index.html': html({ title: 'Page with bingbot nocache', head: bing('nocache') }),
});
check(levelOf(fs, 'SITE-NOARCHIVE-AI-TRANSITION') === 'info' && /^2 頁/.test(msgOf(fs, 'SITE-NOARCHIVE-AI-TRANSITION')),
  'robots 的 noarchive 與 Bingbot 的 nocache 都算 → SITE-NOARCHIVE-AI-TRANSITION info（2 頁）',
  `實際「${msgOf(fs, 'SITE-NOARCHIVE-AI-TRANSITION')}」`);

fs = run({ 'index.html': html({ head: `<meta name="robots" content="noarchive">${bing('ai-training:disallow')}` }) });
check(!has(fs, 'SITE-NOARCHIVE-AI-TRANSITION'), '⟲ 同頁已有新的 AI 使用偏好 → 不報');

fs = run({ 'index.html': html({ head: '<meta name="robots" content="max-image-preview:large">' }) });
check(!has(fs, 'SITE-NOARCHIVE-AI-TRANSITION'), '⟲ 沒有 noarchive／nocache → 不報');

rmSync(ROOT, { recursive: true, force: true });
console.log(failed ? `\n${failed} 項未通過` : '\n全部通過');
process.exit(failed ? 1 : 0);

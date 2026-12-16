/*
 * AGENT-XROBOTS-* 的規則測試（2026-12 新增）。
 *
 * 這組是 agent-check.mjs 裡唯一需要「回應標頭」才測得到的規則，所以測試在本機
 * 起一個 HTTP 伺服器，讓首頁回指定的 X-Robots-Tag，再對它跑 agent-check.mjs。
 *
 * 守的事：
 *   1. 標頭 noindex 要報 error——HTML 看不到，seo-check.mjs 也抓不到，是最容易
 *      整站消失而不自知的形狀。
 *   2. 帶冒號的指令（max-snippet:50、ai-training:disallow）不能被誤認成爬蟲前綴；
 *      反過來「Bingbot: ai-grounding:disallow」的 Bingbot 要被認成前綴。
 *   3. 只針對別的爬蟲（例如 otherbot: noindex）不算首頁不收錄。
 *
 * 零相依，直接跑：node skills/seo-aeo-audit/test/xrobots.test.mjs
 */
import { createServer } from 'node:http';
import { execFile } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const CHECKER = join(HERE, '..', 'scripts', 'agent-check.mjs');

/** 起一個伺服器：首頁帶 xrobots 標頭，其餘路徑照正常網站回應，避免別的規則干擾判讀 */
function serve(xrobots) {
  const srv = createServer((req, res) => {
    const path = new URL(req.url, 'http://x').pathname;
    if (path === '/') {
      const h = { 'content-type': 'text/html; charset=utf-8' };
      if (xrobots !== null) h['x-robots-tag'] = xrobots;
      res.writeHead(200, h);
      return res.end('<!doctype html><html><head><title>Home</title></head><body><main><h1>Home</h1></main></body></html>');
    }
    if (path === '/robots.txt') { res.writeHead(200, { 'content-type': 'text/plain' }); return res.end('User-agent: *\nAllow: /\n'); }
    if (path === '/sitemap.xml') { res.writeHead(200, { 'content-type': 'application/xml' }); return res.end('<?xml version="1.0"?><urlset></urlset>'); }
    res.writeHead(404, { 'content-type': 'text/html' });
    res.end('<a href="/">home</a> <a href="/sitemap.xml">sitemap</a>');
  });
  return new Promise((ok) => srv.listen(0, '127.0.0.1', () => ok(srv)));
}

/* 子行程失敗、逾時或輸出不是 JSON 時回傳 null，不是 []——空陣列會讓所有「不報」的斷言靜默通過。
   agent-check 有 error 時離開碼是 1，那是正常結果，不算失敗。 */
function runChecker(port) {
  return new Promise((ok) => {
    execFile(process.execPath, [CHECKER, '--site', `http://127.0.0.1:${port}`, '--json'], { encoding: 'utf8', timeout: 60000 },
      (err, stdout, stderr) => {
        try { ok(JSON.parse(stdout).findings ?? null); } catch { ok({ broken: `${err?.message ?? ''} ${stderr ?? ''}`.trim().slice(0, 200) }); }
      });
  });
}

const CASES = [
  { name: 'none', xr: null },
  { name: 'noindex', xr: 'noindex, nofollow' },
  { name: 'none-directive', xr: 'none' },
  { name: 'other-bot-noindex', xr: 'otherbot: noindex' },
  { name: 'max-snippet-50', xr: 'max-snippet: 50' },
  { name: 'max-snippet-0', xr: 'max-snippet:0' },
  { name: 'bing-grounding', xr: 'Bingbot: ai-grounding:disallow' },
  { name: 'bing-invalid', xr: 'Bingbot: ai-training:disallowextended' },
  { name: 'noarchive', xr: 'noarchive' },
  { name: 'noarchive-with-pref', xr: 'noarchive, Bingbot: ai-training:disallow' },
];

/* 每個案例各自一台伺服器、並行跑——agent-check 請求間有 300ms 禮貌間隔，串行會很慢 */
const results = Object.fromEntries(await Promise.all(CASES.map(async (c) => {
  const srv = await serve(c.xr);
  const fs = await runChecker(srv.address().port);
  srv.close();
  return [c.name, fs];
})));

let failed = 0;
const check = (ok, label, detail = '') => {
  console.log(`${ok ? '✓' : '✗'} ${label}`);
  if (!ok) { failed++; if (detail) console.log(`      ${detail}`); }
};
const codes = (name) => results[name].filter((f) => f.code.startsWith('AGENT-XROBOTS-')).map((f) => `${f.code}:${f.level}`);
const has = (name, code, level) => results[name].some((f) => f.code === code && (!level || f.level === level));
const none = (name) => codes(name).length === 0;

/* 每一台都要有產出（至少有 AGENT-MD-NEGOTIATION 之類的 info），否則該案例的斷言不算數 */
for (const c of CASES) {
  const r = results[c.name];
  if (!Array.isArray(r) || !r.length) {
    check(false, `案例 ${c.name}：檢核器有正常產出`, r?.broken ?? '沒有任何 findings');
    results[c.name] = [];
  }
}
check(Object.values(results).every((r) => r.length), '每個案例的檢核器都有正常產出（否則下面的「不報」斷言不可信）');
check(none('none'), '⟲ 沒有 X-Robots-Tag → 不報任何 AGENT-XROBOTS-*', codes('none').join(' '));
check(has('noindex', 'AGENT-XROBOTS-NOINDEX', 'error'), '標頭 noindex → AGENT-XROBOTS-NOINDEX error', codes('noindex').join(' '));
check(has('none-directive', 'AGENT-XROBOTS-NOINDEX', 'error'), '標頭 none（＝noindex, nofollow）→ NOINDEX error', codes('none-directive').join(' '));
check(none('other-bot-noindex'), '⟲ 只對 otherbot 的 noindex → 不算首頁不收錄', codes('other-bot-noindex').join(' '));
check(none('max-snippet-50'), '⟲ max-snippet: 50 → 不報（冒號不能被當成爬蟲前綴，50 也不是 0）', codes('max-snippet-50').join(' '));
check(has('max-snippet-0', 'AGENT-XROBOTS-SNIPPET-BLOCKED', 'warn'), 'max-snippet:0 → SNIPPET-BLOCKED warn', codes('max-snippet-0').join(' '));
check(has('bing-grounding', 'AGENT-XROBOTS-AI-OPTOUT', 'info') && !has('bing-grounding', 'AGENT-XROBOTS-AI-PREF-INVALID'),
  'Bingbot: ai-grounding:disallow → AI-OPTOUT info（Bingbot 被認成前綴）', codes('bing-grounding').join(' '));
check(has('bing-invalid', 'AGENT-XROBOTS-AI-PREF-INVALID', 'warn'), 'training 沒有 disallowextended → AI-PREF-INVALID warn', codes('bing-invalid').join(' '));
check(has('noarchive', 'AGENT-XROBOTS-NOARCHIVE', 'info'), '標頭 noarchive、沒有新偏好 → NOARCHIVE info', codes('noarchive').join(' '));
check(!has('noarchive-with-pref', 'AGENT-XROBOTS-NOARCHIVE'), '⟲ noarchive 但同時有 ai-training 偏好 → 不報', codes('noarchive-with-pref').join(' '));

console.log(failed ? `\n${failed} 項未通過` : '\n全部通過');
process.exit(failed ? 1 : 0);

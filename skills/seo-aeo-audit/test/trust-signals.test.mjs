/*
 * 信任訊號與結構化資料可見性的規則測試（2026-12 新增）。
 *
 *   L2-BYLINE-MISSING／L2-BYLINE-NO-AUTHOR-LINK  — Google 自評問題〈Who〉
 *   L2-JSONLD-NOT-VISIBLE                        — 結構化資料一般準則
 *   SITE-ABOUT-MISSING／SITE-CONTACT-MISSING     — 自評問題〈Expertise〉、Rater Guidelines p.63
 *   SITE-TITLE-NEAR-DUP                          — 〈Consolidate duplicate URLs〉
 *
 * ⚠ 這幾條全是「有沒有」的機械判定，最容易壞在**誤報**而不是漏報：
 *   頁尾的「© 某某」被當成署名、中英對照頁被當成撞題、系列文的「第 3 週／第 4 週」
 *   被當成撞題。所以每條規則都配一個「不該報」的反向案例——那些才是這支測試
 *   真正要守的東西。
 *
 * 零相依，直接跑：node skills/seo-aeo-audit/test/trust-signals.test.mjs
 */
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const CHECKER = join(HERE, '..', 'scripts', 'seo-check.mjs');
const ROOT = join(tmpdir(), 'yaeo-trust-signals-test');

const PROSE = `<p>This fixture carries enough ordinary prose that the thin-content rule stays quiet and
  only the rules under test speak up. It describes a small experiment, the conditions it ran under,
  and what came out of it, in plain sentences that a reader could follow without any other page.</p>`;

/** 一頁 HTML。jsonld 給物件；body 是 <main> 內的額外內容；footer 另給 */
function html({ lang = 'en', title, jsonld = null, body = '', footer = '' }) {
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<title>${title}</title>
<meta name="description" content="A fixture page for the trust signal checks, written long enough to keep the description rule quiet.">
<link rel="canonical" href="https://example.com/">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
</head><body><nav><a href="/a/">A</a> <a href="/b/">B</a> <a href="/c/">C</a></nav>
<main><h1>${title}</h1>${body}${PROSE}</main><footer>${footer}</footer></body></html>`;
}

const article = (extra = {}) => ({
  '@context': 'https://schema.org', '@type': 'BlogPosting',
  headline: 'Fixture article heading', datePublished: '2026-01-01', dateModified: '2026-02-01',
  author: { '@type': 'Person', name: 'Alice Chen' }, ...extra,
});

/** 寫一組頁面（{ 'path/index.html': html }），跑檢核器，回傳 findings */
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
const ABOUT = { 'about/index.html': html({ title: 'About this fixture site', jsonld: { '@context': 'https://schema.org', '@type': 'AboutPage', name: 'About' }, body: '<a href="mailto:a@example.com">Email</a>' }) };

/* ── 署名 ─────────────────────────────────────────────────────────────── */
let fs = run({ ...ABOUT, 'post/index.html': html({ title: 'Fixture article heading', jsonld: article() }) });
check(levelOf(fs, 'L2-BYLINE-MISSING') === 'warn', '文章頁 JSON-LD 有 author、頁面看不到名字 → L2-BYLINE-MISSING warn',
  `實際 ${levelOf(fs, 'L2-BYLINE-MISSING') ?? '（沒報）'}`);

fs = run({ ...ABOUT, 'post/index.html': html({ title: 'Fixture article heading', jsonld: article(), footer: '© 2026 Alice Chen' }) });
check(has(fs, 'L2-BYLINE-MISSING'), '⟲ 只有頁尾「© Alice Chen」仍報 BYLINE-MISSING——版權宣告不是署名');

fs = run({ ...ABOUT, 'post/index.html': html({ title: 'Fixture article heading', jsonld: article(), body: '<p class="post-byline">By Alice Chen</p>' }) });
check(!has(fs, 'L2-BYLINE-MISSING'), '有 class="post-byline" 的署名 → 不報 BYLINE-MISSING');
check(levelOf(fs, 'L2-BYLINE-NO-AUTHOR-LINK') === 'info', '有署名但沒有連到作者／關於頁 → L2-BYLINE-NO-AUTHOR-LINK info');

fs = run({ ...ABOUT, 'post/index.html': html({ title: 'Fixture article heading', jsonld: article(), body: '<p>By <a href="/about/">Alice Chen</a></p>' }) });
check(!has(fs, 'L2-BYLINE-MISSING') && !has(fs, 'L2-BYLINE-NO-AUTHOR-LINK'), '署名連到 /about/ → 兩條都不報');

fs = run({ ...ABOUT, 'post/index.html': html({ lang: 'zh-TW', title: '測試文章標題', jsonld: article({ headline: '測試文章標題', author: undefined }), body: '<p>文／葉淨維</p>' }) });
check(!has(fs, 'L2-BYLINE-MISSING'), '中文署名句型「文／某某」（JSON-LD 沒有 author）→ 不報 BYLINE-MISSING');

fs = run({ ...ABOUT, 'tools/index.html': html({ title: 'Fixture tool page', jsonld: { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Fixture tool page' } }) });
check(!has(fs, 'L2-BYLINE-MISSING'), '⟲ 非文章頁沒有署名 → 不報（Google 問的是「where one might be expected」）');

/* ── 結構化資料可見性 ───────────────────────────────────────────────────── */
fs = run({ ...ABOUT, 'post/index.html': html({ title: 'Visible page heading', jsonld: article({ headline: 'A headline that appears nowhere on the page' }), body: '<p>By Alice Chen</p>' }) });
check(levelOf(fs, 'L2-JSONLD-NOT-VISIBLE') === 'warn', 'headline 不在頁面上 → L2-JSONLD-NOT-VISIBLE warn',
  `實際 ${levelOf(fs, 'L2-JSONLD-NOT-VISIBLE') ?? '（沒報）'}`);

fs = run({ ...ABOUT, 'post/index.html': html({ title: 'Fixture article heading', jsonld: article({ headline: 'Fixture   ARTICLE heading' }), body: '<p>By Alice Chen</p>' }) });
check(!has(fs, 'L2-JSONLD-NOT-VISIBLE'), '⟲ headline 與頁面只差空白與大小寫 → 不報');

fs = run({ ...ABOUT, 'faq/index.html': html({ title: 'Fixture FAQ page', body: '<h2>How long does shipping take?</h2><p>Three days.</p>',
  jsonld: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'How long does shipping take?', acceptedAnswer: { '@type': 'Answer', text: 'Three days.' } },
    { '@type': 'Question', name: 'Do you ship to the moon?', acceptedAnswer: { '@type': 'Answer', text: 'No.' } }] } }) });
const nv = fs.find((f) => f.code === 'L2-JSONLD-NOT-VISIBLE');
check(nv && /moon/.test(nv.msg) && !/shipping take/.test(nv.msg), 'FAQ 只標出看不到的那一題（moon），看得到的那題不報', nv ? nv.msg : '（沒報）');

/* ── 關於頁、聯絡方式 ──────────────────────────────────────────────────── */
fs = run({ 'post/index.html': html({ title: 'Fixture article heading', jsonld: article(), body: '<p>By Alice Chen</p>' }) });
check(levelOf(fs, 'SITE-ABOUT-MISSING') === 'warn', '整站沒有關於頁 → SITE-ABOUT-MISSING warn');
check(levelOf(fs, 'SITE-CONTACT-MISSING') === 'info', '整站沒有聯絡方式 → SITE-CONTACT-MISSING info');

fs = run({ '關於/index.html': html({ lang: 'zh-TW', title: '關於本站的測試頁面' }), 'post/index.html': html({ title: 'Fixture article heading', jsonld: article(), body: '<p>By Alice Chen</p>', footer: '<a href="mailto:a@example.com">Email</a>' }) });
check(!has(fs, 'SITE-ABOUT-MISSING'), '中文路徑「關於/」算關於頁');
check(!has(fs, 'SITE-CONTACT-MISSING'), '⟲ 頁尾有 mailto: 就算有聯絡方式——個人站常沒有獨立聯絡頁');

/* ── 標題近似重複 ──────────────────────────────────────────────────────── */
const zh = (t) => html({ lang: 'zh-TW', title: `${t} — Tela Aurea Lab` });
fs = run({ ...ABOUT,
  'zh/a/index.html': zh('Spiral Dense 捕夢網網紋：結構、參數與線長'),
  'zh/b/index.html': zh('Spiral Linear 捕夢網網紋：結構、參數與線長'),
});
check(levelOf(fs, 'SITE-TITLE-NEAR-DUP') === 'info', '同語言、只差一個詞的系列標題（AKSEO 實測 91.8% 的那一組）→ SITE-TITLE-NEAR-DUP info');

fs = run({ ...ABOUT,
  'zh/a/index.html': zh('Spiral Dense 捕夢網網紋：結構、參數與線長'),
  'en/a/index.html': html({ lang: 'en', title: 'Spiral Dense 捕夢網網紋：結構、參數與線長 — Tela Aurea Lab' }),
});
check(!has(fs, 'SITE-TITLE-NEAR-DUP'), '⟲ 不同語言的頁面不互比——中英對照是多語版本，不是撞題');

fs = run({ ...ABOUT,
  'w3/index.html': zh('One More Step 第 3 週：資料清理'),
  'w4/index.html': zh('One More Step 第 4 週：視覺化'),
});
check(!has(fs, 'SITE-TITLE-NEAR-DUP'), '⟲ 系列文「第 3 週：資料清理／第 4 週：視覺化」（67%）→ 不報');

fs = run({ ...ABOUT,
  'x/index.html': zh('完全相同的標題文字測試'),
  'y/index.html': zh('完全相同的標題文字測試'),
});
check(has(fs, 'SITE-TITLE-DUP') && !has(fs, 'SITE-TITLE-NEAR-DUP'), '⟲ 完全相同的標題只歸 SITE-TITLE-DUP，不重複報 NEAR-DUP');

/* ── 真實站校準時抓到的三個誤報（2026-12-08，兩個真實站的鏡射）──────────── */
fs = run({
  'vision/index.html': html({ title: 'Our vision for this fixture', jsonld: { '@context': 'https://schema.org', '@type': 'AboutPage', name: 'Vision' } }),
  'post/index.html': html({ title: 'Fixture article heading', jsonld: article(), body: '<p class="byline">By Alice Chen</p>', footer: '<a href="../vision/">Our vision</a>' }),
});
check(!has(fs, 'L2-BYLINE-NO-AUTHOR-LINK') && !has(fs, 'SITE-ABOUT-MISSING'),
  '⟲ 關於頁叫 /vision（標 AboutPage），文章以相對路徑連過去 → 不報 NO-AUTHOR-LINK（第一版只認網址字樣，誤報 28 頁）');

fs = run({ ...ABOUT, 'post/index.html': html({ title: 'Fixture article heading', body: '<header><p>Alice Chen</p></header>',
  jsonld: { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Person', '@id': 'https://example.com/#person', name: 'Alice Chen' },
    { '@type': 'BlogPosting', headline: 'Fixture article heading', datePublished: '2026-01-01', dateModified: '2026-02-01', author: { '@id': 'https://example.com/#person' } }] } }) });
check(!has(fs, 'L2-BYLINE-MISSING'), '⟲ author 寫成 {"@id": …} 引用 → 解析到名字，名字可見就不報');

fs = run({ ...ABOUT, 'post/index.html': html({ title: 'Compounding and the Time Value of Money', jsonld: article({ headline: 'Week 1: Compounding and the Time Value of Money' }), body: '<p>By Alice Chen</p>' }) });
check(!has(fs, 'L2-JSONLD-NOT-VISIBLE'), '⟲ headline「Week 1: 主標」、H1 只寫「主標」→ 不報（H1 整句包含在 headline 裡）');

fs = run({ ...ABOUT,
  'c/index.html': html({ title: 'Family Investing Course · Matt Ye' }),
  'w/index.html': html({ title: 'Week 27: TWR vs MWR · Family Investing Course · Matt Ye' }),
});
check(!has(fs, 'SITE-TITLE-NEAR-DUP'), '⟲ 「Week 27 · 欄目名」對「欄目名」→ 不報（只比第一段，欄目名不算撞題）');

/* 審查抓到的崩潰：檔名含未編碼的 % 時，站層級的路徑解碼丟 URIError，整份報告中止 */
fs = run({ ...ABOUT, '100%.html': html({ title: 'A page whose filename has a percent sign' }) });
check(fs.some((f) => f.page === '(site)'),
  '⟲ 檔名含 % 不會讓檢核器崩潰（站層級規則照常產出）', `findings 數 ${fs.length}`);

rmSync(ROOT, { recursive: true, force: true });
console.log(failed ? `\n${failed} 項未通過` : '\n全部通過');
process.exit(failed ? 1 : 0);

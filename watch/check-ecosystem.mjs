/*
 * ③ 生態掃描
 *
 * ①②檢查的是「已知的依據有沒有壞掉」。這一項問的是不一樣的問題：
 * **有沒有出現我們還不知道的東西**——新的官方指引、新的研究結論、
 * 新的縮寫。這種事沒有可以比對的基準，只能讀。
 *
 * ⚠ 這裡是整個 repo 最危險的一步。這個 repo 的核心紀律是「每條規則都附出處」，
 *   而讓語言模型讀部落格再吐結論，正好是它反對的做法——模型會很樂意
 *   把一篇部落格的宣稱寫成一條規則。
 *
 *   所以本步驟的產物**明確定義為「線索」不是「規則」**：
 *     · 只列出「值得回去讀原文」的項目，一律附原始連結
 *     · 不改任何檔案，不產生規則文字
 *     · 報告裡標明是哪個型號判讀的——判讀要能追溯到判讀者
 *
 * 狀態檔記錄看過的項目，避免同幾篇論文每個月重報一次。
 *
 * 用法：node watch/check-ecosystem.mjs [--out report.md] [--append]
 */
import { readFileSync, writeFileSync, appendFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { cfCreds, pickModel, runModel } from './cf.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const STATE = join(__dirname, 'ecosystem.state.json');
const INVESTIGATED = join(__dirname, 'investigated.json');
const RULES_SRC = join(__dirname, '..', 'skills', 'seo-aeo-audit', 'scripts', 'seo-check.mjs');

const argv = process.argv.slice(2);
const outArg = argv.indexOf('--out');
const OUT = outArg >= 0 ? argv[outArg + 1] : null;
const APPEND = argv.includes('--append');

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

const FEEDS = [
  {
    id: 'gsc-blog',
    name: 'Google Search Central 官方部落格',
    url: 'https://developers.google.com/search/blog/feed.xml',
    why: 'L1／L2 多數規則的依據來源。官方改指引通常先發在這裡。',
  },
  {
    id: 'arxiv-geo',
    name: 'arXiv：生成式引擎最佳化相關論文',
    url: 'http://export.arxiv.org/api/query?search_query=abs:%22generative+engine+optimization%22+OR+abs:%22answer+engine+optimization%22&sortBy=submittedDate&sortOrder=descending',
    why: 'L3-GEO-* 的依據是一篇 2024 的論文。後續研究可能推翻或細化它的結論。',
    /*
     * ⚠ 這裡原本寫死 `max_results=20`（2026-08-17 發現是靜默失效）。
     *
     * 查詢詞沒問題——實測 `2605.25517`、`2607.12056` 都撈得到。問題在視窗：
     * 這個領域現在**五個月就產出 20 篇**，所以每次只拿最新 20 筆時，
     * 比視窗更舊的論文永遠排不進來。而下面的狀態檔會把視窗內容標成「已看過」，
     * 於是首跑之前的存量**進不了視野，也不會有任何跡象**：報告只會印
     * 「本次沒有新項目」。實測狀態檔最舊一筆是 2604.19516（2026-04-21），
     * 而 2603.29979 從未被掃到過。
     *
     * 這和 `SITE-DEAD-INTERNAL-LINK` 是同一個物種：在唯一測過的情況下
     * （領域產出速度低於視窗大小）它本來就是對的。
     *
     * 改成分頁往回撈到底。size 給 100 是因為整個 GEO 語料目前只有數十篇，
     * 一頁就吃得下；maxPages 是防呆上限，不是預期值。
     */
    page: { size: 100, maxPages: 5 },
  },
  {
    id: 'akseolabs-blog',
    name: 'AKSEO Labs 部落格（廠商來源，只當線索）',
    url: 'https://akseolabs.com/sitemap.xml',
    why: '台灣 SEO 顧問的中文實務文章，常比官方文件早談到在地案例。⚠ 廠商部落格依本 repo 紀律**不能當規則出處**，只能指路回一手來源。',
    /*
     * 這個站沒有 RSS／Atom（2026-12-08 查：/feed、/rss.xml、/atom.xml 全 404，
     * 首頁沒有 rel=alternate），能機器巡檢的只有 sitemap。sitemap 沒有標題與摘要，
     * 所以標題從網址 slug 還原、摘要留空——判讀模型拿到的資訊比其他 feed 少，
     * 這是刻意接受的代價，報告上照樣附原始連結讓人去讀。
     *
     * include 只收文章頁：/blog/category/ 是分類索引、/glossary/ 是 200 多頁的詞彙表，
     * 都不是「新的實證或指引」，放進來只會把判讀 prompt 塞爆。
     */
    kind: 'sitemap',
    include: /^https:\/\/akseolabs\.com\/blog\/(?!category\/)[^/]+\/?$/,
  },
  /*
   * 搜尋引擎官方的機器可讀管道（2026-12-15 盤點後加入，見 watch/reviews/2026-12-platform-algorithms.md）。
   * 這幾個是一手來源，不是線索——但送判讀的理由一樣：人不會每個月去翻。
   */
  {
    id: 'google-docs-updates',
    name: 'Google Search Central 文件變更紀錄',
    url: 'https://developers.google.com/search/updates/search_docs_updates.rss',
    why: 'Google 搜尋文件**任何一頁**改了都會列在這裡。sources.json 只盯本 repo 引用的那幾頁，這份補上沒被引用、但可能該被引用的變更。',
  },
  {
    id: 'google-search-status',
    name: 'Google Search Status Dashboard（核心／spam 更新紀錄）',
    url: 'https://status.search.google.com/incidents.json',
    why: '核心更新與 spam 更新的起訖日。不會改規則，但使用者回報「排名掉了」時，第一個要對照的就是這份。',
    /* Atom（/feed.atom）只有最新一筆，月巡檢會漏掉同月的第二次更新；
       incidents.json 有完整清單。它不是官方宣告的 API，格式變了會走「解析不到任何項目」的警告。 */
    kind: 'status-json',
  },
  {
    id: 'bing-webmaster-blog',
    name: 'Bing Webmaster Blog',
    url: 'https://blogs.bing.com/webmaster/feed/',
    why: 'Bing 的站長工具與 AI Performance 報表公告。',
  },
  {
    id: 'bing-search-blog',
    name: 'Bing Search Blog',
    url: 'https://blogs.bing.com/search/feed/',
    why: 'Bing 的 AI 使用偏好（training／grounding，2027-02-01 生效）就是在這裡公告的；L1-BING-AI-PREF-INVALID 等四條規則依賴它。',
  },
  {
    id: 'openai-news',
    name: 'OpenAI News（只收爬蟲、發布者、訓練偏好相關標題）',
    url: 'https://openai.com/news/rss.xml',
    why: 'OpenAI 的爬蟲規則與訓練偏好支援（如 __usage_ai-training）會在這裡公告。',
    /* 整份 feed 一千多篇，絕大多數是產品新聞。不過濾的話一個月幾十篇全送判讀，
       真正相關的那一兩篇會被淹掉。過濾是在標題上做，寧寬勿窄。 */
    titleFilter: /crawl|\bbots?\b|robots|publisher|training|preference|search|web\b/i,
  },
  {
    id: 'informs-mksc',
    name: 'Marketing Science 期刊目次（INFORMS，同儕審查）',
    url: 'https://pubsonline.informs.org/action/showFeed?type=etoc&feed=rss&jc=mksc',
    why: 'AI 導流的商業效果（轉換、與其他管道比較）目前唯一的同儕審查跨站研究刊在這裡（Kaiser & Schulze 2026，973 個電商站）。後續研究若推翻「AI 導流轉換率高於付費社群、低於自然搜尋」會先出現在這類期刊。',
  },
  /*
   * 以下三個是 SEO 工具廠商的部落格，⚠ 只當線索。收進來的理由是：
   * 跨站 GA4 轉換數據目前幾乎都由廠商發表（見 investigated.json 的
   * ai-referral-conversion-2026-12），不訂就會錯過新數據，訂了也只能指路。
   *
   * WordPress 的 feed 一頁只有 10–20 篇，而這些站每週發好幾篇——每月跑一次
   * 只抓第一頁，就是 arxiv-geo 那次的靜默失效（視窗比產出慢）。所以用
   * wpPage 往回翻頁，翻到已看過的項目為止。
   *
   * 刻意沒收的兩個：
   *  · Search Engine Land：一天十幾篇，翻頁（?paged=2）回 403，一個月的量
   *    塞不進一次判讀，也翻不到底——訂了等於每月隨機抽看一天，比不訂更像有在看。
   *  · Orbit Media：feed 被 Cloudflare 挑戰頁擋（2026-12-15 實測 403）。
   * 兩者的單篇研究都記在 investigated.json，有新研究要靠人工或其他來源轉述發現。
   */
  {
    id: 'ahrefs-blog',
    name: 'Ahrefs 部落格（廠商來源，只當線索）',
    url: 'https://ahrefs.com/blog/feed/',
    why: '常發表大樣本的 AI 搜尋流量與 llms.txt 量測（本 repo 已有兩筆出處來自這裡）。',
    wpPage: { maxPages: 6 },
  },
  {
    id: 'semrush-blog',
    name: 'Semrush 部落格（廠商來源，只當線索）',
    url: 'https://www.semrush.com/blog/feed/',
    why: 'AI 搜尋可見度與引用來源的跨產業研究。',
    /* 2026-12-15 實測：?paged=2 回的是同一頁——這個站不支援翻頁。
       wpPage 會偵測到「第二頁與第一頁相同」就停，並在報告註明視窗可能不夠。 */
    wpPage: { maxPages: 6 },
  },
  {
    id: 'webfx-blog',
    name: 'WebFX 部落格（廠商來源，只當線索）',
    url: 'https://www.webfx.com/blog/feed/',
    why: '發表過目前樣本最大的生成式 AI 導流 GA4 彙整（23 億工作階段）。',
    wpPage: { maxPages: 8 },
  },
];

/* sitemap 型來源：從 <url> 區塊取 <loc> 與 <lastmod>。
   id 只用 loc——也就是「只報新文章，不報舊文改版」。sitemap 的 lastmod
   常被 CMS 整批刷新（改版型、重新部署），用 loc+lastmod 當 id 會變成
   每次部署就把全站文章當新項目重報。代價：同一篇文章的實質改寫看不到。 */
function parseSitemap(xml, include) {
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => {
    const loc = (m[1].match(/<loc>\s*([^<]+?)\s*<\/loc>/) ?? [])[1] ?? '';
    const lastmod = (m[1].match(/<lastmod>\s*([^<]+?)\s*<\/lastmod>/) ?? [])[1] ?? '';
    const raw = loc.replace(/\/$/, '').split('/').pop() ?? '';
    /* 壞掉的百分比編碼會讓 decodeURIComponent 丟錯，進而整份 sitemap 失敗——退回原字串 */
    let slug = raw;
    try { slug = decodeURIComponent(raw); } catch { /* 保留原字串 */ }
    return { id: loc, title: slug.replace(/[-_]+/g, ' '), summary: '', date: lastmod.slice(0, 10), link: loc };
  }).filter((e) => e.id && (!include || include.test(e.id)));
}

/* Search Status Dashboard 的 incidents.json：每筆是一次更新事件（核心、spam、Discover…）。
   id 用事件 id，所以同一次更新的後續狀態（開始→結束）不會被當成新項目重報。 */
function parseStatusJson(text) {
  const data = JSON.parse(text);
  const list = Array.isArray(data) ? data : (data?.incidents ?? []);   // 根改成物件時不要丟 TypeError
  return list.map((x) => ({
    id: String(x.id ?? x.uri ?? ''),
    title: String(x.external_desc ?? '').trim(),
    summary: `${x.service_name ?? ''}｜${String(x.begin ?? '').slice(0, 10)} 開始${x.end ? `，${String(x.end).slice(0, 10)} 結束` : '，進行中'}`,
    date: String(x.begin ?? '').slice(0, 10),
    link: x.uri ? `https://status.search.google.com/${x.uri}` : 'https://status.search.google.com/',
  })).filter((e) => e.id && e.title);
}

/* WordPress feed 翻頁（?paged=N）。停止條件依序：
   1. 這頁出現已看過的項目——已經接回上次的位置，再往回都是舊的
   2. 這頁跟上一頁完全相同——站方忽略 paged 參數（Semrush 就是）
   3. 這頁 HTTP 錯誤或空的——到底了（WordPress 超出頁數回 404）
   4. 撞到 maxPages
   2 和 4 代表「可能還有沒抓到的」，要講出來，不然又是一個看起來像
   「這個月沒什麼新東西」的靜默失效。首跑（seen 是空的）只抓第一頁，
   免得一次把整個部落格的歷史文章送去判讀。 */
async function fetchWpPages(f, get, seen) {
  const all = await get(f.url);
  if (!seen.size || all.some((e) => seen.has(e.id))) return all;
  let prev = all.map((e) => e.id).join('|');
  for (let p = 2; p <= f.wpPage.maxPages; p++) {
    let page;
    try {
      page = await get(`${f.url}${f.url.includes('?') ? '&' : '?'}paged=${p}`);
    } catch (err) {
      /* 只有 404 算到底；403／429／5xx 是被擋或暫時失敗，往回還有東西 */
      if (!/HTTP 404/.test(err.message)) all.truncated = `第 ${p} 頁抓取失敗（${err.message}），中間可能有漏`;
      return all;                       // 3
    }
    const key = page.map((e) => e.id).join('|');
    if (!page.length) return all;       // 3
    if (key === prev) {                 // 2
      all.truncated = '站方不支援翻頁，只拿得到最新一頁，兩次巡檢之間的文章可能有漏';
      return all;
    }
    /* 翻頁期間有新文章發表時，後面的頁會整體位移，同一篇會出現兩次——依 id 去重 */
    const have = new Set(all.map((e) => e.id));
    all.push(...page.filter((e) => !have.has(e.id)));
    if (page.some((e) => seen.has(e.id))) return all;   // 1
    prev = key;
  }
  all.truncated = `翻到上限 ${f.wpPage.maxPages} 頁仍未接回上次的位置，中間可能有漏`;   // 4
  return all;
}

/* 抓一個 feed 的全部項目。有 `page` 設定就往回分頁，直到某頁不滿一頁
   （＝到底了）或撞到 maxPages。沒有 `page` 的照原樣抓一次。 */
/* titleFilter 在翻頁**之後**才套用：先過濾的話，一頁被濾成空會被 fetchWpPages
   當成「到底了」，兩頁都濾成空也會被誤判成「站方不支援翻頁」。 */
async function fetchEntries(f, seen = new Set()) {
  const all = await fetchUnfiltered(f, seen);
  if (!f.titleFilter) return all;
  const kept = all.filter((e) => f.titleFilter.test(e.title));
  kept.truncated = all.truncated;
  return kept;
}

async function fetchUnfiltered(f, seen) {
  const get = async (url) => {
    const res = await fetch(url, { redirect: 'follow', headers: { 'user-agent': UA, 'accept-language': 'en-US,en;q=0.9' } });   // 理由見 check-sources.mjs 的 get()
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    const items = f.kind === 'sitemap' ? parseSitemap(text, f.include)
      : f.kind === 'status-json' ? parseStatusJson(text)
      : parseFeed(text);
    return items;
  };

  if (f.wpPage) return fetchWpPages(f, get, seen);
  if (!f.page) return get(f.url);

  const { size, maxPages } = f.page;
  const all = [];
  for (let p = 0; p < maxPages; p++) {
    const page = await get(`${f.url}&start=${p * size}&max_results=${size}`);
    all.push(...page);
    if (page.length < size) break;   // 不滿一頁＝已經到底
  }
  return all;
}

/* Feed 解析。刻意不引入 XML 套件——這個 repo 的腳本零相依，使用者要能直接
   node 跑。兩個來源結構單純，正則夠用，但**格式不一樣**：
     · arXiv 是 Atom：<entry>、連結在 <link href="...">
     · Google Search Central 是 RSS：<item>、連結是 <link> 的文字節點
   第一版只寫了 Atom，結果 GSC 靜靜地回傳零項目——是下面那個
   「抓到了卻解析不出東西」的檢查把它揪出來的。 */
function parseFeed(xml) {
  const strip = (s) => s.replace(/<!\[CDATA\[|\]\]>/g, ' ').replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"').replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ').trim();

  const blocks = [
    ...xml.matchAll(/<entry\b[\s\S]*?<\/entry>/g),
    ...xml.matchAll(/<item\b[\s\S]*?<\/item>/g),
  ].map((m) => m[0]);

  return blocks.map((e) => {
    const pick = (tag) => (e.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`)) ?? [])[1];
    /* Atom 把網址放屬性，RSS 放文字節點——兩種都試 */
    const link = (e.match(/<link[^>]*\bhref="([^"]+)"/) ?? [])[1] ?? strip(pick('link') ?? '');
    return {
      id: strip(pick('id') ?? pick('guid') ?? link),
      title: strip(pick('title') ?? ''),
      summary: strip(pick('summary') ?? pick('description') ?? pick('content') ?? '').slice(0, 700),
      date: strip(pick('published') ?? pick('updated') ?? pick('pubDate') ?? '').slice(0, 16),
      link,
    };
  }).filter((x) => x.id && x.title);
}

const state = existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : { seen: {} };
state.seen ??= {};

const fresh = [];
const feedNotes = [];

for (const f of FEEDS) {
  try {
    const seen = new Set(state.seen[f.id] ?? []);
    const entries = await fetchEntries(f, seen);
    if (!entries.length) {
      /* 抓到了卻解析不出東西，多半是對方換了格式。這要講出來，
         否則會表現成「這個月沒有新消息」——一個永遠不會被發現的靜默失效。 */
      feedNotes.push(`⚠️ ${f.name}：抓取成功但解析不到任何項目（格式可能變了）`);
      continue;
    }
    const news = entries.filter((e) => !seen.has(e.id));
    fresh.push(...news.map((e) => ({ ...e, feed: f.name })));
    feedNotes.push(`✅ ${f.name}：${entries.length} 項，其中 ${news.length} 項是新的`
      + (entries.truncated ? `（⚠️ ${entries.truncated}）` : ''));
    /*
     * 聯集，不是覆寫。原本寫 `= entries.map(...)`，也就是**用這次抓到的取代
     * 整份紀錄**——視窗一縮（分頁失敗、對方限流、改回小 max_results），
     * 舊 id 就從 seen 掉出去，下一輪又被當成新項目重報一次。
     *
     * 那個失效方向特別壞：它長得像「這個月論文很多」，不像壞掉。
     * 聯集之後，只要看過就永遠算看過，跟這次抓到多少無關。
     *
     * 上限拉到 600（分頁最多 500）並且把這次的排前面，
     * 確保不會把「這次仍然抓到的」擠掉。
     */
    const merged = [...entries.map((e) => e.id), ...(state.seen[f.id] ?? [])];
    state.seen[f.id] = [...new Set(merged)].slice(0, 600);
  } catch (err) {
    feedNotes.push(`⚠️ ${f.name}：${err.message}`);
  }
}

/* 現行規則清單直接從檢核器原始碼抽，不另外維護一份——
   另外維護的那份一定會過期，而且過期時沒有人會發現。

   嚴重度不一定是字面值：有幾條寫成 add(cond ? 'info' : 'warn', 'RULE-ID', …)。
   第一版的正則只認字面值，靜靜漏掉那幾條——送給模型的規則清單就少了，
   模型會把已經涵蓋的主題當成新發現。抓法是不管第一個參數長什麼樣，
   只認第二個位置的規則代號。 */
const ruleIds = [...new Set(
  [...readFileSync(RULES_SRC, 'utf8').matchAll(/\badd\([^,]+,\s*'([A-Z][A-Z0-9-]+)'/g)].map((m) => m[1]),
)];

/* 已查證過、結論是不加規則的主題。餵給模型是為了它不要把同一件事
   每個月當成新發現重報一次——規則代號那份清單管不到這些，因為
   「查過了但沒有變成規則」在規則清單裡剛好長得像「還沒涵蓋」。

   缺檔不靜默跳過：少了這份清單，判讀會退回到會重報的狀態，
   而報告上看不出差別。 */
let investigated = [];
if (existsSync(INVESTIGATED)) {
  investigated = JSON.parse(readFileSync(INVESTIGATED, 'utf8')).topics ?? [];
} else {
  feedNotes.push(`⚠️ 找不到 ${INVESTIGATED}，本次判讀沒有「已查證主題」清單，可能重報舊主題`);
}

const lines = ['\n## ③ 生態掃描\n'];
lines.push(feedNotes.map((n) => `- ${n}`).join('\n') + '\n');

let actionable = 0;

if (!fresh.length) {
  lines.push('本次沒有新項目，未呼叫模型。\n');
} else {
  const creds = cfCreds();
  if (!creds) {
    /* 缺金鑰不靜默跳過。新項目照列，只是沒有判讀——人還是看得到東西。 */
    lines.push(`⚠️ 有 ${fresh.length} 項新內容，但缺少 \`CF_ACCOUNT_ID\`／\`CF_API_TOKEN\`，本次未做判讀。以下為原始清單：\n`);
    for (const e of fresh) lines.push(`- [${e.title}](${e.link})（${e.feed}，${e.date}）`);
    actionable = fresh.length;
  } else {
    try {
      const { model, how } = await pickModel(creds);

      const prompt = [
        '你在維護一份「網站對搜尋引擎與 AI 引擎可見度」的檢核規則清單。',
        '任務：判斷以下新內容，哪些**值得回去讀原文**，因為可能新增、修改或推翻現有規則。',
        '',
        '嚴格要求：',
        '1. 只根據下面提供的標題與摘要判斷，不要引入你記憶中的任何其他資訊。',
        '2. 不要寫出任何規則文字或建議的門檻數字——你的產物是「線索」，不是規則。',
        '3. 每一項都必須附上提供給你的原始連結。',
        '4. 不相關的就不要列。若全部都不相關，第一行只輸出「無」，不要再寫別的。',
        '5. 用繁體中文，每項一行，格式：`- [標題](連結) — 為什麼值得讀（一句）`',
        '6. 下面「已查證過的主題」裡的東西不要再列，除非這一篇提供的是**新的實證**',
        '   （例如逐特徵的對照實驗），而不是同一個主張的又一次轉述。',
        '',
        `現行規則代號（共 ${ruleIds.length} 條，只給代號供你判斷涵蓋範圍）：`,
        ruleIds.join('、'),
        '',
        ...(investigated.length
          ? ['已查證過、結論是不加規則的主題（連同否決理由）：',
             ...investigated.map((t) => `- ${t.topic}｜結論：${t.conclusion}｜要重看的條件：${t.recheckWhen}`),
             '']
          : []),
        '新內容：',
        ...fresh.map((e, i) => `${i + 1}. 【${e.feed}｜${e.date}】${e.title}\n   連結：${e.link}\n   摘要：${e.summary}`),
      ].join('\n');

      const answer = (await runModel(creds, model, [
        { role: 'system', content: '你是嚴謹的技術文獻篩選助手。寧可漏列，不要臆測。' },
        { role: 'user', content: prompt },
      ])).trim();

      const nothing = /^無[\s。.]*$/.test(answer.split('\n')[0].trim());
      lines.push(`本次有 ${fresh.length} 項新內容送判讀。判讀型號：\`${model}\`（${how}）。\n`);
      if (nothing) {
        lines.push('模型判定：沒有值得回去讀原文的項目。\n');
      } else {
        /* 判讀結果原樣輸出，不做解析。小型號的輸出格式不穩，硬解析會把
           「格式沒對上」變成「沒有發現」——那是最不該發生的失敗方向。 */
        lines.push('> ⚠️ 以下是**機器判讀的線索，未經查證**。要改規則必須先讀原文。\n');
        lines.push(answer + '\n');
        actionable = 1;
      }
    } catch (err) {
      /* 判讀失敗也要把新項目列出來，人才有東西可看。 */
      lines.push(`⚠️ 判讀失敗：${err.message}\n\n以下為未判讀的新項目原始清單：\n`);
      for (const e of fresh) lines.push(`- [${e.title}](${e.link})（${e.feed}，${e.date}）`);
      actionable = fresh.length;
    }
  }
}

writeFileSync(STATE, JSON.stringify(state, null, 2) + '\n');

const report = lines.join('\n') + '\n';
if (OUT) (APPEND ? appendFileSync : writeFileSync)(OUT, report);
else console.log(report);

if (process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, `ecosystem_actionable=${actionable}\n`);
}

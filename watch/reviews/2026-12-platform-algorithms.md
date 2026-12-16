# 2026-12 平台演算法與 AI 爬蟲官方資料總表

- 日期：2026-12-15
- 方法：六個研究代理分廠商盤點，每筆標查證狀態；彙整後由指揮者抽查並回原文核對數筆（標「已開（指揮者複核）」）。
- 限制：多數頁面無日期；部分項目只見搜尋摘要；第三方報導一律標【線索】，只作指路，不入檢核規則。

狀態用語：已開／僅摘要／抓取失敗／未確認／【線索】。「已開」指實際開啟並讀到頁面；部分頁面為動態渲染，內文可能未取得，已在重點欄註明。

## 一、與本工具直接相關（優先處理）

| 日期 | 標題 | 對工具的意義 | 查證狀態 |
|---|---|---|---|
| 2026-12-11（最新一筆） | [Search Central 文件變更 RSS（search_docs_updates.rss）](https://developers.google.com/search/updates/search_docs_updates.rss) | 一個 feed 涵蓋文件改版，64 筆，最舊 2026-01-06；可取代多份單頁改版監測，並依條目連結對應檢核規則 | 已開（指揮者複核） |
| 2026-12-08 起，12-09 完成 | [December 2026 spam update（Status Dashboard）](https://status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z) | 用 [incidents.json](https://status.search.google.com/incidents.json)（12 筆，含完整歷史與起訖時間）標記巡檢期間的排序波動；Atom 只含最新一筆，月巡檢以 JSON 為宜 | 已開（指揮者複核） |
| 2026-11-24 預告 | [December 2026 core update](https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X) | 核心更新；原檔讀到時結束時間欄位空白，未見結案 | 已開 |
| 2026-11-24 | [新增 Ranking 區塊（排序原則）](https://developers.google.com/search/docs/ranking/principles-for-ranking-results) | 官方首次集中說明排序：以有用性為準，同一標準適用 AI 概覽等各結果類型；可作內容層檢核規則的出處 | 已開 |
| 2026-11-24 | [Attribution and factuality in Search generative AI features](https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality) | AI 功能從已排名良好的索引頁挑來源（含 fan-out）再寫回答；說明 AEO 規則的前提是先被索引與排名 | 已開 |
| 2026-11-24 | [Control how your content is used for generative AI at Google](https://developers.google.com/search/docs/fundamentals/gen-ai-controls) | 彙整 Google 可用的生成式 AI 使用控制；對應檢核 nosnippet、Google-Extended 等設定 | 已開 |
| 2026-12-02 併入（原 2026-05-15 上線） | [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | 舊 AI features 頁合併於此；含 2026-06-15 的 llms.txt 澄清（對 Google Search 既不加分也不扣分），可校正工具對 llms.txt 的建議 | 已開 |
| 2026-05-15 | [Spam policies（明示適用於生成式 AI 回應）](https://developers.google.com/search/docs/essentials/spam-policies) | 垃圾政策涵蓋 AI 回答；另 2026-04（文件紀錄 04-13）新增「劫持返回鍵」政策 | 已開 |
| 2026-10-30 | [Supporting a shared AI training control for websites（Google）](https://developers.google.com/search/blog/2026/10/ai-training-control) | 預計 2027 支援 robots.txt 的 IETF AIPREF 共通訓練偏好；未給語法，目前無可檢核項 | 已開 |
| 2026-10-30 | [Your content, your choice: clearer preferences for training and grounding（Bing）](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/) | 將 AI 訓練與 AI grounding 拆成兩組偏好：robots.txt user-agent `__usage_ai-training`（已回原文核對 2026-12-15；原盤點檔寫成 `__usage__ai-training` 為誤）；meta／X-Robots-Tag 為 `ai-training:disallow`、`ai-grounding:disallow`、`disallowextended`。原文明寫 grounding 偏好沒有站層級 robots.txt 版本，只有 meta／X-Robots-Tag。2027-02-01 起取代 NoArchive／NoCache，用舊標籤者須在 2027-03-01 前處理 | 已開（指揮者複核） |
| 2026-02-10（公開預覽）；2026-06-16、2026-10-13 擴充 | [Bing AI Performance 報表](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) | 看網站在 Copilot、Bing AI 摘要被引用的次數與頁面；06-16 加意圖、主題、引用占比，10-13 加 Topics Portfolio（beta，數字僅供方向參考）。屬站主觀測工具，非檢核規則 | 已開 |
| 2026-12-09 | [Search Console API 加入 AI 表現資料與平台屬性](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms) | 需授權，屬站主自用；提示可觀測 AI 流量 | 已開 |
| 2026-11-12（12-01 補） | [Identify Google Search traffic in analytics and logs](https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic) | 以 Referer 辨識 Google 流量；12-01 補 googsrc=ai-uk 參數 | 已開 |
| 2026-09-04 | [About Applebot](https://support.apple.com/en-us/119829) | Applebot 資料供 Spotlight、Siri、Safari 搜尋與 AI 回答；Applebot-Extended 只控制訓練；nosnippet 可排除 AI 回答；isAccessibleForFree:false 頁不作 AI 脈絡 | 已開（指揮者複核） |
| 2026-10-30 | [Making it easier for websites to express AI training preferences（OpenAI）](https://openai.com/index/helping-websites-express-ai-training-preferences) | 將支援 IETF aipref 的 robots.txt 通用訓練偏好，數月內實作，現有 crawler 控制不變 | 已開 |
| 無日期 | [Overview of OpenAI Crawlers](https://developers.openai.com/api/docs/bots) | OAI-SearchBot 決定是否出現在 ChatGPT 搜尋；GPTBot 管訓練；ChatGPT-User 為使用者觸發、robots 可能不適用；頁面無更新日，只能內容雜湊比對 | 已開 |
| 無日期 | [DuckAssistBot 說明頁](https://duckduckgo.com/duckduckgo-help-pages/results/duckassistbot) | AI 答案用即時爬蟲，UA DuckAssistBot/1.2，robots.txt 禁用 72 小時生效，不影響自然排名；官方稱不拿來訓練 | 已開 |
| 無日期 | [Perplexity Crawlers 文件](https://docs.perplexity.ai/docs/resources/perplexity-crawlers.md) | PerplexityBot 用於搜尋結果；Perplexity-User 為使用者觸發抓取，通常不遵守 robots.txt | 已開 |
| 無日期 | [Video（VideoObject）structured data](https://developers.google.com/search/docs/appearance/structured-data/video) | 必填 name、thumbnailUrl、uploadDate；標記放在可播放頁面且不得被 robots／noindex／登入牆擋住；可作影片檢核規則出處 | 已開 |
| 版本 2026-12-10（189 頁） | [Search Quality Rater Guidelines（General Guidelines PDF）](https://static.googleusercontent.com/media/guidelines.raterhub.com/en//searchqualityevaluatorguidelines.pdf) | E-E-A-T／YMYL 層規則的出處；前一版 2025-09-11 為 182 頁，變更內容未逐頁比對 | 已開（封面日期與頁數）；變更內容未確認 |

已解決（指揮者 2026-12-15 實測）：`/search/docs/appearance/ai-features` 現在 301 轉址到 `/search/docs/fundamentals/ai-optimization-guide`，google.md 的說法正確；tiktok-youtube.md 開到的是轉址後的頁面。⚠ 本 repo `watch/sources.json` 的 `ai-features` 條目仍指向舊網址，需更新。

## 二、依廠商分節總表

### 2.1 搜尋引擎：Google

類型：官方說明／研究／法規／feed。

| 日期 | 標題 | 類型 | 一句重點 | 狀態 |
|---|---|---|---|---|
| 2026-12-08 起，12-09 完成 | [December 2026 spam update](https://status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z) | 官方說明 | 全球全語言垃圾內容更新，約一天推完 | 已開（指揮者複核） |
| 2026-11-24 預告 | [December 2026 core update](https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X) | 官方說明 | 預告式核心更新；重點是更懂長且複雜的問題與個人化結果；未見結案 | 已開 |
| 2026-11-10 至 11-24 | [November 2026 core update](https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc) | 官方說明 | 全球核心更新，約兩週 | 已開 |
| 2026-09-24 至 10-08 | [September 2026 spam update](https://status.search.google.com/incidents/XhUDXP7A67iHCD2kmbVu) | 官方說明 | 垃圾內容更新 | 已開 |
| 2026-08-18 至 08-21 | [August 2026 spam update](https://status.search.google.com/incidents/LEubPCm2octf2uMqCFKE) | 官方說明 | 垃圾內容更新 | 已開 |
| 2026-06-24 至 06-26 | [June 2026 spam update](https://status.search.google.com/incidents/YUX1peHev5a4fkxLDiUQ) | 官方說明 | 垃圾內容更新 | 已開 |
| 2026-05-21 至 06-02 | [May 2026 core update](https://status.search.google.com/incidents/wdAXJk6LRRihEjpzEeWE) | 官方說明 | 核心更新，僅 dashboard，無對應 blog | 已開 |
| 2026-03-27 至 04-08 | [March 2026 core update](https://status.search.google.com/incidents/7eTbAa2jWdToLkraZj5y) | 官方說明 | 核心更新 | 已開 |
| 2026-03-24 至 03-25 | [March 2026 spam update](https://status.search.google.com/incidents/VbnSXAH4SmEcxPtx4YSD) | 官方說明 | 垃圾內容更新 | 已開 |
| 2026-02-05 至 02-27 | [February 2026 Discover update](https://status.search.google.com/incidents/mYbNTqV1ytDc2fA8hUz4) | 官方說明 | Discover 專屬更新 | 已開 |
| 2025-12-11 至 12-29 | [December 2025 core update](https://status.search.google.com/incidents/DsirqJ1gpPRgVQeccPRv) | 官方說明 | 核心更新，最長三週；incidents.json 在 2025-06 至 2025-12 間其餘月份無紀錄，是否有更新：未確認 | 已開 |
| 2026-12-09 | [Generative AI performance data and platform properties in the Search Console API](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms) | 官方說明 | AI 表現資料與平台屬性進入 API | 已開 |
| 2026-12-01 | [How to be heard within the AI search conversation](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation) | 官方說明 | 基本 SEO 仍適用；要有一手獨特內容、圖影，並參與外部討論 | 已開 |
| 2026-12-01 | [Deeper insights into your Search generative AI and property group performance](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights) | 官方說明 | Search Console 新增 AI 報表（點擊、CTR、查詢群組） | 已開 |
| 2026-11-16 | [New filtering and reporting capabilities in the Search Analytics API](https://developers.google.com/search/blog/2026/11/search-analytics-api-update) | 官方說明 | API 新增篩選與報表 | 已開 |
| 2026-11-11 | [Moving to a CDN without overwhelming your origin](https://developers.google.com/search/blog/2026/11/crawling-cdn) | 官方說明 | 換 CDN 時別擋掉 Googlebot | 已開 |
| 2026-10-30 | [Supporting a shared AI training control for websites](https://developers.google.com/search/blog/2026/10/ai-training-control) | 官方說明 | 預計 2027 支援 AIPREF；未給語法 | 已開 |
| 2026-09-24 | [Announcing web multimodal Search performance reporting](https://developers.google.com/search/blog/2026/09/web-multimodal-in-sc) | 官方說明 | Search Console 加入多模態搜尋表現報表 | 已開 |
| 2026-08-28 | [Update to the Site Reputation Policy](https://developers.google.com/search/blog/2026/08/update-site-reputation-policy) | 官方說明 | 8/30 起 EEA 內網站聲譽濫用的手動處置不再影響結果，其他地區照舊 | 已開 |
| 2026-04（文件紀錄 04-13） | [Introducing a new spam policy for "back button hijacking"](https://developers.google.com/search/blog/2026/04/back-button-hijacking) | 官方說明 | 新增劫持返回鍵垃圾政策 | 已開 |
| 2026-02-05 | [Google's February 2026 Discover Core Update](https://developers.google.com/search/blog/2026/02/discover-core-update) | 官方說明 | Discover 偏在地、少標題誘餌、重原創與專長；先在美國英文推出 | 已開 |
| 2026-11-24 | [Ranking 區塊](https://developers.google.com/search/docs/ranking) | 官方說明 | 排序原則、如何得知更新、提交回饋 | 已開 |
| 2026-10-01 | [Using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) | 官方說明 | 依 rater 指南更新 | 已開 |
| 2026-06-05 | [Third-party SEO tools, services, and advice](https://developers.google.com/search/docs/fundamentals/third-party-seo) | 官方說明 | 如何評估第三方 SEO 工具與建議 | 已開 |
| 2026-09-08 | [Regional differences in Search experience](https://developers.google.com/search/docs/appearance/overview-regional-differences) | 官方說明 | 各國功能差異 | 已開 |
| 2026-08-31 | [European Search Dataset Licensing Program](https://developers.google.com/search/help/about-search-data-program) | 官方說明 | 更新歐洲搜尋資料授權方案資格與申請 | 已開 |
| 2025-06 至 2025-12 | 文件變更 RSS 只保留 64 筆（最舊 2026-01-06） | feed | 2025 下半年文件改版：未確認 | 未確認 |
| 2026-12-10 | [Search Live adds new visual responses](https://blog.google/products-and-platforms/products/search/search-live-visual-responses-gemini-4-live/) | 官方說明 | 語音搜尋加視覺回應，與排序關係小 | 已開 |
| 2026-12-09 | [How people searched in new ways in 2026](https://blog.google/products-and-platforms/products/search/search-ai-transformation-2026/) | 官方說明 | 年度回顧；內文未細讀 | 已開 |
| 2026-12-01 | [Build your audience and measure performance with new Search updates](https://blog.google/products-and-platforms/products/search/discovery-updates-insights/) | 官方說明 | 推 Favorites；Search Console 顯示 AI 概覽／AI 模式點擊 | 已開 |
| 2026-11-23 | [A more tailored Google Search that's uniquely yours](https://blog.google/products-and-platforms/products/search/google-search-personal-intelligence-apps/) | 官方說明 | 個人化搜尋；內文未細讀 | 已開 |
| 2026-11-12 | [Google Search gets a major upgrade with Gemini 4 Hydrogen](https://blog.google/products-and-platforms/products/search/gemini-4-hydrogen-search-upgrade/) | 官方說明 | 搜尋換新模型；加強 query fan-out；未明講排序變化 | 已開 |
| 2026-10-15 | [More ways to connect with the web from Search](https://blog.google/products-and-platforms/products/search/updates-ai-mode-overviews-explore-web/) | 官方說明 | AI 回答加更多行內連結且位置更高 | 已開 |
| 2026-10-15 | [400 publications now partnering on News AI pilot](https://blog.google/products-and-platforms/products/news/news-ai-pilot-update-publishers/) | 官方說明 | 出版商合作試辦（僅看標題） | 已開 |
| 2026-09-15 | [Retrieve-for-Train（Google Research）](https://research.google/blog/bypassing-inference-bottlenecks-accelerating-complex-ai-search-with-retrieve-for-train/) | 研究 | 以擴散模型生成子查詢；只在穿搭／歌單資料評估，未稱用於 Google 搜尋 | 已開 |
| 其餘 | Google Research 官方發表的 AI 引用研究 | 研究 | 近 40 篇標題掃過，未見 | 未確認 |
| — | [Measuring Google AI Overviews](https://arxiv.org/abs/2605.14021)（WashU 等） | 研究 | 第三方審計 AI 概覽來源與主張支持度；非官方 | 【線索】 |
| — | [Answer Bubbles: Information Exposure in AI-Mediated Search](https://arxiv.org/abs/2603.16138) | 研究 | 比較各生成式搜尋的來源偏好；非官方 | 【線索】 |
| 2026-07-23 | [歐盟執委會認定 Google 搜尋違反 DMA 自我優待](https://digital-markets-act.ec.europa.eu/commission-fines-google-eur890-million-breaches-digital-markets-act-2026-07-23_en) | 法規 | 罰 4.6 億歐元（同日 Play 罰 4.3 億，合計 8.9 億）；只確認 4.6 億與要求停止，「60 天期限」僅見搜尋摘要 | 已開 |
| 2025-08-28 | [Google DSA Systemic Risk Assessment](https://storage.googleapis.com/transparencyreport/report-downloads/dsa-risk-assessment_2025-8-28_2025-8-28_en_v1.pdf) | 法規 | 是 2025 版，非 2026；網址日期與搜尋摘要所稱 12 月公布不一致，發布日未確認 | 已開 |
| 2026 | [Google DSA 2026 年版風險評估、VLOSE 透明度報告](https://transparencyreport.google.com/report-downloads) | 法規 | 頁面動態載入，只取得標題；未找到可驗證的 2026 版 | 未確認 |
| 2026-05-01 | [美國 v. Google 聯合進度報告（Doc 1511）](https://storage.courtlistener.com/recap/gov.uscourts.dcd.223205/gov.uscourts.dcd.223205.1511.0.pdf) | 法規 | 技術委員會就位，資料共享與合格競爭者申請；爭議在第三方資料保密 | 已開 |
| 2026-02-17 | [同案 Doc 1496](https://storage.courtlistener.com/recap/gov.uscourts.dcd.223205/gov.uscourts.dcd.223205.1496.0.pdf) | 法規 | 4 頁法院文件，只讀到封面 | 未確認 |
| 2025-12 判決，2026-02-03 生效 | [反壟斷最終判決（搜尋）](https://techcrunch.com/2025/09/02/google-avoids-breakup-but-has-to-give-up-exclusive-search-deals-in-antitrust-trial) | 法規 | 要求向合格競爭者分享部分索引與互動資料，不含演算法本身；未開 DOJ 原文 | 【線索】 |
| 2026-12-21（預定） | 該案狀態會議 | 法規 | 日期僅見搜尋摘要 | 【線索】 |

### 2.2 搜尋引擎：Bing

| 日期 | 標題 | 類型 | 一句重點 | 狀態 |
|---|---|---|---|---|
| 2026-11-11 | [Your choice: Turn AI answers on or off in Bing](https://blogs.bing.com/search/2026/11/your-choice-turn-ai-answers-on-or-off-in-bing/) | 官方說明 | 使用者可用預覽擴充功能開關 AI 回答，或在查詢加 -ai | 已開 |
| 2026-10-30 | [Your content, your choice（training／grounding）](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/) | 官方說明 | 見第一節；robots.txt 寫法為 `__usage_ai-training`（已回原文核對 2026-12-15） | 已開（指揮者複核） |
| 2026-10-13 | [Introducing Topics Portfolio (Beta) in AI Performance](https://blogs.bing.com/webmaster/2026/10/introducing-topics-portfolio-beta-in-ai-performance/) | 官方說明 | AI Performance 新增主題群組 beta | 已開 |
| 2026-06-16 | [New AI Visibility Insights in Bing Webmaster Tools](https://blogs.bing.com/search/2026/6/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare/) | 官方說明 | 意圖、主題、引用占比、區間比較；官方強調是觀察工具不是排名 | 已開 |
| 2026-06-02 | [Announcing Microsoft Web IQ](https://blogs.bing.com/search/June-2026/Announcing-Microsoft-Web-IQ) | 官方說明 | 以 Bing 索引重構的 grounding 介面，回傳段落級證據 | 已開 |
| 2026-06-02 | [Grounding at scale（Microsoft Command Line）](https://commandline.microsoft.com/grounding-system-agentic-web-engineering-retrieval/) | 研究 | 工程文：語意優先檢索、段落證據物件 | 已開 |
| 2026-05-13 | [Keeping Trusted Content Visible in an AI-Powered Search World](https://blogs.bing.com/search/2026/5/Keeping-Trusted-Content-Visible-in-an-AI-Powered-Search-World/) | 官方說明 | 敏感查詢風險偵測、權威資源提升、SafeSearch 預設 | 已開 |
| 2026-05-06 | [Evolving role of the index](https://blogs.bing.com/search/2026/5/Evolving-role-of-the-index-From-ranking-pages-to-supporting-answers/) | 官方說明 | 索引目標轉向供應可追溯事實；看忠實度、出處、新鮮度 | 已開 |
| 2026-04-07 | [Microsoft Open-Sources Industry-Leading Embedding Model（Harrier）](https://blogs.bing.com/search/2026/4/Microsoft-Open-Sources-Industry-Leading-Embedding-Model/) | 官方說明 | 開源嵌入模型；僅說將來會進 Bing，未稱已用於現行排序 | 已開 |
| 2026-02-12 | [Elevating the Role of Grounding on the AI Web](https://blogs.bing.com/search/2026/2/Elevating-the-Role-of-Grounding-on-the-AI-Web/) | 官方說明 | 提出 GEO：成效看被引用而非名次 | 已開 |
| 2026-02-10 | [Introducing AI Performance（Public Preview）](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) | 官方說明 | 看被 Copilot、Bing AI 摘要引用的次數與 grounding 查詢 | 已開 |
| 2025-12-19 | [Does Duplicate Content Hurt SEO and AI Search Visibility?](https://blogs.bing.com/webmaster/2025/12/Does-Duplicate-Content-Hurt-SEO-and-AI-Search-Visibility/) | 官方說明 | 不直接處罰，但稀釋訊號；建議 canonical、轉址、IndexNow | 已開 |
| 2025-11-20 | [How AI Search Is Changing the Way Conversions are Measured](https://blogs.bing.com/webmaster/2025/11/How-AI-Search-Is-Changing%E2%80%AFthe%E2%80%AFWay%E2%80%AFConversions%E2%80%AFare-Measured/) | 官方說明 | 追蹤 AI 引用與曝光等上游指標 | 已開 |
| 2025-10-15 | [Bing Introduces Support for the data-nosnippet HTML Attribute](https://blogs.bing.com/webmaster/2025/10/Bing-Introduces-Support-for-the-data-nosnippet-HTML-Attribute/) | 官方說明 | data-nosnippet 讓區塊不進摘要與 AI 回答，仍可索引 | 已開 |
| 2025-07-31 | [Keeping Content Discoverable with Sitemaps in AI Powered Search](https://blogs.bing.com/webmaster/2025/7/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search/) | 官方說明 | lastmod 要準，changefreq／priority 被忽略 | 已開 |
| 2025-06（日期取自 URL，頁面日未確認） | [Start Using Bing Webmaster Tools…](https://blogs.bing.com/webmaster/2025/6/Start-Using-Bing-Webmaster-Tools-to-Improve-Your-Site-Visibility/) | 官方說明 | 入門型文章 | 已開 |
| 無日期 | [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a) | 官方說明 | 回 200，內容靠 JS 渲染，抓不到本文與更新日 | 未確認 |
| 無日期 | [Which crawlers does Bing use](https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0) | 官方說明 | 回 200；內容未逐字核對 | 已開 |
| 無日期 | [IndexNow documentation](https://www.indexnow.org/documentation) | 官方說明 | 回 200；更新日未確認 | 已開 |
| 無日期 | [Bing Webmaster Tools docs](https://learn.microsoft.com/en-us/bingwebmaster/) | 官方說明 | 回 200；更新日未確認 | 已開 |
| — | Copilot Search 專屬官方文章 | 官方說明 | 未找到獨立文章 | 未確認 |
| 2026-10-30 | [Microsoft Research：Copilot AI confidence](https://www.microsoft.com/en-us/research/blog/from-synthetic-enterprise-data-evaluations-to-real-microsoft-copilot-ai-confidence/) | 研究 | Copilot 評測，非搜尋排序，僅讀標題；近 10 筆 MSR feed 無搜尋排序文章 | 僅摘要 |
| 現行頁面 | [Bing EU DSA 報告彙整頁](https://www.microsoft.com/corporate-responsibility/eu-dsa-report-bing) | 法規 | 列各期透明度報告；未列系統性風險評估 | 已開 |
| 2026-01-01～06-30 | [Bing EU DSA Transparency Report 2026 H1](https://aka.ms/2026H1BingEUDSAReport) | 法規 | 檔案為 xlsx | 已開 |
| 2025-07-01～12-31 | [Bing EU DSA Transparency 2025 H2](https://aka.ms/2025H2BingEUDSAReport) | 法規 | xlsx | 已開 |
| 2025-08 | [Bing 系統性風險評估（OpenTermsArchive 存檔）](https://raw.githubusercontent.com/OpenTermsArchive/dsa-reports-versions/refs/heads/main/Bing/Systemic%20Risks%20%E2%80%94%202025.md) | 法規 | 第三方存檔；提到排序與以高權威內容 grounding 作緩解；官方 PDF 未確認 | 【線索】 |
| 2026 | Bing 2026 年系統性風險評估官方檔 | 法規 | 官方頁未列 | 未確認 |

### 2.3 搜尋引擎：其他（Yahoo、DuckDuckGo、Brave、Mozilla、Apple、Perplexity、OpenAI、Naver、Baidu）

| 日期 | 標題 | 類型 | 一句重點 | 狀態 |
|---|---|---|---|---|
| 2026-11-20 | [Yahoo Scout 品牌廣告新聞稿（press 列表頁）](https://www.yahooinc.com/press) | 官方說明 | 行銷稿，與排序無關；詳頁未逐頁開 | 僅摘要 |
| 未確認 | [The 30-Year Head Start（Yahoo Scout）](https://www.yahooinc.com/built-by-yahoo/the-30-year-head-start-how-the-strength-of-yahoos-data-fast-tracked-yahoo-scout) | 官方說明 | 說明 Scout 的資料優勢；本文未開，日期未確認 | 未確認 |
| 2026-01-27 | [Axios：Yahoo launches AI answer engine, Scout](https://www.axios.com/2026/01/27/yahoo-scout-ai-search-launch) | 官方說明 | 原文 403；搜尋摘要稱 Scout 以 Bing grounding API 為基礎、Claude 為主要模型，須回 Yahoo 官方核實 | 【線索】 |
| — | Yahoo Japan、台灣 Yahoo 官方演算法／AI 揭露 | 官方說明 | 搜尋無結果 | 未確認 |
| 2026 Q3 | [What's New in DuckDuckGo](https://duckduckgo.com/updates) | 官方說明 | Search Assist 擴及法義德荷西語；新增「Use DuckDuckGo Without AI」按鈕；只列季別 | 已開 |
| 無日期 | [DuckAssistBot 說明頁](https://duckduckgo.com/duckduckgo-help-pages/results/duckassistbot) | 官方說明 | 見第一節；IP 清單 duckduckgo.com/duckassistbot.json | 已開 |
| 無日期 | [Search Assist／DuckDuckBot 說明頁](https://duckduckgo.com/duckduckgo-help-pages/results/duckduckbot/) | 官方說明 | 官方爬蟲說明，更新日未確認 | 已開 |
| 2026 | [Duck.ai now lets you share chats, privately](https://spreadprivacy.com/duck-ai-private-chat-sharing/) | 官方說明 | 與排序無關 | 已開 |
| 2026-12-07 | [Brave：new sites with no-AI, Safe Search, school-safe defaults](https://brave.com/blog/search-subdomains/) | 官方說明 | 提供 noai./safe./school. 子網域 | 已開 |
| 2026-12-02 | [Brave：Every search API is the best…](https://brave.com/blog/search-api-benchmarks/) | 官方說明 | 稱公開基準題答案已洩漏；廠商自家測試 | 已開 |
| 2026-11-11 | [Brave：How Google's anti-scraping move became our problem](https://brave.com/blog/google-goto-anti-scraping/) | 官方說明 | 結果連結改走加密雲化機制以防爬取 | 已開 |
| 2026-02-12（06-25、09-17 更新） | [Brave launches most powerful search API for AI](https://brave.com/blog/most-powerful-search-api-for-ai/) | 官方說明 | LLM Context API；Ask Brave 為自評，勿當中立證據 | 已開 |
| 2025-09（取自第三方 TechCrunch 2025-09-29） | [Introducing Ask Brave](https://brave.com/blog/ask-brave/) | 官方說明 | 日期原文未核對 | 【線索】 |
| — | [Brave Search 爬蟲說明頁](https://search.brave.com/help/brave-search-crawler) | 官方說明 | 回 429（限流） | 抓取失敗 |
| 2026-10-27 | [Firefox：Skip the busywork with Smart Window](https://www.firefox.com/en-US/blog/skip-the-busywork-with-smart-window/) | 官方說明 | 與搜尋排序無關 | 已開 |
| 2026-10-20 | [Mozilla：CMA browser choice screens](https://blog.mozilla.org/en/mozilla/internet-policy/uk-cma-browser-choice-screens/) | 法規 | 英國搜尋選擇畫面政策意見，僅標題核對 | 僅摘要 |
| 無日期 | [Firefox Suggest 說明](https://support.mozilla.org/en-US/kb/firefox-suggest) | 官方說明 | 回 200；內容與更新日未確認 | 未確認 |
| 2026-09-04 | [About Applebot](https://support.apple.com/en-us/119829) | 官方說明 | 見第一節 | 已開（指揮者複核） |
| 2026-12-14 | [WebKit Features for Safari 27.3](https://webkit.org/blog/18661/webkit-features-for-safari-27-3/) | 官方說明 | 瀏覽器功能，與排序關係未讀，僅 feed 標題 | 僅摘要 |
| — | Apple 搜尋排序演算法文件；Apple ML Research 近 10 筆 | 研究 | 無公開排序文件；feed 無相關主題 | 未確認 |
| 無日期 | [Perplexity Crawlers 文件](https://docs.perplexity.ai/docs/resources/perplexity-crawlers.md) | 官方說明 | 見第一節；IP 清單 perplexity.ai/perplexitybot.json | 已開 |
| 無日期 | [How does Perplexity follow robots.txt?](https://hub-prod.perplexity.ai/hub/technical-faq/how-does-perplexity-follow-robots-txt) | 官方說明 | 僅見搜尋摘要 | 【線索】 |
| 2025-08 | [Cloudflare：Perplexity stealth undeclared crawlers](https://blog.cloudflare.com/perplexity-is-using-stealth-undeclared-crawlers-to-evade-website-no-crawl-directives/) | 官方說明 | 第三方指控，非官方揭露；日期取自 Malwarebytes 網址 | 【線索】 |
| — | Perplexity 近期官方排序文章 | 官方說明 | hub／research feed 皆 403 或 404 | 未確認 |
| 2026-10-30 | [OpenAI：AI training preferences](https://openai.com/index/helping-websites-express-ai-training-preferences) | 官方說明 | 見第一節 | 已開 |
| 無日期 | [Overview of OpenAI Crawlers](https://developers.openai.com/api/docs/bots) | 官方說明 | 見第一節；各 bot 有 IP JSON | 已開 |
| 2026-12-08 | [Perplexity builds and secures AI search with Codex（OpenAI 客戶案例）](https://openai.com/business/customer-stories/perplexity-builds-and-secures-codex) | 官方說明 | 與排序無關 | 【線索】 |
| — | ChatGPT Search 排序原理專文 | 官方說明 | 未找到 | 未確認 |
| 2026-08-07 | [Naver 新聞稿（創作者收益與 AI 브리핑）](https://en.edaily.co.kr/news/eda202608075340/) | 官方說明 | 二手來源指向官方新聞稿，未開原文 | 【線索】 |
| 2026-11-26 | [AI 브리핑下方導入購物廣告（Naver Ads 公告 35690）](https://brunch.co.kr/@ainote/341) | 官方說明 | 第三方轉述，原公告未確認 | 【線索】 |
| — | [Naver Search Advisor](https://searchadvisor.naver.com/) | 官方說明 | 首頁 200；/guide 工具拒絕抓取；/notice 404；站長指引更新未確認 | 抓取失敗 |
| — | [百度搜索資源平台](https://ziyuan.baidu.com/) | 官方說明 | 導向登入頁（302），無法讀公告 | 抓取失敗 |
| 2026-04-24 | 百度創作者大會介紹新版搜尋 AI 引擎 | 官方說明 | 新聞來源 news.qq.com，官方原文未確認 | 【線索】 |

### 2.4 社群平台：Meta（Facebook／Instagram／Threads）

Transparency Center 各頁網址前綴：`https://transparency.meta.com/features/explaining-ranking/`。頁面前端渲染，日期為算繪後所見；原檔註明 curl 與 WebFetch 皆 200（未重現 400）。

| 日期（最後更新） | 標題 | 類型 | 一句重點 | 狀態 |
|---|---|---|---|---|
| 2026-12-14 | [Threads Feed AI system](https://transparency.meta.com/features/explaining-ranking/ig-threads-feed/) | 官方說明 | 混合追蹤與推薦；預測多種行為後排序，低品質降權；可用 Following 時間序或 Your Algo | 已開 |
| 2026-12-14 | [IG Feed](https://transparency.meta.com/features/explaining-ranking/ig-feed/) | 官方說明 | AI 系統收集、評分、排序追蹤帳號貼文 | 已開 |
| 2026-12-14 | [IG Feed Recommendations](https://transparency.meta.com/features/explaining-ranking/ig-feed-recommendations/) | 官方說明 | Feed 推薦機制 | 已開 |
| 2026-12-09 | [IG Notifications](https://transparency.meta.com/features/explaining-ranking/ig-notifications/) | 官方說明 | 通知排序 | 已開 |
| 2026-12-01 | [IG Search](https://transparency.meta.com/features/explaining-ranking/ig-search/) | 官方說明 | 搜尋排序 | 已開 |
| 2026-06-22 | [IG Explore](https://transparency.meta.com/features/explaining-ranking/ig-explore/) | 官方說明 | 分檢索、早期排序、晚期排序三階段；控制項含 Not Interested、Tune Your Algorithm | 已開 |
| 2026-04-03 | [IG Comments](https://transparency.meta.com/features/explaining-ranking/ig-comments/) | 官方說明 | 留言排序 | 已開 |
| 2025-11-11 | [IG Reels Chaining](https://transparency.meta.com/features/explaining-ranking/ig-reels-chaining/) | 官方說明 | Reels 串接推薦 | 已開 |
| 2025-09-18 | [IG Stories](https://transparency.meta.com/features/explaining-ranking/ig-stories/) | 官方說明 | Stories 排序 | 已開 |
| 2025-03-07 | [IG Suggested Accounts](https://transparency.meta.com/features/explaining-ranking/ig-suggested-accounts/) | 官方說明 | 自 2025-03 未動 | 已開 |
| 2026-12-04 | [FB Feed](https://transparency.meta.com/features/explaining-ranking/fb-feed/) | 官方說明 | Feed 排序 | 已開 |
| 2026-12-09 | [FB Feed Recommendations](https://transparency.meta.com/features/explaining-ranking/fb-feed-recommendations/) | 官方說明 | Feed 推薦 | 已開 |
| 2026-11-02 | [FB Feed Ranked Comments](https://transparency.meta.com/features/explaining-ranking/fb-feed-ranked-comments/) | 官方說明 | 留言排序 | 已開 |
| 2026-06-19 | [FB Reels](https://transparency.meta.com/features/explaining-ranking/fb-reels/) | 官方說明 | Reels 排序 | 已開 |
| 2026-12-10 | [FB Stories](https://transparency.meta.com/features/explaining-ranking/fb-stories/) | 官方說明 | Stories 排序 | 已開 |
| 2026-06-29 | [FB Video](https://transparency.meta.com/features/explaining-ranking/fb-video/) | 官方說明 | 影片排序 | 已開 |
| 2026-12-09 | [FB Search](https://transparency.meta.com/features/explaining-ranking/fb-search/) | 官方說明 | 搜尋排序 | 已開 |
| 2026-12-12 | [FB Notifications](https://transparency.meta.com/features/explaining-ranking/fb-notifications/) | 官方說明 | 通知排序 | 已開 |
| 2026-12-03 | [FB People You May Know](https://transparency.meta.com/features/explaining-ranking/fb-people-you-may-know/) | 官方說明 | 好友推薦 | 已開 |
| 2026-12-02 | [FB Groups Feed](https://transparency.meta.com/features/explaining-ranking/fb-groups-feed/) | 官方說明 | 社團動態 | 已開 |
| 2026-12-02 | [FB Individual Group Feed](https://transparency.meta.com/features/explaining-ranking/fb-individual-group-feed/) | 官方說明 | 單一社團動態 | 已開 |
| 2026-10-28 | [FB Suggested Groups](https://transparency.meta.com/features/explaining-ranking/fb-suggested-groups/) | 官方說明 | 社團推薦 | 已開 |
| 2026-11-13 | [FB Pages You May Like](https://transparency.meta.com/features/explaining-ranking/fb-pages-you-may-like/) | 官方說明 | 粉專推薦 | 已開 |
| 2026-09-30 | [FB Marketplace](https://transparency.meta.com/features/explaining-ranking/fb-marketplace/) | 官方說明 | 市集排序 | 已開 |
| 2025-03-07 | [FB Dating](https://transparency.meta.com/features/explaining-ranking/fb-dating/) | 官方說明 | 自 2025-03 未動 | 已開 |
| 2023-12-31 | [Explaining ranking 總覽頁](https://transparency.meta.com/features/explaining-ranking/) | 官方說明 | 總索引，內容少變；Horizon 5 頁非本題範圍，未逐頁開 | 已開 |
| 2025-06-11 | [Our approach to Facebook Feed ranking](https://transparency.meta.com/features/ranking-and-content/) | 官方說明 | 上千訊號與逾百個預測模型 | 已開 |
| 2026-12-09 | [Introducing ReelTalk（Newsroom）](https://about.fb.com/news/2026/12/introducing-reeltalk-jimmy-rees-asks-what-shapes-your-instagram-algorithms/) | 官方說明 | Instagram 不只一種演算法；提及 Your Algorithm、Recommendations Reset | 已開 |
| 2026-11-16（feed 標 11-17） | [Instagram content recommendation in India](https://about.fb.com/news/2026/11/an-update-on-the-content-we-recommend-on-instagram-in-india/) | 官方說明 | 印度預設推薦防護加強 | 已開 |
| 2026-10-13 | [Your Algorithm, Your Words（Facebook）](https://about.fb.com/news/2026/10/introducing-your-algorithm-facebook/) | 官方說明 | 自然語言描述想多看／少看的主題，LLM 解讀並更新 Feed 與 Reels | 已開 |
| 2026-06-09 | [Better Personalization and Changes to Controls…](https://about.fb.com/news/2026/06/better-personalization-and-changes-to-controls-for-your-activity-from-other-businesses/) | 官方說明 | 個人化與「其他商家活動」控制調整；細節未確認 | 已開 |
| 2026-05-12 | [New Supervision Tools…Teen's Algorithm](https://about.fb.com/news/2026/05/new-supervision-tools-parents-insights-teens-algorithm/) | 官方說明 | 家長可看青少年「Your Algorithm」興趣類別 | 已開 |
| 2026-02-11 | [Control Your Threads Feed With New Dear Algo Feature](https://about.fb.com/news/2026/02/threads-dear-algo/) | 官方說明 | 公開貼文寫「Dear Algo」暫時（三天）調整主題；首批美、紐、澳、英 | 已開 |
| 2025-10-01 | [Improving Your Recommendations With AI at Meta](https://about.fb.com/news/2025/10/improving-your-recommendations-apps-ai-meta/) | 官方說明 | 自 2025-12-16 起 Meta AI 對話互動用於個人化內容與廣告 | 已開 |
| 2025-03-20 | [New Threads Features…](https://about.fb.com/news/2025/03/new-threads-features-more-personalized-experience-you-control/) | 官方說明 | 早於範圍；內文未開 | 未確認 |
| 2026-11-10 | [Your Algorithm（engineering.fb.com）](https://engineering.fb.com/2026/11/10/ml-applications/your-algorithm-giving-people-more-ways-to-personalize-facebook-recommendations/) | 研究 | 工程文；內文未逐篇開 | 僅摘要 |
| 2026-05-26 | [SilverTorch](https://engineering.fb.com/2026/05/26/ml-applications/silvertorch-index-as-model-new-retrieval-paradigm-recommendation-systems/) | 研究 | Index as Model 檢索範式；內文未開 | 僅摘要 |
| 2026-03-18 | [Friend Bubbles](https://engineering.fb.com/2026/03/18/ml-applications/friend-bubbles-enhancing-social-discovery-on-facebook-reels/) | 研究 | Reels 社交探索；內文未開 | 僅摘要 |
| 2026-01-14 | [Adapting the Facebook Reels RecSys AI Model Based on User Feedback](https://engineering.fb.com/2026/01/14/ml-applications/adapting-the-facebook-reels-recsys-ai-model-based-on-user-feedback/) | 研究 | 依使用者回饋調整；內文未開 | 僅摘要 |
| 2025-09-02 | [Ranking Framework for Notification Quality on Instagram](https://engineering.fb.com/2025/09/02/ml-applications/a-new-ranking-framework-for-better-notification-quality-on-instagram/) | 研究 | 通知品質排序框架；內文未開 | 僅摘要 |
| 2026-08 至 2026-12 | 廣告排序／檢索工程文（Long Memory Search Modeling、Andromeda、GEM 等） | 研究 | 屬廣告而非有機內容；網址格式見 ml-applications feed | 僅摘要 |
| — | Meta AI 研究站論文；Instagram／Creators 官方站演算法公告；Mosseri 貼文 | 官方說明 | 頁面回 200 但為 HTML，未逐篇盤點 | 未確認 |
| 現行 | [Meta 法規報告總頁](https://transparency.meta.com/reports/regulatory-transparency-reports/) | 法規 | 列 DSA 透明度、系統性風險評估、稽核等；頁面取不到日期與下載連結 | 已開 |
| 2025-08-29 | [DSA 透明度報告 2025-08 版（IG）](https://transparency.meta.com/sr/dsa-transparency-report-aug2025-instagram) | 法規 | PDF 存在，涵蓋 2025-01-01 至 06-30（搜尋結果）；是否含推薦主要參數未確認 | 僅摘要 |
| 2026 | Meta 2026 年 DSA 報告官方版 | 法規 | 第三方稱 2026 H1 已出（Social Media Today）；官方網址未確認 | 【線索】 |
| 2026-07-10 | [EC：初步認定 Instagram／Facebook 成癮式設計違反 DSA](https://digital-strategy.ec.europa.eu/en/news/commission-preliminarily-finds-addictive-design-instagram-and-facebook-breach-digital-services-act) | 法規 | 調查涵蓋個人化推薦、無限捲動、自動播放；初步結論，非最終決定 | 已開 |
| — | DSA Transparency Database | 法規 | curl 連線失敗；該庫為審核決定資料 | 抓取失敗 |
| — | 推薦系統非個人化選項專頁（DSA Art.38）；印度 IT Rules 月報 | 法規 | 官方專頁網址未確認 | 未確認 |

### 2.5 社群平台：TikTok

| 日期 | 標題 | 類型 | 一句重點 | 狀態 |
|---|---|---|---|---|
| 無日期（頁尾 2025） | [Introduction to the TikTok recommendation system](https://www.tiktok.com/transparency/en/recommendation-system/) | 官方說明 | For You 管線：候選池、預測互動、排序、打散、套規則；頁面未提供關閉個人化 | 已開 |
| 2025-06-03 | [More ways to discover new content and creators you love](https://newsroom.tiktok.com/more-ways-to-discover-new-content-and-creators-you-love?lang=en) | 官方說明 | Manage Topics、AI 關鍵字過濾；加嚴推薦資格 | 已開 |
| 2026-01-23 | [Announcement from the new TikTok USDS Joint Venture LLC](https://newsroom.tiktok.com/announcement-from-the-new-tiktok-usds-joint-venture-llc?lang=en) | 官方說明 | 合資公司以美國資料重訓演算法，放 Oracle 美國雲；第三方稽核 | 已開 |
| 2020-06-18（2023-11 另有版本） | [How TikTok recommends videos for you](https://newsroom.tiktok.com/en-us/how-tiktok-recommends-videos-for-you/) | 官方說明 | 歷史基線，早於範圍 | 僅摘要 |
| — | Creator Academy 官方排序說明；Local Feed、Content Check Lite | 官方說明 | 只見第三方轉述，不可當出處 | 未確認 |
| — | TikTok USDS 美國演算法授權／監督獨立官方文件 | 法規 | 第三方稱 4 月起美國 For You 用重訓模型，未見官方確認 | 未確認 |
| 2025-07-21（v3 07-26） | [RankMixer（ByteDance）](https://arxiv.org/abs/2507.15551) | 研究 | 10 億參數排序模型上線；預印本，工程線索非排序規則 | 已開 |
| 2025-05-07 | [LONGER（ByteDance，RecSys '25）](https://arxiv.org/abs/2505.04421) | 研究 | 長行為序列 Transformer，廣告與電商上線 | 已開 |
| 2022-09 | [Monolith（ByteDance）](https://arxiv.org/abs/2209.07663) | 研究 | 早於範圍；與 BytePlus Recommend 相關，不代表 TikTok 現行排序 | 已開 |
| 2026-02-06（更新 02-09） | [EC：TikTok 成癮式設計初步認定](https://digital-strategy.ec.europa.eu/en/news/commission-preliminarily-finds-tiktoks-addictive-design-breach-digital-services-act) | 法規 | 點名高度個人化推薦系統；初步結論，非最終裁定 | 已開 |
| 頁面列 2023–2026 | [TikTok DSA 報告彙整頁](https://www.tiktok.com/safety/en/transparency/dsa-transparency) | 法規 | 列 2026 版風險評估、稽核、2026-01~06 透明度報告；PDF 未逐一開；無單獨推薦系統報告 | 已開 |
| 2026-08-31 | [DSA seventh transparency report](https://newsroom.tiktok.com/digital-services-act-our-seventh-transparency-report-on-content-moderation-in-europe?lang=en-150) | 法規 | 涵蓋 2026-01-01 至 06-30；內容審核為主，未談推薦 | 已開 |
| 2026-04-29 | [DSA sixth transparency report](https://newsroom.tiktok.com/digital-services-act-our-sixth-transparency-report-on-content-moderation-in-europe?lang=en-150) | 法規 | 涵蓋 2025 下半年；內文未開 | 僅摘要 |

### 2.6 社群平台：YouTube

| 日期 | 標題 | 類型 | 一句重點 | 狀態 |
|---|---|---|---|---|
| 無日期（©2026） | [How YouTube recommendations work](https://support.google.com/youtube/answer/16089387?hl=en) | 官方說明 | 以觀看／搜尋史、訂閱、讚、不感興趣、問卷為訊號；關閉並清除觀看紀錄停止個人化首頁 | 已開 |
| 無日期（©2026） | [YouTube's Recommendation System（創作者向）](https://support.google.com/youtube/answer/16533387?hl=en) | 官方說明 | 目標是相關與長期滿意；少量高品質優於頻繁上傳 | 已開 |
| 無日期 | [Algorithm-based recommendations（How YouTube Works）](https://www.youtube.com/howyoutubeworks/recommendations/) | 官方說明 | 首頁與 Up Next；權威來源提升；須揭露合成內容 | 已開 |
| 無日期 | [Manage your recommendations & search results](https://support.google.com/youtube/answer/6342839?hl=en) | 官方說明 | 只講歷史與按讚影響；EU 非個人化選項在擷取文字中未見（可能被截斷） | 已開 |
| 2026-12-07 | [Chucky (MrBeast) on Dynamic Thumbnails, Video A/B, and the YouTube Algorithm](https://blog.youtube/creator-and-artist-stories/chucky-mrbeast-dynamic-thumbnails-video-ab-youtube-algorithm/) | 官方說明 | 動態縮圖先隨機測試再導流；屬訪談、口語性質 | 已開 |
| 未開 | [On YouTube's recommendation system（blog）](https://blog.youtube/inside-youtube/on-youtubes-recommendation-system/) | 官方說明 | 由 How YouTube Works 連出，內文未開 | 僅摘要 |
| — | Creator Insider 官方頻道文字說明 | 官方說明 | 未找到 channel_id，未驗證 | 未確認 |
| 2025-10-09 | [PLUM（Google DeepMind／YouTube 人員）](https://arxiv.org/abs/2510.07784) | 研究 | 生成式檢索，描述已部署到 YouTube；預印本 | 已開 |
| 2023（RecSys 2024） | [Better Generalization with Semantic IDs](https://arxiv.org/abs/2306.08121) | 研究 | 早於範圍，作基線 | 僅摘要 |
| — | YouTube 非個人化推薦（DSA Art.38）官方說明頁 | 法規 | 僅見 EDRi 投訴稱入口難找（2026-03），屬指控 | 未確認 |
| 未確認 | [Google Transparency Report 下載頁（含 YouTube DSA）](https://transparencyreport.google.com/report-downloads?hl=en) | 法規 | 動態載入，只取到標題；2025 之後版本未確認 | 未確認 |
| — | YouTube 影片頁在 Google 搜尋或 AI 回答的排名／引用規則 | 官方說明 | 無官方文件直接說明；只能引 VideoObject 與 AI features 文件做必要條件檢查 | 未確認 |

### 2.7 社群平台：X、LinkedIn、Pinterest、Snap、Reddit

| 日期 | 標題 | 類型 | 一句重點 | 狀態 |
|---|---|---|---|---|
| 2026-01 首發；最新 commit 2026-12-15 | [xai-org/x-algorithm](https://github.com/xai-org/x-algorithm)（X） | 官方說明 | For You 流程：Thunder＋Phoenix／SimClusters 取候選，transformer 預測行為機率後加權 | 已開（指揮者複核） |
| 最後 commit 2025-09-03 | [twitter/the-algorithm（舊版）](https://github.com/twitter/the-algorithm)（X） | 官方說明 | 已實質停更，新資料看 xai-org | 已開 |
| 2026-01 | [馬斯克：每四週更新演算法透明](https://x.com/elonmusk/status/2010062264976736482)（X） | 官方說明 | 經 TechCrunch 轉述，貼文本身未開 | 【線索】 |
| 2026-01-20 | [TechCrunch：X open sources its algorithm](https://techcrunch.com/2026/01/20/x-open-sources-its-algorithm-while-facing-a-transparency-fine-and-grok-controversies/)（X） | 官方說明 | 指向官方 repo | 【線索】 |
| 未確認 | [X 工程部落格](https://blog.x.com/engineering) | 官方說明 | curl 403（Cloudflare），2025-06 後有無新文章未確認 | 抓取失敗 |
| 未確認 | [X 透明度中心](https://transparency.x.com/)（含 [2025 SRA 摘要 PDF](https://transparency.x.com/content/dam/transparency-twitter/dsa/2025-x-dsa-sra-summary-report.pdf)） | 法規 | WebFetch 403；PDF 僅見搜尋結果 | 抓取失敗 |
| 2026-03-12 | [Engineering the next generation of LinkedIn's Feed](https://www.linkedin.com/blog/engineering/feed/engineering-the-next-generation-of-linkedins-feed)（LinkedIn） | 官方說明 | LLM 嵌入檢索；Generative Recommender 排序 | 已開 |
| 2026-03-12 | [How LinkedIn Is Improving the Feed](https://news.linkedin.com/2026/ImprovingTheFeed)（LinkedIn） | 官方說明 | 序列模型加 LLM；打擊互動群組、留言自動化與誘餌貼文 | 已開 |
| v1 2026-02-12；v3 2026-09-16 | [Feed-SR（arXiv 2602.12354）](https://arxiv.org/abs/2602.12354)（LinkedIn） | 研究 | transformer 序列排序器；AB 測試時間花費 +2.10% | 已開 |
| 2025-10 | [Large Scale Retrieval for the LinkedIn Feed（arXiv 2510.14223）](https://arxiv.org/html/2510.14223v1) | 研究 | 日期依網址編號推測 | 僅摘要 |
| 2026-09-18 | Connected Content Retriever（LinkedIn 預排序） | 研究 | 僅見 arXiv 查詢結果，網址未取得 | 未確認 |
| 約 8 個月前更新（確切日期未確認） | [LinkedIn relevance（Help）](https://linkedin.com/help/linkedin/answer/a1339724) | 官方說明 | Feed 三類訊號（身分、內容、活動）；未見非剖析選項描述 | 已開 |
| 2026-05-29 | [UniPinRec（arXiv 2606.00422）](https://arxiv.org/abs/2606.00422)（Pinterest） | 研究 | 單一 transformer 同時檢索與排序；頁面無作者單位，是否官方論文單位未確認 | 已開 |
| 2026-03 | [PinCLIP（arXiv 2603.03544）](https://arxiv.org/abs/2603.03544) | 研究 | 視覺表徵模型 | 僅摘要 |
| 2025-07 起 | [PinFM（arXiv 2507.12704）](https://arxiv.org/abs/2507.12704) | 研究 | 行為序列基礎模型 | 僅摘要 |
| 2026-10-09 | From Activity to Intent（Pinterest Engineering，[Medium](https://medium.com/pinterest-engineering)） | 官方說明 | 僅見 RSS 標題 | 僅摘要 |
| 2026-11-06 | Safe and Efficient Multi-Epoch Embedding Training（同上） | 官方說明 | 僅見 RSS 標題 | 僅摘要 |
| 約 2026-09（未確認） | [Pinterest × NVIDIA 新聞室](https://newsroom.pinterest.com/en-gb/news/newsroom-pinterest-x-nvidia/) | 官方說明 | 與推薦關聯未確認 | 僅摘要 |
| 更新至 2026-06；下次 2027-02 | [Pinterest DSA 頁](https://help.pinterest.com/en/article/digital-services-act) | 法規 | 2026 風險評估 PDF 目錄見「推薦系統設計」；[PDF](https://help.pinterest.com/sites/default/files/dsa/Pinterest-DSA-Risk-Assessment-and-Mitigation-Report-2026.pdf) 本身未開 | 已開 |
| 列表日期 2026-11-23 | [Trillion Parameter Scale Recommendation Models on PyTorch](https://eng.snap.com/pytorch)（Snap） | 官方說明 | 短影音／Stories／Lenses 排序模型（HSTU＋RankMixer） | 已開 |
| 2026-11-10／10-30 | [SEMA](https://eng.snap.com/sema)／[Alchemist](https://eng.snap.com/alchemist)（Snap） | 官方說明 | 廣告排序實驗代理，僅見列表標題 | 僅摘要 |
| 更新 2024-05-13 | [Content Guidelines for Recommendation Eligibility](https://snap.com/content-recommendation-guidelines)（Snap） | 官方說明 | 哪些公開內容可被推薦；列不可推薦類別 | 已開 |
| H1 2026 | [Snap EU 透明度中心](https://values.snap.com/privacy/transparency/european-union) | 法規 | 有 2026 H1 DSA 透明度報告；不含 Spotlight／Discover 參數 | 已開 |
| 未確認 | Snap 稱將讓歐盟使用者關閉 Discover／Spotlight 個人化 | 法規 | 未取得官方網址 | 【線索】 |
| 未確認 | RedditEng 與 feed 排序官方文章（Reddit） | 官方說明 | reddit.com 對 WebFetch 與 curl 皆 403 | 抓取失敗 |
| 2026 | Reddit 職缺（Feed Relevance／Ranking Platform） | 官方說明 | 僅顯示有相關團隊，不可當技術出處 | 【線索】 |
| 2026-08-31 | [EC：Reddit 被指定為 VLOP](https://digital-strategy.ec.europa.eu/en/policies/list-designated-vlops-and-vloses) | 法規 | 與 ChatGPT、Roblox 同日；實際首批 DSA 文件未確認 | 已開 |
| 2026 H1 | Reddit 透明度報告 | 法規 | 官方網址未確認；僅 TorrentFreak 轉述 | 【線索】 |

### 2.8 中國平台

| 日期 | 標題 | 類型 | 一句重點 | 狀態 |
|---|---|---|---|---|
| 站台 2025-03 底上線 | [抖音安全與信任中心](https://trust.douyin.com/) | 官方說明 | 「從零開始了解推薦系統」；需 JS 渲染，WebFetch 只拿到標題，用內建瀏覽器才讀到內文 | 已開 |
| 日期未標 | 抖音「算法體驗」交互演示；社區熱點信息和賬號治理規則（試行）；2025 安全與信任年度報告；「10 項舉措」 | 官方說明 | 皆為首頁條目，深層網址未取得，未點進內文 | 已開 |
| 2025-04-16 | [抖音安全與信任中心開放日（澎湃）](https://www.thepaper.cn/newsDetail_forward_30665269) | 官方說明 | 二手報導；召回-過濾-排序，神經網路預估整體價值 | 已開 |
| 2026-02-12 | 小紅書 AI 生成合成內容標識公告（[澎湃轉述](https://www.thepaper.cn/newsDetail_forward_32599956)） | 官方說明 | 未標識的 AI 內容限制分發；官方原文未取得 | 未確認 |
| 2026-03-10 | 小紅書打擊 AI 託管運營賬號公告 | 官方說明 | 分級處置 | 僅摘要 |
| 2026-12-02 | [小紅書：打擊利用「點點」進行 GEO 違規營銷公告（光明網轉載）](https://m.gmw.cn/2026-12/02/content_1304591403.htm) | 官方說明 | 禁止操縱站內 AI 搜答與榜單，違規品牌可被限制展示 | 已開 |
| 2026-11 中下旬 | [小紅書涉軍不當營銷專項治理等公告](https://news.bjd.com.cn/2026/11/16/12032874.shtml) | 官方說明 | 內容治理，與推薦機制僅間接相關 | 僅摘要 |
| 2025-05 | 小紅書內容偏好調節功能指南（xhslink 短鏈） | 官方說明 | 短鏈轉到 xiaohongshu.com，憑證不被信任或逾時 | 抓取失敗 |
| — | [小紅書社區規範／推薦機制說明頁](https://www.xiaohongshu.com/protocols/community) | 官方說明 | 憑證錯誤；是否有官方推薦機制專頁未確認；第三方行銷文數字無官方依據，不採用 | 抓取失敗 |
| 2025-05 前 | [微信視頻號算法推薦優化](https://mp.weixin.qq.com/s/ANFSKXeED9jdZmWch-dpzQ) | 官方說明 | 302 到驗證碼頁，不繞過 | 抓取失敗 |
| — | 微信 2026 視頻號算法公示 | 官方說明 | 搜尋僅見與推薦無關的公告 | 未確認 |
| 2026-04-28 | [微博熱搜機制升級公告（IT之家轉述）](https://www.ithome.com/0/944/983.htm) | 官方說明 | 新增大眾關注度、領域關注度、內容質量度；微博原文網址未提供 | 已開 |
| 2025-05 前 | [微博提升算法推薦多樣性公告](https://weibo.com/1934183965/5168443967933531) | 官方說明 | 302 到 visitor 登入 | 抓取失敗 |
| 2026-10-19 | [微博 V 影響力大會（新華網）](https://www.news.cn/tech/20261019/23303a52a61b4b08a72d449ab3032619/c.html) | 官方說明 | 推薦由重點擊轉向真評論、有想法的轉發；轉述平台發布 | 已開 |
| 2025-05 前 | [嗶哩嗶哩個性化推薦新功能介紹](https://www.bilibili.com/opus/1069028574153932809) | 官方說明 | 驗證碼頁；2026 官方算法公告未確認 | 抓取失敗 |
| 2025-05 前 | [快手算法推薦優化功能](https://v.kuaishou.com/2B2Y3i8) | 官方說明 | 短鏈到分享頁未讀到文；2026 官方公示頁未確認 | 抓取失敗 |
| — | [百度搜索資源平台公告欄](https://ziyuan.baidu.com/) | 官方說明 | 導向 CAS 登入；2026 官方排序公告未確認 | 抓取失敗 |
| 2025-06-16（v4 2025-09-16） | [OneRec Technical Report（快手）](https://arxiv.org/abs/2506.13695) | 研究 | 端到端生成式推薦；預印本 | 已開 |
| v1 2026-03-02；v2 2026-09-21 | [IDProxy（小紅書，RecSys 2026 Industry Track）](https://arxiv.org/abs/2603.01590) | 研究 | 多模態 LLM 為冷啟動筆記做 CTR 預估 | 已開 |
| 2026-05-28 | [UniNote（KDD Ads Track 2026）](https://arxiv.org/abs/2605.29287) | 研究 | 統一多模態嵌入；單位頁面未列 | 已開 |
| 2026-08 至 2026-11 | MMIntentFlow／OneModel／Douyin Multimodal Embedding Model Technical Report | 研究 | 只讀到標題與日期；預印本，使用前須逐篇確認 | 僅摘要 |
| 公告 2022-08-12；頁面 CMS 時間 2026-10-30 | [網信辦：算法備案信息公告（持續更新頁）](https://www.cac.gov.cn/2022-08/12/c_1661927474338504.htm) | 法規 | 附件 1–20 為各批備案清單，最新 2026-10；清單內容未下載解析 | 已開 |
| 2026-11-09 | [網信辦：新技術新應用備案系統上線，原算法備案系統停用](https://beian.cac.gov.cn/) | 法規 | 系統首頁已開（無公告）；停用事實僅見[鳳凰網轉述](https://tech.ifeng.com/c/8xuh6V1EYoZ)，官方公告原文未確認 | 未確認 |
| 2025-05-22 | [中央網信辦加強信息推薦算法治理](https://www.cac.gov.cn/2025-05/22/c_1749536203490537.htm) | 法規 | 簽「算法向善」宣言；附錄列六平台公告連結 | 已開 |
| 2026-05-08 | [生活服務類平台算法負面清單實施成效](https://www.cac.gov.cn/2026-05/08/c_1779979790806325.htm) | 法規 | 外賣、網約車等；與內容推薦無直接關係 | 已開 |
| 2026-07-03（截止 08-02） | [互聯網信息服務管理辦法（修訂草案）再次徵求意見](https://www.cac.gov.cn/2026-07/03/c_1784822399677167.htm) | 法規 | 第 61 條：算法推薦須有人工干預與用戶自主選擇機制 | 已開 |
| 2026-02-12 | [清朗：春節網絡環境](https://www.news.cn/legal/20260212/c7ad9636adb44ce7a89f41d6f4a15376/c.html) | 法規 | 巡查首屏、熱搜、信息流；全文未出現「算法」 | 已開 |
| 2026-07-20 | [清朗：未成年人網絡保護](https://www.news.cn/legal/20260720/203c42b7643d46b2bad326e5cb57dba9/c.html) | 法規 | 第二階段「規範平台推薦行為」，無具體條款 | 已開 |
| 2025-12-31 | [2025 網信大事回眸（網絡生態治理篇）](https://www.cac.gov.cn/2025-12/31/c_1768821889918450.htm) | 法規 | 概述清朗系列、深度合成算法備案與 AIGC 標識辦法 | 已開 |
| — | 《互聯網信息服務算法推薦管理規定》2025–2026 修訂；2026 以算法為名的清朗專項；生成式 AI 備案（868 款備案、530 款登記，截至 2026-04-30，僅搜尋摘要） | 法規 | 修訂與專項未找到；備案數字與搜尋／推薦關聯另查 | 未確認 |

### 2.9 法規（EU DSA／DMA／AI Act、英美台日）

DMA 對 Google 的處分見 2.1；中國網信辦見 2.8；平台個案見各平台節。

| 日期 | 標題 | 類型 | 一句重點 | 狀態 |
|---|---|---|---|---|
| 更新 2026-12-03 | [指定 VLOP／VLOSE 名單](https://digital-strategy.ec.europa.eu/en/policies/list-designated-vlops-and-vloses) | 法規 | 共 29 項；2026-01-26 WhatsApp；2026-08-31 ChatGPT、Reddit、Roblox | 已開 |
| 更新 2026-12-07 | [DSA brings transparency](https://digital-strategy.ec.europa.eu/en/policies/dsa-brings-transparency) | 法規 | 彙整各 VLOP 報告連結表；無推薦系統專節 | 已開 |
| 即時 | [DSA Transparency Database](https://transparency.dsa.ec.europa.eu/) | 法規 | 處置理由聲明資料，與推薦演算法無直接關聯 | 已開 |
| 更新 2026-11-06 | [DSA 執法框架](https://digital-strategy.ec.europa.eu/en/policies/dsa-enforcement) | 法規 | 框架說明；個案清單不在此頁 | 已開 |
| 更新 2026-11-06 | [VLOP 總頁](https://digital-strategy.ec.europa.eu/en/policies/dsa-vlops) | 法規 | 導向名單頁 | 已開 |
| 2026-03-02 | [Harmonised transparency reports](https://digital-strategy.ec.europa.eu/en/news/harmonised-transparency-reports-under-dsa-bring-enhanced-clarity-content-moderation-practices) | 法規 | 首批統一機器可讀範本報告已於 2026-02 底到期 | 已開 |
| 2024-11 | [Implementing Regulation (EU) 2024/2835](https://eur-lex.europa.eu/eli/reg_impl/2024/2835/oj/eng) | 法規 | 範本法源；首個完整統一報告期 2026-01-01 至 12-31（搜尋結果） | 僅摘要 |
| 2026-01-26（更新 05-26） | [EC：調查 Grok 與 X 的推薦系統](https://digital-strategy.ec.europa.eu/en/news/commission-investigates-grok-and-xs-recommender-systems-under-digital-services-act) | 法規 | 擴大 2023-12 起對推薦系統風險管理的調查；條文僅第三方稱 | 已開 |
| 2026-07-15 | [EC：接受 X 改正措施](https://digital-strategy.ec.europa.eu/en/news/commission-accepts-xs-corrective-measures-terminate-breaches-dsa) | 法規 | 廣告資料庫與研究者資料近用；未提推薦系統 | 已開 |
| 2026-07-16 | [EC：接受 X 行動計畫](https://digital-strategy.ec.europa.eu/en/news/commission-accepts-xs-action-plan-comply-digital-services-act) | 法規 | 同案行動計畫核准 | 已開 |
| 如列 | X 2025-12 罰款 1.2 億、Temu 2026-05-28 罰 2 億、AliExpress 約 5.5 億；Meta 初步認定 | 法規 | 第三方（lewissilkin.com、techpolicy.press 等）；金額日期須回 EC 官方頁核對 | 【線索】 |
| 2026-12-01 | [Tech Policy Press：DSA 2026 risk reports](https://techpolicy.press/5-things-to-know-about-the-digital-services-act-2026-risk-reports) | 法規 | 非官方 | 【線索】 |
| 持續 | [OpenTermsArchive dsa-reports-versions](https://github.com/OpenTermsArchive/dsa-reports-versions) | 法規 | git 追蹤各平台 DSA 報告版本；repo 首頁未開 | 【線索】 |
| 2025-07-14 | [Guidelines on protection of minors（DSA 第 28 條）](https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-protection-minors) | 法規 | 搜尋摘要稱含對未成年推薦系統的控制；細節未對原文 | 僅摘要 |
| 2025-02-04 | [AI Act：Guidelines on prohibited AI practices](https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-prohibited-artificial-intelligence-ai-practices-defined-ai-act) | 法規 | 官方頁面完全沒提推薦系統 | 已開 |
| — | AI Act 專門針對推薦系統的指引 | 法規 | 搜尋沒找到 | 未確認 |
| 2025-04-24（第三方所述） | [Ofcom：Protecting children from harms online](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/statement-protecting-children-from-harms-online) | 法規 | Ofcom 站 403；搜尋摘要稱中高風險推薦演算法服務須調整，細則未確認 | 抓取失敗 |
| 2024 | [Ofcom：Tech firms must tame toxic algorithms](https://www.ofcom.org.uk/online-safety/protecting-children/tech-firms-must-tame-toxic-algorithms-to-protect-children-online) | 法規 | 草案階段新聞，403 | 抓取失敗 |
| — | FTC 對推薦演算法的專屬規則／6(b) | 法規 | 搜尋未見；FTC 官方 feed 網址未確認 | 未確認 |
| 眾議院 2026-06-29 通過；參院商務委 2026-08-05 | [KIDS Act（H.R. 7757）](https://www.govinfo.gov/content/pkg/BILLS-119hr7757ih/xhtml/BILLS-119hr7757ih.html) | 法規 | 含 KOSA；目標之一為禁止對未成年預設演算法個人化動態（一頁式說明）；08 月後進度未確認 | 【線索】 |
| — | 台灣：數位發展部／NCC 平台演算法透明草案 | 法規 | 搜尋未找到 2026 年官方預告 | 未確認 |
| 未確認 | [立委提案管制成癮性演算法（兒少）](https://www.cw.com.tw/ai/article/5144009) | 法規 | 立法提案，非行政機關預告 | 【線索】 |
| 意見期間 2026-07-03～07-16；結果 2026-08-06 | 日本：情報流通プラットフォーム対処法第 26 條指引修正案 | 法規 | 官方 PDF 之一加密無法讀；是否涉推薦系統未確認 | 僅摘要 |
| 2026-08-31 | 日本：第三次大規模事業者指定 | 法規 | 皆為日本在地服務，與本次平台無關 | 【線索】 |
| — | 日本對推薦演算法的專屬透明義務 | 法規 | 搜尋未見 | 未確認 |

## 三、機器可讀更新管道

### 3.1 實測 2xx 且為 feed

| 管道 | 網址 | 備註 |
|---|---|---|
| Google 文件變更 RSS | https://developers.google.com/search/updates/search_docs_updates.rss | 64 筆，最新 2026-12-11；已開（指揮者複核） |
| Search Central blog RSS | https://developers.google.com/search/blog/feed.xml | 僅最新 10 篇；月巡檢間隔過長會漏 |
| Search Status Dashboard Atom | https://status.search.google.com/feed.atom（亦 /en/feed.atom） | 只含最新一筆；已開（指揮者複核）最新事件 12-08 |
| Status incidents.json（JSON，非官方宣告 API） | https://status.search.google.com/incidents.json | 12 筆；已開（指揮者複核） |
| The Keyword 搜尋 RSS | https://blog.google/products/search/rss/ | 20 筆，噪音高；總 RSS（https://blog.google/rss/）更吵 |
| Google Research RSS | https://research.google/blog/rss/ | 近四個月無相關篇 |
| Bing Webmaster Blog | https://blogs.bing.com/webmaster/feed/ | 10 筆，有 pubDate，最新 2026-10-13 |
| Bing Search Blog | https://blogs.bing.com/search/feed/ | 10 筆，無 pubDate，需進頁取日期 |
| DuckDuckGo Spread Privacy | https://spreadprivacy.com/rss/ | 15 筆 |
| Brave Blog | https://brave.com/blog/index.xml | 10 筆 |
| Mozilla Blog／Firefox Blog | https://blog.mozilla.org/en/feed/ ；https://www.firefox.com/en-US/blog/feed/ | 21／20 筆 |
| WebKit Blog | https://webkit.org/feed/atom/ | Atom，10 筆 |
| Apple ML Research／Developer News | https://machinelearning.apple.com/rss.xml ；https://developer.apple.com/news/rss/news.rss | 10／148 筆（curl 在原環境崩潰，以非 curl 抓取成功） |
| OpenAI News | https://openai.com/news/rss.xml | 1466 筆，需關鍵字過濾 |
| Microsoft Research | https://www.microsoft.com/en-us/research/feed/ | 預設 UA 會 403，需瀏覽器式 UA |
| Meta Newsroom | https://about.fb.com/news/feed/ ；https://about.fb.com/news/category/threads/feed/ ；https://about.fb.com/news/category/technology-and-innovation/feed/ | RSS；Threads 分類最新 2026-12-07 |
| Meta Engineering | https://engineering.fb.com/feed/ ；https://engineering.fb.com/category/ml-applications/feed/ | RSS；ml-applications 最新 2026-12-14 |
| Meta 其他 | https://developers.facebook.com/blog/feed/（Atom，最新 2026-10-28）；https://www.facebook.com/business/news/rss（最新 2026-10-27） | 與演算法關聯低（開發者／廣告向） |
| Meta Research | https://research.facebook.com/feed | RSS 但最新 2023，停更，不建議 |
| YouTube Official Blog | https://blog.youtube/rss/ | RSS 2.0，最新 2026-12-10 |
| YouTube Insider 頻道 | https://www.youtube.com/feeds/videos.xml?channel_id=UCGg-UqjRgzhYDPJMr-9HXCg | Atom 影片 feed（非 Creator Insider） |
| X 演算法 commits | https://github.com/xai-org/x-algorithm/commits/main.atom | 最新 2026-12-15（已開（指揮者複核））；標題皆為同一句，只能當「有變動」訊號 |
| X 演算法 releases | https://github.com/xai-org/x-algorithm/releases.atom | 是 Atom 但 0 筆 entry，不適合巡檢 |
| Pinterest Engineering Medium | https://medium.com/feed/pinterest-engineering | 約 10 篇，最新 2026-12-11；推薦專文少 |
| Reddit Inc 部落格 | https://www.redditinc.com/blog/rss.xml | 最新 2026-12-07；內容非演算法 |
| Snap Newsroom | https://newsroom.snap.com/feed | 最新 2026-12-03；訊雜比高 |
| arXiv Atom API | https://export.arxiv.org/api/query?search_query=all:Xiaohongshu+AND+cat:cs.IR&sortBy=submittedDate&sortOrder=descending（關鍵字可換） | 最新 2026-11-16；LinkedIn 查詢亦可，須人工濾非官方作者 |
| EC digital-strategy 全站 RSS | https://digital-strategy.ec.europa.eu/en/rss.xml | 最新 2026-12-08；含 DSA／DMA／AI，須關鍵字過濾 |
| EC Press corner RSS | https://ec.europa.eu/commission/presscorner/api/rss | 量大 |
| EDPB 新聞 RSS | https://www.edpb.europa.eu/feed/news_en | 個資面，次要 |

### 3.2 回 200 但是 HTML，不能用

- Bing 的 IndexNow rss.xml；blog.duckduckgo.com/feed
- ai.meta.com/blog/rss/；about.instagram.com/blog/rss
- TikTok Newsroom 的 /rss.xml、/feed、/en-us/rss.xml、/en-us/feed；TikTok Transparency Center 的 /transparency/en/rss.xml
- blog.youtube/feed/（正確路徑是 /rss/）
- newsroom.pinterest.com 的 /rss.xml 等
- digital-strategy.ec.europa.eu 的 /en/library/rss.xml、/en/news/rss.xml
- 舊 FeedBurner（https://feeds.feedburner.com/blogspot/amDG）：curl 顯示碼 000，內容有取到 Search Central RSS；不要用，改用官方 feed.xml

### 3.3 404

- Google：status.search.google.com/feed.rss；developers.google.com/search/updates/feed.xml；research.google/pubs/rss/；Search Central 的 atom.xml、rss.xml
- Yahoo：yahooinc.com/rss；Brave：/blog/rss.xml
- Meta：transparency.meta.com/rss、/feed；creators.instagram.com/feed；threads.com/@mosseri/rss
- LinkedIn：/blog/engineering/rss、/feed.xml；news.linkedin.com/rss、/feed
- Pinterest 新聞室：/en/feed、/en/rss
- Snap：eng.snap.com 的 /rss、/rss.xml、/feed.xml、/atom.xml
- 中國與其他：cac.gov.cn /rss.xml 等；gov.cn/rss/；moda.gov.tw/rss；FTC 兩個常見 RSS 路徑；Naver searchadvisor.naver.com/notice

另有 403 不可用：news.cn/rss、rsshub.app 公共實例、ncc.gov.tw RSS、ofcom.org.uk/rss、blog.x.com 的 RSS、Perplexity hub／research feed（403 或 404）。

## 四、巡檢建議

### 4.1 加入本工具巡檢（只限搜尋引擎與 AI 爬蟲、會影響網站規則者）

1. Google 文件變更 RSS（search_docs_updates.rss）：依條目連結對應檢核規則。
2. Status Dashboard incidents.json：標記核心與 spam 更新起訖；Atom 只作警報。
3. Google 固定頁面雜湊比對：ranking/principles-for-ranking-results、ai-optimization-guide、gen-ai-attribution-factuality、gen-ai-controls、spam-policies、VideoObject 文件。
4. Quality Rater Guidelines PDF：比對封面日期，變動才下載（半年一次左右）。
5. Bing Webmaster Blog 與 Bing Search Blog feed：2027-02-01、2027-03-01 有明確時限；Search feed 無 pubDate，以 ETag 或最新 link 比對。
6. AI 爬蟲文件頁雜湊比對：OpenAI bots 文件（搭配 OpenAI News feed 關鍵字過濾 crawler、publisher、training preference）、Apple About Applebot、Perplexity Crawlers、DuckAssistBot。
7. Google Search Central blog feed.xml（只含 10 篇，至少每月抓一次並自行累積）。
8. 低頻（季度）可選：The Keyword 搜尋 RSS（只挑 AI Mode／AI Overviews／Discover／ranking 標題）；Bing DSA 彙整頁（每半年看是否多一列）；DMA／DOJ 案件頁。

### 4.2 另立社群平台追蹤（不屬網站檢核範圍）

- Meta：about.fb.com 與 Threads 分類 feed（關鍵字 algorithm、ranking、recommend、Your Algo、Dear Algo）、engineering.fb.com ml-applications feed、transparency.meta.com 數頁（無 feed，低頻頁面雜湊）。
- TikTok：Newsroom 首頁與 Transparency Center 推薦頁（頁面 diff）、DSA 彙整頁（半年一版）。
- YouTube：blog.youtube/rss/、Help 16089387／16533387（無日期，靠 hash diff）。
- X：x-algorithm commits.atom（看 diff 檔案路徑，不看標題）。
- LinkedIn、Pinterest、Snap、Reddit：Pinterest Medium RSS、eng.snap.com 列表頁、LinkedIn 工程頁（手動）、arXiv 關鍵字查詢。
- 中國平台：網信辦算法備案公告頁附件數（現 20，最新 2026-10；流程已併入新系統，之後清單可能改在新頁發布）、清朗新聞、抖音信任中心、arXiv 查詢。
- 法規：EC VLOP 名單與 DSA brings transparency 兩頁、EC RSS 關鍵字過濾；英美台日與 AI Act 季度查。

### 4.3 不必

- Google Research RSS、The Keyword 總 RSS、FeedBurner 舊網址；Google DSA 報告（年度、動態頁難自動化）。
- Yahoo（Scout 以 Bing grounding 為底的說法僅【線索】）、Firefox／Mozilla、WebKit／Apple ML feed、DuckDuckGo 部落格、Brave 部落格（只當線索）。
- Naver、Baidu：官方站長頁無法抓取，自動巡檢不可行；受眾在韓中再人工追。
- 第三方 SEO 部落格與新聞（Axios、Cloudflare、SERoundtable 等）：只作線索。
- research.facebook.com feed（2023 停更）、x-algorithm releases.atom（0 筆）、twitter/the-algorithm（停更）。

## 五、未確認清單

- 2025-06 至 2025-12 間 Google 排序更新（除 12 月核心更新）與文件改版。
- Quality Rater Guidelines 2026-12-10 版的變更內容；「2026-10 版」說法與 2026-12-10 版互相矛盾，原檔標未確認。
- Google AI 功能頁網址現況（見第一節矛盾）。
- Google 2026 年版 DSA 風險評估與 VLOSE 報告；2025 版發布日（網址日期 2025-8-28 與搜尋摘要所稱 12 月不一致）。
- DMA 罰款「60 天期限」；DOJ 判決原文；12-21 狀態會議。
- Bing Webmaster Guidelines 內容與更新日；Copilot Search 專屬文章；Bing 2026 風險評估官方檔。
- OpenAI crawlers、Perplexity、DuckDuckGo 各 bot 頁的更新日（頁面無日期）。
- Yahoo 官方揭露、Yahoo Japan／台灣；Brave 爬蟲頁（429）；Naver 與 Baidu 站長指引更新。
- Meta：2026 版 DSA 報告官方檔、報告是否含推薦主要參數、Art.38 非個人化專頁、Instagram／Creators 官方站演算法公告、Mosseri 說明；DSA Transparency Database（curl 連線失敗）；transparency.meta.com 對其他自動抓取仍可能回 400（本次未重現）。
- TikTok：Creator Academy 官方排序說明、Local Feed、Content Check Lite、USDS 美國演算法授權與監督官方文件；YouTube：Art.38 官方說明頁、Creator Insider、YouTube 影片頁在 Google 搜尋或 AI 回答的規則。
- X：工程部落格、透明度中心、2025-06 後新演算法文章；「8/13 release」說法未能證實。
- LinkedIn：Help 頁確切更新日、Connected Content Retriever 網址；Pinterest 論文作者單位；Reddit 工程文、官方透明度頁、首批 DSA 文件落腳處（德文第三方稱義務到 2027-01，【線索】）；Snap 歐盟個人化關閉的官方公告。
- 中國：小紅書官方推薦機制專頁（憑證問題，需實機瀏覽器確認）、小紅書 2026-02-12 公告原文、網信辦新備案系統公告原文、各平台 2026 官方算法公示（微信、B 站、快手、百度）、算法備案清單各平台條目、《算法推薦管理規定》修訂。
- 英美台日：Ofcom 細則、FTC 專屬規則與 feed、美國 KIDS Act 08 月後進度、台灣 2026 官方預告草案、日本推薦演算法專屬義務、DSA 未成年指引細節、AI Act 推薦系統指引。

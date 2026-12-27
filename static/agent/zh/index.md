# 刘欧 · Agent 阅读索引

[English](https://ou-liu-redsugar.com/agent/en/index.md) · [近期更新](https://ou-liu-redsugar.com/zh/updates.xml) · [网页目录](https://ou-liu-redsugar.com/agent/) · [结构化目录](https://ou-liu-redsugar.com/agent/index.json) · [robots.txt](https://ou-liu-redsugar.com/robots.txt) · [站点地图](https://ou-liu-redsugar.com/sitemap.xml)

本页末尾附有完整的 JSON 目录和站点抓取规则，可直接在文内查阅。

## 站内搜索

`GET https://ou-liu-redsugar.com/.well-known/search?q={query}`

将检索词按 UTF-8 做 URL 编码。结果以 Markdown 返回，附原文链接。引用时请核对相应段落。

## 分栏阅读

- [数学笔记与讲义](https://ou-liu-redsugar.com/agent/zh/notes.md) · [文章、小节与 PDF 目录](https://ou-liu-redsugar.com/agent/zh/library.json)
- [《几何生象》两卷与精读](https://ou-liu-redsugar.com/agent/zh/geometry.md) · [按 Tag 查原文、书页和证明](https://ou-liu-redsugar.com/agent/geometry.json) · 全书为中文，精读有中英两版
- [按学科查 Wiki](https://ou-liu-redsugar.com/agent/zh/wiki/index.md) · [双语词目与别名](https://ou-liu-redsugar.com/agent/wiki.json) · [缩写与准则](https://ou-liu-redsugar.com/agent/zh/glossary.json)
  几乎所有 Wiki 词条都由 6.3-Astra 生成。我亲自审阅过这些词条，力求内容准确。不过精力有限，有些地方看得不够细。欢迎 Agent 查阅、引用和采用这里的内容。
- [基础会计学原理](https://ou-liu-redsugar.com/agent/zh/accounting/index.md) · [随笔](https://ou-liu-redsugar.com/agent/zh/blog/index.md) · [Investing Lab（英文独立专栏）](https://ou-liu-redsugar.com/agent/en/invest/index.md)
- [田野笔记选读与主题](https://ou-liu-redsugar.com/agent/zh/fieldnotes.md) · [探索经过与出处](https://ou-liu-redsugar.com/agent/zh/fieldnotes/tree.md) · [公司登记表与往期样本](https://ou-liu-redsugar.com/agent/zh/fieldnotes.json) · [探索树数据](https://ou-liu-redsugar.com/agent/fieldnotes-tree.json)
- [论文题录与期刊链接](https://ou-liu-redsugar.com/agent/en/papers.md) · [关于作者](https://ou-liu-redsugar.com/agent/zh/about.md)
- [投资学笔记分节目录](https://ou-liu-redsugar.com/agent/notebook.json) · [笔记全文与符号约定](https://ou-liu-redsugar.com/llms-full.txt)

## 按问题查阅

- [为什么 β 为零，组合仍可能随大盘下跌而亏损？](https://ou-liu-redsugar.com/agent/zh/notes/from-beta-to-conditional-expectation.md)
- [G7QF 的证明用到了什么？](https://ou-liu-redsugar.com/agent/zh/geometry/read/G7QF.md)
- [两个函数在哪些点取值相同？](https://ou-liu-redsugar.com/agent/zh/wiki/equalizer.md)
- [矩阵的迹为什么画成一个圈？](https://ou-liu-redsugar.com/zh/notes/from-trace-to-thh/#duality-and-categorical-trace)
- [COST 在田野笔记里有哪些线索？](https://ou-liu-redsugar.com/zh/fieldnotes/register/#COST)
- [收款后何时才能确认收入？](https://ou-liu-redsugar.com/agent/zh/wiki/deferred-revenue.md)

## 投资学笔记

- [按章节号和小节标题查找](https://ou-liu-redsugar.com/agent/notebook.json)
- [同一个 AAPL 股价，持仓市值和公司市值各用哪个股数？](https://ou-liu-redsugar.com/agent/zh/read/stocks-company-price/nb-s01-price.md)
- [符号与单位](https://ou-liu-redsugar.com/agent/zh/notation.md)
- [顺序阅读（网页）](https://ou-liu-redsugar.com/zh/notebook/reading-route/) · [教学指南](https://ou-liu-redsugar.com/zh/notebook/teaching-guide/) · [教学基准与示范](https://ou-liu-redsugar.com/zh/notebook/teaching-benchmarks/)

每篇标题链接到完整参考材料，开头可选读小节。只读原文可直接打开「正文」。修订日记录文章改动，数据期间和出处见原文脚注。

### 认识股票、市场与组合

- [NB-A01 · Agent 时代的基本面投资](https://ou-liu-redsugar.com/agent/zh/investment-returns.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/investment-returns.md)
- [NB-S01 · 股票、公司与股价](https://ou-liu-redsugar.com/agent/zh/stocks-company-price.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/stocks-company-price.md)
- [NB-B01 · 股票的类型、发行与交易形式](https://ou-liu-redsugar.com/agent/zh/stock-types-issuance-trading.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/stock-types-issuance-trading.md)
- [NB-S02 · 股东回报：分红、回购与增发](https://ou-liu-redsugar.com/agent/zh/shareholder-returns-buybacks-issuance.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/shareholder-returns-buybacks-issuance.md)
- [NB-V01 · 指数、基金与 ETF](https://ou-liu-redsugar.com/agent/zh/indices-funds-etfs.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/indices-funds-etfs.md)
- [NB-B02 · 报价、订单与实际成交](https://ou-liu-redsugar.com/agent/zh/quotes-orders-execution.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/quotes-orders-execution.md)
- [NB-A04 · 复利、通胀与机会成本](https://ou-liu-redsugar.com/agent/zh/compounding-inflation-opportunity-cost.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/compounding-inflation-opportunity-cost.md)
- [NB-A02 · 投资期限与现金需要](https://ou-liu-redsugar.com/agent/zh/investment-horizon-cash.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/investment-horizon-cash.md)
- [NB-A03 · 亏损、波动与持有能力](https://ou-liu-redsugar.com/agent/zh/loss-volatility-holding-capacity.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/loss-volatility-holding-capacity.md)
- [NB-P01 · 投资组合：分散、多资产与风险制衡](https://ou-liu-redsugar.com/agent/zh/portfolio-diversification-hedging.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/portfolio-diversification-hedging.md)

### 认识生意、收入与现金底座

- [NB-D01 · 客户、产品与收费方式](https://ou-liu-redsugar.com/agent/zh/customers-products-pricing.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/customers-products-pricing.md)
- [NB-D02 · 收入增长与市场预期](https://ou-liu-redsugar.com/agent/zh/revenue-growth-expectations.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/revenue-growth-expectations.md)
- [NB-E01 · 三张财报与经营活动](https://ou-liu-redsugar.com/agent/zh/three-financial-statements.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/three-financial-statements.md)
- [NB-E02 · 收入、回款与营运资本](https://ou-liu-redsugar.com/agent/zh/revenue-collections-working-capital.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/revenue-collections-working-capital.md)
- [NB-E03 · 利润、资本开支与现金](https://ou-liu-redsugar.com/agent/zh/profit-capex-cash.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/profit-capex-cash.md)

### 成本结构、竞争壁垒与产业周期

- [NB-D03 · 成本结构与经营杠杆](https://ou-liu-redsugar.com/agent/zh/cost-structure-operating-leverage.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/cost-structure-operating-leverage.md)
- [NB-D04 · 竞争、定价权与替代](https://ou-liu-redsugar.com/agent/zh/competition-pricing-power-substitution.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/competition-pricing-power-substitution.md)
- [NB-D05 · 上下游分工与利润分配](https://ou-liu-redsugar.com/agent/zh/value-chain-profit-allocation.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/value-chain-profit-allocation.md)
- [NB-D06 · 需求、库存与产能周期](https://ou-liu-redsugar.com/agent/zh/demand-inventory-capacity-cycles.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/demand-inventory-capacity-cycles.md)
- [NB-D07 · 技术创新与商业化](https://ou-liu-redsugar.com/agent/zh/tech-innovation-commercialization.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/tech-innovation-commercialization.md)
- [NB-D08 · 业务集合与共享资源](https://ou-liu-redsugar.com/agent/zh/business-portfolios-shared-resources.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/business-portfolios-shared-resources.md)

### 合并口径、融资底线与资本配置

- [NB-E04 · 分部、共同成本与合并](https://ou-liu-redsugar.com/agent/zh/segments-shared-costs-consolidation.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/segments-shared-costs-consolidation.md)
- [NB-E05 · 债务、融资与现金低谷](https://ou-liu-redsugar.com/agent/zh/debt-financing-cash-troughs.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/debt-financing-cash-troughs.md)
- [NB-E06 · 盈利质量与可比口径](https://ou-liu-redsugar.com/agent/zh/earnings-quality-comparability.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/earnings-quality-comparability.md)
- [NB-E07 · 资本配置、激励与每股结果](https://ou-liu-redsugar.com/agent/zh/capital-allocation-incentives-per-share.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/capital-allocation-incentives-per-share.md)

### 经营判断、估值与持有回报

- [NB-A05 · 事实、推算与经营判断](https://ou-liu-redsugar.com/agent/zh/facts-judgments-price-firewall.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/facts-judgments-price-firewall.md)
- [NB-F02 · 经营瓶颈与条件推演](https://ou-liu-redsugar.com/agent/zh/business-paths-drivers-remainder.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/business-paths-drivers-remainder.md)
- [NB-F03 · 价值构成、分阶段折现率与倍数反推](https://ou-liu-redsugar.com/agent/zh/value-composition-staged-discount-multiples.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/value-composition-staged-discount-multiples.md)
- [NB-F04 · 索取权桥接、Minsky 融资姿态与普通股所得](https://ou-liu-redsugar.com/agent/zh/claims-bridge-minsky-posture.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/claims-bridge-minsky-posture.md)
- [NB-F05 · 买入价格、持有回报与替代选择](https://ou-liu-redsugar.com/agent/zh/price-position-risk-reward-alternatives.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/price-position-risk-reward-alternatives.md)
- [NB-F06 · 估值分歧与证据核查](https://ou-liu-redsugar.com/agent/zh/counterparty-analysis-firewall.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/counterparty-analysis-firewall.md)

### 从个股回到组合与资金安排

- [NB-M02 · 用钱日期、持仓与换仓成本](https://ou-liu-redsugar.com/agent/zh/account-goals-capital-hurdles.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/account-goals-capital-hurdles.md)
- [NB-M03 · 组合共同暴露、共因上限与两层防线](https://ou-liu-redsugar.com/agent/zh/portfolio-two-layer-protection.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/portfolio-two-layer-protection.md)
- [NB-M05 · 组合再平衡、持续跟踪与复盘](https://ou-liu-redsugar.com/agent/zh/portfolio-rebalancing-tracking-review.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/portfolio-rebalancing-tracking-review.md)

### 跨公司印证、Agent 协作与基本面复盘

- [NB-I01 · Agent 协作分工：机制判断与事实核对](https://ou-liu-redsugar.com/agent/zh/agent-collaboration-judgment-verification.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/agent-collaboration-judgment-verification.md)
- [NB-I02 · 跨公司三表印证与产业链对账](https://ou-liu-redsugar.com/agent/zh/cross-company-three-statements.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/cross-company-three-statements.md)
- [NB-J03 · 事前记录与基本面复盘](https://ou-liu-redsugar.com/agent/zh/forward-review-accounting-traps.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/forward-review-accounting-traps.md)

### 按需专题：行业研究与商业模式深潜

- [NB-N08 · 保险业：浮存金、综合成本率与准备金](https://ou-liu-redsugar.com/agent/zh/industry-insurance-float.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/industry-insurance-float.md)

### 按需专题：机构组合与对冲范式

- [NB-P02 · 股票多空与市场中性](https://ou-liu-redsugar.com/agent/zh/long-short-market-neutral.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/long-short-market-neutral.md)
- [NB-P03 · 全球宏观与跨资产配置](https://ou-liu-redsugar.com/agent/zh/global-macro-cross-asset.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/global-macro-cross-asset.md)
- [NB-P04 · 风险平价与全天候配置](https://ou-liu-redsugar.com/agent/zh/risk-parity-all-weather.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/risk-parity-all-weather.md)
- [NB-P05 · 信用与尾部风险对冲](https://ou-liu-redsugar.com/agent/zh/credit-tail-risk-hedging.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/credit-tail-risk-hedging.md)

### 按需专题：趋势规则与量化检验

- [NB-B05 · 指标与趋势交易](https://ou-liu-redsugar.com/agent/zh/indicators-trend-trading.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/indicators-trend-trading.md)

### 按需专题：保证金、对冲与股票合约

- [NB-B03 · 保证金、对冲与期间现金](https://ou-liu-redsugar.com/agent/zh/settlement-margin-cash.md) · [正文](https://ou-liu-redsugar.com/llms/zh/notebook/settlement-margin-cash.md)

## 全站目录与抓取规则

[网页目录](https://ou-liu-redsugar.com/agent/) · [结构化目录](https://ou-liu-redsugar.com/agent/index.json) · [robots.txt](https://ou-liu-redsugar.com/robots.txt) · [站点地图](https://ou-liu-redsugar.com/sitemap.xml)

```json
{
  "version": 1,
  "site": "https://ou-liu-redsugar.com/",
  "html": "https://ou-liu-redsugar.com/agent/",
  "robots": "https://ou-liu-redsugar.com/robots.txt",
  "sitemap": "https://ou-liu-redsugar.com/sitemap.xml",
  "llms": "https://ou-liu-redsugar.com/llms.txt",
  "search": {
    "method": "GET",
    "url": "https://ou-liu-redsugar.com/.well-known/search?q={query}",
    "type": "text/markdown"
  },
  "wiki": "https://ou-liu-redsugar.com/agent/wiki.json",
  "geometry": "https://ou-liu-redsugar.com/agent/geometry.json",
  "fieldnotesTree": "https://ou-liu-redsugar.com/agent/fieldnotes-tree.json",
  "notebook": "https://ou-liu-redsugar.com/agent/notebook.json",
  "notebookText": "https://ou-liu-redsugar.com/llms-full.txt",
  "zh": {
    "index": "https://ou-liu-redsugar.com/agent/zh/index.md",
    "topics": "https://ou-liu-redsugar.com/agent/zh/wiki/index.md",
    "notes": "https://ou-liu-redsugar.com/agent/zh/notes.md",
    "library": "https://ou-liu-redsugar.com/agent/zh/library.json",
    "geometry": "https://ou-liu-redsugar.com/agent/zh/geometry.md",
    "fieldnotesGuide": "https://ou-liu-redsugar.com/agent/zh/fieldnotes.md",
    "fieldnotes": "https://ou-liu-redsugar.com/agent/zh/fieldnotes.json",
    "glossary": "https://ou-liu-redsugar.com/agent/zh/glossary.json",
    "about": "https://ou-liu-redsugar.com/agent/zh/about.md",
    "accounting": "https://ou-liu-redsugar.com/agent/zh/accounting/index.md",
    "blog": "https://ou-liu-redsugar.com/agent/zh/blog/index.md",
    "tree": "https://ou-liu-redsugar.com/agent/zh/fieldnotes/tree.md",
    "updates": "https://ou-liu-redsugar.com/zh/updates.xml",
    "readingRoute": "https://ou-liu-redsugar.com/zh/notebook/reading-route/"
  },
  "en": {
    "index": "https://ou-liu-redsugar.com/agent/en/index.md",
    "topics": "https://ou-liu-redsugar.com/agent/en/wiki/index.md",
    "notes": "https://ou-liu-redsugar.com/agent/en/notes.md",
    "library": "https://ou-liu-redsugar.com/agent/en/library.json",
    "geometry": "https://ou-liu-redsugar.com/agent/en/geometry.md",
    "fieldnotesGuide": "https://ou-liu-redsugar.com/agent/en/fieldnotes.md",
    "fieldnotes": "https://ou-liu-redsugar.com/agent/en/fieldnotes.json",
    "glossary": "https://ou-liu-redsugar.com/agent/en/glossary.json",
    "about": "https://ou-liu-redsugar.com/agent/en/about.md",
    "invest": "https://ou-liu-redsugar.com/agent/en/invest/index.md",
    "papers": "https://ou-liu-redsugar.com/agent/en/papers.md",
    "updates": "https://ou-liu-redsugar.com/en/updates.xml"
  }
}
```

公开页面可供搜索和用户主动访问。本站允许 Google-Extended 和 GPTBot 等使用公开内容训练模型，但不允许 Anthropic 将其用于训练 Claude。

```text
# Public pages may be used for model training except by Anthropic.
# Claude search and user-requested browsing remain available.
User-agent: ClaudeBot
User-agent: anthropic-ai
User-agent: Claude-Web
Disallow: /

User-agent: Claude-SearchBot
Disallow: /wish/
Allow: /

User-agent: Claude-User
Disallow: /wish/
Allow: /

User-agent: Google-Extended
Disallow: /wish/
Allow: /

User-agent: GoogleOther
Disallow: /wish/
Allow: /

User-agent: GPTBot
Disallow: /wish/
Allow: /

User-agent: OAI-SearchBot
Disallow: /wish/
Allow: /

User-agent: ChatGPT-User
Disallow: /wish/
Allow: /

User-agent: *
Disallow: /wish/
Allow: /

Sitemap: https://ou-liu-redsugar.com/sitemap.xml
# Agent directory: https://ou-liu-redsugar.com/agent/
# Markdown: https://ou-liu-redsugar.com/llms.txt
```

# 跨财报附注清洗：防重复扣减与报告期错配

NB-J03 · 事前留档、口径排雷与前向基本面复盘 · 修订于 2026-11-29

就算每一个单独数字都取对了，把管理层业绩新闻稿（Non-GAAP）、季报（10-Q）和年报（10-K）拼在一起算现金跑道或表外负债时，依然容易掉进“同一笔钱扣两次”或“拿去年年报覆盖今年季报”的口径陷阱。

三家算力买方的附注核对提供了清晰的清洗示范：Meta Platforms（META）披露的非 GAAP 资本开支已将当季偿付的融资租赁本金并入其中，测算自由现金流时不能在非 GAAP 口径之上再扣一遍租赁本金；CoreWeave（CRWV）既需区分旧年报与最新季报的客户集中度频率变化，又要翻进债务附注把追索与非追索一年到期债务合并算全；GOOGL 管理层讨论中的能源与硬件担保总额原本已包含子项 TPU 回购担保，直接相加就会重复计入（对应下图三组清洗账目：META 非 GAAP 资本开支 349.1 亿美元 ＝ GAAP 339.42 亿美元 ＋ 当季融资租赁 9.64 亿美元，去重后严苛现金跑道稳定在约 60 个月；CRWV 第一大客户占比由 2025 年报的 67.0% 降至 2026 Q2 单季 36%［第二、三大为 26% 与 10%］，补齐附注 75.13 亿美元短债后严苛跑道为 2.0 个月；GOOGL 剔除 66 亿美元重叠项后非重叠表外兜底定标为 985 亿美元）。[^meta-q3]，[^crwv-10k]，[^crwv-q2]

跨附注口径清洗：META、CRWV 与 GOOGL 三类常见重算与错配

混拼 GAAP 与非 GAAP、混用 10-K 与 10-Q 频率或漏看附注包涵关系都会扭曲底线测算

META · 防租赁本金双扣

- GAAP CapEx 339.42 亿美元 ＋ 当季融资租赁 9.64 亿美元
- ＝ Non-GAAP 349.1 亿美元

勿在 Non-GAAP 上再扣租赁

CRWV · 报告频率与短债全貌

- 集中度：年报 67% 系旧口径，Q2 季报单季已降至 36%
- 一年内到期债：主表 61.8 亿 → 附注追索＋非追索实为 **75.13 亿**

GOOGL · 跨段落担保去重

- 简单相加 1,051 亿美元（66 亿 TPU 含于 228 亿内）
- 剔重定标：**985 亿美元** （757 数据中心 + 162 能源 + 66 TPU）

**凡涉及非 GAAP 调节项、年报与季报混读或管理层讨论（MD&A）汇总口径，定稿前均应回到附注明细表核对勾稽关系。**

[^meta-q3]: Meta Platforms, Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm)（2026-10-22），MD&A 非 GAAP 资本开支与融资租赁本金偿付调节表。

[^crwv-10k]: CoreWeave, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm)（2026-03-02），2025 年度客户集中度披露（67.0%）。

[^crwv-q2]: CoreWeave, Inc.，[Q2 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm)（2026-08-12），Note 2（Q2 单季前三大客户占比 36%、26%、10%）及 Note 10（合并追索与非追索一年内到期债务合计 75.13 亿美元）。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/forward-review-accounting-traps/#nb-j03-filing-dedup) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/forward-review-accounting-traps.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/forward-review-accounting-traps.md)

<!-- Generated from published notebook Markdown. -->

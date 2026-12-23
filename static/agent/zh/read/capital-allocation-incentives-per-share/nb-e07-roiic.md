# ROIIC：存量护城河与未来复利跑道

NB-E07 · 资本配置、激励与每股结果 · 修订于 2026-12-08

存量 ROIC 反映历史平均回报，股价定价的却是未来增量现金流，衡量新钱投出去的效率要看**增量投入资本回报率**（ROIIC）：[^mauboussin-roic]

\[
\text{ROIIC} = \frac{\Delta \text{NOPAT}}{\Delta \text{投入资本}}.
\]

建厂、扩算力或并购会在当年先垫高分母，新增盈利往往滞后一至三年才逐步释放。Mauboussin 因此建议采用 **3 至 5 年滚动窗口**，并将投入资本变动向前平移一年对齐建设时滞（即用第 3 年减第 0 年的 NOPAT 增量，除以第 2 年减第 −1 年的投入资本增量，使先期资本开支与爬坡后的盈利窗口匹配），再乘以利润再投资率即可估算内生复利增速。[^mauboussin-roic]，[^mauboussin-capalloc]

使用 ROIIC 时须防备一个极易算错的归因陷阱：**存量业务波动污染**。如果某公司过去三年几乎没新增多少资本（分母 \(\Delta \text{投入资本}\) 很小），但恰好赶上存量老业务全线提价或行业景气从低谷反弹，分子 \(\Delta \text{NOPAT}\) 大幅跳升就会算出 80% 甚至 150% 的虚高 ROIIC——这笔增量利润其实来自老盘子顺风，并不能推导出“再投一笔新钱也能赚 80%”。另有一条针对轻资产成长股的口径边界：当软件、AI 或订阅企业的新增投资主要以当期费用化的研发与获客支出（\(\Delta\text{R\&D} + \Delta\text{S\&M}\)）体现、同时高递延收入又令账面 \(\Delta\text{投入资本}\) 接近零甚至为负时，资产负债表口径的 \(\Delta\text{NOPAT} / \Delta\text{投入资本}\) 会失去意义，应补充**增量毛利对照增量研发获客投入**或**研发资本化还原口径**交叉校验。因此检验 ROIIC 时，要先把存量业务维持常态利润率后的自然贡献扣掉，再核算真正由新增产能、新店或并购带来的增量回报；连续并购体还要在分母中保留商誉全额（不可剔除商誉算“有形 ROIC”自欺欺人——如 **The Kraft Heinz Company**（KHC）在 FY2018 一次性计提 155 亿美元第四季度商誉与商标减值，正是收购溢价透支真实回报后的延迟清算[^khc-10k-18]）。

ROE、ROIC 与 ROIIC 判别图谱：定义、适用场景与陷阱

ROE、ROIC 与 ROIIC 判别对照：ROE 适用金融业与低杠杆公司，警惕回购压负权益；ROIC 适用横向比实体护城河，须扣超额现金与辨商誉；ROIIC 用 3–5 年滚动窗口衡量新钱复利跑道，结合再投资率决定长期复利增速。

**点击切换三把回报尺子。实务宜三指标联读：DuPont 查杠杆，ROIC 看存量质地，3–5 年滚动 ROIIC 看未来跑道。**

1994 年 Charlie Munger 指出，长期持有一只股票的年化回报终会向企业自身的资本回报率靠拢——前提是企业既拥有高存量回报，又具备持续把增量利润按高回报投出去的跑道。[^munger-1994] 按存量 ROIC 与增量 ROIIC 的组合，高盈利企业会分化出三种典型形态（三年滚动测算，单位亿美元：KO 从 FY2022 到 FY2025 NOPAT 由 89.35 亿增至 113.01 亿，投入资本由 542.04 亿增至 649.20 亿，对应 ROIIC 约 22.1%；MSFT 从 FY2023 到 FY2026 NOPAT 由 717.23 亿增至 1,251.27 亿［净增 534.04 亿］，按滞后一年投入资本增量 1,821.68 亿测算 ROIIC 为 29.3%，按同期投入资本增量 2,660.39 亿测算则为 20.1%）：

- **窄跑道现金牛**：KO 边际回报稳健但行业销量空间有限，资本开支仅占收入 4.4%，遂将 87.79 亿美元用于现金分红。[^ko-fy25]，[^ko-fy23]
- **宽跑道扩产型**：MSFT 云业务滞后三年 ROIIC 达 29.3%，FY2026 单年资本开支跃升至 1,159.48 亿美元使同期口径回落至 20.1%，估值分歧集中在新算力回报能否持续跨过 WACC。[^msft-fy26]，[^msft-fy23]
- **增量失血陷阱**：存量业务 ROIC 高达 30%，管理层却将新增现金投入回报仅 5% 的跨界扩张；存量均值短期依然体面，滚动 ROIIC 则会率先亮起红灯。[^mckinsey-roic]

[^mauboussin-roic]: Michael J. Mauboussin & Dan Callahan，[Return on Invested Capital: How to Calculate ROIC and Handle Common Issues](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_returnoninvestedcapital.pdf)，Morgan Stanley Counterpoint Global Insights，2022-10-06。

[^mauboussin-capalloc]: Michael J. Mauboussin & Dan Callahan，[Capital Allocation: Results, Analysis, and Assessment](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_capitalallocation.pdf)，Morgan Stanley Counterpoint Global Insights，2025-11-05。

[^khc-10k-18]: The Kraft Heinz Company，[FY2018 Form 10-K（截至 2018-12-29）](https://www.sec.gov/Archives/edgar/data/1637459/000163745919000049/0001637459-19-000049-index.htm)，2019-06-07 提交，Item 7 与 Note 10 商誉与无形资产减值披露。

[^munger-1994]: Charlie Munger，*A Lesson on Elementary, Worldly Wisdom As It Relates To Investment Management & Business*（1994，USC Business School），引文核对见 [RBC BlueBay 研究引录](https://www.rbcbluebay.com/globalassets/documents/whats-a-share-price-worth.pdf)。

[^ko-fy25]: The Coca-Cola Company，[FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm)与 [FY2025 EX-99.1](https://www.sec.gov/Archives/edgar/data/21344/000162828026006642/a2025q4earningsreleaseex-9.htm)，2026-02-20 提交。

[^ko-fy23]: The Coca-Cola Company，[FY2023 Form 10-K（截至 2023-12-31）](https://www.sec.gov/Archives/edgar/data/21344/000002134424000009/ko-20231231.htm)，用于 FY2022—FY2025 三年滚动 ROIIC 核对。

[^msft-fy26]: Microsoft Corporation，[FY2026 Form 10-K（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm)与 [FY2026 EX-99.1](https://www.sec.gov/Archives/edgar/data/789019/000119312526323632/msft-ex99_1.htm)，2026-07-29 提交。

[^msft-fy23]: Microsoft Corporation，[FY2023 Form 10-K（截至 2023-06-30）](https://www.sec.gov/Archives/edgar/data/789019/000095017023035122/msft-20230630.htm)，用于 FY2022—FY2026 投入资本与三年滚动 ROIIC 核对。

[^mckinsey-roic]: McKinsey & Company，[Merger valuation: Time to jettison EPS](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/merger-valuation-time-to-jettison-eps) 与 [Why bad multiples happen to good companies](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/why-bad-multiples-happen-to-good-companies)，含商誉与不含商誉 ROIC 及并购 EPS 增厚幻觉分析。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/capital-allocation-incentives-per-share/#nb-e07-roiic) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/capital-allocation-incentives-per-share.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/capital-allocation-incentives-per-share.md)

<!-- Generated from published notebook Markdown. -->

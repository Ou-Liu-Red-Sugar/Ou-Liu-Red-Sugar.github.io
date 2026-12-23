# ROIC：剥离财务杠杆后的生意底色

NB-E07 · 资本配置、激励与每股结果 · 修订于 2026-12-08

比较非金融企业的生意质地，要把资本结构从分子分母同时剥离，计算**投入资本回报率**（ROIC）：[^mauboussin-roic]，[^mckinsey-roic]

\[
\text{ROIC} = \frac{\text{NOPAT}}{\text{平均投入资本}}, \qquad \text{NOPAT} = \text{EBIT} \times (1 - \text{有效税率}).
\]

分子 **NOPAT** 只算主营息税后营业利润（按常态边际税率扣除所得税，不计债息与闲置现金利息）；分母**投入资本**（Invested Capital）衡量真正锁在经营里的净资本——从资产端看等于“净营运资本 ＋ 固定资产净值 ＋ 表内经营租赁使用权资产 ＋ 商誉与无形资产”，从资金端等价于“有息债务 ＋ 租赁负债 ＋ 总股东权益 − 超额现金及有价证券”（两头会计恒等：成熟公司日常运营通常仅留约占年收入 2% 的运营现金，多出的超额现金不参与主营产出，不扣除会压低现金充沛企业的 ROIC；同时须把表内经营租赁资产与负债同步纳入投入资本，并注意分子对齐——US GAAP［ASC 842］下经营租赁租金全额进营业费用，计算 NOPAT 时应把隐含租赁利息加回 EBIT，而 IFRS 16／HKFRS 16／中国大陆 CAS 21 单一模型已将租赁折旧与利息拆列，EBIT 无需重复加回）。扣掉超额现金后，**股票回购不改变 ROIC**，因为权益减少会被超额现金减少或新增债务等额抵消，借债回购在此失去放大幻觉。[^mauboussin-roic]

跨表勾稽：从投入资本与 NOPAT 算到 ROIC，再叠出账面 ROE

ROIC 剥离资本结构看生意底色 · ROE 叠加借债与回购杠杆

分子：NOPAT

EBIT × (1 − 有效税率)

分母：投入资本

债 ＋ 权益 − 超额现金

  相除

ROIC

剥离借债与回购

＞ WACC 创造价值

  ＋ 杠杆

账面 ROE

净利 ÷ 平均权益

高杠杆／负权益失真

**经营侧（净营运资本 ＋ 固定资产 ＋ 商誉无形）与融资侧（有息债务 ＋ 权益 − 超额现金）等价；举债回购只改写 ROE，不改变 ROIC。**

分母还要切出**含商誉**与**不含商誉**两种口径：[^mckinsey-roic] 保留商誉给管理层历次并购算总账，扣掉商誉则检验原厂内生业务的资本效率。放进这套标尺，四家公司的排序立刻反转：

含商誉 ROIC 与账面 ROE 的排名反转（四家公司 10-K 实证）

绿条为含商誉 ROIC（剥离杠杆）· 琥珀／红条为账面 ROE（含杠杆与回购，0%–50% 同标尺，超界折断标注）

含商誉 ROIC
    账面 ROE（含杠杆／回购）

MSFT FY26 **ROIC 35.2%** · **ROE 34.0%** 净现金低杠杆

KO FY25 **ROIC 18.5%** · **ROE 46.0%** 3.6× 杠杆反超

HD FY25 **ROIC 24.7%** · **ROE 145.5%** 回购压薄（超标尺折断）

MCD FY25 **ROIC 27.1%** · **负权益失效**

0% 25% 50%+

**不含商誉 ROIC：MSFT 53.1%、HD 36.6%、MCD 29.7%、KO 25.5%。比较实体公司质地须先剥离杠杆看 ROIC。**

剥掉财务杠杆后，MSFT 的含商誉 ROIC 接近 KO 两倍，MCD 也显出特许加盟生意的真实回报；HD 公司口径 ROIC 从 FY2023 的 36.7% 回落至 FY2025 的 25.7%，根源在于收购 SRS 与 GMS 新增了大额商誉，剔除商誉后原厂内生回报仍达 36.6%，双口径把外延并购账与原厂经营账清楚分开（统一融资侧口径折算为亿美元：MSFT FY2026 有效税率 19.40%、NOPAT 1,251.27 亿，平均投入资本 3,550.87 亿［含商誉 1,195.80 亿］；KO FY2025 有效税率 17.88%、NOPAT 113.01 亿，平均投入资本 610.92 亿［含商誉 168.15 亿，若再扣除 129 亿无限期商标则达 36.0%］；HD FY2025 有效税率 23.90%、NOPAT 158.97 亿，期末现金 13.89 亿低于年收入的 2% 故无超额现金扣减，平均投入资本 643.04 亿；MCD FY2025 有效税率 21.42%、NOPAT 97.39 亿，平均投入资本 360.03 亿［若并入 142 亿经营租赁负债则 ROIC 约为 19%–20%］。此外需留意两类会计边界：高研发与品牌费用当期费用化对 ROIC 具有阶段性双向扭曲：在**成熟期**会因缩小投入资本分母而抬高表观 ROIC，但在**高速成长期**却会因压扁当期 NOPAT 分子而令表观 ROIC 偏低甚至转负；AAPL FY2026 因 1,484 亿应付及流动负债形成大额负营运资本，将投入资本压至 566 亿、表观 ROIC 推高至 230% 以上，实务中需结合自由现金流交叉判断）。[^hd-fy25]，[^mcd-fy25]，[^mauboussin-roic]

用 ROIC 减去**加权平均资本成本**（WACC），即得到**经济利润** \((\text{ROIC} - \text{WACC}) \times \text{投入资本}\)。按 Mauboussin 的“一美元测试”，若资本成本为 8%，把 10,000 美元投进年赚 500 美元（ROIC 5%）的项目只值 6,250 美元，越扩产越毁灭价值；年赚 800 美元仅打平成本；只有年赚 1,100 美元（11%）以上，扩产增长才真正增厚股东财富。[^mauboussin-roic]

[^mauboussin-roic]: Michael J. Mauboussin & Dan Callahan，[Return on Invested Capital: How to Calculate ROIC and Handle Common Issues](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_returnoninvestedcapital.pdf)，Morgan Stanley Counterpoint Global Insights，2022-10-06。

[^mckinsey-roic]: McKinsey & Company，[Merger valuation: Time to jettison EPS](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/merger-valuation-time-to-jettison-eps) 与 [Why bad multiples happen to good companies](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/why-bad-multiples-happen-to-good-companies)，含商誉与不含商誉 ROIC 及并购 EPS 增厚幻觉分析。

[^hd-fy25]: The Home Depot, Inc.，[FY2025 Form 10-K（截至 2026-02-01）](https://www.sec.gov/Archives/edgar/data/354950/000162828026019436/hd-20260201.htm)，2026-03-18 提交，Item 7 ROIC 调节表、资本配置政策与 Item 8 经审计财报。

[^mcd-fy25]: McDonald’s Corporation，[FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/63908/000006390826000035/mcd-20251231.htm)，2026-02-24 提交，利润表、负股东权益资产负债表与库存股披露。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/capital-allocation-incentives-per-share/#nb-e07-roic) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/capital-allocation-incentives-per-share.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/capital-allocation-incentives-per-share.md)

<!-- Generated from published notebook Markdown. -->

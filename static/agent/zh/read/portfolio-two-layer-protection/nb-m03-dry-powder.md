# 日常防线二：生息短债储备与资产负债表缓冲

NB-M03 · 组合共同暴露、共因上限与两层防线 · 修订于 2026-11-29

共同暴露上限管住了“同向买太多”，而当多数标的赔率偏薄时，账户留出的等待资金也需妥善停放：存活期会被通胀侵蚀，买长久期国债又可能在急剧加息周期里先亏本金——2023 年 3 月 **Silicon Valley Bank**（SIVB）的倒闭就是最鲜活的已闭环教训：该行把短期可随时撤离的高集中度存款投入 **913 亿美元**长久期持有至到期（HTM）债券，利率飙升后产生逾 **150 亿美元**未实现亏损，3 月 9 日遭遇单日 **420 亿美元**挤兑后次日即告关闭。[^svb-fed] 日常防线因此把待命储备锁在 1–3 个月短期国库券（如直接持有 T-Bills 或 SPDR Bloomberg 1–3 Month T-Bill ETF（BIL）[^bil]），优先换取近零久期波动与即时流动性。不过短债票息随货币周期摆动：2026 年 10 月末约 4.1% 属于正实际利率窗口；回到 2010–2021 年名义利率接近 0% 的低实际利率体制时，全仓久留短债会承受购买力磨损与踏空代价，须配合[《从账户目标与研究到资本取舍》](https://ou-liu-red-sugar.github.io/zh/notebook/account-goals-capital-hurdles/#nb-m02-dry-powder-default)提到的核心宽基复利底仓平衡。

判断一笔股票赔率是否值得动用储备时，可对照美联储 FRED 的国债与企业债收益率标尺。需先对齐报价惯例：3 个月国库券（`DTB3`）按 360 天银行贴现率报价，同 365 天计息债券比较前，应按 \(\text{票息等价收益率} = \frac{365 \cdot dr}{360 - 91 \cdot dr} \times 100\%\)（\(dr = \text{DTB3}/100\)）还原同口径年化收益（以 2026 年 10 月末读数为例，`DTB3` 贴现率 4.00% 折合票息等价收益率 4.097%，同期 `DGS2` 4.61%、`DGS10` 4.98%、Moody's Aaa 企业债 `DAAA` 5.98%、Baa 企业债 `DBAA` 6.47%；权益预期回报须明确跨过这组机会成本）。[^fred-dtb3]，[^fred-dgs10]

生息短债储备与五档机会成本标尺（2026-11 研究截面）

2026-10 截面 3 个月短债票息约 4.1%（利率体制切换时标尺同步平移），权益出手须跨过当期债市替代基准

DTB3（3M 短债） **4.097%** 短债储备底座

DGS2（2Y 国债） **4.61%**

DGS10（10Y 国债） **4.98%**

DAAA（Aaa 企业债） **5.98%**

DBAA（Baa 企业债） **6.47%**

**标尺用途：** 衡量真实机会成本，赔率不足时宁留短债，零久期损耗等买点。

**账户层留足生息短债，持仓企业层筛掉短债滚续脆弱标的，双管齐下才能在信用紧缩来临时从容逆向加仓。**

账户手握短债储备解决了“下跌时有没有钱补仓”，被投企业自身的资产负债表则决定了“下跌时底牌会不会永久毁损”。接回[《索取权桥接、Minsky 融资姿态与普通股所得》](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/)的偿债测试：若一家企业扣除刚性资本开支后连一年内到期本息都无法覆盖、全靠高收益债或高位增发续命，一旦外部信用窗口收紧，股价大跌会直接演变为低价稀释与本金永久折损。把这类脆弱标的排除在核心重仓之外，日常零保费防线才真正闭环。

[^svb-fed]: Board of Governors of the Federal Reserve System，[Review of the Federal Reserve's Supervision and Regulation of Silicon Valley Bank](https://www.federalreserve.gov/publications/files/svb-review-20230428.pdf)，2023-04-28，关于 913 亿美元长久期 HTM 债券、逾 150 亿美元未实现亏损与单日 420 亿美元挤兑的官方复盘。

[^bil]: State Street Global Advisors，[SPDR Bloomberg 1–3 Month T-Bill ETF（BIL）摘要招募说明书](https://www.sec.gov/Archives/edgar/data/1064642/000119312525256752/d50862d497k.htm)，2025-10-31。

[^fred-dtb3]: Federal Reserve Bank of St. Louis FRED，[3-Month Treasury Bill Secondary Market Rate（DTB3）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31)，2026-10-29 观测值 4.00%（票息等价折算 4.097%），及同期 2 年期国债收益率 DGS2（4.61%）。

[^fred-dgs10]: Federal Reserve Bank of St. Louis FRED，[10-Year Treasury Yield（DGS10）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS10&cosd=2007-01-01&coed=2026-10-31)，2026-10-29 观测值 4.98%，及同期 Moody's Aaa（5.98%）与 Baa（6.47%）企业债收益率。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-two-layer-protection/#nb-m03-dry-powder) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/portfolio-two-layer-protection.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/portfolio-two-layer-protection.md)

<!-- Generated from published notebook Markdown. -->

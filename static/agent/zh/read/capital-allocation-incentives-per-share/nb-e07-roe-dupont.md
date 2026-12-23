# ROE 与 DuPont 三因子拆解：盈利能力还是财务杠杆

NB-E07 · 资本配置、激励与每股结果 · 修订于 2026-12-08

最新 SEC 年报里，四家蓝筹企业的净资产收益率排出了反直觉座次：Coca-Cola（KO）以 46.0% 高出 Microsoft（MSFT）的 34.0%，Home Depot（HD）高达 145.5%，McDonald's（MCD）反而落为负值。

在[《盈利质量与可比口径》](https://ou-liu-red-sugar.github.io/zh/notebook/earnings-quality-comparability/)核实当期利润真伪之后，还要继续追问这笔利润占用了多少资本、新投入的资金能赚回多少，以及管理层分配自由现金流的方式怎样改写每股结果——这需要依次用 ROE、ROIC 与 ROIIC 三把标尺拆开衡量。

**净资产收益率**（Return on Equity，ROE）衡量归母净利润相对平均股东权益的回报效率。DuPont 财务高管 Donaldson Brown 将它拆解为三项乘积：[^mauboussin-roic]

\[
\text{ROE} = \frac{\text{归母净利润}}{\text{平均股东权益}} = \underbrace{\frac{\text{净利润}}{\text{收入}}}_{\text{净利率}} \times \underbrace{\frac{\text{收入}}{\text{平均总资产}}}_{\text{资产周转率}} \times \underbrace{\frac{\text{平均总资产}}{\text{平均股东权益}}}_{\text{权益乘数（杠杆）}}.
\]

等式把经营盈利与财务杠杆切开：**净利率**与**资产周转率**刻画生意本身的盈利厚度和周转速度，**权益乘数**则刻画负债与股本结构。权益越薄、乘数越大，同样的利润会被放大成更高的 ROE，四家公司的落差正源于此：

DuPont 三因子拆解：四家公司账面 ROE 为何拉出巨大落差

净利率 × 资产周转率 × 权益乘数 ＝ ROE · 均据 SEC 最新 Form 10-K 核对

四家上市公司 DuPont 三因子拆解对照：一、Microsoft（MSFT）FY2026：净利率 40.3% 乘以资产周转率 0.48 倍再乘以权益乘数 1.75 倍，得 ROE 34.0%，高利润率驱动、杠杆偏低。二、Coca-Cola（KO）FY2025：净利率 27.3% 乘以资产周转率 0.47 倍再乘以权益乘数 3.60 倍，得 ROE 46.0%，依靠两倍于 MSFT 的财务杠杆反超账面 ROE。三、Home Depot（HD）FY2025：净利率 8.6% 乘以资产周转率 1.64 倍再乘以权益乘数 10.34 倍，得 ROE 145.5%，累计 960 亿美元库存股压薄权益造成杠杆放大。四、McDonald's（MCD）FY2025：净利率 31.9%、资产周转率 0.47 倍，但因累计 793 亿美元库存股令平均股东权益落为 −2,794 M 美元，权益乘数与 ROE 变为负值（−306.5%），指标失去解释力。

**各家平均总资产与平均股东权益均取期初与期末均值；KO 归母净利润 13,107 M 美元对应归母平均权益 28,513 M 美元。橙底标出权益乘数偏高或权益为负的情形。**

放大效应来自负债与回购对分母的压缩：长期举债叠加持续回购令资产负债表上的**库存股**（权益类的 Debit 余额[备抵科目](https://ou-liu-red-sugar.github.io/zh/accounting/double-entry-debits-credits-coa/#ac-02-chart-of-accounts)，并非金融资产，直接冲减股东权益）累积为大额负项，股东权益被不断压薄乃至归负，稳健利润除以极小分母便推高甚至扭曲了 ROE，Apple（AAPL）同样呈现这一特征（据各家最新 Form 10-K，金额折合亿美元：KO 总债务 454.92 亿叠加库存股 −564.23 亿，将平均归母权益压至 285.13 亿；HD 累计库存股 −959.71 亿与总债务 557.72 亿使平均权益仅剩 97.27 亿；AAPL FY2026 单年回购 863.90 亿，4.11 倍权益乘数将 ROE 推至 142.3%；MCD 营业利润率高达 46.1%、净利润 85.63 亿，但 −793.16 亿库存股与 399.73 亿长债令期末股东权益从 −37.97 亿延续为 −17.91 亿，分母为负导致 ROE 失效）。[^msft-fy26]，[^ko-fy25]，[^hd-fy25]，[^aapl-fy26]，[^mcd-fy25]

正因如此，ROE 更适合存款与保单负债本身就是经营原料的银行和保险业——如 Michael J. Mauboussin 所言，ROE 之于金融业相当于 ROIC 之于实体企业；在非金融行业里，单看高 ROE 很容易把财务杠杆错当成经营护城河。[^mauboussin-roic]

[^mauboussin-roic]: Michael J. Mauboussin & Dan Callahan，[Return on Invested Capital: How to Calculate ROIC and Handle Common Issues](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_returnoninvestedcapital.pdf)，Morgan Stanley Counterpoint Global Insights，2022-10-06。

[^msft-fy26]: Microsoft Corporation，[FY2026 Form 10-K（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm)与 [FY2026 EX-99.1](https://www.sec.gov/Archives/edgar/data/789019/000119312526323632/msft-ex99_1.htm)，2026-07-29 提交。

[^ko-fy25]: The Coca-Cola Company，[FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm)与 [FY2025 EX-99.1](https://www.sec.gov/Archives/edgar/data/21344/000162828026006642/a2025q4earningsreleaseex-9.htm)，2026-02-20 提交。

[^hd-fy25]: The Home Depot, Inc.，[FY2025 Form 10-K（截至 2026-02-01）](https://www.sec.gov/Archives/edgar/data/354950/000162828026019436/hd-20260201.htm)，2026-03-18 提交，Item 7 ROIC 调节表、资本配置政策与 Item 8 经审计财报。

[^aapl-fy26]: Apple Inc.，[FY2026 Form 10-K（截至 2026-09-26）](https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm)，2026-11-03 提交，净利润、股东权益、股票回购、SBC 费用与期末流通股变动。

[^mcd-fy25]: McDonald’s Corporation，[FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/63908/000006390826000035/mcd-20251231.htm)，2026-02-24 提交，利润表、负股东权益资产负债表与库存股披露。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/capital-allocation-incentives-per-share/#nb-e07-roe-dupont) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/capital-allocation-incentives-per-share.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/capital-allocation-incentives-per-share.md)

<!-- Generated from published notebook Markdown. -->

# 资本配置、激励与每股结果

厘清 ROE、DuPont 三因子、ROIC（含与不含商誉）与 ROIIC 的公式边界、适用场景与失真陷阱；以 MSFT、KO、HD、MCD 与 AAPL 的 SEC 年报实证剥离杠杆幻觉，再拆解五条资金出路、回购价格纪律、管理层激励与 SBC 净股数影响，并附单屏五年资本配置推演器。

网页 / HTML: [资本配置、激励与每股结果](https://ou-liu-red-sugar.github.io/zh/notebook/capital-allocation-incentives-per-share/)

语言 / Language: zh · 更新 / Revised: 2026-11-27

最新 SEC 年报里，四家蓝筹的 ROE 排出了反直觉座次：**The Coca-Cola Company**（KO）46.0% 高出 **Microsoft**（MSFT）34.0%，**The Home Depot**（HD）达 145.5%，**McDonald’s**（MCD）反为负值。

在[《盈利质量与可比口径》](https://ou-liu-red-sugar.github.io/zh/notebook/earnings-quality-comparability/)核实当期利润后，还得追问利润占用多少资本、新钱赚回多少及现金分配怎样改写每股结果——这要靠 **ROE**、**ROIC** 与 **ROIIC** 拆解。

## ROE 与 DuPont 三因子拆解：盈利能力还是财务杠杆 {#nb-e07-roe-dupont}

**净资产收益率**（Return on Equity，简称 ROE）衡量归母净利润相对平均股东权益的产出效率。**DuPont** 财务高管 **Donaldson Brown** 把它拆成了三项乘积：[^mauboussin-roic]

\[
\text{ROE} = \frac{\text{归母净利润}}{\text{平均股东权益}} = \underbrace{\frac{\text{净利润}}{\text{收入}}}_{\text{净利率}} \times \underbrace{\frac{\text{收入}}{\text{平均总资产}}}_{\text{资产周转率}} \times \underbrace{\frac{\text{平均总资产}}{\text{平均股东权益}}}_{\text{权益乘数（杠杆）}}.
\]

等式把经营盈利与财务杠杆切开：**净利率**与**资产周转率**刻画生意本身的盈利厚度和周转速度，**权益乘数**则刻画负债与股本结构。权益越薄、乘数越大，同样的利润会被放大成更高的 ROE，四家公司的落差正源于此：

DuPont 三因子拆解：四家公司账面 ROE 为何拉出巨大落差

净利率 × 资产周转率 × 权益乘数 ＝ ROE · 均据 SEC 最新 Form 10-K 核对

四家上市公司 DuPont 三因子拆解对照：一、Microsoft（MSFT）FY2026：净利率 40.3% 乘以资产周转率 0.48 倍再乘以权益乘数 1.75 倍，得 ROE 34.0%，高利润率驱动、杠杆偏低。二、Coca-Cola（KO）FY2025：净利率 27.3% 乘以资产周转率 0.47 倍再乘以权益乘数 3.60 倍，得 ROE 46.0%，依靠两倍于 MSFT 的财务杠杆反超账面 ROE。三、Home Depot（HD）FY2025：净利率 8.6% 乘以资产周转率 1.64 倍再乘以权益乘数 10.34 倍，得 ROE 145.5%，累计 960 亿美元库存股压薄权益造成杠杆放大。四、McDonald's（MCD）FY2025：净利率 31.9%、资产周转率 0.47 倍，但因累计 793 亿美元库存股令平均股东权益落为 −2,794 M 美元，权益乘数与 ROE 变为负值（−306.5%），指标失去解释力。

**各家平均总资产与平均股东权益均取期初与期末均值；KO 归母净利润 13,107 M 美元对应归母平均权益 28,513 M 美元。橙底标出权益乘数偏高或权益为负的情形。**

放大机制正在杠杆与回购分母里。借债叠加多年回购把库存股滚成负项，股东权益被不断压薄甚至压负，正常利润除以极小分母就会顶高或失真 ROE——**Apple**（AAPL）同样如此（SEC 年报明细，单位亿美元：KO 454.92 债务与 −564.23 库存股压薄权益至 285；HD 收入 1,646.83、净利 141.56，−959.71 库存股与 557.72 债务令平均权益仅余 97.27；AAPL FY26 回购 863.90，4.11× 杠杆对应 142.3% ROE；MCD 净利 85.63［营业利润率 46.1%］，−793.16 库存股与 399.73 长债致权益落为 −37.97→−17.91）。[^msft-fy26]，[^ko-fy25]，[^hd-fy25]，[^aapl-fy26]，[^mcd-fy25]

因此 ROE 适用于存款和保单本身就是经营原料的金融业——如 **Michael J. Mauboussin** 所言，ROE 之于金融业相当于 ROIC 之于实体企业；在实体行业里，单看高 ROE 容易把杠杆错当护城河。[^mauboussin-roic]

## ROIC：剥离财务杠杆后的生意底色 {#nb-e07-roic}

比较非金融企业的生意质地，要把资本结构从分子分母同时剥离，计算**投入资本回报率**（ROIC）：[^mauboussin-roic]，[^mckinsey-roic]

\[
\text{ROIC} = \frac{\text{NOPAT}}{\text{平均投入资本}}, \qquad \text{NOPAT} = \text{EBIT} \times (1 - \text{有效税率}).
\]

分子 **NOPAT** 只算主营息税后营业利润，不计债息与闲置现金利息；分母**投入资本**仅计入经营所需资金，必须扣掉超出日常运转所需的**超额现金**（经营侧 ＝ 净营运资本 ＋ 固定资产净值 ＋ 商誉及无形资产 ＋ 其他经营资产；融资侧 ＝ 有息债务 ＋ 含少数股东总权益 − 超额现金及有价证券，两头等价。成熟公司日常经营通常仅需约占年收入 2% 的现金，多出部分不参与运营，不扣除会压低现金充沛公司的 ROIC）——扣掉超额现金后，**股票回购不改变 ROIC**，因为权益减少会被超额现金同步减少或新增债务等额补齐，分母与 NOPAT 皆不动，借债回购在此失去放大效果。[^mauboussin-roic]

跨表勾稽：从投入资本与 NOPAT 算到 ROIC，再叠出账面 ROE

ROIC 剥离资本结构看生意底色 · ROE 叠加借债与回购杠杆

三步勾稽路径：分子税后营业利润 NOPAT 除以分母平均投入资本（经营侧与融资侧等价）得到 ROIC（ROIC 高于 WACC 创造价值）；再叠加借债杠杆与回购压薄权益，得到账面 ROE。

**经营侧（净营运资本 ＋ 固定资产 ＋ 商誉无形）与融资侧（有息债务 ＋ 权益 − 超额现金）等价；举债回购只改写右侧 ROE，不改变 ROIC。**

分母还要切出**含商誉**与**不含商誉**两种口径：[^mckinsey-roic] 保留商誉给管理层历次并购算总账，扣掉商誉则检验原厂内生业务的资本效率。放进这套标尺，四家公司的排序立刻反转：

含商誉 ROIC → 账面 ROE 排名反转（四家公司 10-K 实证）

绿条为含商誉 ROIC（剥离杠杆）· 琥珀条为账面 ROE（含杠杆与回购）

四家公司含商誉 ROIC 到账面 ROE 排名反转：MSFT ROIC 35.2% 居首而 ROE 34.0%；KO ROIC 18.5% 靠 3.6 倍杠杆放大至 ROE 46.0%；HD ROIC 24.7% 靠回购压薄权益飙至 ROE 145.5%；MCD ROIC 27.1% 因负权益令 ROE 失效。

**不含商誉 ROIC：MSFT 53.1%、HD 36.6%、MCD 29.7%、KO 25.5%。比较实体公司质地须先剥离杠杆看 ROIC。**

剥掉杠杆后，MSFT 的 ROIC 接近 KO 两倍，MCD 也显出特许加盟底色；HD 披露的 ROIC 从 FY2023 的 36.7% 降至 FY2025 的 **25.7%**，正因并购 SRS 与 GMS 垫高商誉，扣掉商誉后原厂仍有 **36.6%**，双口径把并购账和原厂账切开（统一融资侧明细，M 美元：MSFT FY26 含商誉 35.2%／不含 53.1%，有效税率 19.40%、NOPAT 125,127，期初期末有息债务 43,151→40,294、权益 343,479→442,387、现金及短期投资 94,565→76,843，平均投入资本 355,087、商誉 119,580；KO FY25 含商誉 18.5%／不含 25.5%，有效税率 17.88%、NOPAT 11,301，总债务 44,522→45,492、权益 26,372→34,275、现金及有价证券 14,571→15,806，投入资本 61,092、商誉 16,815［扣 129 亿商标达 36.0%］；HD FY25 含商誉 24.7%／不含 36.6%，有效税率 23.90%、NOPAT 15,897，总债务 53,383→55,772、权益 6,640→12,813、期末现金 1,389 低于收入 2% 故零超额现金，投入资本 64,304、商誉约 209 亿；MCD FY25 含商誉 27.1%／不含 29.7%，有效税率 21.42%、NOPAT 9,739，投入资本 36,003［并入 142 亿租约约 19%–20%］。另注意两项边界：Mauboussin 2022 报告指出研发与品牌费用若资本化会压低高研发企业表观 ROIC；AAPL FY26 应付账款与其他流动负债 1,484 亿、现金及有价证券 1,369 亿高于总债务 801 亿，负营运资本压薄投入资本至 566 亿，令表观 ROIC 超 230%，宜结合 FCF 研判）。[^hd-fy25]，[^mcd-fy25]，[^mauboussin-roic]

算清 ROIC 再减去**加权平均资本成本**（WACC），便得到**经济利润** \((\text{ROIC} - \text{WACC}) \times \text{投入资本}\)：**Michael J. Mauboussin** 的“一美元测试”划出底线——若资本成本 8%，投入 10,000 美元年赚 500 美元（ROIC 5%）仅值 6,250 美元，越扩越亏；赚 800 美元不增厚；唯有赚 1,100 美元（11%），增长才真正创造价值。[^mauboussin-roic]

## ROIIC：存量护城河与未来复利跑道 {#nb-e07-roiic}

存量 ROIC 反映历史平均回报，股价定价的却是未来增量现金流，衡量新钱投出去的效率要看**增量投入资本回报率**（ROIIC）：[^mauboussin-roic]

\[
\text{ROIIC} = \frac{\Delta \text{NOPAT}}{\Delta \text{投入资本}}.
\]

建厂、扩算力或并购会在当年先垫高分母，盈利常滞后一至三年释放。**Michael J. Mauboussin** 建议采用 **3 至 5 年滚动窗口**，并将投入资本变动向前滞后一年对齐时滞（用第 3 年减第 0 年的 NOPAT 变动，除以第 2 年减第 −1 年的投入资本变动，让先期 CapEx 与爬坡盈利对齐），再乘上利润留存比例即得长期复利增速。[^mauboussin-roic]，[^mauboussin-capalloc]

ROE、ROIC 与 ROIIC 判别图谱：定义、适用场景与陷阱

ROE、ROIC 与 ROIIC 判别对照：ROE 适用金融业与低杠杆公司，警惕回购压负权益；ROIC 适用横向比实体护城河，须扣超额现金与辨商誉；ROIIC 用 3–5 年滚动窗口衡量新钱复利跑道，结合再投资率决定长期复利增速。

**点击切换三把回报尺子。实务宜三指标联读：DuPont 查杠杆，ROIC 看存量质地，3–5 年滚动 ROIIC 看未来跑道。**

1994 年 **Charlie Munger** 点明：长期持有一只股票的回报终会向企业资本回报率收敛——只赚 6% 的生意拿满四十年仍落回 6%，而 18% 复利拿二三十年哪怕买贵也有可观回报——前提是兼有高 ROIC 与足够宽的跑道。[^munger-1994] 按存量 ROIC 与增量 ROIIC 的组合，高盈利企业会走上三条分化路径（三年滚动核算：KO FY22→FY25 NOPAT 89.35→113.01 亿，投入资本 542.04→649.20 亿［+107.16 亿］，ROIIC 约 22.1%，FY25 CapEx 21.12 亿；MSFT FY23→FY26 NOPAT 717.23→1,251.27 亿［+534.04 亿］，滞后投入资本 +1,821.68 亿对应 29.3%，同期 +2,660.39 亿对应 20.1%）：

- **窄跑道现金牛**：KO 三年 ROIIC 稳健，但行业用量空间有限，CapEx 仅占收入 4.4%，遂把 87.79 亿美元派息还给股东。[^ko-fy25]，[^ko-fy23]
- **宽跑道扩产型**：MSFT 云业务滞后三年 ROIIC 高企，但 FY26 单年 AI CapEx 飙至 1,159.48 亿美元把同期窗口拉回 20.1%，分歧全押在新算力能否跨过 WACC。[^msft-fy26]，[^msft-fy23]
- **增量失血陷阱**：存量 ROIC 达 30% 却硬把新现金投向 5% 回报的跨界扩张，存量报表短期仍好看，滚动 ROIIC 会提前告警。[^mckinsey-roic]

## 资本配置的五条出路、回购价格与管理层激励 {#nb-e07-allocation-incentives}

留存自由现金流落进管理层手里共有五条出路。**Warren Buffett** 在 2012 年股东信定下准则：先满足主业高于资本成本的扩张，剩余资金跨路径比价，投向风险调整后最增厚每股内在价值的去处：[^berkshire-2012]，[^mauboussin-capalloc]

1 美元留存自由现金流的五条出路：增厚还是毁灭每股价值

统一标尺：风险调整后的每股长期内在价值变化

留存自由现金流的五条出路增厚与毁灭条件对照：一、内生再投资：ROIIC 高于 WACC 加速复利，低于则越扩越亏；二、外部并购：全价含商誉回报超 WACC 增厚，高溢价并购拉低 ROIC；三、偿还债务：高息或近债墙优先止血，过度去杠杆浪费效率；四、股票回购：折价低于内在价值增厚，高估追买或仅抵 SBC 则转移价值；五、现金分红：跑道耗尽还钱避囤积，错失高 ROIIC 扩张则伤复利。

**资本配置没有固定套路：高回报跑道充足时优先内生再投资，跑道收窄或负债偏高时转向降债、分红或折价回购。**

并购与偿债藏着两处常见误判：**McKinsey** 指出，只要标的盈利盖过税后债息，即使全价回报低于 WACC、毁灭价值，首年 EPS 照样“增厚”。[^mckinsey-roic] 溢价并购垫高杠杆后暂停回购降债更守纪律——HD 收购 SRS 后即暂停回购，保留 36.79 亿 CapEx 与 91.52 亿美元分红。[^hd-fy25]

分红与回购效果并不对称：[《股东回报：分红、回购与增发》](https://ou-liu-red-sugar.github.io/zh/notebook/shareholder-returns-buybacks-issuance/)指出逾六成 CFO 宁舍好项目也不减股息[^mauboussin-capalloc]，回购灵活却只改写股权切分，成败全看买价是否低于每股内在价值。[^berkshire-2012] 以 10 股资产 900 加现金 100 美元（每股 100 美元）的公司为例，用 100 美元按 **75 美元**注销 1.333 股令余股升至 **103.85 美元**（+3.8%），按 **140 美元**追买仅注销 0.714 股反降至 **96.92 美元**（−3.1%）。

### 管理层激励与 SBC 净股数核对

激励条款（Form DEF 14A）常解释配置偏移：奖金挂钩收入或 Adjusted EBITDA 诱发冲规模并购；唯有像 HD 将 **50%** 绩效股绑定三年 ROIC（未达标折减至 70.1%），或像 KO 挂钩三年累计 FCF，高管利益才靠向股东（FW Cook Top 250 统计：TSR 占 73%、利润占 53%、资本效率占 34%、收入占 25%、现金流占 16%。HD DEF 14A 披露 FY23–25 平均 ROIC 目标 39.2%／实际 37.4%，营业利润 228.4／211.5 亿，兑现 70.1%；KO 25–27 PSU 挂钩有机营收、EPS 与三年累计 FCF 358 亿美元及 TSR 调节）。[^hd-def14a]，[^ko-def14a]，[^mauboussin-capalloc]

结合[《股票的类型、发行与交易形式》](https://ou-liu-red-sugar.github.io/zh/notebook/stock-types-issuance-trading/)核对 **SBC** 摊薄：MSFT 回购 222.71 亿对冲 124.05 亿 SBC，稀释股数仅微降 **0.16%**；AAPL 回购 863.90 亿远超 137.89 亿 SBC，期末股本净缩 **1.63%**，切实增厚股份（2024 美股 SBC 合计 3,140 亿、总回购 1.1 万亿美元。FY26 年报：MSFT 稀释股数 7,465→7,453 M 股；AAPL 期末流通股 14,773→14,532 M 股）。[^mauboussin-capalloc]，[^msft-fy26]，[^aapl-fy26]

ROE / ROIC / ROIIC 与五年资本配置推演器

期初投入资本 100 美元/股 · 税后债务利率 4.5% · 资本成本 WACC 8.0%

财务杠杆（债务/权益）0.2×

利润再投资率70%

增量回报率 ROIIC28%

互动推演器默认展示高 ROIIC 扩产复利型设定（期初投入资本 100 美元/股、存量 ROIC 25.0%、债务权益比 0.2 倍、再投资率 70%、增量 ROIIC 28.0%）：左侧显示账面 ROE 29.1%、存量 ROIC 25.0%（杠杆放大仅 +4.1 个百分点）、增量 ROIIC 28.0%（高出 8.0% 资本成本 +20.0 个百分点），第 5 年末总 ROIC 升至 26.7%。右侧展示第 0 年至第 5 年每股 NOPAT 从 25.0 复利增至 61.2 美元（隐含年增速 19.6%），其中每期 30% 为当期可分配每股 FCF（第 0 年 7.5 升至第 5 年 18.4 美元，5 年累计 66.2 美元）、70% 留存再投资，策略较零增长净增厚内在价值 +83.0%。另外两套预设分别为轻资产高 ROIC 现金牛（ROIC 24%、杠杆 1.0 倍致 ROE 43.5%、再投资 20%、ROIIC 18%、5 年累计 FCF 106.9 美元）与借债拉高 ROE 但 ROIC 平庸型（ROIC 10%、杠杆 3.0 倍致 ROE 26.5%、再投资 60%、ROIIC 6% 低于 WACC，策略净毁灭价值 −4.6%）。

高复利扩产：将 70% 利润投入 28% 的增量跑道（超资本成本 +20.0 pp），每股盈利能力以 19.6%/年复利增至第 5 年 61.2 美元/股，当期 FCF 由 7.5 升至 18.4 美元/股，策略净增厚价值 +83.0%。

**杠杆恒等式：ROE ＝ ROIC ＋（债务 ÷ 权益）×（ROIC − 税后债务利率）。把预设切到“③ 借债拉高 ROE 但 ROIC 平庸型”后，试着拖动“财务杠杆”与“利润再投资率”，可以直观看到加杠杆只抬高 ROE、不增加一分经营现金流，而把低回报再投资率降到 0% 反而止住价值毁灭。**

到这里，从三表勾稽、营运资本、盈利质量到回报指标与资本配置已全盘合拢。如何把这份历史体检转成未来路径判断与赔率取舍，接下来在[《事实、判断与“价格不进权重”》](https://ou-liu-red-sugar.github.io/zh/notebook/facts-judgments-price-firewall/)和[《业务路径、估值与投资判断》](https://ou-liu-red-sugar.github.io/zh/notebook/#topic-F)继续展开。

[^mauboussin-roic]: Michael J. Mauboussin & Dan Callahan，[Return on Invested Capital: How to Calculate ROIC and Handle Common Issues](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_returnoninvestedcapital.pdf)，Morgan Stanley Counterpoint Global Insights，2022-10-06。
[^mauboussin-capalloc]: Michael J. Mauboussin & Dan Callahan，[Capital Allocation: Results, Analysis, and Assessment](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_capitalallocation.pdf)，Morgan Stanley Counterpoint Global Insights，2025-11-05。
[^mckinsey-roic]: McKinsey & Company，[Merger valuation: Time to jettison EPS](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/merger-valuation-time-to-jettison-eps) 与 [Why bad multiples happen to good companies](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/why-bad-multiples-happen-to-good-companies)，含商誉与不含商誉 ROIC 及并购 EPS 增厚幻觉分析。
[^munger-1994]: Charlie Munger，*A Lesson on Elementary, Worldly Wisdom As It Relates To Investment Management & Business*（1994，USC Business School），引文核对见 [RBC BlueBay 研究引录](https://www.rbcbluebay.com/globalassets/documents/whats-a-share-price-worth.pdf)。
[^berkshire-2012]: Warren Buffett，[Berkshire Hathaway 2012 Shareholder Letter（Dividends 节）](https://www.berkshirehathaway.com/letters/2012ltr.pdf)，资本配置排序与低于内在价值回购原则。
[^msft-fy26]: Microsoft Corporation，[FY2026 Form 10-K（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm)与 [FY2026 EX-99.1](https://www.sec.gov/Archives/edgar/data/789019/000119312526323632/msft-ex99_1.htm)，2026-07-29 提交。
[^msft-fy23]: Microsoft Corporation，[FY2023 Form 10-K（截至 2023-06-30）](https://www.sec.gov/Archives/edgar/data/789019/000095017023035122/msft-20230630.htm)，用于 FY2022—FY2026 投入资本与三年滚动 ROIIC 核对。
[^ko-fy25]: The Coca-Cola Company，[FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm)与 [FY2025 EX-99.1](https://www.sec.gov/Archives/edgar/data/21344/000162828026006642/a2025q4earningsreleaseex-9.htm)，2026-02-20 提交。
[^ko-fy23]: The Coca-Cola Company，[FY2023 Form 10-K（截至 2023-12-31）](https://www.sec.gov/Archives/edgar/data/21344/000002134424000009/ko-20231231.htm)，用于 FY2022—FY2025 三年滚动 ROIIC 核对。
[^hd-fy25]: The Home Depot, Inc.，[FY2025 Form 10-K（截至 2026-02-01）](https://www.sec.gov/Archives/edgar/data/354950/000162828026019436/hd-20260201.htm)，2026-03-18 提交，Item 7 ROIC 调节表、资本配置政策与 Item 8 经审计财报。
[^hd-def14a]: The Home Depot, Inc.，[2026 Form DEF 14A](https://www.sec.gov/Archives/edgar/data/354950/000035495026000090/hd-20260406.htm)，2026-04-07 提交，Performance Shares 三年平均 ROIC 权重（50%）与 FY2023—FY2025 实际兑现（70.1%）。
[^mcd-fy25]: McDonald’s Corporation，[FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/63908/000006390826000035/mcd-20251231.htm)，2026-02-24 提交，利润表、负股东权益资产负债表与库存股披露。
[^aapl-fy26]: Apple Inc.，[FY2026 Form 10-K（截至 2026-09-26）](https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm)，2026-11-03 提交，净利润、股东权益、股票回购、SBC 费用与期末流通股变动。
[^ko-def14a]: The Coca-Cola Company，[2026 Form DEF 14A](https://www.sec.gov/Archives/edgar/data/21344/000110465926028215/ko-20260429xdef14a.htm)，2026-03-16 提交，2025—2027 周期 PSU 业绩指标与三年累计自由现金流目标（358 亿美元）。

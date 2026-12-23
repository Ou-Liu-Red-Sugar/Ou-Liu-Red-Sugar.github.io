# EBIT、EBITDA、Owner Earnings 与 FCF：定义、桥接与适用边界

NB-E03 · 利润、资本开支与现金 · 修订于 2026-12-08

弄清折旧与资本开支的时间差后，就能把投资里最常混用的四把盈利尺子依次排开，看清各自切在资金流转的哪一刀。

### 1. EBIT（息税前利润）

\[
\text{EBIT} \approx \text{营业利润} = \text{营业收入} - \text{营业成本} - \text{研发、销售与管理等经营费用（含 D\&A）}.
\]

**EBIT**（Earnings Before Interest and Taxes）剥离了债息与所得税，保留折旧与摊销，量的是扣除资产损耗后的主业赚钱能力。它不受杠杆与税率干扰，适合横向比较同业经营效率，也是估算税后净营业利润（NOPAT）与投入资本回报率（ROIC）的起点；只是若把设备折旧年限从 4 年拉长到 6 年，账面 EBIT 会凭空变厚，硬件淘汰速度其实并未放慢。

### 2. EBITDA（息税折旧摊销前利润）

\[
\text{EBITDA} = \text{EBIT} + \text{折旧与摊销（D\&A）}.
\]

**EBITDA**（Earnings Before Interest, Taxes, Depreciation and Amortization）在 EBIT 基础上加回全部折旧与摊销，量的是付息、交税与资本开支前的毛现金规模。当需要撇开跨国折旧政策差异、加回轻资产并购遗留的历史摊销，或作短期偿债杠杆参照（见[《债务、融资与现金低谷》](https://ou-liu-red-sugar.github.io/zh/notebook/debt-financing-cash-troughs/)）时，它有实用价值。

EBITDA 的陷阱是把年年重置的设备磨损当成不算成本。Warren Buffett 在 2000 年股东信里举了 FlightSafety 的例子——当年投入 2.72 亿美元添置飞行模拟器，几乎每年都要花掉等同折旧的现金才能原地不退步——随后反问：“难道管理层以为资本开支是牙仙付钱吗？”（“does management think the tooth fairy pays for capital expenditures?”）[^buffett-2000]

三年后的股东大会上，Warren Buffett 再次点名电信业曾借 EBITDA 掩盖巨额资本吞噬，Charlie Munger 随即补刀：在演示材料里看到 EBITDA，直接替换成“bullshit earnings”就能看懂真相。[^munger-2003] 至于管理层再加回股权激励与重组费造出的 **Adjusted EBITDA**，留到[《盈利质量与可比口径》](https://ou-liu-red-sugar.github.io/zh/notebook/earnings-quality-comparability/)拆解。

### 3. FCF（自由现金流）

\[
\text{FCF} = \text{经营现金流（CFO）} - \text{资本开支（CapEx）}.
\]

**FCF** 从现金流量表出发，扣完营运资本、实付税息与全部资本开支，量的是企业真正可自由用于分红、回购、还债或留存的现金；拿三到五年累计 FCF 对照累计净利润，是检验盈利成色的硬尺子。不过单年 FCF 有双向盲区：高回报扩产会把当年数字压低甚至压负，衰退公司刻意推迟设备检修也能把单年现金挤得好看。

### 4. Owner Earnings（所有者盈余）

\[
\text{Owner Earnings} = \text{净利润} + \text{D\&A 及其他非现金费用} - \text{维持性 CapEx} - \Delta\text{维持性营运资本}.
\]

为同时避开 EBITDA 忽略设备重置、单年 FCF 又误伤主动扩张这两处盲区，Warren Buffett 在 1986 年 Berkshire Hathaway 股东信附录中提出**所有者盈余**。[^buffett-1986] 它只扣保住现有地位所需的维持投入，但财报并不分列维持与扩张两行，只能结合行业寿命与产能估算——正如他借 John Maynard Keynes 所言，宁要“模糊的正确，不要精确的错误”。

四把盈利尺子：MSFT FY2026 勾稽落差与适用边界

MSFT FY2026：EBITDA 到 FCF 缩水三分之二（亿美元）

EBITDA **1,938 亿** 58.4%

EBIT **1,552 亿** 扣 D&A 385

CFO **1,829 亿** 含预收与股权激励（SBC）

账面 FCF **670 亿** 扣 CapEx 1,159 · 仅占 34.6%

**① EBIT** 核心用途：比同业经营效率与 ROIC

**失真陷阱** 受折旧年限政策影响

**② EBITDA** 核心用途：跨折旧政策看短期付息

**失真陷阱** 忽略重资产刚性 CapEx

**③ Owner Earnings** 核心用途：扣维持 CapEx 做股权估值

**失真陷阱** 财报不直接拆分维持额

**④ 账面 FCF** 核心用途：3–5 年检验真金白银造血

**失真陷阱** 扩产单年易被人为压低

**点击切换 MSFT FY2026 尺子落差与四把尺子边界。对比轻资产 KO，剔除一次性尾款后 FCF 占 EBITDA 高达 76.7%。**

跨国比较 FCF 时，还要留意会计准则对利息归类的差别：US GAAP 把实付利息计入经营现金流，美股常见的 CFO − CapEx 属于扣完债息的股权口径；采用 IFRS 的公司（如 TSMC）常将已付利息列在融资活动、已收利息列在投资活动，且 **2027-01-01 强制生效的 IFRS 18／HKFRS 18**（配套修订 IAS 7／HKAS 7）将取消一般企业的利息分类选择权，统一锁定已付利息与股息入筹资（CFF）、已收利息与股息入投资（CFI）并规定间接法 CFO 改从标准化“营业利润”起步（实务中另须区分两组口径并关注 2027 新规：第一，严格定义下的 EBIT 为税前利润加回利息费用，当公司存在大额联营收益或公允价值重估损益时——如 KO FY2025 录得 20.31 亿美元联营收益，MSFT FY2026 录得 106.97 亿美元其他净收益——该口径会明显偏离 Operating Income，比较主业通常以 Operating Income 近似 EBIT。第二，无杠杆企业自由现金流 FCFF ＝ EBIT × (1 − 税率) ＋ D&A − CapEx − ΔNWC，供债权人与股东共享；而 CFO − CapEx 属于扣息后的股权口径。TSMC FY2025 现金流量表将已付利息 19,129 M 新台币列在融资活动、已收利息 98,955 M 新台币列在投资活动，与美股比对 FCF 须先对齐利息口径。第三，美股 **US GAAP ASU 2024-03**（利润表费用分拆 DISE，2027 财年起对公众企业生效）将强制在附注拆出营业成本与费用中的折旧、无形资产摊销、员工薪酬与存货采购，IFRS 18 则强制审计调节管理层自定义指标如 Adjusted EBITDA，三地制度分界见[《会计的边界、账簿流转与三地体制总图》](https://ou-liu-red-sugar.github.io/zh/accounting/accounting-boundaries-three-jurisdictions/#ac-01-three-jurisdictions)）。[^tsmc-20f]，[^ko-fy25]

[^buffett-2000]: Warren Buffett，[2000 年 Berkshire Hathaway 股东信](https://www.berkshirehathaway.com/2000ar/2000letter.html)，2001-02-28，FlightSafety 2.72 亿美元模拟器资本开支与 Full and Fair Reporting 一节“tooth fairy”原话。

[^munger-2003]: Warren Buffett & Charlie Munger，[2003 年 Berkshire Hathaway 股东大会下午场实录](https://buffett.cnbc.com/video/2003/05/03/afternoon-session---2003-berkshire-hathaway-annual-meeting.html)，2003-05-03，CNBC Berkshire Hathaway Archive 第 17 问。

[^buffett-1986]: Warren Buffett，[1986 年 Berkshire Hathaway 股东信附录《Purchase-Price Accounting Adjustments and the “Cash Flow” Fallacy》](https://www.berkshirehathaway.com/letters/1986.html)，1987-02-27，Owner Earnings 原始公式与“现金流”谬误批驳。

[^tsmc-20f]: Taiwan Semiconductor Manufacturing Company Limited，[FY2025 Form 20-F](https://www.sec.gov/Archives/edgar/data/1046179/000162828026025362/tsm-20251231.htm)，2026-04-16 提交 SEC，Item 4 资本开支披露、合并利润表与现金流量表、Note 5 会计政策及 Note 15 Property, Plant and Equipment。

[^ko-fy25]: The Coca-Cola Company，[FY2025 全年业绩公告（EX-99.1）](https://www.sec.gov/Archives/edgar/data/21344/000162828026006642/a2025q4earningsreleaseex-9.htm)与 [FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm)（2026-02-20 提交），截至 2025-12-31 的三张主表与 Free Cash Flow 调节表。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/profit-capex-cash/#nb-e03-four-rulers) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/profit-capex-cash.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/profit-capex-cash.md)

<!-- Generated from published notebook Markdown. -->

+++
order = 29
catalog_order = 588
related = ["cash-flow-statement", "capex-maintenance-vs-growth", "free-cash-flow", "goodwill-and-impairment", "capital-allocation", "depreciation-amortization", "consolidated-statements", "operating-cash-flow"]
aliases = ["投资现金流", "投资活动产生的现金流量净额", "ICF", "CFI", "cash flow from investing activities"]
passages = [
  { url = "/zh/notebook/three-financial-statements/#nb-e01-cash-flows", order = 311 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/three-financial-statements/"
zh = "NB-E01 · 三张财报与经营活动"
en = "NB-E01 · Three Statements and Operations"

[[references]]
author = "财政部"
title = "企业会计准则第 31 号——现金流量表"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46250.htm"
lang = "zh"
locators = [{ locator = "第十二、十三、十七、十八条" }]

[[references]]
author = "HKICPA"
title = "HKAS 7 Statement of Cash Flows"
url = "https://www.hkicpa.org.hk/hksaebk/HKSA_Members_Handbook_Master/volumeII/hkas07.pdf"
lang = "en"
locators = [{ locator = "Paragraphs 16 and 39–44", page = 10 }]

[[references]]
author = "HKICPA"
title = "HKAS 16 Property, Plant and Equipment"
url = "https://www.hkicpa.org.hk/hksaebk/HKSA_Members_Handbook_Master/volumeII/hkas16.pdf"
lang = "en"
locators = [{ locator = "Paragraphs 7, 23, 30, 48–49 and 55", page = 14 }]

[[references]]
author = "HKICPA"
title = "HKAS 2 Inventories"
url = "https://www.hkicpa.org.hk/ebook/HKSA_Members_Handbook_Master/volumeII/hkas02.pdf"
lang = "en"
locators = [{ locator = "Paragraphs 12–13 and 34", page = 13 }]

[[references]]
author = "Apple Inc."
title = "Form 10-K, year ended September 27, 2025"
url = "https://www.sec.gov/Archives/edgar/data/320193/000032019325000079/aapl-20250927.htm"
lang = "en"
locators = [{ locator = "p. 33, Consolidated Statements of Cash Flows" }]

[[references]]
author = "Apple Inc."
title = "Form 10-K, year ended September 26, 2026"
url = "https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm"
lang = "en"
locators = [{ locator = "p. 36, Consolidated Statements of Cash Flows" }]

[[references]]
author = "HKICPA"
title = "HKFRS 3 Business Combinations"
url = "https://www.hkicpa.org.hk/-/media/HKICPA-Website/Members-Handbook/volumeII/hkfrs3revised.pdf"
lang = "en"
locators = [{ locator = "Paragraph 32, measurement of goodwill", page = 14 }]

[[references]]
author = "SEC"
title = "Non-GAAP Financial Measures"
url = "https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures"
lang = "en"
locators = [{ locator = "Question 102.07 on free cash flow" }]

[[references]]
author = "IFRS Community"
title = "Statement of Cash Flows (IAS 7)"
url = "https://ifrscommunity.com/knowledge-base/ias-7-statement-of-cash-flows/"
lang = "en"
locators = [{ locator = "Investing activities and acquisition by assumption of long-term payables" }]
+++

# 投资活动现金流

晶圆厂在第四季度验收了一台光刻机，与供应商约定次年第一季度付清货款。设备已经入账，这笔投资活动现金流出记在哪一季？

[[cash-flow-statement|现金流量表]]按实际收付的时间列报。晶圆厂没有预付货款，次年第一季度按约付款时，才发生这笔投资活动现金流出。

## 定义

**投资活动现金流**包括企业购建和处置长期资产、取得和收回投资等活动产生的现金收支。这里的投资不包括现金等价物。按香港会计准则 `HKAS 7`，如果企业持有证券是为了交易，买卖这类证券的现金收支就归入经营活动。

报告期内投资活动的现金流入减去现金流出，得到**投资活动产生的现金流量净额**。下文用 ICF（investing cash flow）表示这项净额，也常见 CFI（cash flow from investing activities）的写法。

## 例子

**设备入账与付款.** 假设晶圆厂按香港财务报告准则编报，光刻机价款为 200 M 美元，按正常商业账期结算。设备在第四季度验收时达到预定可使用状态，符合固定资产确认条件。忽略税费和安装等支出，晶圆厂在第四季度入账时，固定资产原价和应付设备款各增加 200 M 美元。次年第一季度付款时，这笔应付款才结清。

按 `HKAS 16`，光刻机达到预定可使用状态时就开始计提[[depreciation-amortization|折旧]]。采用成本模式时，期末[[balance-sheet|资产负债表]]上这台设备的账面价值等于原价减去累计折旧和累计减值损失。

折旧什么时候影响利润？正常生产时，分摊到晶圆的折旧先计入[[inventory|存货]]成本，等晶圆售出、[[revenue-recognition|确认收入]]时，再转入[[cost-of-goods-sold|销售成本]]。

**投资净额与设备支出.** 要查一家企业全年花了多少钱买设备，能直接用投资活动净额吗？Apple（`AAPL`）的投资活动还包括大额有价证券收支。下表取自 AAPL 2026 财年 `10-K` 第 36 页，金额以 M 美元计，负数表示流出。

$$
\begin{array}{lrr}
\text{财年}&2025&2026\\ \hline
\text{购入证券}&-24{,}407&-54{,}945\\
\text{证券到期}&40{,}907&34{,}815\\
\text{出售证券}&12{,}890&14{,}280\\
\text{购建固定资产}&-12{,}715&-9{,}041\\
\text{其他}&-1{,}480&-2{,}389\\ \hline
\mathrm{ICF}&15{,}195&-17{,}280
\end{array}
$$

2026 财年，AAPL 的投资活动从净流入转为净流出，购建固定资产的付款却少了 3,674 M 美元。净额变号的主要原因见前三行。2025 财年，AAPL 从证券到期和出售中收回的现金比买入证券的付款多 29,390 M 美元。到 2026 财年，买入证券的付款反过来比这两项收款多了 5,850 M 美元。

表中“购建固定资产”包括房产、厂房及设备的付款。要单独估计设备购置款，还得查固定资产购置明细。

## 性质

**收购子公司.** 晶圆厂要扩大产能，除了购买设备，还可以收购另一家生产晶圆的企业。假设晶圆厂支付现金 100 M 美元，一次取得对方的全部股权。这项交易构成非同一控制下的企业合并。按香港财务报告准则计量，被收购公司在购买日的可辨认净资产为 70 M 美元，其中包括现金及现金等价物 15 M 美元。

编制[[consolidated-statements|合并财务报表]]时，子公司持有的现金也归入集团。因此，计算集团的收购净支出时要从现金买价中扣除一并取得的现金及现金等价物。计算[[goodwill-and-impairment|商誉]]时，扣除的则是取得的全部可辨认净资产。以下金额以 M 美元计。

$$
\begin{aligned}
\text{收购净支出}&=100-15=85,\\
\text{商誉}&=100-70=30.
\end{aligned}
$$

这笔收购使集团的投资活动现金流量净额减少了 85。

**增购子公司股份.** 换一种情形，假设母公司早已控制并合并了这家子公司。母公司再向少数股东买下剩余股份，合并范围保持不变。按 `HKAS 7` 第 42A 至 42B 段，购买这部分[[noncontrolling-interest|非控股权益]]的付款在合并现金流量表中列入[[financing-cash-flow|筹资活动]]。

## 关联

**资本开支和收购支出.** 假设晶圆厂在支付光刻机货款的同一年首次取得了另一家公司的控制权，收购净支出为 85 M 美元。集团全年[[operating-cash-flow|经营活动现金流量净额]]（operating cash flow，OCF）为 250 M 美元，购建长期资产只付了这笔设备款。按常用的[[free-cash-flow|自由现金流]]（free cash flow，FCF）算法，只扣实际支付的[[capex-maintenance-vs-growth|资本开支]]（capital expenditures，CapEx）。金额以 M 美元计。

$$
\begin{aligned}
\mathrm{FCF}&=\mathrm{OCF}-\mathrm{CapEx}\\
&=250-200=50.
\end{aligned}
$$

如果这家企业靠连续收购扩张，还可以另算扣除收购净支出 $A$ 后的余额。

$$
\mathrm{FCF}-A=50-85=-35.
$$

本例的自由现金流为正，经营现金净流入仍不足以同时支付设备款和收购净支出。差额可以由期初现金、收回其他投资或新增融资补足。

## 补充

### 投资活动收支的归类

要把上面的设备付款和收购放回整张现金流量表，还要查处置长期资产收回的现金净额 $D$ 以及其余投资活动的现金净流入 $S$（包括证券买卖和到期收回）。下式中，资本开支（capital expenditures，CapEx）和收购净支出 $A$ 以支出为正，$D$、$S$ 以流入为正。

$$
\mathrm{ICF}=-\mathrm{CapEx}+D-A+S.
$$

这是分析时的汇总式。核对报表时仍需分别查看买入、出售和到期收回的金额。企业即使靠出售闲置厂房取得现金，也可能通过新建项目或[[lease-accounting|租赁]]增加产能。判断产能是否收缩，要核对处置和新增的生产设施。

# investing cash flow

A chipmaker accepts a lithography machine in the fourth quarter. Payment in full is due in the first quarter of the following year. The machine is already on the books. Which quarter shows the investing cash outflow?

The [[cash-flow-statement|statement of cash flows]] records the payment when it happens. With no deposit and payment on the due date, the outflow falls in the first quarter of the following year.

## Definition

**Investing cash flows** include cash paid to acquire or build long-term assets, proceeds from their disposal and cash flows from buying and selling other investments or collecting them at maturity. Cash equivalents are excluded. Under Hong Kong's `HKAS 7`, purchases and sales of securities held for dealing or trading are operating cash flows.

The difference between investing receipts and payments for the period is **net cash from investing activities**. Here ICF (investing cash flow) denotes that net amount. CFI (cash flow from investing activities) is another common abbreviation.

## Examples

**Recognizing the equipment and paying for it.** Suppose the chipmaker applies Hong Kong Financial Reporting Standards. The machine costs USD 200 million on normal credit terms. It qualifies for recognition as equipment and is available for use on acceptance in the fourth quarter. Ignoring taxes and installation costs, the chipmaker records USD 200 million in equipment at cost and an equal payable in the fourth quarter. The chipmaker settles the payable in the next quarter.

Under `HKAS 16`, [[depreciation-amortization|depreciation]] begins when the machine is available for use. Under the cost model, the carrying amount on the closing [[balance-sheet|balance sheet]] is cost less accumulated depreciation and impairment losses.

When does depreciation affect profit? The portion allocated to wafers in normal production first enters [[inventory|inventory]] and then becomes part of [[cost-of-goods-sold|cost of goods sold]] when the wafers are sold and [[revenue-recognition|revenue is recognized]]. The payment date does not determine when that cost affects earnings.

**Net investing cash flow and equipment purchases.** Can we use net investing cash flow to tell how much a company paid for equipment? At Apple (`AAPL`), investing activities also include large cash flows from marketable securities. The following figures come from page 36 of AAPL's fiscal 2026 Form 10-K. Amounts are in USD millions, with outflows shown as negative.

$$
\begin{array}{lrr}
\text{Fiscal year}&2025&2026\\ \hline
\text{Securities bought}&-24{,}407&-54{,}945\\
\text{Maturities}&40{,}907&34{,}815\\
\text{Securities sold}&12{,}890&14{,}280\\
\text{Fixed assets}&-12{,}715&-9{,}041\\
\text{Other}&-1{,}480&-2{,}389\\ \hline
\mathrm{ICF}&15{,}195&-17{,}280
\end{array}
$$

Investing activities went from a net inflow to a net outflow in fiscal 2026, even as payments for fixed assets fell by USD 3,674 million. The first three rows explain most of the swing. In fiscal 2025, proceeds from securities sales and maturities exceeded purchases by USD 29,390 million. In fiscal 2026, purchases exceeded those proceeds by USD 5,850 million.

The fixed assets row covers payments for property, plant and equipment. Isolating equipment purchases requires a more detailed breakdown.

## Properties

**Acquiring a subsidiary.** The chipmaker could also expand by acquiring another wafer manufacturer. Suppose it buys all of the other company's shares for USD 100 million in cash in a single transaction. The transaction is a business combination, and the two companies are not under common control. Under Hong Kong Financial Reporting Standards, the identifiable net assets acquired amount to USD 70 million at the acquisition date, including USD 15 million in cash and cash equivalents.

In the buyer's [[consolidated-statements|consolidated financial statements]], the subsidiary's cash and cash equivalents now belong to the group. Deduct them from the purchase price to find the group's net cash outflow. To calculate [[goodwill-and-impairment|goodwill]], deduct all the identifiable net assets acquired. The two calculations start with the same purchase price, in USD millions.

$$
\begin{aligned}
\text{Net cash paid}&=100-15=85,\\
\text{Goodwill}&=100-70=30.
\end{aligned}
$$

The acquisition reduces the group's net investing cash flow by 85.

**Buying the remaining shares.** Suppose instead that the parent already controls and consolidates the subsidiary. Buying the remaining shares from its other owners leaves the scope of consolidation unchanged. Under paragraphs 42A–42B of `HKAS 7`, the payment to buy out the [[noncontrolling-interest|noncontrolling interest]] is a [[financing-cash-flow|financing cash outflow]] in the consolidated statement.

## Connections

**Capital spending and acquisitions.** Suppose the chipmaker pays for the machine and acquires control of the other company in the same year. Net cash paid for the acquisition is USD 85 million. The group's [[operating-cash-flow|operating cash flow (OCF)]] is USD 250 million, and the machine is its only capital expenditure. A common measure of [[free-cash-flow|free cash flow (FCF)]] deducts only cash [[capex-maintenance-vs-growth|capital expenditures (CapEx)]]. In USD millions,

$$
\begin{aligned}
\mathrm{FCF}&=\mathrm{OCF}-\mathrm{CapEx}\\
&=250-200=50.
\end{aligned}
$$

For a business that expands through frequent acquisitions, we can also calculate the amount left after deducting net cash paid for acquisitions $A$.

$$
\mathrm{FCF}-A=50-85=-35.
$$

Free cash flow is positive, yet operating cash flow falls short of covering both payments on a net basis. Opening cash, proceeds from other investments or new financing could cover the shortfall.

## Supplements

### Grouping investing cash flows

To reconcile capital spending and acquisitions to total investing cash flow, include net proceeds from disposals of long-term assets $D$ and net cash from other investing activities $S$, including securities purchases, sales and maturities. Enter capital expenditures (CapEx) and net acquisition spending $A$ as positive for outflows. For $D$ and $S$, inflows are positive.

$$
\mathrm{ICF}=-\mathrm{CapEx}+D-A+S.
$$

This is an analytical summary. Check the amounts paid, sales proceeds and maturities separately on the statement. Even a company selling an idle factory may be adding capacity through construction or [[lease-accounting|leases]]. Compare the facilities disposed of with those added before drawing a conclusion about capacity.

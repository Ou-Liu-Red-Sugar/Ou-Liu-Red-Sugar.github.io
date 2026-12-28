+++
order = 41
catalog_order = 600
related = ["ebit", "depreciation-amortization", "operating-cash-flow", "accounts-receivable", "working-capital", "free-cash-flow", "investing-cash-flow", "capex-maintenance-vs-growth", "ev-to-ebitda", "stock-based-compensation"]
aliases = ["EBITDA", "息税折旧及摊销前利润"]
keywords = ["调整后 EBITDA", "经调整 EBITDA", "Adjusted EBITDA", "EBITDA 与现金流", "URI", "设备更新"]
passages = [
  { url = "/zh/notebook/profit-capex-cash/#nb-e03-four-rulers", order = 247 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/profit-capex-cash/"
zh = "NB-E03 · 利润、资本开支与现金"
en = "NB-E03 · Profit, CapEx and Cash"

[[references]]
author = "United Rentals, Inc."
title = "2025 Form 10-K"
url = "https://www.sec.gov/Archives/edgar/data/1067701/000106770126000007/uri-20251231.htm"
lang = "en"
locators = [{ locator = "Item 8, Consolidated Statements of Income, sales of rental equipment and cost of rental equipment sales" }, { locator = "Item 8, Consolidated Statements of Cash Flows, gain and proceeds from sales of rental equipment, investing activities" }]

[[references]]
author = "United Rentals, Inc."
title = "Fourth Quarter and Full-Year 2025 Results, Exhibit 99.1"
url = "https://www.sec.gov/Archives/edgar/data/1067701/000106770126000009/uri-12312025xex991.htm"
lang = "en"
locators = [{ locator = "EBITDA and Adjusted EBITDA GAAP Reconciliations, year ended December 31, 2025, reconciliation from net income, footnotes 2–4" }, { locator = "Free Cash Flow GAAP Reconciliation, year ended December 31, 2025" }]

[[references]]
author = "US Securities and Exchange Commission, Division of Corporation Finance"
title = "Non-GAAP Financial Measures, Compliance and Disclosure Interpretations"
url = "https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures"
lang = "en"
locators = [{ locator = "Questions 102.07, 103.01 and 103.02, free cash flow and EBITDA" }]

[[references]]
author = "财政部"
title = "企业会计准则第 31 号——现金流量表"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46250.htm"
lang = "zh"
locators = [{ locator = "第八至十条、第十二至十五条，经营收支、购建固定资产和支付利息" }]

[[references]]
author = "HKICPA"
title = "HKAS 7 Statement of Cash Flows"
url = "https://www.hkicpa.org.hk/hksaebk/HKSA_Members_Handbook_Master/volumeII/hkas07.pdf"
lang = "en"
locators = [{ locator = "Paragraphs 14 and 16, acquisitions of equipment held for rental", page = 6 }, { locator = "Paragraphs 31–33 and 35, classification of interest and income taxes before HKFRS 18", page = 9 }]

[[references]]
author = "HKICPA"
title = "HKFRS 18 Presentation and Disclosure in Financial Statements"
url = "https://www.hkicpa.org.hk/en/Standards-setting/Standards/New-and-major-standards/New-and-Major-Standards/HKFRS18"
lang = "en"
locators = [{ locator = "Effective date and early application" }]

[[references]]
author = "FASB staff"
title = "Interest Method, Private Company Council meeting, September 26, 2025"
url = "https://storage.fasb.org/PCC%20Topic%204%20Public%20Meeting%20Interest%20Method%20Memo%2020250926.pdf"
lang = "en"
locators = [{ locator = "ASC 230-10-45-17(d), quoted text on interest paid to lenders", page = 9 }]

[[references]]
author = "KPMG"
title = "Handbook, Statement of cash flows"
url = "https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2024/handbook-statement-cash-flows.pdf"
lang = "en"
locators = [{ locator = "ASC 230-10-45-13(c), capital expenditures paid at the time of purchase", page = 111 }, { locator = "Example 8.5.20, equipment held for rental or resale", page = 122 }]

[[references]]
author = "IFRS Foundation"
title = "IAS 7 Statement of Cash Flows"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/"
lang = "en"
locators = [{ locator = "Paragraphs 14, 16(a), 31–33 and 35, equipment purchases, interest paid and income taxes before IFRS 18" }]

[[references]]
author = "IFRS Foundation"
title = "IFRS 18 Presentation and Disclosure in Financial Statements"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/"
lang = "en"
locators = [{ locator = "Appendix C, paragraph C1, effective date and early application" }]

[[references]]
author = "IFRS Community"
title = "Statement of Cash Flows (IAS 7)"
url = "https://ifrscommunity.com/knowledge-base/ias-7-statement-of-cash-flows/"
lang = "en"
locators = [{ locator = "Interest and dividends, classification before applying IFRS 18" }]
+++

# 息税折旧摊销前利润

一家租赁公司把挖掘机租给施工队。公司几年前就付清了设备款，今年计算利润时仍要扣除折旧。把折旧加回息税前利润，得到的数就是今年能拿来换机器的钱吗？

## 定义

**计入损益的折旧与摊销.**

把计算当期[[ebit|息税前利润]]（EBIT）时已扣除的[[depreciation-amortization|折旧和摊销]]加回来，就得到**息税折旧摊销前利润**（earnings before interest, taxes, depreciation and amortization，EBITDA）。记这两项费用分别为 $D$ 和 $A$，则

$$
\mathrm{EBITDA}=\mathrm{EBIT}+D+A.
$$

计提折旧时，租赁公司不用再为旧机器付钱。等到换机器，公司要付新机款，这笔支出并没有从 EBITDA 里扣掉。

## 例子

**换掉一批挖掘机.**

假设这家公司以经营租赁方式出租挖掘机，一直用到报废，报废时没有收到任何款项。2025 年，公司的息税前利润为 120 M 美元，计入损益的折旧为 380 M 美元，没有摊销。以下金额以 M 美元计。

$$
\mathrm{EBITDA}=120+380=500.
$$

这一年实际收到的租金和确认的租金收入相差多少？假设公司不预收租金，应收租金也只因确认租金收入和收款而变动。年初施工队欠租 20，年末欠租 60，说明公司当年实收的租金比确认的租金收入少了 40。

除租金外，计入 EBITDA 的各项收入和费用都与当年的现金收付一一相符。公司当年还支付了所得税 10 和银行借款利息 90。为换掉一批挖掘机，公司在买入新机当天付清了设备款 400。假设没有其他经营和投资收支。

![金额以 M 美元计。从 EBITDA 500 扣除应收租金增加额 40，得 460。扣除实付所得税 10，得 450。再扣新机款 400，得 50。扣除实付利息 90 后，图中各项全年收付净额为 −40，资金缺口为 40。](#fig-1)
*从 EBITDA 推算本年资金缺口（M 美元）。先扣新机款再扣利息只表示计算顺序，实际付款时间可能不同。*

公司可以动用年初的存款或另行筹资来补足这 40。只看图中的收支，还不知道年末有多少现金。

## 性质

**利息支出与自由现金流.**

从现金流量表复算这个缺口，先要看[[operating-cash-flow|经营活动现金流量净额]]（OCF）里有没有扣过利息。这家公司的挖掘机一直出租到报废，作为固定资产核算，购机付款列入[[investing-cash-flow|投资活动]]。本例按扣除购机款的口径计算[[free-cash-flow|自由现金流]]（FCF）。沿用图中的单位，$\mathrm{FCF}=\mathrm{OCF}-400$。

这家公司的借款利息全部计入了 2025 年损益，所得税也都与经营活动有关。把付息列入经营活动还是筹资活动，会影响报表上的 OCF，因而也会影响按上式算出的 FCF。核对图中的缺口时，这笔利息只扣一次。

## 关联

**出售旧设备的收款和收益.**

前例中的挖掘机报废时没有收款。有些租赁商会趁机器还能用就把它卖掉。卖机器收到的钱和这笔买卖赚的钱，怎样分别计入 FCF 和 EBITDA？

以 United Rentals（`URI`）的 2025 年年报和全年业绩公告为例，金额仍以 M 美元计。URI 出售出租设备的收入为 1,413，销售成本为 778，差额 635 计入了当年的 EBITDA。

在现金流量表上，URI 从净利润调节到经营活动现金流量净额时，扣除了这笔收益 635。出售出租设备收到的 1,413 列在投资活动中。URI 计算自由现金流时，另计入了这笔收款。

要估计维持原有出租规模需要花多少钱，还得把替换旧设备的支出与扩大出租规模的支出分开。只看设备买卖的净支出，无法确定其中有多少是[[capex-maintenance-vs-growth|维持性资本开支]]。

## 补充

### 折旧年限不同的两家公司

假设两家租赁公司的租金收入相同，除折旧外的各项成本费用也相同。甲预计机器能多用几年，当年确认的折旧比乙少 30 万元。若没有其他损益，甲的 EBIT 就比乙高 30 万元。加回折旧后，两家的 EBITDA 相同。若用[[ev-to-ebitda|企业价值与 EBITDA 之比]]比较两家公司，还要查实际换机周期和新机价格。

### 中国内地 · 付息列入筹资活动

沿用图中的 2025 年数据，金额以 M 美元计。按《企业会计准则第 31 号》第十五条，支付的银行借款利息 90 列入筹资活动。经营现金流中还没有扣这笔利息。

$$
\begin{aligned}
\mathrm{OCF}&=500-40-10=450,\\
\mathrm{FCF}&=450-400=50.
\end{aligned}
$$

从 FCF 中扣除利息，得到 $50-90=-40$，与图中的缺口相符。

### 香港 · 付息的列报选择

假设租赁公司在 2025 年未提前采用 `HKFRS 18`。按 `HKAS 7` 第 31 至 33 段，公司可将支付的银行借款利息列入经营活动或筹资活动，前后各期应当一致。以下沿用图中的金额，单位为 M 美元。

付息列入经营活动时，OCF 为 360，扣除设备款 400 后，FCF 为 −40。付息列入筹资活动时，OCF 为 450，扣除同一笔设备款后，FCF 为 50。后一种列法还要从这 50 中扣除利息 90，算出的缺口同样是 40。

### 美国 · 付息列入经营活动

沿用图中的 2025 年数据，金额以 M 美元计。按 `ASC 230-10-45-17(d)`，支付给银行的利息列入经营活动。图中扣除应收租金增加额和实付所得税后得 450，计算 OCF 时还要扣除利息 90。

$$
\begin{aligned}
\mathrm{OCF}&=450-90=360,\\
\mathrm{FCF}&=360-400=-40.
\end{aligned}
$$

FCF 已经反映了 40 的缺口，无须再扣利息。

### 国际准则 · 付息的列报选择

假设租赁公司在 2025 年未提前采用 `IFRS 18`。按 `IAS 7` 第 31 至 33 段，公司可将支付的银行借款利息列入经营活动或筹资活动，前后各期应当一致。以下沿用图中的金额，单位为 M 美元。

付息列入经营活动时，OCF 为 360，扣除设备款 400 后，FCF 为 −40。付息列入筹资活动时，OCF 为 450，扣除同一笔设备款后，FCF 为 50。后一种列法还要从这 50 中扣除利息 90，算出的缺口同样是 40。

### URI 的 EBITDA 和调整后 EBITDA

URI 在 2025 年全年业绩公告中列出了 EBITDA 的算法，金额以 M 美元计。公司从净利润 2,494 算起，加回所得税费用 844、净利息费用 716、出租设备折旧 2,670 和其他折旧及摊销 438。这里 URI 用的是净利息费用，本站《息税前利润》的算例用的是利息费用总额。

$$
\begin{aligned}
\mathrm{EBITDA}&=2{,}494+844+716\\
&\quad+2{,}670+438\\
&=7{,}162.
\end{aligned}
$$

URI 再加回重组费用 1、[[stock-based-compensation|股份支付]]费用净额 134 和一笔销售成本调整 31，得到调整后 EBITDA 7,328。最后一项调整与收购有关。URI 在收购时按公允价值调高了部分设备的账面价值，出售这些设备时结转的销售成本也相应增加。

### 按 URI 公告复算自由现金流

URI 的 2025 年全年业绩公告列出经营活动现金流量净额 5,190，金额以 M 美元计。公司购置出租设备付了 4,149，购置其他设备和无形资产付了 379。扣除这两笔支出后，余下 662。

除了出售出租设备收到的 1,413，URI 还收到出售其他设备的款项 56 和设备损坏保险赔款 50。计入这三笔收款，就得到公告中的自由现金流。

$$
\begin{aligned}
\mathrm{FCF}&=662+1{,}413+56+50\\
&=2{,}181.
\end{aligned}
$$

# earnings before interest, taxes, depreciation and amortization

A rental company leases excavators to builders. It paid for the machines years ago but still deducts depreciation in calculating this year’s profit. If it adds depreciation back to earnings before interest and taxes, does that give it the cash available to replace the machines?

## Definition

**Depreciation and amortization charged to earnings.**

To calculate **earnings before interest, taxes, depreciation and amortization** (EBITDA), start with [[ebit|earnings before interest and taxes]] (EBIT). Add back the [[depreciation-amortization|depreciation and amortization]] deducted in arriving at EBIT for the period. Denoting those two expenses by $D$ and $A$, respectively, we get

$$
\mathrm{EBITDA}=\mathrm{EBIT}+D+A.
$$

The rental company makes no further payment when it records depreciation on the old machines. It will have to pay for their replacements, though, and EBITDA does not deduct that outlay.

## Examples

**Replacing the excavators.**

Suppose the company rents out its excavators under operating leases until the end of their useful lives. It receives nothing when it scraps them. In 2025, EBIT is USD 120 million after depreciation of USD 380 million. There is no amortization. Amounts in this example are in millions of US dollars.

$$
\mathrm{EBITDA}=120+380=500.
$$

How do rent collections compare with rental income for the year? Assume the company collects no rent in advance. Rent receivable increases only as the company recognizes rental income and decreases only as it collects rent. The builders owed 20 at the start of the year and 60 at the end, so the company collected 40 less than the rental income it recognized.

Assume that, apart from rent, each item of income or expense in EBITDA matches a cash receipt or payment for the year. The company also paid 10 in income taxes and 90 in interest on a bank loan. It paid the full price of 400 on the day it bought the replacement excavators. There were no other operating or investing cash flows.

![Amounts in millions of US dollars. Subtract the 40 increase in rent receivable from EBITDA of 500 to get 460. Deduct 10 in income taxes paid to get 450, then 400 for new machines to get 50. Deduct 90 in interest paid. The cash flows shown net to −40 for the year, a shortfall of 40.](#fig-1)
*From EBITDA to the cash shortfall for the year, in millions of US dollars. The calculation deducts the equipment purchase before interest. The actual payments could have occurred in either order.*

The company could cover the shortfall of 40 by drawing on its opening cash balance or raising funds. These cash flows alone cannot tell us how much cash it had at year-end.

## Properties

**Interest paid and free cash flow.**

To check the shortfall against the cash flow statement, first see whether [[operating-cash-flow|net cash from operating activities]] (OCF) already reflects the interest payment. The company holds the excavators for rental until it scraps them. It treats them as fixed assets and reports their purchase as an [[investing-cash-flow|investing outflow]]. In this example, we deduct the cost of the new machines to calculate [[free-cash-flow|free cash flow]] (FCF). In millions of US dollars, $\mathrm{FCF}=\mathrm{OCF}-400$.

The company expensed all the loan interest in 2025, and all its income taxes relate to operations. Classifying the interest payment as an operating or financing outflow affects reported OCF and hence FCF as defined here. To reproduce the shortfall in the figure, deduct interest only once.

## Connections

**Proceeds and gains on used equipment.**

The company in our example received nothing when it scrapped the excavators. Some rental companies sell equipment while it is still in working order. How do the proceeds and the gain on a sale affect FCF and EBITDA?

Consider the 2025 annual report and full-year results of United Rentals (`URI`). Amounts are again in millions of US dollars. Sales of rental equipment were 1,413 and the cost of those sales was 778. The difference of 635 is included in EBITDA.

On its cash flow statement, URI subtracted the gain of 635 in reconciling net income to operating cash flow. It reported the proceeds of 1,413 as an investing inflow. URI included those proceeds separately in its calculation of free cash flow.

To estimate what it cost to maintain rental capacity, we still need to separate replacements from fleet expansion. Net spending on equipment alone cannot tell us how much was [[capex-maintenance-vs-growth|maintenance capital expenditure]].

## Supplements

### Different useful lives

Suppose two rental companies have identical rental income and expenses except for depreciation. Company A expects its machines to last longer and records CNY 300,000 less depreciation this year than B. With no other gains or losses, A’s EBIT is CNY 300,000 higher, but both have the same EBITDA. Comparing their [[ev-to-ebitda|EV/EBITDA multiples]] still calls for a look at actual replacement intervals and the price of new machines.

### Mainland China · Interest paid as a financing outflow

The figure shows 2025 amounts in millions of US dollars. Under Article 15 of China Accounting Standard for Business Enterprises No. 31, the company reports the bank interest payment of 90 as a financing outflow. OCF therefore excludes that payment.

$$
\begin{aligned}
\mathrm{OCF}&=500-40-10=450,\\
\mathrm{FCF}&=450-400=50.
\end{aligned}
$$

Deducting interest from FCF gives $50-90=-40$, matching the shortfall in the figure.

### Hong Kong · Classification of interest paid

Assume the rental company prepared its 2025 statements without early adoption of HKFRS 18. Under HKAS 7 paragraphs 31–33, it may classify the bank interest payment as an operating or financing outflow and must apply that choice consistently from period to period. As in the figure, amounts are in millions of US dollars.

With interest in operating activities, OCF is 360. Deducting the equipment purchase of 400 gives FCF of −40. With interest in financing activities, OCF is 450 and the same purchase leaves FCF of 50. In the latter case we still need to deduct the interest payment of 90 to get the same shortfall of 40.

### United States · Interest paid as an operating outflow

The figure shows 2025 amounts in millions of US dollars. Under ASC 230-10-45-17(d), interest paid to the bank is an operating outflow. Adjusting EBITDA for the increase in rent receivable and income taxes paid gives 450. To get OCF, deduct interest of 90 as well.

$$
\begin{aligned}
\mathrm{OCF}&=450-90=360,\\
\mathrm{FCF}&=360-400=-40.
\end{aligned}
$$

FCF already shows the shortfall of 40. There is no further interest deduction.

### IFRS · Classification of interest paid

Assume the rental company prepared its 2025 statements without early adoption of IFRS 18. Under IAS 7 paragraphs 31–33, it may classify the bank interest payment as an operating or financing outflow and must apply that choice consistently from period to period. As in the figure, amounts are in millions of US dollars.

With interest in operating activities, OCF is 360. Deducting the equipment purchase of 400 gives FCF of −40. With interest in financing activities, OCF is 450 and the same purchase leaves FCF of 50. In the latter case we still need to deduct the interest payment of 90 to get the same shortfall of 40.

### URI’s EBITDA and adjusted EBITDA

URI’s 2025 results show the following amounts in millions of US dollars. To net income of 2,494, URI adds income tax expense of 844, net interest expense of 716, rental equipment depreciation of 2,670 and other depreciation and amortization of 438. URI uses net interest expense, while the EBIT example in this Wiki uses gross interest expense.

$$
\begin{aligned}
\mathrm{EBITDA}&=2{,}494+844+716\\
&\quad+2{,}670+438\\
&=7{,}162.
\end{aligned}
$$

URI adds a restructuring charge of 1, net [[stock-based-compensation|stock compensation expense]] of 134 and a cost of sales adjustment of 31 to arrive at adjusted EBITDA of 7,328. That last adjustment reflects higher cost of sales on equipment marked up to fair value when URI acquired it.

### Recalculating URI’s free cash flow

URI’s 2025 results give the following amounts in millions of US dollars. Operating cash flow was 5,190. URI paid 4,149 for rental equipment and 379 for other equipment and intangible assets. Deducting both amounts leaves 662.

In addition to the 1,413 from selling rental equipment, URI received 56 from other equipment sales and 50 in insurance proceeds for damaged equipment. Adding all three receipts gives its reported free cash flow.

$$
\begin{aligned}
\mathrm{FCF}&=662+1{,}413+56+50\\
&=2{,}181.
\end{aligned}
$$

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={inner sep=0pt,font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{953F24}
  \node[anchor=west,font=\footnotesize] at (0,0.7) {项目};
  \node[anchor=east,font=\footnotesize] at (4.85,0.7) {增减};
  \node[anchor=east,font=\footnotesize] at (6.30,0.7) {金额};
  \draw[black!40] (0,0.38)--(6.30,0.38);
  \node[anchor=west,font=\bfseries\small] at (0,0) {EBITDA};
  \node[anchor=east,sea] at (6.30,0) {$500$};
  \fill[sea] (0.6,-0.25) rectangle (6.20,-0.49);
  \foreach \y/\itemname/\changeamt/\balance/\len in {
    -1.06/应收租金增加/40/460/5.752,
    -2.12/支付所得税/10/450/5.640,
    -3.18/支付新机款/400/50/1.160}{
    \node[anchor=west] at (0,\y) {\itemname};
    \node[anchor=east,rust] at (4.85,\y) {$-\changeamt$};
    \node[anchor=east,sea] at (6.30,\y) {$\balance$};
    \fill[sea] (0.6,\y-0.25) rectangle (\len,\y-0.49);
  }
  \node[anchor=west] at (0,-4.24) {支付借款利息};
  \node[anchor=east,rust] at (4.85,-4.24) {$-90$};
  \node[anchor=east,rust] at (6.30,-4.24) {$-40$};
  \fill[rust] (0.6,-4.49) rectangle (0.152,-4.73);
  \foreach \y in {0,-1.06,-2.12,-3.18,-4.24}{
    \draw[black!65,thin] (0.6,\y-0.17)--(0.6,\y-0.57);
  }
  \node[font=\footnotesize] at (0.6,-4.99) {$0$};
  \node[anchor=east,rust,font=\bfseries\small] at (6.30,-5.16) {本年资金缺口 \enspace $40$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={inner sep=0pt,font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{953F24}
  \node[anchor=west,font=\footnotesize] at (0,0.7) {Item};
  \node[anchor=east,font=\footnotesize] at (4.85,0.7) {Change};
  \node[anchor=east,font=\footnotesize] at (6.30,0.7) {Amount};
  \draw[black!40] (0,0.38)--(6.30,0.38);
  \node[anchor=west,font=\bfseries\small] at (0,0) {EBITDA};
  \node[anchor=east,sea] at (6.30,0) {$500$};
  \fill[sea] (0.6,-0.25) rectangle (6.20,-0.49);
  \foreach \y/\itemname/\changeamt/\balance/\len in {
    -1.06/Rise in rent receivable/40/460/5.752,
    -2.12/Tax paid/10/450/5.640,
    -3.18/New machines/400/50/1.160}{
    \node[anchor=west] at (0,\y) {\itemname};
    \node[anchor=east,rust] at (4.85,\y) {$-\changeamt$};
    \node[anchor=east,sea] at (6.30,\y) {$\balance$};
    \fill[sea] (0.6,\y-0.25) rectangle (\len,\y-0.49);
  }
  \node[anchor=west] at (0,-4.24) {Interest paid};
  \node[anchor=east,rust] at (4.85,-4.24) {$-90$};
  \node[anchor=east,rust] at (6.30,-4.24) {$-40$};
  \fill[rust] (0.6,-4.49) rectangle (0.152,-4.73);
  \foreach \y in {0,-1.06,-2.12,-3.18,-4.24}{
    \draw[black!65,thin] (0.6,\y-0.17)--(0.6,\y-0.57);
  }
  \node[font=\footnotesize] at (0.6,-4.99) {$0$};
  \node[anchor=east,rust,font=\bfseries\small] at (6.30,-5.16) {Cash shortfall \enspace $40$};
\end{tikzpicture}
```

+++
order = 27
catalog_order = 586
related = ["operating-cash-flow", "investing-cash-flow", "financing-cash-flow", "three-statement-linkage", "free-cash-flow"]
aliases = ["现金流表", "Statement of cash flows"]
passages = [
  { url = "/zh/notebook/three-financial-statements/#nb-e01-cash-flows", order = 309 },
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
locators = [{ locator = "第二、四、七至十九条，收支分类、汇率变动、直接法、非现金交易与期末余额" }]

[[references]]
author = "IFRS Foundation"
title = "IAS 7 Statement of Cash Flows"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/"
lang = "en"
locators = [{ locator = "About the standard. See paragraphs 6–9, 18, 28, 43 and 45." }]

[[references]]
author = "Microsoft Corporation"
title = "Form 10-K, year ended June 30, 2026"
url = "https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm"
lang = "en"
locators = [{ locator = "Item 8, pp. 52–53, Balance Sheets and Cash Flows Statements" }]

[[references]]
author = "IFRS Community"
title = "Cash and Cash Equivalents"
url = "https://ifrscommunity.com/knowledge-base/cash-and-cash-equivalents/"
lang = "en"
locators = [{ locator = "Short maturities, debt instruments and money market funds under IAS 7.6–9" }]

[[references]]
author = "Hong Kong Institute of Certified Public Accountants"
title = "HKAS 7 Statement of Cash Flows"
url = "https://www.hkicpa.org.hk/hksaebk/HKSA_Members_Handbook_Master/volumeII/hkas07.pdf"
lang = "en"
locators = [{ locator = "Paragraphs 7 and 18–20, cash equivalents and presentation of operating cash flows", page = 7 }]

[[references]]
author = "Financial Accounting Standards Board"
title = "ASU 2016-09, Improvements to Employee Share-Based Payment Accounting"
url = "https://storage.fasb.org/ASU%202016-09.pdf"
lang = "en"
locators = [{ locator = "Amended ASC 230-10-45-25, direct method", page = 59 }]

[[references]]
author = "US Securities and Exchange Commission"
title = "Non-GAAP Financial Measures"
url = "https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures"
lang = "en"
locators = [{ locator = "Question 102.07, free cash flow" }]

[[references]]
author = "Financial Accounting Standards Board"
title = "ASU 2016-18, Statement of Cash Flows, Restricted Cash"
url = "https://storage.fasb.org/ASU_2016-18.pdf"
lang = "en"
locators = [{ locator = "ASC 230-10-45-4 through 45-5 and 230-10-50-8, pp. 10–11", page = 10 }]

[[references]]
author = "IFRS Interpretations Committee"
title = "Demand Deposits with Restrictions on Use Arising from a Contract with a Third Party"
url = "https://www.ifrs.org/content/dam/ifrs/supporting-implementation/agenda-decisions/2022/demand-deposits-with-restrictions-on-use-arising-from-a-contract-with-a-third-party-apr-2022.pdf"
lang = "en"
locators = [{ locator = "Agenda decision, April 2022, cash and cash equivalents", page = 1 }]
+++

# 现金流量表

工厂年末的银行存款比年初多了，可能是客户结清了货款，也可能是工厂卖掉了厂房，或是向银行借了一笔钱。只看存款余额，分不清钱从哪里来。**现金流量表**把这一年收到和付出的现金按交易性质分开列示。

## 定义

**现金流量表**（statement of cash flows）列示企业在一定[[accounting-period|会计期间]]内现金及现金等价物的流入和流出。现金包括库存现金和可以随时用于支付的存款。**现金等价物**是期限短、流动性强、易于转换为已知金额的现金且价值变动风险很小的投资。两者之间的划转不改变合计余额。

工厂收回货款、出售厂房和取得借款，分别属于下面三类活动。

- [[operating-cash-flow|经营活动现金流（OCF，也写作 CFO）]]来自企业的主要创收活动和不属于投资或筹资的其他活动，例如收取货款、支付工资。
- [[investing-cash-flow|投资活动现金流（ICF，也写作 CFI）]]包括购建和处置长期资产的现金收支，以及买入、收回和出售投资的现金收支。这里的投资不包括现金等价物。
- [[financing-cash-flow|筹资活动现金流（CFF）]]包括发行股票、借入资金、偿还借款本金等引起的现金收支。这些交易会改变股东出资或企业债务的规模和构成。

下式中的 OCF、ICF、CFF 都取各自的流入减去流出后的净额。设期初、期末按相同范围统计的现金及现金等价物余额为 $C_0$、$C_1$，汇率变动对折算余额的影响额为 $X$，则

$$
C_1-C_0=\mathrm{OCF}+\mathrm{ICF}+\mathrm{CFF}+X.
$$

## 例子

**相同的现金增量.** 假设甲、乙两家工厂都只用美元结算，也没有外币余额。两家工厂全年现金及现金等价物都增加了 50 M 美元，三类现金流的方向却正好相反。

![单位为 M 美元。经营、投资、筹资活动的现金流量净额，甲分别为 400、负 120、负 230，乙分别为负 140、60、130。两家合计各为正 50。](#fig-1)
*竖线表示零，向左是净流出，向右是净流入。条形长度按金额绘制，单位为 M 美元。*

甲经营活动的现金净流入足以弥补投资和筹资活动的净流出。乙的经营活动却用掉了现金。要弄清乙靠什么补足了这笔钱，可以在投资活动下查出售厂房和收回投资的金额，再到筹资活动下看它借了多少钱、发行股票收了多少钱。

**汇率变动.** 假设工厂另有一笔外币存款。即使这个账户全年没有收支，汇率变动也会改变它折算成美元的金额。这部分差额单独列示，不属于三类现金收付。

Microsoft（`MSFT`）截至 2026 年 6 月 30 日的财年就有这项差额。根据年报第 53 页的现金流量表，可以把收支和折算分开核对，金额以 M 美元计。

$$
\begin{aligned}
182{,}935-139{,}500-52{,}546&=-9{,}111,\\
30{,}242-9{,}111-196&=20{,}935.
\end{aligned}
$$

如果只看第一行的现金净流出，期末余额就会多算 196 M 美元。扣掉这笔汇率折算差额后，第二行的结果才与第 52 页[[balance-sheet|资产负债表]]上的“现金及现金等价物”相符。

**国库券的期限.** 一家按国际财务报告会计准则编报的制造商用活期存款 300 M 美元买入国库券，买入时离到期还有六个月。假设公司打算持有至到期，目的是赚取投资收益。购买这批国库券时，300 M 美元列入投资活动现金流出。

按 `IAS 7`，持有现金等价物是为了满足短期支付需要，期限通常从取得日起算，不超过三个月。三个月后，这批国库券虽然只剩三个月到期，也不会因此自动转为现金等价物。判断货币市场基金能否列作现金等价物，也要看取得时能否确定可换回的现金金额以及价值变动风险有多大。

## 性质

**经营现金流的两种列报方法.** 直接法分别列出向客户收款、向供应商付款等主要收支。间接法则从利润出发，调整非现金损益以及收付与确认之间的时间差，还要剔除对应现金流归入投资或筹资活动的损益。两种方法算出的经营现金流量净额相同。

中国《企业会计准则第 31 号——现金流量表》要求在主表用直接法列报，并在附注中披露由[[net-income|净利润]]调节至经营现金流量净额的资料。美国 `ASC 230` 和香港 `HKAS 7` 都允许采用间接法。MSFT 就采用间接法，从净利润开始调节。

**非现金交易.** 企业与债权人办理债转股时，企业的债务减少，股东权益增加，企业无须用现金偿还这部分本金。企业换股收购另一家公司，或者作为承租人承担租赁负债、取得[[lease-accounting|使用权资产]]，也可能不涉及现金收付。核对[[three-statement-linkage|三张报表的勾稽关系]]时，可以从重大非现金投资和筹资活动的披露中查找这些金额。

## 关联

从经营现金流量净额扣除购建固定资产支付的现金，是估算[[free-cash-flow|自由现金流]]（FCF）的一种常见做法。下式用正数表示这笔[[capex-maintenance-vs-growth|资本开支]]（CapEx）。仍用 MSFT 2026 财年的数据，单位为 M 美元。

$$
\begin{aligned}
\mathrm{FCF}&=\mathrm{OCF}-\mathrm{CapEx}\\
&=182{,}935-115{,}948\\
&=66{,}987.
\end{aligned}
$$

自由现金流为正，为什么 MSFT 的现金余额反而下降了？投资活动中还有资本开支以外的收支。扣除其余投资项目的净流出后，余款仍不够支付还本、派息、[[share-repurchase|股票回购]]等筹资活动的净支出。下式将两类支出和汇率影响一并计入，单位为 M 美元。

$$
\begin{aligned}
139{,}500-115{,}948&=23{,}552,\\
66{,}987-23{,}552&=43{,}435,\\
43{,}435-52{,}546-196&=-9{,}307.
\end{aligned}
$$

比较多年经营现金流与净利润来考察[[earnings-quality|盈利质量]]时，要区分几种原因。赊销可能先增加利润和[[accounts-receivable|应收账款]]，以后才收到货款。采购[[inventory|存货]]可能在销售之前就占用现金。[[depreciation-amortization|折旧]]则把资产成本分摊到不同期间，计提时没有新的付款。

## 补充

### 受限现金和期末余额

美国 `ASC 230` 要求在核对期初、期末总额时计入受限现金及受限现金等价物。若这些余额分列于资产负债表的不同项目，可查现金流量表或附注中的调节资料。例如，企业把 10 M 美元从普通存款转入同样计入上述总额的受限账户，可自由动用的存款减少了，核对用的总额没有变。

按 `IAS 7`，还得看限制的具体内容。国际财务报告准则解释委员会在 2022 年 4 月讨论过一笔活期存款。企业承诺只将这笔钱用于约定目的，银行仍须按要求随时付款。既然企业仍能随时支取，这项用途限制没有改变活期存款的性质，企业仍将它列作现金。

# cash flow statement

A factory's bank balance has risen since the start of the year. Customers may have paid their bills, or the factory may have sold a building or borrowed from a bank. The balance alone cannot tell us where the money came from. The **statement of cash flows** classifies the year's receipts and payments by activity.

## Definition

A **statement of cash flows**, or **cash flow statement**, reports cash and cash equivalent inflows and outflows over an [[accounting-period|accounting period]]. Cash includes cash on hand and demand deposits. **Cash equivalents** are short-term, highly liquid investments readily convertible into known amounts of cash with insignificant risk of changes in value. Transfers between cash and cash equivalents leave the combined balance unchanged.

Customer collections, the sale of a factory building and the proceeds of a bank loan illustrate the three categories.

- [[operating-cash-flow|Operating cash flows (OCF or CFO)]] arise from the business's principal revenue-producing activities and other activities outside investing and financing. Examples include collections from customers and payments to employees.
- [[investing-cash-flow|Investing cash flows (ICF or CFI)]] include payments for and proceeds from long-term assets and investments other than cash equivalents.
- [[financing-cash-flow|Financing cash flows (CFF)]] arise from transactions that change the amount or composition of contributed equity or borrowings. Examples include proceeds from share issues and repayments of loan principal.

In the equation below, each category is measured as inflows less outflows. Let $C_0$ and $C_1$ denote opening and closing cash and cash equivalents on the same basis, and $X$ the effect of exchange rate changes on those balances. Then

$$
C_1-C_0=\mathrm{OCF}+\mathrm{ICF}+\mathrm{CFF}+X.
$$

## Examples

**The same increase in cash.** Assume two manufacturers transact only in US dollars and hold no foreign currency balances. Both increase their cash and cash equivalents by USD 50 million over the year. In each category, one company takes in cash on balance while the other pays it out.

![In USD millions, company A has net operating, investing and financing cash flows of 400, negative 120 and negative 230. Company B reports negative 140, 60 and 130. The total is positive 50 for each company.](#fig-1)
*Bars extend left from zero for net outflows and right for net inflows. Bar lengths are proportional to the amounts in USD millions.*

A generates enough cash from operations to cover both other net outflows. B uses cash in operations. To see how B funded the shortfall, look for property sales and maturing investments under investing activities, then for new borrowing and share issues under financing activities.

**Exchange rates.** The dollar value of a foreign currency deposit can change even if the company makes no deposits or withdrawals. The statement shows this effect separately from the three categories of cash flows.

Microsoft (`MSFT`) illustrates the difference. Page 53 of its Form 10-K for the year ended June 30, 2026 gives the following figures in USD millions.

$$
\begin{aligned}
182{,}935-139{,}500-52{,}546&=-9{,}111,\\
30{,}242-9{,}111-196&=20{,}935.
\end{aligned}
$$

Using the net outflow in the first line alone would overstate closing cash by USD 196 million. The second line includes the exchange rate effect and agrees with cash and cash equivalents on the [[balance-sheet|balance sheet]] on page 52.

**Time to maturity.** A manufacturer reporting under IFRS Accounting Standards spends USD 300 million from a demand deposit on Treasury bills that mature in six months. It plans to hold them to maturity for investment income. The purchase is an investing outflow.

Under `IAS 7`, cash equivalents are held to meet short-term cash commitments and normally mature within three months of acquisition. Three months later, the bills do not become cash equivalents simply because only three months remain. For a money market fund, check whether the amount recoverable in cash is known at acquisition and whether the risk of a change in value is insignificant.

## Properties

**Two ways to present operating cash flows.** The direct method shows major categories of receipts and payments, such as collections from customers and payments to suppliers. The indirect method adjusts profit for noncash items, timing differences and income or expenses whose cash flows belong in investing or financing. Both methods yield the same net cash flow from operations.

China's Accounting Standard for Business Enterprises No. 31 requires the direct method on the face of the statement and a reconciliation from [[net-income|net income]] in the notes. US `ASC 230` and Hong Kong's `HKAS 7` allow the indirect method. MSFT starts its reconciliation with net income.

**Noncash transactions.** When a lender converts a loan to equity, debt falls without a principal payment. A share-for-share acquisition or a lessee's recognition of a [[lease-accounting|right-of-use asset]] in exchange for a lease liability can also involve noncash consideration. When [[three-statement-linkage|reconciling the three statements]], look for those amounts in the disclosures on material noncash investing and financing activities.

## Connections

One common estimate of [[free-cash-flow|free cash flow]] (FCF) deducts cash paid for property and equipment from operating cash flow. Enter these [[capex-maintenance-vs-growth|capital expenditures]] (CapEx) as a positive amount. Using MSFT's fiscal 2026 figures in USD millions gives

$$
\begin{aligned}
\mathrm{FCF}&=\mathrm{OCF}-\mathrm{CapEx}\\
&=182{,}935-115{,}948\\
&=66{,}987.
\end{aligned}
$$

How could cash fall while free cash flow was positive? Capital spending is only part of net investing outflows. After the other investing items, the cash left over fell short of net financing outflows, which included debt repayments, dividends and [[share-repurchase|share repurchases]]. Including the exchange rate effect gives the following reconciliation in USD millions.

$$
\begin{aligned}
139{,}500-115{,}948&=23{,}552,\\
66{,}987-23{,}552&=43{,}435,\\
43{,}435-52{,}546-196&=-9{,}307.
\end{aligned}
$$

When comparing several years of operating cash flow and net income to assess [[earnings-quality|earnings quality]], distinguish the sources of a difference. Credit sales may increase profit and [[accounts-receivable|accounts receivable]] before collection. Buying [[inventory|inventory]] can absorb cash before the sale. [[depreciation-amortization|Depreciation]] allocates the cost of an asset across periods without a new payment when the expense is recorded.

## Supplements

### Restricted cash and closing balances

US `ASC 230` includes restricted cash and restricted cash equivalents in the opening and closing totals. If the balances span several lines on the balance sheet, look for the reconciliation on the statement of cash flows or in the notes. Transferring USD 10 million from an unrestricted deposit to a restricted account within that total reduces cash available for general use but leaves the total unchanged.

Under `IAS 7`, the terms of the restriction matter. In April 2022 the IFRS Interpretations Committee considered a demand deposit contractually earmarked for a specific purpose. The depositor retained access on demand. In those circumstances, the restriction did not change the nature of the deposit, which remained cash.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={font=\small,inner sep=1pt}]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{943C20}
\fill[teal!7] (0,-4.13) rectangle (9.62,-5.42);
\node[anchor=west] at (.04,.54) {现金流量};
\node[rust] at (3.60,.54) {净流出};
\node[sea] at (6.45,.54) {净流入};
\node[anchor=east] at (9.52,.54) {净额};
\draw[black!40] (0,.23)--(9.62,.23);
\draw[black!20] (0,-1.18)--(9.62,-1.18);
\draw[black!20] (0,-2.64)--(9.62,-2.64);
\draw[black!40] (0,-4.13)--(9.62,-4.13);
\node[anchor=west] at (.04,-.45) {经营活动};
\node[anchor=west] at (.04,-1.92) {投资活动};
\node[anchor=west] at (.04,-3.39) {筹资活动};
\node[anchor=west] at (.04,-4.78) {合计};
\foreach \y/\who/\val/\tagnum/\clr in {
-.14/甲/400/+400/sea,
-.76/乙/-140/-140/rust,
-1.61/甲/-120/-120/rust,
-2.23/乙/60/+60/sea,
-3.08/甲/-230/-230/rust,
-3.70/乙/130/+130/sea,
-4.48/甲/50/+50/sea,
-5.08/乙/50/+50/sea}{
\node at (2.15,\y) {\who};
\fill[\clr!84] (4.73,{\y-.15}) rectangle ({4.73+.0087*\val},{\y+.15});
\node[\clr,anchor=east] at (9.52,\y) {$\tagnum$};}
\draw[black!60,line width=.55pt] (4.73,.23)--(4.73,-5.42);
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={font=\small,inner sep=1pt}]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{943C20}
\fill[teal!7] (0,-4.13) rectangle (9.62,-5.42);
\node[anchor=west] at (.04,.54) {Activity};
\node[rust] at (3.60,.54) {Outflow};
\node[sea] at (6.45,.54) {Inflow};
\node[anchor=east] at (9.52,.54) {Net};
\draw[black!40] (0,.23)--(9.62,.23);
\draw[black!20] (0,-1.18)--(9.62,-1.18);
\draw[black!20] (0,-2.64)--(9.62,-2.64);
\draw[black!40] (0,-4.13)--(9.62,-4.13);
\node[anchor=west] at (.04,-.45) {Operating};
\node[anchor=west] at (.04,-1.92) {Investing};
\node[anchor=west] at (.04,-3.39) {Financing};
\node[anchor=west] at (.04,-4.78) {Total};
\foreach \y/\who/\val/\tagnum/\clr in {
-.14/A/400/+400/sea,
-.76/B/-140/-140/rust,
-1.61/A/-120/-120/rust,
-2.23/B/60/+60/sea,
-3.08/A/-230/-230/rust,
-3.70/B/130/+130/sea,
-4.48/A/50/+50/sea,
-5.08/B/50/+50/sea}{
\node at (2.15,\y) {\who};
\fill[\clr!84] (4.73,{\y-.15}) rectangle ({4.73+.0087*\val},{\y+.15});
\node[\clr,anchor=east] at (9.52,\y) {$\tagnum$};}
\draw[black!60,line width=.55pt] (4.73,.23)--(4.73,-5.42);
\end{tikzpicture}
```

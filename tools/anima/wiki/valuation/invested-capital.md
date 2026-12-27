+++
order = 3
catalog_order = 486
related = ["roic", "free-cash-flow", "working-capital", "goodwill-and-impairment", "lease-accounting"]
aliases = ["经营投入资本", "Invested Capital", "IC"]
passages = [
  { url = "/zh/notebook/capital-allocation-incentives-per-share/#nb-e07-roic", order = 151 },
  { url = "/zh/notebook/profit-capex-cash/#nb-e03-sec-contrast", order = 249 },
  { url = "/zh/notebook/three-financial-statements/#nb-e01-walkthrough", order = 308 },
  { url = "/fieldnotes/register/#CPRT", order = 352 },
  { url = "/fieldnotes/register/#WING", order = 364 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/three-financial-statements/"
zh = "NB-E01 · 三张财报与经营活动"
en = "NB-E01 · Three Statements and Operations"

[[sources]]
collection = "notebook"
url = "/zh/notebook/profit-capex-cash/"
zh = "NB-E03 · 利润、资本开支与现金"
en = "NB-E03 · Profit, CapEx and Cash"

[[sources]]
collection = "notebook"
url = "/zh/notebook/capital-allocation-incentives-per-share/"
zh = "NB-E07 · 资本配置、激励与每股结果"
en = "NB-E07 · Capital Allocation and Per-Share Outcomes"

[[references]]
author = "Costco Wholesale Corporation"
title = "Fiscal 2025 Form 10-K"
url = "https://www.sec.gov/Archives/edgar/data/909832/000090983225000101/cost-20250831.htm"
lang = "en"
locators = [
  { locator = "Consolidated Balance Sheets · Deferred membership fees" },
  { locator = "Revenue Recognition · Membership fee revenue, net of refunds" },
]

[[references]]
author = "Booking Holdings Inc."
title = "2025 Form 10-K"
url = "https://www.sec.gov/Archives/edgar/data/1075531/000107553126000009/bkng-20251231.htm"
lang = "en"
locators = [
  { locator = "Consolidated Balance Sheets · Deferred merchant bookings" },
  { locator = "Notes to the Consolidated Financial Statements · Deferred Merchant Bookings" },
]

[[references]]
author = "Aswath Damodaran"
title = "Financial Measures and Ratios"
url = "https://pages.stern.nyu.edu/adamodar/New_Home_Page/definitions.html"
lang = "en"
locators = [
  { locator = "Book Value of Invested Capital" },
]
+++

# 投入资本

一家商店购入 100 万元的货物，当场付了 40 万元。供应商同意商店下月再付余下的 60 万元，不收利息。假设这批货还没卖出，余款也没付。从存货的账面价值 100 万元中扣除 60 万元应付账款，这批货净占用商店 40 万元资金。

整家店的资金占用也增加了 40 万元吗？如果商店用原有的周转现金付款，账上的现金就会减少 40 万元，恰好抵消这批存货净占用的资金。要算整家店的资金占用，就得从全部经营资产中扣除应付账款等无息经营负债。余下的就是**投入资本**（invested capital，IC）。

## 定义

对非金融企业，记同一报告日合并资产负债表上经营资产的账面价值为 $A_o$，无息经营负债的账面价值为 $L_o$。本条将**投入资本**定义为
$$
\mathrm{IC}=A_o-L_o.
$$

经营资产包括周转所需的现金、[[accounts-receivable|应收账款]]、[[inventory|存货]]、固定资产净额和商誉等。无息经营负债包括[[accounts-payable|应付账款]]、[[deferred-revenue|递延收入]]和应付职工薪酬等。从流动经营资产中扣除无息经营负债的流动部分，得到经营性[[working-capital|净营运资本]]。

本条把租赁视作融资。商店租用店面时，店面的[[lease-accounting|使用权资产]]计入经营资产，相应的租赁负债归入债务，不计入 $L_o$。

## 例子

到了年末，商店还没卖出这批货，60 万元的货款也还没到期。除这批货外，商店还有 85 万元流动经营资产和 155 万元长期经营资产。其他无息经营负债共 35 万元，也都在一年内到期。先从经营资产算起。以下金额以万元计。
$$
\begin{aligned}
A_o&=100+85+155=340,\\
L_o&=60+35=95,\\
\mathrm{IC}&=340-95=245.
\end{aligned}
$$

再看商店的资金来源。计入租赁负债后，年末债务合计 115 万元，股东权益为 195 万元。商店还持有 65 万元与经营无关的证券。债务和股东权益合起来，有多少用于经营？

![金额以万元计。左侧经营资产 340，扣除无息经营负债 95，余下经营性净营运资本 90 和长期经营资产 155。右侧债务 115 和权益 195 合计 310，扣除非经营资产 65。两侧实色部分等高，投入资本均为 245。](#fig-1)
*图中金额以万元计。本例中无息经营负债都是流动负债，因此可以全部从流动经营资产中扣除。两边虚线以下的部分表示同一笔投入资本。*

左边扣掉 95 万元，是因为供应商等已经为商店提供了这部分无息信用。右边扣掉 65 万元，是因为这笔钱投在证券上，没有用于经营。

## 性质

**两种算法.** 两边扣除的项目不同，为什么余下的金额却一样？除经营资产和无息经营负债外，假设资产负债表上只有非经营资产 $A_n$、债务 $D$ 和权益 $E$。各项都取同一报告日的合并账面值，权益包括并表子公司的[[noncontrolling-interest|非控股权益]]。于是
$$
\begin{aligned}
A_o+A_n&=L_o+D+E,\\
A_o-L_o&=D+E-A_n.
\end{aligned}
$$
据此也可以从资金来源算出投入资本。代入商店年末的账面金额（万元），得
$$
\mathrm{IC}=115+195-65=245.
$$

**经营所需的现金.** 上例扣除了商店持有的非经营性证券。那留着发工资、付货款的钱也要扣掉吗？

有些算法会从债务和权益之和中扣掉全部现金和有价证券。本文把日常周转所需的现金留在经营资产里。超出经营需要且能自由支配的现金，才和上例中的证券一样归入非经营资产。[[enterprise-value-bridge|从企业价值推算股权价值]]时，要把这些非经营资产的价值加回来。

**客户预付款.** 商店可以先拿货、后付款，有时也能先收款、后交货。收到预付款时，商店还欠顾客一批货，账上就多了一笔无息经营负债。投入资本会随之减少吗？

如果商店需要把这笔钱全部留作日常周转，经营资产和无息经营负债就会等额增加，投入资本不变。

如果商店收款后随即用这笔钱偿还等额的银行贷款，经营资产就回到了收款前的水平。商店仍欠顾客一批货，无息经营负债比收款前多了这笔预收款。其他项目不变时，投入资本就减少了同样的金额。

有些企业收款后，还要在一段时间内持续为顾客提供服务。Costco Wholesale（`COST`）将扣除退款后的会员费在一年的会员期内平均确认为收入。2025 年 8 月 31 日，`COST` 尚未确认为收入的会员费为 28.54 亿美元。

平台预收的钱还可能有一部分要转付给其他商家。2025 年 12 月 31 日，Booking Holdings（`BKNG`）列报了 52.70 亿美元的预收款（Deferred merchant bookings）。其中既有预计应付给酒店等服务商的款项，也有平台预期取得的佣金、差价和手续费。

**余额变动与再投资.** 期末投入资本减少，企业就一定收回了现金吗？假设全年只有一笔 10 万元的[[goodwill-and-impairment|商誉减值]]影响投入资本。商誉的账面价值和投入资本都减少了 10 万元，企业却没有因此收到现金。用投入资本的变动估计净再投资时，还要查明并购、汇率折算等各自对余额的影响。

## 关联

**回报率与在建项目.** 商店的 245 万元是年末余额。计算全年[[roic|投入资本回报率]]（ROIC）时，本条用年内平均投入资本 $\overline{\mathrm{IC}}$ 作分母。分子取同一经营范围的全年[[nopat|税后经营利润]] $\mathrm{NOPAT}$。
$$
\mathrm{ROIC}=\frac{\mathrm{NOPAT}}{\overline{\mathrm{IC}}}.
$$
有些项目还没产生利润，就已经占用了资金。例如，晶圆厂在建设期间就得花钱建厂房、买设备，新增产能却要等到投产后才能贡献利润。

计算整家企业的回报率时，在建工程已经占用的资金也要计入分母。若只比较成熟产线的回报，就要同时剔除在建项目对利润和资本的影响。

**投入资本很少或为负.** 回到商店的例子。若应付账款和客户预付款等无息经营负债长期接近经营资产的账面价值，全年平均投入资本就接近零。这个分母稍有变动，回报率就可能大幅波动。平均投入资本恰好为零时，比率没有定义。若平均投入资本为负，即使税后经营利润为正，算出的回报率也是负数。这时可以比较经营利润率和[[free-cash-flow|自由现金流]]占收入的比例。

# invested capital

A retailer buys goods for 1 million yuan. It pays 0.40 million yuan on delivery. The supplier lets it pay the remaining 0.60 million yuan next month without charging interest. While the goods are still in stock and the balance remains unpaid, the retailer has 0.40 million yuan tied up in this inventory, net of supplier credit.

Does this purchase tie up another 0.40 million yuan in the business as a whole? If the retailer pays from existing operating cash, the decline in cash exactly offsets the net amount tied up in inventory. To measure the capital tied up in the entire business, subtract non-interest-bearing operating liabilities from total operating assets. The result is **invested capital** (IC).

## Definition

For a nonfinancial company, let $A_o$ and $L_o$ be the book values of operating assets and non-interest-bearing operating liabilities on the same consolidated balance sheet. We define **invested capital** as
$$
\mathrm{IC}=A_o-L_o.
$$

Operating assets include cash needed for day-to-day operations, [[accounts-receivable|accounts receivable]], [[inventory|inventory]], net property, plant and equipment, and goodwill. Non-interest-bearing operating liabilities include [[accounts-payable|trade payables]], [[deferred-revenue|deferred revenue]] and accrued payroll. [[working-capital|Net operating working capital]] is the difference between current operating assets and current non-interest-bearing operating liabilities.

We treat leases as financing. If a retailer leases its premises, the [[lease-accounting|right-of-use asset]] is an operating asset. The corresponding lease liability counts as debt and is excluded from $L_o$.

## Examples

At year-end, the goods are still in stock and the remaining 0.60 million yuan is not yet due. In addition to the 1 million yuan in inventory, the retailer has 0.85 million yuan in other current operating assets and 1.55 million yuan in long-term operating assets. Other non-interest-bearing operating liabilities total 0.35 million yuan and are all due within a year. In millions of yuan, the calculation is
$$
\begin{aligned}
A_o&=1.00+0.85+1.55=3.40,\\
L_o&=0.60+0.35=0.95,\\
\mathrm{IC}&=3.40-0.95=2.45.
\end{aligned}
$$

Now consider how the retailer finances its business. At year-end, it has 1.15 million yuan in debt, including lease liabilities, and 1.95 million yuan in equity. It also holds 0.65 million yuan in securities unrelated to operations. How much of the retailer’s debt and equity finances its operations?

![In millions of yuan, operating assets of 3.40 less operating liabilities of 0.95 leave 0.90 in net operating working capital and 1.55 in long-term operating assets. Debt of 1.15 and equity of 1.95 total 3.10. Subtracting nonoperating assets of 0.65 leaves 2.45.](#fig-1)
*Amounts in millions of yuan. All non-interest-bearing operating liabilities in this example are current, so we deduct them in full from current operating assets. The shaded portions below the dashed line represent the same 2.45 million yuan of invested capital.*

On the left, we deduct 0.95 million yuan because suppliers and other operating creditors already provide that much interest-free credit. On the right, we deduct 0.65 million yuan because the retailer has invested it in securities unrelated to operations.

## Properties

**Reconciling the two calculations.** Why do different deductions leave the same amount? The answer follows from the balance sheet identity. In addition to operating assets and non-interest-bearing operating liabilities, suppose the balance sheet contains only nonoperating assets $A_n$, debt $D$ and equity $E$. All amounts are consolidated book values at the same date, with [[noncontrolling-interest|noncontrolling interests]] included in equity. Then
$$
\begin{aligned}
A_o+A_n&=L_o+D+E,\\
A_o-L_o&=D+E-A_n.
\end{aligned}
$$
The second line lets us calculate invested capital from the sources of funding. For the retailer, in millions of yuan,
$$
\mathrm{IC}=1.15+1.95-0.65=2.45.
$$

**Operating cash needs.** We subtracted the value of the retailer’s securities. Should we also subtract the cash it needs to pay employees and suppliers?

Some measures deduct all cash and marketable securities from debt plus equity. Here we count the cash needed to run the business as an operating asset. We treat only unrestricted cash in excess of those needs as a nonoperating asset, alongside the securities in the example. We add these nonoperating assets back when [[enterprise-value-bridge|converting enterprise value to equity value]].

**Customer advances.** Suppliers may let the retailer pay later. Customers can also pay before the retailer delivers the goods. Since the retailer still owes the customer the goods, it records a non-interest-bearing operating liability. Does invested capital fall?

If the retailer needs the entire advance for day-to-day operations, operating assets and operating liabilities rise by the same amount. Invested capital stays unchanged.

Suppose the retailer uses the entire advance to repay a bank loan instead. Operating assets return to their level before the retailer received the advance, but the retailer still owes the customer the goods. The advance remains an operating liability, so invested capital falls by the amount of the advance, all else equal.

Some companies receive payment in advance for services they provide over time. Costco Wholesale (`COST`) recognizes membership fees net of refunds evenly over the one-year membership period. As of August 31, 2025, `COST` had USD 2.854 billion in deferred membership fees.

A booking platform may also have to pass some of the cash on to other businesses. As of December 31, 2025, Booking Holdings (`BKNG`) reported USD 5.270 billion in deferred merchant bookings. The balance included amounts it expected to pay to hotels and other providers as well as the commissions, margins and fees that `BKNG` expected to earn.

**Changes in invested capital and reinvestment.** Does a fall in invested capital mean the firm recovered cash? Suppose the only change in invested capital during the year came from a [[goodwill-and-impairment|goodwill impairment]] of 0.10 million yuan. The write-down reduced both goodwill and invested capital by 0.10 million yuan without generating any cash. When estimating net reinvestment from changes in invested capital, also check how acquisitions and currency translation affected the balances.

## Connections

**ROIC and construction in progress.** The retailer’s 2.45 million yuan is a year-end balance. To calculate annual [[roic|return on invested capital]] (ROIC), we use average invested capital for the year, $\overline{\mathrm{IC}}$, as the denominator. The numerator is the year’s [[nopat|net operating profit after tax]] (NOPAT) from the same operations.
$$
\mathrm{ROIC}=\frac{\mathrm{NOPAT}}{\overline{\mathrm{IC}}}.
$$
An investment can tie up capital well before it generates earnings. A chipmaker building a wafer fabrication plant, for example, pays for buildings and equipment during construction. The new plant can contribute to operating profit only once production starts.

Company-wide ROIC includes construction in progress in the denominator. To compare mature production lines alone, exclude the effects of construction projects from both earnings and capital.

**Small or negative invested capital.** Consider the retailer again. If trade payables, customer advances and other non-interest-bearing operating liabilities nearly match operating assets throughout the year, average invested capital will be close to zero. Small changes in that denominator can cause large swings in ROIC. ROIC is undefined if the denominator is zero. If average invested capital is negative, even a positive net operating profit after tax produces a negative ROIC. In such cases, operating margin and [[free-cash-flow|free cash flow]] as a share of revenue are useful comparisons.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=1cm,y=1.55cm, >=Stealth, every node/.style={font=\small,align=center}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{neutral}{HTML}{505858}
  \filldraw[draw=sea, fill=sea!10] (0,0) rectangle (3.5,1.55);
  \node at (1.75,.775) {长期经营资产\\$155$};
  \filldraw[draw=sea, fill=sea!22] (0,1.55) rectangle (3.5,2.45);
  \node[text=sea] at (1.75,2) {经营性净营运资本\\$90$};
  \filldraw[draw=black!55,dashed,fill=black!4] (0,2.45) rectangle (3.5,3.4);
  \node[text=neutral] at (1.75,2.925) {无息经营负债\\$-95$};
  \node[above] at (1.75,3.45) {经营资产 $340$};

  \filldraw[draw=sea,fill=sea!15] (5.5,0) rectangle (9,2.45);
  \node[text=sea] at (7.25,1.24) {债务与权益中\\用于经营的部分\\$245$};
  \node[above] at (7.25,3.16) {债务和权益\\$115+195=310$};
  \filldraw[draw=black!55,dashed,fill=black!4] (5.5,2.45) rectangle (9,3.10);
  \node[text=neutral] at (7.25,2.775) {非经营资产\\[-1pt]$-65$};
  \draw[dotted,black!45] (3.5,0)--(5.5,0);
  \draw[dashed,sea] (3.5,2.45)--(5.5,2.45);

  \draw[<->,sea,thick] (4.5,.02) -- (4.5,2.43);
  \node[fill=white,text=sea] at (4.5,1.225) {$\mathrm{IC}$\\$245$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=1cm,y=1.55cm, >=Stealth, every node/.style={font=\small,align=center}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{neutral}{HTML}{505858}
  \filldraw[draw=sea, fill=sea!10] (0,0) rectangle (3.5,1.55);
  \node at (1.75,.775) {Long-term\\[-1pt]operating assets\\$1.55$};
  \filldraw[draw=sea, fill=sea!22] (0,1.55) rectangle (3.5,2.45);
  \node[text=sea] at (1.75,2) {Net operating\\[-1pt]working capital\\$0.90$};
  \filldraw[draw=black!55,dashed,fill=black!4] (0,2.45) rectangle (3.5,3.4);
  \node[text=neutral] at (1.75,2.925) {Operating liabilities\\$-0.95$};
  \node[above] at (1.75,3.45) {Operating assets $3.40$};

  \filldraw[draw=sea,fill=sea!15] (5.5,0) rectangle (9,2.45);
  \node[text=sea] at (7.25,1.24) {Debt and equity\\used in operations\\$2.45$};
  \node[above] at (7.25,3.16) {Debt and equity\\$1.15+1.95=3.10$};
  \filldraw[draw=black!55,dashed,fill=black!4] (5.5,2.45) rectangle (9,3.10);
  \node[text=neutral] at (7.25,2.775) {Nonoperating assets\\[-1pt]$-0.65$};
  \draw[dotted,black!45] (3.5,0)--(5.5,0);
  \draw[dashed,sea] (3.5,2.45)--(5.5,2.45);

  \draw[<->,sea,thick] (4.5,.02) -- (4.5,2.43);
  \node[fill=white,text=sea] at (4.5,1.225) {$\mathrm{IC}$\\$2.45$};
\end{tikzpicture}
```

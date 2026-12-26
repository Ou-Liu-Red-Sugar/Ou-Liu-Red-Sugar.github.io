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

[[references]]
author = "Costco Wholesale Corporation"
title = "Fiscal 2025 Form 10-K"
url = "https://www.sec.gov/Archives/edgar/data/909832/000090983225000101/cost-20250831.htm"
lang = "en"
locators = [
  { locator = "Consolidated Balance Sheets · Deferred membership fees" },
]

[[references]]
author = "Booking Holdings Inc."
title = "2025 Form 10-K"
url = "https://www.sec.gov/Archives/edgar/data/1075531/000107553126000009/bkng-20251231.htm"
lang = "en"
locators = [
  { locator = "Consolidated Balance Sheets · Deferred merchant bookings" },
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

一家商店购入 100 万元的货物，当场付了 40 万元，另外 60 万元下月再付，供应商不收利息。货还没卖出去，商店账上就有 100 万元的存货和 60 万元的应付账款。扣除供应商提供的信用，这批货暂时只占用 40 万元资金。

把商店的其他经营资产和无息经营负债也算进来，就能知道整家商店的经营占用了多少资金。这个净额就是**投入资本**（invested capital，IC）。

## 定义

对非金融企业，记同一报告日合并资产负债表上经营资产的账面价值为 $A_o$，无息经营负债的账面价值为 $L_o$。本条将**投入资本**定义为
$$
\mathrm{IC}=A_o-L_o.
$$

经营资产包括周转所需的现金、[[accounts-receivable|应收账款]]、[[inventory|存货]]、固定资产净额和商誉等。无息经营负债包括[[accounts-payable|应付账款]]、[[deferred-revenue|递延收入]]和应付职工薪酬等。两者的流动部分相减，得到经营性[[working-capital|净营运资本]]。

本条把租赁视作融资。商店租用店面时，店面的[[lease-accounting|使用权资产]]计入经营资产，相应的租赁负债归入债务，不计入 $L_o$。

## 例子

假设这家商店到年末还没卖出这批货，60 万元的货款也还没到期。除这批货外，商店还有 85 万元流动经营资产和 155 万元长期经营资产。其他无息经营负债为 35 万元，也都在一年内到期。先看经营占用了多少资金。以下金额以万元计。
$$
\begin{aligned}A_o&=100+85+155=340,\\ L_o&=60+35=95,\\ \mathrm{IC}&=340-95=245.\end{aligned}
$$

换到资金来源一侧，商店有 115 万元债务（含租赁负债）和 195 万元股东权益。它还持有 65 万元与经营无关的证券。债务和权益合起来，有多少用于经营？

![金额以万元计。左侧经营资产 340，扣除无息经营负债 95，余下经营性净营运资本 90 和长期经营净资产 155。右侧债务 115 和权益 195 合计 310，扣除非经营资产 65。两侧实色部分等高，投入资本均为 245。](#fig-1)
*在左边，流动经营资产合计 185 万元，无息经营负债都在一年内到期。扣完这 95 万元，经营性净营运资本为 90 万元。两边实色部分等高。图中金额以万元计。*

从经营资产算起，要扣除供应商等提供的 95 万元无息信用。有了这笔信用，商店需要另筹的资金就少了 95 万元。从债务和权益算起，则要扣除投在证券上的 65 万元，因为商店经营没有用到这笔钱。

## 性质

**两种算法.** 为什么扣除的项目不同，余下的金额却一样？把资产负债表两边的项目分别列出来就能看清。除经营资产和无息经营负债外，假设表上只有非经营资产 $A_n$、债务 $D$ 和权益 $E$。各项都取同一报告日的合并账面值，权益包括少数股东权益。于是
$$
\begin{aligned}A_o+A_n&=L_o+D+E,\\ A_o-L_o&=D+E-A_n.\end{aligned}
$$
第二行的右边给出了按资金来源计算投入资本的办法。代入商店的账面金额（万元），得到
$$
\mathrm{IC}=115+195-65=245.
$$

**经营所需的现金.** 商店要留钱发工资、结货款，旺季前还得提前备货。若把这些钱和闲置现金一起从债务与权益之和中扣掉，就会低估投入资本。超出经营需要且可自由支配的现金，才和上例中的证券一样，列入非经营资产，在[[enterprise-value-bridge|从企业价值推算股权价值]]时加回来。

**客户预付款.** 供应商可以让商店晚些付款，顾客也可能在商家提供服务前就先付钱。商店收到了钱，还没有提供约定的服务，账上就多了一笔无息经营负债。投入资本怎样变化，还要看收到的钱用在哪里。若把这笔钱全留作经营所需的现金，经营资产和无息经营负债等额增加，投入资本不变。若用这笔钱偿还银行贷款，经营资产回到收款前的水平，无息经营负债却增加了，投入资本就会减少。

不同企业预收款项后，承担的义务也不一样。Costco Wholesale（`COST`）将扣除退款后的会员费在一年会员期内平均确认为收入。2025 年 8 月 31 日，合并资产负债表上尚未确认收入的会员费为 28.54 亿美元。Booking Holdings（`BKNG`）也会预收旅客的房款，但平台还要和酒店等服务商结算。2025 年 12 月 31 日，`BKNG` 账上的 Deferred merchant bookings 为 52.70 亿美元，其中既有预计应付给服务商的款项，也有平台预计能赚取的佣金、价差和手续费。两项余额的构成见各公司 2025 财年 Form 10-K 的相关附注。

**余额变动与再投资.** 期末投入资本减少，企业就一定收回了现金吗？假设全年只有一笔 10 万元的[[goodwill-and-impairment|商誉减值]]影响投入资本。商誉的账面价值减少了 10 万元，投入资本也就少了 10 万元。这笔减值并没有带来现金流入。用投入资本的变动估计净再投资时，还要查明并购、汇率折算等各自对余额的影响。

## 关联

**在建项目.** 看投入资本的回报，还要分清企业什么时候投入资金，什么时候开始取得收益。晶圆厂还在建设时，厂房和设备已经占用了资金，新增产能却要等到投产后才能贡献[[nopat|税后经营利润]]。算整家企业的[[roic|投入资本回报率]]时，分母包括在建工程。若只比较成熟产线的回报，就要同时剔除在建项目对利润和资本的影响。

**投入资本很少或为负.** 回到商店的例子。若应付账款和客户预付款等无息经营负债长期接近经营资产的账面价值，全年平均投入资本就接近零。这个分母稍有变动，回报率就可能大幅波动。若全年平均投入资本为负，即使税后经营利润为正，算出的回报率也是负数。这时可以比较经营利润率和[[free-cash-flow|自由现金流]]占收入的比例。

# invested capital

A retailer buys 1 million yuan of goods. It pays 400,000 yuan now and owes the supplier 600,000 yuan next month, interest free. While the goods remain unsold, the retailer carries 1 million yuan of inventory and a 600,000 yuan payable. After allowing for supplier credit, the goods tie up just 400,000 yuan of the retailer’s capital until it pays the balance.

Including the rest of the retailer’s operating assets and non-interest-bearing operating liabilities gives the net amount of capital tied up in the business. This is its **invested capital** (IC).

## Definition

For a nonfinancial company, let $A_o$ and $L_o$ be the book values of operating assets and non-interest-bearing operating liabilities on the same consolidated balance sheet. We define **invested capital** as
$$
\mathrm{IC}=A_o-L_o.
$$

Operating assets include cash needed for day-to-day operations, [[accounts-receivable|accounts receivable]], [[inventory|inventory]], net property, plant and equipment, and goodwill. Non-interest-bearing operating liabilities include [[accounts-payable|trade payables]], [[deferred-revenue|deferred revenue]] and accrued payroll. The difference between the current portions is [[working-capital|net operating working capital]].

We treat leases as financing. If a retailer leases its premises, the [[lease-accounting|right-of-use asset]] is an operating asset. The corresponding lease liability counts as debt and is excluded from $L_o$.

## Examples

Suppose the retailer still holds the goods at year-end and the 600,000 yuan payable is not yet due. It has another 850,000 yuan of current operating assets and 1.55 million yuan of long-term operating assets. Its other non-interest-bearing operating liabilities total 350,000 yuan and are all due within a year. We can now calculate the capital tied up in operations. Amounts in the formulas are in units of 10,000 yuan.
$$
\begin{aligned}A_o&=100+85+155=340,\\ L_o&=60+35=95,\\ \mathrm{IC}&=340-95=245.\end{aligned}
$$

Now consider the sources of funding. The retailer has 1.15 million yuan of debt, including lease liabilities, and 1.95 million yuan of equity. It also holds 650,000 yuan in securities unrelated to operations. How much of the debt and equity combined is invested in the business?

![In units of 10,000 yuan, operating assets of 340 less operating liabilities of 95 leave 90 in net operating working capital and 155 in net long-term operating assets. Debt of 115 and equity of 195 total 310. Subtracting nonoperating assets of 65 leaves 245. The solid bars show the same amount of invested capital.](#fig-1)
*On the left, current operating assets total 1.85 million yuan. All the operating liabilities are current, leaving 900,000 yuan of net operating working capital. The solid portions of the bars are equal in height. Amounts are in units of 10,000 yuan.*

Starting from operating assets, we deduct the 950,000 yuan of interest-free credit from suppliers and other operating creditors. The retailer does not need to raise that amount from lenders or shareholders. Starting from debt and equity, we deduct the 650,000 yuan invested in securities because it is not used in operations.

## Properties

**Reconciling the two calculations.** Why do different deductions leave the same amount? The answer follows from the balance sheet identity. In addition to operating assets and non-interest-bearing operating liabilities, suppose the balance sheet contains only nonoperating assets $A_n$, debt $D$ and equity $E$. All amounts are consolidated book values at the same date, with noncontrolling interests included in equity. Then
$$
\begin{aligned}A_o+A_n&=L_o+D+E,\\ A_o-L_o&=D+E-A_n.\end{aligned}
$$
The second line lets us calculate invested capital from the sources of funding. For the retailer, in units of 10,000 yuan,
$$
\mathrm{IC}=115+195-65=245.
$$

**Operating cash needs.** The retailer needs cash to meet payroll, pay suppliers and stock up before peak seasons. Subtracting all cash from debt plus equity would understate invested capital. Only unrestricted cash in excess of operating needs belongs with the securities in the example. We add these nonoperating assets back when [[enterprise-value-bridge|converting enterprise value to equity value]].

**Customer advances.** A supplier may let a retailer pay later. Customers, too, can provide operating credit by paying for services in advance. The retailer still owes the customer a service, so it records a non-interest-bearing operating liability. What happens to invested capital depends on how the retailer uses the cash. If it needs the full amount for day-to-day operations, operating cash and the liability increase by the same amount. Invested capital stays the same. If it uses the advance to repay a bank loan, operating assets return to their previous level while the new operating liability remains. Invested capital falls.

What the company owes in return for an advance varies by business. Costco Wholesale (`COST`) recognizes membership fees net of refunds evenly over the one-year membership period. At August 31, 2025, the consolidated balance sheet showed USD 2.854 billion of deferred membership fees. Booking Holdings (`BKNG`) also collects some payments up front, but it has to settle with hotels and other providers. At December 31, 2025, its USD 5.270 billion of deferred merchant bookings included both expected payments to providers and estimated future commissions, margins and fees for the platform. See the notes to each company’s consolidated financial statements in its fiscal 2025 Form 10-K.

**Balance changes and reinvestment.** Does a fall in invested capital mean the firm recovered cash? Suppose the only change during the year was a 100,000 yuan [[goodwill-and-impairment|goodwill impairment]]. The write-down reduced the book value of goodwill and hence invested capital by 100,000 yuan, but it generated no cash inflow. When estimating net reinvestment from changes in invested capital, also check how acquisitions and currency translation affected the balances.

## Connections

**Construction in progress.** An investment can tie up capital well before it generates earnings. A semiconductor manufacturer, for example, invests in buildings and equipment during construction. Only once production starts can the new plant contribute to [[nopat|net operating profit after tax]]. A company-wide [[roic|return on invested capital]] includes construction in progress in the denominator. To compare only mature production lines, exclude the effects of construction projects from both earnings and capital.

**Small or negative invested capital.** Consider the retailer again. If trade payables, customer advances and other non-interest-bearing operating liabilities nearly match operating assets throughout the year, average invested capital will be close to zero. Small changes in that denominator can cause large swings in ROIC. If average invested capital is negative, even a positive net operating profit after tax produces a negative ROIC. In such cases, operating margin and [[free-cash-flow|free cash flow]] as a share of revenue are useful comparisons.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=1cm,y=1.55cm, >=Stealth, every node/.style={font=\small,align=center}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{neutral}{HTML}{505858}
  \filldraw[draw=sea, fill=sea!10] (0,0) rectangle (3.5,1.55);
  \node at (1.75,.775) {长期经营净资产\\$155$};
  \filldraw[draw=sea, fill=sea!22] (0,1.55) rectangle (3.5,2.45);
  \node[text=sea] at (1.75,2) {经营性净营运资本\\$90$};
  \filldraw[draw=black!55,dashed,fill=black!4] (0,2.45) rectangle (3.5,3.4);
  \node[text=neutral] at (1.75,2.925) {无息经营负债\\$-95$};
  \node[above] at (1.75,3.45) {经营资产 $340$};

  \filldraw[draw=sea,fill=sea!15] (5.5,0) rectangle (9,2.45);
  \node[text=sea] at (7.25,1.24) {经营所占用的\\债务和权益\\$245$};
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
  \node at (1.75,.775) {Net long-term\\[-1pt]operating assets\\$155$};
  \filldraw[draw=sea, fill=sea!22] (0,1.55) rectangle (3.5,2.45);
  \node[text=sea] at (1.75,2) {Net operating\\[-1pt]working capital\\$90$};
  \filldraw[draw=black!55,dashed,fill=black!4] (0,2.45) rectangle (3.5,3.4);
  \node[text=neutral] at (1.75,2.925) {Operating liabilities\\$-95$};
  \node[above] at (1.75,3.45) {Operating assets $340$};

  \filldraw[draw=sea,fill=sea!15] (5.5,0) rectangle (9,2.45);
  \node[text=sea] at (7.25,1.24) {Debt and equity\\used in operations\\$245$};
  \node[above] at (7.25,3.16) {Debt and equity\\$115+195=310$};
  \filldraw[draw=black!55,dashed,fill=black!4] (5.5,2.45) rectangle (9,3.10);
  \node[text=neutral] at (7.25,2.775) {Nonoperating assets\\[-1pt]$-65$};
  \draw[dotted,black!45] (3.5,0)--(5.5,0);
  \draw[dashed,sea] (3.5,2.45)--(5.5,2.45);

  \draw[<->,sea,thick] (4.5,.02) -- (4.5,2.43);
  \node[fill=white,text=sea] at (4.5,1.225) {$\mathrm{IC}$\\$245$};
\end{tikzpicture}
```

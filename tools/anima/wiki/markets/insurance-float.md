+++
order = 9
catalog_order = 505
related = ["loss-reserves", "negative-working-capital", "wacc-and-discount-rate", "capital-allocation", "deferred-revenue", "yield-curve-and-duration"]
keywords = ["保险浮存金成本", "承保利润", "Combined Ratio", "CR", "保险浮存金", "费用率", "浮存金成本率"]
passages = [
  { url = "/zh/notebook/industry-insurance-float/#nb-n08-float", order = 222 },
  { url = "/fieldnotes/register/#PGR", order = 346 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/industry-insurance-float/"
zh = "NB-N08 · 保险业：浮存金、综合成本率与准备金"
en = "NB-N08 · Insurance Float, Combined Ratio and Reserves"

[[references]]
author = "Berkshire Hathaway Inc."
title = "2025 Form 10-K"
url = "https://www.berkshirehathaway.com/2025ar/202510-k.pdf"
lang = "en"
locators = [{ locator = "K-6, insurance float and its cost", page = 8 }, { locator = "K-35, underwriting earnings", page = 37 }, { locator = "K-36, GEICO", page = 38 }, { locator = "K-41, insurance float balances", page = 43 }, { locator = "K-75, Note 1(n), insurance premiums", page = 77 }, { locator = "K-87, Notes 15 and 16, premiums and claims", page = 89 }, { locator = "K-88, changes in estimates for prior accident years", page = 90 }]

[[references]]
author = "Donegal Group Inc."
title = "Form 10-Q for the quarter ended September 30, 2026"
url = "https://www.sec.gov/Archives/edgar/data/800457/000114036126042098/ef20080536_10q.htm"
lang = "en"
locators = [{ locator = "Management’s Discussion and Analysis, Statutory Combined Ratio" }]
+++

# 保险浮存金与综合成本率

假设车主一次交清了一年的保费。保费已经到账，保险公司还要为车主提供一年的保障。倘若在保险期内出了事故，赔款可能到明年才付清。承保业务在这段时间里给保险公司提供了一笔可以投资的资金，这就是**保险浮存金**。

保险公司为使用这笔钱付出了多少代价？先把投资收益放在一边，看承保本身是否赚钱。按本文采用的口径，财险公司的赔付率和费用率都以净已赚保费为分母。两者相加得到的**综合成本率**表示每一元净已赚保费要承担多少赔款和费用。有了净已赚保费和这个比率，就能算出承保盈亏，再与年平均浮存金相比。

## 定义

::: definition [保险浮存金] {#def-float}
**保险浮存金**是保险公司通过承保业务取得、在履行赔付等合同义务前可供投资的资金净额。浮存金是某一时点的余额，通常根据保险合同负债扣除应收保费等相关资产估算。
:::

::: definition [综合成本率] {#def-combined-ratio}
财险的**综合成本率**（combined ratio，CR）是赔付率和费用率之和。有些公司还单列并计入保单持有人红利率。这里假设没有这类红利，两项比率都按净已赚保费计算。

对承保未来事故的普通财险保单，已赚保费是本期已提供的保障所对应的保费。设一年的净已赚保费为 $P>0$。计算时，在直接承保的保费中加上从其他保险公司分入的保费，再减去分出给其他保险公司的保费。三项都只取本年已赚的部分。

以 $L$ 表示本年已发生的赔款及理赔费用扣除再保险摊回后的净额，以 $E$ 表示取得保单、管理业务等承保费用。两项比率之和为

$$
\mathrm{CR}=\frac{L}{P}+\frac{E}{P}.
$$
:::

::: definition [浮存金成本率] {#def-cost-of-float}
设 $U$ 为保险业务一年的税前承保利润，亏损记为负数，不含投资收益。记同一范围内的年平均浮存金为 $\bar F>0$。按承保盈亏估算的年度**浮存金成本率**为

$$
c_{\mathrm{float}}=-\frac{U}{\bar F}.
$$
:::

## 例子

**承保亏损与浮存金成本.**

假设甲、乙两家财险公司今年的净已赚保费各为 100 亿元，已发生赔款及理赔费用各为 80 亿元，承保费用各为 22 亿元。两家的综合成本率都是 $102\%$。按上述口径，以亿元计，两家的税前承保利润均为

$$
\begin{aligned}
U&=P-L-E=P(1-\mathrm{CR})\\
&=100(1-1.02)=-2.
\end{aligned}
$$

两家公司在承保上都亏了 2 亿元，甲的年平均浮存金是 50 亿元，乙的却有 200 亿元。分摊到每一元浮存金上，两家各承担了多少亏损？

![甲、乙各亏 2 亿元。甲的年平均浮存金为 50 亿元，成本率 4%。乙的年平均浮存金为 200 亿元，成本率 1%。](#fig-1)
*两家公司的承保亏损占净已赚保费的比例相同。乙的年平均浮存金是甲的四倍，浮存金成本率只有甲的四分之一。*

**费用率的分母.** 上例能从综合成本率和净已赚保费直接算出承保亏损，是因为赔付率和费用率的分母相同。实际披露中，费用率有时用净签单保费计算。以跨年的一年期车险为例，签单时记下的是整张保单的保费，计入当年已赚保费的只有当年提供保障所对应的部分。

美国财险公司 Donegal Group（`DGICA`、`DGICB`）披露的法定综合成本率有三项。赔付率和保单持有人红利率按净已赚保费计算，费用率按净签单保费计算。法定口径下，分子中的费用也可能与上例不同。

回到甲公司。为了单看分母的影响，假设其余条件不变，只把费用率的分母换成 110 亿元净签单保费。两项比率之和为

$$
\frac{80}{100}+\frac{22}{110}=100\%.
$$

甲的承保业务仍亏了 2 亿元。只看这个 $100\%$，无法判断承保业务是否收支相抵。

## 性质

**Berkshire Hathaway 的浮存金.**

估算浮存金成本率时，还得看承保盈亏和浮存金涵盖的是不是同一批业务。Berkshire Hathaway（`BRK.A`、`BRK.B`）在 2025 年报中合并披露各项保险业务的浮存金。

BRK 计入的主要负债有未付赔款及理赔费用、未赚保费以及寿险、年金和健康险负债。未付赔款中也包括追溯再保险合同的赔款负债，这类合同承保的是已经发生的事故。计算浮存金时，BRK 扣除了应收保费、应收再保险款、递延保单获取成本和追溯再保险递延费用等。以应收保费为例，这笔钱还没到账，公司还不能拿来投资。

2025 年，BRK 的保险业务合计取得税前承保利润 94.6 亿美元。我们用年初和年末浮存金的均值估算全年平均余额，再估算浮存金成本率。金额以亿美元计。

$$
\begin{aligned}
\bar F&\approx\frac{1\,710+1\,760}{2}=1\,735,\\
c_{\mathrm{float}}&\approx-\frac{94.6}{1\,735}\approx-5.45\%.
\end{aligned}
$$

成本率为负，表示还没算投资收益，承保本身就赚了钱。旗下车险公司 GEICO 当年的综合成本率为 $84.7\%$，只反映 GEICO 的承保结果。若要估计 GEICO 的浮存金成本率，还得有 GEICO 自己的平均浮存金。

## 关联

**赔款估计与付款日.**

车险保单到期时，保险期内发生的事故可能还有赔款未付。保险公司按预计还需支付的金额计提[[loss-reserves|赔款准备金]]，确认为负债。如果后来发现低估了赔款，补提的金额会增加重估当期的赔款费用。把赔案按事故发生的年份分组，再比较各组历次估计，就能看出今年的修订涉及哪些事故年度。

BRK 年报附注 16 列出了财险赔款负债的变动。与计算集团浮存金时不同，这张表没有计入追溯再保险合同负债。表中的已发生额和已付额都扣除了再保险摊回。

2025 年，BRK 对往年事故最终赔款及理赔费用的估计净下调了 18.54 亿美元，因而减少了当年的赔款费用。同一年，BRK 为往年事故实际支付的赔款及理赔费用净额达 277.09 亿美元。支付已经计提的赔款时，相应的负债随之减少，不能再把这笔款项计入当年的费用。

一场巨灾还可能让许多赔款集中到期。即使全年承保盈利，保险公司也得看手头有多少现金、债券何时到期，以及有多少再保险摊回款能在付款前到账。

# insurance float and combined ratio

Suppose a driver pays a full year’s premium up front. The insurer has the cash but still owes a year of coverage. If the driver has an accident during that year, the insurer might not settle the claim until the following year. Funds that underwriting makes available for investment in the meantime are called **insurance float**.

What does it cost the insurer to use these funds? Set aside investment income and look at underwriting alone. In the property and casualty example below, the loss and expense ratios both use net premiums earned as their denominator. Their sum, the **combined ratio**, measures claims and expenses per unit of net premium earned. We can use it with net premiums earned to calculate the underwriting profit or loss, then compare that result with average float for the year.

## Definition

::: definition [Insurance float] {#def-float}
**Insurance float** is the net amount of money that underwriting makes available to an insurer for investment pending payment of claims and other contractual obligations. It is a balance at a point in time, typically estimated by deducting related assets such as premiums receivable from insurance liabilities.
:::

::: definition [Combined ratio] {#def-combined-ratio}
A property and casualty insurer’s **combined ratio** (CR) is the sum of its loss and expense ratios. Some insurers also include a policyholder dividend ratio. Here we assume no such dividends and use net premiums earned as the denominator of both ratios.

For a typical policy covering future events, premiums earned are the premiums attributable to coverage provided during the period. Let $P>0$ be net premiums earned for the year. This includes premiums earned on policies written directly and on reinsurance assumed, less the earned portion of premiums ceded to reinsurers.

Let $L$ be losses and loss adjustment expenses incurred during the year, net of reinsurance recoveries, and $E$ be underwriting expenses such as acquisition and administrative costs. On this basis,

$$
\mathrm{CR}=\frac{L}{P}+\frac{E}{P}.
$$
:::

::: definition [Cost of float] {#def-cost-of-float}
Let $U$ be annual pretax underwriting profit, excluding investment income, with a loss recorded as a negative amount. Let $\bar F>0$ denote average float for the same business over the same year. We estimate the annual **cost of float** as a percentage of average float.

$$
c_{\mathrm{float}}=-\frac{U}{\bar F}.
$$
:::

## Examples

**Underwriting losses and the cost of float.**

Suppose insurers A and B each report CNY 10 billion in net premiums earned for the year. Each incurs CNY 8 billion in losses and loss adjustment expenses and CNY 2.2 billion in underwriting expenses. Both have a combined ratio of $102\%$. With both ratios based on net premiums earned, each insurer’s pretax underwriting result in billions of yuan is

$$
\begin{aligned}
U&=P-L-E=P(1-\mathrm{CR})\\
&=10(1-1.02)=-0.2.
\end{aligned}
$$

Each insurer loses CNY 200 million on underwriting, but average float is CNY 5 billion for A and CNY 20 billion for B. How much does each insurer lose per yuan of float?

![Each insurer loses CNY 200 million on underwriting. A’s CNY 5 billion of average float costs 4%, while B’s CNY 20 billion costs 1%.](#fig-1)
*The underwriting loss is the same fraction of net premiums earned for both insurers. With four times as much average float, B incurs only a quarter of A’s cost per yuan of float.*

**The expense ratio denominator.** We could calculate the underwriting loss from net premiums earned and the combined ratio because both components used the same denominator. Some insurers base the expense ratio on net premiums written. Consider a one-year auto policy that spans two calendar years. The insurer writes the full premium in the first year but earns only the part corresponding to that year’s coverage.

The statutory combined ratio reported by U.S. insurer Donegal Group (`DGICA`, `DGICB`) has three components. The loss and policyholder dividend ratios use net premiums earned. The expense ratio uses net premiums written. Statutory accounting can also change which expenses enter the numerator.

To isolate the effect of the denominator, return to insurer A. Suppose we change only the denominator of A’s expense ratio to CNY 11 billion of net premiums written. The two ratios now add up to

$$
\frac{8}{10}+\frac{2.2}{11}=100\%.
$$

A still lost CNY 200 million on underwriting. The $100\%$ figure alone cannot tell us whether underwriting broke even.

## Properties

**Berkshire Hathaway’s insurance float.**

To estimate the cost of float from an annual report, we need underwriting results and float for the same operations. Berkshire Hathaway (`BRK.A`, `BRK.B`) reports float for its insurance operations as a whole.

BRK’s 2025 calculation includes unpaid losses and loss adjustment expenses, unearned premiums, and life, annuity and health benefit liabilities. Unpaid losses include liabilities under retroactive reinsurance contracts, which cover events that have already occurred. Deductions include premiums and reinsurance receivables, deferred policy acquisition costs and deferred charges on retroactive reinsurance. Premiums receivable have yet to provide cash to invest.

BRK reported USD 9.46 billion of pretax underwriting profit across its insurance operations in 2025. We use the mean of the opening and closing balances to estimate average float and its annual cost. Amounts are in billions of U.S. dollars.

$$
\begin{aligned}
\bar F&\approx\frac{171+176}{2}=173.5,\\
c_{\mathrm{float}}&\approx-\frac{9.46}{173.5}\approx-5.45\%.
\end{aligned}
$$

The cost is negative because underwriting earned a profit even before investment income. The $84.7\%$ combined ratio reported by GEICO, BRK’s auto insurer, covers GEICO alone. Estimating GEICO’s cost of float would also require its own average float.

## Connections

**Claim estimates and payment dates.**

An auto policy can expire while a claim from the coverage period is still open. The insurer records a liability, called a [[loss-reserves|loss reserve]], for the amount it still expects to pay. If the estimate proves too low, the increase in reserves raises incurred losses in the period of revision. Comparing successive estimates by accident year shows which years account for the revision.

Note 16 of BRK’s annual report tracks changes in property and casualty claim liabilities. Unlike the group’s float calculation, this table excludes liabilities under retroactive reinsurance contracts. Both incurred and paid amounts are net of reinsurance recoveries.

In 2025, BRK revised its estimate of ultimate losses and loss adjustment expenses for prior accident years downward by a net USD 1.854 billion, reducing that year’s incurred losses. Net payments for those same accident years totaled USD 27.709 billion in 2025. Paying a claim that has already been reserved for reduces the liability without creating a second expense.

A catastrophe can leave many claims payable at once. Even in a profitable underwriting year, an insurer needs to know how much cash is available, when bonds mature and when reinsurance recoveries will arrive.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={font=\footnotesize},line cap=round]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (0,3.3) {年平均浮存金（亿元）};
  \node[anchor=east] at (8.25,3.3) {年成本率};
  \draw[black!30] (0,2.95)--(8.25,2.95);
  \node[anchor=west] at (0,2.34) {甲};
  \node[anchor=west] at (0,1.15) {乙};
  \fill[sea!86] (0.7,2.10) rectangle (1.875,2.58);
  \fill[sea!86] (0.7,0.91) rectangle (5.40,1.39);
  \node[white] at (1.2875,2.34) {$50$};
  \node[white] at (4.81,1.15) {$200$};
  \draw[black!35] (5.88,0.60)--(5.88,2.95);
  \node[text=rust] at (7.06,2.34) {$\dfrac{2}{50}=4\%$};
  \node[text=rust] at (7.06,1.15) {$\dfrac{2}{200}=1\%$};
  \node[anchor=west] at (0,0.22) {两家公司本年各亏损 2 亿元（承保业务）};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={font=\footnotesize},line cap=round]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (0,3.3) {Average float (CNY billions)};
  \node[anchor=east] at (8.25,3.3) {Annual cost};
  \draw[black!30] (0,2.95)--(8.25,2.95);
  \node[anchor=west] at (0,2.34) {A};
  \node[anchor=west] at (0,1.15) {B};
  \fill[sea!86] (0.7,2.10) rectangle (1.875,2.58);
  \fill[sea!86] (0.7,0.91) rectangle (5.40,1.39);
  \node[white] at (1.2875,2.34) {$5$};
  \node[white] at (4.81,1.15) {$20$};
  \draw[black!35] (5.88,0.60)--(5.88,2.95);
  \node[text=rust] at (7.06,2.34) {$\dfrac{0.2}{5}=4\%$};
  \node[text=rust] at (7.06,1.15) {$\dfrac{0.2}{20}=1\%$};
  \node[anchor=west] at (0,0.22) {Underwriting loss of CNY 0.2 billion each};
\end{tikzpicture}
```

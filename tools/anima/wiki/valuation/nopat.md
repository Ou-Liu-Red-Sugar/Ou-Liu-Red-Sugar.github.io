+++
order = 26
catalog_order = 540
related = ["roic", "invested-capital", "free-cash-flow", "ebit"]
aliases = ["NOPAT", "税后营业利润", "net operating profit after taxes"]
keywords = ["利息税盾", "经济增加值", "EVA", "interest tax shield"]
passages = [
  { url = "/zh/notebook/capital-allocation-incentives-per-share/#nb-e07-roic", order = 152 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/capital-allocation-incentives-per-share/"
zh = "NB-E07 · 资本配置、激励与每股结果"
en = "NB-E07 · Capital Allocation and Per-Share Outcomes"

[[references]]
author = "IFRS Foundation"
title = "IAS 12 Income Taxes"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ias-12-income-taxes/"
lang = "en"
locators = [
  { locator = "Paragraphs 5–6, tax expense and deferred tax" },
]

[[references]]
author = "Australian Accounting Standards Board"
title = "AASB 112 Income Taxes"
url = "https://standards.aasb.gov.au/node/3301"
lang = "en"
locators = [
  { locator = "Definitions, paragraphs 5–6, current tax and deferred tax" },
]

[[references]]
author = "Aswath Damodaran"
title = "Measuring Earnings"
url = "https://pages.stern.nyu.edu/~adamodar/pdfiles/valn2ed/ch9.pdf"
lang = "en"
locators = [
  { page = 14, locator = "Chapter 9, operating leases and depreciation" },
]

[[references]]
author = "Aswath Damodaran"
title = "From Earnings to Cash Flows"
url = "https://pages.stern.nyu.edu/~adamodar/pdfiles/valn2ed/ch10.pdf"
lang = "en"
locators = [
  { page = 7, locator = "Chapter 10, The Effect of Net Operating Losses" },
]

[[references]]
author = "Aswath Damodaran"
title = "Economic Value Added"
url = "https://pages.stern.nyu.edu/adamodar/New_Home_Page/invfables/eva.htm"
lang = "en"
locators = [
  { locator = "Definition and measurement of capital invested" },
]
+++

# 税后经营利润

甲、乙两家制造商的营业利润相同，只有乙借了钱。利息支出降低了乙的税前利润。假设乙有足够的应纳税所得额，利息又可以在当年税前全额扣除，乙的所得税费用也会随之减少。要比较两家企业经营所得扣税后还剩多少，把利息全加回乙的净利润就够了吗？

只加回利息，乙的利润里还留着借款带来的节税收益。我们可以假设两家公司都没有借款，按各自的经营利润重算所得税费用。扣除这笔费用后剩下的就是**税后经营利润**（NOPAT）。

## 定义

对非金融企业，记尚未扣除融资费用和所得税的经营利润为 $P$。若从[[ebit|息税前利润]]（EBIT）出发，要先剔除非经营性损益。估算经常性利润时，还可按需要调整一次性项目。

记这笔经营利润应负担的所得税费用为 $T_o$，计税时不扣除利息。本文按权责发生制计算，**税后经营利润**为
$$
\mathrm{NOPAT}=P-T_o.
$$

## 例子

假设两家制造商一年的营业利润都是 200 M 美元，所得税率均为 $25\%$。乙当年的利息费用为 60 M 美元，可以在当年税前全额扣除。两家公司都没有其他损益。假设税法和会计对收入和费用的确认时间与金额也相同。以下金额以 M 美元计，两家当年的净利润分别为
$$
\begin{aligned}
\text{甲}\quad&200(1-25\%)=150,\\
\text{乙}\quad&(200-60)(1-25\%)=105.
\end{aligned}
$$
若把利息全部加回乙的净利润，就得到 $105+60=165$。两家的营业利润明明相同，为什么算出来乙比甲多了 15 M 美元？假设乙的经营状况不变，比较一下它有借款和没有借款时的所得税费用。

![金额以 M 美元计。若乙不借款，税前利润从 140 增至 200，所得税费用从 35 增至 50，税后利润从 105 增至 150。](#fig-1)
*乙不借款，就不用付利息，税前利润会增加。少了一笔可以在税前扣除的利息，所得税费用也会增加。*

图中所得税费用增加的 15 M 美元，正是乙原来靠利息抵税省下的金额。从净利润算起，加回利息后还要扣掉这笔节税收益。这样算出的税后经营利润就和甲的一样了。
$$
\begin{aligned}
\mathrm{NOPAT}&=105+60-15\\
&=200(1-25\%)=150.
\end{aligned}
$$

也可以直接从经营利润算起。设经营利润适用的税率为 $\tau$。若 $T_o=\tau P$，则
$$
\mathrm{NOPAT}=P(1-\tau).
$$
这个税率未必等于公司的有效税率。公司的有效税率是利润表上所得税费用与税前利润的比率，还可能受非经营性损益的影响。

## 性质

**利息税盾.** 乙因利息抵税而节省的 15 M 美元称为利息税盾。估值时，这笔收益算在哪里？用税后债务成本计算[[wacc-and-discount-rate|加权平均资本成本]]（WACC）时，折现率已经反映了利息税盾。再把同一笔收益计入企业自由现金流，就会重复计算。如果利息扣除受限或须递延到以后年度，税盾的价值还取决于能扣多少、何时能扣。

**经营所得税.** 从利润表上的所得税费用推算 $T_o$ 时，先剔除非经营性损益和其他调整项目对所得税费用的影响，利息留到最后单独处理。由于利息抵税降低了报表上的所得税费用，这一步要把节税额加回去。以乙为例，金额以 M 美元计，调整后的所得税费用为
$$
T_o=35+15=50.
$$

为什么不直接用企业当年缴纳的所得税？本文按权责发生制计算利润。按《国际会计准则第 12 号——所得税》（IAS 12），所得税费用包括当期所得税和递延所得税。确认费用和实际缴税可能发生在不同年度。

企业扭亏后，可以按税法规定用以前年度结转的亏损抵减当年的应纳税所得额。估值时，可以按预计能抵扣的金额和年份，把节税收益计入相应年度的现金流。若单独估算这笔收益的现值，就要从预测现金流中剔除它。两种算法都已计入这项节税收益，不能再加上对应的递延所得税资产。

**租赁.** 要排除融资对经营利润的影响，还得看报表怎样列示[[lease-accounting|租赁费用]]。如果报表在计算营业利润时扣除了整笔租赁费用，而分析时把租赁视作融资，就要先加回这笔费用，再扣除使用权资产的折旧。若报表已将折旧与利息分列，营业利润中只扣了折旧，利润就无须再调。计算投入资本时，资产一侧计入使用权资产，资金来源一侧计入租赁负债。

## 关联

**回报率与经济增加值.** 计算第 $t$ 年的[[roic|投入资本回报率]]（ROIC）时，本文把全年的税后经营利润与平均[[invested-capital|投入资本]] $\overline{\mathrm{IC}}_t$ 相比。
$$
\mathrm{ROIC}_t=\frac{\mathrm{NOPAT}_t}{\overline{\mathrm{IC}}_t}.
$$

扣掉资本成本后还剩多少利润？计算经济增加值（EVA）时，本文以期初投入资本 $\mathrm{IC}_{t-1}$ 为基数，按当年的加权平均资本成本 $\mathrm{WACC}_t$ 计算这笔费用。
$$
\begin{aligned}
\mathrm{EVA}_t&=\mathrm{NOPAT}_t\\
&\quad-\mathrm{WACC}_t\times\mathrm{IC}_{t-1}.
\end{aligned}
$$
这里的资本成本按期初投入资本计算，前面的 ROIC 却用年内平均投入资本作分母。两个余额不同时，$(\mathrm{ROIC}_t-\mathrm{WACC}_t)\mathrm{IC}_{t-1}$ 一般不等于 EVA。

**再投资后的现金流.** 企业再投资后还有多少现金？税后经营利润中扣除的是当年确认的经营所得税费用 $T_{o,t}$。计算现金流时，要把这笔费用换成现金支付额 $T^c_{o,t}$，即假如没有利息抵税，企业当年会为经营业务缴纳的所得税。

假设其余调整只有净再投资额 $R_t$，包括扣除折旧摊销后的资本开支和经营性净营运资本的增量。此时，[[free-cash-flow|企业自由现金流]]（FCFF）为
$$
\begin{aligned}
\mathrm{FCFF}_t&=\mathrm{NOPAT}_t\\
&\quad+T_{o,t}-T^c_{o,t}-R_t.
\end{aligned}
$$
所得税已按现金收付调整，计算营运资本变动时要排除所得税项目，也无须再单独加回递延所得税费用。

# net operating profit after tax

Manufacturers A and B earn the same operating profit, but only B has borrowed money. Interest reduces B’s pretax profit. If B can deduct all the interest that year and has enough taxable income to use the deduction, its income tax expense falls too. To compare what each business earns from operations after tax, is it enough to add the full interest expense back to B’s net income?

Adding back interest alone leaves the tax benefit of borrowing in B’s earnings. We can instead calculate the tax each company would incur on its operating profit if neither borrowed. What remains after that tax is **net operating profit after tax** (NOPAT).

## Definition

For a nonfinancial business, let $P$ be pretax operating profit before financing costs. When starting from [[ebit|earnings before interest and taxes]] (EBIT), exclude nonoperating gains and losses. To estimate recurring earnings, adjust for one-time items as needed.

Let $T_o$ be the income tax expense attributable to that same profit without deducting interest. On this accrual basis,
$$
\mathrm{NOPAT}=P-T_o.
$$

## Examples

Suppose A and B each report operating profit of USD 200 million for the year. The income tax rate is $25\%$ for both. B’s interest expense of USD 60 million is fully deductible that year. Neither firm has other gains or losses. Each firm recognizes income and expenses in the same amounts and at the same times for tax and financial reporting purposes. Net income, in millions of US dollars, is
$$
\begin{aligned}
\text{A}\quad&200(1-25\%)=150,\\
\text{B}\quad&(200-60)(1-25\%)=105.
\end{aligned}
$$
Adding all the interest back to B’s net income gives $105+60=165$. Why does B appear to earn USD 15 million more than A? Hold B’s operations constant and compare its tax expense with and without borrowing.

![Amounts in millions of US dollars. Without borrowing, B's pretax profit rises from 140 to 200 and income tax expense from 35 to 50. After-tax profit rises from 105 to 150.](#fig-1)
*Without borrowing, B would pay no interest, so its pretax profit would rise. Losing the interest deduction would also raise its income tax expense.*

The USD 15 million increase in tax expense shows how much B saved by deducting interest. When we start from net income, we need to subtract that tax saving after adding back the interest. This gives B the same NOPAT as A.
$$
\begin{aligned}
\mathrm{NOPAT}&=105+60-15\\
&=200(1-25\%)=150.
\end{aligned}
$$

We can also start from operating profit. Let $\tau$ be the tax rate that applies to it. If $T_o=\tau P$, then
$$
\mathrm{NOPAT}=P(1-\tau).
$$
This rate can differ from the company’s overall effective tax rate, the ratio of reported income tax expense to pretax income. Nonoperating gains and losses can affect that ratio.

## Properties

**Interest tax shield.** The USD 15 million B saves by deducting interest is its interest tax shield. Where does that benefit enter a valuation? If we use an after-tax cost of debt to calculate the [[wacc-and-discount-rate|weighted average cost of capital]] (WACC), the discount rate already reflects the tax shield. Including the same saving in free cash flow to the firm would count it twice. If deductions are limited or deferred, the value of the shield depends on how much the firm can deduct and when.

**Operating taxes.** To estimate $T_o$ from reported income tax expense, first strip out the tax effects of nonoperating gains and losses and any other earnings adjustments apart from interest. Since the interest deduction reduced reported tax expense, add that tax saving back. For B, in millions of US dollars,
$$
T_o=35+15=50.
$$

Why use tax expense instead of the income taxes paid during the year? We measure NOPAT on an accrual basis. Under IAS 12, income tax expense includes both current and deferred tax. The expense and the cash payment can fall in different periods.

Past tax losses may reduce cash taxes after a company returns to profitability. In a valuation, forecast the savings in the years the company expects to use the losses. Alternatively, value those savings separately and leave them out of forecast cash flows. Either treatment already captures that benefit, so do not add the same deferred tax asset again.

**Leases.** Suppose a single [[lease-accounting|lease expense]] reduced operating profit. To treat the lease as financing, reverse that expense and deduct depreciation on the right-of-use asset. Include the asset in invested capital and the lease liability in financing. If depreciation and interest are already separate and only depreciation reduced operating profit, no further earnings adjustment is needed.

## Connections

**Return on capital and economic value added.** To measure [[roic|return on invested capital]] (ROIC) for year $t$, we compare NOPAT for that year with average [[invested-capital|invested capital]] $\overline{\mathrm{IC}}_t$.
$$
\mathrm{ROIC}_t=\frac{\mathrm{NOPAT}_t}{\overline{\mathrm{IC}}_t}.
$$

How much profit remains after a charge for capital? To calculate economic value added (EVA), we apply the year’s weighted average cost of capital $\mathrm{WACC}_t$ to opening invested capital $\mathrm{IC}_{t-1}$.
$$
\begin{aligned}
\mathrm{EVA}_t&=\mathrm{NOPAT}_t\\
&\quad-\mathrm{WACC}_t\times\mathrm{IC}_{t-1}.
\end{aligned}
$$
ROIC here uses average invested capital, while the capital charge uses opening invested capital. When those balances differ, $(\mathrm{ROIC}_t-\mathrm{WACC}_t)\mathrm{IC}_{t-1}$ generally differs from EVA.

**Cash flow after reinvestment.** How much cash is left after reinvestment? To calculate cash flow, replace the operating tax expense $T_{o,t}$ with $T^c_{o,t}$, the cash taxes the business would have paid on its operations that year without the interest deduction.

Net reinvestment $R_t$ consists of capital spending less depreciation and amortization, plus the change in net operating working capital. Assume this is the only other adjustment. Then [[free-cash-flow|free cash flow to the firm]] (FCFF) is
$$
\begin{aligned}
\mathrm{FCFF}_t&=\mathrm{NOPAT}_t\\
&\quad+T_{o,t}-T^c_{o,t}-R_t.
\end{aligned}
$$
The adjustment to cash taxes already accounts for the timing of income tax payments. Exclude income tax balances from working capital and omit any separate add-back of deferred tax expense.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=1cm,y=1cm,>=Stealth,every node/.style={font=\large,inner sep=1pt}]
  \definecolor{sea}{HTML}{126453}
  \definecolor{rust}{HTML}{9D422C}
  \node[anchor=west,font=\normalsize,text=black!70] at (0,4.28) {M 美元};
  \node at (3.76,4.28) {乙的报表};
  \node at (8.02,4.28) {假设乙不借款};
  \draw[black!50] (0,3.86)--(9.42,3.86);
  \node[anchor=west] at (.05,3.18) {税前利润};
  \node at (3.76,3.18) {$140$};
  \node at (8.02,3.18) {$200$};
  \draw[->,sea,thick] (4.4,3.18) --node[above=1pt,text=sea] {$+60$} (7.36,3.18);
  \node[anchor=west] at (.05,1.87) {所得税费用};
  \node at (3.76,1.87) {$35$};
  \node at (8.02,1.87) {$50$};
  \draw[->,rust,thick] (4.4,1.87) --node[above=1pt,text=rust] {$+15$} (7.36,1.87);
  \node at (3.76,2.52) {$-$};
  \node at (8.02,2.52) {$-$};
  \fill[sea!7] (0,0) rectangle (9.42,1.14);
  \draw[black!50] (0,1.14)--(9.42,1.14);
  \node[anchor=west] at (.05,.49) {税后利润};
  \node at (3.76,.49) {$105$};
  \node[text=sea] at (8.02,.49) {$150$};
  \draw[->,sea,thick] (4.4,.49) --node[above=1pt,text=sea] {$+45$} (7.36,.49);
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=1cm,y=1cm,>=Stealth,every node/.style={font=\large,inner sep=1pt}]
  \definecolor{sea}{HTML}{126453}
  \definecolor{rust}{HTML}{9D422C}
  \node[anchor=west,font=\normalsize,text=black!70] at (0,4.28) {USD millions};
  \node at (3.76,4.28) {As reported};
  \node at (8.02,4.28) {No borrowing};
  \draw[black!50] (0,3.86)--(9.42,3.86);
  \node[anchor=west] at (.05,3.18) {Pretax profit};
  \node at (3.76,3.18) {$140$};
  \node at (8.02,3.18) {$200$};
  \draw[->,sea,thick] (4.4,3.18) --node[above=1pt,text=sea] {$+60$} (7.36,3.18);
  \node[anchor=west] at (.05,1.87) {Income tax};
  \node at (3.76,1.87) {$35$};
  \node at (8.02,1.87) {$50$};
  \draw[->,rust,thick] (4.4,1.87) --node[above=1pt,text=rust] {$+15$} (7.36,1.87);
  \node at (3.76,2.52) {$-$};
  \node at (8.02,2.52) {$-$};
  \fill[sea!7] (0,0) rectangle (9.42,1.14);
  \draw[black!50] (0,1.14)--(9.42,1.14);
  \node[anchor=west] at (.05,.49) {After tax};
  \node at (3.76,.49) {$105$};
  \node[text=sea] at (8.02,.49) {$150$};
  \draw[->,sea,thick] (4.4,.49) --node[above=1pt,text=sea] {$+45$} (7.36,.49);
\end{tikzpicture}
```

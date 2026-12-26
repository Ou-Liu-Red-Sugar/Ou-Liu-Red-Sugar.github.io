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

甲、乙两家制造商的营业利润相同，只有乙借了钱。利息费用会减少乙的税前利润。如果利息能在当期税前扣除，乙还可能少缴所得税。要比较两家企业的经营表现，能直接把全部利息加回乙的净利润吗？

若乙少缴了税，只加回利息就会把这笔节税收益留在乙的利润里。**税后经营利润**（NOPAT）衡量经营业务扣除所得税后赚了多少。计算时，要同时剔除利息费用和相应的节税收益。

## 定义

设一家非金融企业扣除融资费用前的税前经营利润为 $P$。从[[ebit|息税前利润]]出发，要剔除非经营性损益。若要估算经常性利润，还可按需要调整一次性项目。

记这笔经营利润应负担的所得税费用为 $T_o$，计税时不扣除利息。本文按权责发生制计算，**税后经营利润**为
$$
\mathrm{NOPAT}=P-T_o.
$$
若适用于这笔经营利润的所得税率为 $\tau$，则
$$
\mathrm{NOPAT}=P(1-\tau).
$$

## 例子

假设两家制造商一年的营业利润都是 200 M 美元，所得税率均为 $25\%$。乙当年的利息费用为 60 M 美元，可以在当年税前全额扣除。两家都没有其他损益，税法与会计对收入和费用的确认金额、时间也完全相同。以下金额以 M 美元计，甲的净利润是 $200(1-25\%)=150$。

乙的净利润是 $(200-60)(1-25\%)=105$。若直接加回全部利息，就得到 $105+60=165$，比甲多出 15。要看这 15 从哪里来，可以比较乙借款和不借款时的所得税费用。

![金额以 M 美元计。若乙不借款，税前利润从 140 增至 200，所得税费用从 35 增至 50，税后利润从 105 增至 150。](#fig-1)
*不借钱，乙可以省下利息，但也少了一笔税前扣除。两项合起来，税后利润只增加 45 M 美元。*

若乙没有借款，所得税费用就会多出 15。直接加回全部利息时，多算的正是这笔节税收益。扣除它以后，结果与直接按营业利润计税相同。
$$
\begin{aligned}
\mathrm{NOPAT}&=105+60-15\\
&=200(1-25\%)=150.
\end{aligned}
$$

## 性质

**利息税盾.** 利息带来的这笔节税收益，在估值时算在哪里？若用税后债务成本计算[[wacc-and-discount-rate|加权平均资本成本]]（WACC），折现率已经反映了利息税盾，再把同一笔节税收益计入经营现金流就会重复。若利息扣除受限或要递延到以后年度，税盾的价值还取决于能扣多少、何时能扣。

**经营所得税.** 从利润表上的所得税费用估算 $T_o$ 时，先剔除非经营性损益和其他已调整项目对税费的影响，再加回利息抵税使所得税费用减少的金额。

为什么不直接加回当年少缴的税款？按《国际会计准则第 12 号——所得税》（IAS 12），所得税费用包括当期所得税和递延所得税。企业确认税费和实际缴税的时间可能不同，利息抵税使所得税费用减少的金额也就未必等于当年少缴的税款。

企业扭亏后，以前年度可结转的税务亏损可能抵减应纳税所得额。估值时，可以按预计能抵扣的金额和年份，把节税收益计入相应年度的现金流。若单独估算这笔收益的现值，就要从预测现金流中剔除它。两种算法都已经计入了这项好处，不能再把对应的递延所得税资产加一次。

**租赁.** 若报表把一整笔[[lease-accounting|租赁费用]]列作经营费用，分析时改按融资处理，就要把原费用加回营业利润，再扣除使用权资产的折旧。投入资本中相应计入使用权资产，融资额中计入租赁负债。若报表已将折旧与利息分列，营业利润中只扣了折旧，利润就无须再调。

## 关联

计算第 $t$ 年的[[roic|投入资本回报率]]时，这里取全年平均[[invested-capital|投入资本]] $\overline{\mathrm{IC}}_t$。若要看扣除资本成本后还剩多少利润，可以计算经济增加值（EVA）。本例用当年的加权平均资本成本 $\mathrm{WACC}_t$ 和期初投入资本 $\mathrm{IC}_{t-1}$ 计算资本成本的金额。
$$
\begin{aligned}
\mathrm{ROIC}_t&=\frac{\mathrm{NOPAT}_t}{\overline{\mathrm{IC}}_t},\\
\mathrm{EVA}_t&=\mathrm{NOPAT}_t\\
&\quad-\mathrm{WACC}_t\times\mathrm{IC}_{t-1}.
\end{aligned}
$$
完成再投资后还剩多少现金？$\mathrm{NOPAT}_t$ 扣除的是按权责发生制确认的所得税费用。要从利润转到现金流，先估算没有利息抵税时企业当年为经营业务实际缴纳的所得税，再用这个金额替换原来的所得税费用。记调整后的利润为 $N_t$。

假设其余调整只涉及净再投资额 $R_t$，其中包括扣除折旧摊销后的资本开支和经营性营运资本增量。所得税已经单独调整，计算营运资本变动时就要排除所得税项目。此时，[[free-cash-flow|企业自由现金流]]为
$$
\mathrm{FCFF}_t=N_t-R_t.
$$

# net operating profit after tax

Manufacturers A and B earn the same operating profit. Only B has borrowed money. Interest reduces its pretax profit and, if deductible against taxable income, can also reduce its tax bill. Can we compare the two businesses by adding the full interest expense back to B's net income?

If B gets a tax benefit from the deduction, adding back interest alone leaves that benefit in earnings. **Net operating profit after tax** (NOPAT) measures what the operations earn after tax with both the cost of borrowing and the associated tax benefit removed.

## Definition

For a nonfinancial business, let $P$ be pretax operating profit before financing costs. Starting from [[ebit|EBIT]], exclude nonoperating gains and losses. To estimate recurring earnings, adjust for one-time items as needed.

Let $T_o$ be the income tax expense attributable to that same profit without deducting interest. On this accrual basis,
$$
\mathrm{NOPAT}=P-T_o.
$$
If an operating tax rate $\tau$ applies to that profit,
$$
\mathrm{NOPAT}=P(1-\tau).
$$

## Examples

Suppose A and B each earn USD 200 million of operating profit in a year. Both face a $25\%$ income tax rate. B's interest expense of USD 60 million is fully deductible that year. Neither firm has other gains or losses. For each firm, the timing and amounts of income and expenses are the same for tax and accounting purposes. In millions of US dollars, A's net income is $200(1-25\%)=150$.

B reports net income of $(200-60)(1-25\%)=105$. Adding back all the interest gives $105+60=165$, USD 15 million more than A earned. To see where the difference comes from, compare B's income tax expense with and without borrowing.

![Amounts in millions of US dollars. Without borrowing, B's pretax profit rises from 140 to 200 and income tax expense from 35 to 50. After-tax profit rises from 105 to 150.](#fig-1)
*Without borrowing, B would pay no interest but lose the tax deduction. Its after-tax profit would rise by only USD 45 million.*

Without the interest deduction, B's income tax expense would be USD 15 million higher. Subtracting that tax saving when we add back the interest gives the same result as taxing operating profit directly.
$$
\begin{aligned}
\mathrm{NOPAT}&=105+60-15\\
&=200(1-25\%)=150.
\end{aligned}
$$

## Properties

**Interest tax shield.** Where does the interest tax shield enter a valuation? When the [[wacc-and-discount-rate|weighted average cost of capital]] (WACC) uses an after-tax cost of debt that already reflects the interest tax shield, including the same saving in operating cash flows would count it twice. If deductions are limited or deferred, the value of the shield depends on when and how much the firm can use.

**Operating taxes.** To estimate $T_o$ from reported income tax expense, remove the tax effects of items excluded from operating profit. Then add back the amount by which the interest deduction reduced tax expense.

Why not add back the cash tax saving for the year? Under IAS 12, income tax expense includes both current and deferred tax. The expense and the cash payment can fall in different periods, so the reduction in tax expense need not equal the cash tax saving for that year.

Past tax losses may reduce cash taxes after a company returns to profitability. In a valuation, forecast the savings in the years the company expects to use the losses. Alternatively, value those savings separately and leave them out of forecast cash flows. Either treatment already captures that benefit, so do not add the same deferred tax asset again.

**Leases.** Suppose a single [[lease-accounting|lease expense]] reduced operating profit. To treat the lease as financing, reverse that expense and deduct depreciation on the right-of-use asset. Include the asset in invested capital and the lease liability in financing. If depreciation and interest are already separate and only depreciation reduced operating profit, no further earnings adjustment is needed.

## Connections

To measure [[roic|return on invested capital]] for year $t$, use average [[invested-capital|invested capital]] $\overline{\mathrm{IC}}_t$. Economic value added (EVA) measures how much profit remains after a charge for capital. Here the charge is based on the year's weighted average cost of capital $\mathrm{WACC}_t$ and opening invested capital $\mathrm{IC}_{t-1}$.
$$
\begin{aligned}
\mathrm{ROIC}_t&=\frac{\mathrm{NOPAT}_t}{\overline{\mathrm{IC}}_t},\\
\mathrm{EVA}_t&=\mathrm{NOPAT}_t\\
&\quad-\mathrm{WACC}_t\times\mathrm{IC}_{t-1}.
\end{aligned}
$$
How much cash remains after reinvestment? The tax expense in $\mathrm{NOPAT}_t$ is an accrual. Replace it with the cash taxes the business would have paid on operating profit that year without the interest deduction. Call the result $N_t$.

Assume the only other adjustment is net reinvestment $R_t$, comprising capital spending net of depreciation and amortization plus the change in operating working capital. Exclude income tax balances from working capital because the cash tax adjustment already accounts for them. Then [[free-cash-flow|free cash flow to the firm]] is
$$
\mathrm{FCFF}_t=N_t-R_t.
$$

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

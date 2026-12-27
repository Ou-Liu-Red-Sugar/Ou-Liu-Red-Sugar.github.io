+++
order = 11
catalog_order = 494
related = ["roic", "free-cash-flow", "capital-allocation", "terminal-value", "capex-maintenance-vs-growth"]
aliases = ["再投资率", "净再投资率", "reinvestment rate", "net reinvestment rate"]
keywords = ["内生增长", "organic growth", "RONIC", "净再投资额"]
passages = [
  { url = "/zh/notebook/capital-allocation-incentives-per-share/#nb-e07-roiic", order = 153 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/revenue-growth-expectations/"
zh = "NB-D02 · 收入增长与市场预期"
en = "NB-D02 · Revenue Growth and Expectations"

[[sources]]
collection = "notebook"
url = "/zh/notebook/capital-allocation-incentives-per-share/"
zh = "NB-E07 · 资本配置、激励与每股结果"
en = "NB-E07 · Capital Allocation and Per-Share Outcomes"

[[references]]
author = "Aswath Damodaran"
title = "Investment Valuation, 3rd ed., ch. 11, Estimating Growth"
url = "https://pages.stern.nyu.edu/~adamodar/pdfiles/val3ed/c11.pdf"
lang = "en"
locators = [
  { page = 21, locator = "Reinvestment Rate" },
  { page = 24, locator = "Marginal and Average Returns on Capital" },
]

[[references]]
author = "Aswath Damodaran"
title = "Research and Development Expenses: Implications for Profitability Measurement and Valuation"
url = "https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/R_D.pdf"
lang = "en"
locators = [
  { page = 16, locator = "The Effect on Cash Flows" },
  { page = 17, locator = "The Effects on Expected Growth" },
]
+++

# 再投资率与内生增长

甲、乙两家连锁企业今年的税后经营利润都是 100 万元。甲开新店的回报率比乙高，明年利润就一定增长得更快吗？

假设老店明年赚得和今年一样，两家企业都靠自己开新店增加利润。要比较利润的增速，还得看两家今年各投了多少钱。如果今年的净再投资都用来开新店，开店的净投入占今年税后经营利润的比例，就是各自的**再投资率**。

## 定义

记企业第 $t$ 年用于经营的净再投资额为 $I_t$，当年[[nopat|税后经营利润]]（NOPAT）为 $N_t$。当 $N_t>0$ 时，**再投资率**（也称净再投资率）为
$$
b_t=\frac{I_t}{N_t}.
$$
这里用税后经营利润的增长衡量企业的**内生增长**，计算时剔除收购带来的利润。老店提价和自己开新店都可能带来内生增长。即使借钱开新店，新增利润也来自企业自身的经营。

开新店既要添置设备，又要备货。设备支出计入[[capex-maintenance-vs-growth|资本开支]] $\mathrm{CapEx}_t$，备货占用的资金则计入经营性[[working-capital|净营运资本]]。记当年经营性净营运资本的增加额为 $\Delta\mathrm{NWC}_t$。

假设企业只投资于长期经营资产和经营性净营运资本，除[[depreciation-amortization|折旧与摊销]] $\mathrm{D\&A}_t$ 外没有其他非现金调整，则当年的净再投资额为
$$
I_t=\mathrm{CapEx}_t-\mathrm{D\&A}_t+\Delta \mathrm{NWC}_t.
$$

## 例子

假设一家连锁企业在年末为即将开业的新店备货，2 万元的货物已经到店，还没卖出。如果供应商允许下月付款且不收利息，存货和应付账款就会同时增加 2 万元，经营性净营运资本不变。

如果企业改用超额现金当场付清，存货同样增加 2 万元，应付账款却没有增加。由于这笔付款没有动用日常周转所需的现金，经营性净营运资本就增加了 2 万元。

在后一种情形下，备货占用的 2 万元就计入了当年的净再投资额。这笔投入会怎样影响企业今年的现金流？

计算税后经营利润时扣除的是经营所得税费用。假设不考虑利息抵税时，企业当年为经营业务缴纳的所得税恰好等于这笔费用。若无其他调整，当年的[[free-cash-flow|企业自由现金流]]（FCFF）为
$$
\mathrm{FCFF}_t=N_t-I_t=N_t(1-b_t).
$$

回到甲、乙两家企业。今年年末，甲开新店的净投入为 10 万元，乙为 80 万元，都已包括备货占用的资金。以各自 100 万元的税后经营利润计算，两家的再投资率分别为 $10\%$ 和 $80\%$。

两家的新店都在明年初开业。用新店开业第一年的税后经营利润与开店投入相比，甲的回报率为 $35\%$，乙为 $25\%$。明年哪家企业的新店合计能赚得更多？

![金额为万元。甲今年从 100 万元利润中再投 10，企业自由现金流为 90，新店明年赚 3.5。乙再投 80，企业自由现金流为 20，新店明年赚 20。](#fig-1)
*图中金额以万元计。每根横条代表一家企业今年的税后经营利润。箭头上的新店回报率只适用于橙色部分，也就是年末投入新店的资金。*

乙的新店合计赚得更多。虽然甲每投入 1 元能赚到更多利润，乙的投入却是甲的八倍。由于老店的利润不变，新店明年赚的钱就是全公司增加的利润。两家企业的税后经营利润增长率分别为
$$
\begin{aligned}
g_{\text{甲}}&=\frac{3.5}{100}=3.5\%,\\
g_{\text{乙}}&=\frac{20}{100}=20\%.
\end{aligned}
$$
乙明年的利润增长得更快，今年能留下的企业自由现金流却只有 20 万元，比甲少 70 万元。

如果乙今年的净投入超过当年的税后经营利润呢？例如，投入 130 万元时，再投资率为 $130\%$，企业自由现金流为 $100-130=-30$ 万元。乙可以动用现金储备，也可以另行融资来补这笔缺口。

## 性质

**新店与老店.** 记新店开业第一年的税后经营利润与上年末开店投入之比为 $R$。若第 $t$ 年的净再投资都在年末投入新店，且老店利润不变，新店贡献的税后经营利润 $RI_t$ 就是第 $t+1$ 年全公司的利润增量。因此，次年利润的增长率为
$$
\begin{aligned}
g_{t+1}&=\frac{N_{t+1}-N_t}{N_t}\\
&=\frac{RI_t}{N_t}=Rb_t.
\end{aligned}
$$

如果老店也多赚了钱呢？仍按图中的金额算，乙今年投入 80 万元，明年新店能赚 20 万元。现在假设乙的老店靠提价多赚 5 万元，无须追加投资。

全公司的利润增长率 $g$ 和[[roic|增量投入资本回报率]]（ROIIC）都要计入老店多赚的 5 万元。若只看新店的回报率 $R$，就只计新店赚的 20 万元。下式金额以万元计。
$$
\begin{aligned}
g&=\frac{20+5}{100}=25\%,\\
\mathrm{ROIIC}&=\frac{20+5}{80}=31.25\%,\\
R&=\frac{20}{80}=25\%.
\end{aligned}
$$
公司利润增长率和新店回报率恰好都是 $25\%$，前者以公司今年的利润为基数，后者以开店投入为基数。

**并购与研发.** 若乙直接收购别家门店，计算投资回报时，分子计入收购带来的利润，分母就应计入相应的收购成本。若只考察内生增长，则应从利润增量和净再投资额中分别剔除这两项。

把研发支出视作长期投资时，也要同时调整利润和再投资额。例如，一家企业把研发支出全部计入当期费用，我们可以把其中预计能在多年内带来收益的部分改作投资。记当年改作投资的研发支出为 $E_t$，研发资产当年的摊销额为 $A_t^{\mathrm{RD}}$。原来的 $\mathrm{D\&A}_t$ 未包含这笔研发摊销。

这项重分类只用于分析。假设经营所得税费用和实际缴纳的所得税都沿用调整前的金额。改作投资的那部分研发支出，原来已经从利润中扣除。现在把它加回，同时扣除当年的研发摊销。调整后的税后经营利润和净再投资额分别为
$$
\begin{aligned}
N'_t&=N_t+E_t-A_t^{\mathrm{RD}},\\
I'_t&=I_t+E_t-A_t^{\mathrm{RD}}.
\end{aligned}
$$
税后经营利润和净再投资额的调整金额相同，两者的差额不变，因此当年的企业自由现金流也不变。

## 关联

估算[[terminal-value|终值]]时，可以把开店的问题倒过来想。要让利润每年都按同一速度增长，企业每年得把当年税后经营利润的多大比例投回经营？

假设原有业务的利润不变，增长全靠年末的净再投资。每年新增的投资都从次年起持续带来稳定的税后经营利润，新增资本回报率（RONIC）为 $R>0$。由 $g=Rb$ 可知，要维持年增长率 $g$，需要的再投资率为
$$
b=\frac{g}{R}.
$$
同样要增长 $3\%$，若新增资本回报率为 $15\%$，只需再投两成利润。若回报率降到 $6\%$，就得再投一半，能留下的企业自由现金流也从利润的八成降到五成。即使再投资率保持不变，利润逐年增长，所需投入的金额也会随之增加。

# reinvestment rate and organic growth

Two retail chains, A and B, each earn 1 million yuan in net operating profit after tax this year. A earns a higher return on new stores. Does that mean its profit will grow faster next year?

Suppose existing stores earn as much next year as they do this year. Both chains expand by opening their own stores, and all net reinvestment goes into these openings. Profit growth then depends on how much each chain invests as well as what it earns per yuan invested. Here, the **reinvestment rate** is each chain’s net investment in new stores as a share of this year’s after-tax operating profit.

## Definition

Let $I_t$ be net reinvestment in operations in year $t$ and $N_t$ the year’s [[nopat|net operating profit after tax]] (NOPAT). For $N_t>0$, the **reinvestment rate**, also called the net reinvestment rate, is
$$
b_t=\frac{I_t}{N_t}.
$$
Here **organic growth** means growth in NOPAT excluding the contribution of acquisitions. Both higher prices at existing stores and new stores opened by the company can generate organic growth. Financing a new store with debt does not change how its earnings are classified.

Opening a store requires both equipment and inventory. Equipment purchases are part of [[capex-maintenance-vs-growth|capital expenditures]] $\mathrm{CapEx}_t$. Funds tied up in inventory count toward net operating [[working-capital|working capital]]. Let $\Delta\mathrm{NWC}_t$ be the increase in net operating working capital during the year.

If the business invests only in long-term operating assets and working capital, and [[depreciation-amortization|depreciation and amortization]] ($\mathrm{D\&A}_t$) are the only noncash adjustments, net reinvestment is
$$
I_t=\mathrm{CapEx}_t-\mathrm{D\&A}_t+\Delta \mathrm{NWC}_t.
$$

## Examples

Suppose a chain takes delivery of 20,000 yuan worth of inventory at year-end, before a new store opens. If the supplier lets the chain pay next month without charging interest, inventory and accounts payable both rise by 20,000 yuan. Net operating working capital stays the same.

Suppose instead that the chain pays immediately out of excess cash. Inventory rises by the same amount, but accounts payable and the cash needed for day-to-day operations are unchanged. Net operating working capital rises by 20,000 yuan.

In the second case, the 20,000 yuan tied up in inventory is part of net reinvestment for the year. How does this affect the cash the business generates?

Assume that cash taxes on operations, calculated without the interest deduction, equal the operating tax expense used to calculate NOPAT. If there are no other adjustments, [[free-cash-flow|free cash flow to the firm]] (FCFF) for the year is
$$
\mathrm{FCFF}_t=N_t-I_t=N_t(1-b_t).
$$

At year-end, A invests 100,000 yuan in new stores and B invests 800,000 yuan. Both figures include any working capital tied up in inventory. With NOPAT of 1 million yuan each, A reinvests $10\%$ and B reinvests $80\%$.

The new stores open at the start of next year. Their first year’s NOPAT amounts to $35\%$ of the initial investment for A and $25\%$ for B. Which chain will earn more in total from its new stores next year?

![Amounts in thousands of yuan. A reinvests 100 and has 900 in FCFF. Its new stores earn 35 next year. B reinvests 800 and has 200 in FCFF. Its new stores earn 200 next year.](#fig-1)
*Amounts are in thousands of yuan. Each bar represents one chain’s NOPAT this year. The return on each arrow applies only to the amount in orange, invested in new stores at year-end.*

A earns more per yuan invested, but B invests eight times as much and earns more in total from its new stores. Profits at existing stores are unchanged, so the new stores account for the entire increase in NOPAT. Using the figures in the chart, we get the following growth rates for each chain’s NOPAT.
$$
\begin{aligned}
g_A&=\frac{35}{1{,}000}=3.5\%,\\
g_B&=\frac{200}{1{,}000}=20\%.
\end{aligned}
$$
B’s profit grows faster next year, but it generates only 200,000 yuan in FCFF this year, 700,000 yuan less than A.

What if B reinvests more than this year’s NOPAT? Investing 1.3 million yuan would raise its reinvestment rate to $130\%$. In thousands of yuan, FCFF would be $1{,}000-1{,}300=-300$. B could draw on cash reserves or raise funds to cover the 300,000 yuan shortfall.

## Properties

**New and existing stores.** Let $R$ be the new stores’ first-year NOPAT per yuan invested at the end of the previous year. Suppose all net reinvestment in year $t$ goes into new stores at year-end and existing stores earn the same profit in both years. The increase in company-wide NOPAT in year $t+1$ is then $RI_t$. The growth rate is
$$
\begin{aligned}
g_{t+1}&=\frac{N_{t+1}-N_t}{N_t}\\
&=\frac{RI_t}{N_t}=Rb_t.
\end{aligned}
$$

What if profits at existing stores also rise? Return to B’s investment of 800,000 yuan in the chart. The new stores will earn 200,000 yuan next year. Suppose higher prices at existing stores add another 50,000 yuan without requiring more capital.

Both the company-wide profit growth rate $g$ and the [[roic|return on incremental invested capital]] (ROIIC) include the extra profit from the existing stores. For the return $R$ on new stores alone, we count only the earnings of those stores. The amounts below are in thousands of yuan.
$$
\begin{aligned}
g&=\frac{200+50}{1{,}000}=25\%,\\
\mathrm{ROIIC}&=\frac{200+50}{800}=31.25\%,\\
R&=\frac{200}{800}=25\%.
\end{aligned}
$$
The two $25\%$ figures have different bases. Profit growth is measured against this year’s NOPAT, and the return on new stores against the investment in those stores.

**Acquisitions and R&D.** Suppose B acquires stores from another chain. If the calculation includes the acquired stores’ earnings, the investment base should include the corresponding acquisition cost. To isolate organic growth, remove the acquisition’s contribution to both profit growth and net reinvestment.

If a firm expenses all its research and development (R&D) costs, an analyst may treat the part expected to generate benefits over several years as a long-term investment. Let $E_t$ be the spending reclassified in year $t$ and $A_t^{\mathrm{RD}}$ the estimated amortization of the R&D asset that year. The original $\mathrm{D\&A}_t$ excludes this amortization.

This reclassification is for analysis only. We leave operating tax expense and cash taxes unchanged. Since the company has already deducted the reclassified spending as an expense, we add it back and deduct the year’s R&D amortization. Adjusted NOPAT and net reinvestment are
$$
\begin{aligned}
N'_t&=N_t+E_t-A_t^{\mathrm{RD}},\\
I'_t&=I_t+E_t-A_t^{\mathrm{RD}}.
\end{aligned}
$$
The two adjustments cancel out when we calculate FCFF, leaving cash flow for the year unchanged.

## Connections

In a [[terminal-value|terminal value]] calculation we often ask the reverse question. What fraction of each year’s NOPAT must the company reinvest to sustain a given growth rate?

Assume earnings from existing operations remain unchanged. All growth comes from net reinvestment at year-end. Each year’s investment generates a constant annual addition to NOPAT starting the following year, at a stable return on new invested capital (RONIC) of $R>0$. Since $g=Rb$, the required reinvestment rate is
$$
b=\frac{g}{R}.
$$
To grow at $3\%$ a year, the firm must reinvest a fifth of NOPAT at a $15\%$ return. At a $6\%$ return, it must reinvest half. The share of NOPAT left as FCFF falls from $80\%$ to $50\%$. Even if the reinvestment rate stays constant, the amount invested each year rises as NOPAT grows.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=1cm,y=1cm,>=Stealth,every node/.style={font=\large,inner sep=1pt}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node at (5.05,2.32) {本年开店投入与次年利润（万元）};
  \filldraw[sea,fill=sea!12] (0,0.89) rectangle (0.48,1.21);
  \node[right] at (0.57,1.05) {今年的 FCFF};
  \filldraw[rust,fill=rust!22] (3.4,0.89) rectangle (3.88,1.21);
  \node[right] at (3.96,1.05) {年末投入};
  \node[align=center] at (9.58,1.25) {次年新店\\税后经营利润};
  \foreach \name/\y/\f/\amt/\i/\ret/\inc in {甲/0/6.3/90/10/35/3.5,乙/-1.56/1.4/20/80/25/20}{
    \node[left] at (-0.04,\y) {\name};
    \filldraw[draw=sea,fill=sea!12] (0,\y-0.42) rectangle (\f,\y+0.42);
    \filldraw[draw=rust,fill=rust!22] (\f,\y-0.42) rectangle (7,\y+0.42);
    \node[text=sea] at (\f/2,\y) {$\amt$};
    \node[text=rust] at (3.5+\f/2,\y) {$\i$};
    \draw[->,rust,thick] (7.1,\y)--(9.03,\y) node[midway,above=1pt] {$\times\ret\%$};
    \node at (9.58,\y) {$\inc$};
  }
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=1cm,y=1cm,>=Stealth,every node/.style={font=\large,inner sep=1pt}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node at (5.05,2.32) {Year $t$ investment (thousands of yuan)};
  \filldraw[sea,fill=sea!12] (0,0.89) rectangle (0.48,1.21);
  \node[right] at (0.57,1.05) {FCFF};
  \filldraw[rust,fill=rust!22] (3.4,0.89) rectangle (3.88,1.21);
  \node[right] at (3.96,1.05) {Reinvestment};
  \node[align=center] at (9.58,1.25) {New stores'\\NOPAT in $t+1$};
  \foreach \name/\y/\f/\amt/\i/\ret/\inc in {A/0/6.3/900/100/35/35,B/-1.56/1.4/200/800/25/200}{
    \node[left] at (-0.04,\y) {\name};
    \filldraw[draw=sea,fill=sea!12] (0,\y-0.42) rectangle (\f,\y+0.42);
    \filldraw[draw=rust,fill=rust!22] (\f,\y-0.42) rectangle (7,\y+0.42);
    \node[text=sea] at (\f/2,\y) {$\amt$};
    \node[text=rust] at (3.5+\f/2,\y) {$\i$};
    \draw[->,rust,thick] (7.1,\y)--(9.03,\y) node[midway,above=1pt] {$\times\ret\%$};
    \node at (9.58,\y) {$\inc$};
  }
\end{tikzpicture}
```

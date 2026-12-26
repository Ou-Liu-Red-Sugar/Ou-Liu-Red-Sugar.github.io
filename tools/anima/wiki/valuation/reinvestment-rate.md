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

假设老店明年赚得和今年一样，两家都靠自己开新店增加利润。要比较利润的增速，还得看两家各花了多少钱开店。这笔投入占今年税后经营利润的比例，就是这个例子里的**再投资率**。

## 定义

记企业第 $t$ 年用于经营的净再投资额为 $I_t$，当年[[nopat|税后经营利润]]（NOPAT）为 $N_t$。当 $N_t>0$ 时，**再投资率**（也称净再投资率）为
$$
b_t=\frac{I_t}{N_t}.
$$
这里用税后经营利润的增长衡量企业的**内生增长**，计算时剔除收购带来的利润。老店提价和自建新店都可能带来内生增长。即使借钱开新店，新增利润也来自企业自己的经营。

怎样算出净再投资额？假设企业只投资于长期经营资产和经营性[[working-capital|净营运资本]]，除[[depreciation-amortization|折旧与摊销]]（$\mathrm{D\&A}$）外没有其他非现金调整。记当年[[capex-maintenance-vs-growth|资本开支]]为 $\mathrm{CapEx}_t$，经营性净营运资本的增加额为 $\Delta \mathrm{NWC}_t$，则
$$
I_t=\mathrm{CapEx}_t-\mathrm{D\&A}_t+\Delta \mathrm{NWC}_t.
$$

## 例子

新店开业前，连锁企业要先备货。如果企业用现金买入存货，应付货款不变，增加的存货就会占用营运资金。这笔投入也要计入净再投资额。

按上述口径，从当年的税后经营利润中扣除净再投资额，就得到当年的[[free-cash-flow|企业自由现金流]]（FCFF）。
$$
\mathrm{FCFF}_t=N_t-I_t=N_t(1-b_t).
$$

假设甲、乙两家今年的净再投资全用于开新店。甲在年末投入 10 万元，乙投入 80 万元，再投资率分别为 $10\%$ 和 $80\%$。新店明年初开业，第一年甲的新店回报率为 $35\%$，乙为 $25\%$。把各自的投入和回报率放在一起看，哪家的新店明年赚得更多？

![金额为万元。甲今年从 100 万元利润中再投 10，企业自由现金流为 90，新店明年赚 3.5。乙再投 80，企业自由现金流为 20，新店明年赚 20。](#fig-1)
*每根横条代表今年的 100 万元税后经营利润。绿色部分是今年的企业自由现金流，橙色部分是年末的开店投入。箭头上的回报率只适用于橙色部分，右端是新店明年的税后经营利润。金额均以万元计。*

甲开新店的回报率虽高，乙投入的资金却是甲的八倍，因而乙的新店合计赚得更多。老店的利润不变，新店明年赚的钱就是全公司增加的利润。两家的税后经营利润增长率分别为
$$
\begin{aligned}
g_{\text{甲}}&=\frac{3.5}{100}=3.5\%,\\
g_{\text{乙}}&=\frac{20}{100}=20\%.
\end{aligned}
$$
乙明年的利润增长得更快，今年的企业自由现金流却更少。

如果乙今年的投入超过当年的利润呢？比如净投入 130 万元，再投资率就是 $130\%$，企业自由现金流为 $100-130=-30$ 万元。乙可以动用现金储备，也可以另行融资来补这笔缺口。

## 性质

**新店与老店.** 仍假设年末的净再投资全用于开新店。记新店次年的税后经营利润与投入额之比为 $R$。老店利润不变时，全公司的税后经营利润增量就等于新店利润 $RI_t$。因此
$$
\begin{aligned}
g_{t+1}&=\frac{N_{t+1}-N_t}{N_t}\\
&=\frac{RI_t}{N_t}=Rb_t.
\end{aligned}
$$

回到乙在年末投入 80 万元的例子。这次假设老店靠提价也能在明年多赚 5 万元，无须追加投资。全公司的利润增长率就变为 $(20+5)/100=25\%$。若用全公司的利润增量估算[[roic|增量投入资本回报率]]（ROIIC），得到
$$
\mathrm{ROIIC}=\frac{20+5}{80}=31.25\%.
$$
这个比率的分子包含老店提价多赚的 5 万元。只看新店，回报率仍为 $20/80=25\%$。

**并购与研发.** 算投资回报时，若利润增量中包含收购带来的利润，投入额也要计入对应的收购成本。只估算内生增长时，则要将收购的影响分开。

分析时也可以把财报中已计入费用的研发支出改作长期投资。记当年改作投资的研发支出为 $E_t$，研发资产当年的摊销额为 $A_t^{\mathrm{RD}}$。原来的 $\mathrm{D\&A}_t$ 不含这笔研发摊销。假设实际税款不变，调整后的税后经营利润和净再投资额分别为
$$
\begin{aligned}
N'_t&=N_t+E_t-A_t^{\mathrm{RD}},\\
I'_t&=I_t+E_t-A_t^{\mathrm{RD}}.
\end{aligned}
$$
两者的差额没变，因此当年的企业自由现金流也不变。

## 关联

估算[[terminal-value|终值]]时，假设原有业务的利润不变，增长仍然全靠年末的净再投资。若新增资本回报率（RONIC）从次年起稳定在 $R>0$，要维持年增长率 $g$，每年需要的再投资率为
$$
b=\frac{g}{R}.
$$
同样要增长 $3\%$，若新增资本回报率为 $15\%$，只需再投两成利润。若回报率降到 $6\%$，就得再投一半，能留下的企业自由现金流也从利润的八成降到五成。

# reinvestment rate and organic growth

Two retail chains, A and B, each earn 1 million yuan in net operating profit after tax this year. A earns a higher return on new stores. Does that mean its profit will grow faster next year?

Suppose profits at existing stores stay flat and all growth comes from opening new stores. The answer also depends on how much each chain invests. In this example the share of this year’s profit invested in new stores is the **reinvestment rate**.

## Definition

Let $I_t$ be net reinvestment in operations in year $t$ and $N_t$ the year’s [[nopat|net operating profit after tax]] (NOPAT). For $N_t>0$, the **reinvestment rate**, also called the net reinvestment rate, is
$$
b_t=\frac{I_t}{N_t}.
$$
Here **organic growth** means growth in NOPAT excluding the contribution of acquisitions. Both higher prices at existing stores and new stores opened by the company can generate organic growth. Financing a new store with debt does not change how its earnings are classified.

Suppose the business invests only in long-term operating assets and net operating [[working-capital|working capital]]. Assume that [[depreciation-amortization|depreciation and amortization]] ($\mathrm{D\&A}$) are the only noncash adjustments. Let $\mathrm{CapEx}_t$ denote [[capex-maintenance-vs-growth|capital expenditures]] and $\Delta \mathrm{NWC}_t$ the increase in net operating working capital. Net reinvestment is then
$$
I_t=\mathrm{CapEx}_t-\mathrm{D\&A}_t+\Delta \mathrm{NWC}_t.
$$

## Examples

A chain that pays cash to stock a new store without increasing accounts payable has tied up funds in inventory. The increase is part of net reinvestment.

Under these assumptions, subtracting net reinvestment from NOPAT gives [[free-cash-flow|free cash flow to the firm]] (FCFF) for the year.
$$
\mathrm{FCFF}_t=N_t-I_t=N_t(1-b_t).
$$

Suppose both chains devote all of this year’s net reinvestment to new stores. At year-end A invests 100,000 yuan and B invests 800,000 yuan, for reinvestment rates of $10\%$ and $80\%$. The new stores open at the start of next year and earn first-year returns of $35\%$ for A and $25\%$ for B. Given both the outlays and the returns, which chain earns more from its new stores?

![A reinvests 100,000 yuan and has 900,000 yuan in FCFF. Its new stores earn 35,000 yuan next year. B reinvests 800,000 yuan and has 200,000 yuan in FCFF. Its new stores earn 200,000 yuan next year.](#fig-1)
*Each bar represents this year’s 1 million yuan in NOPAT. Teal shows this year’s FCFF and orange the year-end investment in stores. The return on each arrow applies only to the orange portion. At right is next year’s NOPAT from the new stores. All amounts in the chart are in units of 10,000 yuan.*

A earns more on each yuan invested, but B invests eight times as much and earns more in total from its new stores. With profits at existing stores unchanged, the new stores account for the entire increase in NOPAT. Using the chart’s units of 10,000 yuan, the growth rates are
$$
\begin{aligned}
g_A&=\frac{3.5}{100}=3.5\%,\\
g_B&=\frac{20}{100}=20\%.
\end{aligned}
$$
B’s profit grows faster next year, but B generates less FCFF this year.

What if B reinvests more than this year’s profit? If it invests 1.3 million yuan, the reinvestment rate is $130\%$. In the chart’s units of 10,000 yuan, FCFF is $100-130=-30$. B can cover the 300,000 yuan shortfall by drawing on cash reserves or raising funds.

## Properties

**New and existing stores.** Suppose all net investment at year-end goes into new stores. Let $R$ be the NOPAT they earn next year per yuan invested. If profit at existing stores stays constant, the increase in company-wide NOPAT equals the new stores’ profit $RI_t$. It follows that
$$
\begin{aligned}
g_{t+1}&=\frac{N_{t+1}-N_t}{N_t}\\
&=\frac{RI_t}{N_t}=Rb_t.
\end{aligned}
$$

Return to B’s year-end investment of 800,000 yuan. Now suppose price increases at existing stores add 50,000 yuan to next year’s NOPAT without requiring more capital. With profits expressed in units of 10,000 yuan, the growth rate of company-wide NOPAT is $(20+5)/100=25\%$. Using the entire increase in profit to estimate the [[roic|return on incremental invested capital]] (ROIIC) gives
$$
\mathrm{ROIIC}=\frac{20+5}{80}=31.25\%.
$$
The numerator includes the gain of 50,000 yuan from price increases at existing stores. The new stores alone still earn $20/80=25\%$.

**Acquisitions and R&D.** When the increase in profit includes earnings from an acquisition, include the corresponding acquisition cost in the investment base. Isolate the acquisition’s effect when estimating organic growth.

Suppose an analyst treats spending on research and development (R&D) as a long-term investment even though the company recorded it as an expense. Let $E_t$ be the R&D spending reclassified in year $t$ and $A_t^{\mathrm{RD}}$ the estimated amortization of the R&D asset for that year. The original $\mathrm{D\&A}_t$ figure excludes this charge. If taxes paid stay the same, adjusted NOPAT and net reinvestment are
$$
\begin{aligned}
N'_t&=N_t+E_t-A_t^{\mathrm{RD}},\\
I'_t&=I_t+E_t-A_t^{\mathrm{RD}}.
\end{aligned}
$$
Their difference stays the same, so current FCFF is unchanged.

## Connections

In a [[terminal-value|terminal value]] model, suppose again that profit from existing operations stays flat and all growth comes from net reinvestment at year-end. From the following year, the return on new invested capital (RONIC) stays constant at $R>0$. Sustaining growth of $g$ per year requires a reinvestment rate of
$$
b=\frac{g}{R}.
$$
To grow at $3\%$ a year, the firm must reinvest a fifth of NOPAT at a $15\%$ return. At a $6\%$ return, it must reinvest half. The share of NOPAT left as FCFF falls from $80\%$ to $50\%$.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=1cm,y=1cm,>=Stealth,every node/.style={font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \fill[sea!19] (0,0.66) rectangle (0.44,0.98);
  \node[right] at (0.47,0.82) {$\mathrm{FCFF}_t$};
  \fill[rust!26] (2.55,0.66) rectangle (2.99,0.98);
  \node[right] at (3.02,0.82) {$I_t$};
  \node[anchor=east] at (8.85,0.82) {次年新店利润};
  \foreach \name/\y/\f/\amt/\i/\ret/\inc in {甲/0/4.95/90/10/35/3.5,乙/-1.4/1.1/20/80/25/20}{
    \node[left] at (-0.08,\y) {\name};
    \filldraw[draw=sea,fill=sea!12] (0,\y-0.37) rectangle (\f,\y+0.37);
    \filldraw[draw=rust,fill=rust!22] (\f,\y-0.37) rectangle (5.5,\y+0.37);
    \node[text=sea] at (\f/2,\y) {$\amt$};
    \node[text=rust] at (2.75+\f/2,\y) {$\i$};
    \draw[->,rust,thick] (5.57,\y)--(7.90,\y) node[midway,above] {$\times\ret\%$};
    \node[anchor=west] at (8,\y) {$\inc$};
  }
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=1cm,y=1cm,>=Stealth,every node/.style={font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \fill[sea!19] (0,0.66) rectangle (0.44,0.98);
  \node[right] at (0.47,0.82) {$\mathrm{FCFF}_t$};
  \fill[rust!26] (2.55,0.66) rectangle (2.99,0.98);
  \node[right] at (3.02,0.82) {$I_t$};
  \node[anchor=east] at (8.85,0.82) {New stores, year $t+1$};
  \foreach \name/\y/\f/\amt/\i/\ret/\inc in {A/0/4.95/90/10/35/3.5,B/-1.4/1.1/20/80/25/20}{
    \node[left] at (-0.08,\y) {\name};
    \filldraw[draw=sea,fill=sea!12] (0,\y-0.37) rectangle (\f,\y+0.37);
    \filldraw[draw=rust,fill=rust!22] (\f,\y-0.37) rectangle (5.5,\y+0.37);
    \node[text=sea] at (\f/2,\y) {$\amt$};
    \node[text=rust] at (2.75+\f/2,\y) {$\i$};
    \draw[->,rust,thick] (5.57,\y)--(7.90,\y) node[midway,above] {$\times\ret\%$};
    \node[anchor=west] at (8,\y) {$\inc$};
  }
\end{tikzpicture}
```

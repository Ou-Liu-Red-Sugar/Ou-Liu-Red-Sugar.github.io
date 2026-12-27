+++
order = 1
catalog_order = 484
related = ["invested-capital", "nopat", "free-cash-flow", "reinvestment-rate", "wacc-and-discount-rate", "dupont-analysis", "economic-moat", "valuation-multiples-and-implied-expectations"]
aliases = ["ROIC"]
keywords = ["增量投入资本回报率", "ROIIC", "return on incremental invested capital", "投入资本周转率", "invested capital turnover"]
passages = [
  { url = "/zh/notebook/business-portfolios-shared-resources/#nb-d08-unit-split", order = 148 },
  { url = "/zh/notebook/capital-allocation-incentives-per-share/#nb-e07-roic", order = 150 },
  { url = "/zh/notebook/profit-capex-cash/#nb-e03-four-rulers", order = 250 },
  { url = "/zh/notebook/tech-innovation-commercialization/#nb-d07-capex-payback", order = 299 },
]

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

[[sources]]
collection = "notebook"
url = "/zh/notebook/business-portfolios-shared-resources/"
zh = "NB-D08 · 业务集合与共享资源"
en = "NB-D08 · Business Portfolios and Shared Resources"

[[sources]]
collection = "notebook"
url = "/zh/notebook/tech-innovation-commercialization/"
zh = "NB-D07 · 技术创新与商业化"
en = "NB-D07 · Innovation and Commercialization"

[[references]]
author = "Costco Wholesale Corporation"
title = "Fiscal 2026 results"
url = "https://www.sec.gov/Archives/edgar/data/909832/000090983226000084/costex9918-k92426.htm"
lang = "en"
locators = [
  { locator = "Consolidated Statements of Income · 52 weeks ended August 30, 2026" },
]

[[references]]
author = "Aswath Damodaran"
title = "The Fundamental Determinants of Growth"
url = "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/valquestions/growth.htm"
lang = "en"
locators = [
  { locator = "Growth in Operating Income" },
]

[[references]]
author = "Aswath Damodaran"
title = "Research and Development Expenses: Implications for Profitability Measurement and Valuation"
url = "https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/R_D.pdf"
lang = "en"
locators = [
  { page = 16, locator = "The Effect on Cash Flows" },
]

[[references]]
author = "Michael J. Mauboussin and Dan Callahan"
title = "Return on Invested Capital: How to Calculate ROIC and Handle Common Issues"
url = "https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_returnoninvestedcapital.pdf"
lang = "en"
locators = [
  { page = 22, locator = "Return on incremental invested capital" },
  { page = 24, locator = "NOPAT margin and invested capital turnover" },
]
+++

# 投入资本回报率

甲、乙两家零售商一年的税后经营利润一样多，甲平均占用的资金却只有乙的一半。**投入资本回报率**（return on invested capital，ROIC）衡量的是每元投入资本能赚多少税后经营利润。这样算来，甲的 ROIC 是乙的两倍。

这里说的资金包括哪些钱？门店要添置设备、购进存货，进货时却不一定要付清货款。如果门店可以无息赊购，尚未付清的那部分货款就相当于供应商提供的资金。扣除这类无息经营负债，门店所需的其余资金既可以由股东投入，也可以向银行借入。

利息是银行取得的回报。要看股东和银行提供的资金合起来赚了多少，计算税后经营利润时就不扣利息，也不计利息抵税带来的好处。

## 定义

设一家非金融企业第 $t$ 年的[[nopat|税后经营利润]]（net operating profit after tax，NOPAT）为 $\mathrm{NOPAT}_t$，同一业务当年的平均[[invested-capital|投入资本]]为 $\overline{\mathrm{IC}}_t$。当 $\overline{\mathrm{IC}}_t\ne 0$ 时，本条采用的**投入资本回报率**为
$$
\mathrm{ROIC}_t=\frac{\mathrm{NOPAT}_t}{\overline{\mathrm{IC}}_t}.
$$
计算税后经营利润时，按不扣利息的经营所得计税。投入资本按账面价值计算，等于经营资产减去无息经营负债。它由经营性[[working-capital|净营运资本]]和长期经营净资产组成。这里把日常周转所需的现金也计入经营资产。

企业在一年里占用的资金常常会变。计算平均投入资本时，我们按每笔资金实际占用的时间加权。如果年内变动较为均匀，就可以用年初和年末余额的平均数来估算。记第 $t$ 年的年末余额为 $\mathrm{IC}_t$，则
$$
\overline{\mathrm{IC}}_t\approx\frac{\mathrm{IC}_{t-1}+\mathrm{IC}_t}{2}.
$$

## 例子

**年末收购门店.** 回到这两家零售商。第一年，甲的老店全年占用 100 万元，乙的门店全年占用 200 万元。两家各赚了 20 万元税后经营利润。以下有关甲、乙的算式中，金额以万元计。两家的回报率分别为
$$
\begin{aligned}
\mathrm{ROIC}_{\text{甲}}&=\frac{20}{100}=20\%,\\
\mathrm{ROIC}_{\text{乙}}&=\frac{20}{200}=10\%.
\end{aligned}
$$

第一年最后一天营业结束时，甲付清 25 万元，买下一家门店。假设甲此前没有为这家店投入资金，收购时也没有承接有息债务，新增投入资本正好是 25 万元，已包括收购形成的商誉。这是甲第一年唯一的净再投资。甲从第二年第一天起经营这家店。算第一年的平均投入资本时，这笔钱该计入多少？

![第一年，甲的老店占用 100 万元。甲在年末花 25 万元买店，第二年老店和新店合计占用 125 万元。](#fig-1)
*第一年末，甲的资产负债表已经反映了这笔收购，第一年的经营利润却全由老店赚得。图中金额以万元计。*

按实际占用的时间算，新店在第一年的权重为零。甲的平均投入资本仍为 100 万元，ROIC 仍为 $20\%$。若用年末余额作分母，就多算了新店一整年的资金占用。即使取年初与年末余额的平均数，也会多算半年。两种算法分别得到
$$
\begin{aligned}
\frac{20}{125}&=16\%,\\
\frac{20}{(100+125)/2}&\approx17.78\%.
\end{aligned}
$$

**新店的回报.** 第二年，甲的老店仍占用 100 万元，新店占用 25 万元，全年都没有变动。老店的税后经营利润仍是 20 万元，新店赚了 1.5 万元。甲的税后经营利润因此从第一年的 20 万元增至第二年的 21.5 万元。

第二年的 ROIC 衡量的是甲经营全部门店的回报。要看第一年末那笔投资的回报，可以把第二年比第一年多赚的税后经营利润与第一年末的净投入相比，得到**增量投入资本回报率**（ROIIC）。
$$
\begin{aligned}
\mathrm{ROIC}_2&=\frac{21.5}{125}=17.2\%,\\
\mathrm{ROIIC}&=\frac{21.5-20}{25}=6\%.
\end{aligned}
$$
这笔收购是甲第一年唯一的净再投资，第二年多赚的利润也全来自这家新店，所以本例中甲的 ROIIC 恰好等于新店的回报率。

假设新店的[[wacc-and-discount-rate|加权平均资本成本]]为 $10\%$。第二年是甲经营这家店的第一个完整年度。新店当年的经济利润为
$$
1.5-25\times10\%=-1.
$$
新店虽然盈利，离补偿这一年的资本成本还差 1 万元。整笔收购是否划算，还要看往后各年能带来多少现金。

## 性质

**再投资与增长.** 甲在第一年末花钱买店，这笔投资让第二年的税后经营利润增长了 $1.5/20=7.5\%$。如果从这个增长率往回推，甲第一年的再投资额相当于当年税后经营利润的百分之多少？

记本年税后经营利润为 $N>0$，年末净再投资额为 $I>0$。假设次年原有业务的税后经营利润不变，新增利润全部来自这笔投资。记这笔投资次年的回报率为 $R>0$，企业次年税后经营利润的增长率为 $g$。同一笔新增利润，既可以根据原有利润和增长率算出，也可以根据新增投入和回报率算出。由此得到本年的[[reinvestment-rate|再投资率]]
$$
gN=RI,\qquad \frac{I}{N}=\frac{g}{R}.
$$
甲的新店回报率为 $6\%$，因此
$$
\frac{I}{N}=\frac{7.5\%}{6\%}=125\%.
$$
这正是购店支出 25 万元占第一年税后经营利润 20 万元的比例。如果误用第二年全部门店的回报率 $17.2\%$，就会以为只需投入第一年利润的 $7.5\%/17.2\%\approx43.6\%$。

甲第一年经营赚来的钱够买下这家店吗？本例把购店的净现金支出计入再投资。假设剔除利息抵税的影响后，经营所得税费用与实际缴纳的经营所得税相等，也没有其他现金流调整。从税后经营利润中扣除净再投资，就得到[[free-cash-flow|企业自由现金流]]（FCFF）。它占当年税后经营利润的比例为
$$
\frac{\mathrm{FCFF}}{N}=\frac{N-I}{N}=1-\frac{g}{R}.
$$

![甲第一年税后经营利润为 20 万元。误用全部门店的回报率会把再投资额估成 8.72 万元，余下 11.28 万元。新店实际投入 25 万元，超过当年利润 5 万元。](#fig-2)
*虚线标出甲第一年的税后经营利润。上排按全部门店的回报率推算，购店后还有现金结余。下排按新店的回报率推算，购店所需的资金超出了当年的利润。*

甲实际支付了 25 万元，第一年的企业自由现金流为 $20-25=-5$ 万元。即使把当年利润全部投回去，甲还得动用现金储备或另行融资。

**周转率与利润率.** 回到第一年。甲的 ROIC 是乙的两倍，能据此断定甲的利润率更高吗？假设两家的年收入都是 500 万元，税后经营利润率就同为 $20/500=4\%$。差别在于每元投入资本带来的收入。甲每投入 1 元，一年能取得 5 元收入，乙只能取得 2.5 元。我们把年收入与平均投入资本的比率称为投入资本周转率。

记同年营业收入为 $S>0$。借用 [[dupont-analysis|DuPont 分析]]的方法，把周转率与税后经营利润率相乘，收入恰好约去，得到
$$
\mathrm{ROIC}=\frac{S}{\overline{\mathrm{IC}}}\times\frac{\mathrm{NOPAT}}{S}.
$$

只看一家零售商的利润表，能估算其中哪一项？以 Costco Wholesale（`COST`）为例。据该公司 2026 财年业绩公告中的合并利润表，含会员费的总收入为 3,031.54 亿美元，营业利润为 116.85 亿美元。假设经营所得税率为 $25\%$，不另作租赁调整，估算的税后经营利润率为
$$
\frac{116.85\times(1-25\%)}{3{,}031.54}\approx2.89\%.
$$
要算 `COST` 的投入资本周转率，仍得从资产负债表和附注估算同期平均投入资本。有了周转率，才能从这项利润率算出 ROIC。

**商誉与研发.** 比较回报率时，还要看哪些支出计入了投入资本。评估甲这笔收购的回报，要把收购形成的商誉也算在 25 万元的投入里。若只比较各店的经营效率，可以另算剔除商誉后的回报率。

有些企业把研发支出计入当期费用。若分析时把这些支出视作长期投资，计算平均投入资本就要加上未摊销研发资产的平均余额。假设这项调整不改变经营所得税费用和实际缴税额，重算税后经营利润时，就把原来扣除的研发费用加回，再扣除当年的研发摊销。净再投资也作同额调整，因此企业自由现金流不变。

## 关联

老店的[[economic-moat|竞争优势]]能延续到新店吗？如果老店周转快主要是因为当地客流量大，预测新店的回报时，就得重新估计新店所在地的客流、销售额和所需投入。

用[[terminal-value|终值]]模型推算合理的[[valuation-multiples-and-implied-expectations|估值倍数]]时，同样要问新投入的资本能赚多少。沿用上面的增长假设，若税后经营利润和增长率都给定且为正，新增投资的回报率越低，维持同样的增长所需的再投资就越多，能留下的企业自由现金流也越少。在永续增长模型中，若资本成本保持不变且高于增长率，以同一年税后经营利润为分母的估值倍数也就越低。

# return on invested capital

Two retailers, A and B, earn the same annual operating profit after tax. On average, A uses only half as much capital as B. Since **return on invested capital** (ROIC) measures after-tax operating profit per yuan of capital, A’s ROIC is twice B’s.

Whose capital are we counting? A store needs equipment and inventory, but it may be able to buy goods on credit. Suppliers who offer interest-free credit finance part of that inventory. Shareholders and lenders can provide the remaining capital.

Interest is part of the return to lenders. To measure what the business earns on the capital that shareholders and lenders provide together, we calculate operating profit after tax without deducting interest or counting the tax savings it generates.

## Definition

For a nonfinancial company, let $\mathrm{NOPAT}_t$ denote [[nopat|net operating profit after tax]] in year $t$. Let $\overline{\mathrm{IC}}_t$ be average [[invested-capital|invested capital]] in the same operations during that year. For $\overline{\mathrm{IC}}_t\ne 0$, we calculate **return on invested capital** as
$$
\mathrm{ROIC}_t=\frac{\mathrm{NOPAT}_t}{\overline{\mathrm{IC}}_t}.
$$
We calculate tax on operating income before deducting interest. Invested capital is the book value of operating assets less non-interest-bearing operating liabilities. It comprises [[working-capital|net operating working capital]] and net long-term operating assets. Here we include cash needed for day-to-day operations in operating assets.

We weight each invested capital balance by the fraction of the year it was in effect. If capital changes fairly evenly over the year, we can estimate the annual average from the opening and closing balances. Writing $\mathrm{IC}_t$ for the closing balance gives
$$
\overline{\mathrm{IC}}_t\approx\frac{\mathrm{IC}_{t-1}+\mathrm{IC}_t}{2}.
$$

## Examples

**A year-end acquisition.** Throughout year one, A’s existing stores employ 1 million yuan in capital and B’s stores employ 2 million yuan. Each retailer earns 200,000 yuan in NOPAT. In the calculations for A and B, amounts are in thousands of yuan. The returns are
$$
\begin{aligned}
\mathrm{ROIC}_A&=\frac{200}{1{,}000}=20\%,\\
\mathrm{ROIC}_B&=\frac{200}{2{,}000}=10\%.
\end{aligned}
$$

At the close of business on the last day of year one, A pays 250,000 yuan for another store. A has no capital tied up in the deal before closing and assumes no interest-bearing debt. Suppose the purchase adds exactly 250,000 yuan to invested capital, including any goodwill. It is A’s only net investment in year one. A begins operating the store on the first day of year two. How much of the purchase price counts toward average invested capital in year one?

![A’s existing stores employ 1 million yuan in year one. A invests 250,000 yuan at year-end. Total capital employed in year two is 1.25 million yuan.](#fig-1)
*The new store appears on A’s balance sheet at the end of year one, but A earned all its operating profit that year from its existing stores. Amounts are in thousands of yuan.*

The purchase carries zero weight in year one. A’s time-weighted average invested capital is still 1 million yuan, so ROIC remains $20\%$. Using the closing balance would count the investment for a full year. Averaging the opening and closing balances would still count it for half a year. The two estimates are
$$
\begin{aligned}
\frac{200}{1{,}250}&=16\%,\\
\frac{200}{(1{,}000+1{,}250)/2}&\approx17.78\%.
\end{aligned}
$$

**Return on the new store.** In year two, A’s existing stores continue to use 1 million yuan in capital and the new store uses 250,000 yuan throughout the year. The existing stores still earn 200,000 yuan in NOPAT. The new store adds 15,000 yuan, bringing A’s NOPAT to 215,000 yuan.

ROIC measures the return on all of A’s stores in year two. To calculate the **return on incremental invested capital** (ROIIC), we compare the increase in NOPAT from year one to year two with the net investment at the end of year one.
$$
\begin{aligned}
\mathrm{ROIC}_2&=\frac{215}{1{,}250}=17.2\%,\\
\mathrm{ROIIC}&=\frac{215-200}{250}=6\%.
\end{aligned}
$$
Earnings at the existing stores held steady, and A made no other net investment in year one. In this case, the company’s ROIIC equals the return on the new store.

Suppose the store’s [[wacc-and-discount-rate|weighted average cost of capital]] is $10\%$. Its economic profit in year two, the first full year under A’s ownership, is
$$
15-250\times10\%=-10.
$$
The store earns a profit but falls 10,000 yuan short of covering its capital cost that year. The value of the acquisition also depends on the cash flows in later years.

## Properties

**Reinvestment and growth.** The purchase at the end of year one raises A’s NOPAT by $15/200=7.5\%$ in year two. Working backward from that growth rate, what percentage of its first-year NOPAT did A have to reinvest?

Let $N>0$ be this year’s NOPAT. Suppose a net investment of $I>0$ at year-end earns a return $R>0$ next year. If the existing operations earn the same profit next year, the entire increase in NOPAT comes from that investment. We can calculate the increase either from the company’s NOPAT growth rate $g$ for next year or from the return on the new investment. Equating the two expressions gives this year’s [[reinvestment-rate|reinvestment rate]]
$$
gN=RI,\qquad \frac{I}{N}=\frac{g}{R}.
$$
The new store earns $6\%$, so A’s reinvestment rate is
$$
\frac{I}{N}=\frac{7.5\%}{6\%}=125\%.
$$
This agrees with the actual figures. A paid 250,000 yuan for the store and earned 200,000 yuan in NOPAT in year one. Using the $17.2\%$ return across all stores in year two would imply a reinvestment rate of just $7.5\%/17.2\%\approx43.6\%$.

Did A’s operations generate enough cash in year one to pay for the store? We include the net cash outlay for the store in reinvestment. Assume that operating tax expense equals cash taxes on operations, both measured before any interest tax savings, and that no other cash flow adjustments are needed. Subtracting net reinvestment from NOPAT then gives [[free-cash-flow|free cash flow to the firm]] (FCFF). As a share of NOPAT, this is
$$
\frac{\mathrm{FCFF}}{N}=\frac{N-I}{N}=1-\frac{g}{R}.
$$

![A earns 200,000 yuan in NOPAT. Using the return on all stores implies an investment of 87,200 yuan, leaving 112,800 yuan. The actual outlay of 250,000 yuan exceeds NOPAT by 50,000 yuan.](#fig-2)
*The dashed line marks A’s NOPAT in year one. The upper bar uses the return across all stores and suggests that A would have cash left over. The lower bar uses the return on the new store and shows a shortfall.*

At the actual purchase price, A’s FCFF in year one was $200-250=-50$ thousand yuan. Even after reinvesting all of its operating profit after tax, A had to draw on cash reserves or raise additional funds.

**Turnover and margin.** In year one, A’s ROIC was twice B’s. Did A necessarily earn a higher margin? Suppose each retailer had revenue of 5 million yuan. Both would have an after-tax operating margin of $200/5{,}000=4\%$. A needed only half as much capital as B to generate the same revenue. For each yuan invested, A generated 5 yuan in revenue and B generated 2.5 yuan. This ratio of annual revenue to average invested capital is called invested capital turnover.

Let $S>0$ denote annual revenue. In a [[dupont-analysis|DuPont decomposition]], revenue cancels when we multiply turnover by the after-tax operating margin, giving
$$
\mathrm{ROIC}=\frac{S}{\overline{\mathrm{IC}}}\times\frac{\mathrm{NOPAT}}{S}.
$$

Which of these two ratios can we estimate from an income statement alone? In its fiscal 2026 earnings release, Costco Wholesale (`COST`) reported USD 303.154 billion in total revenue, including membership fees, and USD 11.685 billion in operating income. If we assume a $25\%$ tax rate on operating income and make no further lease adjustments, we can estimate the after-tax operating margin as
$$
\frac{11.685\times(1-25\%)}{303.154}\approx2.89\%.
$$
To estimate turnover, we also need the balance sheets and notes to determine average invested capital for the year. We can then multiply the margin by turnover to get ROIC.

**Goodwill and R&D.** When comparing returns, check which costs are included in invested capital. To assess A’s return on the acquisition, include any goodwill in the 250,000 yuan investment. A separate calculation excluding goodwill can help compare operating efficiency across stores.

Suppose a company expenses its research and development (R&D) costs. An analyst who treats those costs as an investment includes the average unamortized balance of the research asset in average invested capital. Assuming no change to operating tax expense or cash taxes, the analyst adds back the R&D expense and subtracts the year’s amortization to recalculate NOPAT. Net reinvestment changes by the same amount, leaving FCFF unchanged.

## Connections

Will the [[economic-moat|competitive advantages]] of A’s existing stores carry over to the store it acquired? If heavy foot traffic explains the high invested capital turnover at its existing stores, we need to estimate foot traffic, sales and capital requirements at the new location to forecast the return there.

The expected return on new capital also matters when we use a [[terminal-value|terminal value]] model to estimate a justified [[valuation-multiples-and-implied-expectations|valuation multiple]]. Under the assumptions above, suppose NOPAT and its growth rate are both positive and given. A lower return on new investment requires more reinvestment to sustain that growth, leaving less free cash flow. In a perpetual growth model with a fixed cost of capital above the growth rate, this implies a lower multiple of the same year’s NOPAT.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth, every node/.style={font=\small}]
  \fill[teal!10] (0,0) rectangle (4,1.25); \fill[orange!14] (4,0) rectangle (8,1.25);
  \draw[->,black!75,thick] (-0.15,0) -- (8.28,0);
  \draw[teal!70!black,thick] (0,1.25) -- (4,1.25); \draw[red!68!black,thick] (4,1.25) -- (8,1.25);
  \node[above] at (2,1.32) {第一年}; \node[above] at (6,1.32) {第二年};
  \node[align=center,text=teal!70!black] at (2,.64) {老店\\[2pt]$100$};
  \node[align=center,text=red!68!black] at (6,.64) {老店和新店\\[2pt]$100+25=125$};
  \draw[dashed,black!70] (4,1.7) -- (4,0); \fill[black!70] (4,0) circle(1.7pt);
  \draw[->,red!68!black,thick] (4,-.62) node[below] {年末购店 $+25$} -- (4,-.1);
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth, every node/.style={font=\small}]
  \fill[teal!10] (0,0) rectangle (4,1.25); \fill[orange!14] (4,0) rectangle (8,1.25);
  \draw[->,black!75,thick] (-0.15,0) -- (8.28,0);
  \draw[teal!70!black,thick] (0,1.25) -- (4,1.25); \draw[red!68!black,thick] (4,1.25) -- (8,1.25);
  \node[above] at (2,1.32) {Year 1}; \node[above] at (6,1.32) {Year 2};
  \node[align=center,text=teal!70!black] at (2,.64) {Existing stores\\[2pt]$1{,}000$};
  \node[align=center,text=red!68!black] at (6,.64) {All stores\\[2pt]$1{,}000+250=1{,}250$};
  \draw[dashed,black!70] (4,1.7) -- (4,0); \fill[black!70] (4,0) circle(1.7pt);
  \draw[->,red!68!black,thick] (4,-.62) node[below] {Store purchase at year-end $+250$} -- (4,-.1);
\end{tikzpicture}
```

```tikz fig-2 zh
\begin{tikzpicture}[x=.36cm,y=1cm,every node/.style={font=\normalsize,inner sep=1pt}]
  \definecolor{sea}{HTML}{106757}
  \definecolor{rust}{HTML}{9D4524}
  \definecolor{ink}{HTML}{344E67}
  \fill[ink!12] (0,0) rectangle (20,.77);
  \fill[ink!12] (0,1.65) rectangle (8.721,2.42);
  \fill[sea!13] (8.721,1.65) rectangle (20,2.42);
  \fill[rust!15] (20,0) rectangle (25,.77);
  \draw[ink,line width=1pt] (0,0)--(20,0) (0,1.65)--(8.721,1.65);
  \draw[sea,line width=1pt] (8.721,1.65)--(20,1.65);
  \draw[rust,line width=1pt] (20,0)--(25,0);
  \draw[ink,dashed] (20,-.13)--(20,2.95);
  \node[anchor=south,text=ink] at (20,2.97) {税后经营利润 $20$};
  \node[anchor=south west] at (0,2.56) {误用全部门店的 $17.2\%$};
  \node[anchor=south west] at (0,.91) {新店回报率 $6\%$，实际投入 $25$};
  \node[text=ink] at (4.36,2.035) {投入 $8.72$};
  \node[text=sea] at (14.36,2.035) {余下 $11.28$};
  \node[text=ink] at (10,.385) {利润全部再投 $20$};
  \node[text=rust] at (22.5,.385) {缺口 $5$};
  \node[anchor=north west,text=black!70,font=\small] at (0,-.15) {金额以万元计};
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[x=.36cm,y=1cm,every node/.style={font=\normalsize,inner sep=1pt}]
  \definecolor{sea}{HTML}{106757}
  \definecolor{rust}{HTML}{9D4524}
  \definecolor{ink}{HTML}{344E67}
  \fill[ink!12] (0,0) rectangle (20,.77);
  \fill[ink!12] (0,1.65) rectangle (8.721,2.42);
  \fill[sea!13] (8.721,1.65) rectangle (20,2.42);
  \fill[rust!15] (20,0) rectangle (25,.77);
  \draw[ink,line width=1pt] (0,0)--(20,0) (0,1.65)--(8.721,1.65);
  \draw[sea,line width=1pt] (8.721,1.65)--(20,1.65);
  \draw[rust,line width=1pt] (20,0)--(25,0);
  \draw[ink,dashed] (20,-.13)--(20,2.95);
  \node[anchor=south,text=ink] at (20,2.97) {NOPAT $200$};
  \node[anchor=south west] at (0,2.56) {Using the company’s ROIC of $17.2\%$};
  \node[anchor=south west] at (0,.91) {New store at $6\%$, actual investment $250$};
  \node[text=ink] at (4.36,2.035) {Invest $87.2$};
  \node[text=sea] at (14.36,2.035) {Left over $112.8$};
  \node[text=ink] at (10,.385) {Reinvest all $200$};
  \node[text=rust] at (22.5,.385) {Gap $50$};
  \node[anchor=north west,text=black!70,font=\small] at (0,-.15) {Thousands of yuan};
\end{tikzpicture}
```

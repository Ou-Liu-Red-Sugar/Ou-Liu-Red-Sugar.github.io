+++
order = 11
catalog_order = 494
related = ["roic", "free-cash-flow", "capital-allocation", "terminal-value", "capex-maintenance-vs-growth"]
aliases = ["再投资率", "净再投资率", "reinvestment rate", "net reinvestment rate"]
keywords = ["内生增长", "organic growth", "RONIC", "净再投资额", "找零款", "change funds"]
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

[[references]]
author = "Aswath Damodaran"
title = "Corporate Finance, Chapter 14 Derivations"
url = "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/CFTheory/deriv/ch14der.html"
lang = "en"
locators = [{ locator = "§ 1, Cash versus Non-Cash Working Capital" }, { locator = "§ 2, The Working Capital Effect on Cash Flows and Value" }]

[[references]]
author = "The Pantry, Inc. et al."
title = "Purchase Agreement, August 25, 2003"
url = "https://www.sec.gov/Archives/edgar/data/915862/000119312503070831/dex21.htm"
lang = "en"
locators = [{ locator = "Article I, Cash on Hand" }, { locator = "§ 2.1(a)(xiii), Purchased Assets" }]

[[references]]
author = "The Pantry, Inc."
title = "Fiscal 2003 results, November 13, 2003"
url = "https://www.sec.gov/Archives/edgar/data/915862/000119312503082397/dex991.htm"
lang = "en"
locators = [{ locator = "Golden Gallon acquisition" }]
+++

# 再投资率与内生增长

甲、乙两家连锁企业今年的税后经营利润都是 100 万元。两家都打算在年末投入资金，明年初开设新店。甲预计新店的首年回报率比乙高。明年甲的税后经营利润也会增长得更快吗？

假设两家的老店明年都赚得和今年一样，利润增长全靠自己开新店。要比较增速，还得看两家今年各投了多少钱。如果今年的净再投资都用来开新店，开店的净投入占当年税后经营利润的比例，就是各自的**再投资率**。

## 定义

记企业第 $t$ 年用于经营的净再投资额为 $I_t$，当年[[nopat|税后经营利润]]（NOPAT）为 $N_t$。当 $N_t>0$ 时，**再投资率**（也称净再投资率）为
$$
b_t=\frac{I_t}{N_t}.
$$
这里用剔除并购影响后的税后经营利润增长率衡量**内生增长**。老店提价和自己开新店都可能带来内生增长。即使借钱开店，新店的利润也来自企业自身的经营。

## 例子

**开店投入与次年利润.**

开新店要添置设备，还要备货。企业购置设备等长期经营资产时，按当年实际支付的金额计入[[capex-maintenance-vs-growth|资本开支]] $\mathrm{CapEx}_t$。计算设备的净投入时，还要扣掉当年的折旧。备货占用多少资金，则要看存货和应付货款各变动了多少。

记不含现金的经营性[[working-capital|净营运资本]]为 $W_t$。它等于非现金经营性流动资产减去无息经营性流动负债。存货计入前者，备货时欠供应商的无息货款计入后者。由于设备款按实付额计入资本开支，应付设备款不计入 $W_t$。另记日常经营必须留用、不能另作投资的现金为 $C_t$。

假设企业只投资于长期经营资产和上述两项流动资金，除[[depreciation-amortization|折旧与摊销]] $\mathrm{D\&A}_t$ 外没有其他非现金调整。用 $\Delta$ 表示本年末余额与上年末余额之差，当年的净再投资额为
$$
I_t=\mathrm{CapEx}_t-\mathrm{D\&A}_t+\Delta W_t+\Delta C_t.
$$
在[[invested-capital|投入资本]]一条中，经营性净营运资本包括日常周转所需的现金，相当于这里的 $W_t+C_t$。若已用两项之和的变动额计算净再投资，就不用再加 $\Delta C_t$。

先假设开店后两家企业日常周转所需的现金总额都不变。甲在年末收到一批价值 2 万元的货，准备明年新店开业时出售。供应商允许甲下月付款，不收利息。如果到了年底甲还没付款，存货和应付账款就各增加 2 万元。两项变动相抵，这批货没有增加甲今年的净再投资额。

如果甲收货时就用闲置现金付清货款，应付账款便没有增加。备货占用的 2 万元就得计入今年的净再投资额。

以下按甲收货时付清货款计算。甲今年的资本开支扣除折旧与摊销后为 8 万元，另有 2 万元用于备货，合计向新店净投入 10 万元。乙按同样的口径向新店净投入 80 万元。两家都没有其他净投资，所以甲的再投资率为 $10\%$，乙为 $80\%$。

扣除开店的净投入后，两家企业今年的经营活动还能为股东和债权人提供多少现金？

计算税后经营利润时扣除的是经营所得税费用。假设不考虑利息抵税时，企业当年为经营业务缴纳的所得税恰好等于这笔费用。若无其他调整，当年的[[free-cash-flow|企业自由现金流]]（FCFF）为
$$
\mathrm{FCFF}_t=N_t-I_t=N_t(1-b_t).
$$

以年末开店的净投入为基数，按新店首年的预计税后经营利润计算，甲的新店回报率为 $35\%$，乙为 $25\%$。明年哪家企业能从新店赚到更多利润？

![金额以万元计。甲、乙今年的税后经营利润各为 100。甲再投 10，企业自由现金流为 90，预计新店明年赚 3.5。乙再投 80，企业自由现金流为 20，预计新店明年赚 20。](#fig-1)
*图中金额以万元计。每根横条代表一家企业今年的税后经营利润。箭头上的回报率只适用于橙色部分，也就是年末投入新店的资金。*

乙的新店回报率虽低于甲，但乙的开店投入是甲的八倍，预计新店明年能赚 20 万元，超过甲的 3.5 万元。由于老店利润不变，明年两家企业新增的税后经营利润都来自新店。各自的预计增长率为
$$
\begin{aligned}
g_{\text{甲}}&=\frac{3.5}{100}=3.5\%,\\
g_{\text{乙}}&=\frac{20}{100}=20\%.
\end{aligned}
$$
乙明年的税后经营利润预计增长得更快，今年的企业自由现金流却只有 20 万元，比甲少 70 万元。

如果乙今年的净投入增加到 130 万元，超过当年的税后经营利润呢？这时再投资率为 $130\%$，企业自由现金流为 $100-130=-30$ 万元。乙可以动用现金储备，也可以另行融资来补这笔缺口。

## 性质

**再投资率与新店回报率.**

记新店开业第一年的税后经营利润与上年末开店净投入之比为 $R$。假设第 $t$ 年的税后经营利润 $N_t>0$，净再投资额 $I_t>0$，企业在年末把这笔钱全部投入新店。若老店利润不变，次年企业新增的税后经营利润就等于新店赚的 $RI_t$。因此，税后经营利润的增长率为
$$
\begin{aligned}
g_{t+1}&=\frac{N_{t+1}-N_t}{N_t}\\
&=\frac{RI_t}{N_t}=Rb_t.
\end{aligned}
$$

**新店常备的现金.** 图中假设开店后两家企业日常周转所需的现金总额都不变。现在假设甲年末要从银行账户提取 5,000 元，放在新店收银台里供日常找零，老店所需的现金仍和原来一样多。

从银行取出这笔钱，甲的现金总额没变。原来可以分给出资人的这 5,000 元现在要留在新店里，因此经营所需的现金增加了 5,000 元。以万元计，甲今年的净再投资额和企业自由现金流分别为
$$
\begin{aligned}
I&=10+0.5=10.5,\\
\mathrm{FCFF}&=100-10.5=89.5.
\end{aligned}
$$
明年如果仍只需常备这 5,000 元，就无须为同一笔找零款再投一次钱。

假设甲的新店明年仍赚图中的 3.5 万元。算上找零款，开店的净投入从 10 万元增至 10.5 万元，新店回报率就降低了。
$$
\begin{aligned}
b&=\frac{10.5}{100}=10.5\%,\\
R&=\frac{3.5}{10.5}=\frac13,\\
g&=Rb=\frac13\times10.5\%=3.5\%.
\end{aligned}
$$
甲的再投资率上升，恰好抵消了新店回报率的下降，预计利润增长率仍为 $3.5\%$。

**老店提价.** 再看图中的乙。乙今年投入 80 万元开店，预计新店明年能赚 20 万元。现在假设乙的老店靠提价多赚 5 万元，无须追加投资。

计算乙的税后经营利润增长率 $g$ 和[[roic|增量投入资本回报率]]（ROIIC）时，老店多赚的 5 万元都要计入利润增量。计算新店回报率 $R$ 时，只计新店赚的 20 万元。下式金额以万元计。
$$
\begin{aligned}
g&=\frac{20+5}{100}=25\%,\\
\mathrm{ROIIC}&=\frac{20+5}{80}=31.25\%,\\
R&=\frac{20}{80}=25\%.
\end{aligned}
$$
乙的利润增长率和新店回报率恰好都是 $25\%$。前者以乙今年的税后经营利润为基数，后者以开店的净投入为基数。

**收购门店.** 假设乙的老店没有提价，乙除了自己开店，还出资收购了另一家企业的门店。计算投资回报率时，若把收购带来的利润计入分子，分母也要计入收购成本。若只考察内生增长，则要从利润增量中剔除收购带来的利润，从净再投资额中剔除收购成本。

## 关联

**稳态增长所需的投入.**

估算[[terminal-value|终值]]时，可以把开店的问题倒过来想。要让利润每年都按同一速度增长，企业每年得把当年税后经营利润的多大比例投回经营？

假设原有业务的利润不变，增长全靠年末的净再投资。每年新增的投资都从次年起持续带来稳定的税后经营利润，新增资本回报率（RONIC）为 $R>0$。由 $g=Rb$ 可知，要维持年增长率 $g$，所需的再投资率为
$$
b=\frac{g}{R}.
$$
同样要让税后经营利润每年增长 $3\%$，若新增资本回报率为 $15\%$，只需再投两成利润。若回报率降到 $6\%$，就得再投一半，企业自由现金流占利润的比例也从八成降到五成。即使再投资率保持不变，随着利润逐年增长，所需投入的金额也会增加。

## 补充

### 门店交割时的找零款

接手一家正在营业的店，买方还得自备找零款吗？这要看卖方把哪些钱留在了店里。

2003 年，The Pantry（`PTRY`）签约收购 Golden Gallon 便利店。收购协议第 2.1(a)(xiii) 条把 Cash on Hand 列入买方取得的资产。按协议第一条的定义，这笔钱仅指各店日常营业所需的找零款，合计 10.6 万美元。收银台里的现金若超过找零所需，多出的部分不算在内。

如果买方支付的价款已经包括随店交付的找零款，估算接手门店所需的投入时，就不用在收购价之外再加一笔同额的现金。

### 研发支出改作投资

开店时购置的设备可以用上几年。企业为新产品支出的研发费也可能在以后几年带来收益。假设一家企业把研发支出全部计入当期费用。估值时，我们把预计能在多年内带来收益的部分改作投资。

记当年改作投资的研发支出为 $E_t$，研发资产当年的摊销额为 $A_t^{\mathrm{RD}}$。原来的 $\mathrm{D\&A}_t$ 未包含这笔研发摊销。

这项重分类只用于分析，假设经营所得税费用和实际缴纳的所得税都不变。改作投资的研发支出原来已经从利润中扣除。现在把它加回，同时扣除当年的研发摊销。调整后的税后经营利润和净再投资额分别为
$$
\begin{aligned}
N'_t&=N_t+E_t-A_t^{\mathrm{RD}},\\
I'_t&=I_t+E_t-A_t^{\mathrm{RD}}.
\end{aligned}
$$
税后经营利润和净再投资额的调整金额相同，两者的差额不变，因此当年的企业自由现金流也不变。

# reinvestment rate and organic growth

Two retail chains, A and B, each earn 1 million yuan in net operating profit after tax (NOPAT) this year. Both plan to invest at year-end and open new stores at the start of next year. A expects a higher first-year return on its new stores than B does. Will A’s NOPAT also grow faster next year?

Suppose existing stores earn as much next year as they do this year. Both chains grow by opening stores of their own. Profit growth then depends on how much each chain invests as well as what it earns per yuan invested. If all net reinvestment goes into new stores, the **reinvestment rate** is the net investment in those stores as a share of this year’s NOPAT.

## Definition

Let $I_t$ be net reinvestment in operations in year $t$ and $N_t$ the year’s [[nopat|net operating profit after tax]] (NOPAT). For $N_t>0$, the **reinvestment rate**, also called the net reinvestment rate, is
$$
b_t=\frac{I_t}{N_t}.
$$
Here **organic growth** means growth in NOPAT excluding the contribution of acquisitions. Raising prices at existing stores and opening new stores can both generate organic growth. Earnings from a store the company opens itself count toward organic growth even if it borrows to finance the opening.

## Examples

**Investment this year and earnings next year.**

Opening a store takes both equipment and inventory. We include the cash paid during the year for equipment and other long-term operating assets in [[capex-maintenance-vs-growth|capital expenditures]] ($\mathrm{CapEx}_t$). We deduct the year’s depreciation to get net investment in equipment. To see how much cash is tied up in stocking the stores, we need the changes in both inventory and trade payables.

Let $W_t$ denote noncash operating [[working-capital|working capital]]. It equals noncash operating current assets, such as inventory, less non-interest-bearing operating current liabilities, such as amounts owed to merchandise suppliers. We exclude amounts owed for equipment from $W_t$ because we count equipment purchases when paid. Let $C_t$ denote the cash the chain needs for day-to-day operations and cannot invest elsewhere.

Suppose the business invests only in long-term operating assets, noncash operating working capital and the cash needed for operations. Assume that [[depreciation-amortization|depreciation and amortization]] ($\mathrm{D\&A}_t$) are the only other noncash adjustments. With $\Delta$ denoting the change from one year-end to the next, net reinvestment is
$$
I_t=\mathrm{CapEx}_t-\mathrm{D\&A}_t+\Delta W_t+\Delta C_t.
$$
The entry on [[invested-capital|invested capital]] includes required cash in operating working capital, so its measure corresponds to $W_t+C_t$ here. If we use the change in that sum, we do not add $\Delta C_t$ separately.

For now, suppose opening new stores does not change either chain’s required cash balance. At year-end, A takes delivery of goods costing 20,000 yuan to sell when the new stores open. The supplier offers interest-free credit until next month. If the bill is still unpaid at year-end, inventory and accounts payable both rise by 20,000 yuan. The two changes offset each other, so the purchase adds nothing to this year’s net reinvestment.

If A pays on delivery out of excess cash, accounts payable do not increase. The full 20,000 yuan tied up in inventory then counts toward this year’s net reinvestment.

Suppose A pays on delivery. Its capital expenditures net of depreciation and amortization are 80,000 yuan. Together with the inventory, that brings its net investment in new stores to 100,000 yuan. B invests 800,000 yuan on the same basis. Neither chain makes any other net investment, so A reinvests $10\%$ of NOPAT and B reinvests $80\%$.

How much cash does each chain generate for its shareholders and lenders after reinvestment?

Assume that cash taxes on operations, calculated without the interest deduction, equal the operating tax expense used to calculate NOPAT. If there are no other adjustments, [[free-cash-flow|free cash flow to the firm]] (FCFF) for the year is
$$
\mathrm{FCFF}_t=N_t-I_t=N_t(1-b_t).
$$

For each chain, the expected first-year return on new stores is their projected NOPAT divided by the net investment at year-end. A expects a return of $35\%$ and B expects $25\%$. Which chain expects to earn more from its new stores?

![Amounts in thousands of yuan. Each chain earns 1,000 in NOPAT this year. A reinvests 100 and has 900 in FCFF. Its new stores are expected to earn 35 next year. B reinvests 800 and has 200 in FCFF. Its new stores are expected to earn 200 next year.](#fig-1)
*Amounts are in thousands of yuan. Each bar represents one chain’s NOPAT this year. The return on each arrow applies only to the amount in orange, invested in new stores at year-end.*

B invests eight times as much as A. Despite its lower expected return per yuan invested, B expects its new stores to earn 200,000 yuan next year, compared with 35,000 yuan for A. With earnings at existing stores unchanged, the new stores account for the entire increase in NOPAT. The expected growth rates are
$$
\begin{aligned}
g_A&=\frac{35}{1{,}000}=3.5\%,\\
g_B&=\frac{200}{1{,}000}=20\%.
\end{aligned}
$$
B expects faster NOPAT growth next year, but it generates only 200,000 yuan in FCFF this year, 700,000 yuan less than A.

What if B reinvests more than this year’s NOPAT? Investing 1.3 million yuan would raise its reinvestment rate to $130\%$. In thousands of yuan, FCFF would be $1{,}000-1{,}300=-300$. B could draw on cash reserves or raise funds to cover the 300,000 yuan shortfall.

## Properties

**The reinvestment rate and the return on new stores.**

Let $R$ be the new stores’ first-year NOPAT per yuan of net investment at the end of the previous year. Suppose NOPAT $N_t$ and net reinvestment $I_t$ are both positive in year $t$. The chain invests all of $I_t$ in new stores at year-end. If existing stores earn the same profit in both years, the increase in the chain’s NOPAT in year $t+1$ is the new stores’ contribution, $RI_t$. The growth rate is
$$
\begin{aligned}
g_{t+1}&=\frac{N_{t+1}-N_t}{N_t}\\
&=\frac{RI_t}{N_t}=Rb_t.
\end{aligned}
$$

**Cash for the registers.** The chart assumes that opening new stores leaves each chain’s required cash balance unchanged. Now suppose A withdraws 5,000 yuan from its bank account at year-end to keep as change in the new stores’ registers. Its existing stores still need as much cash as before.

Moving the money from the bank to the registers leaves total cash unchanged. But the extra 5,000 yuan that A must keep in the business is no longer available for distribution to investors. In thousands of yuan, net reinvestment and FCFF become
$$
\begin{aligned}
I&=100+5=105,\\
\mathrm{FCFF}&=1{,}000-105=895.
\end{aligned}
$$
If the stores still need just 5,000 yuan next year, A need not set aside any more cash for change.

Suppose A still expects its new stores to earn the 35,000 yuan shown in the chart. The same earnings now require more capital, so the return on the new stores falls.
$$
\begin{aligned}
b&=\frac{105}{1{,}000}=10.5\%,\\
R&=\frac{35}{105}=\frac13,\\
g&=Rb=\frac13\times10.5\%=3.5\%.
\end{aligned}
$$
The higher reinvestment rate and lower return exactly offset each other, leaving expected profit growth unchanged.

**Higher prices at existing stores.** In the chart, B invests 800,000 yuan this year and expects its new stores to earn 200,000 yuan next year. Suppose higher prices at existing stores add another 50,000 yuan to NOPAT without requiring more capital.

To calculate B’s NOPAT growth rate $g$ and its [[roic|return on incremental invested capital]] (ROIIC), we include the extra 50,000 yuan from existing stores in the increase in NOPAT. To calculate the return $R$ on new stores, we use only the 200,000 yuan those stores are expected to earn. The amounts below are in thousands of yuan.
$$
\begin{aligned}
g&=\frac{200+50}{1{,}000}=25\%,\\
\mathrm{ROIIC}&=\frac{200+50}{800}=31.25\%,\\
R&=\frac{200}{800}=25\%.
\end{aligned}
$$
The two $25\%$ figures have different bases. Profit growth is measured against this year’s NOPAT, and the return on new stores against the investment in those stores.

**Acquisitions.** Suppose instead that B leaves prices unchanged and buys stores from another chain in addition to opening its own. If we include the acquired stores’ earnings in the return calculation, we must include the acquisition cost in the investment base. To isolate organic growth, exclude those earnings from the increase in NOPAT and the acquisition cost from net reinvestment.

## Connections

**Reinvestment for stable growth.**

When estimating [[terminal-value|terminal value]], we can turn the question about store openings around. For a given growth target, how much of each year’s NOPAT must the company reinvest?

Assume that earnings from existing operations remain unchanged and all growth comes from net reinvestment at year-end. Each year’s investment generates a steady annual contribution to NOPAT starting the following year. The return on new invested capital (RONIC) stays at $R>0$. Since $g=Rb$, the required reinvestment rate is
$$
b=\frac{g}{R}.
$$
To grow at $3\%$ a year, the firm must reinvest a fifth of NOPAT at a $15\%$ return. At a $6\%$ return, it must reinvest half. The share of NOPAT left as FCFF falls from $80\%$ to $50\%$. Even if the reinvestment rate stays constant, the amount invested each year rises as NOPAT grows.

## Supplements

### Cash in the registers at closing

When a buyer takes over a store that is already open for business, does it need to supply its own cash for making change? That depends on what the seller transfers with the store.

In 2003, The Pantry (`PTRY`) agreed to acquire the Golden Gallon convenience stores. Section 2.1(a)(xiii) of the purchase agreement listed Cash on Hand among the assets the buyer would acquire. Article I defined it as the change funds needed for daily operations, totaling USD 106,000 across the stores. The definition excluded any excess cash, even if it was in the registers.

If the purchase price already covers the change funds transferred with the stores, adding them to the buyer’s investment would count the same cash twice.

### Treating R&D as investment

Equipment bought for a new store can last several years. Research and development (R&D) spending on a new product may also generate benefits for years to come. Suppose a firm expenses all its R&D costs. For valuation purposes, we treat the portion expected to generate benefits over several years as an investment.

Let $E_t$ be the spending reclassified in year $t$ and $A_t^{\mathrm{RD}}$ the estimated amortization of the R&D asset that year. The original $\mathrm{D\&A}_t$ excludes this amortization.

This reclassification leaves operating tax expense and cash taxes unchanged by assumption. The firm has already deducted the reclassified spending as an expense, so we add it back and deduct the year’s R&D amortization. Adjusted NOPAT and net reinvestment are
$$
\begin{aligned}
N'_t&=N_t+E_t-A_t^{\mathrm{RD}},\\
I'_t&=I_t+E_t-A_t^{\mathrm{RD}}.
\end{aligned}
$$
The two adjustments cancel out when we calculate FCFF, leaving cash flow for the year unchanged.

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

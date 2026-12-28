+++
order = 12
catalog_order = 508
related = ["net-asset-value", "expense-ratio", "market-microstructure-orders", "put-call-parity", "two-layer-portfolio-protection", "credit-spread-and-repo-funding"]
keywords = ["授权参与人", "授权参与商", "AP", "authorized participant", "index construction and ETF creation–redemption", "实物申赎", "跟踪偏离", "申赎套利", "AP 申赎套利", "ETF 折溢价", "跟踪误差"]
passages = [
  { url = "/learning/stochastic.pdf#page=171", order = 135 },
  { url = "/zh/notebook/indices-funds-etfs/#nb-v01-trading", order = 219 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/indices-funds-etfs/"
zh = "NB-V01 · 指数、基金与 ETF"
en = "NB-V01 · Indices, Funds and ETFs"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=171"
zh = "随机过程与金融市场 PDF"
en = "Stochastic Processes and Financial Markets PDF"

[[references]]
author = "S&P Dow Jones Indices"
title = "Methodology Matters"
url = "https://www.spglobal.com/spdji/en/research-insights/index-literacy/methodology-matters/"
lang = "en"
locators = [{ locator = "Selection, Float-Adjusted Market-Cap Weighting and Equal Weighting" }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Exchange-traded funds"
url = "https://www.ecfr.gov/current/title-17/chapter-II/part-270/section-270.6c-11"
lang = "en"
locators = [{ locator = "17 CFR § 270.6c-11(a), definitions and exceptions" }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Updated Investor Bulletin: Exchange-Traded Funds (ETFs)"
url = "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-24"
lang = "en"
locators = [{ locator = "How do ETFs work?" }]

[[references]]
author = "Vanguard"
title = "Index tracking"
url = "https://www.vanguard.ca/en/tools-and-resources/etf-fundamentals/management/index-tracking"
lang = "en"
locators = [{ locator = "Tracking difference, factors affecting tracking difference and tracking error" }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Exchange-Traded Funds, Release No. 33-10695"
url = "https://www.sec.gov/files/rules/final/2019/33-10695.pdf"
lang = "en"
locators = [{ locator = "Intraday indicative values and stale prices", page = 62 }]

[[references]]
author = "Federal Open Market Committee"
title = "Meeting Presentation Materials, July 28–29, 2020"
url = "https://www.federalreserve.gov/monetarypolicy/files/FOMC20200729material.pdf"
lang = "en"
locators = [{ locator = "p. 270 of 325, chart 28, LQD and HYG", page = 20 }]

[[references]]
author = "Karamfil Todorov"
title = "The anatomy of bond ETF arbitrage"
url = "https://www.bis.org/publications/anatomy-bond-etf-arbitrage"
lang = "en"
locators = [{ locator = "Empirical evidence, graphs 5–7 and note 4" }]

[[references]]
author = "United States Congress"
title = "Taxation of regulated investment companies and their shareholders"
url = "https://www.govinfo.gov/content/pkg/USCODE-2024-title26/pdf/USCODE-2024-title26-subtitleA-chap1-subchapM-partI-sec852.pdf"
lang = "en"
locators = [{ locator = "26 USC § 852(b)(6)", page = 4 }]

[[references]]
author = "United States Congress"
title = "Taxability of corporation on distribution"
url = "https://www.govinfo.gov/content/pkg/USCODE-2024-title26/html/USCODE-2024-title26-subtitleA-chap1-subchapC-partI-subpartB-sec311.htm"
lang = "en"
locators = [{ locator = "26 USC § 311(b)(1)" }]
+++

# 指数构建与 ETF 申赎机制

一只跟踪股票指数的 ETF 今天收盘时有折价。单凭这个折价，能说基金没跟上指数吗？

这里用官方收盘价与当日每份净值比较。收盘价低于每份净值，就有折价。基金有没有跟上指数，得比较同一段时间内按净值计算的基金回报和指数回报。

这两种差距各受什么影响？为了跟踪指数，基金经理可能要按指数的编制规则调整持仓，交易成本会影响基金回报。至于场内价格为什么往往接近每份净值，还得看谁能向基金申购或赎回份额，以及这样做要花多少钱。

## 定义

::: definition [股票指数与权重] {#def-index-weights}
**股票指数**按预定规则选取一组股票，衡量它们的整体表现。成分股的**权重**决定它的回报对指数回报有多大影响。

把各只股票的价格换算成同一币种。设第 $i$ 只股票的价格为 $P_i$，按指数规则计入的自由流通股数为 $N_i$。按自由流通市值加权时，其权重为

$$
w_i=\frac{P_i N_i}{\sum_j P_j N_j}.
$$

**等权指数**在每次重设权重时，给 $n$ 只成分股各分配 $1/n$ 的权重。
:::

::: definition [交易所交易基金] {#def-etf}
**交易所交易基金**（ETF）的份额在交易所上市，投资者按市价买卖。基金可以跟踪指数，也可以主动管理。

按美国证券交易委员会（SEC）规则 6c-11 运作的 ETF 是注册的开放式管理型投资公司。基金日常办理申购和赎回时，以规定数量的份额为一组，称为一个**申赎单位**（creation unit）。
:::

::: definition [AP] {#def-ap}
在美国 SEC 规则 6c-11 下，**AP**（authorized participant）须为清算机构的会员或参与者，且该清算机构已在 SEC 注册。AP 与 ETF 或其服务机构订有书面协议，可以按申赎单位提交申购和赎回指令。
:::

::: definition [实物申赎] {#def-in-kind}
在 ETF 的日常实物申赎中，AP（authorized participant）是有权按协议直接向基金申购或赎回份额的机构。

**实物申购**时，AP 按申购清单向基金交付一篮子证券，基金按申赎单位向 AP 发行新份额。**实物赎回**时，AP 按申赎单位把份额交还给基金，基金按赎回清单向 AP 交付一篮子证券。

申购和赎回的清单可以不同。篮子价值与相应份额的净值如有差额，双方用现金结清。
:::

::: definition [折溢价率] {#def-premium-discount}
在计算 ETF [[net-asset-value|每份净值]] $V>0$ 的时点，记每份市价为 $P$。**折溢价率**为

$$
d=\frac{P-V}{V}.
$$

$d>0$ 为溢价，$d<0$ 为折价。按美国 SEC 规则 6c-11，市价采用官方收盘价，若该时点全美最优买卖报价的中点更能反映市场价值，则取该中点。
:::

::: definition [跟踪偏离与跟踪误差] {#def-tracking}
记基金按净值计算的累计总回报率为 $R_F$，同期基准指数的累计总回报率为 $R_I$。两者采用一致的币种、股息再投资和预扣税口径。本文用两者之差衡量这段期间的**跟踪偏离**。

$$
\mathrm{TD}=R_F-R_I.
$$

设 $r_{F,t}$ 和 $r_{I,t}$ 分别是基金和指数第 $t$ 日的总回报率。**日跟踪误差**是样本期内每日回报率之差的样本标准差，这里未作年化。

$$
\mathrm{TE}_{\rm daily}=\operatorname{sd}_t(r_{F,t}-r_{I,t}).
$$
:::

## 例子

**指数权重与基金回报.**

假设用甲、乙两只股票编制两个指数，一个按自由流通市值加权，另一个等权。起初两只股票的自由流通市值相同，甲、乙在两个指数中各占一半。随后甲的股价上涨 $50\%$，乙的股价和两只股票的自由流通股数都不变。在等权指数下一次重设权重前，甲在两个指数中的权重都变为

$$
\frac{1.5}{1.5+1}=60\%.
$$

假设两只基金分别按这两个指数的权重买入甲和乙，期间没有申赎、分红或其他变动。甲涨价后，跟踪市值加权指数的基金无须交易，持仓权重就和指数一致。等权指数重设权重时，跟踪它的基金要卖出一部分甲，用所得买入乙。

![两只基金起初各投 50 美元买甲、50 美元买乙。甲的持仓市值升到 75 美元，乙的仍是 50 美元。跟踪市值加权指数的基金不动，跟踪等权指数的基金卖出 12.50 美元的甲，买入等额的乙，调整后各值 62.50 美元。](#fig-weights)
*每只基金起初投资 100 美元，图中不计交易成本。两条虚线之间的距离表示等权基金从甲转投乙的金额，占调仓前持仓总市值的 10%。*

等权指数只需按规则把权重调回各半。跟踪它的基金要实际买卖股票，调仓时的买卖价差就可能使基金回报落后于指数。[[expense-ratio|基金费用]]也会减少基金回报，出借证券的净收入可以抵消一部分成本。

基金每天都落后于指数，跟踪误差也会很大吗？假设接下来两天指数的回报率都是零，基金每天的回报率都是 $-0.01\%$。每天都落后一个基点，差额没有波动，日跟踪误差就是零。但这两天的跟踪偏离为

$$
\mathrm{TD}=(1-0.0001)^2-1\approx-0.02\%.
$$

## 性质

**实物申赎与套利成本.**

即便基金按净值算出的回报与指数回报相同，场内买家仍可能以低于净值的价格买到份额。若买家是 AP，就可以在场内折价买入一个申赎单位的份额，向基金赎回，再卖出换回的证券。若场内份额有溢价，AP 可以买齐证券向基金申购，再把新份额卖给场内买家。

![上图中，AP 付钱给场内卖方，把买到的 ETF 份额交还给基金，换回证券。下图中，AP 把证券交给基金，取得新份额，卖给场内买方收款。](#fig-exchange)
*左边的买卖只改变份额归谁所有。右边的赎回会减少基金已发行的份额，申购会增加份额。图中略去现金差额。*

折价时买入份额增加了买盘，溢价时卖出份额增加了卖盘，两种交易都有助于缩小市价与净值的差距。AP 能否从中获利，要看两边能同时锁定的成交价。

**买入后赎回.** 假设一个申赎单位有 5 万份。每笔买卖都按所需数量全部成交的均价计算，收支按每份 ETF 折算，单位为美元。

AP 从场内卖方买入份额，成交均价记作 $P_{\rm ask}$。卖出赎回所得证券的收入经现金差额调整后为 $B$，另有赎回费、融资费等成本 $c_R$。每份净收益为

$$
\pi_R=B-P_{\rm ask}-c_R.
$$

若 $B=99.96$，$P_{\rm ask}=99.92$，$c_R=0.02$，AP 每份赚 0.02 美元，一个申赎单位共赚 1,000 美元。

**申购后卖出.** AP 把新份额卖给场内买方，成交均价记作 $P_{\rm bid}$。买齐申购所需证券的支出经现金差额调整后为 $A$，其余成本为 $c_C$。每份净收益为

$$
\pi_C=P_{\rm bid}-A-c_C.
$$

若 $A=100.04$，$c_C=0.02$，申购总成本就是每份 100.06 美元。场内卖出均价为 100.10 美元时，每份赚 0.04 美元。若只能卖到 100.05 美元，每份就亏 0.01 美元。

## 关联

**报价与篮子价值.**

即使盘中参考净值（iNAV）显示每份 100 美元，AP 也未必能按这个价格买齐申购所需的证券。假设某只股票的[[market-microstructure-orders|订单簿]]上，最优卖价对应的股数不够，加上更高价位的卖单才够。AP 若要立即买齐，就得为一部分股票付更高的价钱。若 ETF 持有海外股票，当地市场收盘后，参考净值还可能沿用当地收盘时的股价。

赎回时要看换回的证券能卖多少钱。以债券 ETF 为例，iShares 旗下的 `LQD` 跟踪美元计价的投资级公司债指数。美联储 2020 年 7 月的会议材料显示，当年 3 月 `LQD` 的市价一度比每份净值低约 $5\%$。

债券成交稀少时，计算基金净值所用的估价可能落后于行情。赎回篮子也可能只包含基金持有的部分债券。单凭这 $5\%$ 的折价，既看不出基金回报与指数回报相差多少，也算不出 AP 按所需数量卖出整篮债券能收回多少钱。

## 补充

### 美国基金实物赎回的税务处理

按美国联邦税法第 852(b)(6) 条，符合该部分税法规定的受监管投资公司（RIC）应持有人要求赎回份额时，交付证券这一步不适用第 311(b) 条。基金通常无须视同按公允市价卖出这些证券并确认利得。

假设基金分两批买入同一只股票，两批股数相同，每股计税基础不同。赎回时若交出计税基础较低的一批，基金就留下了计税基础较高的一批。假设日后按同样的价格卖出同样股数，无论卖哪一批都有利得。卖出计税基础较高的一批，基金确认的利得就较少。

第 852(b)(6) 条没有规定先交出哪一批，也不免除投资者自身的纳税义务。

# index construction, ETF creation and redemption

An ETF tracking a stock index closes at a discount. Does that mean the fund has fallen behind its index?

Here we use the official closing price. A discount means that price is below the fund’s net asset value (NAV) per share for the day. To see how closely the fund tracked its index, we compare its return based on NAV with the index return over the same period.

What affects each of these gaps? A manager may need to trade to keep the portfolio in line with the index, and trading costs reduce the fund’s return. To understand why the market price tends to stay close to NAV per share, it helps to know who can create and redeem shares and what those transactions cost.

## Definition

::: definition [Stock index and weights] {#def-index-weights}
A **stock index** measures the performance of a group of stocks selected according to specified rules. A constituent’s **weight** determines how much its return contributes to the index return.

Express all stock prices in the same currency. Let $P_i$ be the price of stock $i$ and $N_i$ the number of shares in its free float under the index rules. Its weight in a float-adjusted market-cap index is

$$
w_i=\frac{P_i N_i}{\sum_j P_j N_j}.
$$

An **equal-weight index** assigns each of its $n$ stocks a weight of $1/n$ at each reset.
:::

::: definition [Exchange-traded fund] {#def-etf}
An **exchange-traded fund** (ETF) issues shares that are listed and traded on an exchange at market prices. An ETF may track an index or be actively managed.

An ETF operating under US Securities and Exchange Commission (SEC) Rule 6c-11 is a registered open-end management investment company. In the ordinary course of business, it issues and redeems shares in blocks of a specified size called **creation units**.
:::

::: definition [Authorized participant] {#def-ap}
Under US SEC Rule 6c-11, an **authorized participant** (AP) is a member or participant of an SEC-registered clearing agency. A written agreement with the ETF or one of its service providers entitles the AP to place orders to purchase and redeem creation units.
:::

::: definition [In-kind creation and redemption] {#def-in-kind}
An authorized participant (AP) is an institution with an agreement allowing it to create and redeem shares directly with an ETF.

In an **in-kind creation**, the AP delivers a designated basket of securities to the fund in exchange for newly issued shares in blocks called creation units. In an **in-kind redemption**, the AP returns one or more creation units and receives the designated redemption basket of securities.

Creation and redemption baskets can differ. A cash payment makes up any difference between the basket’s value and the net asset value of the shares exchanged.
:::

::: definition [Premium or discount] {#def-premium-discount}
Let $V>0$ be an ETF’s [[net-asset-value|net asset value per share]] and $P$ the market price of a share at the valuation time. The **premium or discount** as a fraction of net asset value is

$$
d=\frac{P-V}{V}.
$$

A positive value indicates a premium, a negative value a discount. US SEC Rule 6c-11 uses the official closing price or, if more representative of market value, the midpoint of the national best bid and offer at the valuation time.
:::

::: definition [Tracking difference and tracking error] {#def-tracking}
Let $R_F$ be the fund’s cumulative total return based on net asset value and $R_I$ the benchmark’s cumulative total return over the same period. Use consistent currency, dividend reinvestment and withholding tax conventions. The **tracking difference** for the period is

$$
\mathrm{TD}=R_F-R_I.
$$

Let $r_{F,t}$ and $r_{I,t}$ be the fund and index total returns on day $t$. We measure **daily tracking error** as the sample standard deviation of the daily return differences, without annualizing it.

$$
\mathrm{TE}_{\rm daily}=\operatorname{sd}_t(r_{F,t}-r_{I,t}).
$$
:::

## Examples

**Index weights and fund returns.**

Consider two indices of stocks A and B. One weights the stocks by float-adjusted market capitalization and the other weights them equally. The two stocks initially have the same float-adjusted market cap, so the stocks start with equal weights in both indices. A’s price rises $50\%$ while B’s stays flat. Neither stock’s free float changes. Just before the equal-weight index resets, A’s weight in both indices is

$$
\frac{1.5}{1.5+1}=60\%.
$$

Suppose two funds replicate these indices by holding A and B in the prescribed weights. Assume no creations, redemptions, dividends or other changes during the period. After A rises, the cap-weighted fund still matches its index without trading. When the equal-weight index resets, the fund tracking it sells some A and uses the proceeds to buy B.

![Each fund starts with USD 50 in A and USD 50 in B. The position in A rises to USD 75 and B stays at USD 50. The cap-weighted fund keeps its holdings. The equal-weight fund sells USD 12.50 of A and buys USD 12.50 of B, leaving USD 62.50 in each.](#fig-weights)
*Each fund starts with USD 100. The gap between the dashed lines shows the amount shifted from A to B, or 10% of the portfolio’s value just before rebalancing. The chart ignores trading costs.*

The index resets its weights by calculation. The fund trades to match them, and bid–ask spreads can cause its return to lag the index. [[expense-ratio|Fund expenses]] also reduce returns. Net securities lending revenue can offset some of these costs.

How large is the tracking error if the fund consistently lags? Suppose the index is flat on each of the next two days and the fund returns $-0.01\%$ each day. The daily shortfall is always one basis point, so daily tracking error is zero. The two-day tracking difference is

$$
\mathrm{TD}=(1-0.0001)^2-1\approx-0.02\%.
$$

## Properties

**In-kind transactions and the cost of arbitrage.**

Even when a fund’s NAV return matches the index return, its shares can trade at a discount on the exchange. An AP can buy enough shares for a creation unit, redeem them with the fund and sell the securities it receives. When the shares trade at a premium, the AP can buy the creation basket, exchange it for new ETF shares and sell them on the exchange.

![In a redemption trade, the AP pays a seller for ETF shares, returns them to the fund and receives securities. In a creation trade, the AP delivers securities to the fund and receives new shares to sell to a buyer.](#fig-exchange)
*Trades on the left change who owns the shares. On the right, redemption reduces the number of shares outstanding and creation increases it. Cash balancing amounts are omitted.*

Buying ETF shares at a discount adds demand, while selling at a premium adds supply. Both can narrow the gap between the share price and net asset value. Profit depends on the prices the AP can lock in on both sides of the trade.

**Buy and redeem.** Suppose a creation unit contains 50,000 shares. We use average execution prices for the full quantities and express costs and proceeds in US dollars per ETF share.

The AP buys ETF shares from sellers on the exchange at an average price of $P_{\rm ask}$. Let $B$ be the proceeds from selling the redemption basket, adjusted for any cash balancing amount, and $c_R$ the remaining costs, including redemption and financing fees. Net profit per share is

$$
\pi_R=B-P_{\rm ask}-c_R.
$$

With $B=99.96$, $P_{\rm ask}=99.92$ and $c_R=0.02$, the AP earns USD 0.02 per share, or USD 1,000 per creation unit.

**Create and sell.** The AP sells the new shares to buyers on the exchange at an average price of $P_{\rm bid}$. Let $A$ be the cost of buying the creation basket, adjusted for any cash balancing amount, and $c_C$ the remaining costs. Net profit per share is

$$
\pi_C=P_{\rm bid}-A-c_C.
$$

With $A=100.04$ and $c_C=0.02$, creating shares costs USD 100.06 each. An average sale price of USD 100.10 leaves a profit of USD 0.04 a share. At USD 100.05 the AP loses USD 0.01 a share.

## Connections

**Quotes and basket values.**

Even if the intraday indicative value (iNAV) is USD 100 per ETF share, the AP may have to pay more to buy the basket. Suppose the best offer in one stock’s [[market-microstructure-orders|order book]] covers only part of the required quantity. To fill the order immediately, the AP must pay higher prices for the rest, assuming enough shares are on offer. For stocks trading overseas, the indicative value may still reflect local closing prices after those markets close.

On redemption, the question is how much the AP can get for the securities. Consider `LQD`, an iShares ETF tracking an index of investment-grade corporate bonds denominated in US dollars. The Federal Reserve’s July 2020 meeting materials show the ETF trading about $5\%$ below NAV per share at one point in March 2020.

When bonds trade infrequently, the prices used to calculate NAV can lag the market. The redemption basket may also include only a subset of the bonds the fund holds. That $5\%$ discount alone tells us neither how the fund performed relative to the index nor how much the AP could raise by selling the full redemption basket.

## Supplements

### US tax treatment of in-kind redemptions

Under section 852(b)(6) of the US Internal Revenue Code, section 311(b) does not apply when a qualifying regulated investment company (RIC) distributes securities in redemption of its shares at a shareholder’s request. The fund generally need not recognize gains on those securities as if it had sold them at fair market value.

Suppose a fund holds two lots of the same stock with equal numbers of shares but different tax bases per share. Delivering the lower-basis lot leaves the higher-basis lot in the fund. Assume the fund later sells the same number of shares at the same price regardless of which lot it kept. If both alternatives produce a gain, the gain is smaller on the higher-basis lot.

Section 852(b)(6) neither prescribes which lot to deliver first nor exempts investors from their own tax obligations.

# 图源 / Figure sources

```tikz fig-weights zh
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize},line width=.65pt]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{92351D}
\definecolor{navy}{HTML}{2C4966}
\node[anchor=west,text=navy] at (-.1,4.33) {持仓市值（美元）};
\fill[sea!75] (4.05,4.19) rectangle (4.35,4.49);
\node[anchor=west,text=sea] at (4.35,4.34) {甲};
\fill[rust!70] (6.06,4.19) rectangle (6.36,4.49);
\node[anchor=west,text=rust] at (6.36,4.34) {乙};
\node[anchor=west] at (-.1,3.40) {起初};
\fill[sea!17] (2.61,3.06) rectangle (4.71,3.74);
\fill[rust!16] (4.71,3.06) rectangle (6.81,3.74);
\node[text=sea] at (3.66,3.4) {$50$};
\node[text=rust] at (5.76,3.4) {$50$};
\node[anchor=west] at (-.1,2.31) {甲上涨 50\%};
\fill[sea!17] (2.61,1.97) rectangle (5.76,2.65);
\fill[rust!16] (5.76,1.97) rectangle (7.86,2.65);
\node[text=sea] at (4.18,2.31) {$75$};
\node[text=rust] at (6.81,2.31) {$50$};
\draw[navy,dashed] (5.235,1.97)--(5.235,.79);
\draw[navy,dashed] (5.76,1.97)--(5.76,.79);
\draw[navy,<->] (5.235,1.38)--(5.76,1.38);
\node[anchor=east,text=navy] at (5.19,1.38) {调仓 $12.50$};
\node[anchor=west] at (-.1,.45) {恢复等权};
\fill[sea!17] (2.61,.11) rectangle (5.235,.79);
\fill[rust!16] (5.235,.11) rectangle (7.86,.79);
\node[text=sea] at (3.92,.45) {$62.50$};
\node[text=rust] at (6.55,.45) {$62.50$};
\end{tikzpicture}
```

```tikz fig-weights en
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize},line width=.65pt]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{92351D}
\definecolor{navy}{HTML}{2C4966}
\node[anchor=west,text=navy] at (-.1,4.33) {Holdings (USD)};
\fill[sea!75] (4.05,4.19) rectangle (4.35,4.49);
\node[anchor=west,text=sea] at (4.35,4.34) {Stock A};
\fill[rust!70] (6.06,4.19) rectangle (6.36,4.49);
\node[anchor=west,text=rust] at (6.36,4.34) {Stock B};
\node[anchor=west] at (-.1,3.40) {Initially};
\fill[sea!17] (2.61,3.06) rectangle (4.71,3.74);
\fill[rust!16] (4.71,3.06) rectangle (6.81,3.74);
\node[text=sea] at (3.66,3.4) {$50$};
\node[text=rust] at (5.76,3.4) {$50$};
\node[anchor=west] at (-.1,2.31) {A rises 50\%};
\fill[sea!17] (2.61,1.97) rectangle (5.76,2.65);
\fill[rust!16] (5.76,1.97) rectangle (7.86,2.65);
\node[text=sea] at (4.18,2.31) {$75$};
\node[text=rust] at (6.81,2.31) {$50$};
\draw[navy,dashed] (5.235,1.97)--(5.235,.79);
\draw[navy,dashed] (5.76,1.97)--(5.76,.79);
\draw[navy,<->] (5.235,1.38)--(5.76,1.38);
\node[anchor=east,text=navy] at (5.19,1.38) {Trade $12.50$};
\node[anchor=west] at (-.1,.45) {Equal weights};
\fill[sea!17] (2.61,.11) rectangle (5.235,.79);
\fill[rust!16] (5.235,.11) rectangle (7.86,.79);
\node[text=sea] at (3.92,.45) {$62.50$};
\node[text=rust] at (6.55,.45) {$62.50$};
\end{tikzpicture}
```

```tikz fig-exchange zh
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize},line width=.65pt]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{893C20}
\definecolor{navy}{HTML}{2C4966}
\tikzset{entity/.style={minimum height=1.18cm,minimum width=1.35cm,rounded corners=2pt,fill=black!5,align=center,text=navy}}
\node[anchor=west,text=navy] at (-.66,4.96) {\bfseries 场内折价买入后赎回};
\node[entity] (a) at (0,3.76) {场内\\卖方};
\node[entity,fill=sea!10] (b) at (3.42,3.76) {AP};
\node[entity] (c) at (6.84,3.76) {基金};
\draw[->,sea] (.68,3.99)--(2.74,3.99) node[midway,above] {ETF 份额};
\draw[->,rust] (2.74,3.53)--(.68,3.53) node[midway,below] {价款};
\draw[->,sea] (4.1,3.99)--(6.16,3.99) node[midway,above] {交回份额};
\draw[->,rust] (6.16,3.53)--(4.1,3.53) node[midway,below] {赎回篮子};
\draw[black!18] (-.66,2.68)--(7.51,2.68);
\node[anchor=west,text=navy] at (-.66,2.18) {\bfseries 申购后在场内溢价卖出};
\node[entity] (d) at (0,.99) {场内\\买方};
\node[entity,fill=sea!10] (e) at (3.42,.99) {AP};
\node[entity] (f) at (6.84,.99) {基金};
\draw[->,sea] (2.74,1.22)--(.68,1.22) node[midway,above] {ETF 份额};
\draw[->,rust] (.68,.76)--(2.74,.76) node[midway,below] {价款};
\draw[->,sea] (6.16,1.22)--(4.1,1.22) node[midway,above] {新发份额};
\draw[->,rust] (4.1,.76)--(6.16,.76) node[midway,below] {申购篮子};
\end{tikzpicture}
```

```tikz fig-exchange en
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize},line width=.65pt]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{893C20}
\definecolor{navy}{HTML}{2C4966}
\tikzset{entity/.style={minimum height=1.18cm,minimum width=1.35cm,rounded corners=2pt,fill=black!5,align=center,text=navy}}
\node[anchor=west,text=navy] at (-.66,4.96) {\bfseries Buy ETF shares at a discount, then redeem};
\node[entity] (a) at (0,3.76) {Market\\seller};
\node[entity,fill=sea!10] (b) at (3.42,3.76) {AP};
\node[entity] (c) at (6.84,3.76) {Fund};
\draw[->,sea] (.68,3.99)--(2.74,3.99) node[midway,above] {ETF shares};
\draw[->,rust] (2.74,3.53)--(.68,3.53) node[midway,below] {Cash};
\draw[->,sea] (4.1,3.99)--(6.16,3.99) node[midway,above] {ETF shares};
\draw[->,rust] (6.16,3.53)--(4.1,3.53) node[midway,below] {Basket};
\draw[black!18] (-.66,2.68)--(7.51,2.68);
\node[anchor=west,text=navy] at (-.66,2.18) {\bfseries Create ETF shares, then sell at a premium};
\node[entity] (d) at (0,.99) {Market\\buyer};
\node[entity,fill=sea!10] (e) at (3.42,.99) {AP};
\node[entity] (f) at (6.84,.99) {Fund};
\draw[->,sea] (2.74,1.22)--(.68,1.22) node[midway,above] {ETF shares};
\draw[->,rust] (.68,.76)--(2.74,.76) node[midway,below] {Cash};
\draw[->,sea] (6.16,1.22)--(4.1,1.22) node[midway,above] {New shares};
\draw[->,rust] (4.1,.76)--(6.16,.76) node[midway,below] {Basket};
\end{tikzpicture}
```

+++
order = 25
catalog_order = 557
related = ["margin-collateral", "gross-net-exposure", "securities-settlement", "put-call-parity"]
aliases = ["卖空股票", "selling short"]
keywords = ["做空", "融券卖出", "借券卖出", "股票卖空", "空头回补", "逼空", "借券费", "股息补偿", "空头占比", "buy to cover", "stock borrow fee", "short squeeze", "short interest ratio", "days to cover"]
passages = [
  { url = "/zh/notebook/long-short-market-neutral/#nb-p02-economics", order = 229 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/long-short-market-neutral/"
zh = "NB-P02 · 股票多空与市场中性"
en = "NB-P02 · Long–Short Equity and Market Neutrality"

[[references]]
author = "US Securities and Exchange Commission"
title = "Regulation SHO — Definition of “short sale” and marking requirements"
url = "https://www.ecfr.gov/current/title-17/section-242.200"
lang = "en"
locators = [{ locator = "17 CFR § 242.200(a)–(f), sale, ownership and net position" }]

[[references]]
author = "US Securities and Exchange Commission"
title = "Investor Bulletin: An Introduction to Short Sales"
url = "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-51"
lang = "en"
locators = [{ locator = "What is a short sale? How does short selling work?" }]

[[references]]
author = "Interactive Brokers"
title = "Borrow Fee Details"
url = "https://ibkrguides.com/reportingreference/reportguide/borrowfeedetails.htm"
lang = "en"
locators = [{ locator = "Price, Value, Fee Rate and Borrow Fee" }]

[[references]]
author = "Interactive Brokers"
title = "What is the difference between USD Debit Interest and USD Net Short Stock Interest?"
url = "https://www.interactivebrokers.com/support/faq/content/difference-between-usd-debit-interest-41559475"
lang = "en"
locators = [{ locator = "Short sale collateral interest and borrow fees" }]

[[references]]
author = "Interactive Brokers"
title = "Overview of short stock buy-ins & close-outs"
url = "https://www.interactivebrokers.com/support/faq/content/overview-short-stock-buy-ins-1169378013"
lang = "en"
locators = [{ locator = "2. Loan Recall" }]

[[references]]
author = "FINRA"
title = "Rule 4210. Margin Requirements"
url = "https://www.finra.org/rules-guidance/rulebooks/finra-rules/4210"
lang = "en"
locators = [{ locator = "(b) and (c)(2)–(3), initial margin and stock sold short" }]

[[references]]
author = "US Securities and Exchange Commission"
title = "Key Points About Regulation SHO"
url = "https://www.sec.gov/investor/pubs/regsho.htm"
lang = "en"
locators = [{ locator = "FAQ 7, short squeezes" }]

[[references]]
author = "FINRA"
title = "Short Interest — What It Is, What It Is Not"
url = "https://syndication.finra.org/content/short-interest-what-it-what-it-not"
lang = "en"
locators = [{ locator = "What Is Short Interest? Short positions versus daily short sale volume" }]

[[references]]
author = "FINRA"
title = "Rule 4560. Short-Interest Reporting"
url = "https://www.finra.org/rules-guidance/rulebooks/finra-rules/4560"
lang = "en"
locators = [{ locator = "(a)–(c), designated settlement dates and reportable short positions" }]

[[references]]
author = "FINRA"
title = "Equity Short Interest Metadata"
url = "https://www.finra.org/sites/default/files/Equity_Short_Interest_Data_File_Download_API.pdf"
lang = "en"
locators = [{ locator = "Data Dictionary, currentShortShareNumber, averageShortShareNumber and daysToCoverNumber", page = 5 }]

[[references]]
author = "US Securities and Exchange Commission"
title = "Regulation SHO — Borrowing and delivery requirements"
url = "https://www.ecfr.gov/current/title-17/section-242.203"
lang = "en"
locators = [{ locator = "17 CFR § 242.203(b)(1)–(2), locates and exceptions" }]

[[references]]
author = "US Securities and Exchange Commission"
title = "Regulation SHO — Circuit breaker"
url = "https://www.ecfr.gov/current/title-17/section-242.201"
lang = "en"
locators = [{ locator = "17 CFR § 242.201(a) and (b), covered securities, trigger, price test and exceptions" }]

[[references]]
author = "US Securities and Exchange Commission"
title = "Responses to Frequently Asked Questions Concerning Rule 201 of Regulation SHO"
url = "https://www.sec.gov/rules-regulations/staff-guidance/trading-markets-frequently-asked-questions-7"
lang = "en"
locators = [{ locator = "Questions 1.1, 1.3 and 2.1, regular trading hours, dissemination of the trigger and the following trading day" }]

[[references]]
author = "The Arbitrage Funds"
title = "The Arbitrage Event-Driven Fund, Summary Prospectus, September 30, 2018"
url = "https://www.sec.gov/Archives/edgar/data/1105076/000110465918059471/a18-21120_7497k.htm"
lang = "en"
locators = [{ locator = "Convertible Arbitrage" }]
+++

# 卖空

投资者卖空股票，通常在交收时把借来的股票交给买方，日后再买回同种股票还给出借人。

买回价低于卖出价，卖空者也未必赚钱。借股通常要付借券费。如果公司在借券期间派发现金股息，卖空者还得向出借人支付股息补偿。股价要跌到多少，两次成交的价差才够抵付这两笔支出？

## 定义

::: definition [卖空] {#def-short-sale}
按美国证券交易委员会（SEC）的 Regulation SHO 第 200 条，以下两种情形都属于**卖空**（short sale）。一是卖方卖出自己并不拥有的证券。二是卖方用借来的证券完成卖出交易的[[securities-settlement|交收]]，无论是卖方自己借入，还是他人代为借入。

对一般投资者，已买入但尚未收到的股票也可以计入持股。规则认定投资者拥有的股数以其净多头股数为限。
:::

::: definition [回补] {#def-cover}
**回补**（buy to cover）指买入先前卖空的同种证券，平掉部分或全部空头头寸。把借来的证券归还给出借人称为**还券**。
:::

::: definition [未平仓卖空股数] {#def-short-interest}
一只股票在统计日尚未回补的股数合计称为**未平仓卖空股数**（short interest）。按美国金融业监管局（FINRA）规则第 4560 条，会员机构以指定交收日收市时为准，汇总客户账户和自营账户中须申报的空头头寸。只有卖空交易已经交收或已到交收日，相应头寸才计入统计。

记未平仓卖空股数为 $Q$，同日的自由流通股数为 $F>0$，则空头占自由流通股的比例为 $Q/F$。
:::

::: definition [回补天数] {#def-days-to-cover}
**回补天数**（days to cover）表示按选定期间的日均成交量计算，未平仓卖空股数相当于多少个交易日的成交量。记一只股票在统计日的未平仓卖空股数为 $Q$，这段期间的日均成交股数为 $\bar V>0$，则
$$
\mathrm{DTC}=\frac{Q}{\bar V}.
$$
:::

## 例子

**卖空的盈亏平衡价.**

假设你以每股 50 美元卖空一只股票，后来以每股 38 美元回补。股价跌了 $24\%$，每股价差为 12 美元。借券期间共计费 360 天，这笔价差够不够付借券费和股息补偿？

以下金额都按每股计算。记卖出价为 $P_0$，买回价为 $P_1$，累计借券费为 $B$，股息补偿为 $D$。暂不计利息、税费和其他交易成本。给定 $B$ 和 $D$，每股损益 $\Pi$ 和使损益恰好为零的买回价 $P_*$ 分别为
$$
\begin{aligned}
\Pi&=P_0-P_1-B-D,\\
P_*&=P_0-B-D.
\end{aligned}
$$

借券费可以按日计提，每股的计费基数和年化借券费率都可能变化。记第 $j$ 天的计费基数为 $A_j$，年化借券费率为 $b_j$。若按一年 360 天折算日费率，共计费 $n$ 天，则
$$
B=\sum_{j=1}^n\frac{A_j b_j}{360}.
$$

本例假设这 360 天里，每股的计费基数始终为 50 美元，年化借券费率为 $28\%$，另需支付每股 2 美元的股息补偿。以美元计，
$$
\begin{aligned}
B&=360\times\frac{50\times0.28}{360}=14,\\
P_*&=50-14-2=34.
\end{aligned}
$$

![买回价每升高 1 美元，价差和每股损益都下降 1 美元。两线相距 16 美元。买回价为 38 美元时，价差为正 12 美元，扣除支出后每股亏损 4 美元。](#fig-cover)
*图中只改变买回价，计费天数、借券费和股息补偿都保持不变。在阴影区域内，股价虽已下跌，价差仍不够抵付两项支出。*

以每股 38 美元回补，12 美元的价差抵不过 16 美元的支出，每股还亏 4 美元。按这些条件，买回价要低于 34 美元才能赚钱。

卖空所得能否计息，取决于券商和账户条款。以 Interactive Brokers（IBKR）为例，对账单上的净融券利息（Net Short Stock Interest）已经合并计算了卖空担保金利息和借券费。按对账单上的正负号把这一净额计入损益后，就不用再加利息或扣借券费。

## 性质

**召回与逼空.**

上例假定你能一直借到股票，等到股价跌至 38 美元再回补。出借人也可以提前要求还券，这叫作**召回**（recall）。以 IBKR 为例，如果出借人在卖空交易交收后召回股票，券商会先尝试向其他出借人借股。若未能及时借到，原出借人可以在市场上强制买回股票，IBKR 再按客户已交收的空头持仓分摊买回的股数。

即使出借人没有召回股票，股价上涨也可能迫使卖空者回补。卖空股票通常要交[[margin-collateral|初始保证金]]。股价越高，买回股票花的钱就越多。股价没有上限，卖空者的潜在亏损也就没有上限。账户净权益一旦低于[[margin-collateral|维持保证金]]要求，券商可以要求客户补交保证金，也可以直接平仓。

股价急升或股票突然难借时，许多卖空者可能同时买入平仓。集中的回补买盘又可能推高股价，迫使更多卖空者回补，形成**逼空**（short squeeze）。

如果把一只股票的全部空头头寸都回补，所需的股数相当于平常几天的成交量？假设某日未平仓卖空股数为 300 万股。本例选取截至当日的 20 个交易日，若这段时间日均成交 60 万股，回补天数就是
$$
\frac{300\ \text{万股}}{60\ \text{万股／日}}=5\ \text{日}.
$$
每天的成交量会变，买方也未必都在回补。这个比值无法告诉我们卖空者会不会在五天内全部平仓。

计算日均成交量时，所选的期间也会影响结果。例如，FINRA 的场外股票数据从上一个指定交收日的次日算到本次指定交收日，只计交易日，遇到拆股还要调整成交量。

一天的卖空成交量和收市时的未平仓卖空股数也有区别。例如，你上午卖空 100 股，下午全部买回，当天的卖空成交量就增加了 100 股，收市时却没有留下空头头寸。

## 关联

**对冲与套利中的借券.**

可转债能转换成的股票称为正股。正股下跌时，可转债的价值也可能随之下降。持有可转债的投资者可以同时卖空正股，用卖空所得的价差抵消一部分损失。

有些套利交易也要借股。以[[put-call-parity|看涨看跌平价关系]]为例，假设股票不分红，欧式看涨期权和看跌期权的标的、到期日和行权价 $K$ 都相同。记到期股价为 $S_T$。买入看涨期权、卖出看跌期权，到期时每股净所得为 $S_T-K$。若买入一股股票并借入行权价的现值 $\mathrm{PV}(K)$，到期偿还本息 $K$ 后，剩下的价值也是 $S_T-K$。

以下价格均按每股计算。记看涨期权的买入价为 $C$，看跌期权的卖出价为 $P$，股票的卖空价为 $S$。若
$$
C-P<S-\mathrm{PV}(K),
$$
买入看涨期权、卖出看跌期权的成本就更低。套利者可以做这组期权交易，同时卖空一股股票并存入 $\mathrm{PV}(K)$。两组交易的到期收支恰好相抵，期初则有价差收入。借不到股票，这笔交易就做不成。即使借得到，借券费也可能抵消全部价差。

## 补充

### 美国的券源确认与卖空价格限制

**券源确认.** 按 Regulation SHO 第 203(b) 条，券商在接受客户的股票卖空委托前，通常须完成券源确认（locate）并留存记录。券商可以事先借入股票或作出真实的借券安排。即使尚未借入或安排借券，只要有合理依据相信能及时借到股票用于交收，也可以满足这一要求。到了交收日，仍要向买方交付股票。

**卖空价格限制.** 第 201 条适用于美国全国市场系统股票（NMS stock）。常规交易时段内，主要上市交易所根据综合行情中的合格成交价，判断股价较前一交易日收盘价是否下跌了至少 $10\%$。交易所认定达到这一跌幅后，须通知相应的行情信息处理机构。该机构发布触发消息后，限制才生效。

在当天余下的时间和下一交易日，只要全国最优买价在持续计算和发布，交易场所通常就须采取措施，防止卖空委托以等于或低于当时全国最优买价的价格展示或成交。

例如，前一交易日收盘价为 50 美元，常规交易时段的合格成交价跌至 45 美元就达到了触发条件。限制生效后，判断一笔新卖空委托能否展示，要看当时的全国最优买价。若这一买价为 44.98 美元，普通卖空委托的报价就须高于 44.98 美元。对于首次展示时报价已高于全国最优买价的委托如何成交，以及标为 short exempt 的委托如何处理，规则另有规定。

# short selling

An investor who sells a stock short typically delivers borrowed shares to the buyer at settlement. The investor can later buy shares of the same stock to return to the lender.

A short seller can lose money even if the stock falls. The seller usually pays a fee to borrow the shares. If the company pays a cash dividend during the loan, the seller also owes the lender a payment in lieu of the dividend. How far must the price fall to cover both costs?

## Definition

::: definition [Short sale] {#def-short-sale}
Rule 200 of Regulation SHO, issued by the US Securities and Exchange Commission (SEC), defines a **short sale** as a sale of a security the seller does not own or a sale [[securities-settlement|settled]] by delivering a security borrowed by or on behalf of the seller.

For an ordinary investor, ownership under the rule is limited to the size of the net long position. Shares bought but not yet received can count toward that position.
:::

::: definition [Buying to cover] {#def-cover}
A short seller **buys to cover** by purchasing the same security sold short to close part or all of the position. The seller repays the stock loan by returning the borrowed shares to the lender.
:::

::: definition [Short interest] {#def-short-interest}
A stock’s **short interest** is the total number of shares held short in reportable positions as of a specified date. Under Rule 4560 of the US Financial Industry Regulatory Authority (FINRA), member firms report open short positions in customer and proprietary accounts as of the close of business on the designated settlement date. They include only positions arising from short sales that have settled or reached their settlement date by then.

If short interest is $Q$ shares and the free float on that date is $F>0$ shares, short interest as a fraction of the float is $Q/F$.
:::

::: definition [Days to cover] {#def-days-to-cover}
**Days to cover** measures how many days of average trading volume would match the shares held short. Let $Q$ be the number of shares held short on the reporting date and $\bar V>0$ the average daily share volume over a specified period. Then
$$
\mathrm{DTC}=\frac{Q}{\bar V}.
$$
:::

## Examples

**The break-even price.**

Suppose you sell a stock short at USD 50 a share and cover at USD 38. The stock has fallen $24\%$, a difference of USD 12 per share. Is that enough to cover 360 days of borrow fees and the payments in lieu of dividends?

All amounts are per share. Let $P_0$ and $P_1$ be the sale and cover prices, $B$ the total borrow fees and $D$ the total payments in lieu of dividends. Ignore interest, taxes and other trading costs. With $B$ and $D$ fixed, profit $\Pi$ and the break-even cover price $P_*$ are
$$
\begin{aligned}
\Pi&=P_0-P_1-B-D,\\
P_*&=P_0-B-D.
\end{aligned}
$$

Borrow fees can accrue daily. On day $j$, let $A_j$ be the amount per share on which the fee is charged and $b_j$ the annualized fee rate. Both can change from day to day. For $n$ days of fees on a 360-day basis,
$$
B=\sum_{j=1}^n\frac{A_j b_j}{360}.
$$

For this example, assume a constant fee base of USD 50 per share and an annual rate of $28\%$ for all 360 days. You also owe USD 2 per share in lieu of dividends. In US dollars,
$$
\begin{aligned}
B&=360\times\frac{50\times0.28}{360}=14,\\
P_*&=50-14-2=34.
\end{aligned}
$$

![Each dollar added to the cover price reduces both the price difference and profit by one dollar. The lines are USD 16 apart. Covering at USD 38 gives a positive price difference of USD 12 and a loss of USD 4 per share.](#fig-cover)
*Only the cover price varies. The loan period, borrow fees and payments in lieu of dividends stay fixed. In the shaded region, the stock has fallen by less than the two costs combined.*

At a cover price of USD 38, the USD 12 difference between the sale and cover prices falls short of the USD 16 in costs. You lose USD 4 per share. On these terms you make money only if you cover below USD 34.

Whether you earn interest on short sale proceeds depends on the broker and the terms of your account. Interactive Brokers (IBKR), for example, combines interest on short sale collateral and borrow fees in a single statement entry, Net Short Stock Interest. If you include that credit or debit in your profit calculation, do not add interest or subtract borrow fees again.

## Properties

**Recalls and short squeezes.**

The example assumes you can keep the shares on loan until the price drops to USD 38. The lender can **recall** the shares earlier. If a recall comes in after settlement, IBKR first tries to borrow replacement shares from another lender. If it cannot find them in time, the original lender can buy the shares in the market. IBKR then allocates the buy-in among clients based on their settled short positions.

Even without a recall, rising prices may force a short seller to cover. Selling stock short generally requires [[margin-collateral|initial margin]]. As the price rises, so does the cost of buying the stock back. With no upper limit on the stock price, potential losses are unlimited. If account equity falls below the [[margin-collateral|maintenance margin]] requirement, the broker can demand more margin or close the position.

A **short squeeze** can occur when a sharp price increase or a sudden shortage of shares to borrow puts pressure on many short sellers to cover. Their purchases can drive the price up further, forcing others to cover as well.

How many days of typical trading volume do the shares held short represent? Suppose short interest is 3 million shares. For this example, take the 20 trading days ending on the reporting date. If daily volume averaged 600,000 shares over that period, days to cover is
$$
\frac{3{,}000{,}000}{600{,}000}=5\ \text{days}.
$$
Trading volume varies, and some buyers may be opening long positions. The ratio does not tell us whether short sellers will close all their positions within five days.

The choice of averaging period also matters. For example, FINRA’s data for over-the-counter stocks use the trading days after the previous designated settlement date through the current one, with volume adjusted for stock splits.

Daily short sale volume and short interest also measure different things. If you sell 100 shares short in the morning and cover in the afternoon, you add 100 shares to the day’s short sale volume but have no shares left to cover at the close.

## Connections

**Stock loans in hedging and arbitrage.**

A convertible bond can lose value when the underlying stock falls. A bondholder who sells the stock short can use the gain on the short to offset part of that loss.

Some arbitrage trades also depend on borrowing stock. Consider [[put-call-parity|put–call parity]] for a European call and put on the same non-dividend-paying stock with the same strike $K$ and expiration. Let $S_T$ be the stock price at expiration. Buying the call and selling the put gives a net payoff of $S_T-K$ per share. Buying a share and borrowing the present value of the strike, $\mathrm{PV}(K)$, leaves the same amount after repaying $K$ at expiration.

Let $C$ be the price at which you can buy the call, $P$ the price at which you can sell the put and $S$ the price at which you can short the stock, all per share. Suppose
$$
C-P<S-\mathrm{PV}(K).
$$
The option combination is then cheaper. An arbitrageur can buy the call, sell the put, short one share and deposit $\mathrm{PV}(K)$. The payoffs cancel at expiration, leaving the initial price difference. The trade depends on finding shares to borrow, and borrow fees can absorb the entire difference.

## Supplements

### US locate and price test requirements

**Locate.** Under Rule 203(b) of Regulation SHO, a broker generally must satisfy the locate requirement before accepting a customer’s order to sell a stock short and must document compliance. The broker may borrow the shares or make a bona fide arrangement to borrow them. It can also meet the requirement if it has reasonable grounds to believe it can borrow the shares in time for delivery. The shares are still due at settlement.

**Price test.** Rule 201 applies to national market system stocks (NMS stocks). The primary listing exchange uses eligible trades reported to the consolidated tape during regular trading hours to determine whether the price has fallen at least $10\%$ from the previous trading day’s close. If so, the exchange notifies the relevant plan processor. The restriction takes effect only after the processor disseminates the notice.

For the rest of that day and the next trading day, the restriction applies whenever the national best bid is continuously calculated and disseminated. Trading centers generally must have procedures designed to prevent the display or execution of short sale orders at or below the current national best bid.

For example, if the previous close was USD 50, an eligible trade at USD 45 during regular trading hours meets the trigger threshold. Once the restriction takes effect, the bid determines whether a new short sale order can be displayed. If the national best bid is USD 44.98, an ordinary short sale order must be priced above USD 44.98 for display. Separate provisions govern execution of orders initially displayed above the bid and the treatment of orders marked short exempt.

# 图源 / Figure sources

```tikz fig-cover zh
\begin{tikzpicture}[every node/.style={font=\normalsize,inner sep=0pt},line join=round,line cap=round]
\definecolor{spread}{HTML}{3D5270}
\definecolor{net}{HTML}{126354}
\definecolor{markerColor}{HTML}{91411F}
\fill[markerColor!9] (2.8,-2.45) rectangle (6,3.49);
\draw[black!50] (0,3.49) -- (0,-2.45) -- (7,-2.45);
\foreach \v in {-20,-10,0,10,20,30}{
\draw[black!15] (0,{.11*\v}) -- (7,{.11*\v});
\node[anchor=east] at (-.12,{.11*\v}){$\v$};
}
\draw[black!70] (0,0) -- (7,0);
\foreach \x/\p in {0/20,2.8/34,3.6/38,6/50,7/55}{
\draw[black!50] (\x,-2.45) -- (\x,-2.55);
\node[anchor=north] at (\x,-2.64){$\p$};
}
\node at (3.5,-3.32){买回价（美元／股）};
\node[anchor=west] at (-.64,4.45){每股损益（美元）};
\draw[spread,line width=1pt,dashed] (.1,3.9) -- (.92,3.9);
\node[anchor=west] at (1.05,3.9){卖出价减买回价};
\draw[net,line width=1.3pt] (4.1,3.9) -- (4.92,3.9);
\node[anchor=west] at (5.05,3.9){扣费后损益};
\draw[spread,line width=1.1pt,dashed] (0,3.3) -- (7,-.55);
\draw[net,line width=1.3pt] (0,1.54) -- (7,-2.31);
\draw[markerColor,dotted,line width=1pt] (3.6,-2.45) -- (3.6,1.32);
\fill[net] (2.8,0) circle (2pt);
\fill[spread] (6,0) circle (2pt);
\fill[spread] (3.6,1.32) circle (2.2pt);
\node[spread,anchor=west,font=\large] at (3.76,1.58){$+12$};
\fill[net] (3.6,-.44) circle (2.2pt);
\node[net,anchor=east,font=\large] at (3.46,-.74){$-4$};
\end{tikzpicture}
```

```tikz fig-cover en
\begin{tikzpicture}[every node/.style={font=\normalsize,inner sep=0pt},line join=round,line cap=round]
\definecolor{spread}{HTML}{3D5270}
\definecolor{net}{HTML}{126354}
\definecolor{markerColor}{HTML}{91411F}
\fill[markerColor!9] (2.8,-2.45) rectangle (6,3.49);
\draw[black!50] (0,3.49) -- (0,-2.45) -- (7,-2.45);
\foreach \v in {-20,-10,0,10,20,30}{
\draw[black!15] (0,{.11*\v}) -- (7,{.11*\v});
\node[anchor=east] at (-.12,{.11*\v}){$\v$};
}
\draw[black!70] (0,0) -- (7,0);
\foreach \x/\p in {0/20,2.8/34,3.6/38,6/50,7/55}{
\draw[black!50] (\x,-2.45) -- (\x,-2.55);
\node[anchor=north] at (\x,-2.64){$\p$};
}
\node at (3.5,-3.32){Cover price (USD per share)};
\node[anchor=west] at (-.64,4.45){Profit per share (USD)};
\draw[spread,line width=1pt,dashed] (.1,3.9) -- (.92,3.9);
\node[anchor=west] at (1.05,3.9){Price difference};
\draw[net,line width=1.3pt] (4.1,3.9) -- (4.92,3.9);
\node[anchor=west] at (5.05,3.9){Net profit};
\draw[spread,line width=1.1pt,dashed] (0,3.3) -- (7,-.55);
\draw[net,line width=1.3pt] (0,1.54) -- (7,-2.31);
\draw[markerColor,dotted,line width=1pt] (3.6,-2.45) -- (3.6,1.32);
\fill[net] (2.8,0) circle (2pt);
\fill[spread] (6,0) circle (2pt);
\fill[spread] (3.6,1.32) circle (2.2pt);
\node[spread,anchor=west,font=\large] at (3.76,1.58){$+12$};
\fill[net] (3.6,-.44) circle (2.2pt);
\node[net,anchor=east,font=\large] at (3.46,-.74){$-4$};
\end{tikzpicture}
```

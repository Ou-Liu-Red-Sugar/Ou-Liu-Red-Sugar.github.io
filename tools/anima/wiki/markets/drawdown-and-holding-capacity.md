+++
order = 8
catalog_order = 504
related = ["margin-collateral", "margin-of-safety", "two-layer-portfolio-protection", "credit-spread-and-repo-funding", "yield-curve-and-duration", "compound-annual-growth-rate"]
keywords = ["最大回撤", "MDD", "maximum drawdown", "波动损耗", "被动平仓风险"]
passages = [
  { url = "/zh/notebook/investment-horizon-cash/#nb-a02-forced", order = 225 },
  { url = "/zh/notebook/long-short-market-neutral/#nb-p02-risks", order = 228 },
  { url = "/zh/notebook/loss-volatility-holding-capacity/#nb-a03-capacity", order = 232 },
  { url = "/zh/notebook/risk-parity-all-weather/#nb-p04-boundary", order = 272 },
  { url = "/zh/notebook/settlement-margin-cash/#nb-b03-margin", order = 282 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/long-short-market-neutral/"
zh = "NB-P02 · 股票多空与市场中性"
en = "NB-P02 · Long–Short Equity and Market Neutrality"

[[sources]]
collection = "notebook"
url = "/zh/notebook/risk-parity-all-weather/"
zh = "NB-P04 · 风险平价与全天候配置"
en = "NB-P04 · Risk Parity and All-Weather Portfolios"

[[sources]]
collection = "notebook"
url = "/zh/notebook/settlement-margin-cash/"
zh = "NB-B03 · 保证金、对冲与期间现金"
en = "NB-B03 · Margin, Hedging and Interim Cash"

[[sources]]
collection = "notebook"
url = "/zh/notebook/loss-volatility-holding-capacity/"
zh = "NB-A03 · 亏损、波动与持有能力"
en = "NB-A03 · Loss, Volatility and Holding Capacity"

[[sources]]
collection = "notebook"
url = "/zh/notebook/investment-horizon-cash/"
zh = "NB-A02 · 投资期限与现金需要"
en = "NB-A02 · Horizon and Cash Needs"

[[references]]
author = "Peter Carl"
title = "PerformanceAnalytics — maxDrawdown"
url = "https://rdrr.io/cran/PerformanceAnalytics/man/maxDrawdown.html"
lang = "en"
locators = [{ locator = "Description and Details, geometric returns and sign convention" }]

[[references]]
author = "Financial Industry Regulatory Authority"
title = "Rule 2264. Margin Disclosure Statement"
url = "https://www.finra.org/rules-guidance/rulebooks/finra-rules/2264"
lang = "en"
locators = [{ locator = "(a), maintenance margin and forced sales without prior notice" }]

[[references]]
author = "Board of Governors of the Federal Reserve System"
title = "Monetary Policy Report to the Congress, February 1999"
url = "https://www.federalreserve.gov/boarddocs/hh/1999/february/ReportSection2.htm"
lang = "en"
locators = [{ locator = "Section 2, Long-Term Capital Management" }]

[[references]]
author = "Brian Begalle, Antoine Martin, James McAndrews and Susan McLaughlin"
title = "The Risk of Fire Sales in the Tri-Party Repo Market"
url = "https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr616.pdf"
lang = "en"
locators = [{ locator = "p. 3, the resolution of LTCM", page = 5 }]
+++

# 回撤与持有能力

甲、乙各持有同一只股票 1 万股。股价从 100 元跌到 50 元，又涨回了 100 元。这只股票一度回撤了 $50\%$。如果乙在股价跌到 50 元时不得不卖掉一部分股票去付账，那么即使股价涨回 100 元，他手里的股票也不再值原来的 100 万元。

**回撤**衡量的是从前期高点跌了多少。投资者能否一直持有原来的股数，还取决于这期间有哪些钱要付，到了付款日又能动用多少资金。

## 定义

::: definition [回撤] {#def-drawdown}
设 $W_0,\ldots,W_n$ 是按时间先后记录的单位净值，初值为正，各期净值非负。分红按再投资计。存入或取出资金只改变持有的份额，不改变单位净值。记从观察期开始到时点 $t$ 为止的最高单位净值为 $H_t$。时点 $t$ 的**回撤** $D_t$ 是当时的单位净值相对这一高点的跌幅，记为非负数。

$$
H_t=\max_{0\le s\le t}W_s,\qquad
D_t=1-\frac{W_t}{H_t}.
$$
:::

::: definition [最大回撤] {#def-max-drawdown}
在给定的观察期内，按先后顺序记各观察时点为 $0,\ldots,n$。对每个时点 $t$，只用从期初到 $t$ 的观测值确定单位净值的最高点。记当时的单位净值相对这一高点的跌幅为 $D_t$。观察期内的**最大回撤**为

$$
\mathrm{MDD}=\max_{0\le t\le n}D_t.
$$
:::

::: definition [持有能力] {#def-holding-capacity}
本站用**持有能力**描述投资者在给定的市场情景下能否维持原定持仓。具体判断时，要看整个持有期内，投资者能否在不减持的情况下按时支付必要开支、偿还到期债务并满足担保要求。
:::

## 例子

**回到前高所需的涨幅.**

假设开头那只股票不分红，把一股看作一个单位，就可以直接用股价计算回撤。四次观察到的股价依次为 100 元、50 元、75 元、100 元。从 100 元跌到 50 元，跌幅是 $50\%$。从 50 元涨到 75 元，涨幅也是 $50\%$。前两期收益率的算术平均值为零，股价却仍比前高低 $25\%$。

最后一次观察时，股价回到前高，回撤归零。这四个时点算出的最大回撤仍是 $50\%$。

若只看首尾两个时点，算出的最大回撤就是零。比较两份业绩报告时，观察期相同还不够，按日和按月记录的净值可能显示出不同的低点。

回撤 $d$ 后，前高时每 1 元净值只剩下 $1-d$ 元。要从这个水平涨回 1 元，所需涨幅 $r$ 满足

$$
(1-d)(1+r)=1,\qquad
r=\frac{d}{1-d}\quad(0\le d<1).
$$

![回撤 20%、50%、70% 和 80% 时，回到前高分别需要上涨 25%、100%、约 233% 和 400%。](#fig-1)
*跌幅以此前的高点为基准。跌得越多，计算反弹涨幅时的基数就越小。*

## 性质

**用款日与持股数.**

股价从 50 元翻倍，甲、乙的持股市值能一起回到 100 万元吗？假设两人下周各要付 10 万元。甲另有 10 万元存款，乙只能卖股。为了让卖股款在付款日前到账，乙得在股价为 50 元的那天卖出。忽略税费，乙卖出 $100\,000/50=2\,000$ 股，余下 8,000 股。

股价涨回 100 元时，这只股票的回撤已经归零。甲的持股市值也回到了 100 万元，乙的持股市值却只有 80 万元。两人相差的 20 万元中，有 10 万元是乙卖股后拿去付账的钱。另 10 万元是乙卖掉那 2,000 股后错过的收益。

$$
2\,000\times(100-50)=100\,000\ \text{元}.
$$

这里比较的只是持股市值。若比较两人的总财富，还得考虑甲在期初就多了 10 万元存款，后来用这笔钱付了账。甲有钱付账，是否愿意继续持股，还要看他能否承受眼前的亏损，以及他对公司前景的判断有没有改变。

## 关联

**融资与被迫卖出.**

即使没有这笔开支，借钱买股票的投资者也可能在股价下跌时被迫卖出。假设美国一家券商要求某个[[margin-collateral|保证金账户]]的权益不低于所持股票市值的 $30\%$。账户里只有市值 14,000 美元的股票和 10,000 美元的融资欠款。账户权益还有 4,000 美元，却比券商要求的 4,200 美元少了 200 美元。

美国金融业监管局（FINRA）第 2264 条要求券商向非机构客户披露这项风险。账户权益低于维持保证金要求时，券商可以不事先联系客户就卖出证券。

机构投资者也可能难以按约补足抵押品。1998 年 9 月，Long-Term Capital Management（LTCM）的亏损扩大。根据它与债权人和交易对手签订的抵押协议，LTCM 需要补充抵押品，却难以筹到所需资金。纽约联储召集金融机构商谈，最终有 14 家机构同意合计出资 36.25 亿美元，换取 LTCM 的 $90\%$ 股权，使其得以逐步平仓。

即使债券发行人能按期还本，借钱买债券的投资者也可能等不到那一天。若用短期[[credit-spread-and-repo-funding|回购融资]]买入长期债券，投资者要先偿还回购融资款。到时若借不到新的资金，又没有其他现金可用，就可能得提前卖债。

# drawdown and holding capacity

Two investors each own 10,000 shares of the same stock. Its price falls from CNY 100 to CNY 50 and then returns to CNY 100. The stock has experienced a $50\%$ drawdown. Suppose one investor has to sell some shares at CNY 50 to pay a bill. Even after the price recovers, that investor’s remaining shares are worth less than the original CNY 1 million.

A **drawdown** measures the decline from a peak. Whether investors can hold on to their shares also depends on what they owe and how much cash they can raise by each due date.

## Definition

::: definition [Drawdown] {#def-drawdown}
Let $W_0,\ldots,W_n$ be successive observations of a portfolio’s value per unit, with $W_0>0$ and all values nonnegative. Distributions are reinvested. Deposits and withdrawals change only the number of units held. Let $H_t$ be the highest value per unit observed from the start of the period through time $t$. The **drawdown** $D_t$ is the decline from that peak, expressed as a nonnegative fraction of the peak.

$$
H_t=\max_{0\le s\le t}W_s,\qquad
D_t=1-\frac{W_t}{H_t}.
$$
:::

::: definition [Maximum drawdown] {#def-max-drawdown}
Consider observation dates $0,\ldots,n$. At each date $t$, identify the highest value per unit observed from the start of the period through that date. Let $D_t$ be the fractional decline from that peak at $t$. The **maximum drawdown** over the period is

$$
\mathrm{MDD}=\max_{0\le t\le n}D_t.
$$
:::

::: definition [Holding capacity] {#def-holding-capacity}
In this site’s investment notes, **holding capacity** refers to whether investors can keep a specified position throughout a given period under an assumed market scenario while paying essential expenses, repaying debts when due and meeting collateral requirements.
:::

## Examples

**The gain needed to regain the peak.**

Suppose the stock pays no dividends. Taking one share as a unit, we can calculate drawdown directly from the share price. The four successive prices are CNY 100, 50, 75 and 100. The stock first falls $50\%$ and then gains $50\%$. The arithmetic mean of these two returns is zero, yet at CNY 75 the stock is still $25\%$ below its peak.

At the final observation the stock has regained its peak, so the drawdown is zero. The maximum drawdown over the four dates is still $50\%$.

Using only the first and last prices would give a maximum drawdown of zero. Even for the same period, performance reports based on daily and monthly observations may pick up different lows.

After a drawdown of $d$, each yuan invested at the peak is worth $1-d$ yuan. The gain $r$ needed to recover the full yuan satisfies

$$
(1-d)(1+r)=1,\qquad
r=\frac{d}{1-d}\quad(0\le d<1).
$$

![Drawdowns of 20%, 50%, 70% and 80% require gains of 25%, 100%, about 233% and 400%, respectively, to regain the previous peak.](#fig-1)
*The decline is measured against the peak. The subsequent gain is earned on the smaller amount that remains after the decline.*

## Properties

**Payment dates and shares held.**

If the price doubles from CNY 50, will both investors’ holdings be worth CNY 1 million again? Suppose each owes CNY 100,000 next week. The first investor has set aside CNY 100,000 in cash. The second has to sell shares on the day the price is CNY 50 for the proceeds to arrive in time. Ignoring taxes and fees, the second investor sells $100{,}000/50=2{,}000$ shares and keeps 8,000.

When the price returns to CNY 100, the stock’s drawdown is back to zero. The first investor’s shares are worth CNY 1 million again, but the second investor’s shares are worth only CNY 800,000. Half of the CNY 200,000 difference went toward the bill. The other half is the gain the second investor missed on the 2,000 shares sold.

$$
2{,}000\times(100-50)=100{,}000\ \mathrm{CNY}.
$$

The CNY 200,000 gap is a difference in stock holdings alone. To compare total wealth, we would also need to account for the first investor’s extra CNY 100,000 in initial savings and the payment made from those savings. Even with enough cash to pay the bill, the first investor might choose to sell. That decision depends on the investor’s tolerance for losses and assessment of the company’s prospects.

## Connections

**Financing and forced sales.**

An investor who borrows to buy stock can face a forced sale even without a bill to pay. Suppose a U.S. broker requires equity of at least $30\%$ of the market value of the stock in a [[margin-collateral|margin account]]. The account holds only USD 14,000 in stock against a loan of USD 10,000. Equity is still positive at USD 4,000 but falls USD 200 short of the USD 4,200 requirement.

FINRA Rule 2264 requires brokers to disclose to non-institutional customers that if account equity falls below maintenance requirements, the broker may sell securities without first contacting the customer.

Institutional investors can also face demands for more collateral. In September 1998, Long-Term Capital Management (LTCM) faced mounting losses. Its agreements with creditors and counterparties required it to post additional collateral, but it struggled to raise the necessary funds. The Federal Reserve Bank of New York brought financial firms together for talks. Fourteen firms agreed to invest a total of USD 3.625 billion for a $90\%$ stake in LTCM, giving it time to unwind its positions gradually.

Even if a bond issuer pays principal on time, a leveraged investor may be unable to hold the bond that long. A short-term [[credit-spread-and-repo-funding|repo]] used to finance a long-term bond comes due first. Without refinancing or other cash to draw on, the investor may have to sell the bond before maturity.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize}]
  \draw[->,black!70] (0,0) -- (7.15,0);
  \draw[->,black!70] (0,0) -- (0,4.94);
  \node[anchor=west] at (0.08,4.98) {回到前高所需的涨幅 $r$};
  \node[anchor=north east] at (7.15,-0.54) {回撤 $d$};
  \node[below left] at (0,0) {$0$};
  \draw[densely dotted,black!55] (1.60,0) node[below] {$20\%$} -- (1.60,0.2875);
  \node[above] at (1.60,0.34) {$25\%$};
  \draw[densely dotted,black!55] (4,0) node[below] {$50\%$} -- (4,1.15) -- (0,1.15) node[left] {$100\%$};
  \draw[densely dotted,black!55] (5.6,0) node[below] {$70\%$} -- (5.6,2.6833) -- (0,2.6833) node[left] {$233\%$};
  \draw[densely dotted,black!55] (6.4,0) node[below] {$80\%$} -- (6.4,4.6) -- (0,4.6) node[left] {$400\%$};
  \draw[teal!65!black,line width=1.1pt,domain=0:6.4,samples=128] plot (\x,{1.15*\x/(8-\x)});
  \foreach \a/\b in {1.6/0.2875,4/1.15,5.6/2.6833,6.4/4.6}{\fill[teal!65!black] (\a,\b) circle (1.8pt);}
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize}]
  \draw[->,black!70] (0,0) -- (7.15,0);
  \draw[->,black!70] (0,0) -- (0,4.94);
  \node[anchor=west] at (0.08,4.98) {Gain needed to regain the peak $r$};
  \node[anchor=north east] at (7.15,-0.54) {Drawdown $d$};
  \node[below left] at (0,0) {$0$};
  \draw[densely dotted,black!55] (1.60,0) node[below] {$20\%$} -- (1.60,0.2875);
  \node[above] at (1.60,0.34) {$25\%$};
  \draw[densely dotted,black!55] (4,0) node[below] {$50\%$} -- (4,1.15) -- (0,1.15) node[left] {$100\%$};
  \draw[densely dotted,black!55] (5.6,0) node[below] {$70\%$} -- (5.6,2.6833) -- (0,2.6833) node[left] {$233\%$};
  \draw[densely dotted,black!55] (6.4,0) node[below] {$80\%$} -- (6.4,4.6) -- (0,4.6) node[left] {$400\%$};
  \draw[teal!65!black,line width=1.1pt,domain=0:6.4,samples=128] plot (\x,{1.15*\x/(8-\x)});
  \foreach \a/\b in {1.6/0.2875,4/1.15,5.6/2.6833,6.4/4.6}{\fill[teal!65!black] (\a,\b) circle (1.8pt);}
\end{tikzpicture}
```

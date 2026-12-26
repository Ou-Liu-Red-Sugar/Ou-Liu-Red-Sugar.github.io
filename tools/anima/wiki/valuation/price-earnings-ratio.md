+++
order = 27
catalog_order = 541
related = ["earnings-per-share", "price-book-ratio", "market-capitalization", "valuation-multiples-and-implied-expectations"]
aliases = ["P/E", "PE", "本益比", "滚动市盈率", "预期市盈率", "trailing P/E", "forward P/E"]
passages = [
  { url = "/zh/notebook/counterparty-analysis-firewall/#nb-f06-steelman", order = 181 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/value-composition-staged-discount-multiples/"
zh = "NB-F03 · 价值构成、分阶段折现率与倍数反推"
en = "NB-F03 · Value Composition and Staged Discounting"

[[references]]
author = "CFA Institute"
title = "Market-Based Valuation: Price and Enterprise Value Multiples"
url = "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/market-based-valuation-price-enterprise-value-multiples"
lang = "en"
locators = [
  { locator = "Summary · Trailing and forward P/E, normalized EPS and earnings yield" },
]

[[references]]
author = "Aswath Damodaran"
title = "PE Ratios"
url = "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/pe.html"
lang = "en"
locators = [
  { locator = "Estimating PE ratios from fundamentals · PE Ratio for a stable firm" },
]

[[references]]
author = "IFRS Foundation"
title = "IAS 33 Earnings per Share"
url = "https://www.ifrs.org/content/dam/ifrs/publications/pdf-standards/english/2023/issued/part-a/ias-33-earnings-per-share.pdf?bypass=on"
lang = "en"
locators = [
  { page = 10, locator = "A1392, paragraphs 32–34 · Diluted earnings per share" },
]
+++

# 市盈率

甲公司今天的股价是每股 20 元，有人说它的市盈率是 25 倍，也有人说是 20 倍。**市盈率**（P/E）表示股价是全年每股收益的多少倍。两人用的股价相同，一个看过去十二个月每股赚了多少钱，另一个看未来十二个月预计能赚多少。

## 定义

记一股普通股的现价为 $P_0$。取该类股票过去十二个月的[[earnings-per-share|稀释每股收益]] $E_0$ 和未来十二个月预计的稀释每股收益 $E_1$。当相应的每股收益不为零时，**滚动市盈率**和**预期市盈率**分别为
$$
\begin{aligned}
(\mathrm{P/E})_{\mathrm{TTM}}&=P_0/E_0,\\
(\mathrm{P/E})_{\mathrm{fwd}}&=P_0/E_1.
\end{aligned}
$$
有些行情表用下一财年的盈利预测来算预期市盈率。比较两只股票时，要核对预测覆盖的月份、每股收益是否考虑稀释，以及剔除了哪些损益。若期间发生过拆股，还要把股价和每股收益换算到相同的股数基础上。

## 例子

甲过去十二个月每股赚了 0.80 元，未来十二个月预计每股能赚 1 元。按今天每股 20 元的报价，两个倍数分别为
$$
\begin{aligned}
(\mathrm{P/E})_{\mathrm{TTM}}&=20/0.80=25,\\
(\mathrm{P/E})_{\mathrm{fwd}}&=20/1=20.
\end{aligned}
$$

假设乙的股价也是 20 元，未来十二个月预计每股也能赚 1 元。两只股票的预期市盈率都是 20 倍。它们都值这个价吗？我们可以估算股东往后每年能收到多少股利，再把这些股利折现。

把未来十二个月算作第一年，也就是图中的明年。假设两家公司股数不变。从第一年到第二年，每股收益由 1 元增至 1.06 元，此后每年都按 $6\%$ 的速度增长。

原有业务的盈利保持不变。两家公司每年年末都留下一部分利润用于再投资，其余的当即分给股东。增长全靠这些新增投资。每留存 1 元，从次年起，甲每年能多赚 0.30 元，乙每年只能多赚 0.10 元。要使第二年的每股收益都增加 0.06 元，第一年末甲、乙每股各要留下多少钱？

![明年每股赚 1 元，甲留存 0.20 元，分红 0.80 元，乙留存 0.60 元，分红 0.40 元。按各自 30% 和 10% 的新增投资回报率，后年每股收益都增加 0.06 元。](#fig-1)
*为取得同样的盈利增量，乙要留下的钱是甲的三倍。*

第一笔股利在一年后支付。假设两家公司此后都维持各自的分红比例，每股股利就会随每股收益按 $6\%$ 的年增长率永续增长。两家公司的股权资本成本均为每年 $10\%$，将未来的股利折现，得到今天的每股价值
$$
\begin{aligned}
V_{0,\text{甲}}&=\frac{0.80}{0.10-0.06}=20,\\
V_{0,\text{乙}}&=\frac{0.40}{0.10-0.06}=10.
\end{aligned}
$$
两家第一年的每股收益都是 1 元，所以模型给出的合理预期市盈率分别为 20 倍和 10 倍。每股 20 元的报价刚好等于甲的估值，却是乙的估值的两倍。

## 性质

**稳态增长.** 沿用例中的投资和分红假设。设每年留存的利润占比为 $0\le b<1$，新增权益资本回报率为 $R>0$。第一年末每股留存 $bE_1$。从第二年起，这笔投资每年都能为每股带来 $bE_1R$ 的新增利润。每股收益的年增长率 $g$ 和第一年每股股利 $D_1$ 因而满足
$$
g=bR,\qquad D_1=(1-b)E_1.
$$
若第一年每股收益为正，股利此后按固定年率 $g$ 永续增长，且 $g$ 低于股权资本成本 $r_e$，按股利的现值求得
$$
\begin{aligned}
V_0&=\frac{D_1}{r_e-g},\\
\frac{V_0}{E_1}&=\frac{1-g/R}{r_e-g}.
\end{aligned}
$$
乙每多投一元，回报率恰好等于股权资本成本。代入 $R=r_e$，合理预期市盈率就等于 $1/r_e$。在这些假设下，乙即使多留利润、加快增长，也不能提高这个倍数。

**盈利波动.** 当存储芯片涨价带动厂商盈利上升时，即使股价不动，滚动市盈率也会下降。按一个完整周期的平均每股收益重算，可以看出高盈利把倍数压低了多少。每股收益为零时市盈率无定义，转亏后也难以按负倍数判断贵贱。若股价为正，盈利收益率 $E_0/P_0$ 在盈亏两侧都能计算。

**股数变化.** 用普通股[[market-capitalization|总市值]]除以归属普通股股东的[[net-income|净利润]]，结果可能与滚动市盈率不同。市值用当前股数，稀释每股收益从期内加权平均股数算起，还要考虑潜在普通股的稀释作用。若假设一笔具有稀释作用的可转债已经转股，除了增计股数，还要把节省的税后利息加回利润。

## 关联

记当前每股账面净资产为 $B_0$。若 $B_0$ 和 $E_1$ 都不为零，[[price-book-ratio|市净率]]与预期市盈率满足
$$
\frac{P_0}{B_0}=\frac{P_0}{E_1}\cdot\frac{E_1}{B_0}.
$$
每股收益与每股账面净资产采用相同股数，且利润和净资产都归属同一类普通股股东时，最后一项是按期初权益算的预期[[return-on-equity|净资产收益率]]。用平均权益算出的比率通常不能直接代入。比较负债水平不同的同行，还可以考察 [[valuation-multiples-and-implied-expectations|EV/EBIT 等企业价值倍数]]。

# price-to-earnings ratio

Shares of Company A trade at 20 dollars. One analyst quotes a P/E of 25 and another quotes 20. The **price-to-earnings ratio** (P/E) tells us what multiple of annual earnings per share an investor pays. Both analysts use today's price. One looks back at what A earned over the past twelve months. The other uses an estimate for the next twelve.

## Definition

Let $P_0$ be the current price of one common share. For the same share class, let $E_0$ be [[earnings-per-share|diluted earnings per share]] over the last twelve months and $E_1$ the forecast for the next twelve. For nonzero denominators, **trailing P/E** and **forward P/E** are
$$
\begin{aligned}
(\mathrm{P/E})_{\mathrm{TTM}}&=P_0/E_0,\\
(\mathrm{P/E})_{\mathrm{fwd}}&=P_0/E_1.
\end{aligned}
$$
Some providers use the next fiscal year's forecast for forward P/E. Check which months the estimates cover, whether EPS reflects dilution and which gains or losses the figures exclude. After a stock split, use the same split adjustment for price and earnings per share.

## Examples

A earned 80 cents per share over the past twelve months. Analysts expect it to earn a dollar per share over the next twelve. At today's price, the two multiples are
$$
\begin{aligned}
(\mathrm{P/E})_{\mathrm{TTM}}&=20/0.80=25,\\
(\mathrm{P/E})_{\mathrm{fwd}}&=20/1=20.
\end{aligned}
$$

Suppose B also trades at 20 dollars and has forecast EPS of one dollar for the next twelve months. Both stocks trade at 20 times forward earnings. To judge whether that price is justified, we can estimate future dividends per share and discount them to today.

Take the next twelve months as year 1. Assume share counts stay fixed. EPS rises from USD 1 in year 1 to USD 1.06 in year 2 and continues to grow at $6\%$ a year thereafter.

Existing operations maintain their earnings. Each firm reinvests part of its earnings at each year-end and distributes the rest immediately. All growth comes from these new investments. Starting the following year, each dollar retained adds 30 cents to A's annual earnings or 10 cents to B's. How much must each company retain per share at the end of year 1 to raise EPS by 6 cents in year 2?

![Of one dollar of earnings per share in year 1, A retains 20 cents and pays out 80. B retains 60 cents and pays out 40. At returns of 30% and 10% on new investment, respectively, both add 6 cents to EPS in year 2.](#fig-1)
*B has to retain three times as much as A to achieve the same increase in earnings.*

Both companies pay their first dividend in one year. If each maintains its payout ratio, dividends per share grow by $6\%$ a year in perpetuity. With a cost of equity of $10\%$ a year for both companies, the constant-growth dividend discount model gives these values per share in dollars.
$$
\begin{aligned}
V_{0,A}&=\frac{0.80}{0.10-0.06}=20,\\
V_{0,B}&=\frac{0.40}{0.10-0.06}=10.
\end{aligned}
$$
With year 1 EPS of one dollar for both companies, the model gives justified forward P/Es of 20 for A and 10 for B. The market price of 20 dollars matches the estimate for A and is twice the estimate for B.

## Properties

**Steady growth.** Under the investment and payout assumptions in the example, let $0\le b<1$ be the fraction of earnings retained each year and $R>0$ the return on incremental equity. The $bE_1$ retained per share at the end of year 1 adds $bE_1R$ to annual earnings per share from year 2 onward. The annual EPS growth rate $g$ and first dividend per share $D_1$ are
$$
g=bR,\qquad D_1=(1-b)E_1.
$$
If year 1 EPS is positive and dividends grow in perpetuity at a rate $g$ below the cost of equity $r_e$, discounting the dividends gives
$$
\begin{aligned}
V_0&=\frac{D_1}{r_e-g},\\
\frac{V_0}{E_1}&=\frac{1-g/R}{r_e-g}.
\end{aligned}
$$
B earns exactly its cost of equity on new investment. Setting $R=r_e$ gives a justified forward P/E of $1/r_e$. Under these assumptions B can grow faster by retaining more earnings, but doing so will not raise its multiple.

**Fluctuating earnings.** A spike in memory chip prices can raise a manufacturer's earnings and lower its trailing P/E even at a fixed share price. Recalculating the multiple with average EPS over a full cycle shows how far peak earnings have pushed it down. P/E is undefined at zero earnings, and negative multiples make it hard to rank loss-making stocks by value. At a positive price the earnings yield $E_0/P_0$ works for both profits and losses.

**Changes in share count.** Dividing the [[market-capitalization|market value of common equity]] by [[net-income|net income]] available to common shareholders can give a different result from trailing P/E. Market value uses today's share count. Diluted EPS starts with the weighted average over the period and accounts for dilutive potential shares. For a dilutive convertible bond, assumed conversion adds shares to the denominator and the after-tax interest saved to the numerator.

## Connections

Let $B_0$ be current book value per share. When $B_0$ and $E_1$ are nonzero, [[price-book-ratio|price-to-book]] and forward P/E satisfy
$$
\frac{P_0}{B_0}=\frac{P_0}{E_1}\cdot\frac{E_1}{B_0}.
$$
When EPS and book value per share use the same share count and both amounts belong to the same class of common shareholders, the last factor is expected [[return-on-equity|return on equity]] based on opening equity. ROE based on average equity generally does not fit this identity. For peers with different leverage, analysts may also compare [[valuation-multiples-and-implied-expectations|enterprise multiples such as EV/EBIT]].

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=.88cm,y=1cm,>=Stealth,every node/.style={font=\large,inner sep=1pt}]
  \definecolor{sea}{HTML}{126453}
  \definecolor{ink}{HTML}{385169}
  \node[anchor=south] at (5,5.5) {明年每股收益 $1$ 元};
  \node[anchor=east] at (-.14,4.7) {甲};
  \node[anchor=east] at (-.14,1.72) {乙};
  \filldraw[sea,fill=sea!11] (0,4.21) rectangle (2,5.19);
  \filldraw[ink,fill=ink!8] (2,4.21) rectangle (10,5.19);
  \filldraw[sea,fill=sea!11] (0,1.23) rectangle (6,2.21);
  \filldraw[ink,fill=ink!8] (6,1.23) rectangle (10,2.21);
  \node[align=center,text=sea,font=\normalsize] at (1,4.7) {留存\\$0.20$};
  \node[text=ink] at (6,4.7) {股利 $0.80$};
  \node[text=sea] at (3,1.72) {留存 $0.60$};
  \node[text=ink] at (8,1.72) {股利 $0.40$};
  \draw[->,sea,thick] (1,4.21) --(1,3.21)--(5.75,3.21);
  \draw[->,sea,thick] (3,1.23) --(3,.23)--(5.75,.23);
  \node[anchor=south,text=sea] at (3.25,3.25) {$\times\,30\%$};
  \node[anchor=south,text=sea] at (4.4,.27) {$\times\,10\%$};
  \node[text=sea,anchor=west,align=left] at (5.85,3.21) {后年每股 $+0.06$};
  \node[text=sea,anchor=west,align=left] at (5.85,.23) {后年每股 $+0.06$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=.88cm,y=1cm,>=Stealth,every node/.style={font=\large,inner sep=1pt}]
  \definecolor{sea}{HTML}{126453}
  \definecolor{ink}{HTML}{385169}
  \node[anchor=south] at (5,5.5) {Year 1 earnings of USD $1$ per share};
  \node[anchor=east] at (-.14,4.7) {A};
  \node[anchor=east] at (-.14,1.72) {B};
  \filldraw[sea,fill=sea!11] (0,4.21) rectangle (2,5.19);
  \filldraw[ink,fill=ink!8] (2,4.21) rectangle (10,5.19);
  \filldraw[sea,fill=sea!11] (0,1.23) rectangle (6,2.21);
  \filldraw[ink,fill=ink!8] (6,1.23) rectangle (10,2.21);
  \node[align=center,text=sea,font=\normalsize] at (1,4.7) {Retain\\$0.20$};
  \node[text=ink] at (6,4.7) {Dividend $0.80$};
  \node[text=sea] at (3,1.72) {Retain $0.60$};
  \node[text=ink] at (8,1.72) {Dividend $0.40$};
  \draw[->,sea,thick] (1,4.21) --(1,3.21)--(5.75,3.21);
  \draw[->,sea,thick] (3,1.23) --(3,.23)--(5.75,.23);
  \node[anchor=south,text=sea] at (3.25,3.25) {$\times\,30\%$};
  \node[anchor=south,text=sea] at (4.4,.27) {$\times\,10\%$};
  \node[text=sea,anchor=west,align=left] at (5.85,3.21) {Year 2 EPS $+0.06$};
  \node[text=sea,anchor=west,align=left] at (5.85,.23) {Year 2 EPS $+0.06$};
\end{tikzpicture}
```

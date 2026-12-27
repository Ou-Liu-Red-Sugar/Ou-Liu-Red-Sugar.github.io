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

[[sources]]
collection = "notebook"
url = "/zh/notebook/counterparty-analysis-firewall/"
zh = "NB-F06 · 估值分歧与证据核查"
en = "NB-F06 · Checking the Evidence Behind Competing Valuations"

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
url = "https://www.ifrs.org/issued-standards/list-of-standards/ias-33-earnings-per-share/"
lang = "en"
locators = [
  { locator = "About · Basic and diluted earnings per share" },
]

[[references]]
author = "Australian Accounting Standards Board"
title = "AASB 133 Earnings per Share"
url = "https://standards.aasb.gov.au/aasb-133-mar-2020"
lang = "en"
locators = [
  { locator = "§§ 32–34 · Diluted earnings per share and assumed conversion" },
]
+++

# 市盈率

甲公司的股票今天每股报 20 元。用同一个股价，为什么有人算出市盈率是 25 倍，有人却算出 20 倍？

要和一股的价格相比，得先把公司一年的盈利折算到每股。**市盈率**（P/E）表示股价相当于全年每股收益的多少倍。算出 25 倍的人用的是过去十二个月的每股收益，算出 20 倍的人用的是未来十二个月的每股收益预测值。

## 定义

记一股普通股的现价为 $P_0$。本文用同一类普通股的[[earnings-per-share|稀释每股收益]]，将可转债转股等因素的稀释作用也考虑在内。在公司已公布的业绩中，取最近连续十二个月的稀释每股收益，记为 $E_0$。未来十二个月的预测值记为 $E_1$。分母不为零时，**滚动市盈率**和**预期市盈率**分别为
$$
\begin{aligned}
(\mathrm{P/E})_{\mathrm{TTM}}&=P_0/E_0,\\
(\mathrm{P/E})_{\mathrm{fwd}}&=P_0/E_1.
\end{aligned}
$$
有些行情表按下一财年的盈利预测计算预期市盈率。预测期可能和未来十二个月不同。若公司的财年在 12 月底结束，从 6 月底往后看十二个月，就跨了两个财年。比较两只股票的市盈率时，还要看每股收益是否考虑稀释、剔除了哪些损益。若期间发生过拆股，还得把股价和每股收益换算到同一股数基础上。

## 例子

甲过去十二个月每股赚了 0.80 元，未来十二个月预计每股能赚 1 元。按今天每股 20 元的报价，两个倍数分别为
$$
\begin{aligned}
(\mathrm{P/E})_{\mathrm{TTM}}&=20/0.80=25,\\
(\mathrm{P/E})_{\mathrm{fwd}}&=20/1=20.
\end{aligned}
$$

甲的预期市盈率较低，是因为预计每股收益比过去十二个月高 $25\%$。

乙公司的股票也报 20 元，未来十二个月的预计每股收益同样是 1 元。按预期盈利算，两只股票的市盈率都是 20 倍。要是往后两家公司的每股收益也增长得一样快，两只股票就都值 20 元吗？

把未来十二个月算作第一年，两家公司预计每股都能赚 1 元。假设普通股股数保持不变，也没有潜在的稀释。从第二年起，我们假设每股收益每年都增长 $6\%$。这样，第二年两家公司每股都能赚 1.06 元。

要估算一股值多少钱，可以把股东将来能收到的每笔股利折算到今天，再把这些现值加起来。假设两家公司每年年末都留下一部分利润用于再投资，其余的都分给股东。要知道每股能分到多少，得先看维持这个增速需要留下多少利润。

假设原有业务每年的盈利不变，增长全靠新增投资。甲每留存 1 元，从次年起每年就能多赚 0.30 元。乙同样留存 1 元，每年只能多赚 0.10 元。要让第二年的每股收益都增加 0.06 元，第一年末两家公司每股各要留多少？

![第一年每股赚 1 元。甲留存 0.20 元，分红 0.80 元。乙留存 0.60 元，分红 0.40 元。按各自 30% 和 10% 的新增投资回报率，第二年的每股收益都增加 0.06 元。](#fig-1)
*为了取得同样的盈利增量，乙要留下的钱是甲的三倍，能分给股东的却只有甲的一半。*

图中两家公司分给股东的那部分利润，将在一年后作为第一笔股利支付。记这笔每股股利为 $D_1$。只要两家公司各自维持第一年的分红比例，从第二年起，每股股利就会和每股收益一样，每年增长 $6\%$。

假设两家公司股东要求的年回报率都是 $10\%$，这就是两家公司的股权资本成本。从第二笔股利起，每笔都比上一笔多 $6\%$，但也晚一年收到，要按这个回报率多折现一年。因此，后一笔股利的现值是前一笔的 $1.06/1.10$。把这个等比数列求和，得到今天的每股价值
$$
\begin{aligned}
V_0&=\frac{D_1}{1.10}+\frac{1.06D_1}{1.10^2}+\cdots\\
&=\frac{D_1}{0.10-0.06}.
\end{aligned}
$$
将图中两家公司的首笔股利分别代入。以元计，得到
$$
\begin{aligned}
V_{0,\text{甲}}&=\frac{0.80}{0.10-0.06}=20,\\
V_{0,\text{乙}}&=\frac{0.40}{0.10-0.06}=10.
\end{aligned}
$$
仍以第一年的每股收益 1 元作分母，若用估算的每股价值作分子，甲的合理预期市盈率为 20 倍，乙的为 10 倍。同样是每股 20 元的报价，恰好等于甲的估值，却是乙估值的两倍。

## 性质

**稳态增长.** 乙的新增投资回报率和股权资本成本都是 $10\%$。如果乙再多留些利润，增长加快了，合理预期市盈率会跟着提高吗？

沿用例中的再投资和分红假设。设第一年的每股收益 $E_1>0$，每年留存的利润占比为 $0\le b<1$，新增投资的权益资本回报率为 $R>0$。第一年末每股留存 $bE_1$。从第二年起，这笔投资每年都为股东带来每股 $bE_1R$ 的新增利润。以后每年都按同一比例留存，新增投资回报率也不变，因而每股收益的年增长率 $g$ 保持不变。未留存的利润全部分给股东，于是
$$
\begin{aligned}
g&=\frac{bE_1R}{E_1}=bR,\\
D_1&=(1-b)E_1.
\end{aligned}
$$
若股利按年增长率 $g$ 永续增长，且 $g$ 低于股权资本成本 $r_e$，将分红比例 $1-b=1-g/R$ 代入股利折现公式，可得
$$
\begin{aligned}
V_0&=\frac{D_1}{r_e-g},\\
\frac{V_0}{E_1}&=\frac{1-g/R}{r_e-g}.
\end{aligned}
$$
乙的 $R=r_e$，上式就化成
$$
\frac{V_0}{E_1}=\frac{1-g/r_e}{r_e-g}=\frac{1}{r_e}=10.
$$
只要乙仍有分红，且新增投资回报率与股权资本成本都维持在 $10\%$，多留利润带来的增长恰好抵消了眼下少分股利的影响，合理预期市盈率仍是 10 倍。

**盈利波动.** 如果存储芯片涨价推高了厂商原本为正的每股收益，股价不变时，滚动市盈率就会下降。要估计厂商平常每股能赚多少，可以取最近一个完整周期的平均每股收益。在股价为正且不变的情况下，如果这一平均数为正且低于最近十二个月的每股收益，用它重算的市盈率就会更高。

若每股收益降到零，市盈率就没有定义。公司转亏后，也很难用负的市盈率判断股票贵贱。只要股价为正，换用盈利收益率 $E_0/P_0$，无论盈亏都能计算。

**股数变化.** 既然股价和盈利都按每股算，改用普通股[[market-capitalization|总市值]]除以归属普通股股东的[[net-income|净利润]]，也能得到同一个滚动市盈率吗？

总市值用的是报价日发行在外的股数，稀释每股收益则从期内加权平均股数算起。如果公司在年中回购了股票，这两个股数就可能不同。

即使没有回购，计算稀释每股收益时还要考虑潜在普通股。例如，假设一笔有稀释作用的可转债已经转股，除了要在分母里增加股数，还要在分子里加回节省的税后利息，并计入转股引起的其他损益变化。

## 关联

记当前每股账面净资产为 $B_0$。若 $B_0$ 和 $E_1$ 都不为零，[[price-book-ratio|市净率]]与预期市盈率满足
$$
\frac{P_0}{B_0}=\frac{P_0}{E_1}\cdot\frac{E_1}{B_0}.
$$
每股收益与每股账面净资产采用相同股数，且利润和净资产都归属同一类普通股股东时，最后一项是按期初权益算的预期[[return-on-equity|净资产收益率]]。用平均权益算出的比率通常不能直接代入。

负债较多的公司往往要从利润中扣除更多利息。比较负债水平不同的同行，还可以看 [[valuation-multiples-and-implied-expectations|EV/EBIT]]，把企业价值和扣除利息及所得税前的利润相比较。

# price-to-earnings ratio

Company A’s shares trade at USD 20. How can one analyst quote a P/E of 25 and another a P/E of 20 at the same share price?

To compare a company’s annual earnings with the price of one share, we first express earnings on a per-share basis. The **price-to-earnings ratio** (P/E) tells us how much investors pay for each dollar of annual earnings per share (EPS). The analyst quoting 25 uses A’s EPS over the past twelve months. The other uses forecast EPS for the next twelve.

## Definition

Let $P_0$ be the current price of one common share. We use [[earnings-per-share|diluted EPS]] for the same class of shares, allowing for potential dilution from instruments such as convertible bonds. Let $E_0$ be diluted EPS for the most recent twelve months of reported results and $E_1$ the forecast for the next twelve months. Whenever the respective denominator is nonzero, **trailing P/E** and **forward P/E** are
$$
\begin{aligned}
(\mathrm{P/E})_{\mathrm{TTM}}&=P_0/E_0,\\
(\mathrm{P/E})_{\mathrm{fwd}}&=P_0/E_1.
\end{aligned}
$$
Some providers calculate forward P/E using the next fiscal year’s earnings. For a company with a December year-end, a twelve-month forecast made at the end of June spans two fiscal years. When comparing stocks, also check whether EPS reflects dilution and which gains or losses it excludes. After a stock split, put price and EPS on the same split-adjusted basis.

## Examples

A earned 80 cents per share over the past twelve months. Analysts expect it to earn a dollar per share over the next twelve. At today’s price, the two multiples are
$$
\begin{aligned}
(\mathrm{P/E})_{\mathrm{TTM}}&=20/0.80=25,\\
(\mathrm{P/E})_{\mathrm{fwd}}&=20/1=20.
\end{aligned}
$$

A’s forward P/E is lower because forecast EPS is $25\%$ above trailing EPS.

Company B also trades at USD 20 and is expected to earn a dollar per share over the next twelve months. Both stocks trade at 20 times forward earnings. If EPS then grows at the same rate at both companies, are both stocks worth USD 20?

Take the next twelve months as year 1, with forecast EPS of USD 1 for each company. Assume the number of shares outstanding stays fixed and there is no potential dilution. Suppose EPS grows at $6\%$ a year from year 2 onward. Both companies would then earn USD 1.06 per share in year 2.

To estimate what one share is worth today, we can discount each future dividend per share to its present value and add up those values. Suppose each company reinvests part of its earnings at the end of each year and pays out the rest. The amount available for dividends depends on how much the company must reinvest to sustain that growth.

Suppose existing operations maintain their earnings and all growth comes from new investment. Starting the following year, each dollar retained adds 30 cents to A’s annual earnings or 10 cents to B’s. How much must each company retain per share at the end of year 1 to raise EPS by 6 cents in year 2?

![Of one dollar of earnings per share in year 1, A retains 20 cents and pays out 80. B retains 60 cents and pays out 40. At returns of 30% and 10% on new investment, respectively, both add 6 cents to EPS in year 2.](#fig-1)
*For the same increase in EPS, B has to retain three times as much as A and can pay out only half as much.*

The chart shows the first dividend per share, $D_1$, payable one year from now. If each company maintains its own payout ratio, dividends per share grow at the same $6\%$ annual rate as EPS from year 2 onward.

Suppose shareholders in both companies require a $10\%$ annual return. This is the cost of equity for each company. Each successive dividend is $6\%$ larger than the previous one but arrives a year later, so we discount it for one extra year at $10\%$. The present values form a geometric series with common ratio $1.06/1.10$. Their sum gives the value of one share today.
$$
\begin{aligned}
V_0&=\frac{D_1}{1.10}+\frac{1.06D_1}{1.10^2}+\cdots\\
&=\frac{D_1}{0.10-0.06}.
\end{aligned}
$$
Substituting each company’s first dividend gives the following values per share in US dollars.
$$
\begin{aligned}
V_{0,A}&=\frac{0.80}{0.10-0.06}=20,\\
V_{0,B}&=\frac{0.40}{0.10-0.06}=10.
\end{aligned}
$$
Dividing these values by the same forecast EPS of one dollar gives a justified forward P/E of 20 for A and 10 for B. The market price of USD 20 matches the estimate for A and is twice the estimate for B.

## Properties

**Steady growth.** B earns $10\%$ on new investment, exactly its cost of equity. Could B raise its justified forward P/E by retaining more earnings and growing faster?

Keep the reinvestment and payout assumptions from the example. Let $E_1>0$ be year 1 EPS, $0\le b<1$ the fraction of earnings retained each year and $R>0$ the return on incremental equity. The $bE_1$ retained per share at the end of year 1 contributes $bE_1R$ to EPS in year 2 and every year thereafter. With the retention rate and the return on new investment held constant, EPS grows at the same rate $g$ each year. The company pays out all earnings it does not retain, so
$$
\begin{aligned}
g&=\frac{bE_1R}{E_1}=bR,\\
D_1&=(1-b)E_1.
\end{aligned}
$$
If dividends grow in perpetuity at a rate $g$ below the cost of equity $r_e$, substituting the payout ratio $1-b=1-g/R$ into the dividend discount model gives
$$
\begin{aligned}
V_0&=\frac{D_1}{r_e-g},\\
\frac{V_0}{E_1}&=\frac{1-g/R}{r_e-g}.
\end{aligned}
$$
For B, $R=r_e$, so
$$
\frac{V_0}{E_1}=\frac{1-g/r_e}{r_e-g}=\frac{1}{r_e}=10.
$$
As long as B pays a dividend and both rates stay at $10\%$, faster growth exactly offsets the effect of the smaller initial dividend. The justified forward P/E stays at 10.

**Fluctuating earnings.** If higher memory chip prices lift a manufacturer’s already positive EPS, its trailing P/E falls at an unchanged share price. To estimate normal earnings, we can take average EPS over the most recent full cycle. If that average is positive but below trailing EPS, using it to recalculate P/E at the same positive share price gives a higher multiple.

At zero earnings, P/E is undefined. Once a company starts losing money, negative P/Es make it hard to judge relative value. At a positive share price we can calculate the earnings yield $E_0/P_0$ for profits and losses alike.

**Changes in share count.** Would dividing the [[market-capitalization|market value of common equity]] by [[net-income|net income]] available to common shareholders give the same trailing P/E?

Market value uses today’s share count. Diluted EPS starts with the weighted average number of shares outstanding over the period. A midyear share repurchase can cause the two counts to differ.

Diluted EPS also takes potential common shares into account. For a dilutive convertible bond, assumed conversion adds shares to the denominator. The numerator includes the after-tax interest saved and any other changes in earnings that conversion would cause.

## Connections

Let $B_0$ be current book value per share. When $B_0$ and $E_1$ are nonzero, the [[price-book-ratio|price-to-book ratio]] (P/B) and forward P/E satisfy
$$
\frac{P_0}{B_0}=\frac{P_0}{E_1}\cdot\frac{E_1}{B_0}.
$$
When EPS and book value per share use the same share count and both amounts belong to the same class of common shareholders, the last factor is expected [[return-on-equity|return on equity]] (ROE) based on opening equity. ROE based on average equity generally does not fit this identity.

Companies with more debt often face larger interest charges. To compare peers with different leverage, analysts can also use [[valuation-multiples-and-implied-expectations|EV/EBIT]], which relates enterprise value to earnings before interest and taxes.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=.88cm,y=1cm,>=Stealth,every node/.style={font=\large,inner sep=1pt}]
  \definecolor{sea}{HTML}{126453}
  \definecolor{ink}{HTML}{385169}
  \node[anchor=south] at (5,5.5) {第一年每股收益 $1$ 元};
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
  \node[text=sea,anchor=west,align=left] at (5.85,3.21) {第二年每股 $+0.06$};
  \node[text=sea,anchor=west,align=left] at (5.85,.23) {第二年每股 $+0.06$};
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

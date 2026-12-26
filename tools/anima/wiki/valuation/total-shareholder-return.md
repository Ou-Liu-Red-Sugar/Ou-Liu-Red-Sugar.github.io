+++
order = 17
catalog_order = 531
related = ["dividend-yield", "share-repurchase", "compound-annual-growth-rate", "capital-allocation"]
aliases = ["TSR", "股东总收益率", "股东总回报率"]
passages = [
  { url = "/zh/notebook/compounding-inflation-opportunity-cost/#nb-a04-compounding", order = 170 },
  { url = "/zh/notebook/price-position-risk-reward-alternatives/#nb-f05-annualized-rr", order = 242 },
  { url = "/zh/notebook/shareholder-returns-buybacks-issuance/#nb-s02-holding-return", order = 290 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/shareholder-returns-buybacks-issuance/"
zh = "NB-S02 · 股东回报：分红、回购与增发"
en = "NB-S02 · Dividends, Buybacks and Issuance"

[[sources]]
collection = "notebook"
url = "/zh/notebook/compounding-inflation-opportunity-cost/"
zh = "NB-A04 · 复利、通胀与机会成本"
en = "NB-A04 · Compounding and Opportunity Cost"

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Regulation S-K, Item 201"
url = "https://www.ecfr.gov/current/title-17/chapter-II/part-229/subpart-229.200/section-229.201"
lang = "en"
locators = [
  { locator = "17 CFR § 229.201(e), performance graph and instructions 1–2" },
]

[[references]]
author = "S&P Dow Jones Indices"
title = "Index Mathematics Methodology, September 2026"
url = "https://www.spglobal.com/spdji/en/documents/methodologies/methodology-index-math.pdf"
lang = "en"
locators = [
  { page = 22, locator = "Total Return Calculations" },
  { page = 23, locator = "Net Total Return Calculations" },
]

[[references]]
author = "IFRS Foundation"
title = "IAS 33 Earnings per Share"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ias-33-earnings-per-share/"
lang = "en"
locators = [
  { locator = "About the standard, numerator and denominator" },
]
+++

# 股东总回报

两年前买入一股股票，今天的股价恰好回到买入价。如果这两年公司派过股息，股东手里可能多了一笔现金，也可能已经用股息买了更多股份。**股东总回报**（TSR）衡量整个持有期的投资回报，既计入股价涨跌，也计入股息等分配。

## 定义

设期初投入为 $V_0>0$。本文假设每次收到现金股息，都按约定的日期和价格把股息全部用来增持这家公司的同一类股票。这种做法称为股息再投资。持有期内没有额外投入或提款，不计税费。

记期末股票市值与账户现金之和为 $V_T$。已用于买股的股息体现在股票市值中，不再计入现金。这段时间的累计**股东总回报**为
$$
\mathrm{TSR}=\frac{V_T}{V_0}-1.
$$

## 例子

以 100 美元买入一股。公司连续两年在年末每股派息 4 美元，两次除息后的股价分别为 80 美元和 100 美元。假设每次除息时股息就到账，股东可以按除息后的股价买入不足一股的份额。

第一笔股息能买 $4/80=0.05$ 股。要是把这笔钱留作现金，不计利息，两年下来会差多少？

![第一笔股息再投资后持有 1.05 股，第二年末合计 109.20 美元。留下现金则持有一股，两次股息共 8 美元，合计 108 美元。](#fig-1)
*两边都算到第二笔股息刚到账时。左边用第一笔股息买入的 0.05 股，也分到了第二笔股息。*

把第一笔股息用来买股，两年后就比保留现金多得 1.20 美元。

按图中左侧的做法，1.05 股能分到第二笔股息 4.20 美元。若把这笔股息也用来买股，持股数会增至 $1.05+4.20/100=1.092$ 股。股票市值增加了 4.20 美元，现金相应减少，二者合计仍为 109.20 美元。按股息再投资计算，两年的累计股东总回报为
$$
\frac{109.20}{100}-1=9.2\%.
$$

多出的 1.20 美元来自那 $0.05$ 股的价差和股息。要是第二年末股价更低，再投资还合算吗？设第二年末的除息价为 $P$，每股股息仍为 4 美元。以美元为单位，再投资与保留现金的期末总额之差为
$$
0.05(P-80+4)=0.05(P-76).
$$
当第二年末的除息价为 76 美元时，两种做法的期末总额都是 84 美元，都亏了 $16\%$。股价再低一些，留下现金反倒更合算。

## 性质

**股价涨跌与股息率.** 假设持有期内只有一次分配，即期末每股派发现金股息 $D$。若买入价和期末除息价分别为 $P_0$ 和 $P_1$，则股东总回报可分为股价涨跌幅和按买入价计算的[[dividend-yield|股息率]]。
$$
\mathrm{TSR}=\frac{P_1-P_0}{P_0}+\frac{D}{P_0}.
$$
股价和每股股息都要按同一股数口径计算。若有[[stock-split|拆股]]，就要相应调整每股金额和持股数。遇到公司分拆，还要计入分得的其他公司股份的价值。

**年化回报.** 在图中，第二年末股价回到 100 美元。将股息再投资所得的两年累计回报换算成[[compound-annual-growth-rate|复合年增长率]]，得到
$$
(1+9.2\%)^{1/2}-1\approx4.50\%.
$$

**股价变动的来源.** 股息可以从派息记录查到，股价的变化又怎么解释？设期初和期末的每股收益（EPS）都为正，计算口径相同。以 $M_0$ 和 $M_1$ 分别表示按这两期每股收益计算的[[price-earnings-ratio|市盈率]]，则
$$
\frac{P_1}{P_0}
=\frac{\mathrm{EPS}_1}{\mathrm{EPS}_0}\frac{M_1}{M_0}.
$$

基本每股收益取决于归属母公司普通股股东的损益和当期发行在外普通股的加权平均股数。[[share-repurchase|回购]]对股数的影响已经反映在每股收益中。若再把股数减少带来的每股收益增幅加到股东回报里，就重复计算了。

## 关联

分红和回购都是[[capital-allocation|资本配置]]的选择。一直持股的投资者能直接收到股息，回购款则付给卖出股票的人。

在同一段时间内比较个股和指数的回报时，先看两者如何处理股息。美国公司依照 Regulation S-K 第 201(e) 项编制股东年报的业绩比较图时，假定每次派息都把股息再投入同一类别的股票。

S&P Dow Jones Indices 编制全收益指数时，假设在除息日把普通现金股息用于买入指数所代表的整个投资组合。计算净全收益指数时，先按指数编制方法规定的税率扣除股息预扣税，再把余款投回组合。

个人账户的股息到账日可能晚于除息日，实际适用的税率也可能与指数假设不同。此外，交易费用和能否买入不足一股的份额也会影响个人回报。

即使比较期和股息处理方法相同，同行业的股票对大盘涨跌的反应也可能不同。个股的[[portfolio-beta|市场 Beta]] 可以帮助解释这种回报差异。

# total shareholder return

You bought a share two years ago, and its price has just returned to what you paid. If the company paid dividends, you may also have some cash or own more shares. **Total shareholder return** (TSR) measures the return from both the change in price and the distributions you received.

## Definition

Start with an investment of $V_0>0$. Here we assume that each cash dividend is reinvested in full, buying more shares of the same class in the same company on a specified date at a specified price. Ignore taxes and fees and assume no external contributions or withdrawals.

Let $V_T$ be the market value of the shares plus any cash in the account at the end of the period. Reinvested dividends are already reflected in the shares held. Cumulative **total shareholder return** is
$$
\mathrm{TSR}=\frac{V_T}{V_0}-1.
$$

## Examples

Buy one share for USD 100. At the end of each of the next two years, the company pays USD 4 per share. The ex-dividend prices are USD 80 and USD 100, respectively. Assume the dividend is available on the ex-dividend date and can be used to buy fractional shares at that day's price.

The first dividend buys $4/80=0.05$ shares. How much difference would it make after two years if you kept that dividend in cash earning no interest?

![Reinvesting the first dividend gives you 1.05 shares and a total of USD 109.20 at the end of year two. Keeping the cash leaves one share and USD 8 in dividends, or USD 108 in all.](#fig-1)
*Both totals are measured just after the second dividend is paid. The extra 0.05 shares on the left also earn that dividend.*

Reinvesting the first dividend leaves you USD 1.20 ahead after two years.

In the example on the left, the 1.05 shares earn a second dividend of USD 4.20. Reinvesting that payment brings your holding to $1.05+4.20/100=1.092$ shares. The market value of your shares rises by USD 4.20 and your cash falls by the same amount. The combined value stays at USD 109.20, so the two-year TSR with dividends reinvested is
$$
\frac{109.20}{100}-1=9.2\%.
$$

The extra USD 1.20 comes from the price gain and dividend on the additional $0.05$ shares. Would reinvesting still pay off at a lower share price? Let $P$ be the ex-dividend price at the end of year two and keep the dividend at USD 4 per share. The difference in ending values, in US dollars, is
$$
0.05(P-80+4)=0.05(P-76).
$$
At USD 76, both strategies end at USD 84, a loss of $16\%$. Below USD 76, keeping the cash does better.

## Properties

**Price return and dividend yield.** Suppose the only distribution is a cash dividend of $D$ per share at the end of the period. Let $P_0$ be the purchase price and $P_1$ the ex-dividend price at the end of the period. TSR is the price return plus the [[dividend-yield|dividend yield]] measured against the purchase price.
$$
\mathrm{TSR}=\frac{P_1-P_0}{P_0}+\frac{D}{P_0}.
$$
Use the same share basis for both prices and the dividend. Adjust the number of shares and the amounts per share for any [[stock-split|stock split]]. In a spin-off, include the value of the shares distributed to the holder.

**Annualization.** In the chart, the share price returns to USD 100 at the end of year two. With dividends reinvested, the [[compound-annual-growth-rate|compound annual return]] is
$$
(1+9.2\%)^{1/2}-1\approx4.50\%.
$$

**Sources of price changes.** How much of a change in the share price reflects a change in earnings? Suppose earnings per share (EPS) are positive and measured on the same basis at the start and end of the period. Let $M_0$ and $M_1$ be the corresponding [[price-earnings-ratio|price-to-earnings ratios]]. Then
$$
\frac{P_1}{P_0}
=\frac{\mathrm{EPS}_1}{\mathrm{EPS}_0}\frac{M_1}{M_0}.
$$

Basic EPS reflects earnings attributable to ordinary shareholders of the parent and the weighted average number of ordinary shares outstanding during the period. The effect of a [[share-repurchase|buyback]] on this share count is already reflected in EPS. Adding the resulting increase in EPS to the return again would double-count it.

## Connections

Dividends and buybacks are [[capital-allocation|capital allocation]] decisions. A continuing shareholder receives dividends. The proceeds of a buyback go to the shareholders who sell.

When comparing a stock's return with an index over the same period, check how each treats dividends. In the United States, the performance graph prepared under Regulation S-K Item 201(e) for an annual report to shareholders assumes reinvestment in shares of the same class as often as dividends are paid.

For its total return indices, S&P Dow Jones Indices assumes ordinary cash dividends are reinvested across the index portfolio on the ex-dividend date. Its net total return indices first deduct withholding tax at the rate specified for the index.

In a personal account, dividends may arrive after the ex-dividend date. An investor's tax rate may differ from the rate assumed by the index. Trading costs and access to fractional shares also affect the investor's return.

Even over the same period with the same dividend assumptions, companies in the same industry can respond differently to a broad market move. Differences in [[portfolio-beta|market beta]] can therefore help explain why their returns diverge.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=1cm,y=1cm,>=Stealth,every node/.style={font=\small,align=center}]
  \node (d) at (0,0) {第一年末每股派息 4 美元};
  \node[teal!60!black] (r) at (-1.92,-1.18) {按 80 美元再投资};
  \node[blue!55!black] (k) at (1.92,-1.18) {留下现金};
  \draw[->,teal!60!black] (d.south)--(r.north);
  \draw[->,blue!55!black] (d.south)--(k.north);
  \node (a) at (-1.92,-1.73) {$1.05$ 股};
  \node (b) at (1.92,-1.73) {$1$ 股及 $4$ 美元现金};
  \node[text=black!76] at (0,-2.60) {第二年末（美元）};
  \draw[teal!60!black,->] (a.south)--(-1.92,-2.99);
  \draw[blue!55!black,->] (b.south)--(1.92,-2.99);
  \node at (-1.92,-3.35) {股票 $105$};
  \node at (1.92,-3.35) {股票 $100$，现金 $4$};
  \node at (-1.92,-3.92) {本次股息 $4.20$};
  \node at (1.92,-3.92) {本次股息 $4$};
  \draw[teal!60!black] (-3.46,-4.30)--(-.38,-4.30);
  \draw[blue!55!black] (.38,-4.30)--(3.46,-4.30);
  \node[teal!60!black] at (-1.92,-4.73) {合计 $\mathbf{109.20}$};
  \node[blue!55!black] at (1.92,-4.73) {合计 $\mathbf{108.00}$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=1cm,y=1cm,>=Stealth,every node/.style={font=\small,align=center}]
  \node (d) at (0,0) {Year 1 dividend of USD 4 per share};
  \node[teal!60!black] (r) at (-1.92,-1.18) {Reinvest at USD 80};
  \node[blue!55!black] (k) at (1.92,-1.18) {Keep the cash};
  \draw[->,teal!60!black] (d.south)--(r.north);
  \draw[->,blue!55!black] (d.south)--(k.north);
  \node (a) at (-1.92,-1.73) {$1.05$ shares};
  \node (b) at (1.92,-1.73) {$1$ share and USD $4$};
  \node[text=black!76] at (0,-2.60) {Year 2 (USD)};
  \draw[teal!60!black,->] (a.south)--(-1.92,-2.99);
  \draw[blue!55!black,->] (b.south)--(1.92,-2.99);
  \node at (-1.92,-3.35) {Stock $105$};
  \node at (1.92,-3.35) {Stock $100$, cash $4$};
  \node at (-1.92,-3.92) {Dividend $4.20$};
  \node at (1.92,-3.92) {Dividend $4$};
  \draw[teal!60!black] (-3.46,-4.30)--(-.38,-4.30);
  \draw[blue!55!black] (.38,-4.30)--(3.46,-4.30);
  \node[teal!60!black] at (-1.92,-4.73) {Total $\mathbf{109.20}$};
  \node[blue!55!black] at (1.92,-4.73) {Total $\mathbf{108.00}$};
\end{tikzpicture}
```

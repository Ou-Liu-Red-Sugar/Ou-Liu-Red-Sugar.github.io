+++
order = 17
catalog_order = 531
related = ["dividend-yield", "share-repurchase", "compound-annual-growth-rate", "capital-allocation"]
aliases = ["TSR", "股东总收益率", "股东总回报率", "total stockholder return"]
keywords = ["累计股东总回报", "股息再投资", "dividend reinvestment", "cumulative total shareholder return"]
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
url = "/zh/notebook/price-position-risk-reward-alternatives/"
zh = "NB-F05 · 买入价格、持有回报与替代选择"
en = "NB-F05 · Purchase Price, Holding-Period Return and Alternatives"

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
  { locator = "17 CFR § 229.201(e)(1), performance graph and instructions 1(b), 2(b) and 6" },
]

[[references]]
author = "S&P Dow Jones Indices"
title = "Index Mathematics Methodology, September 2026"
url = "https://www.spglobal.com/spdji/en/documents/methodologies/methodology-index-math.pdf"
lang = "en"
locators = [
  { page = 22, locator = "Total Return Calculations, p. 21" },
  { page = 23, locator = "Net Total Return Calculations, p. 22" },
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

两年前买了一股股票，今天的股价恰好又回到买入价。这两年的回报就一定是零吗？如果公司派过股息，手里可能多了一笔现金，也可能已经用股息买了更多股份。**股东总回报**（TSR）衡量整个持有期的投资回报，既计入股价涨跌，也计入股息等分配。

## 定义

拿到股息后怎么处理，会影响这笔投资最后值多少钱。本文按**股息再投资**计算，假设股东每次都在指定日期按指定价格，用全部现金股息增持同一家公司的同一类股票。

设期初投入为 $V_0>0$，持有期内没有额外投入或提款，不计税费。期末股票市值与账户现金之和记为 $V_T$。已用于买股的股息体现在持股数中，不再计入现金。持有期内的累计**股东总回报**为
$$
\mathrm{TSR}=\frac{V_T}{V_0}-1.
$$

## 例子

我们以 100 美元买入一股。公司连续两年在年末每股派息 4 美元，两次除息后的股价分别为 80 美元和 100 美元。假设每次除息时股息就到账，股东可以按除息后的股价买入不足一股的份额。

第一笔股息能买 $4/80=0.05$ 股。要是把这笔钱留作现金，不计利息，两年下来会差多少？

![第一笔股息再投资后持有 1.05 股，第二年末股票市值 105 美元，另有股息 4.20 美元，合计 109.20 美元。保留现金则持有一股，两次股息共 8 美元，合计 108 美元。](#fig-1)
*两边都算到第二笔股息刚到账时。左边多买的 0.05 股也分到了这次股息。*

图中左边的 4.20 美元还是现金。用这笔股息按每股 100 美元继续买股，持股数增加了，股票和现金合计仍值 109.20 美元。此时的持股数 $n_2$ 和两年累计回报率分别为
$$
\begin{aligned}
n_2&=1.05+\frac{4.20}{100}=1.092,\\
\mathrm{TSR}&=\frac{1.092\times100}{100}-1=9.2\%.
\end{aligned}
$$

用第一笔股息买股，两年后比保留现金多得了 1.20 美元。股价从 80 美元涨到 100 美元，多买的 0.05 股就升值了 1 美元。第二年末，这 0.05 股还分到了 0.20 美元的股息。

再投资能否多赚，还要看第二年末的股价。只把当时的除息价改为 $P$，每股股息仍为 4 美元。以美元为单位，再投资与保留现金的期末总额之差为
$$
0.05(P-80+4)=0.05(P-76).
$$
当股价跌到 76 美元时，多买的 0.05 股分到的股息恰好抵消了这部分股份的跌价损失。两种做法的期末总额都是 84 美元，都比最初投入的 100 美元少了 $16\%$。股价再低一些，留下现金就更合算。

## 性质

**逐年回报与年化回报.** 回到图中第二年末股价为 100 美元的情形。我们也可以逐年计算回报率，核对两年的累计回报。

设第 $t$ 年只有一次分配，即年末每股派发现金股息 $D_t$。记年初股价为 $P_{t-1}>0$，年末除息价为 $P_t$。这一年的总回报率 $r_t$ 可分为股价涨跌幅和按年初股价计算的[[dividend-yield|股息率]]。
$$
r_t=\frac{P_t-P_{t-1}}{P_{t-1}}+\frac{D_t}{P_{t-1}}.
$$
这里用的股价不包含股息再投资的收益。若有[[stock-split|拆股]]，要把股价和股息都调整到同一股数口径。遇到公司分拆，还要计入分得的其他公司股份的价值。

按图左边的做法，第一年末用股息增持后，手里的 1.05 股值 84 美元。这 84 美元就是第二年的本金。按每股金额或整笔投资计算，得到的第二年回报率相同。
$$
\begin{aligned}
r_1&=\frac{80+4}{100}-1=-16\%,\\
r_2&=\frac{100+4}{80}-1\\
&=\frac{109.20}{84}-1=30\%.
\end{aligned}
$$
两年的回报逐年复合，得到累计回报率。这笔投资的价值从 100 美元增至 109.20 美元，其[[compound-annual-growth-rate|复合年增长率]]就是年化回报率。
$$
\begin{aligned}
\mathrm{TSR}&=0.84\times1.30-1=9.2\%,\\
r_{\mathrm{ann}}&=\sqrt{1.092}-1\approx4.50\%.
\end{aligned}
$$

**股价变动的来源.** 两年后股价回到买入价，每股收益也一定回到了原来的水平吗？假设买入时和两年后的基本每股收益（EPS）都为正，计算口径相同。记相应的[[price-earnings-ratio|市盈率]]为 $M_0$ 和 $M_2$。由于股价等于每股收益乘以市盈率，两端股价之比为
$$
\frac{P_2}{P_0}
=\frac{\mathrm{EPS}_2}{\mathrm{EPS}_0}\frac{M_2}{M_0}.
$$
例如，每股收益从 5 美元增至 6.25 美元，市盈率从 20 倍降至 16 倍，两次算出的股价就都是 100 美元。

每股收益也会受[[share-repurchase|回购]]影响。假设归属于母公司普通股股东的利润为正且保持不变。若回购使当期发行在外普通股的加权平均股数减少，基本每股收益就会上升。这一变化已计入上式中的每股收益。再把每股收益的增幅加到股东回报里，就重复计算了。

## 关联

分红和回购都是[[capital-allocation|资本配置]]的选择。一直持股的股东能直接收到股息，回购款则付给卖出股票的人。

比较同一时期的个股回报和指数回报时，如果个股计入了股息，指数也应计入股息。在美国，公司为股东年报编制业绩比较图时，若适用 Regulation S-K 第 201(e) 项，就要假设个股和基准指数的股息都用于再投资。计算个股回报时，假设公司每派一次股息，股东就用这笔钱增持该公司同一类别的股票。

全收益指数则把股息投回指数所代表的整个组合。按 S&P Dow Jones Indices 的一般算法，成分股派发的普通现金股息在除息日再投资。净全收益指数先按规定税率扣除股息预扣税，再把余款投回组合。价格指数不计这些股息。

即使双方都计入了股息，个股和大盘指数承担的市场风险也可能不同。个股的[[portfolio-beta|市场 Beta]] 衡量它的回报对大盘涨跌有多敏感。

在两年持股的例子里，我们假设除息当天就能用股息买股。实际到账日若晚于除息日，买入价可能已经变了。个人实际缴纳的税费和能否买入不足一股的份额，也会影响同一笔股息能买多少股，进而影响持有期回报。

# total shareholder return

You bought a share two years ago, and its price is back where it started. Was your return zero? If the company paid dividends, you may have extra cash or own more shares. **Total shareholder return** (TSR) measures the return over the holding period from both the change in share price and distributions such as dividends.

## Definition

What you do with the dividends can change the value of your investment. We assume **dividend reinvestment**. You use each cash dividend in full to buy more shares of the same class in the same company. The calculation specifies a reinvestment date and price for each dividend.

Let $V_0>0$ be the initial investment. Ignore taxes and fees and assume no further contributions or withdrawals. At the end of the holding period, $V_T$ is the market value of the shares plus any cash still in the account. Reinvested dividends are already reflected in the number of shares, so they no longer count as cash. Cumulative **total shareholder return** is
$$
\mathrm{TSR}=\frac{V_T}{V_0}-1.
$$

## Examples

Suppose you buy one share for USD 100. At the end of each of the next two years, the company pays USD 4 per share. The ex-dividend prices are USD 80 and USD 100, respectively. Assume each dividend is available on the ex-dividend date and you can buy fractional shares at that day's price.

The first dividend buys $4/80=0.05$ shares. How much difference would it make after two years if you kept that dividend in cash earning no interest?

![Reinvesting the first dividend leaves 1.05 shares worth USD 105 and a dividend of USD 4.20 at the end of year two, for a total of USD 109.20. Keeping the cash leaves one share and USD 8 in dividends, or USD 108 in all.](#fig-1)
*Both totals are measured just after the second dividend is paid. The extra 0.05 shares on the left also earn that dividend.*

On the left, you still hold the second dividend of USD 4.20 in cash. Reinvesting it at USD 100 a share increases your share count but leaves the total value at USD 109.20. Your final share count $n_2$ and two-year TSR are
$$
\begin{aligned}
n_2&=1.05+\frac{4.20}{100}=1.092,\\
\mathrm{TSR}&=\frac{1.092\times100}{100}-1=9.2\%.
\end{aligned}
$$

Reinvesting the first dividend leaves you USD 1.20 ahead of someone who kept it in cash. As the price rose from USD 80 to USD 100, the extra 0.05 shares gained USD 1 in value. They also earned USD 0.20 of the second dividend.

The gain from reinvesting depends on the share price at the end of year two. Suppose only the final ex-dividend price $P$ changes. The dividend is still USD 4 per share. In US dollars, the gain from reinvesting relative to keeping the cash is
$$
0.05(P-80+4)=0.05(P-76).
$$
At USD 76, the loss on the extra 0.05 shares exactly offsets the dividend they earn. Both strategies finish at USD 84, down $16\%$ from the initial USD 100. Below USD 76, keeping the cash does better.

## Properties

**Annual returns and annualized return.** With the stock back at USD 100 at the end of year two, we can check the cumulative return by calculating each year's return separately.

Suppose the only distribution in year $t$ is a cash dividend of $D_t$ per share at year-end. Let $P_{t-1}>0$ be the starting price and $P_t$ the ex-dividend price at year-end. The total return for the year, $r_t$, is the price return plus the [[dividend-yield|dividend yield]] measured against the starting price.
$$
r_t=\frac{P_t-P_{t-1}}{P_{t-1}}+\frac{D_t}{P_{t-1}}.
$$
Use prices that do not already reflect dividend reinvestment. Adjust both prices and the dividend to the same share basis after a [[stock-split|stock split]]. In a spin-off, include the value of the shares distributed to the investor.

After reinvesting the first dividend, you own 1.05 shares worth USD 84. That USD 84 is your starting investment in year two. The second-year return is the same whether you calculate it per share or for the entire investment.
$$
\begin{aligned}
r_1&=\frac{80+4}{100}-1=-16\%,\\
r_2&=\frac{100+4}{80}-1\\
&=\frac{109.20}{84}-1=30\%.
\end{aligned}
$$
Compounding the two annual returns gives the cumulative TSR. The annualized return is the [[compound-annual-growth-rate|compound annual growth rate]] of the investment’s value as it rose from USD 100 to USD 109.20.
$$
\begin{aligned}
\mathrm{TSR}&=0.84\times1.30-1=9.2\%,\\
r_{\mathrm{ann}}&=\sqrt{1.092}-1\approx4.50\%.
\end{aligned}
$$

**Sources of price changes.** If the share price returns to its starting level, must earnings per share do the same? Suppose basic earnings per share (EPS) are positive and measured on the same basis at purchase and two years later. Let $M_0$ and $M_2$ be the corresponding [[price-earnings-ratio|price-to-earnings ratios]]. Since price equals EPS times the multiple,
$$
\frac{P_2}{P_0}
=\frac{\mathrm{EPS}_2}{\mathrm{EPS}_0}\frac{M_2}{M_0}.
$$
For example, EPS could rise from USD 5 to USD 6.25 while the multiple falls from 20 to 16. The share price would be USD 100 on both dates.

A [[share-repurchase|buyback]] can also affect EPS. Suppose earnings attributable to ordinary shareholders of the parent remain positive and unchanged. If the buyback reduces the weighted average number of ordinary shares outstanding, basic EPS rises. The EPS ratio above already reflects that increase. Adding EPS growth to the shareholder’s return would count it twice.

## Connections

Dividends and buybacks are both [[capital-allocation|capital allocation]] decisions. If you hold on to your shares, you receive dividends. The cash spent on buybacks goes to shareholders who sell.

When comparing a stock with an index over the same period, check that both returns include dividends. In the United States, Regulation S-K Item 201(e) governs the performance graph in the annual report to shareholders. The graph assumes dividend reinvestment for both the stock and its benchmarks. For the stock, each dividend buys more shares of the same class in the company.

A total return index reinvests dividends across the entire index portfolio. Under the standard S&P Dow Jones Indices methodology, the index reinvests ordinary cash dividends on the ex-dividend date. A net total return index first deducts withholding tax at the rate specified for the index, then reinvests the balance. A price index excludes these dividends.

Even with dividends included on both sides, the stock and the broad market index can have different exposures to market risk. The stock’s [[portfolio-beta|market beta]] measures how sensitive its returns are to market movements.

Your own return may differ from the one in the two-year example. A dividend may reach your account after the ex-dividend date, by which time the price may have changed. The taxes and fees you pay and your ability to buy fractional shares can also affect how many shares that dividend buys.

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

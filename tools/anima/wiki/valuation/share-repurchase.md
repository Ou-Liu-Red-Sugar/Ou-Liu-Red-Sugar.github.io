+++
order = 19
catalog_order = 533
related = ["share-dilution", "capital-allocation", "stock-based-compensation", "total-shareholder-return"]
aliases = ["股票回购", "Buyback", "share buyback", "stock buyback", "stock repurchase"]
keywords = ["库存股", "加速股份回购", "ASR", "treasury shares", "accelerated share repurchase"]
passages = [
  { url = "/zh/notebook/shareholder-returns-buybacks-issuance/#nb-s02-buybacks", order = 287 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/shareholder-returns-buybacks-issuance/"
zh = "NB-S02 · 股东回报：分红、回购与增发"
en = "NB-S02 · Dividends, Buybacks and Issuance"

[[references]]
author = "Microsoft Corporation"
title = "Form 10-K for the fiscal year ended June 30, 2025"
url = "https://www.sec.gov/Archives/edgar/data/789019/000095017025100235/msft-20250630.htm"
lang = "en"
locators = [
  { locator = "Note 15, Shares Outstanding and Share Repurchases" },
  { locator = "Note 2, Earnings per Share, denominator for basic EPS" },
]

[[references]]
author = "Warren E. Buffett"
title = "Berkshire Hathaway, 2022 Letter to Shareholders"
url = "https://www.berkshirehathaway.com/letters/2022ltr.pdf"
lang = "en"
locators = [
  { page = 5, locator = "Repurchase prices and continuing shareholders" },
]

[[references]]
author = "External Reporting Board"
title = "NZ IAS 32 Financial Instruments: Presentation"
url = "https://standards.xrb.govt.nz/standards-navigator/nz-ias-32/"
lang = "en"
locators = [
  { locator = "Paragraphs 33–34, treasury shares" },
]

[[references]]
author = "External Reporting Board"
title = "NZ IAS 33 Earnings per Share"
url = "https://standards.xrb.govt.nz/standards-navigator/nz-ias-33/"
lang = "en"
locators = [
  { locator = "Paragraphs 19–20, weighted average number of shares" },
]
+++

# 股份回购

公司买回了一部分自己发行的股份，你持有的股数没变。你的持股比例一定会提高吗？手里的每一股也会更值钱吗？

## 定义

**股份回购**是指公司买回自己发行的股份。公司可以在公开市场买入，向股东发出回购要约，或与金融机构签订加速股份回购协议（accelerated share repurchase，ASR）。

公司可以注销买回的股份，也可以在当地规则允许时将其作为库存股持有。这些股份从买回时起就不再计入发行在外的股数。日后再注销库存股，发行在外的股数不会再减一次。

## 例子

**发行在外的股数.** 如果你持有的股数没变，持股比例能否提高，就看公司发行在外的股数有没有减少。公司在回购股票的同一年，也可能发行新股或把库存股转让出去。

设期初和期末发行在外的普通股分别有 $N_0$ 股和 $N_1$ 股。年内公司购回 $Q$ 股，发行新股 $I$ 股，另将 $H$ 股库存股转让出去。若没有拆股等其他变动，则
$$
N_1=N_0-Q+I+H.
$$
例如，公司用股票支付员工报酬，计算股数时就要看这笔[[stock-based-compensation|股份支付]]用的是新股还是库存股。向员工发行的新股计入 $I$，转给员工的库存股则计入 $H$。

从公告中的回购授权金额，能看出公司实际买回了多少股吗？以 Microsoft（`MSFT`）为例。2024 年 9 月，董事会授权公司回购不超过 600 亿美元的股票。新计划于 2025 年 4 月启动，到 6 月 30 日还剩 573 亿美元的额度。两数之差只说明新计划用了多少额度。要据此推算回购股数，还得知道平均回购价。

`MSFT` 的 2025 财年于 2025 年 6 月 30 日结束。这个财年里，公司还执行过上一项回购计划。要看全年的股数变化，可以翻到年报附注 15 的股份变动表。该表以百万股为单位。按表中披露的精度，全年发行和回购各 3,100 万股，财年初和财年末发行在外的普通股都是 74.34 亿股。

那么，全年基本[[earnings-per-share|每股收益]]的分母也是 74.34 亿股吗？计算基本每股收益时，要按普通股实际发行在外的时间加权。同一笔回购若在财年初完成，买回的股份几乎全年都不计入分母。若到财年末才买回，这些股份就得计入将近一年。`MSFT` 年报附注 2 列出的 2025 财年加权平均股数为 74.33 亿股。

**回购后股数净增.** 假设一家软件公司年初发行在外的普通股有 10 亿股。年内，公司花 20 亿美元按每股 100 美元回购了 2,000 万股，又向员工发行了 2,200 万股新股。年内没有其他股数变动。以亿股计，年末发行在外的普通股有
$$
N_1=10-0.20+0.22=10.02.
$$
发行在外的股数比年初增加了 $0.2\%$。如果你持有的股数没变，持股比例反倒略有下降。要算全年加权平均股数，还得知道公司何时回购股票、何时向员工发行新股。

## 性质

**回购价格与每股价值.** 现在只看这笔回购。假设软件公司没有向员工交付股票，年内发行在外的股数只因回购而减少。你一股也没卖，持股比例就提高了。可是公司也花掉了一笔现金。回购后，你手里的股票每股值多少？

设回购前公司有 $N$ 股普通股发行在外，每股内在价值为 $V$ 美元。公司的超额现金已按面值计入普通股总价值。公司动用其中的 $B$ 美元，按每股 $P$ 美元买回 $Q=B/P$ 股，且 $0<Q<N$。假设经营业务的价值与融资安排不变，忽略回购涉及的税费。

公司用掉 $QP$ 美元现金，普通股总价值就减少同样的金额。把余下的价值分摊到仍在股东手里的 $N-Q$ 股上，就能算出回购后的每股内在价值 $V'$ 及其变化。
$$
\begin{aligned}
V'&=\frac{NV-QP}{N-Q},\\
V'-V&=\frac{Q(V-P)}{N-Q}.
\end{aligned}
$$

若回购价低于原来的每股内在价值，公司每买回一股就少付 $V-P$ 美元，差额由继续持股的股东分享。反过来，若回购价高于原来的每股内在价值，多付的金额也由他们承担。

假设软件公司在回购前有 10 亿股普通股，每股值 80 美元。回购总额仍为 20 亿美元。如果只改变回购价，余下股份的每股价值会怎样变化？

![按每股 50 美元回购，每股内在价值增加 1.25 美元。按 80 美元回购则不变。按 100 美元回购则减少约 0.41 美元。](#fig-1)
*回购总额固定，价格越高，能买回的股份越少。按每股 80 美元回购，余下的每股仍值 80 美元。*

按例中的成交价 100 美元回购，公司每买回一股就多付 20 美元，买回 2,000 万股共多付 4 亿美元。分摊到余下的 9.8 亿股，每股内在价值就减少约 0.41 美元，降至约 79.59 美元。

**每股收益.** 这笔回购降低了每股内在价值，报表上的基本每股收益也会跟着降吗？假设公司在年初一次买回这 2,000 万股，全年没有其他股数变动。

如果保留这笔现金，公司全年的基本每股收益为 $E$ 美元，现金的税后年收益率为 $i$。如果用这笔现金回购，公司就少了相应的税后收益。假设归属于普通股股东的利润没有其他变化。由于回购在年初完成，全年加权平均股数为 $N-Q$。回购后的基本每股收益 $E'$ 满足
$$
\begin{aligned}
E'&=\frac{NE-QPi}{N-Q},\\
E'-E&=\frac{Q(E-Pi)}{N-Q}.
\end{aligned}
$$
每买回一股，公司就放弃了 $Pi$ 美元的税后收益。如果这笔收益低于不回购时的每股收益，即 $E/P>i$，基本每股收益就会上升。

假设不回购时的基本每股收益为 6 美元，现金的税后年收益率为 $2\%$。按每股 100 美元回购，每买回一股就少赚 2 美元。公司花掉 20 亿美元，全年利润便少了 4,000 万美元，从 60 亿美元降至 59.6 亿美元，降幅约为 $0.67\%$。全年加权平均股数却减少了 $2\%$，所以基本每股收益反而从 6 美元升至
$$
E'=\frac{59.6}{9.8}\approx 6.08\ \text{美元}.
$$

## 关联

假设这家软件公司按新西兰会计准则编制财报。按 NZ IAS 32 第 33 段，公司即使把买回的股份留作库存股，也要从账面股东权益中扣除回购支出。回购金额较大时，普通股账面权益可能降至零附近，甚至变成负数。若[[price-book-ratio|市净率]]或[[return-on-equity|净资产收益率]]的分母接近零或为负，就很难直接拿这些比率与同行比较。

前面假设公司用超额现金回购。若为此放弃了净现值为正的项目，或不得不借钱偿还到期债务，评价这项[[capital-allocation|资本配置]]决策时还得计入放弃项目或另行融资的代价。

# share repurchase

A company buys back some of its shares. You still own exactly as many shares as before. Do you now own a larger fraction of the company? Is each of your shares worth more?

## Definition

A **share repurchase**, or **buyback**, occurs when a company buys its own shares. It can buy them on the open market, make a tender offer to shareholders or enter into an accelerated share repurchase (ASR) agreement with a financial institution.

The company may retire the shares or, where permitted, hold them as treasury shares. Either way, the shares cease to be outstanding. Retiring treasury shares later does not reduce the outstanding count a second time.

## Examples

**Shares outstanding.** If you hold the same number of shares, your ownership percentage rises only if the number of shares outstanding falls. In the same year that a company buys back shares, it may also issue new shares or reissue treasury shares.

Let $N_0$ and $N_1$ denote the numbers of common shares outstanding at the beginning and end of the year. During the year the company repurchases $Q$ shares, issues $I$ new shares and reissues $H$ treasury shares. In the absence of splits and other changes,
$$
N_1=N_0-Q+I+H.
$$
For [[stock-based-compensation|stock-based compensation]], the source of the shares matters. If the company issues new shares to employees, count them in $I$. If it transfers treasury shares to employees, count them in $H$.

Does the size of a buyback authorization tell you how many shares a company actually bought back? In September 2024, the board of Microsoft (`MSFT`) authorized up to USD 60 billion in repurchases. The new program began in April 2025. As of June 30, 2025, USD 57.3 billion remained. The difference tells us how much of the authorization the company had used. To infer a share count, we would also need the average price paid.

`MSFT` also repurchased shares under its previous program during the fiscal year ended June 30, 2025. For the full year, look at the table of shares outstanding in Note 15 of the annual report. The table rounds the figures to millions of shares. On that basis, `MSFT` issued 31 million shares and repurchased 31 million, with 7.434 billion shares outstanding at both the start and the end of the year.

Does that make 7.434 billion the denominator for basic [[earnings-per-share|earnings per share]] (EPS)? To calculate basic EPS, we weight each share by the fraction of the year it was outstanding. Shares bought back early in the fiscal year carry little weight. A repurchase in late June would leave the same shares outstanding for almost the entire year. Note 2 of the annual report gives a weighted average of 7.433 billion shares for fiscal 2025.

**A net increase.** Suppose a software company starts the year with 1 billion common shares outstanding. It spends USD 2 billion repurchasing 20 million shares at USD 100 each and issues 22 million new shares to employees. With no other changes, the year-end share count, in millions, is
$$
N_1=1{,}000-20+22=1{,}002.
$$
Shares outstanding have risen by $0.2\%$. If your own share count is unchanged, your stake has fallen slightly. To calculate the weighted average number of shares outstanding, we would still need to know when the company bought back shares and when it issued shares to employees.

## Properties

**Price and intrinsic value.** What if the buyback were the software company’s only change in shares outstanding? If you sell no shares, your ownership percentage rises. But the company has spent cash on the buyback. How much is each remaining share worth?

Suppose the company has $N$ common shares outstanding before the buyback, each with an intrinsic value of $V$ dollars. Each dollar of surplus cash adds a dollar to the value of common equity. The company spends $B$ dollars of this cash at a price of $P$ dollars per share, buying back $Q=B/P$ shares, with $0<Q<N$. Ignore taxes and fees on the buyback. Assume that the value of the business operations and the financing arrangements stay the same.

The buyback reduces the value of common equity by the $QP$ dollars spent. We can now calculate the intrinsic value of each remaining share, $V'$, and the change in value per share.
$$
\begin{aligned}
V'&=\frac{NV-QP}{N-Q},\\
V'-V&=\frac{Q(V-P)}{N-Q}.
\end{aligned}
$$

When the company buys shares below intrinsic value, continuing shareholders together gain $V-P$ dollars for each share the company buys back. When it overpays, they bear the loss.

Suppose the original 1 billion shares are worth USD 80 each and the company still spends USD 2 billion. How much does each remaining share gain or lose in value as the buyback price changes?

![The change in intrinsic value per remaining share is USD 1.25 at a price of USD 50, zero at USD 80 and about minus USD 0.41 at USD 100.](#fig-1)
*With a fixed budget, the company buys back fewer shares as the price rises. At a buyback price of USD 80, each remaining share is still worth USD 80.*

At the original buyback price of USD 100, the company overpays by USD 20 on each of the 20 million shares it repurchases. Spread over the remaining 980 million shares, the USD 400 million overpayment reduces the intrinsic value of each share by about USD 0.41 to USD 79.59.

**Earnings per share.** The buyback at USD 100 reduces the intrinsic value of each remaining share. Does it also reduce basic EPS? Suppose the company buys back all 20 million shares at the very start of the year and there are no other changes in shares outstanding.

Let $E$ be the year’s basic EPS in dollars without the buyback and $i$ the annual after-tax return the cash would have earned. Assume the only effect on earnings available to common shareholders is the loss of that income. Since the buyback occurs at the start of the year, the weighted average share count is $N-Q$. Basic EPS after the buyback, $E'$, satisfies
$$
\begin{aligned}
E'&=\frac{NE-QPi}{N-Q},\\
E'-E&=\frac{Q(E-Pi)}{N-Q}.
\end{aligned}
$$
For each share it buys back, the company gives up $Pi$ dollars in after-tax income for the year. Basic EPS rises if that amount is less than EPS without the buyback, or equivalently, if $E/P>i$.

Suppose basic EPS would be USD 6 without the buyback and the cash would earn $2\%$ a year after tax. For every share the company buys back at USD 100, it gives up USD 2 in annual income. The USD 2 billion buyback therefore reduces earnings by USD 40 million, from USD 6 billion to USD 5.96 billion. Earnings fall by about $0.67\%$, but the weighted average share count falls by $2\%$, so basic EPS rises from USD 6 to
$$
E'=\frac{5.96}{0.98}\approx 6.08\ \text{USD}.
$$

## Connections

Suppose the software company reports under New Zealand accounting standards. Under paragraph 33 of NZ IAS 32, the company deducts the cost of the shares from equity even if it holds them as treasury shares. A large buyback can drive the book value of common equity close to or below zero. When the denominator of the [[price-book-ratio|price-to-book ratio]] or [[return-on-equity|return on equity]] is near zero or negative, comparisons with other companies become hard to interpret.

Our example assumes the cash was surplus. If the buyback forces the company to pass up a project with a positive net present value or to borrow to repay maturing debt, those costs also matter to the [[capital-allocation|capital allocation]] decision.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=.063cm,y=1.25cm,>=Stealth,every node/.style={font=\small,inner sep=2pt}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \draw[->,black!75] (34,-1.35)--(34,2.52) node[above right] {每股内在价值变动（美元）};
  \draw[->,black!75] (34,0)--(148,0);
  \node[anchor=north east] at (148,-1.17) {回购价（美元）};
  \foreach \x in {40,60,120,140}
    \draw[black!75] (\x,0)--(\x,.075) node[above] {$\x$};
  \foreach \y in {-1,0,1,2}
    \draw[black!75] (34,\y)--(32.7,\y) node[left] {$\y$};
  \draw[densely dashed,sea!75] (34,1.25)--(50,1.25)--(50,0);
  \draw[densely dashed,rust!75] (34,-.40816)--(100,-.40816)--(100,0);
  \draw[sea,line width=1.15pt,domain=40:80,samples=80] plot (\x,{2*(80-\x)/(\x-2)});
  \draw[rust,line width=1.15pt,domain=80:140,samples=80] plot (\x,{2*(80-\x)/(\x-2)});
  \fill[sea] (50,1.25) circle (1.8pt) node[above right] {$(50,\,+1.25)$};
  \fill[black] (80,0) circle (1.8pt) node[above right] {$80$};
  \fill[rust] (100,-.40816) circle (1.8pt) node[below left] {$(100,\,-0.41)$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=.063cm,y=1.25cm,>=Stealth,every node/.style={font=\small,inner sep=2pt}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \draw[->,black!75] (34,-1.35)--(34,2.52) node[above right] {Change in intrinsic value per share (USD)};
  \draw[->,black!75] (34,0)--(148,0);
  \node[anchor=north east] at (148,-1.17) {Price paid (USD)};
  \foreach \x in {40,60,120,140}
    \draw[black!75] (\x,0)--(\x,.075) node[above] {$\x$};
  \foreach \y in {-1,0,1,2}
    \draw[black!75] (34,\y)--(32.7,\y) node[left] {$\y$};
  \draw[densely dashed,sea!75] (34,1.25)--(50,1.25)--(50,0);
  \draw[densely dashed,rust!75] (34,-.40816)--(100,-.40816)--(100,0);
  \draw[sea,line width=1.15pt,domain=40:80,samples=80] plot (\x,{2*(80-\x)/(\x-2)});
  \draw[rust,line width=1.15pt,domain=80:140,samples=80] plot (\x,{2*(80-\x)/(\x-2)});
  \fill[sea] (50,1.25) circle (1.8pt) node[above right] {$(50,\,+1.25)$};
  \fill[black] (80,0) circle (1.8pt) node[above right] {$80$};
  \fill[rust] (100,-.40816) circle (1.8pt) node[below left] {$(100,\,-0.41)$};
\end{tikzpicture}
```

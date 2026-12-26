+++
order = 19
catalog_order = 533
related = ["share-dilution", "capital-allocation", "stock-based-compensation", "total-shareholder-return"]
aliases = ["股票回购", "Buyback", "share buyback"]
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

公司买回自己发行的部分股份，你一股也没卖。如果公司发行在外的股数因此减少，你的持股比例就会提高。手里的每一股也会更值钱吗？

## 定义

**股份回购**指公司买回自己发行的股份。常见的方式有在公开市场买入、向股东发出回购要约，以及加速股份回购（ASR）。

公司可以注销购回的股份，也可以在当地规则允许时把它们作为库存股持有。无论怎样处理，这些股份都不再计入发行在外的股数。日后注销库存股时，发行在外的股数不会再减一次。

## 例子

**发行在外的股数.** 公司在回购股票的同一年也可能发行新股。设期初和期末发行在外的股数分别为 $N_0$ 和 $N_1$。年内公司购回 $Q$ 股，发行新股 $I$ 股，另将 $H$ 股库存股转让出去。若没有拆股等其他变动，则
$$
N_1=N_0-Q+I+H.
$$
公司以股票支付员工报酬时，要看用于[[stock-based-compensation|股份支付]]的股票从哪里来。若公司向员工发行新股，就把这部分股数计入 $I$。若公司把库存股交给员工，就计入 $H$。

要确定实际购回的股数 $Q$，只看回购计划的授权额度还不够。以 Microsoft（`MSFT`）为例，2025 年 4 月启动的新回购计划授权上限为 600 亿美元。到 2025 年 6 月 30 日，这项计划还剩 573 亿美元的额度可用。

这些金额只涉及新计划。要看整个 2025 财年的股数变化，可以查 `MSFT` 年报附注 15 的股份变动表。按表中披露的精度，全年发行和回购各 3,100 万股，财年初和财年末发行在外的股数都是 74.34 亿股。

**回购后股数净增.** 假设一家软件公司年初有 10 亿股发行在外，年内花 20 亿美元按每股 100 美元回购了 2,000 万股，又向员工发行了 2,200 万股新股。以亿股为单位，期末股数为
$$
N_1=10-0.20+0.22=10.02.
$$
发行在外的股数比年初增加了 $0.2\%$。这一年里，既没买卖股票也没领到新股的股东，持股比例反而略有下降。

同样数量的股份，年初买回和年末买回，对期末股数的影响一样。可是算全年基本[[earnings-per-share|每股收益]]时，要按股份实际发行在外的时间加权。这家公司的回购和发股日期还没给出，单看期末的 10.02 亿股，算不出全年加权平均股数。

## 性质

**回购价格与每股价值.** 假设这家软件公司没有给员工发股，只做了前面那笔回购。回购前有 $N$ 股发行在外，每股内在价值为 $V$，其中已按面值计入公司的超额现金。公司从中拿出 $B$ 美元，按每股 $P$ 美元回购。假定经营业务的价值和融资安排不变，忽略税费。

将回购支出平摊到回购前的全部股份，每股分摊的金额为 $b=B/N$。假设 $0<b<P$，这样公司用这笔钱买回的股份就少于原有股数。

回购使股权总价值减少 $B$，发行在外的股数减少 $B/P$。回购后的每股内在价值 $V'$ 及其变动额为
$$
\begin{aligned}
V'&=\frac{NV-B}{N-B/P},\\
V'-V&=\frac{b(V-P)}{P-b}.
\end{aligned}
$$

由于 $P-b>0$，每股内在价值变动的方向取决于 $V-P$ 的正负。公司若以低于内在价值的价格回购，剩下的每股就更值钱。若买贵了，每股价值反而下降。

假设软件公司回购前每股值 80 美元。回购总支出固定为 20 亿美元，平摊到原有的 10 亿股，每股是 2 美元。当回购价偏离 80 美元时，剩下的每股价值会变动多少？

![按每股 50 美元回购，每股内在价值增加 1.25 美元。按 80 美元回购则不变。按 100 美元回购则减少约 0.41 美元。](#fig-1)
*回购价越高，公司能买回的股份越少。曲线与横轴的交点对应回购前每股内在价值。*

按例中的成交价 100 美元回购，公司用 20 亿美元买回 2,000 万股。由于这里假设没有向员工发股，回购后只剩 9.8 亿股。没卖股的股东持股比例提高了，可公司每买回一股就多付了 20 美元，剩下的每股内在价值降至约 79.59 美元。

**每股收益.** 每股内在价值下降了，财报里的每股收益也会跟着降吗？仍假设公司没有给员工发股，按每股 100 美元在年初一次完成回购，全年股数没有其他变动。

若不回购，全年基本每股收益为 $E$，这笔现金原可获得的税后年收益率为 $i$。假设回购对利润的唯一影响是少了这笔现金收益，则回购后的基本每股收益 $E'$ 满足
$$
\begin{aligned}
E'&=\frac{NE-Bi}{N-B/P},\\
E'>E&\iff\frac{E}{P}>i.
\end{aligned}
$$

取 $E=6$ 美元、$i=2\%$。按每股 100 美元回购，$E/P=6\%$，高于这笔现金原能赚到的税后年收益率。全年利润从 60 亿美元减少到 59.6 亿美元，全年加权平均股数从 10 亿股减少到 9.8 亿股。利润降幅小于股数降幅，基本每股收益反倒上升到
$$
E'=\frac{59.6}{9.8}\approx 6.08\ \text{美元}.
$$

## 关联

假设上例中的软件公司按新西兰会计准则编制财报。按 NZ IAS 32 第 33 段，即使公司把买回的股份留作库存股，也要从账面股东权益中扣除回购支出。普通股账面权益接近零或为负时，[[price-book-ratio|市净率]]和[[return-on-equity|净资产收益率]]就很难直接与同行比较。

上例假定公司动用的是超额现金。若回购迫使公司放弃有利可图的项目，或另行借钱偿还到期债务，评价这项[[capital-allocation|资本配置]]决策还得考虑相应的代价。

# share repurchase

Suppose a company buys back some of its shares and you keep all of yours. If the number of shares outstanding falls, you now own a larger fraction of the company. Is each of your shares worth more as well?

## Definition

A **share repurchase**, or **buyback**, is a purchase by a company of its own shares. Common methods include open-market purchases, tender offers and accelerated share repurchases (ASRs).

The company may retire the shares or, where permitted, hold them as treasury shares. Either way, the shares cease to be outstanding. Retiring treasury shares later does not reduce the outstanding count a second time.

## Examples

**Shares outstanding.** A company can issue shares in the same year it buys shares back. Let $N_0$ and $N_1$ be the opening and closing counts. During the year it repurchases $Q$ shares, issues $I$ new shares and reissues $H$ treasury shares. In the absence of splits and other changes,
$$
N_1=N_0-Q+I+H.
$$
For [[stock-based-compensation|stock-based compensation]], the source of the shares matters. If the company issues new shares to employees, count them in $I$. If it transfers treasury shares to employees, count them in $H$.

Consider how to find $Q$ for Microsoft (`MSFT`). Its new repurchase program, launched in April 2025, authorized purchases of up to USD 60 billion. As of June 30, 2025, USD 57.3 billion remained available under that program.

Those figures cover only the new authorization. For the full fiscal year, the shares outstanding table in Note 15 of the `MSFT` annual report shows 31 million shares issued and 31 million repurchased. At the precision reported in that table, 7.434 billion shares were outstanding at both the beginning and the end of fiscal 2025.

**A net increase.** Suppose a software company starts with 1 billion shares outstanding. It spends USD 2 billion repurchasing 20 million shares at USD 100 apiece and issues 22 million new shares to employees. In millions of shares, the closing count is
$$
N_1=1{,}000-20+22=1{,}002.
$$
Shares outstanding rose by $0.2\%$. A shareholder who kept all their shares and acquired no more saw their ownership percentage fall slightly.

A repurchase in January can leave the same year-end share count as one in December. For annual basic [[earnings-per-share|earnings per share]] (EPS), each share is weighted by the time it was outstanding. The year-end count of 1,002 million shares leaves out the dates of the buyback and the employee share issue. We need both dates to calculate the weighted average.

## Properties

**Price and intrinsic value.** Suppose the software company buys back shares as before but issues no shares to employees. Before the transaction, $N$ shares are outstanding, each with an intrinsic value of $V$. That valuation includes surplus cash at face value. The company uses $B$ dollars of that cash to buy back shares at $P$ dollars each. Ignore taxes and transaction costs and assume the value of operations and the financing arrangements stay the same.

Repurchase spending per share outstanding before the buyback is $b=B/N$. Assume $0<b<P$, so some shares remain outstanding after the buyback.

The transaction reduces total equity value by $B$ and shares outstanding by $B/P$. Intrinsic value per remaining share and its change are
$$
\begin{aligned}
V'&=\frac{NV-B}{N-B/P},\\
V'-V&=\frac{b(V-P)}{P-b}.
\end{aligned}
$$

Since $P-b>0$, the sign of $V-P$ determines whether intrinsic value per remaining share rises or falls. Buying below intrinsic value increases it. Paying more than intrinsic value reduces it.

Suppose each share was worth USD 80 before the repurchase. Spending is fixed at USD 2 billion, or USD 2 for each of the original 1 billion shares. How much does the value of each remaining share change as the price paid moves away from USD 80?

![The change in intrinsic value per remaining share is USD 1.25 at a price of USD 50, zero at USD 80 and about minus USD 0.41 at USD 100.](#fig-1)
*The company buys back fewer shares as the price rises. The curve crosses zero where the price paid equals intrinsic value before the buyback.*

At USD 100 per share, the company buys back 20 million shares. With no new shares issued to employees, 980 million remain outstanding. A shareholder who sells nothing owns a larger stake. But the company has paid USD 20 more than intrinsic value for each share it bought back, reducing the intrinsic value of each remaining share to about USD 79.59.

**Earnings per share.** Does the drop in intrinsic value imply a drop in EPS? Again assume the company issues no shares to employees. It completes the entire buyback at USD 100 per share at the start of the year, with no other changes in the share count.

Let $E$ be the year's basic EPS without the buyback and $i$ the annual after-tax return the cash would have earned. Suppose the loss of that income is the only effect on earnings. Basic EPS after the buyback, $E'$, then satisfies
$$
\begin{aligned}
E'&=\frac{NE-Bi}{N-B/P},\\
E'>E&\iff\frac{E}{P}>i.
\end{aligned}
$$

Suppose $E=6$ dollars and $i=2\%$. At a price of USD 100, $E/P=6\%$, above the after-tax return on cash. The buyback reduces annual earnings from USD 6 billion to USD 5.96 billion. The weighted average number of shares falls from 1 billion to 980 million. Earnings fall proportionally less than the share count, so basic EPS rises to
$$
E'=\frac{5.96}{0.98}\approx 6.08\ \text{USD}.
$$

## Connections

Suppose the hypothetical software company reports under New Zealand accounting standards. Under paragraph 33 of NZ IAS 32, it deducts the cost of repurchased shares from equity even if it holds them as treasury shares. When the book value of common equity is close to zero or negative, [[price-book-ratio|P/B]] and [[return-on-equity|ROE]] become hard to compare across firms.

The calculation treats the cash as surplus. If using it for a buyback forces the firm to forgo a profitable project or borrow to repay maturing debt, those costs also matter to the [[capital-allocation|capital allocation]] decision.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=.063cm,y=1.25cm,>=Stealth,every node/.style={font=\small,inner sep=2pt}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \draw[->,black!75] (40,-1.35)--(40,2.52) node[above right] {每股内在价值变动（美元）};
  \draw[->,black!75] (40,0)--(148,0);
  \node[anchor=north east] at (148,-1.17) {回购价（美元）};
  \foreach \x in {60,120,140}
    \draw[black!75] (\x,0)--(\x,.075) node[above] {$\x$};
  \foreach \y in {-1,0,1,2}
    \draw[black!75] (40,\y)--(38.7,\y) node[left] {$\y$};
  \draw[densely dashed,sea!75] (40,1.25)--(50,1.25)--(50,0);
  \draw[densely dashed,rust!75] (40,-.40816)--(100,-.40816)--(100,0);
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
  \draw[->,black!75] (40,-1.35)--(40,2.52) node[above right] {Change in intrinsic value per share (USD)};
  \draw[->,black!75] (40,0)--(148,0);
  \node[anchor=north east] at (148,-1.17) {Price paid (USD)};
  \foreach \x in {60,120,140}
    \draw[black!75] (\x,0)--(\x,.075) node[above] {$\x$};
  \foreach \y in {-1,0,1,2}
    \draw[black!75] (40,\y)--(38.7,\y) node[left] {$\y$};
  \draw[densely dashed,sea!75] (40,1.25)--(50,1.25)--(50,0);
  \draw[densely dashed,rust!75] (40,-.40816)--(100,-.40816)--(100,0);
  \draw[sea,line width=1.15pt,domain=40:80,samples=80] plot (\x,{2*(80-\x)/(\x-2)});
  \draw[rust,line width=1.15pt,domain=80:140,samples=80] plot (\x,{2*(80-\x)/(\x-2)});
  \fill[sea] (50,1.25) circle (1.8pt) node[above right] {$(50,\,+1.25)$};
  \fill[black] (80,0) circle (1.8pt) node[above right] {$80$};
  \fill[rust] (100,-.40816) circle (1.8pt) node[below left] {$(100,\,-0.41)$};
\end{tikzpicture}
```

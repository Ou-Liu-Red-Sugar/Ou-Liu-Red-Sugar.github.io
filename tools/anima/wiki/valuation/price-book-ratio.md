+++
order = 28
catalog_order = 542
related = ["price-earnings-ratio", "return-on-equity", "goodwill-and-impairment", "market-capitalization"]
aliases = ["P/B", "PB", "市账率"]
keywords = ["有形市净率", "P/TBV", "price to tangible book value", "剩余收益", "residual income"]
passages = [
  { url = "/zh/notebook/industry-insurance-float/#nb-n08-valuation", order = 224 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/industry-insurance-float/"
zh = "NB-N08 · 保险业：浮存金、综合成本率与准备金"
en = "NB-N08 · Insurance Float, Combined Ratio and Reserves"

[[references]]
author = "Aswath Damodaran"
title = "Price Book Value Ratios"
url = "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/pbv.html"
lang = "en"
locators = [
  { locator = "Estimating price-book value ratios from fundamentals" },
]

[[references]]
author = "CFA Institute"
title = "Residual Income Valuation"
url = "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/residual-income-valuation"
lang = "en"
locators = [
  { locator = "Summary · Residual income per share and the value of a common share" },
]

[[references]]
author = "JPMorgan Chase & Co."
title = "2026 Proxy Statement"
url = "https://www.sec.gov/Archives/edgar/data/19617/000001961726000096/jpm-20260402.htm"
lang = "en"
locators = [
  { locator = "Notes on non-GAAP financial measures · BVPS and TBVPS at December 31, 2025" },
]

[[references]]
author = "IFRS Foundation"
title = "IFRS 9 Financial Instruments"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-9-financial-instruments/"
lang = "en"
locators = [
  { locator = "About · Classification of financial assets, paragraphs 4.1.1–4.1.5" },
]
+++

# 市净率

甲、乙两家银行的每股账面净资产都是 10 元，股价同为 8 元。股价相当于每股账面净资产的 0.8 倍，这个倍数就是**市净率**（P/B）。同样比账面价值低两成，买哪只股票更划算？

## 定义

记普通股股价为 $P_0$，同一时点的每股账面净资产为 $B_0$。当 $B_0>0$ 时，市净率为
$$
\mathrm{P/B}=\frac{P_0}{B_0}.
$$
这里的账面净资产取自合并[[balance-sheet|资产负债表]]，只包括归属于母公司普通股股东的权益，不含[[preferred-stock|优先股]]权益和[[noncontrolling-interest|非控股权益]]。

若公司只有一类普通股，也可以用普通股[[market-capitalization|总市值]] $M$ 与普通股账面权益总额 $B$ 相比。只要计算 $M$ 和 $B_0$ 时采用同一时点发行在外的普通股股数 $N$，就有
$$
\frac{M}{B}=\frac{P_0N}{B}=\frac{P_0}{B/N}=\frac{P_0}{B_0}.
$$

## 例子

年初每股账面净资产同为 10 元，两家银行一年下来每股各能赚多少？假设按年初普通股权益计算，甲行每年的[[return-on-equity|净资产收益率]]为 $15\%$，乙行为 $6\%$。第一年甲行每股赚 1.50 元，乙行每股赚 0.60 元。

其中有多少可以分给股东？假设两家银行的普通股股数不变，账面权益只因盈利而增加，因分红而减少。要让每股账面净资产每年增长 $3\%$，第一年末就要从 10 元增至 10.30 元。为此，甲、乙两行第一年都要从每股盈利中留存 0.30 元。假设两家银行每年都把剩下的利润分给股东，分红后仍满足监管资本要求。

![第一年甲行每股盈利 1.50 元，乙行 0.60 元。两家银行各留存 0.30 元后，甲行每股分红 1.20 元，乙行 0.30 元。](#fig-1)
*第一年，甲行的每股收益是乙行的 2.5 倍，每股股利却是乙行的 4 倍。*

两家银行各自的净资产收益率保持不变，每股收益就会随年初每股账面净资产一起增长。每股需留存的金额也按相同比例增加，余下的每股股利就跟着每年增长 $3\%$。

假设两家银行都在一年后支付第一笔股利，此后每股股利一直按这个速度增长。记第一年每股股利为 $D_1$，股利年增长率为 $g$，股权资本成本为 $r_e$。当 $r_e>g$ 时，将未来各年股利折现到今天，得到每股价值
$$
V_0=\frac{D_1}{r_e-g}.
$$
若两家银行的股权资本成本都是 $10\%$，则每股估值（元）分别为
$$
\begin{aligned}
V_{0,\text{甲}}&=\frac{1.20}{0.10-0.03}\approx17.14,\\
V_{0,\text{乙}}&=\frac{0.30}{0.10-0.03}\approx4.29.
\end{aligned}
$$
同样报 8 元，甲行的股价低于模型估值，乙行的股价却高于模型估值。按这组假设，买甲行的股票更划算。以年初每股账面净资产 10 元为基准，甲、乙两行的合理市净率分别约为 1.71 倍和 0.43 倍。

## 性质

**折价与溢价.** 乙行年年都有盈利，为什么每股估值还不到每股账面净资产的一半？股东要求的年回报率是 $10\%$，乙行的净资产收益率却只有 $6\%$。要看这个差额怎样影响估值，可以从每股股利算起。

沿用例中的假设，记按年初普通股权益计算的净资产收益率为 $R$。由于每股账面净资产和每股股利同速增长，两者的年增长率都记为 $g$。股权资本成本仍为 $r_e$。设 $0\le g<\min(R,r_e)$，这样银行每年都有利润可分，未来股利的现值之和也有限。

第一年银行每股赚 $RB_0$，为维持增长需留存 $gB_0$。年末每股股利为
$$
D_1=RB_0-gB_0=(R-g)B_0.
$$
将股利折现得到的每股价值表示为年初每股账面净资产的倍数，就得到合理市净率
$$
\begin{aligned}
\frac{V_0}{B_0}&=\frac{D_1}{(r_e-g)B_0}\\
&=\frac{R-g}{r_e-g}\\
&=1+\frac{R-r_e}{r_e-g}.
\end{aligned}
$$
在这个模型中，如果净资产收益率恰好等于股权资本成本，合理市净率就是 1 倍。净资产收益率高于股权资本成本，估值就高于账面净资产，反之则低于账面净资产。

**有形市净率.** 比较银行股时，还要看账面净资产里包括哪些项目。JPMorgan Chase（`JPM`）披露的 2025 年末每股账面净资产为 126.99 美元。`JPM` 还披露了有形普通股权益这项非 GAAP 指标。计算时，`JPM` 从普通股权益中扣除[[goodwill-and-impairment|商誉]]和其他可辨认无形资产，但保留抵押贷款服务权，再加回与扣除项目有关的部分递延所得税负债。按这一口径，每股有形净资产为 107.56 美元。

用每股有形净资产作分母，得到有形市净率（P/TBV）。按同一股价计算，`JPM` 的有形市净率与市净率之比为
$$
\frac{\mathrm{P/TBV}}{\mathrm{P/B}}
=\frac{126.99}{107.56}\approx1.18.
$$
也就是说，换用有形净资产后，倍数提高了约 $18\%$。

**债券的账面金额.** 除了看银行把哪些项目计入净资产，还要看资产按什么金额入账。例如，某银行适用 `IFRS 9`，管理一组债券的目的是收取合同现金流。假设合同约定的付款仅包括本金和按未偿本金计算的利息。除非银行已将这些债券指定为以公允价值计量且其变动计入当期损益的金融资产，否则就按摊余成本计量。市场利率上升时，固定利率债券的市价可能低于账面金额。这时若按市价卖出，银行收到的款项就会少于账上列示的金额。

## 关联

如果预计甲、乙两行的净资产收益率会逐年变化，可以逐年估算**剩余收益**。记第 $t$ 年的预期每股收益为 $E_t$，年初每股账面净资产为 $B_{t-1}$。从每股收益中扣除股东对年初这笔权益要求的回报，就得到当年的每股剩余收益
$$
\mathrm{RI}_t=E_t-r_e B_{t-1}.
$$
在前面的例子里，两家银行第一年每股都要赚 1 元，才能达到股东要求的回报率。甲行多赚了 0.50 元，乙行还差 0.40 元。

假设股数不变，账面权益仍只随盈利和分红变动。记第 $t$ 年末的每股账面净资产为 $B_t$。若其现值 $B_t/(1+r_e)^t$ 随 $t$ 增大而趋于零，就可以把股利折现得到的每股价值写成
$$
V_0=B_0+\sum_{t=1}^{\infty}
\frac{\mathrm{RI}_t}{(1+r_e)^t}.
$$
可见，估值高于还是低于账面净资产，取决于未来各年剩余收益的现值之和。

银行亏损时，[[price-earnings-ratio|市盈率]]很难用来比较股价高低。改用市净率时，既要查明账面净资产是否已充分反映贷款损失，也要看银行在支付存款利息、扣除信用损失后，预期净资产收益率能否超过股权资本成本。

# price-to-book ratio

Banks A and B each have a book value of 10 yuan per share. At 8 yuan a share, both stocks trade at 0.8 times book value. This multiple is the **price-to-book ratio** (P/B). With both stocks trading at a $20\%$ discount to book, which is the better buy?

## Definition

Let $P_0$ be the market price of a common share and $B_0$ its book value on the same date. For $B_0>0$, the price-to-book ratio is
$$
\mathrm{P/B}=\frac{P_0}{B_0}.
$$
On a consolidated [[balance-sheet|balance sheet]], use only the equity attributable to the parent's common shareholders. Exclude [[preferred-stock|preferred equity]] and [[noncontrolling-interest|noncontrolling interests]].

If the company has a single class of common stock, we can also divide [[market-capitalization|market capitalization]] $M$ by the book value of common equity $B$. Using the same number of shares outstanding $N$ to calculate both $M$ and $B_0$ gives
$$
\frac{M}{B}=\frac{P_0N}{B}=\frac{P_0}{B/N}=\frac{P_0}{B_0}.
$$

## Examples

Each bank starts the year with 10 yuan of book equity per share. How much can it earn on that equity? Suppose A earns an annual [[return-on-equity|return on equity]] of $15\%$ and B earns $6\%$, both measured against common equity at the start of each year. Earnings per share in year 1 are 1.50 yuan at A and 0.60 yuan at B.

How much of those earnings can each bank pay out? Assume the share count stays fixed and only earnings and dividends change book equity. To grow book value per share by $3\%$ a year, each bank needs to end year 1 with 10.30 yuan per share. That requires each to retain 0.30 yuan per share in the first year. Assume both banks distribute all remaining earnings each year and still meet their regulatory capital requirements after paying dividends.

![Year 1 earnings per share are CNY 1.50 for A and CNY 0.60 for B. Each retains CNY 0.30 per share, leaving dividends of CNY 1.20 for A and CNY 0.30 for B.](#fig-1)
*In year 1, A earns 2.5 times as much per share as B but pays four times as much in dividends per share.*

Since each bank earns a constant return on equity, earnings per share grow in line with book value per share at the start of each year. The amount each must retain per share grows at the same rate, so dividends per share also grow by $3\%$ a year.

Suppose each bank pays its first dividend one year from now and dividends grow at a constant annual rate $g$ in perpetuity. Let $D_1$ be the first dividend per share and $r_e$ the cost of equity. For $r_e>g$, discounting the dividends gives a present value per share of
$$
V_0=\frac{D_1}{r_e-g}.
$$
At a cost of equity of $10\%$ for both banks, the estimated values per share in yuan are
$$
\begin{aligned}
V_{0,A}&=\frac{1.20}{0.10-0.03}\approx17.14,\\
V_{0,B}&=\frac{0.30}{0.10-0.03}\approx4.29.
\end{aligned}
$$
The 8 yuan share price is below the estimate for A and above the estimate for B. Under these assumptions, A is the better buy. Relative to the initial book value of 10 yuan per share, the estimates imply a justified P/B of about 1.71 for A and 0.43 for B.

## Properties

**Discounts and premiums.** B earns a profit every year. Why does the model value it at less than half of book? Shareholders require a $10\%$ return, but B earns just $6\%$ on their equity. To see how this gap affects value, consider the dividend per share.

Under the assumptions in the example, let $R$ denote the annual return on beginning common equity. Book value per share and dividends per share grow at the same rate $g$. Let $r_e$ be the cost of equity. Assume $0\le g<\min(R,r_e)$ so that the bank has earnings left to distribute each year and the present value of the dividend stream is finite.

In year 1 the bank earns $RB_0$ per share and retains $gB_0$ to fund growth. That leaves a dividend per share of
$$
D_1=RB_0-gB_0=(R-g)B_0.
$$
Expressing the present value of dividends as a multiple of initial book value gives the justified P/B ratio
$$
\begin{aligned}
\frac{V_0}{B_0}&=\frac{D_1}{(r_e-g)B_0}\\
&=\frac{R-g}{r_e-g}\\
&=1+\frac{R-r_e}{r_e-g}.
\end{aligned}
$$
A bank that consistently earns its cost of equity is worth book value in this model. A higher return justifies a premium and a lower return a discount.

**Price to tangible book value.** When comparing banks, it also matters what book value includes. JPMorgan Chase (`JPM`) reported a book value of USD 126.99 per share at year-end 2025. It also reported tangible common equity, a non-GAAP measure. Starting with common equity, `JPM` deducts [[goodwill-and-impairment|goodwill]] and other identifiable intangible assets except mortgage servicing rights, then adds back certain related deferred tax liabilities. On this basis, tangible book value was USD 107.56 per share.

Using tangible book value per share as the denominator gives the price-to-tangible-book ratio (P/TBV). At the same share price, the ratio of `JPM`'s two multiples was
$$
\frac{\mathrm{P/TBV}}{\mathrm{P/B}}
=\frac{126.99}{107.56}\approx1.18.
$$
Using tangible book value raised the multiple by about $18\%$.

**Carrying amounts of bonds.** How a bank measures its assets also affects book value. Consider a bank that applies `IFRS 9` and manages a portfolio of bonds to collect contractual cash flows. If those cash flows consist solely of principal and interest on the principal outstanding, the bank measures the bonds at amortized cost unless it has designated them at fair value through profit or loss. If market rates rise, the bank may have to accept less than the carrying amount to sell a fixed-rate bond.

## Connections

If we expect the two banks' returns on equity to vary over time, we can estimate **residual income** year by year. Let $E_t$ denote expected earnings per share in year $t$ and $B_{t-1}$ book value per share at the start of that year. Subtracting the required return on beginning equity from earnings gives residual income per share
$$
\mathrm{RI}_t=E_t-r_e B_{t-1}.
$$
In year 1 both banks need to earn 1 yuan per share to cover their cost of equity. A exceeds that amount by 0.50 yuan and B falls short by 0.40 yuan.

Assume the share count remains fixed and only earnings and dividends change book equity. Let $B_t$ be book value per share at the end of year $t$. If $B_t/(1+r_e)^t$ tends to zero as $t$ increases, the dividend discount model gives
$$
V_0=B_0+\sum_{t=1}^{\infty}
\frac{\mathrm{RI}_t}{(1+r_e)^t}.
$$
The present value of future residual income thus determines whether the stock is worth more or less than book value.

When a bank reports a loss, [[price-earnings-ratio|P/E]] is hard to interpret. To assess its P/B, check whether book value adequately reflects loan losses and whether the bank can earn more than its cost of equity after deposit interest and credit losses.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=.61cm,y=1cm,every node/.style={font=\large,inner sep=1.5pt}]
  \definecolor{sea}{HTML}{126453}
  \definecolor{ink}{HTML}{385169}
  \node at (7.5,4.75) {第一年每股收益的分配（元）};
  \node[anchor=east] at (-.18,3.15) {甲};
  \node[anchor=east] at (-.18,1.25) {乙};
  \filldraw[sea,fill=sea!10] (0,2.60) rectangle (3,3.70);
  \filldraw[ink,fill=ink!8] (3,2.60) rectangle (15,3.70);
  \filldraw[sea,fill=sea!10] (0,.70) rectangle (3,1.8);
  \filldraw[ink,fill=ink!8] (3,.70) rectangle (6,1.8);
  \node[text=sea,align=center] at (1.5,3.15) {留存\\$0.30$};
  \node[text=ink,align=center] at (9,3.15) {股利\\$1.20$};
  \node[text=sea,align=center] at (1.5,1.25) {留存\\$0.30$};
  \node[text=ink,align=center] at (4.5,1.25) {股利\\$0.30$};
  \node[anchor=south east] at (15,3.85) {每股收益 $1.50$};
  \node[anchor=south east] at (6,1.9) {每股收益 $0.60$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=.68cm,y=1cm,every node/.style={font=\large,inner sep=1.5pt}]
  \definecolor{sea}{HTML}{126453}
  \definecolor{ink}{HTML}{385169}
  \node at (7.5,4.75) {Year 1 earnings per share (CNY)};
  \node[anchor=east] at (-.18,3.15) {A};
  \node[anchor=east] at (-.18,1.25) {B};
  \filldraw[sea,fill=sea!10] (0,2.60) rectangle (3,3.70);
  \filldraw[ink,fill=ink!8] (3,2.60) rectangle (15,3.70);
  \filldraw[sea,fill=sea!10] (0,.70) rectangle (3,1.8);
  \filldraw[ink,fill=ink!8] (3,.70) rectangle (6,1.8);
  \node[text=sea,align=center] at (1.5,3.15) {Retained\\$0.30$};
  \node[text=ink,align=center] at (9,3.15) {Dividend\\$1.20$};
  \node[text=sea,align=center] at (1.5,1.25) {Retained\\$0.30$};
  \node[text=ink,align=center] at (4.5,1.25) {Dividend\\$0.30$};
  \node[anchor=south east] at (15,3.85) {EPS $1.50$};
  \node[anchor=south east] at (6,1.9) {EPS $0.60$};
\end{tikzpicture}
```

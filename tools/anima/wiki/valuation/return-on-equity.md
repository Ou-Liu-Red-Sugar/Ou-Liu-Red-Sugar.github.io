+++
order = 24
catalog_order = 538
related = ["dupont-analysis", "roic", "price-book-ratio", "share-repurchase"]
aliases = ["ROE", "股东权益回报率", "普通股权益回报率", "return on common equity"]
keywords = ["加权平均净资产收益率", "利润留存率", "retention ratio", "average common equity"]
passages = [
  { url = "/zh/notebook/capital-allocation-incentives-per-share/#nb-e07-roe-dupont", order = 156 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/capital-allocation-incentives-per-share/"
zh = "NB-E07 · 资本配置、激励与每股结果"
en = "NB-E07 · Capital Allocation and Per-Share Outcomes"

[[references]]
author = "CFA Institute"
title = "Financial Ratio List"
url = "https://www.cfainstitute.org/sites/default/files/-/media/documents/support/programs/cfa/cfa_program_level_ii_financial_ratio_list.pdf"
lang = "en"
locators = [
  { page = 1, locator = "Nos. 21 and 24, return on equity and return on common equity" },
  { page = 2, locator = "Nos. 35 and 36, dividend payout and retention" },
]

[[references]]
author = "中国证券监督管理委员会"
title = "公开发行证券的公司信息披露编报规则第 9 号——净资产收益率和每股收益的计算及披露（2010 年修订）"
url = "https://www.csrc.gov.cn/csrc/c101864/c1024649/content.shtml"
lang = "zh"
locators = [
  { locator = "公告〔2010〕2 号，附件第四条" },
]

[[references]]
author = "上海雅创电子集团股份有限公司"
title = "向不特定对象发行可转换公司债券上市公告书"
url = "https://disc.static.szse.cn/disc/disk03/finalpage/2023-11-08/77a5906d-2e2d-4631-9faa-007f08485a97.PDF"
lang = "zh"
locators = [
  { page = 31, locator = "（五）净资产收益率和每股收益，第 1 项" },
]

[[references]]
author = "Aswath Damodaran"
title = "The Fundamental Determinants of Growth"
url = "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/valquestions/growth.htm"
lang = "en"
locators = [
  { locator = "Growth in earnings and return on beginning equity" },
]
+++

# 净资产收益率

一家制造企业今年为普通股股东赚了 200 M 美元，拿出其中的 40 M 美元分红。算**净资产收益率**（ROE）时，留在公司的利润也算吗？

也算。公司留下的 160 M 美元仍归普通股股东。计算 ROE 时，要把全年赚得的 200 M 美元与普通股股东这一年的平均账面权益相比。分红会减少账面权益，所以算平均权益时，还要看这笔股利何时从权益中扣除。

## 定义

记当期归属于[[common-stock|普通股]]股东的[[net-income|净利润]]为 $\mathrm{NI}$，同期普通股股东的平均账面权益为 $\bar E$。当 $\bar E\ne 0$ 时，按普通股口径计算的**净资产收益率**为
$$
\mathrm{ROE}=\frac{\mathrm{NI}}{\bar E}.
$$
用合并报表计算时，分子和分母都不包括少数股东的份额。若母公司还发行了列作权益的优先股，计算平均权益时要剔除优先股权益。归母净利润中若尚未扣除当期优先股股息，计算分子时就要扣除这笔股息。普通股股利是对普通股股东所获利润的分配，不从分子中扣除。

## 例子

**平均权益.** 这家制造企业年初的普通股权益为 800 M 美元。假设各月等长，全年均匀盈利，除了盈利和分红，普通股权益没有其他变动。到 6 月底，公司已赚得 100 M 美元，普通股权益增至 900 M 美元。此时公司从权益中扣除 40 M 美元的现金股利。下半年，普通股权益从 860 M 美元增至年末的 960 M 美元，记年末余额为 $E_1$。

年中的分红把全年分成了两段。每段内权益都均匀增加，取这一段期初和期末余额的平均数，就能算出这半年的平均权益。上、下半年等长，计算全年平均权益时各占一半权重。以下金额以 M 美元计。
$$
\begin{aligned}
(800+900)/2&=850,\\
(860+960)/2&=910,\\
\bar E=(850+910)/2&=880.
\end{aligned}
$$
全年 ROE 为 $200/880\approx22.73\%$。这笔股利恰好在年中扣除，对全年平均权益的影响只有股利金额的一半。因此，直接取年初和年末余额的平均数也能得到 $(800+960)/2=880$。

**年末增发.** 现在只加一笔交易。公司增发普通股，在 12 月 31 日营业结束时收到净款 400 M 美元。普通股权益随即增至 1,360 M 美元，全年净利润不变。如果仍取年初和年末余额的平均数，就相当于把这笔刚到账的股款也算了半年。

![普通股权益从 800 增到 900，6 月末分红后降至 860，年底增至 960。年末增发后才达到 1,360。年初与年末余额的平均数为 1,080，按时间加权的全年平均权益为 880。单位为 M 美元。](#fig-1)
*直到年末股款到账，普通股权益才超过虚线标出的 1,080 M 美元。按时间加权，全年平均权益仍为点线标出的 880 M 美元。*

两条线相差 200 M 美元，刚好是增发净款的一半。用 1,080 M 美元作分母，算出的 ROE 只有 $200/1{,}080\approx18.52\%$，低于按时间加权算出的 $22.73\%$。

**按月加权.** 财报里披露的加权平均净资产收益率怎样反映这两笔交易的时间差？以中国证监会《公开发行证券的公司信息披露编报规则第 9 号》（2010 年修订）第四条为例，分红和增发引起的权益变动从次月起按月计权。在上例中，6 月末的分红从 7 月起计 6 个月，12 月末的增发在当年的权重为零。

按这项规则，计算扣除非经常性损益前后的两项 ROE 时，只有分子随之调整。两项 ROE 的分母都要计入全年归属于普通股股东的净利润的一半，净利润均取扣除前的数额。本例的加权平均净资产为
$$
\begin{aligned}
\bar E&=800+\frac{200}{2}-40\times\frac{6}{12}\\
&\quad+400\times\frac{0}{12}=880.
\end{aligned}
$$
按扣除前的净利润计算，ROE 仍为 $22.73\%$。

## 性质

**利润留存与权益增长.** 回到没有增发的情形。普通股权益只随盈利和分红变动，年内增加的 160 M 美元正好是公司留下的那部分利润。它占当年净利润的比例就是利润留存率
$$
b=\frac{200-40}{200}=80\%.
$$
算 ROE 时，我们用的是全年平均权益。要看权益比年初增长了多少，就得把留存利润与年初权益 $E_0$ 相比。由此得到权益增长率
$$
\begin{aligned}
g_E&=\frac{E_1-E_0}{E_0}=b\,\frac{\mathrm{NI}}{E_0}\\
&=80\%\times\frac{200}{800}=20\%.
\end{aligned}
$$
公司明年年初的普通股权益因此比今年年初多了 $20\%$，达到 960 M 美元。明年的净利润也会增长 $20\%$ 吗？这要看公司能否维持按年初权益计算的回报率。今年这项回报率是 $200/800=25\%$，高于按平均权益计算的 $22.73\%$。如果明年仍能赚到年初权益的 $25\%$，净利润就会达到 $960\times25\%=240$ M 美元，也增长 $20\%$。

有些权益变动来自其他综合收益，例如境外子公司的外币报表折算差额。遇到这种情况，单凭留存利润就算不出权益增长率了。

**回购与杠杆.** 假设一家盈利的公司[[share-repurchase|回购]]股票，净利润保持不变。若回购使平均普通股权益减少，且平均权益仍为正，ROE 就会上升。当平均权益接近零时，分母的微小变化也可能大幅改变结果。若平均权益为负，亏损反倒能算出正的 ROE。

要判断 ROE 上升有多少来自杠杆的变化，可以用 [[dupont-analysis|DuPont 分析]]把权益乘数与净利率、资产周转率分开考察，再对照[[roic|投入资本回报率]]看经营表现。

## 关联

前面按年初权益计算的回报率也用在稳态[[price-book-ratio|市净率]]模型中。估计明年的回报率时，今年年末的账面权益就是明年的年初权益。沿用未增发时的盈利预测，预期回报率为 $240/960=25\%$。

两家公司的预期 ROE 相同，股东承担的风险也可能不同。比较银行时，要看计提贷款损失准备对当期利润的影响，也要看银行的资本是否充足。比较保险公司时，要看各家公司怎样计量保险准备金，以及偿付能力是否充足。

# return on equity

A manufacturer earns USD 200 million for its common shareholders and pays them USD 40 million in dividends. Does the profit it keeps count toward **return on equity** (ROE)?

Yes. The remaining USD 160 million also belongs to common shareholders. ROE compares the full USD 200 million with the average book value of their equity over the year. The dividend reduces that book value, so the average depends on when the company records the reduction.

## Definition

Let $\mathrm{NI}$ denote [[net-income|net income]] available to holders of [[common-stock|common stock]] for the period and $\bar E$ the average book value of their equity over that period. For $\bar E\ne 0$, **return on common equity**, called ROE here, is
$$
\mathrm{ROE}=\frac{\mathrm{NI}}{\bar E}.
$$
On consolidated statements, exclude noncontrolling interests and their share of earnings. If the parent has preferred stock classified as equity, exclude its book value from average equity. Deduct the period's preferred dividends from net income attributable to the parent unless they have already been deducted. Common dividends distribute earnings available to common shareholders and do not reduce the numerator.

## Examples

**Average equity.** The manufacturer starts the year with USD 800 million in common equity. Assume that all months are of equal length, earnings accrue evenly and only earnings and dividends affect equity. By June 30 the company has earned USD 100 million, bringing common equity to USD 900 million. It then deducts the USD 40 million cash dividend from equity. Common equity starts the second half at USD 860 million and reaches USD 960 million at year-end. Denote this closing balance by $E_1$.

The dividend splits the year into two equal periods. Equity rises evenly within each period, so we can use its opening and closing balances to find the average for that half of the year. The two averages carry equal weight in the full-year figure. All amounts are in millions of US dollars.
$$
\begin{aligned}
(800+900)/2&=850,\\
(860+960)/2&=910,\\
\bar E=(850+910)/2&=880.
\end{aligned}
$$
ROE for the year is $200/880\approx22.73\%$. The dividend reduces equity for exactly half the year. That is why averaging just the opening and closing balances for the year gives the same figure for average equity, $(800+960)/2=880$.

**A year-end share issue.** Now suppose the manufacturer also issues common shares and receives net proceeds of USD 400 million at the close of business on December 31. Common equity immediately rises to USD 1,360 million, with no change in annual earnings. Averaging the opening and closing balances would give the proceeds as much weight as if the company had held them for six months.

![Common equity rises from 800 to 900, falls to 860 at the end of June and reaches 960 before a year-end share issue brings it to 1,360. The opening and closing balances average 1,080. The time-weighted average is 880. All amounts are in millions of US dollars.](#fig-1)
*Common equity crosses the dashed line at USD 1,080 million only when the proceeds arrive at year-end. The dotted line shows that the time-weighted average remains USD 880 million.*

The gap between the lines is USD 200 million, exactly half the net proceeds. Using USD 1,080 million as the denominator gives an ROE of just $200/1{,}080\approx18.52\%$, compared with $22.73\%$ using time-weighted average equity.

**Weighting by month.** How does reported ROE reflect the timing of the dividend and the share issue? Under Article 4 of the China Securities Regulatory Commission’s Disclosure Rule No. 9, revised in 2010, changes in equity from dividends and share issues count from the month after they take effect. In this example, the June dividend reduces equity for six months, from July through December. The December share issue carries no weight this year.

The rule calls for two measures of ROE. The numerator is net income in one case and net income excluding nonrecurring gains and losses in the other. Both use the same denominator, which includes half the unadjusted net income attributable to common shareholders. For the manufacturer, weighted average equity is
$$
\begin{aligned}
\bar E&=800+\frac{200}{2}-40\times\frac{6}{12}\\
&\quad+400\times\frac{0}{12}=880.
\end{aligned}
$$
ROE before the adjustment remains $22.73\%$.

## Properties

**Retention and growth.** Return to the case without the share issue. With earnings and dividends as the only changes, the USD 160 million increase in common equity equals the profit the company retained. The fraction of net income it retained is the retention ratio
$$
b=\frac{200-40}{200}=80\%.
$$
We used average equity to calculate ROE. To measure growth in equity, we compare the profit retained during the year with opening equity $E_0$. The growth rate is
$$
\begin{aligned}
g_E&=\frac{E_1-E_0}{E_0}=b\,\frac{\mathrm{NI}}{E_0}\\
&=80\%\times\frac{200}{800}=20\%.
\end{aligned}
$$
The company will start next year with USD 960 million in common equity, up $20\%$ from the start of this year. Will earnings grow by $20\%$ as well? That depends on the return the company earns on opening equity. This year it earned $200/800=25\%$ on opening equity, compared with $22.73\%$ on average equity. If the return on opening equity holds at $25\%$, next year's earnings will be $960\times25\%=240$ million dollars, up $20\%$.

Equity can also change through other comprehensive income, for instance when translating a foreign subsidiary's accounts. In that case, the portion of profit retained during the year no longer explains all the growth in equity.

**Repurchases and leverage.** Suppose a profitable company [[share-repurchase|repurchases shares]] without changing its net income. If the repurchase reduces average common equity but leaves it positive, ROE rises. As average equity approaches zero, even a small change in the denominator can have a large effect. If average equity is negative, a loss can produce a positive ROE.

To see how much of a rise in ROE comes from leverage, use [[dupont-analysis|DuPont analysis]] to separate the equity multiplier from net profit margin and asset turnover. Compare ROE with [[roic|return on invested capital]] to assess operating performance.

## Connections

The return on opening equity also enters the steady-state [[price-book-ratio|price-to-book]] model. This year's closing book equity is next year's opening balance. In the case without the share issue, the earnings forecast therefore implies an expected return on equity of $240/960=25\%$.

Two companies can have the same expected ROE and still expose shareholders to different risks. When comparing banks, consider how provisions for loan losses affect earnings and whether each bank holds enough capital. For insurers, examine how each company measures its reserves and whether it meets its solvency requirements.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=.62cm,y=.0113cm,every node/.style={font=\large,inner sep=1pt}]
  \definecolor{sea}{HTML}{126453}
  \definecolor{rust}{HTML}{943B27}
  \definecolor{ink}{HTML}{385169}
  \node[anchor=west] at (0,1360) {普通股账面权益};
  \node[anchor=west,font=\normalsize,text=black!75] at (0,1300) {M 美元};
  \draw[ink,dashed,line width=.7pt] (0,1080)--(12,1080);
  \node[anchor=south west,text=ink] at (0,1090) {$(800+1{,}360)/2$};
  \node[anchor=west,text=ink] at (12.1,1080) {$1{,}080$};
  \draw[sea,dotted,line width=.9pt] (0,880)--(12,880);
  \node[anchor=west,text=sea] at (12.1,880) {$880$};
  \draw[sea,line width=1.15pt] (0,800)--(6,900)--(6,860)--(12,960);
  \draw[rust,line width=1.5pt] (12,960)--(12,1360);
  \foreach \xx/\yy in {0/800,6/900,6/860,12/960}{\fill[sea] (\xx,\yy) circle(1.6pt);}
  \fill[rust] (12,1360) circle(1.7pt);
  \node[anchor=south west,text=sea] at (0,830) {$800$};
  \node[anchor=west,text=sea] at (12.1,960) {$960$};
  \node[anchor=west,text=rust] at (12.1,1360) {$1{,}360$};
  \node[text=rust,anchor=east] at (11.8,1212) {增发 $+400$};
  \node[text=sea] at (5.7,977) {分红 $-40$};
  \draw[sea,thin] (6,948)--(6,913);
  \draw[black!50] (0,776)--(12,776);
  \foreach \xx in {0,6,12}{\draw[black!60] (\xx,776)--(\xx,762);}
  \node[anchor=north west] at (0,748) {年初};
  \node[anchor=north] at (6,748) {6 月末};
  \node[anchor=north] at (12,748) {12 月末};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=.62cm,y=.0113cm,every node/.style={font=\large,inner sep=1pt}]
  \definecolor{sea}{HTML}{126453}
  \definecolor{rust}{HTML}{943B27}
  \definecolor{ink}{HTML}{385169}
  \node[anchor=west] at (0,1360) {Common equity};
  \node[anchor=west,font=\normalsize,text=black!75] at (0,1300) {USD millions};
  \draw[ink,dashed,line width=.7pt] (0,1080)--(12,1080);
  \node[anchor=south west,text=ink] at (0,1090) {$(800+1{,}360)/2$};
  \node[anchor=west,text=ink] at (12.1,1080) {$1{,}080$};
  \draw[sea,dotted,line width=.9pt] (0,880)--(12,880);
  \node[anchor=west,text=sea] at (12.1,880) {$880$};
  \draw[sea,line width=1.15pt] (0,800)--(6,900)--(6,860)--(12,960);
  \draw[rust,line width=1.5pt] (12,960)--(12,1360);
  \foreach \xx/\yy in {0/800,6/900,6/860,12/960}{\fill[sea] (\xx,\yy) circle(1.6pt);}
  \fill[rust] (12,1360) circle(1.7pt);
  \node[anchor=south west,text=sea] at (0,830) {$800$};
  \node[anchor=west,text=sea] at (12.1,960) {$960$};
  \node[anchor=west,text=rust] at (12.1,1360) {$1{,}360$};
  \node[text=rust,anchor=east] at (11.8,1212) {Share issue $+400$};
  \node[text=sea] at (5.7,977) {Dividend $-40$};
  \draw[sea,thin] (6,948)--(6,913);
  \draw[black!50] (0,776)--(12,776);
  \foreach \xx in {0,6,12}{\draw[black!60] (\xx,776)--(\xx,762);}
  \node[anchor=north west] at (0,748) {Start};
  \node[anchor=north] at (6,748) {June 30};
  \node[anchor=north] at (12,748) {Dec 31};
\end{tikzpicture}
```

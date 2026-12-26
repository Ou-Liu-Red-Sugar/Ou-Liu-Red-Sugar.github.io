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

一家制造企业今年归属于普通股股东的净利润是 200 M 美元，其中 40 M 美元用来分红。计算**净资产收益率**（ROE）时，该用哪一个数？留在公司的那部分利润也归普通股股东，因此要把全年赚得的 200 M 美元与普通股股东这一年的平均账面权益相比。

## 定义

按[[common-stock|普通股]]口径，记当期归属于普通股股东的[[net-income|净利润]]为 $NI$，同期普通股股东享有的平均账面权益为 $\bar E$。**净资产收益率**为
$$
\mathrm{ROE}=\frac{NI}{\bar E}.
$$
用合并报表计算时，分子和分母都不包括少数股东的份额。若母公司还发行了列作权益的优先股，分母要剔除优先股权益。归母净利润中若还包含当期优先股股息，计算分子时就要扣除这部分。普通股分红不从净利润中扣除。

## 例子

**平均权益.** 这家制造企业年初的普通股权益为 800 M 美元。把十二个月看作等长，假设公司全年均匀盈利，6 月底分红时扣减账面权益，年内没有其他权益变动。以 M 美元计，年末普通股权益为
$$
E_1=800+200-40=960.
$$
这笔分红只影响下半年的权益。由于全年均匀盈利，取年初、年末余额的平均数，恰好就能算出全年的平均权益。
$$
\begin{aligned}
\bar E&=(800+960)/2=880,\\
\mathrm{ROE}&=200/880\approx22.73\%.
\end{aligned}
$$

**年末增发.** 假设这家公司还增发了普通股，在 12 月 31 日营业结束时收到净款 400 M 美元。普通股权益也在这一刻从 960 M 美元增至 1,360 M 美元，全年净利润不变。若仍取年初、年末余额的平均数，就相当于把刚收到的股款算作已经用了半年。

![普通股权益从 800 增到 900，6 月末分红后降至 860，年底增至 960。12 月末增发后权益达到 1,360，年初、年末余额的平均数为 1,080。单位为 M 美元。](#fig-1)
*虚线标出年初和年末余额的平均数 1,080 M 美元。直到年末增发款到账，普通股权益才超过这条线。*

用虚线标出的 1,080 M 美元作分母，算出的 ROE 只有 $200/1{,}080\approx18.52\%$。要区分年中分红和年末增发对平均权益的影响，可以按时间加权。

以中国证监会《公开发行证券的公司信息披露编报规则第 9 号》（2010 年修订）为例，计算加权平均净资产时，当年净利润计入一半。现金分红和增发引起的权益变动，从变动发生的次月起按月计权。

按这一规则，6 月底的分红从 7 月起计 6 个月，12 月底的增发在当年不占权重。加权平均净资产为
$$
\begin{aligned}
\bar E&=800+\frac{200}{2}-40\times\frac{6}{12}\\
&\quad+400\times\frac{0}{12}=880.
\end{aligned}
$$
加权平均净资产收益率仍为 $22.73\%$。

## 性质

**利润留存与权益增长.** 回到没有增发的情形。这一年留在公司的利润，使账面权益比年初增长了多少？当权益只随盈利和分红变动时，权益增量就等于当年留存的利润。记利润留存率为 $b$，则
$$
b=\frac{200-40}{200}=80\%.
$$
把当年留存的利润与年初权益 $E_0$ 相比，就得到权益增长率
$$
\begin{aligned}
g_E&=\frac{E_1-E_0}{E_0}=b\,\frac{NI}{E_0}\\
&=80\%\times25\%=20\%.
\end{aligned}
$$
同样是 200 M 美元净利润，按年初权益计算的回报率是 $25\%$，按平均权益计算则是 $22.73\%$。明年年初的普通股权益是 960 M 美元。若明年按年初权益算出的回报率仍为 $25\%$，净利润就会达到 $960\times25\%=240$ M 美元，也增长 $20\%$。

有些权益变动来自其他综合收益，例如境外子公司的外币报表折算差额。遇到这种情况，单凭留存利润就算不出权益增长率了。

**回购与杠杆.** 假设一家盈利的公司[[share-repurchase|回购]]股票，净利润保持不变。若回购使平均普通股权益减少，且平均权益仍为正，ROE 就会上升。当平均权益接近零时，分母的微小变化也可能大幅改变结果。若平均权益为负，亏损反倒能算出正的 ROE。

可以用 [[dupont-analysis|DuPont 分析]]看权益乘数对 ROE 的影响，再对照[[roic|投入资本回报率]]考察经营表现。

## 关联

今年末的权益就是明年初的权益。因此用 ROE 估算稳态[[price-book-ratio|市净率]]时，要让明年的预期利润与今年末的账面权益配对。

分析银行时，还要对照资本充足率和贷款损失准备。分析保险公司时，则要看准备金和偿付能力。

# return on equity

A manufacturer reports USD 200 million in annual net income available to common shareholders and pays them USD 40 million in dividends. Which figure goes into **return on equity** (ROE)? The portion the company retains also belongs to common shareholders. ROE compares the full USD 200 million with the average book value of their equity over the year.

## Definition

For [[common-stock|common shareholders]], let $NI$ be the period's [[net-income|net income]] available to them and $\bar E$ their average book equity over the same period. The **return on common equity**, called ROE here, is
$$
\mathrm{ROE}=\frac{NI}{\bar E}.
$$
On consolidated statements, exclude noncontrolling interests and their share of earnings. If the parent has equity-classified preferred stock, exclude the preferred equity from $\bar E$. If net income attributable to the parent still includes preferred dividends for the period, subtract them to get the numerator. Dividends on common shares do not reduce the numerator.

## Examples

**Average equity.** The manufacturer starts the calendar year with USD 800 million of common equity. Treat the months as equal in length. Assume the company earns its income evenly over the year and records the dividend as a reduction in equity at the end of June. With no other changes, year-end equity in millions of US dollars is
$$
E_1=800+200-40=960.
$$
The dividend reduces equity for half the year. In this case the mean of the opening and closing balances gives the average over the year.
$$
\begin{aligned}
\bar E&=(800+960)/2=880,\\
\mathrm{ROE}&=200/880\approx22.73\%.
\end{aligned}
$$

**A year-end share issue.** Suppose the manufacturer also issues common shares. It receives net proceeds of USD 400 million at the close of business on December 31, raising common equity from USD 960 million to USD 1,360 million at that point. Annual earnings are unchanged. Averaging the opening and closing balances gives the new capital as much weight as if the company had held it for six months.

![Common equity rises from 800 to 900, falls by 40 at the end of June and reaches 960 before the December 31 share issue brings it to 1,360. The mean of the endpoints is 1,080. All figures are in millions of US dollars.](#fig-1)
*The dashed line shows the mean of the opening and closing balances, USD 1,080 million. Common equity rises above that line only when the proceeds arrive at year-end.*

Using USD 1,080 million as the denominator gives an ROE of $200/1{,}080\approx18.52\%$. Weighting the changes by time distinguishes the midyear dividend from the year-end share issue.

Under the China Securities Regulatory Commission's 2010 revision of Disclosure Rule No. 9, the denominator includes half the year's net income. Changes in equity from cash dividends and share issues carry weight from the month following the change.

The June dividend therefore enters the calculation for six months, starting in July. The December share issue carries no weight this year. Weighted average equity is
$$
\begin{aligned}
\bar E&=800+\frac{200}{2}-40\times\frac{6}{12}\\
&\quad+400\times\frac{0}{12}=880.
\end{aligned}
$$
ROE based on weighted average equity remains $22.73\%$.

## Properties

**Retention and growth.** Return to the case without the share issue. How much did common equity grow relative to its opening balance? With earnings and dividends as the only changes, the increase equals the portion of this year's profit that the company retained. The retention ratio $b$ is
$$
b=\frac{200-40}{200}=80\%.
$$
Measuring the increase against opening equity $E_0$ gives the growth rate
$$
\begin{aligned}
g_E&=\frac{E_1-E_0}{E_0}=b\,\frac{NI}{E_0}\\
&=80\%\times25\%=20\%.
\end{aligned}
$$
The $25\%$ return here uses opening equity, compared with $22.73\%$ on average equity. The company starts next year with USD 960 million of common equity. If the return on opening equity stays at $25\%$, next year's net income will be $960\times25\%=240$ million dollars, up $20\%$.

Equity can also change through other comprehensive income, for instance when translating a foreign subsidiary's accounts. In that case, the portion of profit retained during the year no longer explains all the growth in equity.

**Repurchases and leverage.** Suppose a profitable company [[share-repurchase|repurchases shares]] without changing its net income. If the repurchase reduces average common equity but leaves it positive, ROE rises. As average equity approaches zero, even a small change in the denominator can have a large effect. If average equity is negative, a loss can produce a positive ROE.

[[dupont-analysis|DuPont analysis]] shows how the equity multiplier affects ROE. Compare ROE with [[roic|return on invested capital]] to assess operating performance.

## Connections

This year's closing equity is next year's opening equity. A steady-state [[price-book-ratio|price-to-book]] model therefore pairs next year's expected earnings with this year's closing book equity.

For a bank, examine capital adequacy and loan loss allowances alongside ROE. For an insurer, check reserves and solvency.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=.62cm,y=.0099cm,every node/.style={font=\large,inner sep=1pt}]
  \definecolor{sea}{HTML}{126453}
  \definecolor{rust}{HTML}{943B27}
  \definecolor{ink}{HTML}{385169}
  \node[anchor=west] at (0,1360) {普通股账面权益};
  \node[anchor=west,font=\normalsize,text=black!75] at (0,1300) {M 美元};
  \draw[ink,dashed] (0,1080)--(12,1080);
  \node[anchor=south west,text=ink] at (0,1090) {年初、年末均值};
  \node[anchor=west,text=ink] at (12.1,1080) {$1{,}080$};
  \draw[sea,line width=1.15pt] (0,800)--(6,900)--(6,860)--(12,960);
  \draw[rust,line width=1.5pt] (12,960)--(12,1360);
  \foreach \xx/\yy in {0/800,6/900,6/860,12/960}{\fill[sea] (\xx,\yy) circle(1.6pt);}
  \fill[rust] (12,1360) circle(1.7pt);
  \node[anchor=south west,text=sea] at (0,817) {$800$};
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
\begin{tikzpicture}[x=.62cm,y=.0099cm,every node/.style={font=\large,inner sep=1pt}]
  \definecolor{sea}{HTML}{126453}
  \definecolor{rust}{HTML}{943B27}
  \definecolor{ink}{HTML}{385169}
  \node[anchor=west] at (0,1360) {Common equity};
  \node[anchor=west,font=\normalsize,text=black!75] at (0,1300) {USD millions};
  \draw[ink,dashed] (0,1080)--(12,1080);
  \node[anchor=south west,text=ink] at (0,1090) {Mean of endpoints};
  \node[anchor=west,text=ink] at (12.1,1080) {$1{,}080$};
  \draw[sea,line width=1.15pt] (0,800)--(6,900)--(6,860)--(12,960);
  \draw[rust,line width=1.5pt] (12,960)--(12,1360);
  \foreach \xx/\yy in {0/800,6/900,6/860,12/960}{\fill[sea] (\xx,\yy) circle(1.6pt);}
  \fill[rust] (12,1360) circle(1.7pt);
  \node[anchor=south west,text=sea] at (0,817) {$800$};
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

+++
order = 25
catalog_order = 539
related = ["return-on-equity", "net-profit-margin", "roic", "interest-coverage"]
aliases = ["杜邦分析", "杜邦分解", "DuPont identity", "DuPont 分解"]
keywords = ["权益乘数", "总资产周转率", "equity multiplier", "total asset turnover"]
passages = [
  { url = "/zh/notebook/capital-allocation-incentives-per-share/#nb-e07-roe-dupont", order = 157 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/capital-allocation-incentives-per-share/"
zh = "NB-E07 · 资本配置、激励与每股结果"
en = "NB-E07 · Capital Allocation and Per-Share Outcomes"

[[references]]
author = "CFA Institute"
title = "Financial Analysis Techniques"
url = "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/financial-analysis-techniques"
lang = "en"
locators = [
  { locator = "Summary, five-component DuPont decomposition" },
]

[[references]]
author = "CFA Institute"
title = "Financial Ratio List"
url = "https://www.cfainstitute.org/sites/default/files/-/media/documents/support/programs/cfa/cfa_program_level_ii_financial_ratio_list.pdf"
lang = "en"
locators = [
  { page = 1, locator = "Nos. 14, 18 and 24–27, turnover and margins" },
  { page = 2, locator = "No. 28, equity multiplier" },
]

[[references]]
author = "Costco Wholesale"
title = "2026 Form 10-K"
url = "https://www.sec.gov/Archives/edgar/data/909832/000090983226000093/cost-20260830.htm"
lang = "en"
locators = [
  { locator = "Item 8, Consolidated Statements of Income and Consolidated Balance Sheets" },
]

[[references]]
author = "Costco Wholesale"
title = "2025 Form 10-K"
url = "https://www.sec.gov/Archives/edgar/data/909832/000090983225000101/cost-20250831.htm"
lang = "en"
locators = [
  { locator = "Item 8, Consolidated Balance Sheets, September 1, 2024 and August 31, 2025" },
]
+++

# DuPont 分析

2026 财年，Costco Wholesale（`COST`）每 100 美元收入带来的净利润比上一财年多了约 10 美分。按普通股权益的平均余额计算，每 100 美元权益对应的净利润反而少了约 2.28 美元。为什么净利率上升了，净资产收益率（return on equity，ROE）却下降了？

**DuPont 分析**把这两项比率联系起来。要从净利率算到 ROE，还得知道每一美元资产能带来多少收入，以及每一美元普通股权益对应多少资产。

## 定义

三因素 **DuPont 分析**把普通股[[return-on-equity|净资产收益率]]写成三个比率的乘积。下式右边的三项依次为[[net-profit-margin|净利率]]、总资产周转率和权益乘数。
$$
\mathrm{ROE}=\frac{\mathrm{NI}}{\mathrm{Rev}}
\times\frac{\mathrm{Rev}}{\bar A}
\times\frac{\bar A}{\bar E}.
$$
按合并报表计算，$\mathrm{NI}$ 是当期归属于母公司普通股股东的[[net-income|净利润]]，$\mathrm{Rev}$ 是同期合并[[revenue-recognition|营业收入]]。$\bar A$ 和 $\bar E$ 分别为同期平均总资产和归属于母公司普通股股东的平均账面权益。各分母均须非零。

总资产周转率和权益乘数要用同一个 $\bar A$。本文对总资产和普通股权益分别取期初与期末余额的算术平均数。

## 例子

`COST` 的 2025 和 2026 财年分别截至 2025 年 8 月 31 日和 2026 年 8 月 30 日，均为 52 周。计算净利率和总资产周转率时，收入都取包含会员费的总收入。下面按财年列出计算所用的金额，单位为 M 美元。
$$
\begin{array}{r|rr}
 &2025&2026\\ \hline
\mathrm{NI}&8{,}099&9{,}226\\
\mathrm{Rev}&275{,}235&303{,}154\\
\bar A&73{,}465&83{,}072\\
\bar E&26{,}393&32{,}483.5
\end{array}
$$

净利率告诉我们每美元收入能赚多少净利润。要算每美元资产能赚多少，还得知道每美元资产能带来多少收入。以 2026 财年为例，把净利率乘以总资产周转率，收入恰好约去。
$$
\frac{9{,}226}{303{,}154}
\times\frac{303{,}154}{83{,}072}
\approx 11.11\%.
$$
权益乘数表示每美元普通股权益对应多少资产。把上面的结果乘以权益乘数，就得到每美元普通股权益的回报。下图比较了两个财年的结果。

![COST 从 2025 到 2026 财年，净利率从 2.94% 升至 3.04%，总资产周转率从 3.75 降至 3.65，净利润与平均总资产之比从 11.02% 升至 11.11%。权益乘数从 2.78 降至 2.56，ROE 从 30.69% 降至 28.40%。](#fig-1)
*右侧横条表示各项相对 2025 财年的变化率，向右为增加，向左为减少。按未取整的比率计算，ROE 下降约 7.44%，相当于下降约 2.28 个百分点。*

净利率的上升抵消了总资产周转放缓的影响，每美元资产赚到的净利润还略有增加。同期，`COST` 的平均普通股权益增长了 23.1%，平均总资产只增长了 13.1%。每美元普通股权益对应的资产因此减少，权益乘数随之下降。权益乘数的降幅超过了每美元资产净利润的增幅，ROE 也就下降了。

## 性质

**权益乘数.** 权益乘数下降，能说明 `COST` 财年末的长期债务余额也下降了吗？权益乘数比较的是平均总资产和平均普通股权益。要知道期末还有多少长期债务，得看资产负债表。把一年内到期的部分也算上，`COST` 的长期债务账面余额反而从 2025 财年末的 5,788 M 美元增至次年末的 6,162 M 美元。

经营性负债也会影响权益乘数。例如，企业向供应商赊购存货，总资产和应付账款同时增加，普通股权益和银行借款都不变。若这批存货到期末仍未售出，货款也还没付，在其他条件不变时，平均总资产和权益乘数都会高于没有这笔交易时的水平。

**五因素分解.** 银行借款可能改变权益乘数，借款产生的利息费用还会影响净利率。把净利率再拆成三项，连同总资产周转率和权益乘数，就得到五因素分解。记税前利润为 $\mathrm{EBT}$，[[ebit|息税前利润]]为 $\mathrm{EBIT}$。若各分母均非零，则
$$
\frac{\mathrm{NI}}{\mathrm{Rev}}=
\frac{\mathrm{NI}}{\mathrm{EBT}}
\times\frac{\mathrm{EBT}}{\mathrm{EBIT}}
\times\frac{\mathrm{EBIT}}{\mathrm{Rev}}.
$$
只有当税前利润扣除所得税后恰好等于这里的净利润时，第一项才能单独反映税负。

第二项能否由[[interest-coverage|利息保障倍数]]算出，取决于息税前利润的口径。记利息费用总额为 $I>0$。若 $\mathrm{EBIT}=\mathrm{EBT}+I$，且利息保障倍数 $\mathrm{ICR}=\mathrm{EBIT}/I$，则
$$
\frac{\mathrm{EBT}}{\mathrm{EBIT}}
=1-\frac{I}{\mathrm{EBIT}}
=1-\frac{1}{\mathrm{ICR}}.
$$

第三项是息税前利润率。这里的息税前利润与营业利润差在哪里？2026 财年，`COST` 的税前利润为 12,251，利息费用为 145（金额均以 M 美元计）。加回利息费用后，息税前利润仍包含利息收入及其他净收益，所以比营业利润 11,685 多出 711。
$$
\begin{aligned}
\mathrm{EBIT}&=12{,}251+145\\
&=11{,}685+711=12{,}396.
\end{aligned}
$$
如果改用营业利润，第三项就成了营业利润率。为使乘积不变，第二项的分母也要换成营业利润。此时第二项为 $12{,}251/11{,}685>1$，已不能用上面的利息保障倍数公式换算。

## 关联

从三因素分解中去掉权益乘数，得到的是 $\mathrm{NI}/\bar A$。净利润里已经扣过利息，总资产中还可能含有非经营资产。分析[[roic|投入资本回报率]]时，要用同一经营业务的[[nopat|税后经营利润]] $\mathrm{NOPAT}$ 和平均[[invested-capital|投入资本]] $\overline{\mathrm{IC}}$。按这项业务的收入 $\mathrm{Rev}$ 分解，得到
$$
\mathrm{ROIC}=\frac{\mathrm{NOPAT}}{\mathrm{Rev}}
\times\frac{\mathrm{Rev}}{\overline{\mathrm{IC}}}.
$$

# DuPont analysis

In fiscal 2026, Costco Wholesale (`COST`) earned about 10 cents more per USD 100 of revenue than a year earlier. Yet for every USD 100 of average common equity, it earned about USD 2.28 less. How could its net profit margin rise while its return on equity (ROE) fell?

**DuPont analysis** links these two ratios. To get from net margin to ROE, we need to know how much revenue each dollar of assets generates and how many dollars of assets the company holds per dollar of common equity.

## Definition

The three-factor **DuPont identity** expresses [[return-on-equity|return on common equity]] as the product of [[net-profit-margin|net profit margin]], total asset turnover and the equity multiplier, in that order.
$$
\mathrm{ROE}=\frac{\mathrm{NI}}{\mathrm{Rev}}
\times\frac{\mathrm{Rev}}{\bar A}
\times\frac{\bar A}{\bar E}.
$$
Here $\mathrm{NI}$ is [[net-income|net income]] available to the parent’s common shareholders and $\mathrm{Rev}$ is consolidated [[revenue-recognition|revenue]] for the same period. We use $\bar A$ for average total assets and $\bar E$ for the average book value of equity attributable to those shareholders. Each denominator must be nonzero.

Both asset turnover and the equity multiplier use the same $\bar A$. Here we average the opening and closing balances for both assets and common equity.

## Examples

For `COST`, fiscal 2025 ended on August 31, 2025, and fiscal 2026 on August 30, 2026. Each year covered 52 weeks. We use total revenue, including membership fees, for both net margin and asset turnover. Amounts are in millions of US dollars.
$$
\begin{array}{r|rr}
 &2025&2026\\ \hline
\mathrm{NI}&8{,}099&9{,}226\\
\mathrm{Rev}&275{,}235&303{,}154\\
\bar A&73{,}465&83{,}072\\
\bar E&26{,}393&32{,}483.5
\end{array}
$$

Net margin tells us how much the company earned per dollar of revenue. To find earnings per dollar of assets, we also need the revenue generated by each dollar of assets. When we multiply net margin by asset turnover, revenue cancels. For fiscal 2026, we get
$$
\frac{9{,}226}{303{,}154}
\times\frac{303{,}154}{83{,}072}
\approx 11.11\%.
$$
The equity multiplier tells us how many dollars of assets the company held per dollar of common equity. Applying that multiplier to the result above gives the return on common equity. The figure compares the two years.

![Costco, fiscal 2025 to 2026. Margin rose from 2.94 to 3.04 percent as asset turnover fell from 3.75 to 3.65. Net income over average assets rose from 11.02 to 11.11 percent. The equity multiplier fell from 2.78 to 2.56 and ROE from 30.69 to 28.40 percent.](#fig-1)
*The bars show percentage changes from fiscal 2025. Increases extend to the right and decreases to the left. Based on unrounded figures, ROE fell by about 7.44%, a drop of about 2.28 percentage points.*

The higher margin more than offset slower turnover, so net income per dollar of assets rose slightly. Over the same period, average common equity grew by 23.1%, while average assets grew by only 13.1%. That left the company with fewer dollars of assets per dollar of equity. The drop in the equity multiplier outweighed the small gain in net income per dollar of assets, so ROE fell.

## Properties

**The equity multiplier.** Does the lower multiplier mean that `COST` had less long-term debt at the end of fiscal 2026? The multiplier compares average assets with average common equity. To find the amount of long-term debt outstanding at year-end, we need the balance sheet. Including current maturities, the carrying amount rose from USD 5,788 million at the end of fiscal 2025 to USD 6,162 million a year later.

Operating liabilities can also affect the multiplier. For example, buying inventory on credit can increase assets and accounts payable without changing common equity or bank borrowings. If both the inventory and the payable remain on the balance sheet at year-end, average assets and the multiplier will both be higher than they would have been without the purchase, all else equal.

**Five-factor analysis.** A bank loan can change the equity multiplier. Interest on the loan also affects net margin. Splitting net margin into three ratios and retaining asset turnover and the equity multiplier gives the five-factor identity. Let $\mathrm{EBT}$ denote pretax income and $\mathrm{EBIT}$ [[ebit|earnings before interest and taxes]]. If all denominators are nonzero,
$$
\frac{\mathrm{NI}}{\mathrm{Rev}}=
\frac{\mathrm{NI}}{\mathrm{EBT}}
\times\frac{\mathrm{EBT}}{\mathrm{EBIT}}
\times\frac{\mathrm{EBIT}}{\mathrm{Rev}}.
$$
The first ratio isolates the effect of income taxes only if pretax income less income taxes equals the net income used here.

Whether we can derive the second ratio from [[interest-coverage|interest coverage]] depends on how we define EBIT. Let $I>0$ denote gross interest expense. If we define EBIT as $\mathrm{EBT}+I$ and the interest coverage ratio as $\mathrm{ICR}=\mathrm{EBIT}/I$, then
$$
\frac{\mathrm{EBT}}{\mathrm{EBIT}}
=1-\frac{I}{\mathrm{EBIT}}
=1-\frac{1}{\mathrm{ICR}}.
$$

The third ratio is the EBIT margin. How does EBIT differ from operating income here? Consider the fiscal 2026 figures for `COST`, in millions of US dollars. The company reported pretax income of 12,251 and interest expense of 145. Adding back the interest expense leaves EBIT higher than operating income of 11,685. The difference of 711 comes from interest income and other income, net.
$$
\begin{aligned}
\mathrm{EBIT}&=12{,}251+145\\
&=11{,}685+711=12{,}396.
\end{aligned}
$$
If we use operating income instead, the third ratio becomes the operating margin. To keep the product unchanged, we must use operating income in the denominator of the second ratio as well. The second ratio is now $12{,}251/11{,}685>1$, so the formula using interest coverage no longer applies.

## Connections

Removing the multiplier leaves $\mathrm{NI}/\bar A$. Net income still reflects interest expense, and total assets can include assets outside the operating business. To analyze [[roic|return on invested capital]], use [[nopat|net operating profit after tax]] ($\mathrm{NOPAT}$) and average [[invested-capital|invested capital]] $\overline{\mathrm{IC}}$ for the same operations. With $\mathrm{Rev}$ denoting revenue from those operations, we get
$$
\mathrm{ROIC}=\frac{\mathrm{NOPAT}}{\mathrm{Rev}}
\times\frac{\mathrm{Rev}}{\overline{\mathrm{IC}}}.
$$

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=1cm,y=1cm,every node/.style={font=\large,inner sep=1pt}]
  \definecolor{sea}{HTML}{126453}
  \definecolor{rust}{HTML}{9D422C}
  \node[anchor=west] at (0,5.8) {COST};
  \node at (4.45,5.8) {2025};
  \node at (6.46,5.8) {2026};
  \node at (8.97,5.8) {同比变动};
  \draw[black!40] (0,5.36)--(10.36,5.36);
  \fill[sea!7] (-.15,2.59) rectangle (10.37,3.43);
  \fill[rust!7] (-.15,.55) rectangle (10.37,1.43);
  \draw[black!45] (0,3.45)--(7.2,3.45) (0,1.45)--(7.2,1.45);
  \draw[black!55] (9.35,.55)--(9.35,5.36);
  \draw[black!55] (7.54,.55)--(10.255,.55);
  \node[anchor=north,font=\normalsize] at (7.54,.4) {$-10\%$};
  \node[anchor=north,font=\normalsize] at (9.35,.4) {$0$};
  \node[anchor=north,font=\normalsize] at (10.255,.4) {$5\%$};
  \node[anchor=west] at (.38,4.92) {净利率};
  \node at (4.45,4.92) {$2.94\%$};
  \node at (6.46,4.92) {$3.04\%$};
  \fill[sea] (9.35,4.83) rectangle (9.970,5.01);
  \node[anchor=west] at (.38,4.03) {总资产周转率};
  \node at (4.45,4.03) {$3.75$};
  \node at (6.46,4.03) {$3.65$};
  \fill[rust] (9.35,3.94) rectangle (8.880,4.12);
  \node[text=black!80] at (.09,4.03) {$\times$};
  \node[anchor=west] at (.38,3.01) {$\mathrm{NI}/\bar A$};
  \node at (4.45,3.01) {$11.02\%$};
  \node at (6.46,3.01) {$11.11\%$};
  \fill[sea] (9.35,2.92) rectangle (9.484,3.10);
  \node[text=black!80] at (.09,3.01) {$=$};
  \node[anchor=west] at (.38,2.02) {权益乘数};
  \node at (4.45,2.02) {$2.78$};
  \node at (6.46,2.02) {$2.56$};
  \fill[rust] (9.35,1.93) rectangle (7.879,2.11);
  \node[text=black!80] at (.09,2.02) {$\times$};
  \node[anchor=west] at (.38,1) {ROE};
  \node at (4.45,1) {$30.69\%$};
  \node at (6.46,1) {$28.40\%$};
  \fill[rust] (9.35,0.91) rectangle (8.003,1.09);
  \node[text=black!80] at (.09,1) {$=$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=1cm,y=1cm,every node/.style={font=\large,inner sep=1pt}]
  \definecolor{sea}{HTML}{126453}
  \definecolor{rust}{HTML}{9D422C}
  \node[anchor=west] at (0,5.8) {COST};
  \node at (4.45,5.8) {FY25};
  \node at (6.46,5.8) {FY26};
  \node at (8.97,5.8) {YoY change};
  \draw[black!40] (0,5.36)--(10.36,5.36);
  \fill[sea!7] (-.15,2.59) rectangle (10.37,3.43);
  \fill[rust!7] (-.15,.55) rectangle (10.37,1.43);
  \draw[black!45] (0,3.45)--(7.2,3.45) (0,1.45)--(7.2,1.45);
  \draw[black!55] (9.35,.55)--(9.35,5.36);
  \draw[black!55] (7.54,.55)--(10.255,.55);
  \node[anchor=north,font=\normalsize] at (7.54,.4) {$-10\%$};
  \node[anchor=north,font=\normalsize] at (9.35,.4) {$0$};
  \node[anchor=north,font=\normalsize] at (10.255,.4) {$5\%$};
  \node[anchor=west] at (.38,4.92) {Net margin};
  \node at (4.45,4.92) {$2.94\%$};
  \node at (6.46,4.92) {$3.04\%$};
  \fill[sea] (9.35,4.83) rectangle (9.970,5.01);
  \node[anchor=west] at (.38,4.03) {Asset turnover};
  \node at (4.45,4.03) {$3.75$};
  \node at (6.46,4.03) {$3.65$};
  \fill[rust] (9.35,3.94) rectangle (8.880,4.12);
  \node[text=black!80] at (.09,4.03) {$\times$};
  \node[anchor=west] at (.38,3.01) {$\mathrm{NI}/\bar A$};
  \node at (4.45,3.01) {$11.02\%$};
  \node at (6.46,3.01) {$11.11\%$};
  \fill[sea] (9.35,2.92) rectangle (9.484,3.10);
  \node[text=black!80] at (.09,3.01) {$=$};
  \node[anchor=west] at (.38,2.02) {Equity multiplier};
  \node at (4.45,2.02) {$2.78$};
  \node at (6.46,2.02) {$2.56$};
  \fill[rust] (9.35,1.93) rectangle (7.879,2.11);
  \node[text=black!80] at (.09,2.02) {$\times$};
  \node[anchor=west] at (.38,1) {ROE};
  \node at (4.45,1) {$30.69\%$};
  \node at (6.46,1) {$28.40\%$};
  \fill[rust] (9.35,0.91) rectangle (8.003,1.09);
  \node[text=black!80] at (.09,1) {$=$};
\end{tikzpicture}
```

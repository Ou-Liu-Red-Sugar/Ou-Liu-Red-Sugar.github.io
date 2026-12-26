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

一家零售商今年每取得一美元收入，赚到的净利润比去年多了。它的净资产收益率（ROE）也会跟着上升吗？这还要看每一美元资产能带来多少收入，以及每一美元普通股权益对应多少资产。**DuPont 分析**把这三项放在一起，帮助我们看清 ROE 为什么会变。

## 定义

三因素 **DuPont 分析**把普通股[[return-on-equity|净资产收益率]]分解为三个因子的乘积。等式右边从左到右依次是[[net-profit-margin|净利率]]、总资产周转率和权益乘数。
$$
\mathrm{ROE}=\frac{\mathrm{NI}}{\mathrm{Rev}}
\times\frac{\mathrm{Rev}}{\bar A}
\times\frac{\bar A}{\bar E}.
$$
按合并报表计算，$\mathrm{NI}$ 是当期归属于母公司普通股股东的[[net-income|净利润]]，$\mathrm{Rev}$ 是同期合并[[revenue-recognition|营业收入]]。总资产周转率与权益乘数都用同期平均总资产 $\bar A$。$\bar E$ 是同期归属于母公司普通股股东的平均账面权益。各分母都须非零。

## 例子

**Costco Wholesale（`COST`）.** 比较 COST 截至 2025 年 8 月 31 日和 2026 年 8 月 30 日的两个财年，每年均为 52 周。算净利率和总资产周转率时，收入都取包含会员费的总收入。总资产和普通股权益分别取各财年期初、期末余额的平均数。

以下金额均以 M 美元计。两年间，净利润从 8,099 增至 9,226，总收入从 275,235 增至 303,154。平均总资产从 73,465 增至 83,072，平均普通股权益从 26,393 增至 32,483.5。

把净利率和总资产周转率相乘，收入恰好约去，得到每一美元资产赚取的净利润。以 2026 财年为例，
$$
\frac{9{,}226}{303{,}154}
\times\frac{303{,}154}{83{,}072}
\approx 11.11\%.
$$
再乘以权益乘数，就能把每一美元资产的回报换算成每一美元普通股权益的回报。

![COST 从 2025 到 2026 财年，净利率从 2.94% 升至 3.04%，总资产周转率从 3.75 降至 3.65，净利润与平均总资产之比从 11.02% 升至 11.11%。权益乘数从 2.78 降至 2.56，ROE 从 30.69% 降至 28.40%。](#fig-1)
*两列数字分别按财年从上往下读。右侧横条表示各项相对 2025 财年的变化率，向右为增加。各项均按未取整的数据计算。ROE 下降了约 7.44%，相当于下降约 2.28 个百分点。*

COST 的净利率上升，ROE 却下降了。净利率的提高抵消了周转放缓的影响，每一美元资产赚到的净利润略有增加。但平均普通股权益增长了 23.1%，快于平均总资产的 13.1%。权益乘数随之下降，降幅超过了前两项乘积的增幅。

## 性质

**权益乘数.** 权益乘数下降，能断定 COST 的长期债务减少了吗？权益乘数比较的是平均总资产和平均普通股权益，单凭它看不出期末还欠多少长期债务。把一年内到期的部分也算上，COST 的长期债务余额反而从 2025 财年末的 5,788 M 美元增至次年末的 6,162 M 美元。

经营性负债也会影响权益乘数。例如，企业向供应商赊购存货，资产和应付账款一起增加，普通股权益和银行借款都可以保持不变。若这批存货和应付账款都留到期末，其他条件不变，平均总资产就会高于没有这笔交易时的水平。

**五因素分解.** 借款还会通过利息费用影响净利率。把净利率再拆成三项，连同总资产周转率和权益乘数，就得到五因素分解。记税前利润为 $\mathrm{EBT}$，[[ebit|息税前利润]]为 $\mathrm{EBIT}$。各分母非零时，
$$
\frac{\mathrm{NI}}{\mathrm{Rev}}=
\frac{\mathrm{NI}}{\mathrm{EBT}}
\times\frac{\mathrm{EBT}}{\mathrm{EBIT}}
\times\frac{\mathrm{EBIT}}{\mathrm{Rev}}.
$$
税前利润与所用净利润只差所得税时，第一项才单独反映税负。若 $\mathrm{EBIT}=\mathrm{EBT}+I$，其中 $I>0$ 为利息费用总额，记[[interest-coverage|利息保障倍数]]为 $\mathrm{ICR}=\mathrm{EBIT}/I$，则第二项可以写成
$$
\frac{\mathrm{EBT}}{\mathrm{EBIT}}
=1-\frac{I}{\mathrm{EBIT}}
=1-\frac{1}{\mathrm{ICR}}.
$$

第三项是息税前利润率。COST 在 2026 财年确认了 145 M 美元利息费用，另有 711 M 美元的利息收入及其他净收益。按这里的口径，后面这笔净收益也计入 EBIT。以 M 美元计，
$$
\begin{aligned}
\mathrm{EBIT}&=12{,}251+145\\
&=11{,}685+711=12{,}396.
\end{aligned}
$$
在这个例子里，如果把第二项的分母和第三项的分子都换成营业利润 11,685 M 美元，第三项就变成营业利润率，第二项也不能再按上式用利息保障倍数换算。

## 关联

从三因素分解中去掉权益乘数，得到的是 $\mathrm{NI}/\bar A$。净利润里已经扣过利息，总资产中还可能含有非经营资产。分析[[roic|投入资本回报率]]时，要改用[[nopat|税后经营利润]]与同一业务的平均[[invested-capital|投入资本]]。
$$
\mathrm{ROIC}=\frac{\mathrm{NOPAT}}{\mathrm{Rev}}
\times\frac{\mathrm{Rev}}{\overline{\mathrm{IC}}}.
$$

# DuPont analysis

A retailer earns more net income per dollar of revenue than it did last year. Does its return on equity (ROE) rise too? That also depends on how much revenue each dollar of assets generates and how many dollars of assets the retailer holds per dollar of common equity. **DuPont analysis** brings these three ratios together.

## Definition

The three-factor **DuPont identity** expresses [[return-on-equity|return on common equity]] as the product of [[net-profit-margin|net profit margin]], total asset turnover and the equity multiplier, in that order.
$$
\mathrm{ROE}=\frac{\mathrm{NI}}{\mathrm{Rev}}
\times\frac{\mathrm{Rev}}{\bar A}
\times\frac{\bar A}{\bar E}.
$$
Here $\mathrm{NI}$ is [[net-income|net income]] available to the parent's common shareholders and $\mathrm{Rev}$ is consolidated [[revenue-recognition|revenue]] for the same period. Use the same average total assets $\bar A$ in both turnover and the multiplier. The denominator $\bar E$ is average book equity attributable to those common shareholders. Each denominator must be nonzero.

## Examples

**Costco Wholesale (`COST`).** COST's fiscal years ended August 31, 2025, and August 30, 2026, each covered 52 weeks. Both net margin and asset turnover use total revenue, including membership fees. For assets and common equity, use the average of the opening and closing balances for each year.

In millions of US dollars, net income rose from 8,099 to 9,226 and revenue from 275,235 to 303,154. Average assets rose from 73,465 to 83,072 and average common equity from 26,393 to 32,483.5.

Revenue cancels when we multiply net margin by asset turnover. For fiscal 2026, net income as a percentage of average assets was
$$
\frac{9{,}226}{303{,}154}
\times\frac{303{,}154}{83{,}072}
\approx 11.11\%.
$$
Multiplying by the equity multiplier converts that return to a return on common equity.

![Costco, fiscal 2025 to 2026. Margin rose from 2.94 to 3.04 percent as asset turnover fell from 3.75 to 3.65. Net income over average assets rose from 11.02 to 11.11 percent. The equity multiplier fell from 2.78 to 2.56 and ROE from 30.69 to 28.40 percent.](#fig-1)
*Read down each fiscal year's column. The bars show the percentage change from fiscal 2025, with increases to the right. All calculations use unrounded inputs. ROE fell by about 7.44%, a drop of about 2.28 percentage points.*

COST's ROE fell even as its net margin rose. The higher margin more than offset slower turnover, so net income per dollar of assets rose slightly. But average common equity grew by 23.1%, much faster than the 13.1% increase in average assets. The resulting fall in the equity multiplier outweighed that small gain.

## Properties

**The equity multiplier.** Does the decline in COST's equity multiplier mean that the company reduced its long-term debt? The multiplier compares average assets with average common equity. The ratio alone cannot tell us how much long-term debt COST owed at year-end. Including current maturities, COST's long-term debt actually rose from USD 5,788 million at the end of fiscal 2025 to USD 6,162 million a year later.

Operating liabilities can also affect the multiplier. For example, buying inventory on credit can increase assets and accounts payable without changing common equity or bank borrowings. If both the inventory and the payable remain on the balance sheet at year-end, average assets will be higher than they would have been without the purchase, all else equal.

**Five factors.** Borrowing also affects net margin through interest expense. Splitting net margin into three ratios and retaining asset turnover and the equity multiplier gives the five-factor identity. Let $\mathrm{EBT}$ denote pretax income and $\mathrm{EBIT}$ [[ebit|earnings before interest and taxes]]. For nonzero denominators,
$$
\frac{\mathrm{NI}}{\mathrm{Rev}}=
\frac{\mathrm{NI}}{\mathrm{EBT}}
\times\frac{\mathrm{EBT}}{\mathrm{EBIT}}
\times\frac{\mathrm{EBIT}}{\mathrm{Rev}}.
$$
The first ratio isolates income tax only when tax alone separates pretax income from the earnings used here. If $\mathrm{EBIT}=\mathrm{EBT}+I$ for gross interest expense $I>0$, write [[interest-coverage|interest coverage]] as $\mathrm{ICR}=\mathrm{EBIT}/I$. The second ratio then becomes
$$
\frac{\mathrm{EBT}}{\mathrm{EBIT}}
=1-\frac{I}{\mathrm{EBIT}}
=1-\frac{1}{\mathrm{ICR}}.
$$

The third ratio is the EBIT margin. In fiscal 2026, COST reported USD 145 million in interest expense and USD 711 million in interest income and other income, net. That USD 711 million remains in EBIT under this definition. In millions of US dollars,
$$
\begin{aligned}
\mathrm{EBIT}&=12{,}251+145\\
&=11{,}685+711=12{,}396.
\end{aligned}
$$
In this example, replacing EBIT with operating income of USD 11,685 million in both ratios would turn the third ratio into the operating margin. The second ratio could no longer be calculated from interest coverage using the identity above.

## Connections

Removing the multiplier leaves $\mathrm{NI}/\bar A$. Net income still reflects interest expense, and total assets can include assets outside the operating business. To analyze [[roic|return on invested capital]], use [[nopat|net operating profit after tax]] and average [[invested-capital|invested capital]] for the same operations.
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

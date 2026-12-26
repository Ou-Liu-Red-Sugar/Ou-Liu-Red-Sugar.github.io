+++
order = 6
catalog_order = 515
related = ["share-dilution", "share-repurchase", "free-cash-flow", "earnings-quality", "capital-allocation", "enterprise-value-bridge"]
aliases = ["SBC"]
keywords = ["股权激励费用", "RSU 摊薄"]
passages = [
  { url = "/zh/notebook/capital-allocation-incentives-per-share/#nb-e07-allocation-incentives", order = 155 },
  { url = "/zh/notebook/claims-bridge-minsky-posture/#nb-f04-dilution-alignment", order = 161 },
  { url = "/zh/notebook/earnings-quality-comparability/#nb-e06-adjustments", order = 207 },
  { url = "/zh/notebook/stock-types-issuance-trading/#nb-b01-vesting", order = 292 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/earnings-quality-comparability/"
zh = "NB-E06 · 盈利质量与可比口径"
en = "NB-E06 · Earnings Quality and Comparability"

[[sources]]
collection = "notebook"
url = "/zh/notebook/capital-allocation-incentives-per-share/"
zh = "NB-E07 · 资本配置、激励与每股结果"
en = "NB-E07 · Capital Allocation and Per-Share Outcomes"

[[references]]
author = "财政部"
title = "企业会计准则第 11 号——股份支付"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46237.htm"
lang = "zh"
locators = [{ locator = "第二、六、十、十二、十三条" }]

[[references]]
author = "NVIDIA Corporation"
title = "Form 10-K, fiscal 2026"
url = "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm"
lang = "en"
locators = [{ locator = "Item 8 · Consolidated statements of cash flows and Note 1, Stock-Based Compensation" }]
+++

# 股份支付与每股摊薄

公司向员工授予一批限制性股票单位（restricted stock units，`RSU`）。按约定，员工再工作满三年，每份就能换得一股。股票要到三年后才交付，员工却从现在起就在为公司提供服务，所以公司要在这三年里逐期确认薪酬成本。

到了交付日，如果公司向员工增发新股，没有获授新股的股东即使一股也没卖，持股比例也会下降。

## 定义

按《企业会计准则第 11 号——股份支付》第二条，企业为取得职工或其他方的服务，授予权益工具或承担按权益工具价值确定的负债，这类交易称为**股份支付**。用这种方式支付的职工薪酬常简写为 `SBC`（stock-based compensation）。

以三年后交股的约定为例，员工只需继续任职就能取得股份，奖励以权益结算。公司按授予日每份 `RSU` 的公允价值和预计能归属的份数，在三年等待期内将取得的服务计入相关成本或费用，同时增加资本公积。

如果改为约定按到期股价支付现金，公司就要确认负债，在结算前的每个资产负债表日和结算日重新计量负债的公允价值。两种处理见该准则第六、十、十二、十三条。

## 例子

一家云软件公司年收入 10 亿美元，当年计入损益的股份支付费用为 2.2 亿美元，全部以权益结算。这笔费用减少了净利润，公司却没有为此付现。所以用间接法从净利润调节到经营活动现金流量净额时，要把它加回来。

假设公司每年都要授予股权才能留住员工。这笔报酬在估值时该怎么算？我们可以用当期费用估计持续授予股权的成本。下图中，经营活动现金流量净额扣除购建长期资产的现金支出后，就是[[free-cash-flow|自由现金流]]（`FCF`）。再扣除估计的股权薪酬成本，便得到这里用于估值的调整后自由现金流。

![经营活动现金流量净额 280 M 美元，扣除资本支出 30 M 美元，自由现金流为 250 M 美元，占收入的 25%。再扣除估计的股权薪酬成本 220 M 美元，调整后为 30 M 美元，占收入的 3%。](#fig-1)
*以当期股份支付费用估计每年授予股权的成本。金额单位为 M 美元，百分比为各项占年收入的比重。*

当期费用可能来自前几年授予的奖励。要估计今天新授一批 `RSU` 会增加多少股，得另看这批奖励的条款。

假设公司有 1 亿股发行在外的普通股，拟按授予日股价折算价值 2.2 亿美元的 `RSU`，每份对应一股。每股 100 美元时，公司会授予 220 万份。如果在确定份数前股价跌到 40 美元，授予金额不变，份数就增至 550 万。

假设这 550 万份奖励全部归属，公司如数增发新股，期间股数没有其他变动。以万股为单位，可得
$$
\begin{aligned}\frac{\text{新股数}}{\text{原股数}}&=\frac{550}{10\,000}=5.5\%,\\\text{原股份占比}&=\frac{10\,000}{10\,550}\approx94.79\%.\end{aligned}
$$
原来持股 $1\%$ 的股东如果持股数不变，持股比例就降至约 $0.948\%$。

## 性质

**每股自由现金流.** 公司向员工增发新股，发行在外的股数就会增加。如果公司同时[[share-repurchase|回购]]股票，股数的净变化就取决于增发和回购各有多少股。比较两年的每股自由现金流时，记各年发行在外普通股的加权平均数为 $N$。若上年自由现金流为正，记自由现金流总额和 $N$ 的同比增速分别为 $g_{\mathrm{FCF}}$ 和 $g_N$，则每股自由现金流的增速为
$$
g_{\mathrm{FCF/share}}=\frac{1+g_{\mathrm{FCF}}}{1+g_N}-1.
$$

**现金支出.** NVIDIA（`NVDA`）在 2026 财年合并现金流量表中把 63.86 亿美元的股份支付费用加回净利润。另有两笔现金支出列在筹资活动中，员工持股计划相关税款为 79.48 亿美元，普通股回购支出为 400.86 亿美元。要看回购抵消了多少增发，还得比较回购股数和实际交给员工的股数。

## 关联

从[[enterprise-value-bridge|企业价值推算每股价值]]时，对已授予的奖励要考虑归属条件，期权还要考虑行权价。对于未来每年新授的奖励，如果已经像图中那样从自由现金流中扣除了估计的薪酬成本，再按同一批奖励预计的[[share-dilution|新增股数]]摊薄每股价值，就把这笔报酬算了两次。

# stock-based compensation

A company grants employees restricted stock units (`RSUs`). Each unit entitles the employee to one share after three more years of service. The company starts recognizing the cost as employees provide that service.

If the company issues new shares to settle the awards three years later, shareholders who receive no new shares will own a smaller fraction of the company even if they keep every share.

## Definition

Under Article 2 of China’s Accounting Standard for Business Enterprises No. 11, a **share-based payment** is a transaction in which an entity obtains services by granting equity instruments or incurring a liability linked to their value. Employee awards of this kind are also called **stock-based compensation** (`SBC`).

For equity-settled `RSUs` that vest solely on completion of three years of service, the company uses the grant-date fair value per unit and the number of units expected to vest. It recognizes the cost over the service period with a credit to equity.

A promise to pay cash based on the share price at maturity creates a liability. The company remeasures that liability at fair value at each reporting date until settlement and again on the settlement date (Articles 6, 10, 12 and 13).

## Examples

A cloud software company has USD 1 billion in annual revenue and records USD 220 million of compensation expense for equity-settled awards. The expense reduces net income without a corresponding cash payment. Under the indirect method, the company adds it back when reconciling net income to operating cash flow.

Suppose the company needs to make new grants each year to retain its staff. For valuation purposes, we can use the current expense as a proxy for the recurring cost of those grants. The chart starts with [[free-cash-flow|free cash flow]] (`FCF`), defined here as operating cash flow less cash capital expenditures, and shows how much remains after allowing for this cost.

![Operating cash flow of USD 280 million less capital spending of USD 30 million gives free cash flow of USD 250 million, or 25% of revenue. Allowing USD 220 million for recurring grants leaves USD 30 million, or 3% of revenue.](#fig-1)
*Current SBC expense serves as an estimate of the annual cost of new grants. Amounts are in USD millions and percentages are shares of annual revenue.*

This year’s expense can relate to awards granted in earlier years. To estimate the shares a new grant might add, we need the terms of that grant.

Suppose the company has 100 million shares outstanding and plans to grant USD 220 million in `RSUs` at the grant-date share price, one share per unit. At USD 100 a share, the grant would cover 2.2 million units. If the price drops to USD 40 before the count is fixed, the same grant covers 5.5 million units.

Suppose all 5.5 million units vest and settle in new shares, with no other changes in shares outstanding. With share counts in millions, we obtain
$$
\begin{aligned}\frac{\text{New shares}}{\text{Old shares}}&=\frac{5.5}{100}=5.5\%,\\\frac{\text{Old shares}}{\text{Total shares}}&=\frac{100}{105.5}\approx94.79\%.\end{aligned}
$$
An investor who owned $1\%$ and kept the same number of shares would now own about $0.948\%$.

## Properties

**Free cash flow per share.** Issuing new shares to employees increases the share count. [[share-repurchase|Repurchases]] reduce it. Let $N$ be the weighted average number of common shares outstanding in each year. If last year’s free cash flow was positive and total free cash flow and $N$ grew at rates $g_{\mathrm{FCF}}$ and $g_N$, respectively, the growth rate per share is
$$
g_{\mathrm{FCF/share}}=\frac{1+g_{\mathrm{FCF}}}{1+g_N}-1.
$$

**Cash payments.** NVIDIA (`NVDA`) added back USD 6.386 billion of SBC expense in reconciling net income to operating cash flow in its fiscal 2026 consolidated statement of cash flows. It reported two separate financing outflows, USD 7.948 billion for employee stock plan taxes and USD 40.086 billion for common stock repurchases. To see how far buybacks offset issuance to employees, compare the number of shares repurchased with the number delivered to employees.

## Connections

When [[enterprise-value-bridge|converting enterprise value to a per-share value]], account for vesting conditions on existing awards and exercise prices on options. For future grants, deducting their estimated cost from free cash flow as in the chart and also modeling the [[share-dilution|additional shares]] from those same grants would count the cost twice.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (0,2.85) {经营活动现金流量净额};
  \node[anchor=east] at (7.7,2.85) {$280$};
  \filldraw[draw=sea,fill=teal!12] (0,2.05) rectangle (6.75,2.65);
  \filldraw[draw=black!55,fill=black!6] (6.75,2.05) rectangle (7.56,2.65);
  \node[text=sea] at (3.375,2.35) {自由现金流 $250\ (25\%)$}; \node at (7.155,2.35) {$30$}; \node[anchor=east] at (7.7,1.76) {资本支出};
  \node[anchor=west] at (0,1.24) {扣除估计的股权薪酬成本后};
  \filldraw[draw=sea,fill=teal!12] (0,0.44) rectangle (0.81,1.04);
  \filldraw[draw=rust,fill=orange!10] (0.81,0.44) rectangle (6.75,1.04);
  \node[text=sea] at (0.405,0.74) {$30$};
  \node[text=rust] at (3.78,0.74) {股份支付费用 $220$};
  \node[anchor=west,text=sea] at (-0.125,0.145) {调整后自由现金流占收入的 $3\%$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (0,2.85) {Operating cash flow};
  \node[anchor=east] at (7.7,2.85) {$280$};
  \filldraw[draw=sea,fill=teal!12] (0,2.05) rectangle (6.75,2.65);
  \filldraw[draw=black!55,fill=black!6] (6.75,2.05) rectangle (7.56,2.65);
  \node[text=sea] at (3.375,2.35) {Free cash flow $250\ (25\%)$}; \node at (7.155,2.35) {$30$}; \node[anchor=east] at (7.7,1.76) {Capital spending};
  \node[anchor=west] at (0,1.24) {After estimated grant costs};
  \filldraw[draw=sea,fill=teal!12] (0,0.44) rectangle (0.81,1.04);
  \filldraw[draw=rust,fill=orange!10] (0.81,0.44) rectangle (6.75,1.04);
  \node[text=sea] at (0.405,0.74) {$30$};
  \node[text=rust] at (3.78,0.74) {SBC expense $220$};
  \node[anchor=west,text=sea] at (-0.125,0.145) {Adjusted FCF margin $3\%$};
\end{tikzpicture}
```

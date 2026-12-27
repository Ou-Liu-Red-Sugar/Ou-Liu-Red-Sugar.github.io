+++
order = 6
catalog_order = 515
related = ["share-dilution", "share-repurchase", "free-cash-flow", "earnings-quality", "capital-allocation", "enterprise-value-bridge"]
aliases = ["SBC"]
keywords = ["股权激励费用", "RSU 摊薄", "限制性股票单位", "restricted stock units", "share-based payment"]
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
locators = [{ locator = "Item 8 · Consolidated Statements of Cash Flows, Consolidated Statements of Shareholders’ Equity and Note 1, Stock-Based Compensation" }]

[[references]]
author = "Hong Kong Institute of Certified Public Accountants"
title = "HKFRS 2 · Share-based Payment"
url = "https://www.hkicpa.org.hk/ebook/HKSA_Members_Handbook_Master/volumeII/hkfrs2.pdf"
lang = "en"
locators = [{ locator = "Paragraphs 11, 15, 19–20 and 30" }]

[[references]]
author = "Financial Accounting Standards Board"
title = "ASU 2016-09 · Improvements to Employee Share-Based Payment Accounting"
url = "https://storage.fasb.org/ASU%202016-09.pdf"
lang = "en"
locators = [{ locator = "Amendment 31 · ASC 718-10-35-3" }]

[[references]]
author = "IFRS Foundation"
title = "IFRS 2 · Share-based Payment"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-2-share-based-payment.html/"
lang = "en"
locators = [{ locator = "Paragraphs 11, 15, 19–20 and 30" }]

[[references]]
author = "IFRS Community"
title = "Share-based Payment (IFRS 2)"
url = "https://ifrscommunity.com/knowledge-base/ifrs-2-share-based-payment/"
lang = "en"
locators = [{ locator = "Service conditions" }]
+++

# 股份支付与每股摊薄

公司向员工授予一批限制性股票单位（restricted stock units，`RSU`）。员工只要再工作满三年，就能凭每份 `RSU` 取得一股。公司要到三年后才交付股票，但员工从现在起就为公司提供服务。因此，公司要在这三年里逐期确认薪酬成本。

到了交付日，如果公司向员工增发新股，发行在外的总股数就会增加。没有拿到新股的股东即使一股也没卖，持股比例也会下降。这就是[[share-dilution|股权稀释]]。

## 定义

**任职条件与第一年的费用.**

员工提供服务，公司按约定交付自己的股票。这种薪酬安排属于以权益结算的**股份支付**。这类股权薪酬常简写为 `SBC`（stock-based compensation）。

假设公司在年初向管理部门的员工合计授予 100 份 `RSU`，授予日每份公允价值为 30 美元。到第一年末，员工都还在职，但公司预计有些人会在三年期满前离开，最终能归属的只有 90 份。第一年的费用该按多少份计算？

## 例子

**现金流量表中的加回.**

一家云软件公司年收入 10 亿美元，当年计入损益的股份支付费用为 2.2 亿美元，全部以权益结算。这笔费用减少了[[net-income|净利润]]，公司却没有为此付现。因此，用间接法从净利润调节到[[operating-cash-flow|经营活动现金流量净额]]时，要把这笔费用加回来。

假设公司每年都要授予股权才能留住员工。估值时怎样考虑这笔报酬？图中先从经营现金流中扣除现金支付的[[capex-maintenance-vs-growth|资本支出]]，得到[[free-cash-flow|自由现金流]]（`FCF`）。假如用当期费用估计每年新授股权的成本，从自由现金流中扣除这笔估计数，就得到图中下栏的金额。

![经营活动现金流量净额 280 M 美元，扣除资本支出 30 M 美元，自由现金流为 250 M 美元，占收入的 25%。再扣除估计的股权薪酬成本 220 M 美元，调整后为 30 M 美元，占收入的 3%。](#fig-1)
*以当期股份支付费用估计每年授予股权的成本。金额单位为 M 美元，百分比为各项占年收入的比重。*

从 25% 降到 3%，反映的是估值时对未来薪酬成本的估计。公司的实际现金收支并没有因此改变。

## 性质

**新授份数与原股东的持股比例.**

今年计入费用的薪酬可能来自前几年授予的奖励。要判断今年新授的奖励会带来多少稀释，还得另看授予的份数和实际交付的股数。

假设公司有 1 亿股发行在外的普通股，准备再授予一批 `RSU`，预算恰好也是 2.2 亿美元。每份对应一股，公司按授予日股价确定份数。每股 100 美元时，公司会授予 220 万份。如果在确定份数前股价跌到 40 美元，同样的预算就能授予 550 万份。

假设这 550 万份全部归属，公司如数增发新股，期间股数没有其他变动。一位原先持股 $1\%$ 的股东即使一股也没卖，持股比例也会降至约 $0.948\%$。

## 关联

**每股价值中的薪酬成本.**

从[[enterprise-value-bridge|企业价值推算每股价值]]时，对已授予的奖励要考虑归属条件，期权还要考虑行权价。对于未来每年新授的奖励，如果已经像图中那样从自由现金流中扣除了估计的薪酬成本，再按同一批奖励预计新增的股数摊薄每股价值，就把这笔报酬算了两次。

## 补充

### 中国内地 · 预计可归属的份数

按《企业会计准则第 11 号——股份支付》第六条，公司要估计有多少份奖励能满足任职条件。三年的等待期已过一年，按目前预计的 90 份计算，第一年确认的费用为

$$
90\times30\times\tfrac13=900\ \text{美元}.
$$

公司同时增加资本公积。此后如果预计可归属的份数有变，再按新估计调整累计确认的成本。

### 香港 · 服务期内的费用

按 `HKFRS 2` 第 19–20 段，员工能否做满三年影响预计归属的份数。每份奖励仍按授予日的公允价值计量。第一年公司按 90 份确认费用，同时增加权益。

$$
90\times30\times\tfrac13=900\ \text{美元}.
$$

公司在等待期内更新估计，归属日按实际归属的份数调整累计费用。

### 美国 · 预计离职与实际离职

按 `ASC 718-10-35-3`，公司可以预先估计多少份奖励会因离职而失效，也可以等到实际失效时再处理。选定的会计政策要一致用于员工奖励。第一年还没有人离职，两种政策下的费用如下（单位为美元）。

$$
\begin{aligned}
\text{先估计}&:\quad 90\times30/3=900,\\
\text{失效时处理}&:\quad 100\times30/3=1{,}000.
\end{aligned}
$$

按第二种政策，如果员工未做满三年就离职，公司在离职当期冲回此前为这部分奖励确认的费用。

### 国际准则 · 任职条件对归属的影响

按 `IFRS 2` 第 19–20 段，公司要根据员工的留任情况预计最终归属的份数。年末的估计是 90 份，每份仍按授予日的 30 美元计量。第一年确认费用并增加权益，金额为

$$
90\times30\times\tfrac13=900\ \text{美元}.
$$

三年期满，再按实际归属的份数确定累计费用。

### 改为按股价支付现金

如果上市公司约定三年后按届时股价付给员工现金，公司在取得服务时就要确认负债。结算前的每个资产负债表日以及结算日，公司都要按公允价值重新计量这项负债。此时股价变动也会影响薪酬成本。

可对照《企业会计准则第 11 号——股份支付》第十、十二、十三条，`HKFRS 2` 和 `IFRS 2` 第 30 段，以及 `ASC 718-30-35-3`。

### 新增股数与持股比例的计算

新股相当于原股数的多少？交股后，原来的股份还占多少？两个问题用的分母不同。下式以万股计。

$$
\begin{aligned}
\frac{\text{新股数}}{\text{原股数}}&=\frac{550}{10\,000}=5.5\%,\\
\frac{\text{原股数}}{\text{交股后总股数}}&=\frac{10\,000}{10\,550}\approx94.79\%.
\end{aligned}
$$

原先持股 $1\%$ 的股东有 100 万股，交股后的持股比例为

$$
\frac{100}{10\,550}\approx0.948\%.
$$

### 每股自由现金流的时间权重

交股后的持股比例取决于当时的总股数。要算全年每股自由现金流，还得看公司在什么时候增发或[[share-repurchase|回购]]了多少股。如果新股发行后一直到年末都没有回购，年初第一天发行的股份要算一整年，年末最后一天发行的就只算一天。

这里用全年自由现金流除以当年发行在外普通股的加权平均数 $N$。设两者的同比增速分别为 $g_{\mathrm{FCF}}$ 和 $g_N$。若上年自由现金流为正，每股自由现金流的增速为
$$
g_{\mathrm{FCF/share}}=\frac{1+g_{\mathrm{FCF}}}{1+g_N}-1.
$$
当加权平均股数增长快于自由现金流总额时，每股自由现金流就会下降。

### NVIDIA 的回购、代扣税款与股数变动

NVIDIA（`NVDA`）在 2026 财年合并[[cash-flow-statement|现金流量表]]中把 63.86 亿美元的股份支付费用加回净利润。另有两笔支出列入[[financing-cash-flow|筹资活动现金流]]，员工持股计划相关税款为 79.48 亿美元，普通股回购支出为 400.86 亿美元。

要看回购抵消了多少增发，可以查同一份年报的合并股东权益变动表。`NVDA` 全年发行普通股 1.60 亿股，为缴税扣留 0.51 亿股，另回购 2.82 亿股。按亿股计，发行在外的普通股全年净减少
$$
2.82+0.51-1.60=1.73.
$$

# stock-based compensation

A company grants employees restricted stock units (`RSUs`). Each unit entitles the employee to one share after three more years of service. The company starts recognizing the cost as employees provide that service.

If the company issues new shares to settle the awards three years later, shareholders who receive no new shares will own a smaller fraction of the company even if they keep every share. This is [[share-dilution|dilution]].

## Definition

**The first year of service.**

Giving employees shares in return for their services is an equity-settled **share-based payment**. Such awards are a form of **stock-based compensation** (`SBC`).

Suppose the company grants its administrative staff a total of 100 `RSUs` at the start of the year. Each unit has a grant-date fair value of USD 30. No one has left by year-end, but the company expects only 90 units to vest after three years of service. How many units should it use to calculate the first year’s expense?

## Examples

**The cash flow add-back.**

A cloud software company has USD 1 billion in annual revenue and records USD 220 million of compensation expense for equity-settled awards. The expense reduces [[net-income|net income]] without a corresponding cash payment. Under the indirect method, the company adds it back when reconciling net income to [[operating-cash-flow|operating cash flow]].

Suppose the company needs to make new grants every year to retain staff. How should we allow for them in a valuation? The chart first deducts cash [[capex-maintenance-vs-growth|capital expenditures]] from operating cash flow to calculate [[free-cash-flow|free cash flow]] (`FCF`). The second bar uses this year’s expense to estimate the annual cost of new grants and deducts that amount from FCF.

![Operating cash flow of USD 280 million less capital spending of USD 30 million gives free cash flow of USD 250 million, or 25% of revenue. Allowing USD 220 million for recurring grants leaves USD 30 million, or 3% of revenue.](#fig-1)
*Current SBC expense serves as an estimate of the annual cost of new grants. Amounts are in USD millions and percentages are shares of annual revenue.*

The drop from 25% to 3% reflects the cost of future grants assumed in the valuation. The company has made no additional cash payment.

## Properties

**New grants and dilution.**

This year’s expense can relate to awards granted in earlier years. To assess dilution from a new grant, we need to know how many units the company grants and how many shares it ultimately issues.

Suppose the company has 100 million shares outstanding and its budget for a new grant also happens to be USD 220 million. Each unit represents one share, and the company sets the number of units at the grant-date share price. At USD 100 a share, the budget covers 2.2 million units. If the price drops to USD 40 before the company fixes the number of units, the same budget covers 5.5 million.

Suppose all 5.5 million units vest and the company issues a new share for each one. With no other changes, a shareholder who owned $1\%$ and kept every share would now own about $0.948\%$.

## Connections

**Compensation in a per-share valuation.**

When [[enterprise-value-bridge|converting enterprise value to a per-share value]], account for vesting conditions on existing awards and exercise prices on options. For future grants, deducting their estimated cost from free cash flow as in the chart and also modeling the additional shares from those same grants would count the cost twice.

## Supplements

### Mainland China · Expected vesting

Under Article 6 of China’s Accounting Standard for Business Enterprises No. 11, the company estimates how many units will vest. After one year of the three-year service period, the expense for the 90 units expected to vest is

$$
90\times30\times\tfrac13=\mathrm{USD}\ 900.
$$

The company credits capital reserve within equity and adjusts cumulative cost if its estimate of the number of units changes.

### Hong Kong · Expense over the service period

Under `HKFRS 2`, paragraphs 19–20, staff turnover affects the number of units expected to vest. The grant-date fair value per unit stays the same. The company recognizes an expense and an increase in equity for the first year based on 90 units.

$$
90\times30\times\tfrac13=\mathrm{USD}\ 900.
$$

It updates the estimate over the service period and uses the actual number of units on the vesting date.

### United States · Two policies for forfeitures

Under `ASC 718-10-35-3`, a company can estimate forfeitures due to staff departures or account for them when they occur. The policy applies consistently to employee awards. With no departures to date, first-year expense in US dollars depends on that choice.

$$
\begin{aligned}
\text{Estimate}&:\quad 90\times30/3=900,\\
\text{As incurred}&:\quad 100\times30/3=1{,}000.
\end{aligned}
$$

Under the second policy, if an employee leaves before completing three years of service, the company reverses the expense for the forfeited units in the period of departure.

### IFRS · The service condition

Under `IFRS 2`, paragraphs 19–20, the company estimates how many units will vest based on how many employees it expects to stay. At the end of year one it expects 90 units to vest. Each unit still carries its grant-date value of USD 30. The expense and the corresponding increase in equity are

$$
90\times30\times\tfrac13=\mathrm{USD}\ 900.
$$

At the end of year three, cumulative expense reflects the actual number of units that vest.

### A cash payment tied to the share price

Suppose a listed company promises cash based on the share price at the end of the third year. It recognizes a liability as employees provide services and remeasures that liability at fair value at each reporting date and on settlement. Changes in the share price now affect compensation cost.

See China’s ASBE No. 11, Articles 10, 12 and 13, `HKFRS 2` and `IFRS 2`, paragraph 30, and `ASC 718-30-35-3`.

### Share issuance and ownership percentages

Compare the number of new shares with the original shares outstanding. Then measure the original shares as a fraction of the enlarged total. The share counts below are in millions.

$$
\begin{aligned}
\frac{\text{New shares}}{\text{Old shares}}&=\frac{5.5}{100}=5.5\%,\\
\frac{\text{Old shares}}{\text{Total shares}}&=\frac{100}{105.5}\approx94.79\%.
\end{aligned}
$$

An investor who held one million shares now owns

$$
\frac{1}{105.5}\approx0.948\%.
$$

### Weighting shares for annual FCF per share

The ownership calculation uses the share count immediately after settlement. Free cash flow per share for the year also depends on when the company issues or [[share-repurchase|repurchases shares]]. For example, shares issued on the first day and still outstanding at year-end count for the whole year. Shares issued on the last day count for just one day.

Here we divide annual FCF by the weighted average number of common shares outstanding, $N$. Let $g_{\mathrm{FCF}}$ and $g_N$ be their respective year-over-year growth rates. If last year’s FCF was positive, the growth rate of FCF per share is
$$
g_{\mathrm{FCF/share}}=\frac{1+g_{\mathrm{FCF}}}{1+g_N}-1.
$$
When the average share count grows faster than total FCF, FCF per share falls.

### NVIDIA’s repurchases, tax withholding and share count

In its fiscal 2026 consolidated [[cash-flow-statement|statement of cash flows]], NVIDIA (`NVDA`) added back USD 6.386 billion of SBC expense in reconciling net income to operating cash flow. It reported two separate [[financing-cash-flow|financing outflows]], USD 7.948 billion for employee stock plan taxes and USD 40.086 billion for common stock repurchases.

To see how far buybacks offset issuance, turn to the consolidated statement of shareholders’ equity in the same filing. `NVDA` issued 160 million common shares, withheld 51 million shares for taxes and repurchased 282 million. The net decrease in shares outstanding, in millions, was
$$
282+51-160=173.
$$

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

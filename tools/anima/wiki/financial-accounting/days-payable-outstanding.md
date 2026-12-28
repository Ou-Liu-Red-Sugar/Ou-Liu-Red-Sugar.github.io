+++
order = 46
catalog_order = 605
related = ["accounts-payable", "working-capital", "negative-working-capital", "cost-of-goods-sold", "inventory", "days-inventory-outstanding", "days-sales-outstanding", "operating-cash-flow", "net-debt", "cross-company-triangulation"]
aliases = ["DPO", "平均付款期", "应付周转天数"]
keywords = ["赊购净额", "应付账款周转率", "payables payment period", "trade payables turnover", "供应商融资", "supply chain finance"]
passages = [
  { url = "/zh/notebook/revenue-collections-working-capital/#nb-e02-text-days-rule", order = 268 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/revenue-collections-working-capital/"
zh = "NB-E02 · 收入、回款与营运资本"
en = "NB-E02 · Revenue, Collections and Working Capital"

[[references]]
author = "ACCA"
title = "Ratio analysis"
url = "https://www.accaglobal.com/africa/en/student/exam-support-resources/fundamentals-exams-study-resources/f2/technical-articles/ratio-analysis.html"
lang = "en"
locators = [{ locator = "Activity (efficiency) ratios, payables payment period and cost of sales as a proxy for credit purchases" }]

[[references]]
author = "CFA Institute"
title = "Financial Ratio List"
url = "https://www.cfainstitute.org/sites/default/files/-/media/documents/support/programs/cfa/cfa_program_level_ii_financial_ratio_list.pdf"
lang = "en"
locators = [{ locator = "Items 5–11, average trade payables, purchases and cash conversion cycle", page = 1 }]

[[references]]
author = "Coca-Cola Consolidated, Inc."
title = "Form 10-Q, quarter ended October 2, 2026"
url = "https://www.sec.gov/Archives/edgar/data/317540/000162828026070175/coke-20261002.htm"
lang = "en"
locators = [{ locator = "Condensed consolidated balance sheets, accounts payable, trade and amounts due to The Coca-Cola Company" }, { locator = "Condensed consolidated statements of cash flows, non-cash investing and financing activities" }, { locator = "Note 2, Related Party Transactions, payments to The Coca-Cola Company" }, { locator = "Note 12, Supply Chain Finance Program, invoice selection, timing, obligations, classification and cash flows" }, { locator = "Item 2, p. 41, payment term extensions and supply chain finance" }, { locator = "Item 2, Cash Flows from Investing Activities, accrued additions to property, plant and equipment at October 2, 2026 and September 26, 2025" }]

[[references]]
author = "Coca-Cola Consolidated, Inc."
title = "Form 10-K, year ended December 31, 2025"
url = "https://www.sec.gov/Archives/edgar/data/317540/000162828026009057/coke-20251231.htm"
lang = "en"
locators = [{ locator = "Note 24, Supplemental Disclosures of Cash Flow Information, non-cash additions to property, plant and equipment" }, { locator = "Item 7, Cash Flows from Investing Activities, amounts accrued in trade payables at December 31, 2025 and 2024" }]

[[references]]
author = "FASB"
title = "ASU 2022-04 · Disclosure of Supplier Finance Program Obligations"
url = "https://asc.fasb.org/layoutComponents/getPdf?fileName=GUID-239AFA69-C6A3-4BBD-8840-E8BEADB069F5.pdf&isSitesBucket=false"
lang = "en"
locators = [{ locator = "Summary, scope of changes and interim disclosure", page = 8 }, { locator = "ASC 405-50-50-4, outstanding confirmed obligations at the end of an interim reporting period", page = 14 }, { locator = "ASC 405-50-65-1, effective dates", page = 16 }, { locator = "BC32, early payments to suppliers and outstanding confirmed amounts", page = 27 }]
+++

# 应付账款周转天数

2 月 8 日，五金店验收了一批赊购的灯泡，货款共 1,600 元。店主 2 月 10 日先付了 1,200 元，余下的 400 元在 3 月 10 日按期付清。

只看这款灯泡，不计税费和运费。店主平均欠了几天货款？如果知道 2 月的赊购额，却只能查到月初和月末的应付账款余额，算出来的天数还一样吗？

## 定义

**应付余额折合的赊购天数.**

五金店验收灯泡时就欠了供应商 1,600 元。店主每付一笔，账上的[[accounts-payable|应付账款]]就减少相应的金额。按本文的算法，**应付账款周转天数**（days payable outstanding，DPO）表示平均应付账款余额相当于多少天的赊购额。

设报告期有 $T$ 天，平均应付账款余额为 $\bar A$，同一采购范围内的当期赊购净额为 $P>0$。日均赊购额为 $P/T$，于是

$$
\mathrm{DPO}=\frac{\bar A}{P/T}.
$$

财报里通常能查到期初和期末的余额，可以用两者的平均数估计 $\bar A$。如果赊购和付款比较均匀，账期也比较稳定，这样算出的 DPO 可以用来估计买方从赊购到付款平均要过多少天。

## 例子

**一笔赊购，两次付款.**

这一年 2 月有 28 天。两笔钱都从 2 月 8 日验收当天算起，分别算到各自付款的前一天。

![五金店 2 月 8 日赊购灯泡，2 天后的 2 月 10 日付 1,200 元，30 天后的 3 月 10 日付 400 元。](#fig-1)
*先付的 1,200 元占货款的四分之三。只有余下的四分之一欠足了 30 天。*

两笔款项的金额不同，按各自占总货款的比例加权，实际平均付款期为

$$
\frac{3}{4}\times2+\frac{1}{4}\times30=9\text{ 天}.
$$

再看 2 月的账。上批灯泡的货款已付清，月初应付账款为零。2 月只赊购了这一批，月底还欠 400 元。按月初和月末余额估算，平均应付账款为 200 元。这样算出的 2 月 DPO 为

$$
\frac{200}{1{,}600/28}=3.5\text{ 天}.
$$

月初和月末的余额都没有反映出店主在 2 月 8 日和 9 日还欠着 1,600 元。改用 2 月每天的日终余额，DPO 就变成了 6.75 天。为什么还不到 9 天？因为 400 元尾款是在 3 月 10 日付清的，只看 2 月的账，仍会漏掉 3 月前 9 天。

## 性质

**赊购额与销售成本.**

这笔赊购的金额可以从五金店的进货记录里查到。企业的年报却往往没有单列赊购额，能不能用[[cost-of-goods-sold|销售成本]]代替？

还是看这款灯泡。2 月按先进先出法结转的销售成本为 1,320 元，月末[[inventory|存货]]的账面价值比月初增加了 280 元。假设存货只因购销而变动，进货又全是赊购，那么当月赊购额为

$$
1{,}320+280=1{,}600\text{ 元}.
$$

直接用销售成本代替赊购额，仍用 200 元作平均应付账款，得到

$$
\frac{200}{1{,}320/28}\approx4.24\text{ 天}.
$$

同样取月初和月末的余额，按销售成本算出的天数比按赊购额算出的 3.5 天长。月末留在存货里的成本比月初多了 280 元，销售成本就比赊购额少了 280 元，分母也随之变小。反过来，在同样的假设下，如果存货账面价值减少，按销售成本算出的天数就会更短。

## 关联

**供应商收款日与买方付款日.**

要核实买方究竟哪天付了款，能直接看供应商的收款日吗？如果供应商把应收款卖给金融机构，买方还没付款，供应商就可能已经收到了钱。

Coca-Cola Consolidated（`COKE`）在 2026 年三季报附注 12 中说明，参加供应链融资计划的供应商可以逐张发票决定是否转让相应的应收款。如果愿意接受折价，供应商可以和金融机构商定提前收款。`COKE` 与大多数供应商约定的账期是 90 天。供应商参加计划，并不改变 `COKE` 应付的金额和约定的付款日。

同一份季报的管理层讨论还提到，`COKE` 近年曾与供应商另行协商，延长付款期限。要判断一笔货款有没有逾期，先查双方最后约定的到期日和付款条件，再核对银行记录。例如，双方若约定以收款方到账为准，就得查实际到账日，只看买方账户的扣款日还不够。

## 补充

### 按两个月的每日余额复算

只看这款灯泡，五金店 2 月初没有欠款，2 月 8 日赊购了一批，直到 3 月底都没有再赊购。按日终余额统计，验收当天就把货款计入应付账款，付款当天扣除已付的金额。

2 月 8 日和 9 日每天欠 1,600 元。10 日付了 1,200 元，从这天起到 28 日每天欠 400 元。把 2 月的日终余额加起来，单位为元·天。

$$
1{,}600\times2+400\times19=10{,}800.
$$

日均应付余额和日均赊购额都按 28 天计算，所以 2 月的 DPO 为

$$
\frac{10{,}800/28}{1{,}600/28}=6.75\text{ 天}.
$$

3 月 1 日至 9 日每天还欠 400 元，10 日付清。3 月的日终余额合计 $400\times9=3{,}600$ 元·天。把两个月的 59 天合在一起算，DPO 为

$$
\frac{(10{,}800+3{,}600)/59}{1{,}600/59}=9\text{ 天}.
$$

这两个月涵盖了整笔货款从验收到付清的全部时间，按每日余额折算的天数恰好等于实际平均付款期。若单看 3 月，店主虽付了 400 元，赊购额却为零，因而算不出当月的 DPO。

### 五金店的存货数量和金额

2 月初，店里的 100 只灯泡每只成本 10 元。2 月 8 日新进 100 只，每只成本 16 元。新货到店后共卖掉 120 只。按先进先出法，月末结存的 80 只每只计价 16 元，存货账面价值的变动为

$$
80\times16-100\times10=280\text{ 元}.
$$

货架上少了 20 只，存货账面价值却多了 280 元。算[[days-inventory-outstanding|存货周转天数]]时，分母取日均销售成本。算 DPO 时，分母取日均赊购额。月底还欠的 400 元只能说明还有多少货款没付，不能据此判断哪些灯泡还没卖掉。

### 工厂的材料款

要估计工厂赊购原料后平均过多少天付款，就用应付原料款的平均余额除以日均原料赊购额。现款购入的原料不计入赊购额，赊购设备欠下的款项也不计入应付原料款。

工厂的销售成本还可能包括人工、折旧和以前采购的材料。如果当期销售成本高于原料赊购额，在平均应付原料款相同的情况下，按销售成本算出的天数就比按原料赊购额算出的短。

### 贸易应付款里的固定资产购置款

要估算 `COKE` 在 2026 年前三季度支付原料款平均用了多少天，先看资产负债表中的 `Accounts payable, trade`。这行还包括购建固定资产尚未支付的款项。

期初取 2025 年 12 月 31 日的余额，未付的固定资产购置款见 2025 年年报附注 24。期末取 2026 年 10 月 2 日的余额，未付款见三季报现金流量表下方的非现金交易。按这个顺序分别扣除两笔购置款，金额以千美元计。

$$
\begin{aligned}
359{,}107-33{,}237&=325{,}870,\\
430{,}515-22{,}826&=407{,}689.
\end{aligned}
$$

三季报同一栏还列有上年同期的 23,970。那是 2025 年 9 月 26 日的数，不能拿来算 2026 年的期初余额。

扣完以后，剩下的款项也未必都是原料款。资产负债表另列了应付 The Coca-Cola Company 的款项。三季报附注 2 显示，`COKE` 付给这家公司的钱既有浓缩液和糖浆的货款，也有成品采购款和营销费用。实际付了哪些款，不能直接说明期末还欠哪些款。要算原料款的 DPO，还得查清两行里各有多少是应付原料款，以及当期相应的赊购额。

### 融资计划中确认未付的款项

截至 2026 年 10 月 2 日，`COKE` 在供应链融资计划下已向金融机构确认、尚未结清的款项为 9,300 万美元。`COKE` 将这笔余额计入贸易应付款，把相关付款列为[[operating-cash-flow|经营活动现金流出]]。

美国会计准则 `ASC 405-50-50-4` 要求披露的是买方确认后仍未结清的期末余额。单看这笔余额，无法知道供应商已经提前收到了多少钱。估算 DPO 时，要看这些款项对应哪类采购，不能只因供应商参加了计划就扣掉全部 9,300 万美元。估值时是否把某项融资算入[[net-debt|净负债]]，则要另看买方承担的付款义务。

### 延长账期和逾期付款

假设某零售商的 DPO 从 45 天增至 85 天。若合同仍约定 30 天到期，零售商也不再享受以往常用的早付折扣，可以查逾期未付的金额有没有同时上升，再核对期后付款和可动用的资金。

也可能是双方延长了账期，零售商按新约定准时付款。只要存货和应收账款的周转天数不变，DPO 延长就会缩短[[working-capital|现金周转周期]]。如果这家零售商只和部分供应商改了条款，其他供应商的[[days-sales-outstanding|应收账款周转天数]]就未必跟着变。

# days payable outstanding

On February 8 a hardware store accepted a shipment of light bulbs it had bought on credit for CNY 1,600. It paid CNY 1,200 on February 10 and the remaining CNY 400 on March 10, the agreed due date.

Consider just this model of bulb and ignore taxes and freight. How long did the store take to pay, on average? Would we get the same answer if we knew its February credit purchases but had only the opening and closing balances of trade payables for that month?

## Definition

**Trade payables in days of credit purchases.**

Once it accepted the bulbs, the store owed its supplier CNY 1,600. Each payment reduced that [[accounts-payable|trade payable]]. In this entry, **days payable outstanding** (DPO) expresses average trade payables in days of credit purchases.

For a period of $T$ days, let $\bar A$ denote average trade payables and $P>0$ net credit purchases for the same category of goods. Average daily credit purchases are $P/T$, so

$$
\mathrm{DPO}=\frac{\bar A}{P/T}.
$$

Financial statements usually give us the opening and closing balances. We can use their average to estimate $\bar A$. When credit purchases and payments are fairly steady and terms are stable, the resulting DPO can give a reasonable estimate of the average time from purchase to payment.

## Examples

**One purchase, two payments.**

February had 28 days that year. For each payment, count the days from February 8, when the store accepted the bulbs, through the day before payment.

![The store bought the bulbs on credit on February 8. It paid CNY 1,200 on February 10, two days later, and CNY 400 on March 10, 30 days after delivery.](#fig-1)
*The store paid three quarters of the purchase price after two days. Only a quarter remained outstanding for the full 30 days.*

Weighting the two intervals by the amounts paid gives the actual average time to payment.

$$
\frac{3}{4}\times2+\frac{1}{4}\times30=9\text{ days}.
$$

At the start of February the store owed nothing for this model. It made just the one credit purchase that month and owed CNY 400 at month-end. Averaging those two balances gives CNY 200, so our estimate of February DPO is

$$
\frac{200}{1{,}600/28}=3.5\text{ days}.
$$

Neither balance captures the full CNY 1,600 the store owed on February 8 and 9. Using daily closing balances for February gives 6.75 days. Why is that still short of 9 days? The store paid the last CNY 400 on March 10, so February’s figures miss the first nine days of March.

## Properties

**Credit purchases and cost of goods sold.**

The store’s purchasing records tell us how much it bought on credit. Annual reports often give no separate figure for credit purchases. Can we use [[cost-of-goods-sold|cost of goods sold]] instead?

For this model of bulb, February cost of goods sold was CNY 1,320 under first in, first out (FIFO). The carrying amount of [[inventory]] rose by CNY 280. If purchases and sales were the only changes to inventory and all purchases were on credit, February credit purchases came to

$$
1{,}320+280=1{,}600\text{ yuan}.
$$

Keeping average payables at CNY 200 but substituting cost of goods sold for credit purchases gives

$$
\frac{200}{1{,}320/28}\approx4.24\text{ days}.
$$

This exceeds the 3.5 days we estimated using the same balances and credit purchases. Because inventory rose by CNY 280, cost of goods sold was CNY 280 below credit purchases, giving a smaller denominator. Under the same assumptions, a fall in inventory value would make the estimate based on cost of goods sold lower than the one based on credit purchases.

## Connections

**Supplier receipts and buyer payments.**

Can we tell when the buyer paid by checking when the supplier received the money? A supplier that sells its receivable to a financial institution may receive cash well before the buyer pays.

In Note 12 of its third-quarter 2026 report, Coca-Cola Consolidated (`COKE`) says that suppliers in its supply chain finance program decide invoice by invoice whether to sell a receivable. They can accept a discount in exchange for early payment from the financial institution. Most suppliers have 90-day terms. Participation leaves the amount `COKE` owes and the scheduled payment date unchanged.

Management also reports that `COKE` has separately negotiated longer payment terms in recent years. To check for a late payment, first establish the agreed due date and what counts as payment under the terms in force. Then check the bank records. If the contract requires the funds to reach the recipient’s account by the due date, check when the funds arrived. The debit date on the buyer’s statement alone cannot settle the question.

## Supplements

### Reconstructing the payment period from daily balances

For this model of bulb, the store owed nothing at the start of February. Its only credit purchase in February and March was the shipment it accepted on February 8. To find the closing balance each day, include the purchase on the day of acceptance and deduct each payment on the day it was made.

The store owed CNY 1,600 on February 8 and 9. It paid CNY 1,200 on February 10, leaving CNY 400 outstanding from that day through February 28. Summing the daily closing balances for February gives, in yuan-days,

$$
1{,}600\times2+400\times19=10{,}800.
$$

Average payables and average daily credit purchases both cover 28 days, so DPO for February is

$$
\frac{10{,}800/28}{1{,}600/28}=6.75\text{ days}.
$$

The store still owed CNY 400 from March 1 through 9 and paid it on March 10. That adds $400\times9=3{,}600$ yuan-days. For the full 59 days of February and March, DPO is

$$
\frac{(10{,}800+3{,}600)/59}{1{,}600/59}=9\text{ days}.
$$

The two months cover every day each amount was outstanding, so the result matches the actual average time to payment. In March alone, the store paid CNY 400 but made no credit purchases of this model. DPO for March is therefore undefined.

### Fewer bulbs, higher inventory value

The store started February with 100 bulbs at CNY 10 each and bought 100 more on February 8 at CNY 16 each. It sold 120 after the new batch arrived. Under FIFO, the 80 bulbs left at month-end carried a cost of CNY 16 each. The change in inventory value was

$$
80\times16-100\times10=280\text{ yuan}.
$$

The store held 20 fewer bulbs, yet the carrying amount rose by CNY 280. The denominator for [[days-inventory-outstanding|days inventory outstanding]] is average daily cost of goods sold. For DPO it is average daily credit purchases. The CNY 400 outstanding tells us how much of the purchase price remained unpaid. It cannot tell us which bulbs remained unsold.

### A manufacturer's materials suppliers

To estimate how long a manufacturer takes to pay for raw materials, divide average payables for those materials by average daily purchases of raw materials on credit. Exclude cash purchases from the denominator and amounts owed for equipment from the numerator.

Cost of goods sold may include labor, depreciation and materials bought in earlier periods. Suppose it exceeds the cost of raw materials bought on credit this period. For the same average balance due on materials, using cost of goods sold gives fewer days than using credit purchases of materials.

### Capital purchases in trade payables

Suppose we want to estimate how long `COKE` took to pay for raw materials in the first three quarters of 2026. Its `Accounts payable, trade` line includes amounts owed for property, plant and equipment.

For the opening balance on December 31, 2025, use the unpaid amount in Note 24 of the 2025 annual report. For the closing balance on October 2, 2026, use the noncash investing disclosure below the quarterly cash flow statement. Deducting these amounts from trade payables gives the following opening and closing balances, in thousands of US dollars.

$$
\begin{aligned}
359{,}107-33{,}237&=325{,}870,\\
430{,}515-22{,}826&=407{,}689.
\end{aligned}
$$

The comparative amount of 23,970 in the quarterly report is for September 26, 2025. It does not belong in the opening balance for 2026.

The remaining balances may still include items other than raw materials. The balance sheet also shows payables to The Coca-Cola Company separately. Note 2 of the quarterly report lists payments for concentrate and syrup, finished goods and marketing programs. The mix of payments need not match the mix of outstanding balances. We still need to identify how much of each line covers raw materials and the value of the corresponding credit purchases for the period.

### Outstanding confirmed obligations

At October 2, 2026, `COKE` had USD 93 million in outstanding obligations it had confirmed to the financial institution under its supply chain finance program. It included them in trade payables and classified the related payments as [[operating-cash-flow|operating cash outflows]].

US GAAP (`ASC 405-50-50-4`) requires disclosure of confirmed obligations still outstanding at the end of the interim period. That balance does not tell us how much suppliers have collected early. When estimating DPO, check which purchases the balance covers before excluding any of the USD 93 million. Whether an analyst includes a financing obligation in [[net-debt|net debt]] for valuation depends on the buyer’s payment obligations.

### Longer terms and late payments

Suppose a retailer’s DPO rises from 45 to 85 days. If payments are still due in 30 days and the retailer has stopped taking its usual early payment discounts, check whether past-due amounts also rose, what the retailer paid after period-end and how much liquidity it had available.

The parties may instead have agreed on a later due date, with the buyer paying on time under the new terms. A longer DPO shortens the [[working-capital|cash conversion cycle]] if inventory and collection days stay the same. If the retailer renegotiates with only some suppliers, other suppliers’ [[days-sales-outstanding|days sales outstanding]] need not change.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={inner sep=0pt,font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (0,0) {2 月 8 日验收};
  \node[anchor=east] at (6.30,0) {货款 $1{,}600$ 元};
  \draw[black!40,dashed] (0.15,-0.36)--(0.15,-3.48);
  \node[anchor=west] at (0.47,-0.85) {$1{,}200$ 元};
  \node[anchor=east] at (6.30,-0.85) {2 月 10 日付};
  \draw[sea,line width=1.6pt] (0.15,-1.54)--(0.55,-1.54);
  \fill[sea] (0.15,-1.54) circle (0.070);
  \fill[sea] (0.55,-1.54) circle (0.070);
  \node[anchor=west,sea] at (0.79,-1.54) {$2$ 天};
  \node[anchor=west] at (0.47,-2.38) {$400$ 元};
  \node[anchor=east] at (6.30,-2.38) {3 月 10 日付};
  \draw[rust,line width=1.6pt] (0.15,-3.06)--(6.15,-3.06);
  \fill[rust] (0.15,-3.06) circle (0.070);
  \fill[rust] (6.15,-3.06) circle (0.070);
  \node[rust] at (3.15,-3.48) {$30$ 天};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={inner sep=0pt,font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (0,0) {Received Feb 8};
  \node[anchor=east] at (6.30,0) {CNY $1{,}600$};
  \draw[black!40,dashed] (0.15,-0.36)--(0.15,-3.48);
  \node[anchor=west] at (0.47,-0.85) {CNY $1{,}200$};
  \node[anchor=east] at (6.30,-0.85) {Paid Feb 10};
  \draw[sea,line width=1.6pt] (0.15,-1.54)--(0.55,-1.54);
  \fill[sea] (0.15,-1.54) circle (0.070);
  \fill[sea] (0.55,-1.54) circle (0.070);
  \node[anchor=west,sea] at (0.79,-1.54) {$2$ days};
  \node[anchor=west] at (0.47,-2.38) {CNY $400$};
  \node[anchor=east] at (6.30,-2.38) {Paid Mar 10};
  \draw[rust,line width=1.6pt] (0.15,-3.06)--(6.15,-3.06);
  \fill[rust] (0.15,-3.06) circle (0.070);
  \fill[rust] (6.15,-3.06) circle (0.070);
  \node[rust] at (3.15,-3.48) {$30$ days};
\end{tikzpicture}
```

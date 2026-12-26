+++
order = 30
catalog_order = 589
related = ["cash-flow-statement", "share-repurchase", "dividend-yield", "capital-allocation", "net-debt", "operating-cash-flow", "investing-cash-flow", "stock-based-compensation", "accounts-payable"]
aliases = ["融资现金流", "筹资现金流", "筹资活动产生的现金流量净额", "CFF", "cash flow from financing activities"]
passages = [
  { url = "/zh/notebook/three-financial-statements/#nb-e01-cash-flows", order = 312 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/three-financial-statements/"
zh = "NB-E01 · 三张财报与经营活动"
en = "NB-E01 · Three Statements and Operations"

[[references]]
author = "财政部"
title = "企业会计准则第 31 号——现金流量表"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46250.htm"
lang = "zh"
locators = [{ locator = "第十四、十五、十八条" }]

[[references]]
author = "FASB"
title = "ASU 2016-09, Improvements to Employee Share-Based Payment Accounting"
url = "https://storage.fasb.org/ASU%202016-09.pdf"
lang = "en"
locators = [{ locator = "ASC 230-10-45-14 and 45-15(a)–(b)", page = 94 }]

[[references]]
author = "Apple Inc."
title = "Form 10-K, year ended September 27, 2025"
url = "https://www.sec.gov/Archives/edgar/data/320193/000032019325000079/aapl-20250927.htm"
lang = "en"
locators = [{ locator = "pp. 32–33, shareholders’ equity and cash flows, pp. 43–45, Notes 9 and 11" }]

[[references]]
author = "FASB staff"
title = "Interest Method, Private Company Council meeting, September 26, 2025"
url = "https://storage.fasb.org/PCC%20Topic%204%20Public%20Meeting%20Interest%20Method%20Memo%2020250926.pdf"
lang = "en"
locators = [{ locator = "Quotation of ASC 230-10-45-17(d)", page = 9 }]

[[references]]
author = "FASB"
title = "ASU 2016-02, Leases, Section A"
url = "https://storage.fasb.org/ASU%202016-02_Section%20A.pdf"
lang = "en"
locators = [{ locator = "ASC 842-20-45-5", page = 114 }]

[[references]]
author = "IFRS Foundation"
title = "IFRS 16 Leases"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases/"
lang = "en"
locators = [{ locator = "Paragraphs 22 and 50" }]

[[references]]
author = "IFRS Interpretations Committee"
title = "Supply Chain Financing Arrangements—Reverse Factoring, December 2020"
url = "https://www.ifrs.org/content/dam/ifrs/supporting-implementation/agenda-decisions/2020/supply-chain-financing-arrangements-reverse-factoring-december-2020.pdf"
lang = "en"
locators = [{ locator = "pp. 1–2, recognition, presentation and cash flows", page = 2 }]

[[references]]
author = "IFRS Foundation"
title = "IASB increases transparency of companies’ supplier finance"
url = "https://www.ifrs.org/news-and-events/news/2023/05/iasb-increases-transparency-of-companies-supplier-finance/"
lang = "en"
locators = [{ locator = "Disclosures and effective date of the amendments to IAS 7 and IFRS 7" }]

[[references]]
author = "IFRS Foundation"
title = "Investor Perspectives — Supplier finance, new disclosure requirements to aid investors"
url = "https://www.ifrs.org/content/dam/ifrs/project/supplier-finance-arrangements/ip-iasb-sfa-ias7-ifrs7-2023.pdf"
lang = "en"
locators = [{ locator = "pp. 2–3, payment terms and noncash changes", page = 2 }]

[[references]]
author = "IFRS Community"
title = "Statement of Cash Flows (IAS 7)"
url = "https://ifrscommunity.com/knowledge-base/ias-7-statement-of-cash-flows/"
lang = "en"
locators = [{ locator = "Financing activities and supplier finance arrangements" }]
+++

# 筹资活动现金流

一家管网公司今年的经营现金净流入不够支付更换旧管道的工程款。公司还得偿还一笔到期贷款，董事会也打算照常派息。要让年末现金余额与年初持平，公司得另外筹钱。

假设公司只靠借款补足缺口。[[cash-flow-statement|现金流量表]]上的筹资活动现金净流入就是今年要借的钱吗？还本和派息也列在筹资活动里，扣掉这两笔付款后才得到净流入。

## 定义

**筹资活动现金流**是企业筹集和偿还债务资金、与所有者进行资本交易等活动产生的现金收支。借款和发行股票都能带来现金。借款增加还款义务，发行股票则可能[[share-dilution|稀释原股东的持股比例]]。归还借款本金和[[share-repurchase|回购股份]]都会产生现金流出。

报告期内筹资活动的现金流入减去现金流出，就是**筹资活动产生的现金流量净额**。本文用 CFF（cash flow from financing activities）表示这项净额。

## 例子

**为更换管道筹款.** 这家管网公司按美国会计准则编报。假设全年[[operating-cash-flow|经营活动现金流量净额]]（operating cash flow，OCF）为 300，已扣除实际支付的普通借款利息。更换管道要付 340，全部是[[capex-maintenance-vs-growth|维持性资本开支]]，也是全年仅有的[[investing-cash-flow|投资活动现金流]]。金额以 M 美元计。

按经营现金净流入扣除资本开支的口径，[[free-cash-flow|自由现金流]]（free cash flow，FCF）为

$$
\mathrm{FCF}=300-340=-40.
$$

公司打算派息 160，还要偿还贷款本金 60。假设除了借款再没有其他现金收付，也没有汇率变动。要让期末现金与期初持平，公司付完股利、还清到期本金后还得剩下 40 来弥补工程款的缺口。

$$
\begin{aligned}
\text{借款净流入}&=40+160=200,\\
\text{本年借入额}&=200+60=260.
\end{aligned}
$$

如果今年暂停派息，其他收支不变，公司仍须借入 100 才能维持现金余额。其中 40 用来弥补更新支出的缺口，60 用来偿还到期贷款。

**宣告与支付.** 在管网公司的预算中，160 指本年要付出去的钱。核对上市公司的[[capital-allocation|资本配置]]时，也要区分股利的宣告额和实付额。Apple（`AAPL`）2025 财年 `10-K` 第 32 页列出的股利及股利等价物宣告额为 15,413 M 美元。第 33 页的合并现金流量表取当年实付额 15,421 M 美元。下表金额以 M 美元计，负数表示流出。

$$
\begin{array}{lr}
\text{代员工缴纳的税款}&-5{,}960\\
\text{股利及股利等价物}&-15{,}421\\
\text{回购普通股}&-90{,}711\\
\text{发行债券净收款}&4{,}481\\
\text{偿还债券本金}&-10{,}932\\
\text{商业票据净偿还额}&-2{,}032\\
\text{其他}&-111\\ \hline
\mathrm{CFF}&-120{,}686
\end{array}
$$

为什么第一行的税款也算筹资活动？据年报附注 11，AAPL 当年归属的限制性股票单位大多采用净额结算。公司扣下一部分本该交付给员工的股份，代员工向税务机关缴纳相应税款。美国 `ASC 230` 将这种[[stock-based-compensation|股份支付]]净额结算中的代缴款视作购回本公司权益工具的支出。表中已单列这笔付款，核对普通股回购时不能再加一次。

再看商业票据这一行。即使全年净偿还，公司也可能在年内发行了新票据。附注 9 显示，期限不超过 90 天的商业票据净偿还 5,820。期限更长的商业票据则新发 5,836、偿还 2,048。两组合计才是表中的净偿还额。

$$
-5{,}820+5{,}836-2{,}048=-2{,}032.
$$

AAPL 当年从经营活动和投资活动取得的现金净流入，合计超过筹资活动的现金净流出。把三项净额相加，正好得到年报列出的现金、现金等价物和相应受限款项的增加额。

$$
111{,}482+15{,}195-120{,}686=5{,}991.
$$

## 性质

**债务变动与现金收付.** 债转股时，企业无需付现就能减少债务。承租人以承担[[lease-accounting|租赁负债]]为代价取得使用权资产，也可以在没有现金流入的情况下增加负债。要解释[[net-debt|净负债]]的变化，除了查看借款、还本和现金余额，还得核对这些非现金交易。

**反向保理.** 买方赊购原料，金融机构先付钱给供应商，买方到期再向金融机构付款。若金融机构付款时买方没有现金收付，买方不会因此在当天列出一笔借款流入和一笔购货流出。

等到买方实际付款，付的是货款还是借款本金？按国际财务报告准则，先依 `IFRS 9` 判断是否应终止确认原[[accounts-payable|应付账款]]，再看付款时清偿的债务是什么性质。若这笔贸易应付款仍属于日常经营的[[working-capital|营运资本]]，清偿列为经营活动。若已形成借款，偿还本金列为筹资活动。判断时，既要比较安排前后的付款条件，也要查买方是否额外提供了担保。单凭账期延长还不能断定买方借了款。

## 关联

**现金预算.** 用 $C_0$ 表示期初现金及现金等价物余额，$C_1^*$ 表示期末目标余额。预计的经营和投资活动现金流量净额分别为 OCF 和 ICF（investing cash flow），汇率变动对现金及现金等价物的影响额为 $X$。为达到目标，所需的筹资净额为

$$
\begin{aligned}
\mathrm{CFF}^*={}&C_1^*-C_0\\
&-\mathrm{OCF}-\mathrm{ICF}-X.
\end{aligned}
$$

若管网公司打算照常派息，年末还想比年初多留 30 M 美元，其他收支不变，全年该借多少钱？本例的投资现金流量净额为负，代入时要保留负号。金额以 M 美元计。

$$
\begin{aligned}
\mathrm{CFF}^*&=30-300-(-340)=70,\\
\text{本年借入额}&=70+160+60=290.
\end{aligned}
$$

全年借款需求增加了 30。即使银行核定的授信额度足够，公司也要核对可提款日期，确认在还本和支付工程款之前能拿到钱。实际借款额或利率变化时，利息预算也要随之调整。

## 补充

### 美国准则下的几项筹资收支

假设公司只有以下六类收支。$B$ 为不含租赁的借款净流入，$I$ 为发行股份和员工行权收到的现金净额，$D$ 为实付股利，$R$ 为回购付款，$L$ 为融资租赁本金付款，$T$ 为股权奖励净额结算时向税务机关代缴的税款。$R$ 不含 $T$，各项支出取正数。

$$
\mathrm{CFF}=B+I-D-R-L-T.
$$

按美国 `ASC 230`，普通借款按期支付的利息通常列入经营活动。按中国《企业会计准则第 31 号》，一般工商企业偿付这类利息列入筹资活动。

按美国 `ASC 842`，承租人支付的经营租赁租金通常列入经营活动，融资租赁本金付款列入筹资活动。按 `IFRS 16`，承租人偿还租赁负债本金列入筹资活动。

### 供应商融资安排的披露

`IAS 7` 和 `IFRS 7` 关于供应商融资安排的披露修订自 2024 年 1 月 1 日或以后开始的年度报告期间生效。可以在附注里查相关负债的账面金额和列报项目、供应商已从融资方收到款项的部分及相关负债的非现金变动。比较付款期限时，取安排内的负债和安排外可比的贸易应付款，分别查看到期日范围。

# financing cash flow

A pipeline operator's cash from operations falls short of the cost of replacing worn pipes. The company also has a loan coming due, and the board plans to maintain the dividend. To keep its year-end cash balance level with its opening balance, the company needs to raise money.

Suppose borrowing is its only source of new funding. Does the net financing inflow on the [[cash-flow-statement|statement of cash flows]] tell us how much it has to borrow? That figure is what remains of loan proceeds after principal repayments and dividends.

## Definition

**Financing cash flows** arise from borrowing, repaying debt and capital transactions with owners. A loan and a share issue can both bring in cash. The loan creates a repayment obligation, while the share issue can [[share-dilution|dilute existing shareholders' ownership]]. Principal repayments and [[share-repurchase|share repurchases]] both use cash.

Financing receipts less financing payments for the period give **net cash from financing activities**, denoted here by CFF (cash flow from financing activities).

## Examples

**Funding the pipeline replacement.** The operator reports under US GAAP. Suppose annual [[operating-cash-flow|operating cash flow (OCF)]] is 300 after interest paid on ordinary loans. Replacing the pipes costs 340. It is all [[capex-maintenance-vs-growth|maintenance capital spending]] and is the only [[investing-cash-flow|investing cash flow]] of the year. Amounts are in USD millions.

Measuring [[free-cash-flow|free cash flow (FCF)]] as operating cash flow less capital expenditures gives

$$
\mathrm{FCF}=300-340=-40.
$$

The operator plans to pay dividends of 160 and needs to repay 60 in principal. Assume borrowing is the only other cash flow and exchange rates have no effect. Keeping cash unchanged requires a net financing inflow of 40. The company needs that much left over after paying dividends and repaying the loan.

$$
\begin{aligned}
\text{Net borrowing}&=40+160=200,\\
\text{New borrowing}&=200+60=260.
\end{aligned}
$$

Even with dividends suspended and other payments unchanged, the operator needs to borrow 100 to maintain its cash balance. Of this, 40 covers the shortfall on pipe replacement and 60 refinances the maturing loan.

**Dividends declared and paid.** The operator budgeted 160 for dividends payable in cash this year. When assessing a public company's [[capital-allocation|capital allocation]], distinguish the amount declared from cash paid. Apple (`AAPL`) declared USD 15,413 million in dividends and dividend equivalents, as shown on page 32 of its fiscal 2025 Form 10-K. The consolidated cash flow statement on page 33 reports the USD 15,421 million actually paid. The following figures are in USD millions, with outflows shown as negative.

$$
\begin{array}{lr}
\text{Employee taxes remitted}&-5{,}960\\
\text{Dividends and equivalents}&-15{,}421\\
\text{Common stock buybacks}&-90{,}711\\
\text{Term debt issued, net}&4{,}481\\
\text{Term debt repaid}&-10{,}932\\
\text{Commercial paper, net}&-2{,}032\\
\text{Other}&-111\\ \hline
\mathrm{CFF}&-120{,}686
\end{array}
$$

Why does the first line show a tax payment as a financing outflow? As Note 11 explains, for most restricted stock units vesting that year, AAPL withheld some shares and remitted cash to the tax authorities on behalf of employees. Under `ASC 230`, a payment to settle this tax obligation on a [[stock-based-compensation|stock-based award]] is treated as a payment to reacquire equity. The company shows it separately from common stock repurchases.

The commercial paper line illustrates the difference between net borrowing and gross issuance. Note 9 shows net repayments of 5,820 on paper with maturities of 90 days or less. For longer maturities, AAPL issued 5,836 and repaid 2,048. Combining the two groups gives

$$
-5{,}820+5{,}836-2{,}048=-2{,}032.
$$

AAPL's net cash inflows from operating and investing activities more than covered the net financing outflow. The sum of the three categories agrees with the increase in cash and cash equivalents, including restricted amounts.

$$
111{,}482+15{,}195-120{,}686=5{,}991.
$$

## Properties

**Debt movements without cash flows.** Converting debt to equity reduces debt without a cash payment. A lessee can take on a [[lease-accounting|lease liability]] in exchange for a right-of-use asset without receiving cash. To explain a change in [[net-debt|net debt]], check these noncash transactions alongside borrowings, repayments and cash balances.

**Reverse factoring.** A buyer purchases materials on credit. A finance provider pays the supplier first, and the buyer settles with the provider later. If no cash flows to or from the buyer when the supplier is paid, the buyer records no borrowing inflow or purchase payment on that date.

When the buyer eventually pays, is it settling a trade payable or repaying a loan? Under IFRS, first assess whether the original [[accounts-payable|trade payable]] qualifies for derecognition under `IFRS 9`. Then consider the nature of the obligation being settled. Payment of a trade payable that remains part of ordinary [[working-capital|working capital]] is operating. Repayment of loan principal is financing. Compare the terms with those on similar purchases and check whether the buyer provides additional security. A longer payment term alone does not establish that the liability is a borrowing.

## Connections

**Cash budgeting.** Let $C_0$ be opening cash and cash equivalents and $C_1^*$ the target closing balance. Denote projected net operating and investing cash flows by OCF and ICF, respectively, and the exchange rate effect on cash and cash equivalents by $X$. The required net financing cash flow is

$$
\begin{aligned}
\mathrm{CFF}^*={}&C_1^*-C_0\\
&-\mathrm{OCF}-\mathrm{ICF}-X.
\end{aligned}
$$

Suppose the operator still pays the dividend but now wants to end the year with USD 30 million more cash than it had at the start. How much must it borrow if other cash flows stay the same? Enter the investing outflow with a negative sign. In USD millions,

$$
\begin{aligned}
\mathrm{CFF}^*&=30-300-(-340)=70,\\
\text{New borrowing}&=70+160+60=290.
\end{aligned}
$$

The borrowing requirement rises by 30. Even with a large enough credit limit, check whether the company can draw enough on its credit lines before each loan repayment and contractor payment falls due. Update the interest budget if the amount borrowed or the rate changes.

## Supplements

### Selected financing flows under US GAAP

Assume only the following flows. Let $B$ be cash borrowed less principal repaid, excluding leases, and $I$ net cash proceeds from share issues and employee option exercises. Let $D$ denote dividends paid, $R$ share repurchases, $L$ finance lease principal paid and $T$ tax remittances on net share settlement of employee awards. Exclude $T$ from $R$ and enter the payments as positive amounts.

$$
\mathrm{CFF}=B+I-D-R-L-T.
$$

Under US `ASC 230`, regular cash interest payments on ordinary loans are generally operating outflows. Under China's Accounting Standard for Business Enterprises No. 31, a typical industrial or commercial company classifies these payments as financing.

Under US `ASC 842`, lessees generally classify operating lease payments as operating and finance lease principal payments as financing. Under `IFRS 16`, a lessee classifies principal payments on lease liabilities as financing.

### Supplier finance disclosures

Amendments to `IAS 7` and `IFRS 7` on supplier finance arrangements apply to annual periods beginning on or after January 1, 2024. Look in the notes for the carrying amounts of the liabilities, the line items containing them, the portion for which suppliers have already been paid and any noncash changes. Compare ranges of payment due dates inside the arrangements with those for comparable trade payables outside them.

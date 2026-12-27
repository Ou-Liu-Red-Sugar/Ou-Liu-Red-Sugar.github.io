+++
order = 15
catalog_order = 574
related = ["accrual-accounting", "operating-cash-flow", "revenue-recognition", "working-capital"]
aliases = ["现金收付制", "现金制"]
passages = [
  { url = "/zh/notebook/three-financial-statements/#nb-e01-three-statements", order = 302 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/three-financial-statements/"
zh = "NB-E01 · 三张财报与经营活动"
en = "NB-E01 · Three Statements and Operations"

[[references]]
author = "财政部"
title = "政府会计准则——基本准则"
url = "https://www.mof.gov.cn/zcsjtsgb/gztsgb/201510/t20151023_3578375.htm"
lang = "zh"
locators = [{ locator = "第三、六十条" }]

[[references]]
author = "财政部"
title = "企业会计准则第 30 号——财务报表列报（2014 年修订）"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46218.htm"
lang = "zh"
locators = [{ locator = "第七条" }]

[[references]]
author = "财政部"
title = "企业会计准则第 9 号——职工薪酬"
url = "https://kjs.mof.gov.cn/zhengcefabu/201401/P020140129581324496497.pdf"
lang = "zh"
locators = [{ locator = "第五条", page = 3 }]

[[references]]
author = "财政部"
title = "企业会计准则第 31 号——现金流量表"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46250.htm"
lang = "zh"
locators = [{ locator = "第八、十、十六条" }]

[[references]]
author = "Office of the North Dakota State Auditor"
title = "Modified Cash Basis of Accounting"
url = "https://www.nd.gov/auditor/sites/default/files/documents/5-CPA-Firms-Tab/IPA%20Review%20Process/Modified%20Cash%20Basis%20of%20Accounting%20Requirements%20updated%2007-01-24%20ADA.pdf"
lang = "en"
locators = [{ locator = "Capital assets, depreciation and salaries payable", page = 1 }, { locator = "Prior waiver, note on p. 2", page = 2 }]

[[references]]
author = "United States Code"
title = "26 USC 448, Limitation on use of cash method of accounting"
url = "https://uscode.house.gov/us/usc/119-120/t26/s448/"
lang = "en"
locators = [{ locator = "subsections (a)–(c), including inflation adjustment in (c)(4)" }]

[[references]]
author = "IRS"
title = "Revenue Procedure 2025-32"
url = "https://www.irs.gov/irb/2025-45_IRB"
lang = "en"
locators = [{ locator = "Section 4.30, taxable years beginning in 2026" }]

[[references]]
author = "美国国税局"
title = "小型企业税务指南"
url = "https://www.irs.gov/publications/p334zhs"
lang = "zh"
locators = [{ locator = "2025 年第 334 号刊物，现金方法、推定收入、支票" }]

[[references]]
author = "IRS"
title = "Publication 334, Tax Guide for Small Business"
url = "https://www.irs.gov/publications/p334"
lang = "en"
locators = [{ locator = "2025, Cash Method, Constructive receipt and Checks" }]

[[references]]
author = "IRS"
title = "Publication 538, Accounting Periods and Methods"
url = "https://www.irs.gov/publications/p538"
lang = "en"
locators = [{ locator = "Cash Method, Expense paid in advance" }]

[[references]]
author = "HKICPA"
title = "HKAS 7, Statement of Cash Flows"
url = "https://www.hkicpa.org.hk/hksaebk/HKSA_Members_Handbook_Master/volumeII/hkas07.pdf"
lang = "en"
locators = [{ locator = "paras. 18–20, p. 7", page = 7 }]

[[references]]
author = "HKICPA"
title = "HKFRS 18: A paradigm shift in financial performance presentation"
url = "https://aplus.hkicpa.org.hk/jul-24-hkfrs-18-a-paradigm-shift-in-financial-performance-presentation/"
lang = "en"
locators = [{ locator = "Other changes introduced by HKFRS 18" }]

[[references]]
author = "IFRS Foundation"
title = "IAS 7 Statement of Cash Flows"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/"
lang = "en"
locators = [{ locator = "About · direct and indirect methods · Standard history · April 2024" }]

[[references]]
author = "FASB"
title = "ASU 2016-14, amended ASC 230"
url = "https://storage.fasb.org/ASU%202016-14.pdf"
lang = "en"
locators = [{ locator = "ASC 230-10-45-29 to 45-31, business entities", page = 209 }]
+++

# 收付实现制

咨询公司十二月交付方案，客户当月验收，次年一月才付清服务费。这项服务的收入算在哪个月？按**收付实现制**，公司在一月收到钱时才记收入。

## 定义

**验收和收款.**

收付实现制按款项实际收付的时间确定收入和支出归属的[[accounting-period|会计期间]]。客户还没付的服务费不计入本月收入，公司尚未发放的工资也不计入本月支出。

如果改按[[accrual-accounting|权责发生制]]核算，就得看公司何时完成服务。假设客户验收时公司才完成约定的工作，其他[[revenue-recognition|收入确认]]条件也已满足。公司在十二月确认了 11 M 美元收入，同时取得无条件收款权。客户到次年 1 月 5 日才付款。

这个项目只有一项成本，即十二月的工资 8 M 美元。公司当月发了工资。下表只列这项业务，忽略税费，金额以 M 美元计。

$$
\begin{array}{lrrr}
&\text{十二月}&\text{一月}&\text{合计}\\
\hline
\text{收支结余}&-8&11&3\\
\text{权责发生制利润}&3&0&3
\end{array}
$$

按权责发生制计算，这个项目在十二月就有了利润。可工资发了，客户还没付款。公司账上增加了[[accounts-receivable|应收账款]]，现金反而少了。到一月，客户付清服务费，两个月的收支结余合计才与项目利润相等。

## 例子

**工资推迟一个月发.**

如果公司改在一月发工资，十二月既没收款也没付款，收支结余就从负 8 M 美元变成了零。一月既收款又发工资，当月结余 3 M 美元。

员工仍在十二月完成工作。按权责发生制，工资费用仍归十二月，项目当月的利润还是 3 M 美元。工资尚未支付，所以公司在年末还要列示 8 M 美元应付职工薪酬。

## 性质

**现金流量表里的收付.**

回到十二月发工资的情形。即使公司按权责发生制计算利润，读者仍能从[[cash-flow-statement|现金流量表]]了解实际收付。同样的[[operating-cash-flow|经营活动现金流量净额]]，报表上有两种列法。

**直接法**列出主要类别的现金收入和支出。只看这个项目，十二月付给员工 8 M 美元，一月向客户收取 11 M 美元。

**间接法**从利润出发，解释利润和经营现金流为什么不相等。这个例子里，差额都来自客户付款的时间。

## 关联

**收付实现制的适用范围.**

单看现金流量表，分不出一家公司按什么基础确认收入和费用。执行中国企业会计准则的企业按权责发生制确认收入和费用，现金流量表则按收付实现制原则编制。

即使是同一个单位，用途不同，记账的基础也可能不同。中国内地政府会计中，预算会计实行收付实现制，国务院另有规定的除外。财务会计实行权责发生制。

## 补充

### 还没收付的款项怎样跟踪

使用收付实现制的单位可以另设登记簿，按客户记录未收的款项，按到期日记录待付的账单。月底结账时，除了本月实际收支，还能查到下个月有哪些款项要催收或支付。

### 中国内地 · 主表列收付，附注列调节

按《企业会计准则第 31 号》，咨询公司须在现金流量表上按直接法列示经营活动的现金流量。发放的工资列入“支付给职工以及为职工支付的现金”，收到的服务费列入“销售商品、提供劳务收到的现金”。附注另列从净利润到经营活动现金流量净额的调节过程。

### 香港 · 主表可选两种列法

按 `HKAS 7`，咨询公司可以用直接法或间接法列示经营活动的现金流量。若选间接法，读者在主表上看到的可能是应收款项变动对现金流的影响，未必能单独找到付给员工的现金。采用 `HKFRS 18` 后，间接法以经营利润或亏损为起点。

### 美国 · 两种列法都要提供调节表

按 `ASC 230`，这家营利性咨询公司采用直接法时，须另附从净利润到经营活动现金流量净额的调节表。若采用间接法，可以把调节过程列在现金流量表内，也可以另表列示。

### 国际准则 · 主表可选两种列法

按 `IAS 7`，咨询公司可以用直接法或间接法列示经营活动的现金流量。若选直接法，能看到向客户收款、向员工付款等主要类别的现金收支。若选间接法，能看到应收款项变动等调节项目。采用 `IFRS 18` 后，间接法以经营利润或亏损为起点。

### 应收账款的增减怎样调节

假设公司十二月就发了工资，除此项目外没有其他业务，也不考虑税费。十二月的[[net-income|净利润]]包含尚未收到的服务费，调节时要减去应收账款的增加额。一月收回的是上月确认的收入，所以要加回应收账款的减少额。金额以 M 美元计。

$$
\begin{aligned}
\text{十二月经营现金流}&=3-11=-8,\\
\text{一月经营现金流}&=0+11=11.
\end{aligned}
$$

### 北达科他州的修正收付实现制

有些单位以收付实现制为基础，对部分项目采用权责发生制的处理，这种做法称为修正收付实现制（modified cash basis）。

美国北达科他州审计长办公室要求，向该机构报送的经审计财务报表如采用修正收付实现制，一般要列报用现金购入的资本性资产，并确认相关的[[depreciation-amortization|折旧]]费用。如果工资还没有支付，这套报表里就不列应付工资。特殊情况下，审计师可事先申请豁免。

### 美国联邦所得税的现金法门槛

美国《国内税收法典》第 448 条原则上限制 C 型公司及有 C 型公司作为合伙人的合伙企业采用现金法。符合总收入（gross receipts）条件的企业可以适用例外。

法典列出的年均总收入门槛为 2,500 万美元，并规定按通胀调整。对 2026 年开始的纳税年度，调整后的门槛为 3,200 万美元。通常，企业前三个纳税年度按税法计算的年均总收入不超过这个数，就符合这项条件。该条还单独限制避税安排（tax shelter）采用现金法，总收入达标也不能解除这项限制。

### 支票在年底收到，次年才存入

按美国联邦所得税的现金法，收入也可能早于银行入账。纳税人已经能不受限制地支配一笔款项时，税法就视为已经收到。美国国税局的中文指南把这种情形列在“推定收入”（constructive receipt）一节。

例如，一位按公历年纳税的独资经营者在十二月底收到客户开来的有效支票。即使要到次年一月才能存入银行，这笔服务费通常仍算收到支票那一年的收入。

支出也有类似的时间问题。预先支付的费用如果涉及多个纳税年度，可能需要分期扣除。

# cash basis of accounting

A consulting firm delivers a report in December. The client accepts it that month but pays in January. When does the firm record the fee? Under the **cash basis**, the fee is income in January, when the firm collects it.

## Definition

**Acceptance and collection.**

Under the cash basis, a firm records income in the [[accounting-period|accounting period]] in which it receives payment. It records expenses when it pays them. An outstanding fee and unpaid wages therefore have no effect on that period’s result.

Under [[accrual-accounting|accrual accounting]], the firm needs to establish when it completed the work. Suppose the engagement ends on acceptance and the firm meets all other [[revenue-recognition|revenue recognition]] criteria at that point. In December it recognizes USD 11 million in revenue and obtains an unconditional right to payment. The client pays on January 5.

The only cost is USD 8 million in December wages, paid that month. The table covers only this project and ignores taxes. Amounts are in millions of US dollars.

$$
\begin{array}{lrrr}
&\text{Dec}&\text{Jan}&\text{Total}\\
\hline
\text{Net cash flow}&-8&11&3\\
\text{Accrual profit}&3&0&3
\end{array}
$$

The project earns a profit in December, but the firm has already paid the staff and has yet to collect the fee. Its [[accounts-receivable|accounts receivable]] go up while its cash balance goes down. Once the client pays in January, net cash flow for the two months equals the profit on the engagement.

## Examples

**Paying the staff a month later.**

Now suppose the firm pays the staff in January. It neither collects nor pays anything in December, so December’s net cash flow rises from negative USD 8 million to zero. January’s receipts exceed payments by USD 3 million.

The employees did the work in December. The wage expense still belongs in December, leaving that month’s accrual profit unchanged at USD 3 million. The firm now has USD 8 million in wages payable at year-end.

## Properties

**Receipts and payments in the cash flow statement.**

Suppose again that the firm pays its staff in December. Even though it measures profit on an accrual basis, the [[cash-flow-statement|statement of cash flows]] reports the cash that changed hands. There are two ways to present [[operating-cash-flow|net cash from operating activities]].

The **direct method** shows major classes of receipts and payments. On this project the firm pays its staff USD 8 million in December and collects USD 11 million from the client in January.

The **indirect method** starts with profit and explains how it differs from operating cash flow. Here the entire difference comes from the timing of collection.

## Connections

**Where the cash basis applies.**

The cash flow statement alone cannot tell us how the firm recognizes income and expenses. Companies applying China’s Accounting Standards for Business Enterprises recognize revenue and expenses on an accrual basis and prepare the statement of cash flows on a cash basis.

The same organization can use different bases for different purposes. In mainland China, government budgetary accounting follows the cash basis unless the State Council specifies otherwise. Government financial accounting follows the accrual basis.

## Supplements

### Keeping track of outstanding bills

A business using the cash basis can keep separate records of unpaid invoices by customer and bills by due date. Alongside the actual receipts and payments for this month, the firm can see what it still needs to collect and pay next month.

### Mainland China · Cash flows in the statement, reconciliation in the notes

Under `CAS 31`, the consulting firm must present operating cash flows using the direct method. It includes payroll in cash paid to and on behalf of employees and the fee in cash received from selling goods and providing services. The notes reconcile net profit to net cash from operating activities.

### Hong Kong · Two ways to present operating cash flows

Under `HKAS 7`, the firm may use the direct or indirect method. With the indirect method, a reader might see the adjustment for the change in receivables without a separate line for cash paid to employees. Once the firm applies `HKFRS 18`, the indirect method starts with operating profit or loss.

### United States · A reconciliation under either method

Under `ASC 230`, a for-profit business such as this consulting firm must provide a separate reconciliation of net income to operating cash flow if it uses the direct method. Under the indirect method it can show the reconciliation in the statement of cash flows or in a separate schedule.

### IFRS · Two ways to present operating cash flows

Under `IAS 7`, the firm may use the direct or indirect method. The direct method shows major categories such as receipts from clients and payments to employees. The indirect method shows adjustments such as the change in receivables. Once the firm applies `IFRS 18`, the indirect method starts with operating profit or loss.

### Adjusting for receivables

Suppose the firm paid the staff in December, has no other business and pays no taxes. December’s [[net-income|net profit]] includes the fee the firm has yet to collect. The reconciliation deducts the increase in receivables. January’s collection settles the previous month’s receivable, so the reconciliation adds the decrease in receivables to January profit. Monthly operating cash flow (CFO) in millions of US dollars is

$$
\begin{aligned}
\text{December CFO}&=3-11=-8,\\
\text{January CFO}&=0+11=11.
\end{aligned}
$$

### North Dakota’s modified cash basis

Under a modified cash basis, an entity applies accrual accounting to selected items.

For example, the North Dakota State Auditor generally requires audited financial statements submitted on this basis to include capital assets purchased for cash and the related [[depreciation-amortization|depreciation]] expense. The same rules exclude salaries payable when no cash has been paid. In certain circumstances an auditor may request a waiver in advance.

### The gross receipts test for US federal income tax

Section 448 of the Internal Revenue Code generally bars C corporations and partnerships with a C corporation as a partner from using the cash method. One exception depends on gross receipts.

The Code sets a base threshold of USD 25 million and provides for inflation adjustments. For a tax year beginning in 2026, the threshold is USD 32 million. An entity generally meets the test if its annual gross receipts under the tax rules averaged no more than that amount over the preceding three tax years. Meeting the test does not lift the separate restriction on tax shelters.

### A check received in December and deposited in January

For US federal income tax purposes, a cash-method taxpayer generally recognizes income when the funds become available without restriction. This is known as constructive receipt.

Suppose a sole proprietor who uses the calendar year receives a valid check for services in late December. Even if the check cannot be deposited until January, the fee generally belongs to the year in which the check arrived.

Timing also matters for deductions. A taxpayer who prepays a multiyear expense may have to spread the deduction over several years.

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
locators = [{ locator = "Capital assets and related depreciation, waiver on p. 2", page = 1 }]

[[references]]
author = "United States Code"
title = "26 USC 448, Limitation on use of cash method of accounting"
url = "https://uscode.house.gov/us/usc/119-120/t26/s448/"
lang = "en"
locators = [{ locator = "subsections (a)–(c)" }]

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
locators = [{ locator = "2025 年第 334 号刊物，现金方法、推定收入" }]

[[references]]
author = "IRS"
title = "Publication 334, Tax Guide for Small Business"
url = "https://www.irs.gov/publications/p334"
lang = "en"
locators = [{ locator = "2025, Cash Method, Constructive receipt" }]

[[references]]
author = "IRS"
title = "Publication 538, Accounting Periods and Methods"
url = "https://www.irs.gov/publications/p538"
lang = "en"
locators = [{ locator = "Cash Method, Expense paid in advance" }]
+++

# 收付实现制

咨询公司十二月交付方案，客户当月验收，次年一月才付清服务费。这项服务的收入算在哪个月？

按**收付实现制**，公司一月收到服务费，收入就记在一月。按[[accrual-accounting|权责发生制]]，若客户验收时公司已履行全部合同义务，并满足其他收入确认条件，收入就记在十二月。

## 定义

**收付实现制**按款项实际收付的时间确定收入和支出归属的会计期间。赊销尚未收到的货款、已经发生但尚未支付的工资，都不计入本期收支。企业仍可另设登记簿，跟踪客户欠款和应付账单。

## 例子

假设咨询公司十二月支付当月项目工资 8 M 美元。方案通过验收时，公司已取得 11 M 美元的无条件收款权。客户在次年 1 月 5 日付清这笔款项。只看这项业务，忽略税费，金额以 M 美元计。

$$
\begin{array}{lrrr}
&\text{十二月}&\text{一月}&\text{合计}\\
\hline
\text{收付结余}&-8&11&3\\
\text{权责发生制利润}&3&0&3
\end{array}
$$

十二月项目已经做完，服务费足以覆盖工资，公司却得先拿出现金发工资。到一月，公司收到服务费，在按权责发生制登记的账上冲销应收账款。两个月合起来，服务费已全部收回，应付的工资也已付清，所以收支结余和利润相等。

如果改在一月发工资，十二月既没有收款也没有付款，收支结余就变成零。但员工十二月已经完成工作，公司按权责发生制仍须在十二月确认工资费用，并在月末列示应付职工薪酬。

## 性质

**适用范围.** 在中国内地，政府预算会计实行收付实现制，国务院另有规定的除外。政府财务会计实行权责发生制。执行企业会计准则的企业按权责发生制确认收入和费用，现金流量表则按收付实现制原则编制。

**修正收付实现制.** 有些单位在收付实现制的基础上，对部分项目采用权责发生制的处理，称为修正收付实现制（modified cash basis）。例如美国北达科他州审计长办公室要求，报送给该机构的经审计财务报表若采用这种基础，一般就要列报用现金购入的资本性资产及相关折旧费用。特殊情况下，审计师可事先申请豁免。

**美国联邦所得税.** 税法对现金法另有限制。《国内税收法典》第 448 条原则上限制 C 型公司使用现金法，但为符合收入条件的公司规定了例外。对 2026 年开始的纳税年度，公司前三个纳税年度按税法计算的年均总收入（gross receipts）不超过 3,200 万美元，通常就符合这项收入条件。这项例外不适用于该条单独限制的避税安排（tax shelter）。

采用现金法也要判断何时已能支配款项。按公历年纳税的独资经营者十二月底收到可立即兑现的有效支票，自己等到次年一月才存入银行，通常仍得把收入计入收到支票的年度。预付跨年度的费用也未必能在付款年度一次扣除。

## 关联

按中国企业会计准则编报，现金流量表用直接法列示经营收付，附注另用间接法把净利润调节为[[operating-cash-flow|经营活动现金流量净额]]。回到十二月已发工资的情形，当月没有收到服务费，直接法只列出工资支出。用间接法看，同一笔工资已经计入当月费用，需要调整的是应收账款的变动。只看这笔业务，以 M 美元计，

$$
\begin{aligned}
\text{十二月经营现金流}&=3-11=-8,\\
\text{一月经营现金流}&=0+11=11.
\end{aligned}
$$

一月收款使应收账款减少，调节时将这笔减少额加回，服务费不再计入一月的收入。

# cash basis of accounting

A consulting firm delivers a report in December. The client accepts it that month but pays in January. In which month does the firm record the revenue?

Under **cash-basis accounting**, the firm records the fee when it collects it in January. Under [[accrual-accounting|accrual accounting]], the firm recognizes revenue in December if acceptance completes its performance and the other recognition criteria are met.

## Definition

The **cash basis** assigns receipts and expenditures to the periods in which money changes hands. Uncollected sales and unpaid wages stay out of the period's result. A business can still keep separate records of amounts due from customers and bills it owes.

## Examples

Suppose the firm pays USD 8 million in December for work done that month. On acceptance it gains an unconditional right to USD 11 million. The client pays in full on January 5. Consider only this engagement, ignore taxes and use millions of US dollars.

$$
\begin{array}{lrrr}
&\text{Dec}&\text{Jan}&\text{Total}\\
\hline
\text{Cash surplus}&-8&11&3\\
\text{Accrual profit}&3&0&3
\end{array}
$$

The fee earned in December covers the wages, but the firm needs cash for payroll before the client pays. In January the collection clears the receivable in the accrual accounts. Across the two months, cash surplus and profit agree because the firm has collected the entire fee and paid all the wages.

Now suppose the firm pays the wages in January instead. December receipts and payments are both zero. The employees still did the work in December, so on an accrual basis the firm recognizes the expense in December and reports wages payable at year-end.

## Properties

**Where the cash basis applies.** In mainland China, government budgetary accounting follows the cash basis unless the State Council specifies otherwise. Government financial accounting follows the accrual basis. Companies applying China's Accounting Standards for Business Enterprises recognize revenue and expenses on an accrual basis and prepare a statement of cash flows on a cash basis.

**Modified cash basis.** A modified cash basis incorporates selected accrual treatments. For example, the North Dakota State Auditor generally requires audited financial statements submitted on this basis to report capital assets purchased for cash and the related depreciation expense. An auditor may request a waiver in advance in certain circumstances.

**US federal income tax.** The tax rules restrict the use of the cash method. Section 448 of the Internal Revenue Code generally bars C corporations from using it, subject to exceptions. For a tax year beginning in 2026, the gross receipts exception generally applies if the corporation’s annual gross receipts under the tax rules averaged no more than USD 32 million over the preceding three tax years. Meeting the size test alone does not remove the prohibition for a tax shelter.

Under the cash method, constructive receipt matters. Suppose a calendar-year sole proprietor receives a valid check in December and can cash it immediately. Waiting until January to deposit it generally leaves the income in the year the check arrived. Nor does prepaying a multiyear expense necessarily allow a deduction in full in the year of payment.

## Connections

China's accounting standards require the direct method for reporting operating cash flows and an indirect reconciliation of net profit to [[operating-cash-flow|net cash from operating activities]] in the notes. Return to the case in which the firm pays wages in December. The only operating cash flow that month is the payroll payment. Profit already reflects the payroll expense, so the reconciliation only needs the change in receivables. Monthly operating cash flow (CFO) in millions of US dollars is

$$
\begin{aligned}
\text{December CFO}&=3-11=-8,\\
\text{January CFO}&=0+11=11.
\end{aligned}
$$

The January collection reduces receivables. The reconciliation adds back that decrease without recording the fee as revenue a second time.

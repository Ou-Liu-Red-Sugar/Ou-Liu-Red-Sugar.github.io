+++
order = 13
catalog_order = 572
related = ["accounting-entity", "depreciation-amortization", "audit-opinion", "balance-sheet", "interest-coverage", "accounting-standards"]
aliases = ["持续经营假设"]
passages = [
  { url = "/zh/accounting/accounting-boundaries-three-jurisdictions/#ac-01-assumptions", order = 324 },
]

[[sources]]
collection = "accounting"
url = "/zh/accounting/accounting-boundaries-three-jurisdictions/"
zh = "AC-01 · 会计的边界、账簿流转与三地体制总图"
en = "AC-01 · Accounting Boundaries and Reporting Regimes"

[[references]]
author = "IFRS Foundation"
title = "Going Concern — A Focus on Disclosure"
url = "https://www.ifrs.org/content/dam/ifrs/supporting-implementation/educational-materials/going-concern-2025.pdf"
lang = "en"
locators = [{ locator = "IAS 1.25–26, IAS 8.6K–6L, IAS 10.14, pp. 1–3", page = 2 }]

[[references]]
author = "HKICPA"
title = "HKAS 1, Presentation of Financial Statements"
url = "https://www.hkicpa.org.hk/ebook/HKSA_Members_Handbook_Master/volumeII/hkas01revdec07.pdf"
lang = "en"
locators = [{ locator = "paras. 25–26", page = 14 }]

[[references]]
author = "财政部"
title = "企业会计准则第 30 号——财务报表列报（2014 年修订）"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46218.htm"
lang = "zh"
locators = [{ locator = "第四至六条" }]

[[references]]
author = "财政部"
title = "企业会计准则第 30 号——财务报表列报（2026 年修订）"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/202608/t20260806_3995008.htm"
lang = "zh"
locators = [{ locator = "第四至六条" }]

[[references]]
author = "FASB"
title = "ASU 2014-15, Disclosure of Uncertainties about an Entity’s Ability to Continue as a Going Concern"
url = "https://storage.fasb.org/ASU%202014-15.pdf"
lang = "en"
locators = [{ locator = "ASC 205-40-50-1 to 50-13", page = 13 }]

[[references]]
author = "WeWork Inc."
title = "Form 10-Q, quarter ended 30 June 2023"
url = "https://www.sec.gov/Archives/edgar/data/1813756/000181375623000059/we-20230630.htm"
lang = "en"
locators = [{ locator = "Note 2, Liquidity and Going Concern" }]

[[references]]
author = "中國恒大集團"
title = "2022 年報"
url = "https://www1.hkexnews.hk/listedco/listconews/sehk/2023/0830/2023083002328_c.pdf"
lang = "zh"
locators = [{ locator = "獨立核數師報告，頁 41–42，附註 2，頁 57", page = 43 }]

[[references]]
author = "China Evergrande Group"
title = "Annual Report 2022"
url = "https://www1.hkexnews.hk/listedco/listconews/sehk/2023/0830/2023083002327.pdf"
lang = "en"
locators = [{ locator = "Independent Auditor’s Report, pp. 41–42, Note 2 on p. 57, segment reconciliations on pp. 92–94", page = 43 }]

[[references]]
author = "财政部"
title = "中国注册会计师审计准则第 1324 号——持续经营"
url = "https://m.mof.gov.cn/zcfb/201612/W020161229380915405158.pdf"
lang = "zh"
locators = [{ locator = "第二十至二十二条", page = 7 }]
+++

# 持续经营

一家企业只有一座工厂，按设备目前的状况，厂里那条生产线还能运转十年。企业原打算在这十年里靠销售产品逐步收回投入。可要是企业已经决定停业清算，就得另作打算。生产线现在能卖多少钱，拆运又要花多少？

设备状况没有变，收回投入的方式却变了。编报时能否沿用原来的生产计划，先要看这家企业能否**持续经营**。

## 定义

以**持续经营**为基础编制财务报表，意味着预计企业在可预见的将来会继续经营，在正常经营过程中变现资产、清偿债务。

按国际财务报告准则（IFRS），如果管理层打算清算企业或停止营业，或已没有其他现实选择，就不能再以持续经营为基础编报。企业应披露这一事实，说明原因和实际采用的编制基础。

## 例子

**卖掉生产线还债.** 先看企业尚未决定是否清算的情形。假设下月底要偿还本息 50 M 美元。扣除其他必要支出后，届时能动用的现金只有 20 M 美元。生产线账面价值为 96 M 美元，若能在还款前卖掉，扣除拆运费后预计能收到 35 M 美元。以 M 美元为单位，

$$
\begin{aligned}
\text{出售前的资金缺口}&=50-20=30,\\
\text{出售并还款后的余款}&=20+35-50=5.
\end{aligned}
$$

卖掉生产线能解眼下的还款之急，可这也是企业唯一的生产线。卖掉之后，企业能请别的工厂代工吗？如果能及时办妥续贷，有没有可能保住这条生产线？评估持续经营能力时，管理层还得说明还款后的生意怎么做下去。账面价值和急售净款的差额也不能直接当作应确认的减值损失。

**仍有重大疑虑.** WeWork（当时代码 `WE`）在截至 2023 年 6 月 30 日的季度报告附注 2 中说，会员流失加快，需求弱于预期，公司下调了收入和现金流预测。管理层计划重谈租金、筹措资金。季报按持续经营基础编制，同时披露了管理层对公司持续经营能力的重大疑虑。

**审计证据不足.** China Evergrande（当时代码 `3333.HK`）2022 年末的资产约为人民币 1.84 万亿元，负债约为 2.44 万亿元。董事会审阅了现金流预测，认为债务重组等措施能帮助集团履行到期义务，据此采用持续经营基础编报。

审计师认为公司已适当披露有关情况，但未能就集团按期偿债的能力取得充分、适当的审计证据，因而无法确定这一编制基础是否恰当。报告在“無法發表意見的基礎”下还列明了期初余额和比较信息等问题。

## 性质

**评估期间.** 假设报告期末为 2025 年 12 月 31 日，报表于 2026 年 3 月 31 日发布。一笔大额贷款在 2027 年 2 月 15 日到期。管理层评估未来一年的偿付能力时，这笔贷款算不算在内？

![国际准则的最低评估期从 2025 年末至 2026 年末。美国准则的评估期从 2026 年 3 月末至 2027 年 3 月末。还款日在第二段期间内。](#fig-1)
*图中按两种起算日标出管理层要评估的期间。评估未来一年，不等于承诺这一年能照常营业。*

按 `IAS 1`，从报告期末起至少看十二个月。即使这笔还款落在图中上方横线之外，管理层也要考虑这项已知的资金需求。财务报表批准报出前发生的事也可能改变判断。例如期后失去唯一的融资来源，若企业除了停业已无其他现实选择，就要改变编制基础。

香港的 `HKAS 1` 和中国内地的企业会计准则第 30 号也从报告期末起至少看十二个月。采用 `IFRS 18` 后，国际准则的这项要求移至 `IAS 8` 第 6K–6L 段。`IFRS 18` 适用于 2027 年 1 月 1 日或以后开始的年度报告期间，允许提前采用。

按美国 `ASC 205-40`，一年从报表发布日或适用的可供发布日起算。图中按发布日起算，这笔还款就在评估期内。如果企业要靠续贷才能渡过难关，管理层还得判断续贷计划能否及时落实，落实后又能否缓解偿债困难。两项都很可能实现时，才能把计划的缓解作用考虑进去。

**重大不确定性与审计意见.** 有些事项可能使人对企业能否持续经营产生重大疑虑。即使管理层认为仍能以持续经营为基础编报，IFRS 也要求企业披露与这些事项有关的重大不确定性。

这类披露怎样影响审计意见？以中国内地审计准则第 1324 号为例，若持续经营假设运用恰当，企业也已充分披露相关重大不确定性，在没有其他事项影响审计意见的情况下，注册会计师应当发表无保留意见，并在报告中单列“与持续经营相关的重大不确定性”。贷款是否因此提前到期，要查合同触发条件和债权人的豁免安排。

## 关联

从[[balance-sheet|资产负债表]]上的现金余额中扣除不能动用的部分，把预计经营收支和已落实的融资按月排开，再与本息到期日逐笔比较。这样能看出[[interest-coverage|利息保障倍数]]没有反映的本金偿付压力。管理层打算怎样解决资金缺口、审计师取得了哪些证据，可以对照附注和[[audit-opinion|审计意见]]来读。

# going concern

A company operates a single factory. Its production line is in good enough condition to run for another ten years. In normal operations the company expects to recover its investment by selling what the line produces. If the company has decided to liquidate, the relevant questions change. What would a buyer pay for the line, and what would it cost to dismantle and move it?

The two plans imply different ways of recovering the cost of the same production line. Whether the ten-year production plan still makes sense for financial reporting depends on the company's ability to continue as a **going concern**.

## Definition

The **going concern** basis assumes that the entity will continue operating for the foreseeable future, realizing its assets and settling its liabilities in the ordinary course of business.

Under IFRS, this basis is inappropriate if management intends to liquidate the entity or cease trading, or has no realistic alternative. The entity discloses that it has used a different basis, identifies that basis and explains why.

## Examples

**Selling the production line.** Suppose the company has yet to decide whether to liquidate. Principal and interest of USD 50 million fall due at the end of next month. After other essential payments the company expects to have just USD 20 million available. A quick sale of the production line, carried at USD 96 million, could bring in USD 35 million net of removal costs. If the cash arrives before the debt is due, the figures in millions of US dollars are

$$
\begin{aligned}
\text{Shortfall before sale}&=50-20=30,\\
\text{Cash after repayment}&=20+35-50=5.
\end{aligned}
$$

The sale covers the next payment but leaves the company without a production line. Can it arrange for another factory to fill orders? Could it refinance in time and keep the line instead? Management has to assess how operations could continue after the payment. The gap between the carrying amount and the proceeds of a hurried sale does not by itself measure an impairment loss.

**Substantial doubt.** In Note 2 of its Form 10-Q for the quarter ended June 30, 2023, WeWork (then `WE`) reported higher member churn and weaker demand than expected. It revised its revenue and cash flow projections down. Management planned to renegotiate leases and raise funds, but substantial doubt remained about the company's ability to continue as a going concern. WeWork still prepared the accounts on that basis.

**Insufficient audit evidence.** At year-end 2022 China Evergrande (then `3333.HK`) had assets of about RMB 1.84 trillion and liabilities of RMB 2.44 trillion. After reviewing the cash flow forecast, the directors concluded that measures including debt restructuring would enable the group to meet its obligations. They used the going concern basis.

The auditor considered the disclosures appropriate but could not obtain sufficient appropriate audit evidence about the group's ability to pay its obligations when due. The auditor could therefore not determine whether the basis of preparation was appropriate. The Basis for Disclaimer of Opinion also covered opening balances and comparative information.

## Properties

**Assessment period.** Suppose the reporting period ends on December 31, 2025, and the company issues its statements on March 31, 2026. A large loan falls due on February 15, 2027. Should management include the payment when looking a year ahead?

![The IFRS minimum runs from December 2025 to December 2026. The US period runs from March 2026 to March 2027 and includes the February 2027 payment.](#fig-1)
*The two periods use different starting dates. Looking a year ahead gives no assurance that operations will continue throughout the year.*

Under `IAS 1`, management looks ahead at least twelve months from the reporting date. It considers the known repayment even though it falls beyond the top line. Events up to the date the statements are authorized for issue can change the assessment too. If the company loses its only source of financing after year-end and has no realistic alternative to closing, it must change the basis of preparation.

Hong Kong's `HKAS 1` and mainland China's Accounting Standard for Business Enterprises No. 30 also use a minimum of twelve months from the reporting date. When an entity applies `IFRS 18`, the IFRS requirements move to `IAS 8`, paragraphs 6K–6L. `IFRS 18` applies to annual periods beginning on or after January 1, 2027, with early application permitted.

Under US `ASC 205-40`, the year runs from the date the statements are issued or available to be issued, as applicable. The example uses the issue date, so the payment falls within that year. If the company depends on refinancing, management can take its plan into account to alleviate substantial doubt only if both timely implementation and effective mitigation are probable.

**Material uncertainty and the audit opinion.** IFRS requires disclosure of material uncertainties that may cast significant doubt on the entity's ability to continue as a going concern.

What does disclosure mean for the audit opinion? Suppose the going concern basis is appropriate and the company has adequately disclosed a material uncertainty. Under mainland China's auditing standard No. 1324, the auditor issues an unmodified opinion and includes a separate Material Uncertainty Related to Going Concern section, unless other matters affect the opinion. Any acceleration of a loan depends on the covenant and applicable waivers.

## Connections

Start with cash on the [[balance-sheet|balance sheet]] and set aside restricted funds. Compare expected operating cash flows and committed funding month by month with scheduled principal and interest. This reveals principal payments that [[interest-coverage|interest coverage]] misses. Read management's plans in the notes alongside the [[audit-opinion|audit opinion]] and the auditor's explanation of its basis.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={font=\small},period/.style={line width=2pt,line cap=round}]
  \draw[gray!65,densely dashed] (0,0.4) -- (0,2.16);
  \draw[gray!65,densely dashed] (1.52,0.4) -- (1.52,2.16);
  \draw[gray!65,densely dashed] (6.08,0.4) -- (6.08,2.16);
  \draw[gray!65,densely dashed] (7.60,0.4) -- (7.60,2.16);
  \draw[period,teal!70!black] (0,2.16) -- (6.08,2.16);
  \draw[period,blue!50!black] (1.52,0.4) -- (7.60,0.4);
  \node[above,anchor=south west] at (-0.10,2.19) {2025 年末};
  \node[above,anchor=south east] at (6.19,2.19) {2026 年末};
  \node[anchor=north west] at (1.40,0.32) {2026 年 3 月末};
  \node[anchor=north east] at (7.71,0.32) {2027 年 3 月末};
  \node[teal!60!black,fill=white] at (3.05,1.78) {IFRS 最短评估期};
  \node[blue!50!black,fill=white] at (3.65,0.74) {ASC 205-40};
  \draw[red!65!black,densely dotted,thick] (6.84,2.16) -- (6.84,0.40);
  \fill[red!65!black] (6.84,0.4) circle (2.2pt);
  \node[fill=white,text=red!65!black,align=center,font=\footnotesize] at (6.84,1.30) {本息到期\\2027.2.15};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={font=\small},period/.style={line width=2pt,line cap=round}]
  \draw[gray!65,densely dashed] (0,0.4) -- (0,2.16);
  \draw[gray!65,densely dashed] (1.52,0.4) -- (1.52,2.16);
  \draw[gray!65,densely dashed] (6.08,0.4) -- (6.08,2.16);
  \draw[gray!65,densely dashed] (7.60,0.4) -- (7.60,2.16);
  \draw[period,teal!70!black] (0,2.16) -- (6.08,2.16);
  \draw[period,blue!50!black] (1.52,0.4) -- (7.60,0.4);
  \node[above,anchor=south west] at (-0.10,2.19) {31 Dec 2025};
  \node[above,anchor=south east] at (6.19,2.19) {31 Dec 2026};
  \node[anchor=north west] at (1.40,0.32) {31 Mar 2026};
  \node[anchor=north east] at (7.71,0.32) {31 Mar 2027};
  \node[teal!60!black,fill=white] at (3.05,1.78) {IFRS minimum};
  \node[blue!50!black,fill=white] at (3.65,0.74) {ASC 205-40};
  \draw[red!65!black,densely dotted,thick] (6.84,2.16) -- (6.84,0.40);
  \fill[red!65!black] (6.84,0.4) circle (2.2pt);
  \node[fill=white,text=red!65!black,align=center,font=\footnotesize] at (6.84,1.30) {Debt due\\15 Feb 2027};
\end{tikzpicture}
```

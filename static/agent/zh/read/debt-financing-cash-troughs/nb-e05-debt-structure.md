# 总债务、净债务与表外刚性义务

NB-E05 · 债务、融资与现金低谷 · 修订于 2026-12-08

在[《投资期限与现金需要》](https://ou-liu-red-sugar.github.io/zh/notebook/investment-horizon-cash/)里，个人把短期要付的钱投进波动资产，就可能在低点被迫卖出；上市公司面对的期限错配往往更剧烈。[《利润、资本开支与现金》](https://ou-liu-red-sugar.github.io/zh/notebook/profit-capex-cash/)已经说明，建厂、扩产与备货总是先花现金、回报落在后面；[《分部、共同成本与合并》](https://ou-liu-red-sugar.github.io/zh/notebook/segments-shared-costs-consolidation/)则指出，债务本息挂在总部层面，由全部业务共同承担。

一旦经营现金还没兑现，企业却先撞上集中到期的债务、高额利息与刚性资本付款，哪怕长期生意依然赚钱，普通股股东也可能在低谷被迫承受大比例折价增发，甚至面临债务重组。

衡量一家公司的真实财务负担，不能只扫资产负债表上的“长期债务”一行。刚性义务按到期紧迫度与列报位置分成四层：

- **短期借款与一年内到期长期债务**（Short-Term Debt & Current Portion of Long-Term Debt）：包括商业票据、短期贷款，以及未来 12 个月内到期须清偿或续借的长期债券本金，后者一旦扎堆就会把偿债压力压进眼前四季。
- **长期债务**（Long-Term Debt）：一年以上到期的企业债与银团贷款。主表通常列示扣除折价和发行费后的账面净额，而到期须按票面本金全额兑付，核对真实还款额要回债务附注里的到期表。
- **租赁负债**（Operating & Finance Lease Liabilities）：自美国会计准则 ASC 842 与国际准则 IFRS 16（香港 HKFRS 16、中国大陆 CAS 21）实施后，一年以上租赁原则上均须折现上表，但常分散在“其他流动负债”“应计费用”或“其他非流动负债”里，略过附注就容易低估杠杆；跨法域对比时还要留意，IFRS 16／HKFRS 16／CAS 21 采取单一模型把全部租金拆成折旧与利息（自然抬高 EBITDA 与利息支出），而 US GAAP ASC 842 保留双模型、经营租赁仍以直线租金入营业费用（三地体制总图见[会计边界与三地准则](https://ou-liu-red-sugar.github.io/zh/accounting/accounting-boundaries-three-jurisdictions/#ac-01-three-jurisdictions)，租赁单／双模型具体分录对照见[复式记账与科目设账](https://ou-liu-red-sugar.github.io/zh/accounting/double-entry-debits-credits-coa/#ac-02-fig-coa-sim)）。
- **表外刚性义务**（Off-Balance-Sheet Commitments）：包括已签约但机房或设备尚未交付起租的长期租赁承诺、无条件采购合约（Take-or-Pay）及对外担保，虽未进资产负债表数字，仍会按合约陆续流出真金白银。

摸清总债务之后，再扣掉手头能自由调度的现金资产，才是**净债务**（Net Debt）：

\[
\text{净债务} = \text{总有息债务} - \text{非受限现金及短期投资}.
\]

两段刚走完的真实历史案例说明了忽略表外刚性义务与期限错配的代价：共享办公平台 **WeWork Inc.**（WE）在 FY2022 Form 10-K 资产负债表上背负 **16,496 M 美元**经营租赁负债，附注披露的未来未折现最低租赁承诺更达 **279 亿美元**，长期刚性租金与灵活短租收入的期限错配最终引发 2023 年 11 月 Chapter 11 破产重组；[^we-10k-22] 同年 3 月，**Silicon Valley Bank**（SIVB）则因把高集中度无保险活期存款配置进 **913 亿美元**长久期持有至到期（HTM）债券（2022 年末未实现亏损逾 **150 亿美元**），在加息与恐慌中遭遇单日 **420 亿美元**存款挤兑而于次日关闭。[^svb-fed]

算减项时有一条硬边界：**受限现金**（Restricted Cash）不能算进来。托管保证金、偿债专户存款虽会并入现金流量表期末余额，企业却无法挪去偿还一般债务——如 **The Boeing Company**（BA）与 **AT&T Inc.**（T）2025 年末便分别剔除了 7.4 亿与 2.9 亿美元。[^ba-10k]，[^t-10k] 保守核对偿债余粮时，除按[会计主体边界](https://ou-liu-red-sugar.github.io/zh/accounting/accounting-boundaries-three-jurisdictions/#ac-01-assumptions)区分母子公司法律隔离外，在法定受限现金之外还要留意四类隐性不可自由动用资金：维持日常运转的**最低营运现金与客户押金**、受汇回税或外汇管制约束的**跨境滞留现金**、躺在非全资控股子公司账上需与少数股东共享的现金，以及压力期变现存在折价的长期有价证券。 把三家公司的四层口径并排摊开，账面与真实的落差就很清楚：

债务与流动性的四层拆解：从账面净债务到表外承诺

**总有息债务** 短债 ＋ 长期债

−

**非受限现金** 须剔受限现金

＝

**账面净债务** 负值即净现金

＋

**租赁与表外** 账内租＋未起租

MSFT FY2026（亿美元）：非受限现金及短投 768.4 亿，账面债务 402.9 亿，账面净现金 365.5 亿；账内租赁负债 885.2 亿（含融资 665.9），另附注披露 3,291 亿未起租数据中心承诺。

AT&T（T）FY2025（亿美元）：非受限现金 182.3 亿（已剔除受限 2.9 亿），总债务 1,361.0 亿，账面净债务 1,178.7 亿；加经营租赁 225.2 亿后含租净债务达 1,403.9 亿。

Boeing（BA）FY2025（亿美元）：非受限现金及短投 294.0 亿（已剔除受限 7.4 亿），总债务 541.0 亿（84.6 亿一年内到期），账面净债务 247.0 亿，含租净债务 269.7 亿，另备 100 亿未动用循环信贷。

**点击切换三家公司（单位：亿美元）。比较同业杠杆时，须核对双方是否统一包含租赁负债与短期投资，并确认已剔除受限现金。**

最容易看走眼的是图里第一行：**Microsoft Corporation**（MSFT）主表看似握有 365.5 亿美元净现金，可加上 Note 13 的 885.2 亿美元账内租赁后，含租口径直接翻成净债务，表外还挂着 **3,291 亿美元**未起租数据中心承诺。[^msft-10k] 同样，T 计入经营租赁也会多出两百多亿美元净债——跨公司比较杠杆，先要对齐租赁与受限现金口径（附注核对，单位 M 美元：BA 2025 年末现金流量表期末余额 11,663，扣减归于投资科目的 742 受限现金后，自由现金及等价物为 10,921；T 同期 293 受限现金分列于流动资产 157 与其他非流动资产 136，账面总债务 136,100 已含 1,382 融资租赁，另将 3,581 流动经营租赁列在应付及应计费用内、18,943 非流动经营租赁单列。MSFT FY2026 账面现金及短投 76,843，债务面值 46,136 扣减未摊销折价及发行费 1,081、套保公允价值调整 11 与债券置换溢价摊销项 4,750 后得账面债务 40,294；66,594 融资租赁拆列在 Other Current Liabilities 4,290 与 Other Long-term Liabilities 62,304，21,925 经营租赁拆列在 Other Current Liabilities 5,393 与 Operating Lease Liabilities 16,532；3,291 亿美元未起租租赁将于 FY2027 至 FY2033 陆续起租，租期 1 至 20 年）。

[^we-10k-22]: WeWork Inc.，[FY2022 Form 10-K（截至 2022-12-31）](https://www.sec.gov/Archives/edgar/data/1813756/000181375623000016/we-20221231.htm)，2023-03-29 提交，合并资产负债表经营租赁负债（16,496 M 美元）及附注未来未折现最低租赁承诺（279 亿美元）。

[^svb-fed]: Board of Governors of the Federal Reserve System，[Review of the Federal Reserve's Supervision and Regulation of Silicon Valley Bank](https://www.federalreserve.gov/publications/files/svb-review-20230428.pdf)，2023-04-28，关于 2022 年末 913 亿美元 HTM 债券、逾 150 亿美元未实现亏损与 2023-03-09 单日 420 亿美元存款挤兑的官方复盘。

[^ba-10k]: The Boeing Company，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/12927/000162828026004357/ba-20251231.htm)（2026-01-30 提交，含 FY2023–FY2025 三年比较报表），Consolidated Statements、Debt（含 100 亿美元循环信贷与 2026–2030 年到期表）、Leases、Cash Flows（含 742 M 美元受限现金及 9,672 M 美元资产处置收益）与 Shareholders’ Equity（含 2024 年 10 月普通股与 6.00% A 系列强制可转优先股发行条款）。

[^t-10k]: AT&T Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/732717/000073271726000120/t-20251231.htm)（2026-02-09 提交，截至 2025-12-31），Consolidated Statements、Debt（含 120 亿美元循环信贷 3.75 倍净债务／EBITDA 契约、2026–2030 年到期利率阶梯及 2025–2026 年新发债票息）、Leases 与 Restricted Cash 附注。

[^msft-10k]: Microsoft Corporation，[FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm)（2026-07-29 提交，截至 2026-06-30），Consolidated Balance Sheets、Other Income (Expense), Net、Note 10 Debt 与 Note 13 Leases（含 66,594 M 美元融资租赁、21,925 M 美元经营租赁及 3,291 亿美元未起租数据中心等租赁承诺）。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/debt-financing-cash-troughs/#nb-e05-debt-structure) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/debt-financing-cash-troughs.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/debt-financing-cash-troughs.md)

<!-- Generated from published notebook Markdown. -->

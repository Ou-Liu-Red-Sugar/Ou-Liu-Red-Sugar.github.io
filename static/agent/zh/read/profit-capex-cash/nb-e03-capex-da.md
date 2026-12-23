# 利润、折旧摊销与真实现金支出

NB-E03 · 利润、资本开支与现金 · 修订于 2026-12-08

前两篇[《三张财报与经营活动》](https://ou-liu-red-sugar.github.io/zh/notebook/three-financial-statements/)与[《收入、回款与营运资本》](https://ou-liu-red-sugar.github.io/zh/notebook/revenue-collections-working-capital/)留下一道悬念：Microsoft（MSFT）在 FY2026 的营业利润比上年多赚 267 亿美元，可全年自由现金流反而从 716.11 亿美元跌至 669.87 亿美元。[^msft-fy26]

应收与存货只能解释短期周转错期，把利润与现金拉开上千亿美元鸿沟的，是长期资产的**资本开支**（Capital Expenditures，简称 CapEx）及其**折旧与摊销**（Depreciation & Amortization，简称 D&A）。同一份财报换用 **EBIT**、**EBITDA**、**所有者盈余**（Owner Earnings）和**自由现金流**（Free Cash Flow，简称 FCF）去量，会得出截然不同的盈利印象。

企业花出去的钱，在会计上先过一道**费用化**与**资本化**的分岔口。薪酬、房租这类当期耗尽的支出，直接全额扣减利润并流出经营现金流；买厂房、光刻机或 AI 服务器，现金在付款当天全额从投资现金流流出，账面先记为**固定资产**（PP&E），再按预计年限分年计提**折旧**（外购专利与软件等有限寿命无形资产则计提**摊销**；设备原值与累计折旧备抵的底层记账方式见[《复式记账的守恒结构：Debit / Credit 方向、科目表与会计分录》](https://ou-liu-red-sugar.github.io/zh/accounting/double-entry-debits-credits-coa/#ac-02-chart-of-accounts)）。这里藏着一项常令成长股失真的会计不对称：按 US GAAP（ASC 730）规则，一般研发和获客费用当期费用化，合资格软件开发（ASC 350-40／985-20）与合同取得佣金可以资本化，而 IFRS（IAS 38）／香港 HKAS 38／中国大陆 CAS 6 则允许达标开发阶段支出资本化，因此跨区或轻资产成长股的当期账面营业利润常有口径差；不过对于同一笔现金支出，费用化还是资本化的会计分类本身并不会降低同口径 FCF。

正是这种“花钱在前、记账在后”的错位，让不少人误把折旧当成不用掏钱的纸面扣除。Warren Buffett 在 2003 年 Berkshire Hathaway 股东大会上直言，折旧其实是“反向浮存金”（reverse float）：企业先垫出真金白银，利润表里每年的折旧不过是那笔前置支出的延迟入账。[^munger-2003]

当企业处在不同资本周期时，**CapEx / D&A**（资本开支与折旧摊销之比）直接决定了账面利润和自由现金流谁高谁低：

- **扩张期**（CapEx 远高于 D&A）：提前为未来三到五年买设备建厂，当期现金流出远超存量折旧，利润与 CFO 明显高于 FCF。
- **稳态期**（CapEx 约等于 D&A）：设备价格与技术代际平稳时，年度更新支出贴近折旧；若营运资本平稳，利润会逐步向 FCF 收敛。
- **收获、轻量化或透支期**（CapEx 持续低于 D&A）：账面 FCF 会显得高于利润；需先排除并购摊销虚高、大额建厂刚完工转入收获期、向特许经营等轻资产转型或单位设备降价等良性因素，再判断是否在推迟必要更新、透支未来竞争力。

除了金额错位，长期投资还有两到三年的**投产时滞**。按 US GAAP 与 IFRS 准则，建厂装机阶段的投入先挂在**在建工程**（CIP / EUI）科目，完工投用前不提折旧；一旦转固，折旧立刻按年限全额压向毛利率，哪怕新产能还在爬坡（以 MSFT FY2026 Form 10-K Note 1 与 Note 6 为例：服务器与网络设备按 2—6 年直线法折旧，期末原值达 2,158.74 亿美元，建筑与改良按 5—15 年、内部使用软件按 3 年折旧，另有 346 亿美元数据中心在建合同承诺。TSMC（TSM）在 FY2025 Form 20-F Note 5 与 Note 15 中披露：机台按 5 年、无尘室与机电系统 10 年、主厂房 20 年直线折旧，建设期符合条件的借款利息亦资本化。此外，部分重资产企业通过融资租赁或供应商分期融资采购设备，现金流出可能落在融资现金流而非投资活动 CapEx 行，例如 AT&T（T）FY2025 除 208.42 亿美元现金 CapEx 外，还在融资活动支付了 11.81 亿美元供应商融资款）。[^msft-10k]，[^tsmc-20f]，[^att-10k]

从资本开支到折旧的四阶段时滞：机理与实证

资本开支到折旧的四阶段路径：建设安装期现金大额流出、在建工程折旧为零；完工转固期起提折旧但产能爬坡；满产期摊薄固定折旧；存量稳态期利润与 FCF 收敛。

MSFT FY2024 至 FY2026 固定资产 CapEx 与折旧爬坡（亿美元）：CapEx 分别为 445、646、1,159；折旧费用分别为 152、220、343，滞后明显。

TSMC FY2025 在建工程蓄水池（M 新台币）：全年 CapEx 1,272,411（约 409 亿美元）、D&A 688,096，期末在建及安装中设备高达 1,518,996，占自用固定资产净值 41.2%。

**点击切换四阶段路径与 MSFT、TSM 实证。数据来自 MSFT FY2026 10-K 与 TSM FY2025 20-F。**

[^msft-fy26]: Microsoft Corporation，[FY2026 Q4 及全财年业绩公告（EX-99.1）](https://www.sec.gov/Archives/edgar/data/789019/000119312526323632/msft-ex99_1.htm)，2026-07-29，截至 2026-06-30 的利润表、现金流量表与分部业绩原件。

[^munger-2003]: Warren Buffett & Charlie Munger，[2003 年 Berkshire Hathaway 股东大会下午场实录](https://buffett.cnbc.com/video/2003/05/03/afternoon-session---2003-berkshire-hathaway-annual-meeting.html)，2003-05-03，CNBC Berkshire Hathaway Archive 第 17 问。

[^msft-10k]: Microsoft Corporation，[FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm)，2026-07-29 提交 SEC，Note 1 固定资产折旧年限政策、FY24—FY26 三年现金流量表与 Note 6 Property and Equipment 附注。

[^tsmc-20f]: Taiwan Semiconductor Manufacturing Company Limited，[FY2025 Form 20-F](https://www.sec.gov/Archives/edgar/data/1046179/000162828026025362/tsm-20251231.htm)，2026-04-16 提交 SEC，Item 4 资本开支披露、合并利润表与现金流量表、Note 5 会计政策及 Note 15 Property, Plant and Equipment。

[^att-10k]: AT&T Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/732717/000073271726000120/t-20251231.htm)，2026-02-09 提交 SEC，Consolidated Statements of Income、Cash Flows 与 Note 22 Supplier and Vendor Financing Programs。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/profit-capex-cash/#nb-e03-capex-da) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/profit-capex-cash.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/profit-capex-cash.md)

<!-- Generated from published notebook Markdown. -->

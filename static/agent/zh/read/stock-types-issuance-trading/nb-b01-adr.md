# ADR 与存托安排

NB-B01 · 股票的类型、发行与交易形式 · 修订于 2026-11-26

除了直接买公司发行的股票，我们在市场上买到的也可能是存托证券。[《股票、公司与股价》](https://ou-liu-red-sugar.github.io/zh/notebook/stocks-company-price/)里提到的 SKHY 就在美国市场交易，每份对应十分之一股 SK hynix（000660）韩国普通股。这两边怎样连在一起，顺着托管和存托的安排就能看明白。[^adr]，[^skhy]

韩国原股存入当地托管机构，托管方确认收妥后，存托银行据此发行相应的存托证券。在 SKHY 的公开存托文件中，Citibank 担任存托银行，Korea Securities Depository（KSD）担任韩国托管机构。投资者在美股市场买入已有的 SKHY 时，持有的是存托证券，买款付给卖方，原股仍留在托管安排中。与二级市场转让已有股份一样，市场上转让已有存托凭证也不会为 SK hynix 带来新增融资。[^skhy-terms]

SKHY 的存托渠道

原股一侧SK hynix 普通股

托管机构KSD

存托银行Citibank

SKHY 持有人美国市场

形成凭证：韩国原股存入托管，托管机构确认存入后，存托银行发行相应的 SKHY，投资者取得 SKHY。

现金分红：SK hynix 派发韩元分红，款项经托管机构转到存托银行，换成美元并扣除有关税费后，分配给 SKHY 持有人。

投票：SKHY 持有人按通知发出投票指示，存托银行依约办理，经托管安排对相应原股表决。

注销提取：持有人交回 SKHY，存托银行注销凭证，经托管安排交付相应原股，持有人提取原股。

**右箭头（→）从原股一侧流向 SKHY 持有人，左箭头（←）反向。**

存托机构还要处理持有期间的事务。公司支付现金分红后，款项经托管与存托安排处理，再分配给存托证券持有人；公司信息和投票事项也通过这条渠道传递，持有人按通知发出投票指示，再由存托机构依约办理（SKHY 公开存托文件规定，现金分红换成美元、扣除有关税费后分配；投票指示须及时提交，并对应整股股份。费用、汇兑和投票程序会影响持有人实际收到的现金及权利行使）。[^skhy-terms]

存托凭证与原股之间还可以按规定转换：存入原股可以形成相应凭证，交回凭证注销则可以提取对应原股。不过双向转换受券商支持、存托费用及两地市场规则约束；若遇外资持股上限或存托银行关闭创设窗口（如部分韩国、台湾热门标的），套利通道受阻便会令 ADR 长期维持高额溢价，持有期间还需留意存托银行按股收取的年度托管费，以及发行人主动设立的“有赞助 ADR”与机构自行发行的“无赞助 ADR”在信息披露上的差异（办理转换还涉及文件、税费、适用规则和处理时间；发行或注销费用之外，也可能有登记、通讯及汇兑成本）。有了这层联系，就可以继续比较[《股票、公司与股价》](https://ou-liu-red-sugar.github.io/zh/notebook/stocks-company-price/)中的两地价格：除了统一股数和币种，还要考虑买卖时点、转换条件与交易成本，两个市场显示的价差才有具体含义。[^skhy-terms]

认清底层是哪家公司以后，我们还要弄清手里实际拿着什么。直接持有的股份由公司发行，权利写在股份类别里；SKHY 这样的存托证券由存托银行发行，分红、投票和转换都要经过存托渠道。围绕同一只股票，市场上还有代币化产品、个股期货和股票永续等形式，对应的权益与资金要求各不相同，按需专题[《个股期货、股票永续与代币化股票》](https://ou-liu-red-sugar.github.io/zh/notebook/#topic-K)会把它们放在一起比较。

回到直接持有的股份，公司还会通过分红、回购和增发改变每股能分到什么。下一篇[《股东回报：分红、回购与增发》](https://ou-liu-red-sugar.github.io/zh/notebook/shareholder-returns-buybacks-issuance/)从 AAPL 的分红与回购讲起。

[^adr]: [SEC：Investor Bulletin—American Depositary Receipts](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-88)，2012-08-17。

[^skhy]: [Citi：SK hynix 存托项目](https://depositaryreceipts.citi.com/adr/guides/estfee.aspx?cusip=78392B206&pageId=15&subpageID=114)，SKHY、普通股 ISIN KR7000660001、ORD:DR 1:10；2026-09-24 读取。

[^skhy-terms]: [SKHY 的 F-6 所附公开存托协议格式](https://www.sec.gov/Archives/edgar/data/2120882/000119380526000898/e665622_ex99-a.htm)，2026-07-01 提交；定义 1.4、1.12、1.16，条款 2.2–2.8、4.1、4.9–4.10、4.13，附录 A、B。采用公开协议格式中的存股、托管、发行、分配、投票及注销机制，未将其标作最终签署协议。ADR 是凭证名称，ADS 是凭证所代表的美国存托股份额，正文按每份 SKHY 对应权益讲解。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/stock-types-issuance-trading/#nb-b01-adr) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/stock-types-issuance-trading.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/stock-types-issuance-trading.md)

<!-- Generated from published notebook Markdown. -->

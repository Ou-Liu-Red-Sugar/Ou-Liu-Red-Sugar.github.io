# 内部交易抵销与总部共同成本

NB-E04 · 分部、共同成本与合并 · 修订于 2026-12-08

回到开头那道差额：为什么把 KO 各分部直接相加，收入会多出约 10.1 亿美元、营业利润会多出 18.2 亿美元？拆开看，偏差来自两道各自独立的扣减。

第一道挡在收入端，叫**分部间内部交易抵销**（Intersegment Eliminations）。在 KO 内部，欧洲和亚太浓缩液大区常常要把糖浆卖给集团自己控股的装瓶厂；对大区经理来说，货发出去理当记成收入，装瓶厂也得记成进货成本，不然两边都没法考核。可站在母公司股东角度看，这批糖浆压根没卖出公司大门，不过是从左手口袋倒进了右手口袋，合并报表时必须把这笔内部收入和内部成本同步冲掉（如果期末这批货还压在自营装瓶厂仓库里、尚未卖给外部超市或消费者，连浓缩液分部内部确认的未实现毛利也要一并剔除。KO FY2025 五大经营分部向自营装瓶厂供应浓缩液共产生 1,009 M 美元内部收入——仅 EMEA 680 与 Asia Pacific 310 两区便占了 990——合并时与营业成本同步抵销，总收入从 48,950 回到 47,941 M 美元；GOOGL 内部算力与办公多按成本分摊，收入调节项主要来自未分配的外汇套保损益 −127 M 美元，三分部之和 402,963 扣除此项后得合并收入 402,836 M 美元）。[^ko-10k]，[^googl-10k]

第二道挡在利润和资本端，叫**总部未分配共同成本**（Corporate / Unallocated Expenses）。一家跨国集团总有一些花销很难硬派给某个分部——全球品牌治理、法务诉讼、高管与总部职能，以及 GOOGL 里同时喂养搜索、YouTube 和云业务的通用前沿 AI 研发。硬按收入比例分摊反而容易失真，公司干脆把它们留在集团层单独记账；虽然挂在分部外面，花出去的每一块钱却都由全体股东实打实买单。同样挂在集团层、不拆进单个经营分部的，通常还有公司整体的债务利息与所得税。合起来，分部营业利润走到合并营业利润的账目关系就是：

\[
\text{合并营业利润}=\sum_{i}\text{经营分部营业利润}_{i}+\text{分部间未实现利润抵销}+\text{总部未分配共同损益}.
\]

从分部加总到合并利润：漏扣总部成本高估约 13%（FY2025）

切换公司查看单家勾稽桥 · 单位：M 美元

五大分部直接相加

15,578 M

漏扣总部高估 +13.2%

  扣总部 −1,816

合并营业利润

13,762 M

总部另担 585 M 资本开支

  联营与息税

归母净利润

13,107 M

联营 +2,031 · 息税 −2,656 · 少数股东 −30

三大分部净额

145,799 M

已含 Other Bets −7,515

  扣总部 −16,760

合并营业利润

129,039 M

漏扣总部高估 +13.0%

  营业外调节

合并净利润

132,170 M

含股权公允重估 +24,080

**点击切换两家巨头 2025 财年勾稽桥。细分大区与营业外调节项可在下方互动合并桥逐项开关核对。**

把 KO 和 GOOGL 切过来对比，会发现一个很扎眼的比例：两家生意完全不搭边，漏扣总部共同成本却都让测算出的营业利润虚高了约 **13%**。平时看卖方报告或自己做**分部加总估值**（Sum of the Parts，简称 SOTP），最容易犯的错正是顺手给各经营分部套完倍数，却把这一大块总部开销丢在脑后。其实这部分钱支撑着主业运转，删掉总部、砍掉通用 AI 研发，Google Services 和 KO 各大区不可能照常赚钱；估值时要么按动因分摊回各分部利润，要么在加总结果里把永续总部费用折现扣掉。另外别只盯着利润表——KO 总部当年还背着 5.85 亿美元资本开支，占了全公司近三成，漏掉这笔投入，各分部的自由现金流也会显得比真实情况漂亮得多（KO FY2025 总部 −1,816 M 美元亏损由全球战略、平台服务、法务与重组相关的 1,915 M 美元销售、一般及行政费用（SG&A）和 216 M 美元其他营业费用构成，被少量收入与成本冲减项部分冲抵，总部 CapEx 585 M 美元占全公司 2,112 M 美元的 27.7%；GOOGL 的 Alphabet-level 未分配亏损则从 2023 年的 −9,186、2024 年的 −10,541 扩至 2025 年的 −16,760 M 美元，主要承载全集团共享的前沿 AI 研发薪酬与算力折旧）。[^ko-10k]，[^googl-10k]

不过同样是亏损项，**总部共同成本**和**独立的亏损孵化业务**在估值里不能按同一把尺子处理。拿 GOOGL 的 Other Bets（含 Waymo 等项目，当年亏损约 75.2 亿美元）来说，它在合并利润表里实实在在消耗现金，分析时当然不能假装看不见；可如果因为它在亏钱，就拿成熟主业 25 倍市盈率直接去乘这笔亏损，把它算成一个近两千亿美元的“负资产”，显然不合常理——毕竟没人会倒贴两千亿美元把 Waymo 送出去。对这类可独立拆分的探索性业务，更合理的做法是从主业盈利里拆出来单独看：参考外部融资估值或期权价值，再扣掉它走向盈亏平衡前预计还要烧掉的现金。

[^ko-10k]: The Coca-Cola Company，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm)，2026-02-20 提交 SEC，Item 1（2025-01-01 撤销 Global Ventures 分部）、Consolidated Statements of Income / Balance Sheets / Cash Flows、Note 6（Equity Method Investments）与 Note 20（Operating Segments）。

[^googl-10k]: Alphabet Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm)，2026-02-05 提交 SEC，Consolidated Statements of Income、Note 3（Non-marketable Equity Securities）、Note 7（Other Income (Expense), Net）、Note 10（Waymo / Noncontrolling Interests）与 Note 15（Information about Segments and Geographic Areas）。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/segments-shared-costs-consolidation/#nb-e04-eliminations-shared) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/segments-shared-costs-consolidation.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/segments-shared-costs-consolidation.md)

<!-- Generated from published notebook Markdown. -->

# 结构化三层底稿与裸写研报实证对照

NB-I01 · Agent 协作分工：机制判断与事实核对 · 修订于 2026-12-02

传统单文件研究报告把原始数据、计算过程和投资观点揉在同一段散文里。一旦让 Agent 照这种格式“一键生成”复杂公司分析，哪怕文中混进了一个错误的附注数字或一处过时的会计口径，流畅的修辞也会把它严密包住，肉眼通读极难察觉。

更稳妥的防错做法，是把单家公司的研究底稿物理拆成**三层独立文件**——一手原件摘录层、确定性程序验算层与机制判断留档层——让出处核对、数学复算与商业推理各自独立验收（第一层每条数据强制绑定 SEC EDGAR 申报文件、附注编号、会计期间与原文定位，隔绝二手媒体转述；第二层依据统一 Inline XBRL 词典自动重算资产负债表平衡、自由现金流调节、索取权桥接与路径加权期望，恒等式偏差直接报错停机；第三层专供研究者留档路径权重依据与双向证伪指标）。[^sec-ixbrl]

复杂财报协作实证：直接让 Agent 写综合研报 vs. 三层结构化底稿

单一指令裸写研报

事实、心算比率、观点混在同一篇流畅散文里

读着顺畅 · 极难验错

UNH 复杂附注失真

二手摘要拼凑，易张冠李戴乃至编造无法定位的附注出处；缺行号与申报表项绑定。

CAT 分部与时态误读

把铁路内部分部重划写成“资产剥离”夸大偏差；反方论述为凑圆价差顺手模糊时态。

NVDA 科目漏算

漏读 341.43 亿流动有价债，将净现金龙头误判为净负债；缺少资产负债表前四行交叉恒等式校核。

第一层：一手原件底稿

- 绑定 10-K / 10-Q / 8-K，注明表名、附注与期间
- 查无原件定位一律退回

拦下 UNH 幻觉与 CAT 误读

第二层：程序验算底稿

- 自动复算三表恒等式，校验广义现金与全口径债
- 验算 ∑w_i + r = 1 闭合

补回 NVDA 341.4 亿短投

第三层：机制判断底稿

- 因果路径与瓶颈权重 · 带截止日双向证伪线
- 事前冻结供 1–3 年复盘

错因可精确落到具体哪一层

**点击切换两种协作流程。UnitedHealth Group（UNH）、Caterpillar（CAT）与 NVIDIA（NVDA）的实证纠错均源于把原件定位与程序复算从散文中独立拆出（具体九类财报口径排雷细案集中收在收官篇[《事前留档、口径排雷与前向基本面复盘》](https://ou-liu-red-sugar.github.io/zh/notebook/forward-review-accounting-traps/)，本篇聚焦分工契约本身）。**

这三层分开以后，审核效率反而成倍提高：研究者不再需要逐字怀疑一篇两万字长文里的每个百分比，可优先抽检第一层原件链接与第二层恒等式报警，把主要精力收回第三层的商业机制推演上。不过这套分工仍有两道不能放手的边界：一是**程序恒等式能抓算术错，抓不住 Agent 对未入表文字附注的静默漏读**（如隐藏的债务契约触发条款、SPV 担保或管理层口径微调，抽出的数字本身完全配平），重大仓位仍需人工定向精读关键附注；二是 **Inline XBRL 与季度 Reg FD 属美股本土标准**，港股、A 股、欧洲及日韩市场常见半年报 PDF 与较稀疏的机器标签，取数颗粒度与披露时滞需因地制宜。[^unh-q3]，[^cat-q3]，[^nvda-q2]

[^sec-ixbrl]: U.S. Securities and Exchange Commission，[Inline XBRL Structured Data Overview](https://www.sec.gov/structureddata/inline-xbrl)，2026-12-02 查阅，关于机读 XBRL 标签与人读财务报表统一披露及 EDGAR 数据核对的官方规范。

[^unh-q3]: UnitedHealth Group Incorporated，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/731766/000073176626000266/unh-20260930.htm)，2026-11-03 提交，复杂医疗保险分部消抵与准备金附注结构。

[^cat-q3]: Caterpillar Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)（2026-11-04，Note 16 分部重分类与 1.5 GW 产能计划）及 [Q2 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000046/cat-20260630.htm)。

[^nvda-q2]: NVIDIA Corporation，[Q2 FY2027 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm)，2026-08-26 提交，资产负债表现金及等价物（224.43 亿美元）与流动有价债务证券（341.43 亿美元）。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/agent-collaboration-judgment-verification/#nb-i01-layered-dossier) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/agent-collaboration-judgment-verification.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/agent-collaboration-judgment-verification.md)

<!-- Generated from published notebook Markdown. -->

# 结构化三层底稿与裸写研报实证对照

NB-I01 · Agent 协作分工：机制判断与事实核对 · 修订于 2026-12-24

传统单文件研究报告把原始数据、计算过程和投资观点揉在同一段散文里。一旦让 Agent 照这种格式“一键生成”复杂公司分析，哪怕文中混进了一个错误的附注数字或一处过时的会计口径，流畅的修辞也会把它严密包住，肉眼通读极难察觉。

底稿里可以把原件摘录、计算和判断分开保存。发现一项差错时，先找到最早出错的那一步，再检查哪些结论用到了它。原件摘录写清表名、日期、行名和单位。计算保留输入和公式，例如按现金流量表复算自由现金流。判断则写清哪条材料支持哪一句话，还有什么情况也能解释同一组数字。[^sec-ixbrl]

复杂财报协作实证：直接让 Agent 写综合研报 vs. 三层结构化底稿

单一指令裸写研报

事实、心算比率、观点混在同一篇流畅散文里

读着顺畅 · 极难验错

UNH 复杂附注失真

二手摘要拼凑，易张冠李戴乃至编造无法定位的附注出处；缺行号与申报表项绑定。

CAT 分部与时态误读

铁路业务从一个分部调到另一个分部，摘要却把它写成了出售资产。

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

- 哪些判断还有别的解释？下一份材料能核对哪一项？
- 事前冻结供 1–3 年复盘

错因可精确落到具体哪一层

**核对 UnitedHealth Group（UNH）、Caterpillar（CAT）和 NVIDIA（NVDA）的材料时，可以先从摘要回到原表，再复算引用的数字。**

比如，发现 CAT 某个分部少了一项业务，得接着查其他分部有没有多出同一项。收入是否仍在合并报表里，跟这笔收入划到哪个分部，是两个问题。[^cat-q3] 查 UNH 的出处和 NVDA 的现金流量表时，同样可以先核对表名、报告期间和原始行名，再看程序取的是哪个数。[^unh-q3]，[^nvda-q2]

[^sec-ixbrl]: U.S. Securities and Exchange Commission，[Inline XBRL Structured Data Overview](https://www.sec.gov/structureddata/inline-xbrl)，2026-12-02 查阅，关于机读 XBRL 标签与人读财务报表统一披露及 EDGAR 数据核对的官方规范。

[^cat-q3]: Caterpillar Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)（2026-11-04，Note 16 分部重分类与 1.5 GW 产能计划）及 [Q2 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000046/cat-20260630.htm)。

[^unh-q3]: UnitedHealth Group Incorporated，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/731766/000073176626000266/unh-20260930.htm)，2026-11-03 提交，复杂医疗保险分部消抵与准备金附注结构。

[^nvda-q2]: NVIDIA Corporation，[Q2 FY2027 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm)，2026-08-26 提交，资产负债表现金及等价物（224.43 亿美元）与流动有价债务证券（341.43 亿美元）。

---

[原文位置](https://ou-liu-redsugar.com/zh/notebook/agent-collaboration-judgment-verification/#nb-i01-layered-dossier) · [本篇全文](https://ou-liu-redsugar.com/llms/zh/notebook/agent-collaboration-judgment-verification.md) · [资料与口径](https://ou-liu-redsugar.com/agent/zh/agent-collaboration-judgment-verification.md)

<!-- Generated from published notebook Markdown. -->

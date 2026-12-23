# 研究者、Agent 与确定性程序的三方分工

NB-I01 · Agent 协作分工：机制判断与事实核对 · 修订于 2026-12-02

沿着前六卷建立的方法，评估一家大型公司往往要同时翻阅它和上下游七八家企业的年报、季报、重大事项公告与电话会记录。单靠个人肉眼精读，很容易因为精力耗尽只盯住熟悉的两三家公司；可一旦把研究交给自动化工具，又常滑向两种极端——要么把商业壁垒压缩成死板的量化打分公式，要么直接扔一句“帮我写一份深度投研报告”给 Agent，换回一篇行文流畅、却暗藏编造附注与算术硬伤的二手拼贴稿。

承接[《事实、判断与“价格不进权重”》](https://ou-liu-red-sugar.github.io/zh/notebook/facts-judgments-price-firewall/)的证据分层、[《盈利质量与可比口径》](https://ou-liu-red-sugar.github.io/zh/notebook/earnings-quality-comparability/)的财报清洗，以及[《对手盘分析、四分法拆解与前向更新》](https://ou-liu-red-sugar.github.io/zh/notebook/counterparty-analysis-firewall/)的复核框架，本篇作为卷七的起点，明确界定**研究者、Agent 与确定性程序**在广谱一手研究里的职责边界。

在基本面研究里，把人类、Agent 与确定性代码混成一团使用，往往会把三者各自的短板叠加在一起：语言模型擅长跨文档阅读与抽取结构，却容易在多步加减乘除与长串附注页码上出现幻觉；程序代码算得零误差且严守时间截断，却读不懂新合同条款里的议价权转移；研究者善于洞察商业机制与取舍赔率，覆盖宽度却远不及工具。

让三方各守一摊、互不越界，广谱研究才能同时兼顾覆盖面与可核查精度：

广谱一手研究的三方协作契约：机制判断、广谱检索与确定性验算

每类工作交给最不容易出错的执行者，不把商业推理交给公式，也不把算账交给语言模型

研究者 · 机制与决策

- 提出决定性商业卡点问题，界定路径分叉与竞争壁垒
- 凭非价格事实定权重与余量，拍板账户门槛与仓位取舍

不允许外包给因子打分表

Agent · 广谱一手检索

- 批量扫描多公司 SEC 原件，抽取表外租约、担保与口径差
- 定位电话会原话与发言时态，依据原件起草对手盘钢人稿

不允许凭记忆裸算财务比率

确定性程序 · 算术与时间门

- 按提交日硬过滤防后见穿越，解析 Inline XBRL 科目与单位
- 复算三表恒等式、Minsky 覆盖，核对 ∑w_i + r = 1 与瀑布闭合

同输入必得完全相同复算值

**把“找原件”“做算术”“下判断”拆给三类执行者后，研究扩展到数十家上下游公司时依然能逐笔回溯。**

按这张契约运转，Agent 承担的是把十份 10-K 与电话会摊平到研究者案头的“广谱调研员”，确定性脚本充当冷酷无情的“复算会计”，而关于一门生意护城河深浅、产能消化节奏和该不该扣动交易扳机的最终主权，始终掌握在研究者手里。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/agent-collaboration-judgment-verification/#nb-i01-triad-boundary) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/agent-collaboration-judgment-verification.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/agent-collaboration-judgment-verification.md)

<!-- Generated from published notebook Markdown. -->

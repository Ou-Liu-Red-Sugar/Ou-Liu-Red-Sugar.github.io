# 为什么不套固定情景模板，也不做股价回测

NB-A05 · 事实、判断与“价格不进权重” · 修订于 2026-11-29

传统卖方报告习惯先摆好乐观、基准、悲观、极端（Bull / Base / Bear / Tail）四个对称抽屉，往往让“基准情景”不自觉地向当前股价靠拢，并用 5% 的尾部桶掩盖真实未知风险（四档模板的完整拆解与余量数学留到下篇[《业务路径、关键驱动与余量》](https://ou-liu-red-sugar.github.io/zh/notebook/business-paths-drivers-remainder/)展开）。

更贴合经营现实的做法，是从[《业务路径、关键驱动与余量》](https://ou-liu-red-sugar.github.io/zh/notebook/business-paths-drivers-remainder/)出发，顺着具体业务瓶颈推演未来 1–3 年的几条演化路径，同时单列一项显式**余量** \(r\)，满足 \(\sum w_i + r = 1\)。路径权重度量当前冻结证据对不同经营世界线的支持分配，余量则坦率标明“哪些世界尚未被任何路径完整刻画”，不拿虚构的全知比例自欺欺人。

拒绝事后拟合股价回测，按事后基本面价值验证研究质量

历史截面回测

站在已知结局的历史时点挑选解释得通的指标权重

大脑无法真正抹掉事后记忆

1. 未来信息泄漏（选股幸存偏差）

2. 单一利率／景气制度过拟合

3. 把机械规则误当市场规律

虚幻的预测自信

一旦利率或行业体制切换，样本外同步失灵

禁事后拟合，只做截断盲测／前向

T₀ 冻结研究输出

路径集合＋权重、当时价值区间、改主意信号与截止日

T₁ 实际经营落地

1–3 年后实际收入、利润率、CapEx 与稀释

不拿 T₁ 股价判对错

重算“当时值多少”

将实际经营数字代回原估值结构，核对价值区间落点

归因复盘

没问到／没搜到／读了没想到，写回研究日志

**点击切换视角。市场既对未来 1–3 年经营兑现高频重定价，也会在长久期成长股上把远期格局与利率变动一次性折回当下，路径是当下的推演而非算命；检验只能在真实经营数据落地后用事后基本面价值完成。**

同样重要的一条边界是**拒绝事后调参的股价拟合回测**。拿过去十年的股价和财报反复调参，大脑和代码都会无意间偷看已经发生的宏观结局，把单一低利率时代有效的经验当成铁律；若要借助历史周期训练框架，只允许严格按财报公开提交日（`filing_date`）截断输入、屏蔽后续信息的**历史闭环基本面盲测**（详见卷七[《事前留档、口径排雷与前向基本面复盘》](https://ou-liu-red-sugar.github.io/zh/notebook/forward-review-accounting-traps/#nb-j03-forward-review)）。日常研究则坚持前向冻结：先在当下写清路径、价值区间与改主意条件，等 1–3 年后实际财报落地，再把实际经营数字代回原来的估值结构，核对“当初那家公司按实际结果算到底值多少钱”，借此把误差归类为没问到、没搜到还是读了没想到。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/facts-judgments-price-firewall/#nb-a05-anti-preset) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/facts-judgments-price-firewall.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/facts-judgments-price-firewall.md)

<!-- Generated from published notebook Markdown. -->

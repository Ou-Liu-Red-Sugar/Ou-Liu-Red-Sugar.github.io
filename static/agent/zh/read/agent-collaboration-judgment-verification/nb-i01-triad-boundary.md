# 研究者、Agent 与确定性程序的三方分工

NB-I01 · Agent 协作分工：机制判断与事实核对 · 修订于 2026-12-24

假如 Agent 找到一段电话会记录，说供应商“预计明年交货”，又从客户季报里找出一笔预付款，能把它们合在一起，写成供应商已经交了货吗？

在[《事实、推算与经营判断》](https://ou-liu-redsugar.com/zh/notebook/facts-judgments-price-firewall/)里，我们已经碰到过这类区别。要让另一个人能复查这句话，除了贴出原文，还得交代两份材料说的是不是同一批设备，款项属于哪一期，哪些地方仍需要判断。

查几十份文件时，Agent 可以先定位相关段落，把公司、日期和原句带回来。数字一多，交给程序复算更方便。至于一笔预付款能说明什么，得有人回到合同核对付款条件。

如果程序把两个数加得分毫不差，其中一笔却属于另一批设备，最后仍会算错。下面把三方要交给下一位核查的东西列出来。

广谱一手研究的三方协作契约：机制判断、广谱检索与确定性验算

每类工作交给最不容易出错的执行者，不把商业推理交给公式，也不把算账交给语言模型

研究者 · 机制与决策

- 界定要查的项目、合同与报告期间
- 判断材料能支持什么，记下还有哪些解释

不允许外包给因子打分表

Agent · 广谱一手检索

- 批量扫描多公司 SEC 原件，抽取表外租约、担保与口径差
- 找出电话会原话、发言人、日期和上下文

不允许凭记忆裸算财务比率

确定性程序 · 算术与时间门

- 按提交日硬过滤防后见穿越，解析 Inline XBRL 科目与单位
- 复算三表恒等式、Minsky 覆盖，核对 ∑w_i + r = 1 与瀑布闭合

同输入必得完全相同复算值

**把“找原件”“做算术”“下判断”拆给三类执行者后，研究扩展到数十家上下游公司时依然能逐笔回溯。**

按这张契约运转，Agent 承担的是把十份 10-K 与电话会摊平到研究者案头的“广谱调研员”，确定性脚本充当冷酷无情的“复算会计”，而关于一门生意护城河深浅、产能消化节奏和该不该扣动交易扳机的最终主权，始终掌握在研究者手里。

---

[原文位置](https://ou-liu-redsugar.com/zh/notebook/agent-collaboration-judgment-verification/#nb-i01-triad-boundary) · [本篇全文](https://ou-liu-redsugar.com/llms/zh/notebook/agent-collaboration-judgment-verification.md) · [资料与口径](https://ou-liu-redsugar.com/agent/zh/agent-collaboration-judgment-verification.md)

<!-- Generated from published notebook Markdown. -->

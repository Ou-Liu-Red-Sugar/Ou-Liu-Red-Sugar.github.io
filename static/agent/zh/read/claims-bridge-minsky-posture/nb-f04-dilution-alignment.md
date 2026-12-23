# 净股数路径与管理层一致性校验

NB-F04 · 索取权桥接、Minsky 融资姿态与普通股所得 · 修订于 2026-11-29

完成索取权桥接和融资节点后，普通股每股价值的最后一步落在分母——**净股数路径**（期初流通股减去期内回购股数，加上 RSU 与期权归属及路径融资增发股数）。其中只有一条铁律：**同一项稀释或成本在整座模型里只准计一次**——实操中有两条互斥但自洽的闭合路径，切忌混用：路径 A 若在预测期自由现金流（FCFF）里已将未来新授股权激励（SBC）按真实经营费用扣减，则分母净股数**只加回研究日（T=0）存量未归属股份（Overhang）**，不再把未来新授归属全额加进分母（否则构成分子分母双重扣减）；路径 B 若把未来新授归属全额计入分母股数膨胀，则分子需加回非现金 SBC 费用，同时单扣筹资现金流（CFF）中为员工代扣税流出的**净额结算真实现金**（即卷四[《盈利质量与可比口径》](https://ou-liu-red-sugar.github.io/zh/notebook/earnings-quality-comparability/)在 SNOW 报表里抓出的 6.73 亿美元现金流出）。同样地，未支付的回购款不能既留账面现金又扣减股数。评价管理层回购与稀释纪律时，也须结合内生再投资回报：当企业处于高 ROIIC 扩张窗口（如内生项目回报远超 \(k_u\)）时，暂停回购留存现金属理性配置，真正需要警惕的是股价低迷期固定美元授予包引发的逆周期加速稀释。

净股数路径与管理层一致性校验：只计一次铁律与两类极端样本

期末净股数 ＝ 期初 − 回购 + RSU/期权归属 + 路径融资增发；SBC 不在利润表与分母重复扣减

CAT：有 ROIC 考核，但无回购价限

- 薪酬锚定：OPACC ＋ 3 年 ROIC ＋ 相对 TSR
- 回购纪律：无回购价位上限约束
- 2026 前三季均价 ~$773/股 · 余授权 71.92 亿美元

→ 高位执行消耗现金，需单独校验估值赔率

AMZN：零回购叠加固定美元包 RSU

- 回购状态：自 2023 年起普通股回购为零
- 未归属 RSU：2.23 亿股（2027 年归属 0.99 亿股）
- 风险：股价低迷时固定美元包反向扩大授予股数

→ 利润表已扣费用，分母只计未抵扣净新增股数

**来源：CAT 与 AMZN 2026 年 DEF 14A 股东大会委托书及 Q3 2026 Form 10-Q；任何路径里的融资增发与 RSU 归属均只计一次。**

回购价格与管理层激励结构，直接决定净股数路径最终增厚还是摊薄留存股东价值，这正是[《资本配置、激励与每股结果》](https://ou-liu-red-sugar.github.io/zh/notebook/capital-allocation-incentives-per-share/)与管理层利益一致性核查的落脚点。[^cat-def14a-26]，[^cat-10q-26q3] 当高管考核只锚定营业利润、ROIC 与相对 TSR 而不设回购价位上限时，高位回购仍会消耗现金；而零回购叠加固定美元包股权激励，在股价低迷期则会反向放大未来授予股数。[^amzn-10q-26q3]，[^amzn-def14a-26]

把索取权桥接、双口径 Minsky 姿态与净股数路径全部锁定后，我们才拿到真正站得住脚的“模型推算的每股价值”。接下来进入[《价格位置、Risk-Reward 与替代比较》](https://ou-liu-red-sugar.github.io/zh/notebook/price-position-risk-reward-alternatives/)把当前市价放回这套价值区间做现实替代对照，一旦两者拉出明显缺口，再进入[《对手盘分析、四分法拆解与前向更新》](https://ou-liu-red-sugar.github.io/zh/notebook/counterparty-analysis-firewall/)请出站在对面交易的对手盘检验盲区。

[^cat-def14a-26]: Caterpillar Inc.，[2026 Form DEF 14A（股东大会委托书）](https://www.sec.gov/Archives/edgar/data/18230/000130817926000358/cat014496-def14a.htm)，2026-04-30 提交，高管年度 OPACC 与长期 ROIC／TSR 薪酬考核结构。

[^cat-10q-26q3]: Caterpillar Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)，2026-11-04 提交（截至 2026-09-30），MP&E 与 Cat Financial 补充合并表、合同负债、质保准备、担保上限及回购授权。

[^amzn-10q-26q3]: Amazon.com, Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)，2026-10-30 提交（截至 2026-09-30），债务面值、融资租赁、未起租租约、设备采购义务、对外投资及未归属 RSU 明细。

[^amzn-def14a-26]: Amazon.com, Inc.，[2026 Form DEF 14A（股东大会委托书）](https://www.sec.gov/Archives/edgar/data/1018724/000110465926041026/tm261382-1_def14a.htm)，2026-04-09 提交，高管股权激励与长期薪酬结构。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/#nb-f04-dilution-alignment) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/claims-bridge-minsky-posture.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/claims-bridge-minsky-posture.md)

<!-- Generated from published notebook Markdown. -->

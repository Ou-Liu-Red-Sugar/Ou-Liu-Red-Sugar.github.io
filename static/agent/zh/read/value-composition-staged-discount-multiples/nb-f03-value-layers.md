# 已有业务、再投资与终值

NB-F03 · 价值构成、分阶段折现率与倍数反推 · 修订于 2026-12-24

咖啡馆的算式假定增长率长期不变。实际经营中，一家店还能开多少年，新店要多久才能回本，附近什么时候会出现竞争对手，往往得分开看。

1. **已有业务的现金流**。先估计现有门店还能经营多久，逐年扣掉维持营业所需的投入。若租约到期就关门，最后一期还得计入设备处置收入和退租支出。
2. **竞争优势期 \(T_c\) 内的增量再投资价值**：企业把留存现金投向下一代产能或新产品时，只有在 \(\text{ROIIC} > r\) 的竞争优势窗口 \(T_c\) 内才能创造正净现值；若 \(\text{ROIIC} < r\)（如盲目扩建低良率产线），投得越多反而毁灭越多价值。[^mckinsey-roic]
3. **稳定经营后的价值**。把逐年估算结束以后的现金流折回最后一个估算期末，就得到终值。若沿用永续增长公式，长期增长率须低于折现率。增长需要的再投资也要从现金流里扣除。

经营价值的来源

先看现有资产，再看新投资能多创造多少价值

① 存量与显式期现金流

- 近期各年的自由现金流
- 存量资产剩余经济寿命（5 年服务器 vs 25 年管网）

不依赖新增扩张即可收回

② 优势期再投资（T_c）

- 取决于（ROIIC − r）利差与壁垒年限 T_c
- 若 ROIIC < r 则折损价值

连接定价权与资本配置

③ 稳态终值边界

- 边际新投回报收敛向 r，g_steady 受名义经济约束
- FCF/(r_ss−g)；ROIIC=r 时为 1/r_ss

阻断永续超额复利幻觉

经营资产价值

交下一篇索取权桥

**三层拆开后，能直观分清企业价值由存量零增长底座、优势期高 ROIIC 再投资和稳态超额永续各自贡献多少，以及现金流久期有多长。**

扩张期的自由现金流可能为负，原因可以很简单。开店的投入集中在头几年，营业收入却要在此后许多年里陆续收回。我们需要知道新店能多赚多少钱，还要知道这些钱要等多久。

[^mckinsey-roic]: Tim Koller, Marc Goedhart & David Wessels（McKinsey & Company），[A Long-Term Look at ROIC](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/a-long-term-look-at-roic)，关于美股长期 ROIC 行业持久性与竞争优势期均值回归的实证统计。

---

[原文位置](https://ou-liu-redsugar.com/zh/notebook/value-composition-staged-discount-multiples/#nb-f03-value-layers) · [本篇全文](https://ou-liu-redsugar.com/llms/zh/notebook/value-composition-staged-discount-multiples.md) · [资料与口径](https://ou-liu-redsugar.com/agent/zh/value-composition-staged-discount-multiples.md)

<!-- Generated from published notebook Markdown. -->

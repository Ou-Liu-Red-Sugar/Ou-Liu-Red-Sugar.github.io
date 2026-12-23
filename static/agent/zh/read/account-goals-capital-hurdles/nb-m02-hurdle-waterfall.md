# 宽漏斗高拒绝率：从毛回报到净进攻补偿

NB-M02 · 从账户目标与研究到资本取舍 · 修订于 2026-12-02

遵循风险收益守恒，组合里任何一笔进攻性股票仓位都不能只拿名义预期涨幅去跟 0% 比较，须先严格扣除三道现实成本，再检验剩下的**净进攻补偿**：

\[
\text{净进攻补偿} = \mathbb{E}[\text{毛年化回报}] - r_{\text{短债}} - c_{\text{保护}} - c_{\text{税费与换仓}}
\]

三道扣除项分别对应同币种无风险短债基准 \(r_{\text{短债}}\)、组合保护成本 \(c_{\text{保护}}\) 以及税费与换仓摩擦 \(c_{\text{税费与换仓}}\)。核算最后一项需将**交易执行成本**同**即期实现税负**拆开看：当前主流券商普遍低佣或零佣，大盘股纯换仓阻力很轻，真正大幅抬高门槛的是应税浮盈老仓卖出时当期触发的资本利得税（以美元账户 2026-10 末截面参考：\(r_{\text{短债}}\) 锚定 DTB3 票息等价 4.097%；\(c_{\text{保护}}\) 计入警戒期看跌价差与领口期权的摊销保费预算，呼应 AQR 关于保护成本不可免费取得的实证；免利得税账户下大盘股买卖价差与股息预扣常仅 0.05%–0.2%，低流动性中小盘滑点与跨境换汇点差另计；美股应税卖出浮盈老仓须叠加短期最高 37% 或长期 15%–23.8% 的联邦利得税）。[^fred-dtb3]，[^aqr-puts]

宽漏斗高拒绝率过关门槛瀑布（2 年持有期年化口径）

毛预期年化 **+14.5%** 含余量折价买点

① 扣短债基准 **−4.1%** DTB3 票息等价 · 余 +10.4%

② 扣保护成本 **−1.4%** 阶段对冲＋缓冲 · 余 +9.0%

③ 交易执行摩擦 **−0.1%** 低／零佣＋薄价差 · 余 +8.9%

净进攻补偿 **+8.9%** 净补偿门槛 +5% · ✓ 过关换仓

0% +5% 门槛 +10% +15%

毛预期年化 **+8.5%** 温和折价候选

① 扣短债与保护 **−5.5%** 4.1% + 1.4% · 余 +3.0%

② 扣交易价差 **−0.1%** 低／零佣很轻 · 余 +2.9%（灰区）

③ 应税实现利得税 **−3.2%** 仅应税卖浮盈仓触发 · 利得税才是大头

换仓净补偿 **−0.3%** ✕ 留原仓或短债

−2% 0% +5% +10%

**点击切换两类场景：对比无实现税大盘换仓与应税浮盈旧仓的净补偿落差。**

严谨核算应税账户时，需要将股票与短债替代同时折成**税后同口径**再相减（例如美债利息需按联邦普通所得税率缴纳，但豁免美国州及地方所得税；持有满一年的股票资本利得适用较低的长期联邦税率［0%、15% 或 20%］，持有未满一年则按普通税率计征［IRS Publication 550 与 Topic 409］。若卖出一只已有大幅未实现浮盈的老仓去换新股，相当于把本可递延多年的税款提前今天交掉，这笔提前流出的本金在未来几年损失的复利同样属于换仓门槛）。[^irs-pub550]，[^irs-tc409]

互动门槛瀑布：低佣免税换仓 vs. 应税浮盈利得税拖拽

切换账户税务结构并拖动毛回报与旧仓浮盈，直观看清何时换仓几乎零阻力、何时税单成为主障碍

新候选毛年化预期回报14.5%

短债无风险基准（DTB3）4.1%

拟卖出旧仓账面浮盈60%

保护成本拖拽 **−1.4 pp**

换仓税费年度预算 **−0.05 pp**

净进攻补偿 **+8.9 pp**

毛预期回报

起点

扣短债基准

机会成本

扣保护＋税

摩擦项

净进攻补偿

余量

漏斗判定结果 **达到预设净补偿门槛**

低／零佣金且无即期资本利得税：换仓执行价差摩擦仅约 −0.05 pp，几乎不构成换股阻力，只要新标的净进攻补偿（+8.9 pp）明显更优即可果断调仓。

**切回“零佣免利得税账户”可见换仓摩擦低至 −0.05 pp，远不足以拦住换股；切到“美股应税长期／短期浮盈换仓”后，提前实现的利得税（税款按两年线性均摊）才会拉高门槛。**

[^fred-dtb3]: Federal Reserve Bank of St. Louis FRED，[3-Month Treasury Bill Secondary Market Rate（DTB3）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31)，2026-10-29 观测值 4.00%（票息等价折算 4.097%），及同期 DGS10（4.98%）与 DBAA（6.47%）。

[^aqr-puts]: Roni Israelov（AQR Capital Management），[Pathetic Protection: The Elusive Benefits of Protective Puts](https://www.aqr.com/Insights/Research/White-Papers/Pathetic-Protection-The-Elusive-Benefits-of-Protective-Puts)，2018，关于组合下行保护显性成本的长期实证。

[^irs-pub550]: Internal Revenue Service，[Publication 550: Investment Income and Expenses](https://www.irs.gov/publications/p550)，美债利息联邦／州税区别与证券投资资本利得计税规则。

[^irs-tc409]: Internal Revenue Service，[Tax Topic No. 409: Capital Gains and Losses](https://www.irs.gov/taxtopics/tc409)，2026-12-02 查阅，短期与长期资本利得税率分层规则。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/account-goals-capital-hurdles/#nb-m02-hurdle-waterfall) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/account-goals-capital-hurdles.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/account-goals-capital-hurdles.md)

<!-- Generated from published notebook Markdown. -->

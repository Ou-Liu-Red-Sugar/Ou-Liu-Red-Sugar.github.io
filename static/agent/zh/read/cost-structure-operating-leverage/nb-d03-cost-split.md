# 从营业收入到营业利润：成本怎样分流

NB-D03 · 成本结构与经营杠杆 · 修订于 2026-11-27

同样卖芯片、同样背着千亿美元级晶圆厂，两家半导体龙头在 2025 财年却交出了截然相反的利润表：**Taiwan Semiconductor Manufacturing Company**（TSM）营收增长 31.6%，营业利润跃升 46.4%[^tsmc-20f]；同期 **Intel Corporation**（INTC）设计部门赚走 127.4 亿美元，自建晶圆代工部门却因产能填不满巨亏 103.2 亿美元，拖累全公司合并营业利润转负[^intc-fy25]。

反差背后运转的是同一套成本力学。前五篇走通了[《客户、产品与收费方式》](https://ou-liu-red-sugar.github.io/zh/notebook/customers-products-pricing/)、[《收入增长与市场预期》](https://ou-liu-red-sugar.github.io/zh/notebook/revenue-growth-expectations/)以及[《三张财报与经营活动》](https://ou-liu-red-sugar.github.io/zh/notebook/three-financial-statements/)至[《利润、资本开支与现金》](https://ou-liu-red-sugar.github.io/zh/notebook/profit-capex-cash/#nb-e03-capex-split)的现金底座，这一篇带着折旧与成本视角回到企业内部：从采购、生产与履约开始，看同样 100 美元收入变动，怎样在不同成本结构下折出完全不同的利润振幅。

企业收到一笔货款后，账上支出按是否随产量同步增减，分流为两条通道。多卖一件就同步多付的属于**变动成本**，如商超进货、晶圆厂硅片耗材与支付抽佣；满产停机都照付不误的属于**固定成本**，如厂房折旧、核心研发薪酬与基础租金（现实里不少支出属于半变动成本，例如基础电费叠加生产电度、底薪叠加销售提成；分析时按其随销量变动的斜率拆入变动与固定两部分即可）。

营业收入扣掉变动成本后剩下的部分叫**边际贡献**（Contribution Margin），它先用来填满企业的固定成本池。填满之前公司处于亏损区；一旦越过**盈亏平衡点**，后续每一美元边际贡献几乎直接落进营业利润（设边际贡献率为 \(m = 1 - \text{变动成本率}\)、固定成本为 \(F\)，则盈亏平衡收入 \(S_{\text{BE}} = F / m\)。例如边际贡献率 80%、固定成本 60 M 美元的公司，收入跨过 75 M 美元后开始盈利）。

收入怎样流向营业利润：变动成本、边际贡献与盈亏平衡

先扣随量变动的支出，再用边际贡献填满固定成本池

营业收入

均价 P × 销量 Q

分支一：变动成本

原料、运费、抽佣（随 Q 同步增减）

分支二：边际贡献

先填固定成本 · 盈亏平衡线

固定成本池

折旧、研发 · 未填满即亏

营业利润 EBIT

跨线溢出 · 放大弹性

**经营杠杆系数 DOL ＝ 边际贡献 ÷ 营业利润。固定成本占比越高、越贴近盈亏平衡线，收入每变动 1% 引发的利润振幅就越陡。**

经营杠杆系数（Degree of Operating Leverage，简称 DOL）等于边际贡献除以营业利润，用来度量收入每变 1% 时利润的放大倍数。固定成本越重，分母营业利润远小于分子边际贡献，DOL 越高。更重要的是，**DOL 会随产能位置动态漂移**：收入越贴近盈亏平衡线，杠杆越陡；等收入远远甩开平衡线，利润率向边际贡献率收敛，倍数反而回落（固定成本为零时 DOL 等于 1 倍，利润与收入同步伸缩；在单价与单位变动成本恒定的简化条件下，\(\text{DOL} = \frac{\Delta \text{EBIT} / \text{EBIT}}{\Delta Q / Q} = \frac{\text{边际贡献}}{\text{EBIT}}\)。若公司已处亏损状态，分母为负使该比值失效，此时应改看距离盈亏平衡收入的缺口）。

[^tsmc-20f]: Taiwan Semiconductor Manufacturing Company，[FY2025 Form 20-F](https://www.sec.gov/Archives/edgar/data/1046179/000162828026025362/tsm-20251231.htm)，2026-04-16 提交，Item 5 Results of Operations（FY2023–FY2025 营收、晶圆出货量、毛利率、营业费用率与营业利润）。

[^intc-fy25]: Intel Corporation，[Q4 & Full-Year 2025 业绩公告（Form 8-K EX-99.1）](https://www.sec.gov/Archives/edgar/data/50863/000005086326000009/q425earningsrelease.htm)，2026-01-22 提交，FY2024–FY2025 合并利润表、Intel Products 与 Intel Foundry 分部损益及期末厂房设备净值。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/cost-structure-operating-leverage/#nb-d03-cost-split) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/cost-structure-operating-leverage.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/cost-structure-operating-leverage.md)

<!-- Generated from published notebook Markdown. -->

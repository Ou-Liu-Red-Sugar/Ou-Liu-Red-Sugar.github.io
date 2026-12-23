# 全景案例：AI 资本开支链条的三环对账

NB-I02 · 跨公司三表印证与产业链对账 · 修订于 2026-11-29

拿历史已经走完的周期先做一次校验，最直观的标尺是 2000 至 2002 年电信设备投资链：**Cisco Systems**（CSCO）与多家网络设备商在行业顶峰一边确认创纪录设备收入，一边通过厂商融资部门向资金链单薄的电信新秀提供购机贷款；等到外部高收益债市场收紧、下游买方现金流断档，CSCO 在 FY2001 第三季度一次性计提 **22.49 亿美元**过剩存货减值，次年营收回落 15.2%（由 22,293 M 降至 18,915 M 美元）。[^csco-10k] 这段已闭环的历史提醒我们：在跨公司对账时，必须额外执行两条剔噪规则——一是**循环融资剔重**（供应商向客户股权注资、提供表外租赁兜底或反租算力形成的闭环收入，应单独扣减再评估终端真实需求）；二是**财年错位与 ODM 渠道时滞警示**（各家公司财年截止月不同，例如 NVDA 止于 1 月、MSFT 止于 6 月、GOOGL 止于 12 月，且芯片常先发给台湾组装厂 ODM 再交付云厂商，因此跨公司同比增速差只看整数级方向与量级，切忌迷信小数点后两位的表面精确）。

带着 CSCO 历史闭环与上述两条剔噪规则，再把四层对账方法放进尚未走完的 2026 年三季报 AI 算力与供电链条做当代压力检验，就能一次看清宏观债市、下游买方与上游卖方三环之间真实的资金紧绷点。

我们将全美企业债净发行与信用利差，同六家核心算力买方的现金流及表外租约、六家关键芯片与设备卖方的预收款及表外兜底并排对账，集中定位资金链最紧绷的环节（买方涵盖 Alphabet（GOOGL）、Amazon（AMZN）、Microsoft（MSFT）、Meta Platforms（META）、ORCL 与 CRWV；卖方涵盖 Caterpillar（CAT）、ASML Holding（ASML）、TSMC（TSM）、NVDA、AVGO 与 Dell Technologies（DELL）。同时如实单列公开披露盲区，如非公开存储长协交割价与各州环评积压，不用传闻勉强填数）。[^fed-z1]，[^googl-q3]，[^cat-q3]

AI 基础设施资金链三环资金与信用回流图（2026 Q3 压力截面）

正向追踪债市资金经买方资本开支与租约流向上游，回流连线标明担保与循环投资如何将下游信用敞口带回卖方

一环 · 宏观信用

- Baa 利差 1.54% · EBP −0.39%（宽松）
- 美非金融企业净发债 $3,655 亿
- 5 买方净发债 $2,260 亿（61.8%）
- 边缘租户债息 ~15%

    占净发债 61.8%

二环 · 六家买方

- TTM CapEx $7,116 亿 · OCF $7,307 亿（薄缓冲）
- 未起租租赁 $1.34 万亿
- 剔除循环融资重算真需求

        芯片/设备订单＋预收

三环 · 六家卖方

- 芯片覆 55%（$3,921 亿）· CAT 积压 $780 亿
- 预收提前 1–4 季转移
- 表外担保 $1,515 亿

      ↩ 卖方 → 买方：担保／循环投资（卖方承接下游信用风险）

**与 2001 年 CSCO 供应商融资历史闭环对照：主干流向上游确认收入，回流线标示的担保与循环投资一旦遇下游融资收缩，就会反向转为表内赔付与存货减值。**

三环并置后，分散在十几份季报与宏观统计里的发债挤出、表外租约棘轮和上游担保回流便连成同一条传导链，直接提示组合层“哪些持仓正绑在同一根信用绳索上、何时需收紧共同暴露或评估阶段性对冲”。跨公司汇总的数据越多，附注重算与标签漏抓的风险也随之放大，主线收束篇[《事前留档、口径排雷与前向基本面复盘》](https://ou-liu-red-sugar.github.io/zh/notebook/forward-review-accounting-traps/)接着拆解口径排雷与前向复盘闭环。

[^csco-10k]: Cisco Systems, Inc.，[FY2001–FY2002 Form 10-K（SEC EDGAR 档案）](https://www.sec.gov/edgar/browse/?CIK=0000858877)，2001 财年第三季度 22.49 亿美元过剩存货减值、Cisco Systems Capital 供应商融资，以及 FY2001 至 FY2002 营收由 22,293 M 美元回落至 18,915 M 美元。

[^fed-z1]: Board of Governors of the Federal Reserve System，[Z.1 非金融企业净债券发行（BOGZ1FU104122005Q）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=BOGZ1FU104122005Q&cosd=1990-01-01&coed=2026-11-01)，截至 2026-06-30 季度数据；另结合 [Federal Reserve EBP](https://www.federalreserve.gov/econres/notes/feds-notes/ebp_csv.csv)、[NFCI](https://fred.stlouisfed.org/graph/fredgraph.csv?id=NFCI&cosd=1970-01-01&coed=2026-11-01) 与 [BAA10Y](https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAA10Y&cosd=1990-01-01&coed=2026-10-31)。

[^googl-q3]: Alphabet Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm)，2026-10-29 提交，剔除内部包含项后的非重叠表外兜底合计 985 亿美元。

[^cat-q3]: Caterpillar Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)，2026-11-04 提交；Dell 金融服务应收款现金流拖累见 [Dell Q2 FY2027 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1571996/000157199626000046/dell-20260731.htm)。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/cross-company-three-statements/#nb-i02-ai-capex-study) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/cross-company-three-statements.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/cross-company-three-statements.md)

<!-- Generated from published notebook Markdown. -->

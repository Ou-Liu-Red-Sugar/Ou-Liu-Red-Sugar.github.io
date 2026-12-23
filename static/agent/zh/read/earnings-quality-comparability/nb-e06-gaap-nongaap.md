# GAAP 与 Non-GAAP：监管护栏与常见调整指标

NB-E06 · 盈利质量与可比口径 · 修订于 2026-12-08

2026 年 2 月 25 日，**Snowflake**（SNOW）发布 2026 财年业绩，同一份公告摆出两份相反成绩单：按美国公认会计准则（GAAP），全年净亏损 **13.32 亿美元**（每股 −3.95 美元）；按**非 GAAP**（Non-GAAP）口径，公司反而盈利 **4.66 亿美元**（每股 1.25 美元，按次日收盘 173.06 美元算约 138.3 倍市盈率）。[^snow-fy26]，[^market-closes]

同一家公司、同一段十二个月的经营，为什么既能写成“巨亏 13.3 亿”，又能写成“盈利 4.7 亿”？就像上篇[《债务、融资与现金低谷》](https://ou-liu-red-sugar.github.io/zh/notebook/debt-financing-cash-troughs/)末尾看到的 BA 账面营业利润混入了 9,672 M 美元一次性资产处置收益一样，真要拿利润去比较两家公司、判断偿债能力或算市盈率，还得把一次性项和管理层的调整口径拆开，再用现金流、折旧估计和稀释股数做一轮体检。

同一家公司同时报出两套利润，源于财报要兼顾两种用途。**GAAP**（美国公认会计准则）是经独立审计的统一底线，保证跨公司、跨年份按同一把尺子记账；但当非主业投资大起大落、或碰上罕见诉讼与退租减值时，GAAP 净利润常会被偶发噪声掩盖。**Non-GAAP** 则是管理层在此基础上做加减后的补充口径，用来展示其眼中的经常性盈利。

管理层既有帮读者去噪的善意，也有把利润改好看的冲动。为此，美国证监会（SEC）给 Non-GAAP 划了四条硬护栏：[^sec-nongaap-cdi]，[^sec-frm-nongaap]

1. **GAAP 同等突出**：只要出现 Non-GAAP 数字，最直接可比的 GAAP 指标必须放在同等或更醒目的位置，不能拿一整张“Non-GAAP 利润表”冒充正式主表。
2. **逐项定量调节表**（Reconciliation）：每项历史 Non-GAAP 指标都须从最接近的 GAAP 起点出发，逐笔列清加减金额与原因。
3. **禁剔常态现金费用**：维持生意正常运转的现金经营开支，即便隔一两年才冒头一次，也不能当成“异常项”抹掉。
4. **双向对称与两年红线**：不能只剔亏损却留下同期一次性收益；过去两年发生过、或未来两年合理可能再发生的项目，均不得贴上“非经常”标签。

一般而言，SEC 护栏只管“不误导、有披露、可回溯”，并不替投资者裁定每一项加回值不值得认可——例如股权激励属于非现金薪酬，监管并不一刀切禁止加回，最终取舍只能由读者自己完成（上述护栏源自 SEC Regulation G、Regulation S-K Item 10(e) 及 Non-GAAP Financial Measures C&DI：同等突出度对应 Item 10(e)(1)(i)(A) 与 Question 102.10(a)；定量调节表对应 Regulation G 与 Item 10(e)(1)(i)(B)；禁止剔除常态现金费用对应 Rule 100(b) 与 Question 100.01；双向对称与两年红线对应 Question 100.03 与 Item 10(e)(1)(ii)(B)。此外，Question 100.02 要求跨期口径一致，变更须说明并视重要性重述；Question 100.04 禁止改写 GAAP 确认计量原则，如将分期确认的订阅收入改为按开票确认；Question 102.11 规定调整项不可直接以税后净额打包，所得税影响须单独列行并说明依据；Question 102.05 与 102.07 明确自由现金流无统一定义，禁止列报“每股自由现金流”或“每股 EBITDA”）。

跨市场对照港股与国际财报时，还须留意即将落地的准则升级：国际财务报告准则 **IFRS 18**（香港同步实施 **HKFRS 18**）将于 **2027 年 1 月 1 日**起强制生效，把“营业利润”划为统一法定小计，并首次把管理层对外披露的自定义盈利指标（**MPM**，Management-Defined Performance Measures）纳入经审计附注调节表；中国大陆亦已于 2026 年 8 月正式发布对标 IFRS 18 的新 CAS 30（财会〔2026〕11 号，境内外同时上市及境外上市采用 IFRS／CAS 企业自 2027-01-01 同步执行，其余境内上市企业 2029 年起执行；三地准则框架对照见[《会计的边界、账簿流转与三地体制总图》](https://ou-liu-red-sugar.github.io/zh/accounting/accounting-boundaries-three-jurisdictions/#ac-01-three-jurisdictions)）（IFRS 18／HKFRS 18 要求 2027 年首年追溯重述 2026 年比较期利润表，将收支统一划分为经营、投资、筹资、所得税与终止经营五大类，并在经审计附注中逐项披露 MPM 与最直接可比法定小计之间的调节额、所得税影响及非控制性权益效应，在国际准则端补齐了与美股 SEC Regulation G 对等的透明度）。

看懂监管底线后，财报和电话会里最常碰到的三类调整口径——**Adjusted EBITDA**、**Adjusted Operating Income** 与 **Adjusted EPS**——各自站在利润表的不同台阶，用途和踩坑边界一目了然：

从 GAAP 主干到三类 Non-GAAP 口径：公式与失效边界

GAAP 利润表主干分叉为三类 Non-GAAP 调整口径：EBITDA 偏偿债粗测但忽略维持 CapEx，Adjusted Operating Income 横比主业盈利但防剔除常态 SBC 或连续重组，Adjusted EPS 做股权估值但受分子与稀释分母双重影响。

**点击切换三类 Non-GAAP 指标。依据 SEC C&DI Section 103，标准 EBITDA 起点为 GAAP 净利润，额外剔除其他项目须改称 Adjusted EBITDA。**

三类口径里，**EBITDA** 在股权估值中尤其容易误导。债市契约拿它粗看短期偿债缓冲尚可理解，可厂房、基站和服务器都是提前掏现金买的，用旧后还得掏钱换新。Warren Buffett 在 2015 年股东信中提醒，折旧几乎总是真实现金成本，重资产行业的维持性资本开支常高于折旧，拿 EBITDA 估值只会把公司看便宜。[^buffett-2015]

[^snow-fy26]: Snowflake Inc.，[FY2026 Q4 及全财年业绩公告（EX-99.1）](https://www.sec.gov/Archives/edgar/data/1640147/000162828026011631/fy2026q4earnings.htm)（2026-02-25）与 [FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1640147/000164014726000008/snow-20260131.htm)，截至 2026-01-31 的利润表、现金流量表、GAAP—Non-GAAP 调节表及稀释股数明细。

[^market-closes]: 财报后次一交易日收盘参考价：SNOW 2026-02-26 收盘 173.06 美元、HPQ 2025-11-26 收盘 23.98 美元，以及 MSFT 2026-07-30 收盘 451.10 美元（与《亏损、波动与持有能力》一致），见 [Yahoo Finance 历史行情](https://finance.yahoo.com/quote/SNOW/history/)。

[^sec-nongaap-cdi]: U.S. Securities and Exchange Commission，[Non-GAAP Financial Measures — Compliance and Disclosure Interpretations（C&DI）](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures)，最近更新 2022-12-13，涵盖 Question 100.01–100.04、102.03、102.05、102.07、102.10–102.11 与 103.01–103.02。

[^sec-frm-nongaap]: U.S. Securities and Exchange Commission，[Financial Reporting Manual Topic 8（Section 8130：Regulation G 与 Regulation S-K Item 10(e)）](https://www.sec.gov/about/divisions-offices/division-corporation-finance/financial-reporting-manual/frm-topic-8)，2026-11-27 查阅。

[^buffett-2015]: Warren Buffett，[Berkshire Hathaway Inc. 2015 Shareholder Letter](https://www.berkshirehathaway.com/letters/2015ltr.pdf)，2016-02-27，关于收购无形资产摊销、股权激励费用（Stock-based compensation）与折旧／EBITDA 的原文论述。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/earnings-quality-comparability/#nb-e06-gaap-nongaap) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/earnings-quality-comparability.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/earnings-quality-comparability.md)

<!-- Generated from published notebook Markdown. -->

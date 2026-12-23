# 软件与云服务：使用、许可与账单

NB-D01 · 客户、产品与收费方式 · 修订于 2026-11-28

### 席位订阅与资源用量两条管道 {#nb-d01-software-contracts}

企业买软件和云服务，表面都是按期付钱，背后却分成两套完全不同的计量逻辑。Microsoft（MSFT）的 Microsoft 365 商业订阅按**付费席位与套餐档位**收费：员工总数、企业实际买下的许可数，以及续约时是否加购 E5 或 Copilot 高阶功能，三者彼此独立。[^msft]，[^msft-fy26]

Amazon（AMZN）的 AWS 与 Snowflake（SNOW）则按**实际消耗的底层资源**计费。云厂商先砸重金建机房、拉电力、装服务器，再按实例运行秒数、对象存储 GB-月或计算集群消耗的 Credit 逐笔算账，并常叠加长期消费承诺以换取单价折扣。[^aws]，[^amzn-fy25]

软件与云服务：席位订阅与资源用量两条计费管道

1. 付费席位 × 档位

席位 +6%

E5／Copilot 推高单价

2. 预收年费入递延

579 亿美元

PBP 递延 · 商业 RPO 6,780 亿

3. 按月确认收入

1,020 亿美元

FY26 M365 商业云 +17%

1. 前置机房与电力

1,318 亿美元

AMZN 2025 资本开支

2. 按表计量消耗

秒级算力 · GB-月

叠加长期承诺享折扣

3. 营收与在手 RPO

1,287 亿美元

利润率 35.4% · RPO 2,440 亿

**点击切换两种计费模型。数据来自 MSFT FY2026 Form 10-K 与 AMZN FY2025 Form 10-K（AWS 长期 RPO 平均剩余期限 4.1 年）。**

两种模式在现金流与收入确认上的时间差也各不相同（本地软件许可与持续升级支持可在同一企业协议下分别确认；云订阅通常预收年费并先计入递延收入，随后按月摊销。在 MSFT MCA 账单账户下，减少席位受购买或续订后 7 日窗口约束，窗口外通常要等下一次续约才生效）。看云厂商的长期合同承诺（RPO）时，也要把签约额与实际消耗区分开（以 AWS 一年期无预付 Compute Savings Plan 为例，客户承诺每小时最低美元消费以换取优惠费率，未用满仍须按小时保底付款，但该计划本身不预留物理容量，也不覆盖 S3 存储等其他服务；按量计费合同随实际工作负载消耗转入收入，固定数量或固定期限保底承诺则按履约进度分期确认）。

### 把客户需求与供给条件接起来 {#nb-d01-software-demand}

听到“大客户在削减 IT 成本”，不要立刻推导出云厂商要丢单。Netflix（NFLX）与 AWS 工程师公开的案例里，NFLX 把原本部署在 AWS EC2 上自管的一批关系型数据库迁往 Aurora 托管服务，以此压缩软件许可与人工运维负担；省下来的开支有一部分来自自管环节，工作负载依然留在 AWS 账上。[^netflix]

反过来，就算客户签下巨额算力承诺，云商也要先解决物理交付瓶口。Talen Energy（TLN）在 2025 年宣布与 AMZN 扩展核电供电协议，约定供电量随输电改造分阶段爬坡，并在 2026 Q2 季报中确认修订协议已于 2026 年 4 月完成结构转换。[^talen]这类重资产供给决定着在手 RPO 究竟能多快变成可用机柜。

英国竞争与市场管理局（CMA）在 2025 年云市场报告里，把客户云支出变动拆成四股力量：存量应用用量起伏、成本优化、旧系统迁移与新增工作负载。[^cma]Agent 核对软件与云需求时，应顺着这四条线索分别查证：老负载是在缩减还是只是换了更高效的云产品、新增 AI 或数据任务落在了哪家云商，以及配套的机房电力与芯片上架有没有按期兑现。

[^msft]: [Microsoft 2025 Annual Report — Microsoft 365 and Licensing Options](https://www.microsoft.com/investor/reports/ar25/index.html)。FY2025 年报；Microsoft 365 Commercial、Dynamics 与 Licensing Options。

[^msft-fy26]: [Microsoft FY2026 Form 10-K — Revenue Disaggregation, Unearned Revenue and Commercial RPO](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm)。财年截至 2026-06-30；M365 Commercial 收入 1,020 亿美元（商业云 +17%、席位 +6%）、PBP 递延收入 579 亿美元与商业 RPO 6,780 亿美元。

[^aws]: [AWS Product and Service Pricing](https://aws.amazon.com/pricing/)。动态官方页面，读取于 2026-09-27；按用量计费、Compute Savings Plan 与套餐规则。

[^amzn-fy25]: [Amazon.com, Inc. FY2025 Form 10-K — Net Sales by Group, AWS Segment and Performance Obligations](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm)。年度截至 2025-12-31；Online stores 2,693 亿、3P Seller Services 1,722 亿、Advertising 686 亿、AWS 1,287 亿（营业利润 456 亿、长期 RPO 2,440 亿）及 CapEx 1,318 亿美元。

[^netflix]: [Netflix consolidates relational database infrastructure on Amazon Aurora, achieving up to 75% improved performance](https://aws.amazon.com/blogs/database/netflix-consolidates-relational-database-infrastructure-on-amazon-aurora-achieving-up-to-75-improved-performance/)。2025-11-26；Netflix ODS 团队由 EC2 自管数据库迁往 Aurora 托管服务。

[^talen]: [Talen Energy Expands Nuclear Energy Relationship with Amazon; Q2 2026 AWS PPA update](https://ir.talenenergy.com/static-files/90cce90c-e281-42c6-b686-ed6010dd8699)；[Talen Q2 2026 Form 10-Q](https://talenenergy.gcs-web.com/static-files/649bfa16-a54e-4997-914b-a8a5d2e00900)。2025-06-11 扩展 PPA 公告与 2026-08-05 Q2 10-Q 确认 2026 年 4 月修订转换。

[^cma]: [CMA Cloud Infrastructure Services — Final decision report](https://assets.publishing.service.gov.uk/media/688b8891fdde2b8f73469544/final_decision_report.pdf)。2025-07-31 报告；第 109 页 §§3.236—3.237 关于存量用量、成本优化、系统迁移与新增负载的区分。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/customers-products-pricing/#nb-d01-software-story) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/customers-products-pricing.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/customers-products-pricing.md)

<!-- Generated from published notebook Markdown. -->

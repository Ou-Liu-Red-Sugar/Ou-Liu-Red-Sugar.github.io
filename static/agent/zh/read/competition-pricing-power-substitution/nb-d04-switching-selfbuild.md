# 切换摩擦、装机锁定与大客户自研反制

NB-D04 · 竞争、定价权与替代 · 修订于 2026-11-29

真正能跨年度托住超额回报的切换成本，很少来自一纸排他合同，而是嵌在客户的日常运转流程里。英国竞争与市场管理局（CMA）对云基础设施市场的调查就记录了典型的工作流锁定：企业把核心业务搬上单一公有云后，若想迁往另一朵云，不仅要支付高昂的数据迁出费（egress fees），还要重写大量调用专有接口的业务代码并承担切换窗口的宕机风险[^cma-cloud]。类似地，Intuitive Surgical（ISRG）将手术机器人嵌入外科医生的肌肉记忆与医院手术室排班，ASML Holding（ASML）将极紫外光刻机嵌进晶圆厂数千道前后道工艺配方，都让客户“换便宜货”的隐性代价远超设备差价[^isrg-10k]，[^asml-20f]。

但锁定效应有一条容易被忽视的边界：**当下游买方高度集中且采购规模突破百亿美元量级时，买方自己就会变成潜在竞争对手。** 面对分散的小客户，高毛利供应商在传统时代议价权较强；可一旦四五家超大规模云厂商吃掉行业过半产能，上游留出的丰厚毛利池就会直接补贴买方的自研动力。此外，哪怕下游客户依然分散，软件与接口锁定还面临三股正在削弱切换成本的新力量：**AI 辅助代码迁移与开源抽象层**大幅压低了重写旧代码的工程成本，**欧盟《数据法案》与英国 CMA 等监管强制互操作规则**直击云数据迁出费，以及 **Agent 与工作流范式转移**让用户绕开原有软件界面完成任务。

切换壁垒与买方集中度制衡：何时锁定客户，何时触发自研

客户越分散越易维持溢价；买方高度集中且负载标准化时，自建与双源采购会给提价封顶

生态与工艺配方锁定

开发者工具链、算子库与掩模良率协同（NVDA CUDA · ASML EUV）→ 客户分散时议价权极强

法规认证与装机网络锁定

医疗／航空严苛准入与区域维保密度（ISRG 耗材 · OTIS 维保）→ 按年温和提价跑赢通胀

买方高度集中时的反制天花板

- 单一买方体量足以摊薄自研研发，内部标准化负载切入自研芯片
- 实例：GOOGL TPU · AMZN Trainium

无需全面取代即可压制续约溢价

**自研替代不必在所有场景击败通用龙头；只要切走买方内部三成以上高确定性负载，就能在采购谈判桌上形成实质制衡。**

以算力芯片为例，NVIDIA（NVDA）凭借 CUDA 生态在通用训练市场建立了深厚壁垒，而 Broadcom（AVGO）则在定制芯片与网络交换领域高度依赖少数超大客户[^nvda-10k]，[^avgo-10q]。与此同时，Alphabet（GOOGL）持续迭代自研 TPU，Amazon（AMZN）也在自家数据中心大规模部署 Trainium 与 Graviton 芯片[^googl-10q]，[^amzn-10k]（AVGO FY2026 Q3 10-Q 披露单一分销商占营收约 50%、前五大终端客户占约 55%；当少数云厂商每年各自承担逾千亿美元资本开支时，哪怕耗资数十亿美元自研专用 ASIC，只要在自家搜索推荐或高频推理任务上把单次推理电费与折旧压低 20%–30%，自建方案就能回本，并成为下一轮向通用芯片供应商议价或要求硬件让利的筹码）。

[^cma-cloud]: UK Competition and Markets Authority（CMA），[Cloud Infrastructure Services Market Investigation — Final Decision Report](https://assets.publishing.service.gov.uk/media/688b8891fdde2b8f73469544/final_decision_report.pdf)，2025，关于公有云数据迁出费（egress fees）与专有技术接口切换壁垒的实证调查。

[^isrg-10k]: Intuitive Surgical, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1035267/000103526726000010/isrg-20251231.htm)，关于手术系统装机底座、医生培训生态与经常性器械耗材收入结构的披露。

[^asml-20f]: ASML Holding N.V.，[FY2025 Form 20-F](https://www.sec.gov/Archives/edgar/data/937966/000162828026011378/asml-20251231.htm)，关于极紫外（EUV）光刻系统技术独占性、客户晶圆厂装机协同及长周期服务收入的说明。

[^nvda-10k]: NVIDIA Corporation，[FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm)，Item 1 CUDA 软件生态、全栈计算平台与客户集中度风险披露。

[^avgo-10q]: Broadcom Inc.，[FY2026 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1730168/000173016826000080/avgo-20260802.htm)，客户与分销商集中度及定制 AI 加速器业务披露。

[^googl-10q]: Alphabet Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm)，关于自研 TPU 算力基础设施投入与训练推理工作负载部署的说明。

[^amzn-10k]: Amazon.com, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm)，AWS 自研芯片（Trainium、Inferentia、Graviton）成本效率与客户选择定位。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/competition-pricing-power-substitution/#nb-d04-switching-selfbuild) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/competition-pricing-power-substitution.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/competition-pricing-power-substitution.md)

<!-- Generated from published notebook Markdown. -->

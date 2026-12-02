# 竞争、定价权与替代

从客户待完成的任务与全生命周期成本（TCO）出发，界定切换成本、装机后市场锁定与大客户自研替代的议价边界，区分产能紧缺期的阶段性提价与可跨周期维持的长期定价权，并给出四类可核验的非价格竞争证据。

Entry: zh-competition-pricing-power-substitution | Node: NB-D04 | Language: zh | Editorial revision: 2026-11-29

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线卷三核心篇 NB-D04《竞争、定价权与替代》，承接 NB-D01 客户收费方式与 NB-D03 成本结构与经营杠杆，并为 NB-D05 上下游利润分配奠定微观议价基础。全篇分四节：一、客户任务与全生命周期成本 TCO（#nb-d04-job-tco）：说明供应商定价权上限由客户次优替代方案的 TCO 加一次性切换成本共同决定，并以 OTIS FY2025 10-K 对比前端新梯竞标薄利（营业利润率约 4.8%）与后端 250 万台井道维保高锁定（营业利润率 25.1%，贡献 90.8% 分部利润）。二、切换摩擦与大客户自研反制（#nb-d04-switching-selfbuild）：结合英国 CMA 云市场调查（数据迁出费与接口重写）、ISRG 与 ASML 拆解嵌入式工作流与法规锁定，同时揭示买方高度集中时（如 AVGO 前五大终端占 55%），GOOGL TPU 与 AMZN Trainium 等买方自研如何无需全面取代即可封顶上游长期溢价。三、短期紧缺溢价 vs 跨周期长期定价权（#nb-d04-scarcity-vs-moat）：以存储芯片（MU 峰值高毛利诱发全行业巨额扩产与标准化接口回归）对照先进制程代工（TSM 良率学习曲线与中立生态 vs INTC 代工巨亏 103.2 亿美元）和品牌浓缩液（KO），给出产品替代性、砸钱可复制性与退坡表现三项试金石。四、四类可核验非价格竞争证据（#nb-d04-nonprice-evidence）：在毛利率下滑前，通过净实现价格与返利、账期拉长与表外担保让步、同行及客户自研扩产密度、存量 NRR 与维保续约率识别壁垒变化，衔接 NB-D05。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-d01-otis",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1781335/000178133526000011/otis-20251231.htm"
      },
      "required_unit": {
        "locator": "Item 1 Business（New Equipment vs Service）与 Item 7 Segment Results（FY2025 Form 10-K）。",
        "scope": "核对新梯销售在开发商招投标阶段的低利润率竞争，对比约 250 万台维保装机底座在安全年检与高密度路线下贡献绝大部分营业利润的锁定结构。",
        "purpose": "说明同家企业内部前端竞标业务与装机后市场业务为何拥有截然不同的定价权。"
      },
      "title": "Otis Worldwide 2025 Form 10-K — New Equipment and Service",
      "authors": [
        "Otis Worldwide"
      ],
      "version": "年度截至 2025-12-31"
    },
    {
      "source_id": "nb-d01-cma",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://assets.publishing.service.gov.uk/media/688b8891fdde2b8f73469544/final_decision_report.pdf"
      },
      "required_unit": {
        "locator": "Technical barriers and egress fees（云基础设施迁移摩擦与数据迁出费章节）。",
        "scope": "核对企业客户在跨云迁移时面临的数据迁出费（egress fees）、专有接口重写成本与业务中断风险。",
        "purpose": "量化客户全生命周期成本（TCO）与真实切换门槛如何撑起云厂商定价边界。"
      },
      "title": "CMA Cloud Infrastructure Services — Final decision report",
      "authors": [
        "CMA"
      ],
      "version": "2025-07-31 报告；公布版 2025-08-01"
    },
    {
      "source_id": "nb-d06-mu-10k-fy26",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/723125/000072312526000023/mu-20260903.htm"
      },
      "required_unit": {
        "locator": "Item 7 Gross Margin、RPO 与 FY2027 资本开支展望（FY2026 Form 10-K）。",
        "scope": "核对高带宽存储紧缺期高毛利峰值与随之触发的大规模行业扩产承诺。",
        "purpose": "区分标准化产品的短期产能紧缺溢价与不可复制的长期竞争壁垒。"
      },
      "title": "Micron Technology, Inc.：FY2026 Form 10-K（截至 2026-09-03）",
      "authors": [
        "Micron Technology, Inc."
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-e03-tsmc-20f-fy25",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1046179/000162828026025362/tsm-20251231.htm"
      },
      "required_unit": {
        "locator": "Item 4 Competitive Position 与 Item 5 Gross Margin / Operating Margin（FY2025 Form 20-F）。",
        "scope": "核对先进制程晶圆定价、59.9% 毛利率与 50.8% 营业利润率背后的良率学习曲线及设计生态协同。",
        "purpose": "结合 INTC 代工巨亏对照重资产制造环节何时才算真正具备长期壁垒。"
      },
      "title": "Taiwan Semiconductor Manufacturing Company Limited：FY2025 Form 20-F（截至 2025-12-31）",
      "authors": [
        "Taiwan Semiconductor Manufacturing Company Limited"
      ],
      "version": "2026-11-27 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-m3-googl-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm"
      },
      "required_unit": {
        "locator": "MD&A 技术基础设施投入与自研 TPU 算力部署说明（2026 Q3 Form 10-Q）。",
        "scope": "核对超大规模买方通过自研专用芯片摊薄固定研发、压低特定推理与训练负载单位成本的替代机制。",
        "purpose": "验证买方集中度较高时，自建替代如何给上游供应商的长期提价空间封顶。"
      },
      "title": "Alphabet Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Alphabet Inc."
      ],
      "version": "2026-10-29 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
    }
  ],
  "runtime_reading_log": [],
  "optional_readings": [],
  "export_mode": "public"
}
```

## Supplied entry
<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261127d">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

上一篇[《成本结构与经营杠杆》](/zh/notebook/cost-structure-operating-leverage/)算过一笔敏感账：对一家均衡成本结构的公司，销量增长 10% 只能让营业利润增加 25%，而平均售价提高 10% 却能让营业利润跃升 50%；反过来，一旦上游原料涨价 10% 而无法向客户转嫁，薄利企业的利润便会大幅缩水。

企业究竟能不能提价、提价后客户会不会流失，答案不在它自己的利润表里，而在**客户手头有没有划算的第二选择**。承接[《客户、产品与收费方式》](/zh/notebook/customers-products-pricing/)，本篇顺着客户待完成的任务拆解全生命周期成本、切换摩擦与买方自研反制，并把周期紧缺带来的暴利同真正的长期定价权区分开来。

## 定价权的天花板：客户任务与全生命周期成本 {#nb-d04-job-tco}

客户采购一项产品或服务，图的是以可接受的代价完成一项具体经营任务，而非单为参数表买单——电厂买燃气轮机是为了稳定发出低度电成本的电力，医院买手术机器人是为了缩短住院天数与降低并发症，企业买云数据库是为了高并发不宕机。因此，供应商定价权的硬天花板，始终由客户眼里的**次优替代方案**决定。

衡量替代方案贵不贵，老练的商业买方会跳过表面的采购目录单价，直接核算**全生命周期总成本**（Total Cost of Ownership，TCO）：把初始购置费、安装与员工重训、运行能耗、耗材维保，以及一旦出故障停机造成的业务损失全部折算进同一把尺子。只要核心部件占客户总成本比重不高、但故障停机代价极高，客户对单价上浮就会天然钝感。

<figure class="flow-figure" id="nb-d04-tco-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">定价权从哪来：客户全生命周期成本（TCO）与前后市场分化</p><div class="ff-switch" role="group" aria-label="切换视角" hidden><button type="button" data-ff-view-choice="tco" aria-pressed="true">替代方案与溢价上限</button><button type="button" data-ff-view-choice="otis" aria-pressed="false">前端让利 vs 后市场锁定</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="tco">
<svg viewBox="0 0 720 190" role="img" aria-label="定价权上限推导图：客户次优替代方案的全生命周期成本（竞品单价加能耗运维加故障风险）加上迁移切换成本（接口重写、停机认证与数据迁出费），共同构成现供应商的最高可持续收费上限；高于现供应商自身单位成本但低于该上限的差额，即为可持续定价权空间。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="d04-t-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="18" y="24" width="206" height="142" rx="10" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="121" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">1. 次优替代方案 TCO</text>
  <text x="34" y="78" font-size="11.5" fill="#3c4c44">• 竞品或自建硬件购置价</text>
  <text x="34" y="102" font-size="11.5" fill="#3c4c44">• 多期电费、耗材与人工运维</text>
  <text x="34" y="126" font-size="11.5" fill="#b5483a">• 良率波动与停机事故损失</text>
  <text x="121" y="152" text-anchor="middle" font-size="11" fill="#5e6d65">客户不换供应商的外部基准</text>
  <line x1="224" y1="95" x2="262" y2="95" stroke="#23695a" stroke-width="2" marker-end="url(#d04-t-g)"/>
  <text x="243" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">＋</text>
  <rect x="268" y="24" width="206" height="142" rx="10" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.4"/>
  <text x="371" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="#22392f">2. 一次性切换摩擦</text>
  <text x="284" y="78" font-size="11.5" fill="#3c4c44">• 代码重写与系统重新验证</text>
  <text x="284" y="102" font-size="11.5" fill="#3c4c44">• 医生／工程师操作习惯重训</text>
  <text x="284" y="126" font-size="11.5" fill="#3c4c44">• 云数据迁出费与合规重审</text>
  <text x="371" y="152" text-anchor="middle" font-size="11" fill="#5e6d65">只有新方案省够多才值得搬家</text>
  <line x1="474" y1="95" x2="512" y2="95" stroke="#23695a" stroke-width="2" marker-end="url(#d04-t-g)"/>
  <text x="493" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">＝</text>
  <rect x="518" y="24" width="184" height="142" rx="10" fill="#23695a"/>
  <text x="610" y="52" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">最高可持续定价上限</text>
  <text x="610" y="84" text-anchor="middle" font-size="12" fill="#e5efe9">报价低于上限：客户留存</text>
  <text x="610" y="110" text-anchor="middle" font-size="12" fill="#fce8e5">报价刺穿上限：触发替代</text>
  <text x="610" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#f5e6d3">留有余地比榨干溢价更长久</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="otis" hidden>
<svg viewBox="0 0 720 190" role="img" aria-label="Otis Worldwide（OTIS）FY2025 前后市场定价权分化：前端新梯销售面对地产商多品牌同时比价，营业利润率薄且随建筑周期起伏；后端维保与更新改造依托全球约 250 万台装机底座、法定特种设备安全年检与高密度技师路线，贡献全公司绝大部分营业利润并保持高续约率。" xmlns="http://www.w3.org/2000/svg">
  <rect x="18" y="24" width="326" height="142" rx="10" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="181" y="50" text-anchor="middle" font-size="13.5" font-weight="700" fill="#8f6033">前端：新梯设备竞标（New Equipment）</text>
  <text x="36" y="80" font-size="11.5" fill="#3c4c44">• 买方状态：开发商建楼时无历史包袱，多家同台压价</text>
  <text x="36" y="104" font-size="11.5" fill="#3c4c44">• 替代难度：图纸阶段换品牌几乎零切换成本</text>
  <text x="36" y="130" font-size="12" font-weight="700" fill="#b5483a">→ 设备毛利偏薄，主要承担“装机入口”角色</text>
  <text x="36" y="152" font-size="10.5" fill="#5e6d65">受新建地产开工周期波动直接冲击</text>
  <rect x="376" y="24" width="326" height="142" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="539" y="50" text-anchor="middle" font-size="13.5" font-weight="700" fill="#23695a">后端：维保与改造（Service · 约 250 万台底座）</text>
  <text x="394" y="80" font-size="11.5" fill="#3c4c44">• 买方状态：电梯已封入井道，楼宇停梯遭租户投诉</text>
  <text x="394" y="104" font-size="11.5" fill="#3c4c44">• 锁定机制：原厂备件 ＋ 法定年检 ＋ 站点密度</text>
  <text x="394" y="130" font-size="12" font-weight="700" fill="#23695a">→ 顺畅传导人工通胀，贡献公司逾九成营业利润</text>
  <text x="394" y="152" font-size="10.5" fill="#5e6d65">来源：Otis Worldwide FY2025 Form 10-K 分部披露</text>
</svg>
</div>
<figcaption>点击切换一般机制与工业装机实例。同一家公司的不同收费环节，因客户所处决策时点不同而拥有悬殊的议价权。</figcaption>
</figure>

<span data-text-versions id="nb-d04-text-otis">切到上图第二页，Otis Worldwide（OTIS）的年报把这种前后反差展现得很透彻：开发商盖新楼招标时还没有任何路径依赖，几家电梯厂同台竞价把新设备利润率压得很薄；一旦电梯装进楼宇井道，后续二十年的法定安全维保与老梯改造便转入高黏性后市场，支撑起全公司绝大部分营业利润[^otis-10k]<span data-text-detail>（据 OTIS FY2025 Form 10-K，New Equipment 分部收入 49.9 亿美元、分部营业利润率仅约 4.8%，而 Service 分部收入 94.4 亿美元、分部营业利润率高达 25.1%，单靠后市场便贡献了全部分部营业利润的 90.8%。燃气轮机、商用航空发动机与手术机器人耗材均遵循同一“低毛利卡装机、高毛利收后市场”的生命周期定价逻辑）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 切换摩擦、装机锁定与大客户自研反制 {#nb-d04-switching-selfbuild}

真正能跨年度托住超额回报的切换成本，很少来自一纸排他合同，而是嵌在客户的日常运转流程里。英国竞争与市场管理局（CMA）对云基础设施市场的调查就记录了典型的工作流锁定：企业把核心业务搬上单一公有云后，若想迁往另一朵云，不仅要支付高昂的数据迁出费（egress fees），还要重写大量调用专有接口的业务代码并承担切换窗口的宕机风险[^cma-cloud]。类似地，Intuitive Surgical（ISRG）将手术机器人嵌入外科医生的肌肉记忆与医院手术室排班，ASML Holding（ASML）将极紫外光刻机嵌进晶圆厂数千道前后道工艺配方，都让客户“换便宜货”的隐性代价远超设备差价[^isrg-10k]<sup>，</sup>[^asml-20f]。

但锁定效应有一条容易被忽视的边界：**当下游买方高度集中且采购规模突破百亿美元量级时，买方自己就会变成潜在竞争对手。** 面对分散的小客户，高毛利供应商在传统时代议价权较强；可一旦四五家超大规模云厂商吃掉行业过半产能，上游留出的丰厚毛利池就会直接补贴买方的自研动力。此外，哪怕下游客户依然分散，软件与接口锁定还面临三股正在削弱切换成本的新力量：**AI 辅助代码迁移与开源抽象层**大幅压低了重写旧代码的工程成本，**欧盟《数据法案》与英国 CMA 等监管强制互操作规则**直击云数据迁出费，以及 **Agent 与工作流范式转移**让用户绕开原有软件界面完成任务。

<figure class="flow-figure" id="nb-d04-lockin-fig">
<div class="ff-head"><p class="ff-title">切换壁垒与买方集中度制衡：何时锁定客户，何时触发自研</p><span class="ff-sub">客户越分散越易维持溢价；买方高度集中且负载标准化时，自建与双源采购会给提价封顶</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 195" role="img" aria-label="三类锁定与买方反制对照：左侧生态与配方锁定（如 NVDA CUDA 软件栈、ASML 光刻工艺协同）及法规与装机锁定（如 ISRG 外科培训、OTIS 井道维保）在分散客户群中维持强定价权；右侧当少数超大买方占需求过半且单一推理或内部负载规模够大时，买方可通过自研专用芯片（如 GOOGL TPU、AMZN Trainium）与多源认证摊薄固定研发成本，给通用供应商的长期毛利率封顶。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="d04-l-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#b5483a"/></marker></defs>
  <rect x="16" y="20" width="214" height="154" rx="10" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="123" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">生态与工艺配方锁定</text>
  <text x="32" y="74" font-size="11.5" fill="#3c4c44">• 开发者工具链与算子库依赖</text>
  <text x="32" y="96" font-size="11.5" fill="#3c4c44">• 晶圆厂掩模与良率协同调校</text>
  <text x="32" y="122" font-size="11" fill="#5e6d65">实例：NVDA CUDA · ASML EUV</text>
  <text x="32" y="150" font-size="11.5" font-weight="700" fill="#23695a">客户分散时议价权极强</text>
  <rect x="248" y="20" width="214" height="154" rx="10" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="355" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">法规认证与装机网络锁定</text>
  <text x="264" y="74" font-size="11.5" fill="#3c4c44">• 医疗／航空严苛准入与培训</text>
  <text x="264" y="96" font-size="11.5" fill="#3c4c44">• 区域维保站点密度规模效应</text>
  <text x="264" y="122" font-size="11" fill="#5e6d65">实例：ISRG 耗材 · OTIS 维保</text>
  <text x="264" y="150" font-size="11.5" font-weight="700" fill="#23695a">按年温和提价跑赢通胀</text>
  <line x1="462" y1="97" x2="486" y2="97" stroke="#b5483a" stroke-width="2" marker-end="url(#d04-l-r)"/>
  <rect x="492" y="20" width="212" height="154" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="598" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">买方高度集中时的反制天花板</text>
  <text x="508" y="74" font-size="11.5" fill="#3c4c44">• 单一买方体量足以摊薄自研研发</text>
  <text x="508" y="96" font-size="11.5" fill="#3c4c44">• 内部标准化负载切入自研芯片</text>
  <text x="508" y="122" font-size="11" fill="#5e6d65">实例：GOOGL TPU · AMZN Trainium</text>
  <text x="508" y="150" font-size="11.5" font-weight="700" fill="#b5483a">无需全面取代即可压制续约溢价</text>
</svg>
</div>
<figcaption>自研替代不必在所有场景击败通用龙头；只要切走买方内部三成以上高确定性负载，就能在采购谈判桌上形成实质制衡。</figcaption>
</figure>

<span data-text-versions id="nb-d04-text-asic">以算力芯片为例，NVIDIA（NVDA）凭借 CUDA 生态在通用训练市场建立了深厚壁垒，而 Broadcom（AVGO）则在定制芯片与网络交换领域高度依赖少数超大客户[^nvda-10k]<sup>，</sup>[^avgo-10q]。与此同时，Alphabet（GOOGL）持续迭代自研 TPU，Amazon（AMZN）也在自家数据中心大规模部署 Trainium 与 Graviton 芯片[^googl-10q]<sup>，</sup>[^amzn-10k]<span data-text-detail>（AVGO FY2026 Q3 10-Q 披露单一分销商占营收约 50%、前五大终端客户占约 55%；当少数云厂商每年各自承担逾千亿美元资本开支时，哪怕耗资数十亿美元自研专用 ASIC，只要在自家搜索推荐或高频推理任务上把单次推理电费与折旧压低 20%–30%，自建方案就能回本，并成为下一轮向通用芯片供应商议价或要求硬件让利的筹码）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 短期紧缺溢价 vs. 跨周期长期定价权 {#nb-d04-scarcity-vs-moat}

阅读景气高点的财报时，最昂贵的误判是把**行业短期缺货涨价**当成**永久性的竞争壁垒**。两者在当期利润表上长得几乎一模一样——都是毛利率跳升、客户排队预付订金、产线满负荷运转；但只要往后多推演两三年供给侧反应，结局便会彻底分叉。

判别两者的核心试金石只有一块：**高利润出现后，竞争对手花钱买设备能不能在 1–3 年内把有效产能造出来？** 如果产品接口高度标准化、制造工艺买现成设备就能复制，当下的暴利本身就会成为催生下一轮产能过剩的催化剂。

<figure class="flow-figure" id="nb-d04-moat-vs-scarcity-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">高毛利的两种命运：短期紧缺溢价 vs. 跨周期长期壁垒</p><div class="ff-switch" role="group" aria-label="切换对照" hidden><button type="button" data-ff-view-choice="scarcity" aria-pressed="true">紧缺溢价自毁回路</button><button type="button" data-ff-view-choice="matrix" aria-pressed="false">四维判别标尺</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="scarcity">
<svg viewBox="0 0 720 185" role="img" aria-label="短期紧缺溢价自毁回路（以存储芯片为例）：需求脉冲叠加前期减产令现货与长协价暴涨（如 MU 紧缺期毛利率冲向约 81%），高回报随即诱发全行业每年逾 500 亿美元资本开支扩产；因颗粒接口标准化，4 至 6 个季度新晶圆产能集中落地后，价格与毛利率顺势向现金成本回落。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="d04-s-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#a8743f"/></marker><marker id="d04-s-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#b5483a"/></marker></defs>
  <rect x="16" y="34" width="154" height="116" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="93" y="62" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">1. 供需错配缺货</text>
  <text x="93" y="88" text-anchor="middle" font-size="11.5" fill="#3c4c44">前期低谷砍 CapEx</text>
  <text x="93" y="110" text-anchor="middle" font-size="11.5" fill="#3c4c44">遇上新需求脉冲</text>
  <text x="93" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#8f6033">现货与合约跳涨</text>
  <line x1="170" y1="92" x2="196" y2="92" stroke="#a8743f" stroke-width="2" marker-end="url(#d04-s-a)"/>
  <rect x="202" y="34" width="154" height="116" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="279" y="62" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">2. 峰值利润假象</text>
  <text x="279" y="88" text-anchor="middle" font-size="11.5" fill="#3c4c44">MU 紧缺期毛利率</text>
  <text x="279" y="110" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">冲高至 ~81%</text>
  <text x="279" y="134" text-anchor="middle" font-size="11" fill="#5e6d65">看似护城河极宽</text>
  <line x1="356" y1="92" x2="382" y2="92" stroke="#b5483a" stroke-width="2" marker-end="url(#d04-s-r)"/>
  <rect x="388" y="34" width="154" height="116" rx="9" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="465" y="62" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b5483a">3. 同行同步扩产</text>
  <text x="465" y="88" text-anchor="middle" font-size="11.5" fill="#3c4c44">三巨头同投重金</text>
  <text x="465" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="#b5483a">单家 CapEx 逾 500 亿</text>
  <text x="465" y="134" text-anchor="middle" font-size="11" fill="#5e6d65">接口标准可互换</text>
  <line x1="542" y1="92" x2="568" y2="92" stroke="#b5483a" stroke-width="2" marker-end="url(#d04-s-r)"/>
  <rect x="574" y="34" width="130" height="116" rx="9" fill="#b5483a"/>
  <text x="639" y="64" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">4. 溢价均值回归</text>
  <text x="639" y="92" text-anchor="middle" font-size="11.5" fill="#fce8e5">4–6 季产能落地</text>
  <text x="639" y="114" text-anchor="middle" font-size="11.5" fill="#fce8e5">客户多源比价</text>
  <text x="639" y="136" text-anchor="middle" font-size="10.5" fill="#f7d6d0">不可按峰值给永续估值</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="matrix" hidden>
<svg viewBox="0 0 720 190" role="img" aria-label="短期紧缺溢价与长期竞争壁垒四维对比：产品接口维度，标准化颗粒或航运舱位易互换，对比专有生态或品牌心智；扩产门槛维度，买设备即可扩产对比良率学习曲线与独家供应链；低谷期表现维度，跌破盈亏平衡对比仍保持正自由现金流与稳健利润率；实证样本分别为 MU 存储周期 vs TSM 先进制程、ASML EUV 及 KO 浓缩液。" xmlns="http://www.w3.org/2000/svg">
  <text x="22" y="28" font-size="12" font-weight="700" fill="#5e6d65">判别维度</text>
  <text x="195" y="28" font-size="12" font-weight="700" fill="#b5483a">短期产能紧缺溢价（如存储／航运）</text>
  <text x="465" y="28" font-size="12" font-weight="700" fill="#23695a">跨周期长期定价权（如光刻／代工／品牌）</text>
  <line x1="18" y1="38" x2="702" y2="38" stroke="#dfe5dc"/>
  <text x="22" y="68" font-size="12.5" font-weight="700" fill="#22392f">产品替代性</text>
  <text x="195" y="68" font-size="12" fill="#3c4c44">JEDEC 标准接口，认证通过即可切份额</text>
  <text x="465" y="68" font-size="12" fill="#23695a">底层设计库、EUV 光源或消费习惯深度绑定</text>
  <line x1="18" y1="84" x2="702" y2="84" stroke="#eef1ec"/>
  <text x="22" y="112" font-size="12.5" font-weight="700" fill="#22392f">砸钱能否复制</text>
  <text x="195" y="112" font-size="12" fill="#3c4c44">三家寡头同步买设备即可在 1–2 年扩出产能</text>
  <text x="465" y="112" font-size="12" fill="#23695a">砸下千亿美元厂房仍卡在良率曲线（如 INTC）</text>
  <line x1="18" y1="128" x2="702" y2="128" stroke="#eef1ec"/>
  <text x="22" y="156" font-size="12.5" font-weight="700" fill="#22392f">行业退坡表现</text>
  <text x="195" y="156" font-size="12" fill="#b5483a">单价腰斩，毛利率随稼动率剧烈俯冲</text>
  <text x="465" y="156" font-size="12" fill="#23695a">守住净价不打折，温和提价消化成本通胀</text>
</svg>
</div>
<figcaption>点击切换传导回路与四维标尺。紧缺期赚的是时间差的钱，长期壁垒赚的是对手明知暴利却造不出来的钱。</figcaption>
</figure>

<span data-text-versions id="nb-d04-text-tsm-mu">对照两组半导体财报最为清晰：Micron Technology（MU）在高带宽存储紧缺高峰期毛利率冲上八成，但存储颗粒遵循行业统一标准，高盈利立刻吸引三大原厂同步投入巨额资本开支扩产[^mu-10k]；反观 TSMC（TSM），即便竞争对手 Intel（INTC）账面投入逾千亿美元厂房设备，代工分部仍在 2025 年录得 103.2 亿美元营业亏损[^tsm-20f]<sup>，</sup>[^intc-fy25]<span data-text-detail>（有钱买下光刻机并不等于跨过 TSM 的护城河，真正卡住追赶者的是数千名客户芯片流片积累的良率学习曲线、第三方 IP 核生态以及“绝不与客户自研芯片争利”的中立信任；同样在消费品端，Coca-Cola（KO）无需巨额扩产，单靠全球冷饮陈列网络与品牌习惯便能在通胀期提价保住约 60% 毛利率）</span>。[^ko-10k]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 壁垒松动前兆：四类可核验的非价格证据 {#nb-d04-nonprice-evidence}

按照本系列“价格不进权重”的原则，不能因为一只股票跌了三成就推断它护城河失守，也不能因为股价连创新高就认定它壁垒永固。更不能坐等合并毛利率暴跌才后知后觉——因为在权责发生制下，老合同尾盘与会计折旧调整常常能把表面毛利率多撑两三个季度。

真正敏锐的预警藏在四类**非价格经营与合同证据**里：

<figure class="flow-figure" id="nb-d04-evidence-fig">
<div class="ff-head"><p class="ff-title">检验竞争壁垒成色的四类一手非价格证据</p><span class="ff-sub">不看二级市场股价涨跌，在利润表恶化前从量价、条款、扩产与留存率核查真相</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 190" role="img" aria-label="四类非价格竞争证据核查面板：一、净价与销量配合（提价后销量与份额稳住为真定价权，靠加大返利折让或硬件打包让利保收入为松动信号）；二、合同与信用条款（预收订金增加代表卖方强势，放宽账期、厂商融资膨胀或签巨额表外租赁兜底代表暗中让步）；三、供给侧资本开支密度（核查同行扩产总额与下游大客户自研流片进度）；四、存量留存与后市场续约（追踪软件净留存率 NRR 与工业维保合同流失率）。" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="16" width="332" height="72" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.3"/>
  <text x="32" y="40" font-size="12.5" font-weight="700" fill="#23695a">① 净实现价格与返利折让（Gross-to-Net）</text>
  <text x="32" y="62" font-size="11.5" fill="#3c4c44">核查目录提价有否被渠道返利、云消费抵扣券或</text>
  <text x="32" y="79" font-size="11.5" fill="#5e6d65">整机打包让利暗中抵消；真壁垒体现为量稳净价升</text>
  <rect x="372" y="16" width="332" height="72" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.3"/>
  <text x="388" y="40" font-size="12.5" font-weight="700" fill="#8f6033">② 收款账期与表外增信让步</text>
  <text x="388" y="62" font-size="11.5" fill="#3c4c44">目录价未降，但应收账款拉长、厂商融资激增或</text>
  <text x="388" y="79" font-size="11.5" fill="#b5483a">被迫替下游签租赁残值兜底，实为隐性降价促销</text>
  <rect x="16" y="102" width="332" height="72" rx="9" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.3"/>
  <text x="32" y="126" font-size="12.5" font-weight="700" fill="#22392f">③ 同行扩产强度与客户自研进度</text>
  <text x="32" y="148" font-size="11.5" fill="#3c4c44">汇总全行业在建工程与 CapEx／折旧倍数，跟踪</text>
  <text x="32" y="165" font-size="11.5" fill="#5e6d65">前五大买方自研替代方案的实际部署占比</text>
  <rect x="372" y="102" width="332" height="72" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.3"/>
  <text x="388" y="126" font-size="12.5" font-weight="700" fill="#23695a">④ 存量净留存率（NRR）与后市场流失率</text>
  <text x="388" y="148" font-size="11.5" fill="#3c4c44">软件看老客户净金额留存率（如 SNOW NRR），</text>
  <text x="388" y="165" font-size="11.5" fill="#5e6d65">设备看装机底座维保续签率与第三方副厂件渗透</text>
</svg>
</div>
<figcaption>名义售价往往最后才松动；信用条件放宽、返利增加与老客户扩用放缓，通常会比毛利率下滑早一至三个季度亮灯。</figcaption>
</figure>

<span data-text-versions id="nb-d04-text-signals">尤其值得警惕上图右上角的“名义守价、条款让步”：不少工业与硬件厂商为了保住财报上的高毛利率，宁可维持出厂标价不变，暗地里却由金融子公司提供低息分期，或是替信用薄弱的买方出具巨额租赁担保；还有些按用量计费的软件公司（如 Snowflake（SNOW）），一旦客户优化查询架构或将冷数据迁回开源方案，净金额留存率（NRR）便会先于总营收增速持续滑落[^snow-10q]<span data-text-detail>（回查财报时，可将应收账款增速与营收增速之差、合同负债环比增量，以及附注 Commitments and Contingencies 中新增的客户融资或残值担保并排核对——凡是靠垫资或背回信用风险换来的高毛利，在估值时都不能享有真定价权的稳态折现率）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

看清单一环节的替代边界与议价筹码之后，把视野拉升到整条产业链就会浮现下一个问题：当一笔千亿美元级的终端投资流经上游五六个环节时，利润池、预收现金和表外信用风险究竟怎样在上下游公司的三张报表之间横向搬运？下一篇[《上下游分工与利润分配》](/zh/notebook/value-chain-profit-allocation/)接着展开。

[^otis-10k]: Otis Worldwide Corporation，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1781335/000178133526000011/otis-20251231.htm)，Item 1 Business 与 Item 7 Segment Results（New Equipment 与 Service 分部收入、营业利润率及全球约 250 万台维保组合）。
[^cma-cloud]: UK Competition and Markets Authority（CMA），[Cloud Infrastructure Services Market Investigation — Final Decision Report](https://assets.publishing.service.gov.uk/media/688b8891fdde2b8f73469544/final_decision_report.pdf)，2025，关于公有云数据迁出费（egress fees）与专有技术接口切换壁垒的实证调查。
[^isrg-10k]: Intuitive Surgical, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1035267/000103526726000010/isrg-20251231.htm)，关于手术系统装机底座、医生培训生态与经常性器械耗材收入结构的披露。
[^asml-20f]: ASML Holding N.V.，[FY2025 Form 20-F](https://www.sec.gov/Archives/edgar/data/937966/000162828026011378/asml-20251231.htm)，关于极紫外（EUV）光刻系统技术独占性、客户晶圆厂装机协同及长周期服务收入的说明。
[^nvda-10k]: NVIDIA Corporation，[FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm)，Item 1 CUDA 软件生态、全栈计算平台与客户集中度风险披露。
[^avgo-10q]: Broadcom Inc.，[FY2026 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1730168/000173016826000080/avgo-20260802.htm)，客户与分销商集中度及定制 AI 加速器业务披露。
[^googl-10q]: Alphabet Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm)，关于自研 TPU 算力基础设施投入与训练推理工作负载部署的说明。
[^amzn-10k]: Amazon.com, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm)，AWS 自研芯片（Trainium、Inferentia、Graviton）成本效率与客户选择定位。
[^mu-10k]: Micron Technology, Inc.，[FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/723125/000072312526000023/mu-20260903.htm)，2026-09-03 截止财年毛利率波动、高带宽存储紧缺与 FY2027 资本开支计划。
[^tsm-20f]: Taiwan Semiconductor Manufacturing Company Limited，[FY2025 Form 20-F](https://www.sec.gov/Archives/edgar/data/1046179/000162828026025362/tsm-20251231.htm)，先进制程定价能力、毛利率（59.9%）与纯代工中立商业模式说明。
[^intc-fy25]: Intel Corporation，[Q4 & Full-Year 2025 业绩公告（Form 8-K EX-99.1）](https://www.sec.gov/Archives/edgar/data/50863/000005086326000009/q425earningsrelease.htm)，Intel Foundry 分部营业亏损 −103.2 亿美元与重资产利用率瓶颈。
[^ko-10k]: The Coca-Cola Company，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm)，浓缩液定价组合（Price/Mix）对通胀的传导与装瓶分销网络壁垒。
[^snow-10q]: Snowflake Inc.，[FY2026 Q2 Form 10-Q](https://d18rn0p25nwr6d.cloudfront.net/CIK-0001640147/1ced529d-f536-4668-bc46-6996092be424.pdf)，按用量计费模式下的净金额留存率（NRR）跟踪口径。


## Sources
- [Amazon.com, Inc. FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm): Amazon.com, Inc.
- [CMA Cloud Infrastructure Services — Final decision report](https://assets.publishing.service.gov.uk/media/688b8891fdde2b8f73469544/final_decision_report.pdf): 云客户支出改变可能来自存量用量变化、成本优化、工作负载转移或新增负载。；外部研究可以帮助比较已有系统迁移和新增工作负载选择。
- [Intuitive Surgical, Inc. FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1035267/000103526726000010/isrg-20251231.htm): Intuitive Surgical, Inc.
- [NVIDIA FY2026 Form 10-K — Markets, Manufacturing and Customers](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm): NVDA 的计算平台可以以机架系统、子系统、模块及相关软件服务交付。；直接采购者与实际部署使用者可以不同。；公司采用晶圆代工和合同制造，明确提到 TSMC 制造晶圆与 CoWoS 封装技术。
- [Otis Worldwide 2025 Form 10-K — New Equipment and Service](https://www.sec.gov/Archives/edgar/data/1781335/000178133526000011/otis-20251231.htm): 新设备客户包括开发商、总承包商和政府机构；通常有预付和按里程碑付款。；维保客户通常为业主和设施管理方，可以不同于原设备采购者。；OTIS 维护自家和其他厂商设备，服务还包含维修与改造。
- [Snowflake Inc. — Form 10-Q for the quarter ended July 31, 2025](https://d18rn0p25nwr6d.cloudfront.net/CIK-0001640147/1ced529d-f536-4668-bc46-6996092be424.pdf): Q2 FY2026产品收入为1,090.496m，可显示1,090.5m，同比报告为32%；NRR为125%。；125%表示所定义同一cohort在第二个12个月窗口的产品收入相对第一个窗口增长25%，包含该组扩张、收缩和不再使用的净结果。；32%与25%不能直接相减取得新客户贡献：观察期间、客户总体及比较分母不相同。即使期间统一，也要知道该cohort在总基期收入中的权重。；RPO既含递延收入也含未开票合同额；它不能完整反映未来usage增长及其发生时间，超出已承诺capacity的消费与新增采购未必已经进入现有RPO。
- [Intel Corporation：Q4 & Full-Year 2025 业绩公告（Form 8-K EX-99.1，截至 2025-12-27）](https://www.sec.gov/Archives/edgar/data/50863/000005086326000009/q425earningsrelease.htm): Intel 2025 财年业绩公告（2026-01-22 提交 SEC）：FY2025 净收入 52,853 M 美元（FY2024 为 53,101 M）、毛利率 34.8%（FY2024 为 32.7%）、研发与管销费用合计 18,398 M（FY2024 为 22,053 M）、重组及其他费用 2,191 M（FY2024 为 6,970 M）、合并 GAAP 营业亏损 −2,214 M（FY2024 为 −11,678 M）。分部层面，FY2025 Intel Products 营业利润 +12,739 M（营业利润率 25.9%），而晶圆代工部门 Intel Foundry 收入 17,826 M、成本与费用 28,144 M、营业亏损 −10,318 M（FY2024 亏损 −13,291 M），期末不动产厂房及设备净值 105,414 M 美元。
- [Broadcom Inc.：FY2026 Q3 Form 10-Q（截至 2026-08-02）](https://www.sec.gov/Archives/edgar/data/1730168/000173016826000080/avgo-20260802.htm): Broadcom 2026 财年第三季度 Form 10-Q（2026-09-10 提交 SEC）：披露单一分销商占比 50%、前五大终端客户占比 55% 的客户集中度，以及 TTM 自由现金流对利息和 12 个月到期债务 7.34 倍的覆盖水平。
- [Micron Technology, Inc.：FY2026 Form 10-K（截至 2026-09-03）](https://www.sec.gov/Archives/edgar/data/723125/000072312526000023/mu-20260903.htm): Micron Technology 2026 财年 Form 10-K（2026-10-09 提交 SEC）：记录 HBM 与存储景气高峰期的高毛利率与扩产承诺，配合约 1,340 亿美元 RPO 及 FY27 超 500 亿美元资本开支计划，说明 L3 存储层在 1–4 季传导时滞下的盈利与资本开支剧烈摆动。
- [Taiwan Semiconductor Manufacturing Company Limited：FY2025 Form 20-F（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/1046179/000162828026025362/tsm-20251231.htm): TSMC 2025 财年 Form 20-F（2026 年 4 月 16 日提交 SEC，IFRS 口径）：净营收 3,809,054 M 新台币（约 121,423 M 美元，毛利率 59.9%）、营业利润 1,936,092 M 新台币（61,718 M 美元）、折旧与摊销 688,096 M 新台币（折旧 679,684 加摊销 8,412）、经营现金流 2,274,976 M 新台币、资本开支 1,272,411 M 新台币（期末折算 40,561 M 美元，Item 4 按加权平均汇率折算 40,895 M 美元；2026 年指引 520—560 亿美元）；期末在建工程与安装中设备（EUI/CIP）达 1,518,996 M 新台币，占自用固定资产净值 41.2%，达预定可使用状态前不计提折旧，投用后机器设备按 5 年直线法折旧。
- [The Coca-Cola Company：FY2025 Form 10-K（Item 1、Note 6 与 Note 20）](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm): Coca-Cola 2025 财年年报（2026 年 2 月 20 日提交 SEC）：Item 1 披露自 2025 年 1 月 1 日起撤销 Global Ventures 分部并改组至地理大区；Note 20 披露五个经营分部加 Corporate 收入 48,950 M 美元、分部间抵销 −1,009、合并净营收 47,941，五个经营分部营业利润之和 15,578、Corporate 营业亏损 −1,816、合并营业利润 13,762，以及 Corporate 资本开支 585（占全年 2,112 的 27.7%）；Note 6 与主表披露联营企业合计收入 102,800、负债 64,339，KO 录得权益法投资收益 2,031、实收联营现金分红 993（经营现金流扣除未收现差额 −1,038），合并净利润 13,137、少数股东损益 30、归母净利润 13,107，期末少数股东权益 2,106。
- [Alphabet Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm): Alphabet 2026 年第三季度 Form 10-Q（2026-10-29 提交 SEC）：截至 2026-09-30，TTM 经营现金流 1,795.5 亿、CapEx 1,598.0 亿、利息 30.8 亿、资本化利息 11.8 亿、12 个月到期债务 10.2 亿美元；Note 4 披露表外未起租租赁承诺 1,305.0 亿美元，Note 5 披露股权出资承诺 219.0 亿美元，非重叠表外兜底合计 985 亿美元（数据中心 757 亿、能源设备 162 亿及 TPU 回购担保 66 亿美元），并列示 904.0 亿美元权益证券。
- [ASML Holding N.V.：FY2025 Form 20-F 年度报告](https://www.sec.gov/Archives/edgar/data/937966/000162828026011378/asml-20251231.htm): ASML 2025 财年 Form 20-F（2026-02-25 提交）：披露 2025 年总净销售额 326.67 亿欧元（2024 年 282.63 亿欧元），其中中国大陆收入由 2024 年 101.95 亿欧元（36.1%）降至 2025 年 95.20 亿欧元（29.1%），台湾 25.5%、韩国 25.0%，并详述荷美对 EUV、特定 DUV 与量测设备的出口许可管制。

## Content relations
```json
[
  {
    "from": "zh-competition-pricing-power-substitution",
    "relation": "part_of",
    "to": "topic-D",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [客户、产品与收费方式](https://ou-liu-red-sugar.github.io/zh/notebook/customers-products-pricing/)
- [成本结构与经营杠杆](https://ou-liu-red-sugar.github.io/zh/notebook/cost-structure-operating-leverage/)
- [上下游分工与利润分配](https://ou-liu-red-sugar.github.io/zh/notebook/value-chain-profit-allocation/)
- [需求、库存与产能周期](https://ou-liu-red-sugar.github.io/zh/notebook/demand-inventory-capacity-cycles/)
- [资本配置、激励与每股结果](https://ou-liu-red-sugar.github.io/zh/notebook/capital-allocation-incentives-per-share/)

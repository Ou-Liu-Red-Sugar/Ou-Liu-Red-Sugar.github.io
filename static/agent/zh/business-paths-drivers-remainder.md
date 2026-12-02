# 业务路径、关键驱动与余量

告别好、中、差对称情景抽屉，从在手合同、产能交期与管理层兑现记录出发，顺着具体商业瓶颈展开未来 1–3 年演化路径与显式余量；区分敏感驱动的点估计与偏斜分布均值，防范将纯下行余量归一化抹平，并建立同周期企业的共享情景条件权重与市场共识覆盖检验。

Entry: zh-business-paths-drivers-remainder | Node: NB-F02 | Language: zh | Editorial revision: 2026-11-29

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线卷五核心篇 NB-F02《业务路径、关键驱动与余量》，承接 NB-A05 价格隔离原则、NB-D06 产能库存周期、NB-D07 技术商业化良率门槛与 NB-E05 现金低谷分析，构建 1–3 年经营演化路径引擎。全篇分四节：一、从具体经营瓶颈长出路径与显式余量（#nb-f02-bottleneck-paths）：剖析乐观／基准／悲观／尾部固定四档模板的三处失真，改为顺着 2–3 个真实物理或契约卡点展开 1–3 年路径并保留显式余量 r（∑w_i + r = 1），界定承压路径与体制断裂余量的划分标准。二、锚定在手信息（#nb-f02-anchor-backlog）：以 CAT（780 亿美元积压、87.06 亿美元预付款对比建筑机械 16 亿美元经销商去库与 1.5 GW 跨年爬坡）与 AMZN（5,780 亿美元 AWS RPO 对比 1,649.2 亿未起租租约、1,596.4 亿采购承诺与 5 年服务器折旧）演示如何先核对在手合同与交期，并对比 TSM、ASML 与 INTC 的管理层历史兑现记录。三、敏感驱动偏斜、凸性与余量防抹平（#nb-f02-drivers-convexity）：聚焦 3–5 个高敏感驱动区分单点估计 V(E[x]) 与偏斜分布均值 E[V(x)]（如 CAT +4.23 美元/股凸性修正），严禁将已知路径除以 (1 − r) 归一化抹平纯下行余量（如 AMZN 10% 余量被抹平会虚增 14.86 美元/股），并防止单分支假设跨路径通扣。四、共享产业情景与市场共识覆盖检验（#nb-f02-shared-niche-consensus）：同一赛道先定行业情景权重与余量（如先进制程 N1=0.42、N2=0.33、N3=0.15、N4=0.05 + 0.05 余量），单家路径权重 = 行业情景权重 × 公司条件权重，最后核查路径集合是否覆盖卖方共识对应的经营世界且不因共识身份高配权重。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-m3-amzn-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm"
      },
      "required_unit": {
        "locator": "Commitments and Contingencies（未起租租约与采购承诺）、Segment Information（AWS 收入与营业利润）与收入附注（5,780 亿美元 AWS RPO）。",
        "scope": "核对截至 2026-09-30 的 5,780 亿美元 AWS 剩余履约义务、1,649.2 亿美元未起租数据中心租约与 1,596.4 亿美元设备采购承诺，以及保留 10% 纯下行余量避免归一化虚高 14.86 美元/股的核算基准。",
        "purpose": "演示如何从在手云积压与前置折旧承诺推演 1–3 年路径并保留显式下行余量。"
      },
      "title": "Amazon.com, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Amazon.com, Inc."
      ],
      "version": "2026-10-30 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-d01-amzn-fy25",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm"
      },
      "required_unit": {
        "locator": "Note 1 Description of Business and Accounting Policies（Property and Equipment 服务器与网络设备折旧年限缩短至 5 年）。",
        "scope": "核对服务器及网络设备折旧年限由 6 年调至 5 年对后续扩产期营业利润率的刚性影响。",
        "purpose": "锁定云算力资本开支转化为利润表折旧阶梯的物理与会计参数。"
      },
      "title": "Amazon.com, Inc. FY2025 Form 10-K",
      "authors": [
        "Amazon.com, Inc."
      ],
      "version": "FY2025 (ended 2025-12-31)"
    },
    {
      "source_id": "nb-m3-cat-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm"
      },
      "required_unit": {
        "locator": "Contract Liabilities、Segment Information（Power & Energy 与 Construction Industries）及 MD&A 积压与经销商库存说明。",
        "scope": "核对 87.06 亿美元客户预付款、780 亿美元总积压（发电板块单季 +30%）与建筑机械四季度 16 亿美元经销商去库存及 1.5 GW 发动机扩产爬坡时态。",
        "purpose": "验证多业务周期背离下的在手订单锚定与敏感驱动分布凸性（+4.23 美元/股）。"
      },
      "title": "Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Caterpillar Inc."
      ],
      "version": "2026-11-04 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-m03-tsm-q3-26",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1046179/000104617926000726/a3q26presentatione.htm"
      },
      "required_unit": {
        "locator": "先进制程收入占比、毛利率与资本开支指引。",
        "scope": "配合 2026 Q2 Form 6-K Note 20c（2,342.3 亿新台币客户产能预付款）核对先进制程长协与产能爬坡。",
        "purpose": "建立先进制程赛道共享行业情景（N1–N4 + 0.05 余量）的龙头锚点。"
      },
      "title": "Taiwan Semiconductor Manufacturing Company：Q3 2026 Form 6-K 业绩简报",
      "authors": [
        "Taiwan Semiconductor Manufacturing Company Limited"
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-d05-asml-6k-q326",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/937966/000162828026065813/financial_statementsxusx.htm"
      },
      "required_unit": {
        "locator": "Condensed Consolidated Balance Sheets（非流动合同负债 93.0 亿欧元）与 EUV / High-NA 交付说明。",
        "scope": "核对光刻机交付交期与客户定金对共享半导体资本开支情景的交叉印证。",
        "purpose": "核对上游光刻设备商在共享行业情景下的条件权重联动。"
      },
      "title": "ASML Holding N.V.：2026 年 Q3 Form 6-K（US GAAP 合并财务报表）",
      "authors": [
        "ASML Holding N.V."
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-f04-intc-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/50863/000005086326000191/intc-20260926.htm"
      },
      "required_unit": {
        "locator": "Segment Information（Intel Foundry 外部收入与营业亏损）及结合 FY2025 业绩公告（Foundry 亏损 −103.2 亿美元）。",
        "scope": "核对外部代工良率与客户导入滞后记录，以及在地缘冲突余量下美国本土晶圆厂的替代定位。",
        "purpose": "演示同一行业情景下如何根据管理层兑现记录分配差异化的公司条件权重。"
      },
      "title": "Intel Corporation：2026 年第三季度 Form 10-Q（截至 2026-09-26）",
      "authors": [
        "Intel Corporation"
      ],
      "version": "2026-10-30 提交（截至 2026-09-26）"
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

打开常见的估值电子表格，往往会看到预先画好的四个对称抽屉：乐观、基准、悲观与极端尾部，分别填上加减几个百分点的收入增速，再配上一组“基准 50%、乐观与悲观各 20%”的整齐权重。可真实企业的未来一至三年很少顺着对称旋钮平滑增减——经营结果常常在两三个具体卡点上骤然分叉：大宗算力积压能否按期通电交付、新一代制程能否跨过盈亏平衡良率，或者前置签下的租赁与折旧阶梯会不会在利用率爬满前先一步啃蚀营业利润。

承接[《事实、判断与“价格不进权重”》](/zh/notebook/facts-judgments-price-firewall/)的证据隔离纪律、[《需求、库存与产能周期》](/zh/notebook/demand-inventory-capacity-cycles/)的传导时滞、[《技术创新与商业化》](/zh/notebook/tech-innovation-commercialization/)的量产门槛，以及[《债务、融资与现金低谷》](/zh/notebook/debt-financing-cash-troughs/)的偿债测试，本篇把企业经营分析正式推进到多路径推演：先盘清在手合同与兑现记录，顺着商业瓶颈长出 1–3 年演化路径与显式余量，校准关键驱动的偏斜凸性，并在同一产业周期内对齐跨公司情景权重。

## 从具体经营瓶颈长出路径与显式余量 {#nb-f02-bottleneck-paths}

预设好、中、差固定模板之所以屡屡失灵，根源出在三处结构错位。首先，只要把中间一列命名为“基准情景”，建模者就会不自觉地朝当前卖方一致预期与二级市场股价靠拢；其次，对总收入做机械的上下微调，抓不住重资产折旧悬崖或长期照付不议租约触发时的非线性利润跳变；最后，把所有说不清的冲击统统塞进一个 5% 的尾部桶，容易制造“百分之百未来都已算尽”的虚假安全感。

贴合商业现实的做法，是找出决定未来 1–3 年走向的两三个物理或契约瓶颈，顺着每个瓶颈的不同兑现结果自然长出若干条经营路径 \(P_i\)（对应非价格权重 \(w_i\)），同时单列一项**显式余量** \(r\)，使 \(\sum_i w_i + r = 1\)。已知路径刻画商业逻辑可追踪、财务三表可闭合的世界线；显式余量则坦率留给那些一旦发生便会打断常规经营定价、在当下无法靠加减几个参数硬凑现金流的体制断裂情形。

<figure class="flow-figure" id="nb-f02-fork-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">机械四档情景模板 vs. 从真实瓶颈长出的路径与显式余量</p><div class="ff-switch" role="group" aria-label="切换路径构建方式" hidden><button type="button" data-ff-view-choice="preset" aria-pressed="true">传统机械四档模板</button><button type="button" data-ff-view-choice="bottleneck" aria-pressed="false">瓶颈生长路径＋余量（AMZN 示例）</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="preset">
<svg viewBox="0 0 720 190" role="img" aria-label="传统机械四档情景模板缺陷：预先设定乐观 25%、基准 50%、悲观 20% 与尾部 5% 四个固定抽屉，基准列隐性锚定卖方共识与现价，机械加减增速掩盖折旧与融资断崖，且强行凑满 100% 掩饰认知盲区。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="f02-pr-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#b5483a"/></marker></defs>
  <rect x="16" y="34" width="176" height="122" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="104" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">先摆四个固定抽屉</text>
  <text x="104" y="88" text-anchor="middle" font-size="11.5" fill="#3c4c44">Bull 25% · Base 50%</text>
  <text x="104" y="108" text-anchor="middle" font-size="11.5" fill="#3c4c44">Bear 20% · Tail 5%</text>
  <text x="104" y="134" text-anchor="middle" font-size="10.5" fill="#b5483a">总权重强行凑满 100%</text>
  <line x1="192" y1="95" x2="232" y2="95" stroke="#b5483a" stroke-width="2" marker-end="url(#f02-pr-r)"/>
  <rect x="238" y="20" width="234" height="44" rx="8" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.3"/>
  <text x="355" y="47" text-anchor="middle" font-size="12" font-weight="700" fill="#b5483a">1. “基准列”隐性向现价与共识靠拢</text>
  <rect x="238" y="73" width="234" height="44" rx="8" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.3"/>
  <text x="355" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#b5483a">2. 对称加减增速漏掉折旧与租约断崖</text>
  <rect x="238" y="126" width="234" height="44" rx="8" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.3"/>
  <text x="355" y="153" text-anchor="middle" font-size="12" font-weight="700" fill="#b5483a">3. 5% 尾部桶制造“未知已算清”错觉</text>
  <line x1="472" y1="95" x2="510" y2="95" stroke="#b5483a" stroke-width="2" marker-end="url(#f02-pr-r)"/>
  <rect x="516" y="34" width="188" height="122" rx="9" fill="#b5483a"/>
  <text x="610" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="#fce8e5">因果脱节的估值表</text>
  <text x="610" y="96" text-anchor="middle" font-size="11.5" fill="#ffffff">新财报落地时不知哪条</text>
  <text x="610" y="116" text-anchor="middle" font-size="11.5" fill="#ffffff">经营卡点被印证或证伪</text>
  <text x="610" y="140" text-anchor="middle" font-size="10.5" fill="#f7d6d0">极易沦为目标价倒推工具</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="bottleneck" hidden>
<svg viewBox="0 0 720 190" role="img" aria-label="从真实商业瓶颈生长路径（AMZN 2026Q3 结构）：左侧锚定 5,780 亿美元 AWS RPO、5 年服务器折旧与 3,245.6 亿美元租约及采购承诺；中间按算力利用率爬坡、自研芯片让利与外部融资窗口分叉为多条可建模路径（权重合计 0.90），另单列 0.10 显式下行余量，严格闭合 ∑w_i + r = 1.00。" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="f02-bn-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker>
    <marker id="f02-bn-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#8f6033"/></marker>
  </defs>
  <rect x="14" y="24" width="188" height="142" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="108" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">核心经营卡点（AMZN）</text>
  <text x="28" y="74" font-size="11" fill="#3c4c44">• AWS 5,780 亿积压通电消化</text>
  <text x="28" y="96" font-size="11" fill="#3c4c44">• 5 年服务器折旧前置压力</text>
  <text x="28" y="118" font-size="11" fill="#3c4c44">• 履约自动化与广告利润率</text>
  <text x="28" y="140" font-size="11" fill="#8f6033">• 扩产期债市再融资窗口</text>
  <line x1="202" y1="68" x2="244" y2="52" stroke="#23695a" stroke-width="1.8" marker-end="url(#f02-bn-g)"/>
  <line x1="202" y1="95" x2="244" y2="95" stroke="#23695a" stroke-width="1.8" marker-end="url(#f02-bn-g)"/>
  <line x1="202" y1="128" x2="244" y2="152" stroke="#8f6033" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#f02-bn-a)"/>
  <rect x="250" y="18" width="268" height="96" rx="9" fill="#ffffff" stroke="#23695a" stroke-width="1.4"/>
  <text x="384" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#22392f">可闭合 1–3 年演化路径（∑w = 0.90）</text>
  <text x="266" y="66" font-size="11" fill="#3c4c44">• 积压顺畅转化＋零售提效增厚利润</text>
  <text x="266" y="86" font-size="11" fill="#3c4c44">• 折旧前置挤压云利润率／自研芯片让利</text>
  <text x="266" y="104" font-size="11" fill="#3c4c44">• 外部融资收窄迫使推迟非核心机房</text>
  <rect x="250" y="124" width="268" height="48" rx="9" fill="#fcf8f3" stroke="#a8743f" stroke-width="1.4"/>
  <text x="384" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="#8f6033">显式未知／下行余量（r = 0.10）</text>
  <text x="384" y="164" text-anchor="middle" font-size="10.5" fill="#5e6d65">结构性反垄断拆分或算力需求断崖重估</text>
  <line x1="518" y1="95" x2="552" y2="95" stroke="#23695a" stroke-width="2" marker-end="url(#f02-bn-g)"/>
  <rect x="558" y="34" width="148" height="122" rx="9" fill="#23695a"/>
  <text x="632" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">∑w_i + r = 1</text>
  <text x="632" y="94" text-anchor="middle" font-size="11" fill="#e5efe9">每条路径均附带</text>
  <text x="632" y="114" text-anchor="middle" font-size="11" fill="#e5efe9">季度可核验路标</text>
  <text x="632" y="138" text-anchor="middle" font-size="10.5" fill="#d7e8df">余量单列不硬凑</text>
</svg>
</div>
<figcaption>点击切换两种构建方式。顺着具体经营瓶颈展开路径，才能让后续每份季报都成为印证或剪枝的客观标尺。</figcaption>
</figure>

<span data-text-versions id="nb-f02-text-horizon">之所以把显式分叉定在未来 1–3 年，是由订单可见度与建设周期共同决定的：往后看超过三年，现有的在手积压大多已经履约完毕，竞争对手的新建产线也足以投产改写供需，继续按年度细拆十条分支只会徒增伪精度<span data-text-detail>（至于某项不利情形究竟该单列成一条承压路径还是放进显式余量 \(r\)，判别标准看三表传导能否定量落盘：像融资利差跳升 200 个基点或服务器利用率推迟两季爬满，完全可以算出利息与折旧影响，应当单列为承压路径；而涉及跨国供应链物理中断或核心业务强制分拆等体制剧变，强行点估现金流缺乏依据，归入显式余量并标明方向更为诚实）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 锚定在手合同、交期与管理层兑现记录 {#nb-f02-anchor-backlog}

动笔填写第一年营收增速之前，稳健的顺序是先把截至研究日已经签字生效的物理与契约底牌全部摊在桌面上：最近一期的分部运行基数、剩余履约义务（RPO）与客户预付款、不可撤销的采购与未起租租赁承诺，以及设备从下订到通电投产的真实交期。唯有先把这些已经锁死未来几季现金流去向的硬约束对平，逐年的销量、净价与固定成本分摊才不会变成空中楼阁。

Amazon（AMZN）与 Caterpillar（CAT）在 2026 年三季报披露的两组账目，展示了在手合同怎样同时构成增长底垫与成本硬约束。[^amzn-10q-26q3]<sup>，</sup>[^cat-10q-26q3] 在 CAT 一侧，发电设备积压高企与客户大额预付款锁住了近端排产，但建筑工程机械经销商去库存与发动机扩产的跨年建设期，同时限制了短期交付上限；在 AMZN 一侧，云业务庞大的长期积压提供了收入能见度，而提前签下的机房租约、设备采购与缩短至 5 年的服务器折旧年限，则意味着一旦客户提货放缓，折旧与租金会先一步挤压利润率。[^amzn-fy25]

<figure class="flow-figure" id="nb-f02-anchor-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">在手合同、交期与折旧承诺的双向锁定（2026 Q3 财报实证）</p><div class="ff-switch" role="group" aria-label="切换公司样本" hidden><button type="button" data-ff-view-choice="cat" aria-pressed="true">CAT · 积压底垫与交期约束</button><button type="button" data-ff-view-choice="amzn" aria-pressed="false">AMZN · 云积压与前置折旧</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="cat">
<svg viewBox="0 0 720 185" role="img" aria-label="CAT 在手信息锚定：左侧需求底垫含全集团确定积压 780 亿美元、客户预付款及合同负债 87.06 亿美元（同比 +96.8%）及发电板块单季 +30% 增长；右侧物理与周期约束含建筑机械四季度约 16 亿美元经销商去库存，以及 1.5 GW 往复式发动机扩产尚处 2026 年末起步、2027 年爬坡阶段。" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="18" width="332" height="148" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="182" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">在手需求底垫（10-Q 已核实事实）</text>
  <text x="32" y="72" font-size="11.5" fill="#3c4c44">• 全集团确定积压：780 亿美元</text>
  <text x="32" y="96" font-size="11.5" fill="#3c4c44">• 客户预付款／合同负债：87.06 亿美元（+96.8%）</text>
  <text x="32" y="120" font-size="11.5" fill="#3c4c44">• 发电业务（Power &amp; Energy）单季同比 +30%</text>
  <text x="32" y="146" font-size="10.5" font-weight="600" fill="#23695a">真金白银定金锁住近端大型机组排产</text>
  <rect x="372" y="18" width="332" height="148" rx="9" fill="#fcf8f3" stroke="#a8743f" stroke-width="1.4"/>
  <text x="538" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">交付交期与传统周期反制</text>
  <text x="388" y="72" font-size="11.5" fill="#3c4c44">• 建筑工程机械：Q4 预计 16 亿美元经销商去库</text>
  <text x="388" y="96" font-size="11.5" fill="#3c4c44">• 1.5 GW 发动机扩产：2027 年起逐步爬坡释放</text>
  <text x="388" y="120" font-size="11.5" fill="#3c4c44">• 铁路业务：由 P&amp;E 内部调入 RI（非资产剥离）</text>
  <text x="388" y="146" font-size="10.5" font-weight="600" fill="#8f6033">防把跨年扩产规划误当即期已交付收入</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="amzn" hidden>
<svg viewBox="0 0 720 185" role="img" aria-label="AMZN 在手信息锚定：左侧需求底垫为 AWS 剩余履约义务 5,780 亿美元；右侧前置硬承诺包含未起租数据中心租约 1,649.2 亿美元、设备及无条件采购承诺 1,596.4 亿美元，叠加服务器与网络设备折旧年限缩短至 5 年。" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="18" width="332" height="148" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="182" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">在手需求底垫（10-Q 已核实事实）</text>
  <text x="32" y="72" font-size="11.5" fill="#3c4c44">• AWS 剩余履约义务（RPO）：5,780 亿美元</text>
  <text x="32" y="96" font-size="11.5" fill="#3c4c44">• 北美与国际履约网络区域化持续压降单均成本</text>
  <text x="32" y="120" font-size="11.5" fill="#3c4c44">• 高毛利电商广告收入随商业搜索流量稳步扩张</text>
  <text x="32" y="146" font-size="10.5" font-weight="600" fill="#23695a">长协合同支撑未来 3–4 年云收入底盘</text>
  <rect x="372" y="18" width="332" height="148" rx="9" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="538" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">前置资本承诺与折旧阶梯</text>
  <text x="388" y="72" font-size="11.5" fill="#3c4c44">• 未起租数据中心租约：1,649.2 亿美元</text>
  <text x="388" y="96" font-size="11.5" fill="#3c4c44">• 设备与无条件采购承诺：1,596.4 亿美元</text>
  <text x="388" y="120" font-size="11.5" fill="#3c4c44">• 服务器及网络设备折旧年限：由 6 年缩至 5 年</text>
  <text x="388" y="146" font-size="10.5" font-weight="600" fill="#b5483a">通电上架与客户提货一旦错期即压缩云利润率</text>
</svg>
</div>
<figcaption>点击切换两家实证。把在手积压与不可撤销支出放在同一张时间表上核对，才能抓准量价与折旧的真实咬合节奏。</figcaption>
</figure>

<span data-text-versions id="nb-f02-text-trackrecord">同样需要回查原件的还有**管理层过往兑现记录**。把三年前年报电话会上的扩产、良率或利润率目标拿出来，同今日实际入账的财务数字逐项对表，管理层的话语权折扣就有了客观标尺<span data-text-detail>（例如对比半导体制造环节：TSMC（TSM）与 ASML Holding（ASML）的扩产指引背后，分别有 2,342.3 亿新台币客户产能预付款与 93.0 亿欧元非流动合同负债提供真金白银背书；反观 Intel（INTC）晶圆代工部门在外部大客户导入屡次延后、2025 财年分部营业亏损达 103.2 亿美元的记录下，对其远期外部代工目标自然需要赋予更审慎的转化权重）</span>。[^tsm-q2-6k]<sup>，</sup>[^asml-q3-26]<sup>，</sup>[^intc-fy25]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 敏感驱动偏斜、凸性差异与余量防抹平 {#nb-f02-drivers-convexity}

即便在同一条经营路径内部，估值对不同输入变量的敏感度也高度悬殊。与其给几十个次要科目逐一编造随机数，不如聚焦最牵动现金流的 3–5 个关键驱动——如满产附近的产能利用率、净定价、核心良率或维持性资本开支强度——逐一写明合理区间与上下偏斜理由。

先用一笔 **100 元三路径心算小账**看清余量漏算与非线性凸性怎样扭曲结论：假设某小厂未来三条具名路径的每股现值分别是 140 元（权重 30%）、100 元（40%）与 60 元（20%），另留 **10% 纯下行未知余量**（落至 40 元）。按完整概率求加权期望：

\[
140\times 0.30 + 100\times 0.40 + 60\times 0.20 + 40\times 0.10 = 98.0 \text{ 元}.
\]

如果图省事把 10% 余量直接删掉、将前三条路径除以 \(0.9\) 重新归一化（权重变成 33.3%／44.4%／22.2%），算出的加权期望会凭空跳升至 **104.44 元**（虚增 +6.44 元）——因为原本属于“最差 10%”的权重被按比例分给了 140 元的乐观路径。下文 AMZN 从初稿 292.68 美元回落至审定基准 277.82 美元，正是同一笔算术。

在单条路径内部，区分**单点估计代入值** \(V(\mathbb{E}[x])\) 与**参数分布期望值** \(\mathbb{E}[V(x)]\)，能避免漏掉经营杠杆与折现公式自带的凸性差异（Jensen 不等式）。当固定成本已经被在手订单覆盖、增量涨价高比例落入营业利润，或者稳态增长率靠近折现率分母形成右偏放大时，分布均值会高于众数单点估计；反过来，当产能利用率逼近债务契约违约线或面临折旧断崖时，左偏亏损则会把分布均值拉到单点估计下方。

比凸性误差更普遍也更危险的算术陷阱，是随手把已知路径加权和除以 \((1 - r)\) 做**归一化抹平**。当已知路径权重之和为 \(1 - r\) 时，强行除以 \((1 - r)\) 等于暗中假设“那块未建模的余量世界，平均也能卖出与正常路径一模一样的高估值”。一旦余量实质上承载的是反垄断重罚、地缘断供或技术路线颠覆等纯下行冲击，这种归一化就会凭空抹掉尾部拖累。

<figure class="flow-figure" id="nb-f02-convexity-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">分布凸性修正与纯下行余量防抹平纪律</p><div class="ff-switch" role="group" aria-label="切换算术校验" hidden><button type="button" data-ff-view-choice="remainder" aria-pressed="true">AMZN · 禁除以 (1 − r) 抹平余量</button><button type="button" data-ff-view-choice="convexity" aria-pressed="false">CAT · 敏感驱动偏斜与分布凸性</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="remainder">
<svg viewBox="0 0 720 190" role="img" aria-label="AMZN 余量抹平偏差对照：已知路径权重合计 0.90，另含 0.10 纯下行未知余量。若错误地将已知路径加权值除以 0.90 归一化，会把 10% 下行余量抬高至正常路径均值，虚增估值 +14.86 美元/股至 292.68 美元；正确做法是保留 0.10 显式余量权重并单列下行承压值，含余量基准回归 277.82 美元/股。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="f02-rm-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="16" y="22" width="298" height="146" rx="9" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="165" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b5483a">错误归一化：直接除以 (1 − r) = 0.90</text>
  <text x="32" y="76" font-size="11.5" fill="#3c4c44">• 已知路径 ∑w_i = 0.90 · 纯下行余量 r = 0.10</text>
  <text x="32" y="100" font-size="11.5" fill="#3c4c44">• 除以 0.90 默认下行余量也值 292.68 美元</text>
  <text x="32" y="126" font-size="12" font-weight="700" fill="#b5483a">✕ 凭空虚增期望 +14.86 美元/股</text>
  <text x="32" y="150" font-size="10.5" fill="#5e6d65">把真实存在的尾部拖累从数学上抹得一干二净</text>
  <line x1="314" y1="95" x2="354" y2="95" stroke="#23695a" stroke-width="2" marker-end="url(#f02-rm-g)"/>
  <rect x="360" y="22" width="344" height="146" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="532" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">合规报法：保留显式余量权重与上下界</text>
  <text x="378" y="76" font-size="11.5" fill="#22392f">1. 不将已知路径权重强行放大凑成 100%</text>
  <text x="378" y="100" font-size="11.5" fill="#22392f">2. 按下行承压值计入 10% 余量：基准 277.82 美元/股</text>
  <text x="378" y="124" font-size="11.5" fill="#22392f">3. 并列展示极端清零下界（r · 0）与含余量参考值</text>
  <text x="378" y="150" font-size="10.5" font-weight="600" fill="#23695a">让组合风控层清楚看见未建模尾部的最大敞口</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="convexity" hidden>
<svg viewBox="0 0 720 190" role="img" aria-label="CAT 敏感驱动偏斜与凸性校验：针对发电设备利润率、经销商库存恢复与稳态资本回报等敏感驱动设定带偏斜区间并做参数抽样，分布期望较众数单点估计高出 +4.23 美元/股，同时单列余量下界拖累 −3.34 美元/股，避免单点插值失真。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="f02-cv-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="16" y="22" width="214" height="146" rx="9" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.4"/>
  <text x="123" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#22392f">3–5 个高敏感驱动（CAT）</text>
  <text x="30" y="76" font-size="11" fill="#3c4c44">• 发电分部营业利润率区间</text>
  <text x="30" y="98" font-size="11" fill="#3c4c44">• 工程机械与矿业补库斜率</text>
  <text x="30" y="120" font-size="11" fill="#3c4c44">• 增量产能资本回报率</text>
  <text x="30" y="146" font-size="10.5" fill="#5e6d65">逐项写明上下沿与偏斜理由</text>
  <line x1="230" y1="95" x2="266" y2="95" stroke="#23695a" stroke-width="2" marker-end="url(#f02-cv-g)"/>
  <rect x="272" y="22" width="206" height="146" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="375" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">单点代入 vs. 分布抽样</text>
  <text x="288" y="76" font-size="11" fill="#3c4c44">• 众数单点：V(E[x]) 线性插值</text>
  <text x="288" y="100" font-size="11" fill="#23695a">• 分布均值：E[V(x)] 实测抽样</text>
  <text x="288" y="126" font-size="11.5" font-weight="700" fill="#23695a">凸性修正：+4.23 美元/股</text>
  <text x="288" y="148" font-size="10.5" fill="#5e6d65">同时单列余量下界 −3.34 美元</text>
  <line x1="478" y1="95" x2="514" y2="95" stroke="#23695a" stroke-width="2" marker-end="url(#f02-cv-g)"/>
  <rect x="520" y="22" width="184" height="146" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="612" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">输出完整价值分布</text>
  <text x="612" y="78" text-anchor="middle" font-size="11.5" fill="#22392f">p10 / p50 / p90 分位</text>
  <text x="612" y="102" text-anchor="middle" font-size="11.5" fill="#22392f">＋ 含余量期望区间</text>
  <text x="612" y="130" text-anchor="middle" font-size="10.5" fill="#5e6d65">供下游赔率比较与</text>
  <text x="612" y="148" text-anchor="middle" font-size="10.5" fill="#5e6d65">期权行权价直接调用</text>
</svg>
</div>
<figcaption>点击切换两项算术校验。既要接住关键驱动非对称分布带来的凸性差额，也要守住不除以（1 − 余量）抹平下行风险的底线。</figcaption>
</figure>

<span data-text-versions id="nb-f02-text-isolation">多分支建模还要严防**单分支假设跨路径串味**：某条竞争恶化分支里的让利或减值假设，只能作用于那条特定分支的利润表，不能误写成全局通扣去压低顺畅履约路径的现金流<span data-text-detail>（例如在 AMZN 路径树中，自研芯片向大客户让利属于特定竞争分支内的毛利率折让，按该分支权重折算对整体每股价值的影响为 −1.93 美元；若在汇总脚本里误写成全路径统一扣减，就会把影响夸大近四倍至 −7.63 美元/股）</span>。[^amzn-10q-26q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 共享产业情景与市场共识覆盖检验 {#nb-f02-shared-niche-consensus}

当组合同时跟踪同一条产业链上的多家公司时，各自独立拍脑袋定权重很容易闹出左右互搏的矛盾：一边在晶圆代工龙头模型里给“先进制程持续紧缺”配七成权重，转头又在光刻机或本土代工追赶者模型里按“明年行业全面过剩”定基准。消除跨公司假设打架的纪律，是先在赛道层面依据非价格供需证据统一定出**行业共享情景权重** \(w_{N_k}\) 与行业显式余量 \(r_N\)，再在每条行业情景内部拆出各家公司的执行分支与**条件权重** \(w_{i \mid N_k}\)（满足同一行业情景下 \(\sum_i w_{i \mid N_k} = 1\)），使单家公司的最终路径权重严格等于 \(w_{N_k} \times w_{i \mid N_k}\)。

<figure class="flow-figure" id="nb-f02-shared-fig">
<div class="ff-head"><p class="ff-title">同周期共享情景一致性：行业权重 × 公司条件权重（先进制程示例）</p><span class="ff-sub">先锁定统一的产业周期底盘，再在同一情景下区分各家公司的良率与份额条件概率</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 205" role="img" aria-label="先进制程赛道共享情景分解图：左侧先定统一行业权重 N1 紧缺延续 0.42、N2 产能消化 0.33、N3 出口管制 0.15、N4 超级周期 0.05 与地缘冲突余量 0.05（加总 1.00）；中间以 N1（0.42）为例分解 INTC 内部条件权重：外部代工良率达标放量占 0.30（最终路径权重 0.42×0.30=0.126），良率滞后仅自用占 0.70（最终路径权重 0.42×0.70=0.294）；右侧同步衔接市场共识世界覆盖检验。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="f02-sh-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="14" y="18" width="218" height="168" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="123" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">1. 统一行业情景（先进制程）</text>
  <text x="28" y="68" font-size="11" fill="#22392f">• N1 紧缺延续：w = 0.42</text>
  <text x="28" y="90" font-size="11" fill="#22392f">• N2 2027H2 消化：w = 0.33</text>
  <text x="28" y="112" font-size="11" fill="#22392f">• N3 管制升级：w = 0.15</text>
  <text x="28" y="134" font-size="11" fill="#22392f">• N4 超级周期：w = 0.05</text>
  <text x="28" y="156" font-size="11" font-weight="700" fill="#b5483a">• 地缘冲突余量：r_N = 0.05</text>
  <text x="123" y="176" text-anchor="middle" font-size="10" fill="#5e6d65">行业底盘 ∑w_N + r_N = 1.00</text>
  <line x1="232" y1="68" x2="266" y2="68" stroke="#23695a" stroke-width="2" marker-end="url(#f02-sh-g)"/>
  <rect x="272" y="18" width="228" height="168" rx="9" fill="#ffffff" stroke="#23695a" stroke-width="1.4"/>
  <text x="386" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#22392f">2. 条件分支（N1 下 INTC）</text>
  <rect x="286" y="56" width="200" height="50" rx="6" fill="#fbfbf6" stroke="#b9d0c2" stroke-width="1.2"/>
  <text x="296" y="76" font-size="10.5" font-weight="700" fill="#23695a">分支 A：外部客户良率达标（0.30）</text>
  <text x="296" y="96" font-size="10.5" fill="#3c4c44">单票权重 = 0.42 × 0.30 = 0.126</text>
  <rect x="286" y="116" width="200" height="50" rx="6" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.2"/>
  <text x="296" y="136" font-size="10.5" font-weight="700" fill="#8f6033">分支 B：外部滞后仅内部自用（0.70）</text>
  <text x="296" y="156" font-size="10.5" fill="#3c4c44">单票权重 = 0.42 × 0.70 = 0.294</text>
  <line x1="500" y1="102" x2="532" y2="102" stroke="#23695a" stroke-width="2" marker-end="url(#f02-sh-g)"/>
  <rect x="538" y="18" width="168" height="168" rx="9" fill="#fcf8f3" stroke="#a8743f" stroke-width="1.4"/>
  <text x="622" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">3. 共识世界覆盖检验</text>
  <text x="550" y="70" font-size="10.5" fill="#3c4c44">• 核查卖方一致预期对应</text>
  <text x="550" y="88" font-size="10.5" fill="#3c4c44">  的营收与利润率落点</text>
  <text x="550" y="112" font-size="10.5" fill="#23695a">• 若现有路径未覆盖，补</text>
  <text x="550" y="130" font-size="10.5" fill="#23695a">  出对应经营分支防盲区</text>
  <text x="550" y="156" font-size="10.5" font-weight="700" fill="#b5483a">• 权重仍只凭非价格证据</text>
  <text x="550" y="172" font-size="10" fill="#5e6d65">  共识不自动获高权重</text>
</svg>
</div>
<figcaption>行业景气同源而企业兑现各异：共享底盘直接服务于下游《组合共同暴露、共因上限与两层防线》的同因仓位汇总。</figcaption>
</figure>

收束整棵路径树前，还需走完最后一道防盲区工序——**市场共识覆盖检验**（呼应前篇受控通道二）。拿卖方一致预期的未来两年营收与营业利润率去对照已建好的路径集合：如果全部路径都偏在悲观一侧、连市场共识所描绘的经营局面都容纳不下，说明路径树漏掉了主流多头正在交易的世界线，应当按实现该业绩所需的物理产能与定价条件补出对应分支；但补出分支之后，给它分配多少权重依然只看在手订单、交期与竞争证据，绝不因为它是“市场共识”就顺手奉上最高权重。[^tsm-q3-26]

至此，未来 1–3 年各条经营路径的收入、成本、资本开支与显式余量已经锁定。下一步进入[《价值构成、分阶段折现率与倍数反推》](/zh/notebook/value-composition-staged-discount-multiples/)，把每一条路径上的经营现金流与远期再投资价值折算成企业内在价值，并用隐含倍数完成结果核验。

[^amzn-10q-26q3]: Amazon.com, Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)，2026-10-30 提交（截至 2026-09-30），AWS 剩余履约义务（5,780 亿美元）、未起租租约（1,649.2 亿美元）与设备采购承诺（1,596.4 亿美元）附注。
[^amzn-fy25]: Amazon.com, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm)，2026-02-06 提交，Note 1 关于部分服务器与网络设备使用寿命由 6 年缩短至 5 年的会计估计变更。
[^cat-10q-26q3]: Caterpillar Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)，2026-11-04 提交（截至 2026-09-30），合同负债（87.06 亿美元）、全集团积压（780 亿美元）、发电业务增速、建筑机械去库及分部内部重分类披露。
[^tsm-q2-6k]: Taiwan Semiconductor Manufacturing Company Limited，[2026 年第二季度 Form 6-K 合并财报](https://www.sec.gov/Archives/edgar/data/1046179/000104617926000541/a2026q2consolidatedreport-.htm)，2026-08-14 提交，Note 20c 关于 2,342.3 亿新台币客户产能预付款的披露。
[^asml-q3-26]: ASML Holding N.V.，[2026 年第三季度 Form 6-K US GAAP 报表](https://www.sec.gov/Archives/edgar/data/937966/000162828026065813/financial_statementsxusx.htm)，2026-10-14 提交，非流动合同负债 93.0 亿欧元及光刻系统交付说明。
[^intc-fy25]: Intel Corporation，[Q4 & Full-Year 2025 业绩公告（Form 8-K EX-99.1）](https://www.sec.gov/Archives/edgar/data/50863/000005086326000009/q425earningsrelease.htm)（2026-01-22，Intel Foundry 年度营业亏损 103.2 亿美元）及 [2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/50863/000005086326000191/intc-20260926.htm)（2026-10-30）。
[^tsm-q3-26]: Taiwan Semiconductor Manufacturing Company Limited，[2026 年第三季度 Form 6-K 业绩简报](https://www.sec.gov/Archives/edgar/data/1046179/000104617926000726/a3q26presentatione.htm)，2026-10-15 提交，先进制程需求与行业景气参照。


## Sources
- [Amazon.com, Inc. FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm): Amazon.com, Inc.
- [Intel Corporation：Q4 & Full-Year 2025 业绩公告（Form 8-K EX-99.1，截至 2025-12-27）](https://www.sec.gov/Archives/edgar/data/50863/000005086326000009/q425earningsrelease.htm): Intel 2025 财年业绩公告（2026-01-22 提交 SEC）：FY2025 净收入 52,853 M 美元（FY2024 为 53,101 M）、毛利率 34.8%（FY2024 为 32.7%）、研发与管销费用合计 18,398 M（FY2024 为 22,053 M）、重组及其他费用 2,191 M（FY2024 为 6,970 M）、合并 GAAP 营业亏损 −2,214 M（FY2024 为 −11,678 M）。分部层面，FY2025 Intel Products 营业利润 +12,739 M（营业利润率 25.9%），而晶圆代工部门 Intel Foundry 收入 17,826 M、成本与费用 28,144 M、营业亏损 −10,318 M（FY2024 亏损 −13,291 M），期末不动产厂房及设备净值 105,414 M 美元。
- [ASML Holding N.V.：2026 年 Q3 Form 6-K（US GAAP 合并财务报表）](https://www.sec.gov/Archives/edgar/data/937966/000162828026065813/financial_statementsxusx.htm): ASML 2026 年第三季度 Form 6-K（2026-10-14 提交 SEC）：截至 2026-09-27 非流动合同负债增至 93.0 亿欧元（Q3 单季增加 57.3 亿欧元），营运资金流入占 Q3 经营现金流的 59.4%；Q3 TTM 自由现金流对利息及短期债务覆盖率升至 11.42 倍（高于 FY25 20-F 的 6.16 倍）。
- [Taiwan Semiconductor Manufacturing Company Limited：2026 年 Q2 Form 6-K（合并财报与附注 20c）](https://www.sec.gov/Archives/edgar/data/1046179/000104617926000541/a2026q2consolidatedreport-.htm): TSMC 2026 年第二季度 Form 6-K（2026-08-14 提交 SEC）：Note 20c 披露截至 2026-06-30 客户产能预付款（暂收客户款）达 2,342.3 亿新台币（流动 1,418.5 亿、非流动 923.7 亿，非流动项半年翻倍以上），同时明确写明经双方同意可退回或抵扣应收账款。
- [Taiwan Semiconductor Manufacturing Company Limited：FY2025 Form 20-F（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/1046179/000162828026025362/tsm-20251231.htm): TSMC 2025 财年 Form 20-F（2026 年 4 月 16 日提交 SEC，IFRS 口径）：净营收 3,809,054 M 新台币（约 121,423 M 美元，毛利率 59.9%）、营业利润 1,936,092 M 新台币（61,718 M 美元）、折旧与摊销 688,096 M 新台币（折旧 679,684 加摊销 8,412）、经营现金流 2,274,976 M 新台币、资本开支 1,272,411 M 新台币（期末折算 40,561 M 美元，Item 4 按加权平均汇率折算 40,895 M 美元；2026 年指引 520—560 亿美元）；期末在建工程与安装中设备（EUI/CIP）达 1,518,996 M 新台币，占自用固定资产净值 41.2%，达预定可使用状态前不计提折旧，投用后机器设备按 5 年直线法折旧。
- [Caterpillar Inc.：FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000008/cat-20251231.htm): Caterpillar 2025 财年年报（2026-02-13 提交）：披露退休金与 OPEB 资金状况净额 −1,844 M（税后净索取权 1,420 M）、其他离职后福利 861 M（税后 663 M）、经营租赁负债 728 M 美元，以及 MP&E 与 Cat Financial 历史分部重述基础。
- [Intel Corporation：2026 年第三季度 Form 10-Q（截至 2026-09-26）](https://www.sec.gov/Archives/edgar/data/50863/000005086326000191/intc-20260926.htm): Intel 2026 年第三季度报告（2026-10-30 提交）：截至 2026-09-26，TTM 经营现金流 174.7 亿、CapEx 137.0 亿、费用化利息 11.9 亿、资本化利息 10.4 亿、一年内到期债务 38.2 亿美元，OCF 口径覆盖 3.49 倍（对冲），扣 CapEx 后降至 0.75 倍（计入资本化利息 0.62 倍），跨入投机姿态。
- [Taiwan Semiconductor Manufacturing Company：Q3 2026 Form 6-K 业绩简报](https://www.sec.gov/Archives/edgar/data/1046179/000104617926000726/a3q26presentatione.htm): TSMC 2026 年第 3 季度 Form 6-K 业绩简报（2026-10-15 提交 SEC）：披露先进制程占比、晶圆产能爬坡、毛利率表现及客户预收货款与长期产能安排。
- [Amazon.com, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm): Amazon 2026 年第三季度 Form 10-Q（2026-10-30 提交 SEC）：截至 2026-09-30，现金及有价证券 114,226 M 美元、长期债务面值 180,887 M、融资租赁 17,955 M、融资义务 11,565 M、未归属 RSU 223.3 M 股；披露表外未起租租赁承诺 1,649.2 亿美元、设备与无条件采购承诺 1,596.4 亿美元、TTM 未付 PP&E 变动 +267.8 亿美元，以及 2,988.0 亿美元三级流动性 AI 实验室投资（含 Anthropic 与 OpenAI 优先股及可转债）对应 5,780 亿美元 AWS RPO。
- [Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm): Caterpillar 2026 年第三季度 Form 10-Q（2026-11-04 提交 SEC）：截至 2026-09-30，客户预付款与合同负债升至 8,706 M 美元（环比 +19.6%、同比 +96.8%，前 9 个月净流入 4,002 M 美元占 MP&E 经营现金流 11,534 M 约 35%）；发电板块高景气（Q3 +30%、积压 780 亿美元）与工程机械 Q4 16 亿美元经销商去库形成周期背离；MP&E 制造口径外部净债务 775 M、TTM 经营现金流 16,067 M、CapEx 2,831 M、利息 525 M、一年到期本金 36 M（双口径覆盖 28.64 倍 / 23.59 倍，对照合并 13,035 M 一年到期债务中 99.7% 属 Cat Financial）；质保准备 1,794 M、未执行回购授权 7,192 M 美元，Rail 由 P&E 内部分部重分类至 RI。
- [ASML Holding N.V.：FY2025 Form 20-F 年度报告](https://www.sec.gov/Archives/edgar/data/937966/000162828026011378/asml-20251231.htm): ASML 2025 财年 Form 20-F（2026-02-25 提交）：披露 2025 年总净销售额 326.67 亿欧元（2024 年 282.63 亿欧元），其中中国大陆收入由 2024 年 101.95 亿欧元（36.1%）降至 2025 年 95.20 亿欧元（29.1%），台湾 25.5%、韩国 25.0%，并详述荷美对 EUV、特定 DUV 与量测设备的出口许可管制。

## Content relations
```json
[
  {
    "from": "zh-business-paths-drivers-remainder",
    "relation": "part_of",
    "to": "topic-F",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [事实、判断与“价格不进权重”](https://ou-liu-red-sugar.github.io/zh/notebook/facts-judgments-price-firewall/)
- [需求、库存与产能周期](https://ou-liu-red-sugar.github.io/zh/notebook/demand-inventory-capacity-cycles/)
- [技术创新与商业化](https://ou-liu-red-sugar.github.io/zh/notebook/tech-innovation-commercialization/)
- [债务、融资与现金低谷](https://ou-liu-red-sugar.github.io/zh/notebook/debt-financing-cash-troughs/)
- [价值构成、分阶段折现率与倍数反推](https://ou-liu-red-sugar.github.io/zh/notebook/value-composition-staged-discount-multiples/)
- [索取权桥接、Minsky 融资姿态与普通股所得](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/)
- [对手盘分析、四分法拆解与前向更新](https://ou-liu-red-sugar.github.io/zh/notebook/counterparty-analysis-firewall/)
- [组合共同暴露、共因上限与两层防线](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-two-layer-protection/)

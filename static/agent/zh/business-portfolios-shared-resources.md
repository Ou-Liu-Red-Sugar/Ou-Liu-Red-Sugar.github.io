# 业务集合与共享资源

把单一股票代码还原为多条周期方向各异的业务集合：以 CAT 与 CMI 实证拆解高景气数据中心动力与传统建筑重卡周期的内部对冲，建立制造主业与金融子公司的独立核算防火墙，并界定共享研发与渠道资源交回合并报表的接口。

Entry: zh-business-portfolios-shared-resources | Node: NB-D08 | Language: zh | Editorial revision: 2026-11-29

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线第二幕经营侧收束篇 NB-D08《业务集合与共享资源》，承接 NB-D01、NB-D03、NB-D06、NB-D07，并为 NB-E04《分部、共同成本与合并》与 NB-F04 索取权桥接确定经济拆分接口。全篇分四节：一、经济业务单元切分（#nb-d08-unit-split）：按终端需求驱动、收费模式与资产负债性质切分业务集合，警示组织架构重划（如 CAT 2026 年 3 月将前三季收入 24.71 亿美元的铁路业务由动力与能源调入资源工业）带来的表面口径错觉。二、同一屋檐下的周期错位（#nb-d08-cycle-mismatch）：以切换图实证对照 CAT（发电 Q3 +30% 与 780 亿美元积压上行 vs 建筑工程机械 Q4 约 16 亿美元去库存及 20%–31% 历史下行经营杠杆）与 CMI（Power Systems 26.3% EBITDA 利润率与 81 亿美元 RPO vs 北美 Class 8 重卡新单同比降 36%–45% 及 Accelera 年亏 2.6–2.9 亿美元），说明为何不能给合并总收入套单一高景气倍数。三、制造主业与专属金融子公司防火墙隔离（#nb-d08-captive-finance）：对照 CAT MP&E（外部净债务仅 7.75 亿美元、扣 CapEx 覆盖率 23.59 倍）与 Cat Financial（占合并 130.35 亿美元一年内到期债中的 129.99 亿美元，对应客户应收款，按 54.3 亿美元净资产独立估值），并警示 DELL DFS 融资应收激增拖累主业现金流。四、共享资源池与合并接口（#nb-d08-shared-interface）：以 AMZN 仓储履约支持高毛利广告、GOOGL 未分配共享 AI 研发（−167.6 亿美元）为例，明确不可硬拆底座与 SOTP 扣实总部费用的交接规则。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-m3-cat-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm"
      },
      "required_unit": {
        "locator": "Note 16 Segment Information（含 2026 年 3 月铁路业务重分类）与 Supplemental Consolidating Data（MP&E vs Cat Financial）。",
        "scope": "核对发电业务三季度 +30% 增长与 780 亿美元全集团积压、建筑工程机械四季度约 16 亿美元经销商去库存，以及合并 130.35 亿美元一年内到期债务中 129.99 亿美元归属 Cat Financial 的账目结构。",
        "purpose": "演示如何在同一家工业龙头内部拆开多业务周期背离并剥离金融子公司杠杆。"
      },
      "title": "Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Caterpillar Inc."
      ],
      "version": "2026-11-04 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-d06-cmi-10q-q326",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/26172/000002617226000037/cmi-20260930.htm"
      },
      "required_unit": {
        "locator": "Segment Results（Engine、Components、Distribution、Power Systems、Accelera）及在手 RPO 披露（2026 Q3 Form 10-Q）。",
        "scope": "核对 Power Systems 前 9 个月 26.3% EBITDA 利润率与 81 亿美元 RPO，对比北美重卡发动机周期下滑及 Accelera 零排放业务每年约 2.6–2.9 亿美元亏损。",
        "purpose": "验证成熟周期主业、高景气电力卡位与烧钱孵化业务同处一家公司时的分拆估值必要性。"
      },
      "title": "Cummins Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Cummins Inc."
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-d05-dell-10q-q2fy27",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1571996/000157199626000046/dell-20260731.htm"
      },
      "required_unit": {
        "locator": "Financing Receivables 附注（Dell Financial Services 净融资应收款 204.30 亿美元）与合并经营现金流。",
        "scope": "核对厂商金融部门半年增长 43.1% 的融资应收款如何拖累合并经营现金流 64.04 亿美元。",
        "purpose": "说明金融子公司不仅改变负债率读数，还可能成为主业向客户放宽信用促销的隐蔽通道。"
      },
      "title": "Dell Technologies Inc.：FY2027 Q2 Form 10-Q（截至 2026-07-31）",
      "authors": [
        "Dell Technologies Inc."
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-d01-amzn-fy25",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm"
      },
      "required_unit": {
        "locator": "Item 1 Business 与 Segment Information（North America、International、AWS 及广告与履约网络协同）。",
        "scope": "核对自营零售、第三方卖家抽佣与高毛利广告业务如何共用同一套仓储履约网络与 Prime 会员流量池。",
        "purpose": "界定不可机械硬拆的底层共享基础设施与分部加总估值（SOTP）边界。"
      },
      "title": "Amazon.com, Inc. FY2025 Form 10-K",
      "authors": [
        "Amazon.com, Inc."
      ],
      "version": "FY2025 (ended 2025-12-31)"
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

二级市场习惯给每只股票贴上一张单一主题标签——把重型机械龙头当成“AI 发电股”，或把零售与云巨头当成纯算力标的，再给整家公司的合并盈利套上同一个高景气估值倍数。可打开年报就会看到，绝大多数成熟上市公司都是一组**周期位置、资本密度与竞争壁垒截然不同的业务集合**。

承接开篇[《Agent 时代的基本面投资》](/zh/notebook/investment-returns/)“先拆出一项主业，再放回公司整体”的脉络，以及[《成本结构与经营杠杆》](/zh/notebook/cost-structure-operating-leverage/)与[《技术创新与商业化》](/zh/notebook/tech-innovation-commercialization/)的分析工具，本篇作为第二幕经营侧的收束篇，解决进入合并财务报表前的最后一道实务问题：怎样把一家复杂集团拆成可独立推演的经济单元，同时守住金融子公司隔离与底层共享资源的边界。

## 穿透单一代码：按客户驱动与资产池切分业务 {#nb-d08-unit-split}

拆分一家多业务公司时，第一步不能直接照搬管理层新闻稿里的分部大标题，而要按**谁在买单（需求驱动）**与**靠什么履约（专用产能或网络）**重新划定经济分析单元。只要两块业务面对不同的宏观周期、或者一块靠卖硬件一次结清而另一块靠二十年维保收租，混在一条收入曲线里外推就会掩盖真实的拐点。

管理层调整组织架构还会制造口径错觉。例如 Caterpillar（CAT）在 2026 年 3 月将铁路业务（Rail）从“动力与能源（Power & Energy）”分部划入“资源工业（Resource Industries）”分部[^cat-10q]：如果只盯住动力与能源分部的表面收入增速，不翻进附注核对这笔前三季外部收入达 24.71 亿美元的内部搬家，甚至可能像粗心的市场评论那样把内部调拨误读成“剥离低效资产”。

<figure class="flow-figure" id="nb-d08-unit-map-fig">
<div class="ff-head"><p class="ff-title">经济业务单元的三把切分标尺</p><span class="ff-sub">先按需求周期、收费模式与资产属性拆开看清机理，再回到合并表核对抵销</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="经济业务单元切分标尺图：面对同一家上市公司代码，依次按一、终端景气驱动（如数据中心资本开支 vs 住宅基建开工 vs 重卡货运量），二、收费与利润率结构（一次性设备竞标 vs 高毛利后市场维保 vs 订阅抽佣），三、资本与负债属性（重资产制造厂房 vs 高杠杆客户金融子公司 vs 烧钱研发孵化）切分为独立研究单元。">
<svg viewBox="0 0 720 180" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="20" width="214" height="140" rx="10" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="123" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">标尺一 · 终端需求周期</text>
  <text x="32" y="74" font-size="11.5" fill="#3c4c44">• 买方预算来自哪条宏观链条？</text>
  <text x="32" y="98" font-size="11" fill="#5e6d65">例：云厂商算力供电（上行）vs</text>
  <text x="32" y="118" font-size="11" fill="#5e6d65">北美住宅建设与重卡货运（下行）</text>
  <text x="32" y="144" font-size="11" font-weight="700" fill="#23695a">不同向周期绝不共用单一增速</text>
  <rect x="253" y="20" width="214" height="140" rx="10" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="360" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">标尺二 · 收费与经营杠杆</text>
  <text x="269" y="74" font-size="11.5" fill="#3c4c44">• 一次性交付还是存量复购？</text>
  <text x="269" y="98" font-size="11" fill="#5e6d65">例：新主机高固定折旧弹性 vs</text>
  <text x="269" y="118" font-size="11" fill="#5e6d65">后市场备件大修稳态现金牛</text>
  <text x="269" y="144" font-size="11" font-weight="700" fill="#8f6033">下行期抗跌缓冲能力截然不同</text>
  <rect x="490" y="20" width="214" height="140" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="597" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">标尺三 · 资产与负债性质</text>
  <text x="506" y="74" font-size="11.5" fill="#3c4c44">• 经营实体还是放贷金融机构？</text>
  <text x="506" y="98" font-size="11" fill="#5e6d65">例：制造主业看 ROIC 与 FCF vs</text>
  <text x="506" y="118" font-size="11" fill="#5e6d65">金融子公司看净利差、拨备与 ROE</text>
  <text x="506" y="144" font-size="11" font-weight="700" fill="#b5483a">混表计算会同时扭曲杠杆与现金流</text>
</svg>
</div>
<figcaption>先用经济标尺切准业务底牌，再核对管理层重划分部时的历史追溯重述表，防止把口径调整当成经营拐点。</figcaption>
</figure>

## 同一屋檐下的周期错位：CAT 与 CMI 实证 {#nb-d08-cycle-mismatch}

当某条明星业务搭上产业风口时，投资者最容易犯的错，就是把占公司总收入两三成的景气分部外推成整家公司的命运，却漏掉了另外七成传统主业正在经历库存出清与反向经营杠杆。2026 年三季报里的两家动力与工业龙头——CAT 与 Cummins（CMI），恰好提供了最典型的内部周期背离样本。

<figure class="flow-figure" id="nb-d08-mismatch-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">单家龙头内部的多业务周期错位：上行明星分部 vs. 下行传统底盘</p><div class="ff-switch" role="group" aria-label="切换公司案例" hidden><button type="button" data-ff-view-choice="cat" aria-pressed="true">CAT · 发电扩张 vs 建筑去库</button><button type="button" data-ff-view-choice="cmi" aria-pressed="false">CMI · 电力景气 vs 重卡与氢能</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="cat" aria-label="CAT 2026 Q3 内部业务周期错位：上行端发电业务三季度收入同比增长 30%，带动全集团确定积压订单达 780 亿美元并排期至 2029–2030 年；下行端传统建筑工程机械受北美住宅建设同比降 8.8%、美国整体建筑支出降 2.7% 拖累，四季度面临约 16 亿美元经销商去库存，且历史上建筑矿业下行期存在 20%–31% 的反向经营杠杆。">
<svg viewBox="0 0 720 190" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect x="18" y="22" width="326" height="146" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="181" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">上行引擎：数据中心与主电源发电</text>
  <text x="36" y="76" font-size="11.5" fill="#3c4c44">• Q3 发电业务同比 +30%，客户预付款升至 87.06 亿美元</text>
  <text x="36" y="100" font-size="11.5" fill="#3c4c44">• 支撑全集团 780 亿美元积压订单（排产延伸至 2029+）</text>
  <text x="36" y="124" font-size="11.5" fill="#23695a">• 产能紧缺推升动力与能源分部利润弹性</text>
  <text x="36" y="150" font-size="10.5" fill="#5e6d65">市场叙事往往只放大这一侧的高景气外推</text>
  <rect x="376" y="22" width="326" height="146" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="539" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">下行底盘：建筑机械去库存与矿业周期</text>
  <text x="394" y="76" font-size="11.5" fill="#3c4c44">• 北美住宅建设同比 −8.8%，全美建筑支出 −2.7%</text>
  <text x="394" y="100" font-size="11.5" fill="#b5483a">• Q4 面临约 16 亿美元经销商渠道主动去库存</text>
  <text x="394" y="124" font-size="11.5" fill="#3c4c44">• 传统机械历史下行经营杠杆达 20%–31%</text>
  <text x="394" y="150" font-size="10.5" fill="#5e6d65">给合并总营收套纯电力高倍数会严重漏算底盘回撤</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="cmi" hidden aria-label="CMI 2026 Q3 内部业务周期错位：上行端 Power Systems 前 9 个月 EBITDA 利润率达 26.3% 并握有 81 亿美元 RPO；中段传统北美 Class 8 重卡 10 月订单同比萎缩 36% 至 45% 压制发动机与零部件销量；远期端 Accelera 零排放部门每年仍录得约 2.6 至 2.9 亿美元孵化亏损。">
<svg viewBox="0 0 720 190" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="22" width="216" height="146" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="124" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">1. Power Systems（繁荣期）</text>
  <text x="32" y="76" font-size="11.5" fill="#3c4c44">• 9M EBITDA 利润率 26.3%</text>
  <text x="32" y="100" font-size="11.5" fill="#3c4c44">• 在手 RPO 达 81 亿美元</text>
  <text x="32" y="124" font-size="11" fill="#5e6d65">受数据中心备用电源拉动，</text>
  <text x="32" y="144" font-size="11" fill="#8f6033">但受州级柴发环评配额制约</text>
  <rect x="252" y="22" width="216" height="146" rx="10" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="360" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">2. 发动机与零部件（退坡期）</text>
  <text x="268" y="76" font-size="11.5" fill="#3c4c44">• 北美 Class 8 重卡周期回落</text>
  <text x="268" y="100" font-size="11.5" fill="#b5483a">• 10 月行业新单同比降 36%–45%</text>
  <text x="268" y="124" font-size="11" fill="#5e6d65">货运运价低迷压制车队换车，</text>
  <text x="268" y="144" font-size="11" fill="#5e6d65">对冲掉部分发电分部盈利增量</text>
  <rect x="488" y="22" width="216" height="146" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="596" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b5483a">3. Accelera 零排放（烧钱期）</text>
  <text x="504" y="76" font-size="11.5" fill="#3c4c44">• 氢燃料电池与电驱系统孵化</text>
  <text x="504" y="100" font-size="11.5" fill="#b5483a">• 全年营业亏损约 2.6–2.9 亿美元</text>
  <text x="504" y="124" font-size="11" fill="#5e6d65">商用车电动化放缓拉长回本，</text>
  <text x="504" y="144" font-size="11" fill="#5e6d65">持续消耗传统主业现金流</text>
</svg>
</div>
<figcaption>点击切换 CAT 与 CMI 分部全景。按分部各自所处的周期位置独立建模，才能算准整家公司穿越周期的真实盈利中枢。</figcaption>
</figure>

<span data-text-versions id="nb-d08-text-mismatch">把两家公司的内部账本摊开，估值方法便不言自明：无论是 CAT 还是 CMI，都不能因为发电分部订单饱满，就把整家公司重估成没有周期波动的稳态成长股；稳妥的做法是给发电业务按在手积压与环评交期单独推演产能爬坡，同时给建筑机械或重卡发动机保留完整的历史下行周期回撤弹性[^cat-10q]<sup>，</sup>[^cat-10k]<sup>，</sup>[^cmi-10q]<span data-text-detail>（例如在[《对手盘分析、四分法拆解与前向更新》](/zh/notebook/counterparty-analysis-firewall/)的 CAT 案例中，二级市场买方对手盘之所以给出 623.94 美元高价，很大一部分分歧［B1–B3 合计 +139.15 美元/股］正是假定发电高利润率外溢的同时，建筑与矿业板块不再重演历史周期回撤）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 制造主业与金融子公司的防火墙隔离 {#nb-d08-captive-finance}

工业装备、汽车与企业级硬件集团里，还常住着一位特殊的“室友”——为买方提供分期信贷或设备租赁的**专属金融子公司**（Captive Finance），例如 CAT 旗下的 Cat Financial，以及 Dell Technologies（DELL）旗下的 Dell Financial Services（DFS）。

把金融子公司同制造主业混在一张合并资产负债表里算比率，会同时制造两类反向失真：**既可能把现金充沛的制造主业冤枉成高危借债户，也可能把靠放宽信贷撑起来的赊销风险藏进合并收入里。**

<figure class="flow-figure" id="nb-d08-captive-fig">
<div class="ff-head"><p class="ff-title">制造主业 vs. 专属金融子公司的双账本隔离规则</p><span class="ff-sub">制造业赚的是产品价差与 ROIC，金融子公司赚的是借短放长的利差与 ROE</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="制造主业与金融子公司隔离对照：左侧制造主业（如 CAT MP&amp;E）剥离金融债务后外部净债务仅 7.75 亿美元，扣除资本开支后 Minsky 偿债覆盖率高达 23.59 倍（若误用未分拆合并口径则因计入 Cat Financial 129.99 亿美元一年内到期短债，覆盖率被压扁至 1.26 倍）；右侧金融子公司（Cat Financial 外部债务 345.5 亿美元对应客户融资应收款，或 DELL DFS 净融资应收款 204.30 亿美元）应独立按账面净资产 ROE、不良率与对经营现金流的占用（DELL 半年拖累 −64.04 亿美元）评估。">
<svg viewBox="0 0 720 195" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="20" width="330" height="154" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="181" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">账本 A：制造与经营主业（如 CAT MP&amp;E）</text>
  <text x="34" y="74" font-size="11.5" fill="#3c4c44">• 评价标尺：投入资本回报率（ROIC）与自由现金流</text>
  <text x="34" y="98" font-size="11.5" fill="#3c4c44">• 真实负债：MP&amp;E 外部净债务仅 7.75 亿美元</text>
  <text x="34" y="122" font-size="11.5" font-weight="700" fill="#23695a">• 偿债底线：扣 CapEx 后 Minsky 覆盖率达 23.59×</text>
  <text x="34" y="148" font-size="10.5" fill="#b5483a">✕ 若混入金融部短债，合并覆盖率会被误算成 1.26×</text>
  <rect x="374" y="20" width="330" height="154" rx="10" fill="#fcf8f3" stroke="#a8743f" stroke-width="1.5"/>
  <text x="539" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">账本 B：专属金融子公司（Cat Financial / DFS）</text>
  <text x="392" y="74" font-size="11.5" fill="#3c4c44">• 评价标尺：净资产收益率（ROE）、净利差与坏账拨备</text>
  <text x="392" y="98" font-size="11.5" fill="#3c4c44">• 资产匹配：Cat Financial 345.5 亿债务对应客户应收款</text>
  <text x="392" y="122" font-size="11.5" font-weight="700" fill="#8f6033">• 独立计价：按 54.3 亿美元账面权益与可持续 ROE 估值</text>
  <text x="392" y="148" font-size="10.5" fill="#b5483a">⚠ 警惕 DELL DFS 式应收激增（+43.1%）抽干主业现金流</text>
</svg>
</div>
<figcaption>凡附注提供补充合并分拆表（Supplemental Consolidating Data）的工业公司，估值与偿债测试一律先拆开制造端与金融端。</figcaption>
</figure>

<span data-text-versions id="nb-d08-text-captive">隔离核算同时守住两头：对 CAT 这类客户资信分散、不良率常年温和的设备龙头，把金融子公司的滚动短债（占合并一年内到期债务 130.35 亿美元中的 129.99 亿美元）从制造端剥离出去，才能看清制造主业极度稳健的现金缓冲[^cat-10q]；反过来对 DELL 这类在服务器竞争激烈期用金融服务替买方垫资的公司，单盯住 DFS 净融资应收款半年暴增 43.1% 至 204.30 亿美元、拖累合并经营现金流 64.04 亿美元，就能及时识破“利润前置入表、信用风险留给未来”的增长代价[^dell-10q]<span data-text-detail>（在企业价值桥接中，金融子公司按独立金融机构的账面净资产与合理市净率单独计价后加回普通股权益，绝不把金融子公司的外部债务塞进制造业 EV 净债务桥，详见第三幕[《索取权桥接、Minsky 融资姿态与普通股所得》](/zh/notebook/claims-bridge-minsky-posture/)）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 共享资源池与交接合并报表的三道规则 {#nb-d08-shared-interface}

强调分业务拆解，并不等于所有多业务公司都该像拼积木一样拆成碎片。许多平台型企业最核心的竞争壁垒，恰恰在于**几项收费模式完全不同的业务共用同一套底层基础设施与客户池**。

典型如 Amazon（AMZN）：自营零售表面利润率极薄，但它撑起的仓储配送网络与 Prime 会员高频流量，直接喂养了高利润率的第三方卖家服务与站内广告业务——若幻想“砍掉低毛利零售只留高毛利广告”，广告业务赖以生存的交易闭环也会随之坍塌[^amzn-10k]。同样地，Alphabet（GOOGL）将底层大模型与通用算力研发统一放在集团未分配层面（2025 年为 −167.6 亿美元），同步向搜索、YouTube 与云平台输出能力[^googl-10k]。

<figure class="flow-figure" id="nb-d08-interface-fig">
<div class="ff-head"><p class="ff-title">从经济业务集合交接至合并财务报表的三步清单</p><span class="ff-sub">拆开独立景气驱动，隔离金融账本，诚实保留不可分割的共享底座成本</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="交接合并报表三步清单：第一步按终端客户周期拆分经营分部收入与专用产能，拒绝单一倍数外推；第二步将专属金融子公司资产负债与损益整体剥离，单独按 ROE 与拨备充足率计价；第三步识别底层共用网络与未分摊总部研发及管理费用，严禁在分部加总估值（SOTP）中漏扣共享成本或假想无损分拆。">
<svg viewBox="0 0 720 170" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="d08-i-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="14" y="20" width="212" height="130" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="120" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">1. 分周期推演经营业务</text>
  <text x="28" y="74" font-size="11.5" fill="#3c4c44">• 发电、建筑、云、广告各自按</text>
  <text x="28" y="96" font-size="11.5" fill="#3c4c44">  自身订单与产能周期独立建模</text>
  <text x="28" y="124" font-size="11" fill="#5e6d65">核清历史分部重划追溯调整</text>
  <line x1="226" y1="85" x2="248" y2="85" stroke="#23695a" stroke-width="2" marker-end="url(#d08-i-g)"/>
  <rect x="254" y="20" width="212" height="130" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="360" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">2. 剥离专属金融子公司</text>
  <text x="268" y="74" font-size="11.5" fill="#3c4c44">• 金融债务与融资应收配对隔离</text>
  <text x="268" y="96" font-size="11.5" fill="#3c4c44">• 按净资产与坏账周期独立估值</text>
  <text x="268" y="124" font-size="11" fill="#5e6d65">同步检查有否替主业变相垫资</text>
  <line x1="466" y1="85" x2="488" y2="85" stroke="#23695a" stroke-width="2" marker-end="url(#d08-i-g)"/>
  <rect x="494" y="20" width="212" height="130" rx="9" fill="#23695a"/>
  <text x="600" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">3. 扣实共享底座交接合并</text>
  <text x="508" y="74" font-size="11.5" fill="#e5efe9">• 保留共用履约网与基础研发池</text>
  <text x="508" y="96" font-size="11.5" fill="#e5efe9">• 扣除内部交易抵销与总部开支</text>
  <text x="508" y="124" font-size="11" font-weight="700" fill="#f5e6d3">→ 无缝接入 NB-E04 合并报表桥</text>
</svg>
</div>
<figcaption>分部加总估值（SOTP）最忌“只挑肥肉加总、忘扣共享骨架”——不可分割的底座费用必须在集团层面足额扣回。</figcaption>
</figure>

到这里，第二幕经营侧从客户收费、成本杠杆、替代定价权、上下游利润分配、库存产能周期、技术商业化到多业务集合已经全部跑通。接下来带着这套分清主次与共享边界的业务拆解图回到会计准则一侧，在下一篇[《分部、共同成本与合并》](/zh/notebook/segments-shared-costs-consolidation/)里逐项核对分部间内部交易抵销、总部未分配成本与少数股东权益怎样合拢为归母净利润。

[^cat-10q]: Caterpillar Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)，2026-11-04 提交，Note 16 分部业绩与铁路业务内部重划、780 亿美元积压、建筑工程机械去库存，以及 MP&E 与 Cat Financial 补充合并分拆数据。
[^cat-10k]: Caterpillar Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/18230/000001823026000008/cat-20251231.htm)，历史分部周期营业利润率与下行经营杠杆基准。
[^cmi-10q]: Cummins Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/26172/000002617226000037/cmi-20260930.htm)，2026-11-05 提交，Power Systems（26.3% EBITDA 利润率、81 亿美元 RPO）、Engine / Components 重卡周期与 Accelera 零排放亏损披露。
[^dell-10q]: Dell Technologies Inc.，[FY2027 Q2 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1571996/000157199626000046/dell-20260731.htm)，Dell Financial Services 净融资应收款增长（204.30 亿美元）及合并经营现金流拖累披露。
[^amzn-10k]: Amazon.com, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm)，北美与国际零售履约网络、Prime 会员体系与广告及 AWS 业务结构说明。
[^googl-10k]: Alphabet Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm)，Note 15 分部披露与 Alphabet-level 未分配共享 AI 研发及总部成本（−167.6 亿美元）。


## Sources
- [Amazon.com, Inc. FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm): Amazon.com, Inc.
- [Dell Technologies Inc.：FY2027 Q2 Form 10-Q（截至 2026-07-31）](https://www.sec.gov/Archives/edgar/data/1571996/000157199626000046/dell-20260731.htm): Dell Technologies 2027 财年第二季度 Form 10-Q（2026-09-08 提交 SEC）：披露 DFS 净融资应收款 6 个月内跳升 43.1% 至 204.30 亿美元（短期 128.05 亿美元、长期 76.25 亿美元），因销售型租赁前置确认收入与利润、现金跨年回收，拖累前 6 个月经营现金流 64.04 亿美元（Q2 单季拖累 66.67 亿美元）。
- [Cummins Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/26172/000002617226000037/cmi-20260930.htm): Cummins 2026 年第三季度 Form 10-Q（2026-11-05 提交 SEC）：披露动力系统分部前 9 个月 EBITDA 利润率 26.3%、在手 RPO 81 亿美元（数据中心业务收入由 35 亿美元迈向约 50 亿美元），同时记录北美 Class 8 重卡需求放缓、Accelera 年度亏损及多州数据中心环保许可对 L5 交付时滞的约束。
- [Alphabet Inc.：FY2025 Form 10-K（Consolidated Statements、Note 3、Note 7、Note 10 与 Note 15）](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm): Alphabet 2025 财年年报（2026 年 2 月 5 日提交 SEC）：Note 15 明确 CODM 为 CEO Sundar Pichai，按 Google Services（收入 342,721、营业利润 139,404）、Google Cloud（58,705 / 13,910）与 Other Bets（1,537 / −7,515）三块披露；未分配外汇套保损益 −127 调节出合并总收入 402,836，未分配 Alphabet-level activities（主要为通用前沿 AI 共享研发及总部费用）亏损 −16,760 调节出合并营业利润 129,039；Note 3 与 Note 7 披露其他收益净额 29,787 含非上市及上市股权证券公允价值净收益 24,080（期末替代法非上市股权账面 641 亿美元）、权益法收益 281，合并净利润 132,170；Note 10 披露 Waymo 等并表子公司期末少数股东权益 34 亿美元。
- [Caterpillar Inc.：FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000008/cat-20251231.htm): Caterpillar 2025 财年年报（2026-02-13 提交）：披露退休金与 OPEB 资金状况净额 −1,844 M（税后净索取权 1,420 M）、其他离职后福利 861 M（税后 663 M）、经营租赁负债 728 M 美元，以及 MP&E 与 Cat Financial 历史分部重述基础。
- [Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm): Caterpillar 2026 年第三季度 Form 10-Q（2026-11-04 提交 SEC）：截至 2026-09-30，客户预付款与合同负债升至 8,706 M 美元（环比 +19.6%、同比 +96.8%，前 9 个月净流入 4,002 M 美元占 MP&E 经营现金流 11,534 M 约 35%）；发电板块高景气（Q3 +30%、积压 780 亿美元）与工程机械 Q4 16 亿美元经销商去库形成周期背离；MP&E 制造口径外部净债务 775 M、TTM 经营现金流 16,067 M、CapEx 2,831 M、利息 525 M、一年到期本金 36 M（双口径覆盖 28.64 倍 / 23.59 倍，对照合并 13,035 M 一年到期债务中 99.7% 属 Cat Financial）；质保准备 1,794 M、未执行回购授权 7,192 M 美元，Rail 由 P&E 内部分部重分类至 RI。

## Content relations
```json
[
  {
    "from": "zh-business-portfolios-shared-resources",
    "relation": "part_of",
    "to": "topic-D",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [客户、产品与收费方式](https://ou-liu-red-sugar.github.io/zh/notebook/customers-products-pricing/)
- [成本结构与经营杠杆](https://ou-liu-red-sugar.github.io/zh/notebook/cost-structure-operating-leverage/)
- [需求、库存与产能周期](https://ou-liu-red-sugar.github.io/zh/notebook/demand-inventory-capacity-cycles/)
- [技术创新与商业化](https://ou-liu-red-sugar.github.io/zh/notebook/tech-innovation-commercialization/)
- [分部、共同成本与合并](https://ou-liu-red-sugar.github.io/zh/notebook/segments-shared-costs-consolidation/)
- [索取权桥接、Minsky 融资姿态与普通股所得](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/)

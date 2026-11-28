{
  "title": "路径森林与 Market Graph 2.0：开放实验框架",
  "description": "以 Market Graph 2.0（v37）为样本，拆解从 17,168 行单体 JSON 走向四表分片与 SQLite 编译缓存的工程重构、未知不等于零与 known_at 口径锁、读数层四项能力，以及严格隔离路径权重的 AI CapEx 全图研究闭环。",
  "layout": "entry",
  "notebookid": "zh-market-graph-three-statements",
  "math": true,
  "body_format": "markdown",
  "translationKey": "zh-market-graph-three-statements"
}

<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261127d">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

[《判断交给 Agent，记账交给工具》](/zh/notebook/#topic-I)划清了研究工作流的职责分工。但真正把多行业、多公司的上下游接进同一套系统时，早期实验把全部节点、边与规则塞进一份 17,168 行（474 KB）的 `graph.json` 单体文件里，单次测试耗时拉长到五分钟左右，改一处边界往往牵动整张图谱。

`investing-forest` 在 `methods/changes/2026-11-28-market-graph-three-statements.md` 里完成了 `Market Graph 2.0`（截至 `v37`）的架构重构：把单体 JSON 拆成按三张报表与对账层组织的声明式文件，编译成只读 SQLite 缓存，并用一整轮 `AI CapEx Funding` 全图研究检验整套管线的承压能力[^mg-change]。

## 从单体 JSON 到四表分片与 SQLite 编译缓存 {#nb-i02-four-statements}

`Market Graph` 只放测量，不放任何公司的路径权重和目标价，工具也不沿边自动传播数字——图里的传导边只记录结构方向、条件与滞后，不会把“客户资本开支降 20%”机械乘算成“全部供应商收入降 20%”，具体数字仍由各公司森林的业务模型独立推演。为了让结构图谱直接跟会计恒等式对齐，`2.0` 架构（`v37`）采用纯文本声明式分片（`TOML + JSONL`），彻底消除 `.py` 脚本里的业务字典硬编码与第三方依赖。每当文件发生改动，`tools/graph_store.py` 会对核心目录计算 SHA-256 摘要，并在不匹配时自动重建 `.cache/graph.sqlite`。

<span data-text-versions id="nb-i02-text-shard">整座图谱的物理目录拆为词典层（`taxonomy/`）、核心实体层（`core/`）、四张报表状态层（`statements/1_income` 至 `4_reconciliation`）与变更账本（`ledger/`）<span data-text-detail>（在 `v37` 版本下，`core/` 包含 19 个上下游业务模块、32 个实体、279 个量纲读数、12 座森林与 261 条挂载关系；编译生成的 `graph.sqlite` 含 12 张基础表与 `v_income_statement_edges`、`v_balance_sheet_stocks`、`v_cashflow_edges` 三张视图，冷加载耗时压缩至约 12 ms）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-i02-fig-arch">
<div class="ff-head"><p class="ff-title">Market Graph 2.0（v37）声明式四表分片与编译缓存</p><span class="ff-sub">替代 v33 17,168 行单体 graph.json · 零 Python 业务字典 · 冷加载约 12 ms</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="Market Graph 2.0 架构流向：左侧 taxonomy/ 四个 TOML 规则文件与 core/ 实体清单（19 模块、279 量纲、12 森林）汇入中间 statements/ 四表目录，即 1_income（因果边、季风与参考类）、2_balance（存量关系、阈值边界与情景）、3_cashflow（现金流链路与 Minsky 姿态）以及 4_reconciliation（会计恒等式、交错对账与目标）。经 tools/graph_store.py 计算 SHA-256 摘要后编译为 .cache/graph.sqlite（12 张表与 3 张三表视图，冷加载约 12 毫秒）。">
<svg viewBox="0 0 720 218" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="i02-f1-s" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker>
  </defs>
  <rect x="14" y="18" width="172" height="86" rx="8" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.3"/>
  <text x="100" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#22392f">taxonomy/ (4 TOML)</text>
  <text x="100" y="63" text-anchor="middle" font-size="11" fill="#5e6d65">XBRL 标签 · 公司口径</text>
  <text x="100" y="83" text-anchor="middle" font-size="11" fill="#5e6d65">申报滞后 · 状态规则</text>
  <rect x="14" y="116" width="172" height="86" rx="8" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.3"/>
  <text x="100" y="140" text-anchor="middle" font-size="12.5" font-weight="700" fill="#22392f">core/ &amp; ledger/</text>
  <text x="100" y="161" text-anchor="middle" font-size="11" fill="#5e6d65">19 模块 · 279 量纲</text>
  <text x="100" y="181" text-anchor="middle" font-size="11" fill="#5e6d65">12 森林 · 事件变更账本</text>
  <line x1="186" y1="61" x2="226" y2="95" stroke="#23695a" stroke-width="1.8" marker-end="url(#i02-f1-s)"/>
  <line x1="186" y1="159" x2="226" y2="125" stroke="#23695a" stroke-width="1.8" marker-end="url(#i02-f1-s)"/>
  <rect x="232" y="16" width="266" height="188" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="365" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">statements/ 四表分片层</text>
  <rect x="246" y="52" width="238" height="32" rx="6" fill="#ffffff" stroke="#c8dad0" stroke-width="1"/>
  <text x="256" y="72" font-size="11.5" fill="#22392f"><tspan font-weight="700">1_income</tspan> · 因果链、季风与参考类</text>
  <rect x="246" y="90" width="238" height="32" rx="6" fill="#ffffff" stroke="#c8dad0" stroke-width="1"/>
  <text x="256" y="110" font-size="11.5" fill="#22392f"><tspan font-weight="700">2_balance</tspan> · 存量、阈值边界与情景</text>
  <rect x="246" y="128" width="238" height="32" rx="6" fill="#ffffff" stroke="#c8dad0" stroke-width="1"/>
  <text x="256" y="148" font-size="11.5" fill="#22392f"><tspan font-weight="700">3_cashflow</tspan> · 现金流与 Minsky 姿态</text>
  <rect x="246" y="166" width="238" height="32" rx="6" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1"/>
  <text x="256" y="186" font-size="11.5" fill="#8f6033"><tspan font-weight="700">4_reconciliation</tspan> · 恒等式与交错对账</text>
  <line x1="498" y1="110" x2="538" y2="110" stroke="#23695a" stroke-width="2" marker-end="url(#i02-f1-s)"/>
  <rect x="544" y="44" width="162" height="132" rx="10" fill="#23695a"/>
  <text x="625" y="74" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">graph.sqlite</text>
  <text x="625" y="98" text-anchor="middle" font-size="11.5" fill="#d7e8df">SHA-256 增量触发</text>
  <text x="625" y="122" text-anchor="middle" font-size="11.5" fill="#e5efe9">12 基础表 + 3 视图</text>
  <text x="625" y="152" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">~12 ms 冷加载</text>
</svg>
</div>
<figcaption>所有模块与量纲均由人类可读的 TOML/JSONL 维护，Python 仅做图谱校验、编译器生成与只读查询。</figcaption>
</figure>

拆成四张表的好处直接落在推理速度与审校分工上。审利润传导的只看 `1_income`，核表外承诺与存量杠杆的直奔 `2_balance`，抓现金窟窿与融资缺口的看 `3_cashflow`，而跨表打架或上下游对不上账的张力全部集中进 `4_reconciliation`。

## 口径防火墙：nature/statement、未知与 known_at {#nb-i02-data-discipline}

把数据放进同一张图很容易，但让不同性质的数字混算会直接毁掉对账结论。`2.0` 架构在底层加了三道强校验锁：属性显式分类、缺口保留为“未知”，以及因果边的时间截止纪律。

<span data-text-versions id="nb-i02-text-discipline">每个量纲节点都要显式标注 `nature`（`flow` 流量、`stock` 存量、`price` 价格）与 `statement`（`income`、`balance`、`cashflow`），防止像 **NVIDIA Corporation**（NVDA）与 **Broadcom Inc.**（AVGO）的长期表外租赁担保那样把多年存量或有负债混入单年流量对比；当 XBRL 全系列从未申报某科目时，解析器返回 `never_filed: True` 并标记为 `未知`，绝不静默写成 `0`；每条因果边与规则还受 `known_at` 校验，不得早于其端点或机制来源的建立日期<span data-text-detail>（在 `v37` 中，NVDA 合计 1,085 亿美元的表外租赁担保与 AVGO 约 430 亿美元的 SPV 机柜残值担保已统一由 `flow/income` 改回 `stock/balance`。而修复历史节点建档日期后，图谱内早于端点成立的 `early_links` 由 57 条直接降至 0 条）</span>。[^nvda-8k]<sup>，</sup>[^avgo-8k]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-i02-fig-discipline">
<div class="ff-head"><p class="ff-title">图谱底层的三道口径校验：阻断混算、零值假象与未来信息泄漏</p><span class="ff-sub">校验在编译入库与读数阶段强制拦截，不依赖分析员记忆</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="三道口径校验对照：一、属性混合陷阱（如把存量担保混入年度流量）改为强制标注 nature（flow/stock/price）与 statement（income/balance/cashflow）；二、缺失值写成 0 掩盖对账差额（tools/xbrl.py）改为 NEVER_FILED 严格输出未知，禁止静默归零；三、因果边或规则时间早于端点建立日（事后诸葛亮）改为 known_at 约束，将早熟边 early_links 从 57 条清零至 0 条。">
<svg viewBox="0 0 720 185" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="i02-f2-s" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker>
  </defs>
  <rect x="16" y="16" width="214" height="152" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.3"/>
  <text x="123" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">① 存量流量混算</text>
  <text x="123" y="68" text-anchor="middle" font-size="11.5" fill="#3c4c44">担保余额标成年度费用</text>
  <line x1="34" y1="86" x2="212" y2="86" stroke="#e4c2bc" stroke-width="1"/>
  <text x="123" y="112" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">nature × statement 锁</text>
  <text x="123" y="136" text-anchor="middle" font-size="11.5" fill="#5e6d65">区分 flow / stock / price</text>
  <text x="123" y="154" text-anchor="middle" font-size="11" fill="#5e6d65">NVDA/AVGO 担保归入 stock</text>
  <rect x="253" y="16" width="214" height="152" rx="10" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.3"/>
  <text x="360" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">② 缺失字段写成 0</text>
  <text x="360" y="68" text-anchor="middle" font-size="11.5" fill="#3c4c44">未申报科目扭曲恒等式</text>
  <line x1="271" y1="86" x2="449" y2="86" stroke="#ead9c4" stroke-width="1"/>
  <text x="360" y="112" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">NEVER_FILED → 未知</text>
  <text x="360" y="136" text-anchor="middle" font-size="11.5" fill="#5e6d65">tools/xbrl.py 标“从未申报”</text>
  <text x="360" y="154" text-anchor="middle" font-size="11" fill="#5e6d65">缺口暴露，不做静默补零</text>
  <rect x="490" y="16" width="214" height="152" rx="10" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.3"/>
  <text x="597" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">③ 未来视角早熟边</text>
  <text x="597" y="68" text-anchor="middle" font-size="11.5" fill="#3c4c44">边建立日早于端点或材料</text>
  <line x1="508" y1="86" x2="686" y2="86" stroke="#c8dad0" stroke-width="1"/>
  <text x="597" y="112" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">known_at 时间边界</text>
  <text x="597" y="136" text-anchor="middle" font-size="11.5" fill="#5e6d65">边不早于端点与机制来源</text>
  <text x="597" y="154" text-anchor="middle" font-size="11" fill="#23695a">early_links：57 → 0</text>
</svg>
</div>
<figcaption>口径校验决定图谱输出的“没发现张力”到底是真的平衡，还是数据缺口或未来视角制造的假象。</figcaption>
</figure>

把“未知”显式留在台面上，研究者才不会被满屏绿灯哄骗。只有当上游来源确有披露而恒等式仍旧不平，张力信号才具备可信度。

## 读数层四项能力：拼接、截断、季风领跑与金额加权 {#nb-i02-reading-layer}

底层表建稳之后，`tools/weather.py` 的读数引擎在 `2.0` 版同步补齐了四项决定跨公司观察精度的基础能力：`also_series` 声明式续接新批次行情（修通 `drawdown` 路径后，**Alphabet Inc.**（GOOGL）真实回撤从漏读新行情时的 19.31% 显形为 29.27%，跨过 20% 股权融资反馈阈值）、`since + break_reason` 截断会计口径或上市断层、`spread` 与 `growth_diff` 分界计算，以及区分 `leading / coincident / lagging` 的季风早期背离探测。

<span data-text-versions id="nb-i02-text-reading">尤其在上下游景气与资金对账中，等权算数平均（`fmean`）常被体量相差十倍的成分股带偏。当 `R.AI-BUYER-SELLER` 从只看四巨头扩展到纳入 **Oracle Corporation**（ORCL）与 **CoreWeave, Inc.**（CRWV）六家买方时，等权平均因小体量高增速成员拖出虚假警报，切换为金额加权同比后立刻恢复真实对照<span data-text-detail>（6 家买方合计资本开支 7,115.81 亿美元对 2 家卖方 3,920.73 亿美元：按等权 `fmean` 计算买方增速 +110.60% 对卖方 +66.03%，剪刀差达 +44.57 个百分点，超过 25 pp 阈值触发假“张力”；改按美元金额加权同比后，买方 +94.56% 对卖方 +74.14%，剪刀差收窄至 +20.41 个百分点，落回“已对账”）</span>。[^orcl-q1]<sup>，</sup>[^crwv-q2]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-i02-fig-reading" data-ff-views>
<div class="ff-head"><p class="ff-title">读数层升级：季风早期背离识别与金额加权对账</p><div class="ff-switch" role="group" aria-label="切换视角" hidden><button type="button" data-ff-view-choice="monsoon" aria-pressed="true">季风领跑背离</button><button type="button" data-ff-view-choice="weighted" aria-pressed="false">金额加权对账</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="monsoon" aria-label="季风角色分层（tools/weather.py）：同一行业季风内的指标按 leading（领先）、coincident（同步）与 lagging（滞后）标记，当领先指标与同步或滞后指标出现反向撕裂时自动报警“领先背离 / 早期背离”，避免被滞后景气均值遮蔽。实际案例：航空出行季风 MS.AIR-TRAVEL 中客运周转量 Q.US_RPM（领先）与航企产出指标 Q.AERO_IP（滞后）的背离，以及国防军工季风 MS.DEFENSE 中军工新订单 Q.DEF_ORDERS（领先）与国防支出 Q.DEF_SPEND（滞后）的背离。">
<svg viewBox="0 0 720 185" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect x="18" y="22" width="212" height="140" rx="10" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.3"/>
  <text x="124" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#22392f">季风指标角色分层</text>
  <text x="36" y="76" font-size="12" fill="#23695a">• leading（领先信号）</text>
  <text x="36" y="100" font-size="12" fill="#3c4c44">• coincident（同步景气）</text>
  <text x="36" y="124" font-size="12" fill="#5e6d65">• lagging（滞后验证）</text>
  <text x="36" y="148" font-size="11" fill="#8f6033">+ also_series / since 断点</text>
  <rect x="254" y="22" width="214" height="140" rx="10" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="361" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">MS.AIR-TRAVEL 早期背离</text>
  <text x="361" y="82" text-anchor="middle" font-size="12" fill="#22392f">leading：Q.US_RPM</text>
  <text x="361" y="106" text-anchor="middle" font-size="12" fill="#b5483a">⇅ 方向撕裂</text>
  <text x="361" y="130" text-anchor="middle" font-size="12" fill="#5e6d65">lagging：Q.AERO_IP</text>
  <rect x="492" y="22" width="210" height="140" rx="10" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="597" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">MS.DEFENSE 早期背离</text>
  <text x="597" y="82" text-anchor="middle" font-size="12" fill="#22392f">leading：Q.DEF_ORDERS</text>
  <text x="597" y="106" text-anchor="middle" font-size="12" fill="#b5483a">⇅ 订单先动、支出滞后</text>
  <text x="597" y="130" font-size="12" text-anchor="middle" fill="#5e6d65">lagging：Q.DEF_SPEND</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="weighted" hidden aria-label="R.AI-BUYER-SELLER 金额加权对照（阈值 25 个百分点）：按等权 fmean 计算 6 家买方资本开支平均增速 +110.60%、2 家卖方收入增速 +66.03%，差值 +44.57 pp 误报“张力”；按美元金额加权 sum(cur)/sum(prev)-1 计算买方（7,115.81 亿美元）增速 +94.56%、卖方（3,920.73 亿美元）增速 +74.14%，差值 +20.41 pp 实为“已对账”。">
<svg viewBox="0 0 720 185" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect x="18" y="24" width="326" height="138" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="181" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">旧口径：等权算数平均 fmean</text>
  <text x="181" y="84" text-anchor="middle" font-size="12.5" fill="#22392f">6 买方 +110.60% vs 2 卖方 +66.03%</text>
  <text x="181" y="114" text-anchor="middle" font-size="16" font-weight="700" fill="#b5483a">差值 +44.57 pp → 假“张力”</text>
  <text x="181" y="140" text-anchor="middle" font-size="11.5" fill="#5e6d65">被体量较小、增速极高的 ORCL/CRWV 拉偏</text>
  <rect x="374" y="24" width="328" height="138" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="538" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">v37 口径：美元金额加权同比</text>
  <text x="538" y="84" text-anchor="middle" font-size="11.5" fill="#22392f">买方 7,115.8 亿 +94.56% vs 卖方 3,920.7 亿 +74.14%</text>
  <text x="538" y="114" text-anchor="middle" font-size="16" font-weight="700" fill="#23695a">差值 +20.41 pp → 已对账</text>
  <text x="538" y="140" text-anchor="middle" font-size="11.5" fill="#5e6d65">sum(cur)/sum(prev) − 1 反映真实资金规模</text>
</svg>
</div>
<figcaption>点击切换季风领跑识别与金额加权对照。since 断点规则同时消除了 Cummins Inc.（CMI）RPO 与 CRWV 上市初期的基数畸变。</figcaption>
</figure>

季风标签与断点规则把读数错误拦截在了分析之前。当整个行业总指标看起来还在扩建时，只要领先子指标率先拐头，系统就会自动跳出“早期背离”提示；而一旦出现会计重分类或新股上市断层，`since + break_reason` 会直接切出干净窗口，不再拿断裂前后的数据硬算同比。

## AI CapEx 全图研究样本与只读隔离边界 {#nb-i02-ai-capex-study}

检验这套 `2.0` 架构能否承受真实大规模跨公司研究，最好的样本是 `studies/2026-11-28-ai-capex-funding/`（`v37` 升级闭环）。该研究沿着[《上下游分工与利润分配》](/zh/notebook/value-chain-profit-allocation/)与[《需求、库存与产能周期》](/zh/notebook/demand-inventory-capacity-cycles/)追踪的算力产业链展开，从立项起就在 `study.toml` 里写死了只读输入白名单与禁读名单（`forbidden_inputs`），确保全市场图谱只吸收客观事实与业务模型，绝不反向偷看任何公司森林的路径概率或目标价。

<span data-text-versions id="nb-i02-text-study">研究把美国企业债信用利差、GOOGL、**Amazon.com, Inc.**（AMZN）、ORCL 与 CRWV 等买方的现金缺口及表外兜底，与 **Caterpillar Inc.**（CAT）、**ASML Holding N.V.**（ASML）、**Taiwan Semiconductor Manufacturing Company Limited**（TSM）、NVDA、AVGO 及 **Dell Technologies Inc.**（DELL）等卖方的预收款、担保与融资应收织成一组 `19` 信号监控面板（`C1–C6`、`B1–B6`、`S1–S7`），并在跑完第一轮后将暴露出的口径缺口反哺进图谱 `v37` 升级<span data-text-detail>（`forbidden_inputs` 明确禁止读取 `forests/*/paths/`、`forest.json`、`alignment.json` 与 `log.json`；监控中不能测量的信号仍诚实标记为 `测不了` 或 `未取得`，例如传统 DRAM 合约价拐点 `S6` 与美国数据中心电网空气许可 `S7`。由 `v36` 升至 `v37` 的 22 项操作补进了 GOOGL 去重后 985 亿美元非重叠表外兜底、ORCL 160.0 亿美元客户押金备忘、AVGO 集中度及 4 条发电产业链连边）</span>。[^fed-z1]<sup>，</sup>[^googl-q3]<sup>，</sup>[^cat-q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-i02-fig-study">
<div class="ff-head"><p class="ff-title">AI CapEx Funding（v37）：19 信号跨公司三层穿透监控</p><span class="ff-sub">严格隔离路径权重与目标价，仅追踪信用融资、买方现金缺口与卖方预收/兜底的真实闭环</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="AI CapEx 19 信号跨公司监控网（2026-11-28 基准）：信用利率环 C1-C6 显示美国企业债信用溢价 EBP -0.3919% 与 BAA 1.538% 仍处极度宽松分位，而 CRWV 2032 债券收益率约 15.0%；买方资本开支环 B1-B6 揭示资本开支与 OCF 剪刀差 +60.51 pp，5 家买家吸收全美非金融净发债 61.8%（Fed Z.1），6 家表外未起租租赁达 1.34 万亿美元（1,339.25B），且 AMZN、ORCL、CRWV 3/6 买家在扣除 CapEx 后呈 Minsky Ponzi 姿态；卖方领先与担保环 S1-S7 显示 CAT、ASML、TSM、ORCL、CRWV 收到巨额客户预收与押金（领先 GAAP 收入 1-4 季），而 NVDA（1,085 亿）与 AVGO（430 亿）合计提供约 1,515 亿美元表外兜底，DELL 融资应收半年拖累 OCF 64.04 亿美元，把下游资金压力反向转回卖方资产负债表。">
<svg viewBox="0 0 720 218" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="i02-f4-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#a8743f"/></marker>
    <marker id="i02-f4-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#b5483a"/></marker>
  </defs>
  <rect x="14" y="18" width="214" height="180" rx="10" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.4"/>
  <text x="121" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#22392f">C1–C6 信用与利率底座</text>
  <text x="28" y="68" font-size="11.5" fill="#3c4c44">• BAA 1.538% / EBP −0.39%</text>
  <text x="28" y="90" font-size="11.5" fill="#3c4c44">• NFCI −0.459 宽松通道</text>
  <text x="28" y="112" font-size="11.5" fill="#b5483a">• CRWV 债 YTM ~15.0%</text>
  <text x="28" y="134" font-size="11.5" fill="#5e6d65">• 真实十年利率 2.622%</text>
  <text x="28" y="166" font-size="11" fill="#8f6033">挤出：Z.1 净发债占比 61.8%</text>
  <line x1="228" y1="108" x2="252" y2="108" stroke="#a8743f" stroke-width="2" marker-end="url(#i02-f4-a)"/>
  <rect x="258" y="18" width="214" height="180" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="365" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">B1–B6 买方现金与表外</text>
  <text x="272" y="68" font-size="11.5" fill="#3c4c44">• CapEx−OCF 剪刀差 +60.5pp</text>
  <text x="272" y="90" font-size="11.5" fill="#3c4c44">• 6 买家表外租约 1.34 万亿</text>
  <text x="272" y="112" font-size="11.5" fill="#b5483a">• 3/6 扣 CapEx 后呈 Ponzi</text>
  <text x="272" y="134" font-size="11.5" fill="#5e6d65">  (AMZN / ORCL / CRWV)</text>
  <text x="272" y="166" font-size="11" fill="#b5483a">GOOGL 985 亿非重叠兜底</text>
  <line x1="472" y1="80" x2="496" y2="80" stroke="#a8743f" stroke-width="2" marker-end="url(#i02-f4-a)"/>
  <line x1="496" y1="146" x2="472" y2="146" stroke="#b5483a" stroke-width="2" marker-end="url(#i02-f4-r)"/>
  <rect x="502" y="18" width="204" height="180" rx="10" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="604" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">S1–S7 卖方领先与担保</text>
  <text x="516" y="68" font-size="11.5" fill="#3c4c44">• CAT/ASML/TSM 预收领先</text>
  <text x="516" y="90" font-size="11.5" fill="#3c4c44">• NVDA 1,085 亿+AVGO 430 亿</text>
  <text x="516" y="112" font-size="11.5" fill="#b5483a">  表外租赁担保约 1,515 亿</text>
  <text x="516" y="134" font-size="11.5" fill="#8f6033">• DELL 融资拖累 OCF −64.0 亿</text>
  <text x="516" y="166" font-size="11" fill="#5e6d65">盲区：S6 测不了 / S7 未取得</text>
</svg>
</div>
<figcaption>上下游资金传导与未起租租赁棘轮详情见《上下游分工与利润分配》与《需求、库存与产能周期》；本图展示图谱对跨公司张力的全网监控形态。</figcaption>
</figure>

这组样本把全市场图谱的价值落到了实处：图谱本身不替投资者预测某家公司涨跌，而是把看似独立的信用宽松、买方表外租约与卖方担保串联成一张可核验的因果网，让[《组合共同暴露、生态位共因与两层防线》](/zh/notebook/portfolio-two-layer-protection/)里的警戒期开关有据可依。但图谱算得再快，底层文件、XBRL 映射与分析员假设依然会出错——下一篇[《对手盘复盘、数据除错与前向迭代》](/zh/notebook/post-mortem-firewall-debugging/)把这套实验在真实运行中踩过的坑逐一摊开。

[^mg-change]: `investing-forest` 方法记录 `methods/changes/2026-11-28-market-graph-three-statements.md`、`graph/README.md`、`tools/graph_store.py` 与 `tools/xbrl.py`（截至 `v37` 架构），记录四表分片、SQLite 编译缓存与 `NEVER_FILED` 口径约束。
[^nvda-8k]: NVIDIA Corporation，[Form 8-K（2026-08-17 SB Energy / Portsmouth 租赁担保公告）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000069/nvda-20260817.htm) 及 [Q2 FY2027 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm)，总计 1,085 亿美元租赁担保在 `v37` 归入 `stock/balance`。
[^avgo-8k]: Broadcom Inc.，[Form 8-K（2026-10-27 SPV 机柜残值担保公告）](https://www.sec.gov/Archives/edgar/data/1730168/000119312526434271/d148323d8k.htm)，72.5% SPV 机柜残值担保约 430 亿美元。
[^orcl-q1]: Oracle Corporation，[Q1 FY2027 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm)，2026-09-11 提交，披露 TTM 客户押金 160.0 亿美元与 2,880.0 亿美元未起租租赁承诺。
[^crwv-q2]: CoreWeave, Inc.，[Q2 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm)，2026-08-12 提交；及 [Q2 2026 业绩电话会记录](https://s205.q4cdn.com/133937190/files/doc_financials/2026/q2/CRWV-US-CORRECTED-TRANSCRIPT-CoreWeave-Q2-2026-Earnings-Call-11August2026.pdf)。
[^fed-z1]: Board of Governors of the Federal Reserve System，[Z.1 非金融企业净债券发行（BOGZ1FU104122005Q）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=BOGZ1FU104122005Q&cosd=1990-01-01&coed=2026-11-01)，2026-06-30 季度数据；另结合 [Federal Reserve EBP](https://www.federalreserve.gov/econres/notes/feds-notes/ebp_csv.csv)、[NFCI](https://fred.stlouisfed.org/graph/fredgraph.csv?id=NFCI&cosd=1970-01-01&coed=2026-11-01) 与 [BAA10Y](https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAA10Y&cosd=1990-01-01&coed=2026-10-31)。
[^googl-q3]: Alphabet Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm)，2026-10-29 提交，985 亿美元非重叠表外兜底构成；结合 `studies/2026-11-28-ai-capex-funding/README.md` 与 `v37` 变更记录。
[^cat-q3]: Caterpillar Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)，2026-11-04 提交；Dell 融资应收拖累见 [Dell Q2 FY2027 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1571996/000157199626000046/dell-20260731.htm)。

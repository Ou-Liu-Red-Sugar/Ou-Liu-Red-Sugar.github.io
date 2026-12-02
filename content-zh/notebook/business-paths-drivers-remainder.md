{
  "title": "业务路径、关键驱动与余量",
  "description": "告别好、中、差对称情景抽屉，从在手合同、产能交期与管理层兑现记录出发，顺着具体商业瓶颈展开未来 1–3 年演化路径与显式余量；区分敏感驱动的点估计与偏斜分布均值，防范将纯下行余量归一化抹平，并建立同周期企业的共享情景条件权重与市场共识覆盖检验。",
  "layout": "entry",
  "notebookid": "zh-business-paths-drivers-remainder",
  "math": true,
  "body_format": "markdown",
  "translationKey": "zh-business-paths-drivers-remainder"
}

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

<span data-text-versions id="nb-f02-text-horizon">之所以把显式分叉定在未来 1–3 年，是由订单可见度与建设周期共同决定的：往后看超过三年，现有的在手积压大多已经履约完毕，竞争对手的新建产线也足以投产改写供需，继续按年度细拆十条分支只会徒增伪精度；不过对新药管线、新晶圆厂或尚处亏损爬坡期的长孕育成长股，第 3 年往往还未跨过商业化或利润率拐点，显式路径应顺延至关键拐点兑现（如 3–5 年），避免把最关键的商业拐点整块塞进终值黑箱<span data-text-detail>（至于某项不利情形究竟该单列成一条承压路径还是放进显式余量 \(r\)，判别标准看三表传导能否定量落盘：像融资利差跳升 200 个基点或服务器利用率推迟两季爬满，完全可以算出利息与折旧影响，应当单列为承压路径；而涉及跨国供应链物理中断或核心业务强制分拆等体制剧变，强行点估现金流缺乏依据，归入显式余量并标明方向更为诚实）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 锚定在手合同、交期与管理层兑现记录 {#nb-f02-anchor-backlog}

动笔填写第一年营收增速之前，稳健的顺序是先把截至研究日已经签字生效的物理与契约底牌全部摊在桌面上：最近一期的分部运行基数、剩余履约义务（RPO）与客户预付款、不可撤销的采购与未起租租赁承诺，以及设备从下订到通电投产的真实交期。唯有先把这些已经锁死未来几季现金流去向的硬约束对平，逐年的销量、净价与固定成本分摊才不会变成空中楼阁。对消费零售、广告或自助产品驱动（PLG）等天然没有多年期 RPO 与大型设备交期的行业，首年起点锚则切换为分群客户留存率（NRR／复购）、同店增速、门店坪效与获客回本周期。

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
<div class="ff-head"><p class="ff-title">显式余量防抹平条形对照 &amp; 非线性凸性（Jensen 不等式）曲线</p><div class="ff-switch" role="group" aria-label="切换算术校验" hidden><button type="button" data-ff-view-choice="remainder" aria-pressed="true">AMZN · 删余量归一化虚增对照</button><button type="button" data-ff-view-choice="convexity" aria-pressed="false">非线性凸性曲线：E[V(x)] ≠ V(E[x])</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="remainder">
<svg viewBox="0 0 720 186" role="img" aria-label="余量防抹平真比例条形对照图：AMZN 审定含 10% 纯下行余量基准为 277.82 美元，若直接删去余量除以 0.9 重新归一化则会虚增 14.86 美元至 292.68 美元；下方对照百元三路径小账，含余量真实期望 98.00 元，错误归一化虚增 6.44 元至 104.44 元。" xmlns="http://www.w3.org/2000/svg">
  <text x="18" y="30" font-size="12.5" font-weight="700" fill="#22392f">Amazon（AMZN）每股价值：删去 10% 余量凭空虚增 +$14.86</text>
  <text x="18" y="60" font-size="12" fill="#3c4c44">含 10% 余量审定基准</text>
  <rect x="170" y="46" width="380" height="20" rx="4" fill="#145343"/>
  <text x="558" y="60" font-size="12" font-weight="700" fill="#145343">$277.82</text>
  <text x="18" y="90" font-size="12" fill="#3c4c44">错误除以 (1−r) 初稿</text>
  <rect x="170" y="76" width="380" height="20" rx="4" fill="#6b9f8c"/>
  <rect x="550" y="76" width="48" height="20" rx="0 4 4 0" fill="#b5483a"/>
  <text x="606" y="90" font-size="12" font-weight="700" fill="#b5483a">$292.68（+$14.86）</text>
  <line x1="18" y1="112" x2="700" y2="112" stroke="#dfe5dc" stroke-dasharray="4 3"/>
  <text x="18" y="136" font-size="12" fill="#3c4c44">百元小账 · 含余量</text>
  <rect x="170" y="122" width="340" height="18" rx="4" fill="#23695a"/>
  <text x="518" y="136" font-size="12" font-weight="700" fill="#23695a">98.00 元</text>
  <text x="18" y="164" font-size="12" fill="#3c4c44">百元小账 · 删余量</text>
  <rect x="170" y="150" width="340" height="18" rx="4" fill="#7ba895"/>
  <rect x="510" y="150" width="36" height="18" rx="0 4 4 0" fill="#b5483a"/>
  <text x="554" y="164" font-size="12" font-weight="700" fill="#b5483a">104.44 元（+6.44）</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="convexity" hidden>
<svg viewBox="0 0 720 206" role="img" aria-label="非线性价值曲线与 Jensen 不等式示意图：横轴为关键经营驱动 x（如产能利用率或长期增速），纵轴为企业价值 V(x)。因高经营杠杆与折现分母 (r−g) 的倒数放大，V(x) 呈向上弯曲的凸曲线；连接低位 x1 与高位 x2 的割线中点 E[V(x)] 明显高于均值代入点 V(E[x])，若驱动分布向下偏斜（凹形风险）则 E[V(x)] 显著低于 V(E[x])。" xmlns="http://www.w3.org/2000/svg">
  <line x1="70" y1="172" x2="430" y2="172" stroke="#5e6d65" stroke-width="1.5"/>
  <line x1="70" y1="22" x2="70" y2="172" stroke="#5e6d65" stroke-width="1.5"/>
  <text x="434" y="176" font-size="11.5" fill="#3c4c44">关键驱动 x</text>
  <text x="20" y="34" font-size="11.5" fill="#3c4c44">价值 V(x)</text>
  <path d="M90 160 Q 250 148 400 32" fill="none" stroke="#145343" stroke-width="2.8"/>
  <line x1="130" y1="152" x2="370" y2="56" stroke="#a8743f" stroke-width="1.8" stroke-dasharray="5 3"/>
  <circle cx="130" cy="152" r="4.5" fill="#8f6033"/>
  <circle cx="370" cy="56" r="4.5" fill="#8f6033"/>
  <line x1="250" y1="104" x2="250" y2="172" stroke="#9aa89f" stroke-dasharray="3 2"/>
  <circle cx="250" cy="104" r="5" fill="#b5483a"/>
  <circle cx="250" cy="122" r="5" fill="#145343"/>
  <line x1="250" y1="104" x2="250" y2="122" stroke="#b5483a" stroke-width="2.5"/>
  <text x="250" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="#22392f">E[x]（均值输入）</text>
  <text x="262" y="102" font-size="11.5" font-weight="700" fill="#b5483a">E[V(x)]（分布期望）</text>
  <text x="262" y="130" font-size="11.5" font-weight="700" fill="#145343">V(E[x])（单点代入）</text>
  <rect x="466" y="34" width="236" height="136" rx="8" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.3"/>
  <text x="584" y="58" text-anchor="middle" font-size="12.5" font-weight="700" fill="#145343">为什么必须算分布期望</text>
  <text x="480" y="84" font-size="11.5" fill="#3c4c44">• 折现分母 1/(r−g) 与杠杆</text>
  <text x="488" y="102" font-size="11.5" fill="#3c4c44">让估值对驱动呈非线性弯曲</text>
  <text x="480" y="126" font-size="11.5" fill="#3c4c44">• 仅代单点均值会漏掉凸性</text>
  <text x="488" y="146" font-size="11.5" font-weight="700" fill="#b5483a">  右偏低估上行，左偏低估断崖</text>
</svg>
</div>
<figcaption>第一页用真比例条形展示删除纯下行余量的虚增幅度；第二页画出非线性估值曲线，直观呈现单点代入 V(E[x]) 与分布期望 E[V(x)] 之间的 Jensen 落差。</figcaption>
</figure>

<span data-text-versions id="nb-f02-text-isolation">多分支建模还要严防**单分支假设跨路径串味**：某条竞争恶化分支里的让利或减值假设，只能作用于那条特定分支的利润表，不能误写成全局通扣去压低顺畅履约路径的现金流<span data-text-detail>（例如在 AMZN 路径树中，自研芯片向大客户让利属于特定竞争分支内的毛利率折让，按该分支权重折算对整体每股价值的影响为 −1.93 美元；若在汇总脚本里误写成全路径统一扣减，就会把影响夸大近四倍至 −7.63 美元/股）</span>。[^amzn-10q-26q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 共享产业情景与市场共识覆盖检验 {#nb-f02-shared-niche-consensus}

当组合同时跟踪同一条产业链上的多家公司时，各自独立拍脑袋定权重很容易闹出左右互搏的矛盾：一边在晶圆代工龙头模型里给“先进制程持续紧缺”配七成权重，转头又在光刻机或本土代工追赶者模型里按“明年行业全面过剩”定基准。消除跨公司假设打架的纪律，是先在赛道层面依据非价格供需证据统一定出**行业共享情景权重** \(w_{N_k}\) 与行业显式余量 \(r_N\)，再在每条行业情景内部拆出各家公司的执行分支与**条件权重** \(w_{i \mid N_k}\)（满足同一行业情景下 \(\sum_i w_{i \mid N_k} = 1\)），使单家公司的最终路径权重严格等于 \(w_{N_k} \times w_{i \mid N_k}\)。

<figure class="flow-figure" id="nb-f02-shared-fig">
<div class="ff-head"><p class="ff-title">同周期共享情景面积树：行业权重 × 公司条件权重（先进制程示例）</p><span class="ff-sub">各列宽度严格按行业概率等比绘制（总和 1.00），避免跨公司假设左右互搏</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 198" role="img" aria-label="先进制程共享情景等比面积树：总宽 660 像素按权重严格分割——N1 紧缺延续占 42%（内部再垂直拆出 INTC 代工良率达标 0.30 即全概率 12.6% 与良率爬坡偏慢 0.70 即 29.4%）、N2 产能消化占 33%、N3 出口管制占 15%、N4 超级周期占 5%、地缘冲突显式余量占 5%，五块之和严格等于 1.00。" xmlns="http://www.w3.org/2000/svg">
  <text x="30" y="22" font-size="11.5" font-weight="700" fill="#22392f">行业共享情景层（水平宽度 ＝ 行业权重 w_Nk，合计 100%）</text>
  <rect x="30" y="34" width="275" height="44" rx="4" fill="#145343"/>
  <text x="167" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">N1 紧缺 (42%) × 达标 30% = 12.6%</text>
  <text x="167" y="70" text-anchor="middle" font-size="10.5" fill="#d7ede2">INTC 外部代工顺利放量</text>
  <rect x="30" y="82" width="275" height="84" rx="4" fill="#3a7d6a"/>
  <text x="167" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">N1 紧缺 (42%) × 偏慢 70% = 29.4%</text>
  <text x="167" y="138" text-anchor="middle" font-size="11" fill="#e6f2ec">TSM 稳收紧缺红利 · INTC 良率承压</text>
  <rect x="309" y="34" width="216" height="132" rx="4" fill="#7ba895"/>
  <text x="417" y="92" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">N2 产能消化</text>
  <text x="417" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">33%</text>
  <text x="417" y="132" text-anchor="middle" font-size="10.5" fill="#f3f8f4">扩产放缓 · 稼动回落</text>
  <rect x="529" y="34" width="98" height="132" rx="4" fill="#a8743f"/>
  <text x="578" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">N3 管制</text>
  <text x="578" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">15%</text>
  <rect x="631" y="34" width="28" height="132" rx="3" fill="#4e8777"/>
  <text x="645" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">5%</text>
  <rect x="663" y="34" width="28" height="132" rx="3" fill="#b5483a"/>
  <text x="677" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">r5%</text>
  <text x="645" y="184" text-anchor="middle" font-size="10.5" fill="#3c4c44">N4</text>
  <text x="677" y="184" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b5483a">余量</text>
  <text x="30" y="184" font-size="11" fill="#5e6d65">同一行业底盘下，任意公司所有路径面积之和严格闭合为 1.00</text>
</svg>
</div>
<figcaption>等比面积图把抽象的联合概率 \(w_{N_k} \cdot w_{i|N_k}\) 变成肉眼可比的面积块：每家公司只在各自的垂直条带内拆分执行概率，行业底盘完全统一。</figcaption>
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

{
  "title": "技术创新与商业化",
  "description": "拆解实验室技术突破到股东自由现金流之间的四道现实关卡：客户单位经济（TCO）平价、晶圆良率与电网许可等物理瓶颈、短寿命硬件折旧时钟下的资金低谷，以及多技术路线并行期的一手商业化证据分级。",
  "layout": "entry",
  "notebookid": "zh-tech-innovation-commercialization",
  "math": true,
  "body_format": "markdown",
  "translationKey": "zh-tech-innovation-commercialization"
}

<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261127d">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

每逢新一代芯片、清洁能源或自动驾驶技术发布惊艳的演示参数，二级市场常把“十年后的潜在市场总量”一口气折算进当下的市值里。然而翻开多年后的财务报表就会发现，改写人类生活方式的技术突破，未必都能变成早期股东口袋里的自由现金流。

承接[《竞争、定价权与替代》](/zh/notebook/competition-pricing-power-substitution/)的客户成本视角与上篇[《需求、库存与产能周期》](/zh/notebook/demand-inventory-capacity-cycles/)的资本开支回收约束，一项新技术从实验室样机走到报表上的持续盈利，中间横亘着四道硬关卡：客户单位经济平价、工程良率爬坡、物理基础设施配套，以及技术快速迭代下的资本回收时钟。

## 实验室参数不等于生意：单位经济平价关 {#nb-d07-spec-vs-tco}

评估一项新技术的商业前景，第一步要把**工程可行**与**经济可采纳**拆开。实验室只关心峰值效率、能量密度或模型准确率能不能刷出新纪录；掏钱买单的企业客户算的是净投资回报账——要么新方案完成单位任务的综合成本（TCO）算赢成熟旧方案，要么新方案能解锁旧方案无法提供的增量收入、临床疗效或监管合规能力，令客户愿意支付更高单价。

开篇[《Agent 时代的基本面投资》](/zh/notebook/investment-returns/)提到的 GE Vernova（GEV）德国 Heilbronn 热电联产订单就是一个鲜活例子：GEV 交付的燃气轮机在工程上早已具备掺烧乃至纯烧氢气的能力，但业主 EnBW（EBK，德国）的项目规划依然先用天然气发电供热，等到 2030 年代周边输氢管网建成且绿氢制取成本降下来之后，再分阶段切换燃料[^gev-order]<sup>，</sup>[^enbw-phases]。设备端“技术就绪”，并不意味着全链条已经跨过商业平价线。

<figure class="flow-figure" id="nb-d07-bridge-fig">
<div class="ff-head"><p class="ff-title">从技术突破到股东现金流的四道现实关卡</p><span class="ff-sub">任何一关未打通，账面技术领先都只会停留在研发费用或低毛利样机阶段</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 185" role="img" aria-label="技术商业化四关漏斗图：第一关实验室参数突破（原理跑通与样机演示）；第二关工程良率与配套供应链（规模化良品率与关键辅料产能）；第三关物理基础设施与监管许可（电网接入、输气管网、临床或环评审批）；第四关单位经济平价与资本回收（客户 TCO 胜过旧方案，且在下一代技术淘汰前收回前期 CapEx）。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="d07-f-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="14" y="28" width="154" height="128" rx="9" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.4"/>
  <text x="91" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#22392f">1. 参数演示突破</text>
  <text x="91" y="82" text-anchor="middle" font-size="11.5" fill="#3c4c44">原理验证与首台样机</text>
  <text x="91" y="104" text-anchor="middle" font-size="11" fill="#5e6d65">发布会最热闹阶段</text>
  <text x="91" y="134" text-anchor="middle" font-size="11" font-weight="600" fill="#8f6033">尚无规模收入</text>
  <line x1="168" y1="92" x2="192" y2="92" stroke="#23695a" stroke-width="2" marker-end="url(#d07-f-g)"/>
  <rect x="198" y="28" width="154" height="128" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="275" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">2. 工程良率与封装</text>
  <text x="275" y="82" text-anchor="middle" font-size="11.5" fill="#3c4c44">从造出一片到万片稳定</text>
  <text x="275" y="104" text-anchor="middle" font-size="11" fill="#5e6d65">受制于良率与辅链配套</text>
  <text x="275" y="134" text-anchor="middle" font-size="11" font-weight="600" fill="#b5483a">良率偏低即卖一片亏一片</text>
  <line x1="352" y1="92" x2="376" y2="92" stroke="#23695a" stroke-width="2" marker-end="url(#d07-f-g)"/>
  <rect x="382" y="28" width="154" height="128" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="459" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">3. 物理底座与许可</text>
  <text x="459" y="82" text-anchor="middle" font-size="11.5" fill="#3c4c44">变电站并网、环评排期</text>
  <text x="459" y="104" text-anchor="middle" font-size="11" fill="#5e6d65">管网与行业准入牌照</text>
  <text x="459" y="134" text-anchor="middle" font-size="11" font-weight="600" fill="#23695a">决定交付确认节奏上限</text>
  <line x1="536" y1="92" x2="560" y2="92" stroke="#23695a" stroke-width="2" marker-end="url(#d07-f-g)"/>
  <rect x="566" y="28" width="140" height="128" rx="9" fill="#23695a"/>
  <text x="636" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">4. 资本回收闭环</text>
  <text x="636" y="84" text-anchor="middle" font-size="11.5" fill="#e5efe9">客户 TCO 算得过账</text>
  <text x="636" y="106" text-anchor="middle" font-size="11.5" fill="#e5efe9">且赶在换代前收回</text>
  <text x="636" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#f5e6d3">产生正自由现金流</text>
</svg>
</div>
<figcaption>叙事炒作往往停在第一关，而基本面拐点通常出现在第二、三关瓶颈刚打通、第四关单位经济跨过盈亏线的时刻。</figcaption>
</figure>

## 工程良率与物理卡口：最慢的一环决定放量速度 {#nb-d07-yield-physical}

就算客户愿意签单，新技术放量的速度也不由代码迭代或设计图纸决定，而由整条交付链上**最慢的那处工程与物理卡口**决定。忽略木桶短板的预测，往往会把三五年的分批交付压缩成一年爆发的幻觉。

在半导体与算力基础设施里，这种“快设计撞上慢物理”的约束尤为突出：芯片设计公司每年都能推出新架构，但晶圆制造端既要爬升新节点的晶体管良率，又要排队等待 TSMC（TSM）的 CoWoS 先进封装产能与 ASML Holding（ASML）极紫外光刻系统的装机调试[^tsm-20f]<sup>，</sup>[^asml-20f]；等服务器终于下线运抵园区，数据中心通电投运又撞上高压变压器交期与州级环保排放许可的硬天花板。

<figure class="flow-figure" id="nb-d07-bottlenecks-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">两类典型商业化卡口：晶圆制造良率 vs. 电网与环评许可</p><div class="ff-switch" role="group" aria-label="切换瓶颈案例" hidden><button type="button" data-ff-view-choice="yield" aria-pressed="true">晶圆良率与封装瓶颈</button><button type="button" data-ff-view-choice="grid" aria-pressed="false">电网并网与环评冻结</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="yield">
<svg viewBox="0 0 720 185" role="img" aria-label="晶圆良率与先进封装瓶颈对照：同样投入重金建设先进节点，TSM 依托高良率与 CoWoS 先进封装扩产实现 59.9% 毛利率；INTC 虽在实验室跑通节点设计，但因量产良率爬坡慢与外部客户导入滞后，代工分部 FY2025 营业亏损达 103.2 亿美元。" xmlns="http://www.w3.org/2000/svg">
  <rect x="18" y="22" width="326" height="142" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="181" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">良率跑通：有效好片摊薄折旧（TSM）</text>
  <text x="36" y="76" font-size="11.5" fill="#3c4c44">• 单片晶圆加工成本固定，良率 85% vs 50% 意味着</text>
  <text x="36" y="96" font-size="11.5" fill="#3c4c44">  单颗合格芯片承担的设备折旧相差逾四成</text>
  <text x="36" y="120" font-size="11.5" fill="#3c4c44">• 同步扩充 CoWoS 先进封装，打通出货最后瓶口</text>
  <text x="36" y="146" font-size="11.5" font-weight="700" fill="#23695a">→ FY2025 合并毛利率 59.9%，正向现金流循环</text>
  <rect x="376" y="22" width="326" height="142" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="539" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">良率受阻：样片成功但量产失血（INTC）</text>
  <text x="394" y="76" font-size="11.5" fill="#3c4c44">• 节点工程验证通过 ≠ 外部客户大规模流片盈利</text>
  <text x="394" y="96" font-size="11.5" fill="#3c4c44">• 良率爬坡期废片成本全部由在产合格芯片背负</text>
  <text x="394" y="120" font-size="11.5" fill="#3c4c44">• 千亿美元厂房设备按期计提刚性折旧</text>
  <text x="394" y="146" font-size="11.5" font-weight="700" fill="#b5483a">→ 代工分部 FY2025 营业亏损 −103.2 亿美元</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="grid" hidden>
<svg viewBox="0 0 720 185" role="img" aria-label="数据中心供电与州级环保许可瓶颈：买方虽可提前采购服务器芯片，但变电站并网排队耗时数年，自备燃气轮机与柴油备用机组又面临德州等多州空气质量许可审查趋严，影响 2028 年约 62.2 GW 管线中的近半数项目进度。" xmlns="http://www.w3.org/2000/svg">
  <rect x="18" y="22" width="214" height="142" rx="10" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.4"/>
  <text x="125" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#22392f">快变量：芯片与机柜</text>
  <text x="125" y="80" text-anchor="middle" font-size="12" fill="#3c4c44">服务器采购周期 1–2 季</text>
  <text x="125" y="106" text-anchor="middle" font-size="11.5" fill="#5e6d65">资本开支可迅速拨付下单</text>
  <text x="125" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="#8f6033">若缺电只能仓库吃灰</text>
  <rect x="253" y="22" width="214" height="142" rx="10" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="360" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">慢变量一：电网与主机</text>
  <text x="360" y="80" text-anchor="middle" font-size="12" fill="#3c4c44">高压变压器与重型燃机</text>
  <text x="360" y="106" text-anchor="middle" font-size="11.5" fill="#5e6d65">CAT 积压 780 亿美元排至 2029+</text>
  <text x="360" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="#8f6033">物理制造扩产需 4–8 季</text>
  <rect x="488" y="22" width="214" height="142" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="595" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">慢变量二：环评与并网审批</text>
  <text x="595" y="80" text-anchor="middle" font-size="12" fill="#3c4c44">自备燃机与备用柴发受空气</text>
  <text x="595" y="102" text-anchor="middle" font-size="12" fill="#3c4c44">排放配额与州级环评约束</text>
  <text x="595" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b5483a">压制 2028 管线近半数准点率</text>
</svg>
</div>
<figcaption>点击切换晶圆制造与能源并网两类卡口。研究商业化节奏时，先找准不可跳过的物理慢变量，才能校准收入落地年份。</figcaption>
</figure>

<span data-text-versions id="nb-d07-text-grid">正是看清了电网扩容与新建电厂环评的漫长周期，超大规模云买方才会直接绕到存量核电站门口签长协——例如 Amazon（AMZN）与 Talen Energy（TLN）签署直连核电购电协议（PPA），真正看重的是现成并网容量带来的提前两年通电时间，远不止电价高低[^talen-ppa]<span data-text-detail>（在设备供给端，Caterpillar（CAT）780 亿美元积压订单与 Cummins（CMI）81 亿美元动力系统剩余履约义务同样受交付排期与当地排放许可节奏约束；如[《需求、库存与产能周期》](/zh/notebook/demand-inventory-capacity-cycles/)所述，多州环评趋严使 2028 年约 62.2 GW 数据中心电力管线中约 48% 面临延期风险，直接决定了算力变现的真实上限）</span>。[^cat-10q]<sup>，</sup>[^cmi-10q]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 资本密度与折旧时钟：技术迭代太快为何反伤股东 {#nb-d07-capex-payback}

技术进步对不同资产轻重的公司并不一视同仁。重资产与轻资产面对快速技术迭代各有正反两面：重资产基础设施（如晶圆厂、算力集群或自动驾驶车队）须先砸进几百亿美元，若设备经济寿命短于回本周期，**技术迭代太快就会变成悬在股东头上的折旧利剑**（反之，难以复制的物理瓶颈与良率曲线一旦跨过回收期，也会筑成极深的供给护城河）；而轻资产软件虽无巨额厂房沉没折旧，却在低切换成本领域面临更快的商业模式替代风险，且生成式 AI 软件的推理算力成本已不再近似为零。

道理很简单：第一代硬件的采购现金今天就已经全额付清，如果上游芯片每隔 18 至 24 个月性能翻倍、能耗减半，老一代机柜在第三四年就会丧失算力性价比，迫使买方缩短会计折旧年限并提前追加新一轮资本开支。AMZN 将部分服务器与网络设备的折旧年限从 6 年下调至 5 年，正是这一经济寿命压缩在财报上的直接投影[^amzn-10k]<sup>，</sup>[^amzn-10q]。

<figure class="flow-figure" id="nb-d07-jcurve-fig">
<div class="ff-head"><p class="ff-title">商业化现金流 J 曲线与硬件折旧时钟赛跑</p><span class="ff-sub">必须在上一代设备经济淘汰之前跑通客户付费闭环，否则将陷入“赚利润、亏现金”的永续重投</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 190" role="img" aria-label="商业化现金流 J 曲线示意图：第 0 至 2 年研发与重资产购置先造成深幅负自由现金流低谷；若第 2 至 4 年客户付费迅速放量，累计现金流跨过零轴收回投资（绿线）；若硬件技术每 2 至 3 年快速换代迫使老设备在 4 至 5 年内贬值淘汰，而终端商业化变现滞后，公司将被迫在收回前款之前投入下一代 CapEx，自由现金流长期趴在水下（红虚线）。" xmlns="http://www.w3.org/2000/svg">
  <line x1="70" y1="92" x2="680" y2="92" stroke="#9da39e" stroke-width="1.3"/>
  <line x1="70" y1="22" x2="70" y2="170" stroke="#9da39e" stroke-width="1.3"/>
  <text x="60" y="34" text-anchor="end" font-size="11.5" fill="#23695a">+ 净现金</text>
  <text x="60" y="96" text-anchor="end" font-size="11.5" fill="#5e6d65">0</text>
  <text x="60" y="162" text-anchor="end" font-size="11.5" fill="#b5483a">− 烧钱垫资</text>
  <path d="M70 92 C140 162, 230 164, 330 105 C420 52, 530 34, 660 28" fill="none" stroke="#23695a" stroke-width="2.6"/>
  <path d="M70 92 C140 162, 240 166, 340 132 C410 112, 460 154, 660 142" fill="none" stroke="#b5483a" stroke-width="2.2" stroke-dasharray="6 4"/>
  <circle cx="355" cy="92" r="4.5" fill="#23695a"/>
  <circle cx="425" cy="126" r="4.5" fill="#b5483a"/>
  <text x="185" y="172" text-anchor="middle" font-size="11.5" fill="#5e6d65">前期 CapEx 与研发深谷</text>
  <text x="535" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">路径 A：软件／服务按期变现，寿命期内收回现金</text>
  <text x="545" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b5483a">路径 B：旧硬件 4–5 年淘汰，被迫滚动重投</text>
  <text x="425" y="114" text-anchor="middle" font-size="11" fill="#b5483a">二代换代重投点</text>
</svg>
</div>
<figcaption>重资产商业化最怕“技术进步归客户，折旧账单归股东”——评估回报时需对照设备真实经济寿命而非宽松会计年限。</figcaption>
</figure>

<span data-text-versions id="nb-d07-text-bets">对商业化周期长达十年的前沿探索，能否熬过水下烧钱期取决于**母公司现金反哺或充足的股权净现金跑道（而非高息刚性发债）**——母公司利润输血可压低融资中断风险，但也伴随大企业组织惯性及主业遇冷时突然砍掉前沿预算的制度隐患：Alphabet（GOOGL）旗下包含自动驾驶业务 Waymo 的 Other Bets 分部，在 2025 年已实现 15.37 亿美元收入的情况下仍录得 75.15 亿美元营业亏损，靠核心搜索与云业务每年逾千亿美元营业利润及外部少数股东融资从容托底[^googl-10k]；若换作没有主业造血、单靠二级市场发债维持的独立初创公司，在跨越单位经济拐点前就可能先撞上融资断档<span data-text-detail>（同样地，CMI 旗下的零排放氢能与电驱部门 Accelera 每年亏损约 2.6–2.9 亿美元，亦仰赖传统发动机与发电业务充沛的经营现金流反哺，并随下游商用车电动化采纳放缓主动收缩亏损节奏）</span>。[^cmi-10q]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 多路线并行与商业化一手证据分级 {#nb-d07-parallel-routes}

真实产业史很少出现“一夜之间新路线把旧路线清零”的戏剧性场面，更常见的是**多条技术路线在各自占优的负载上并行五到十年**：AI 训练端通用 GPU 占优，高频固定算子推理端专用 ASIC 持续渗透；能源端清洁核电长协、高灵活性燃气轮机与风光电化学储能长期互补；工业动力端柴油、天然气与氢电系统分层共存。

为了不在概念热潮里把愿景当业绩，跟踪一项新技术的商业化进度时，应当把公开材料按含金量严格排成三级证据阶梯：

<figure class="flow-figure" id="nb-d07-ladder-fig">
<div class="ff-head"><p class="ff-title">技术商业化的一手证据三级阶梯</p><span class="ff-sub">从发布会叙事走向财报科目兑现，每一级对应不同的确定性与路径权重</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 175" role="img" aria-label="商业化证据三级阶梯：第一级弱证据为技术发布会参数、战略合作备忘录（MOU）与意向订单（无违约金约束，随时可撤）；第二级中强证据为带不可退预付款的确定积压订单（进入资产负债表合同负债）及关键物理许可证获批；第三级强证据为首批客户跑通单位经济后的扩量复购、分部毛利率与单位经济转正且可见规模摊薄趋势（主动扩产期自由现金流可仍为负）。" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="96" width="216" height="62" rx="8" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.4"/>
  <text x="124" y="122" text-anchor="middle" font-size="12.5" font-weight="700" fill="#5e6d65">一级 · 样机演示与意向 MOU</text>
  <text x="124" y="144" text-anchor="middle" font-size="11" fill="#5e6d65">无违约金约束 · 仅证明工程可行</text>
  <rect x="252" y="56" width="216" height="102" rx="8" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="360" y="82" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">二级 · 客户真金白银预付排产</text>
  <text x="360" y="106" text-anchor="middle" font-size="11.5" fill="#3c4c44">进入资产负债表合同负债／RPO</text>
  <text x="360" y="128" text-anchor="middle" font-size="11" fill="#3c4c44">且环评、并网或临床准入已获批</text>
  <text x="360" y="146" text-anchor="middle" font-size="10.5" fill="#8f6033">证明首批买方愿承担试错成本</text>
  <rect x="488" y="16" width="216" height="142" rx="8" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="596" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">三级 · 复购扩量与单业务毛利转正</text>
  <text x="596" y="68" text-anchor="middle" font-size="11.5" fill="#3c4c44">首批客户算清 TCO 后主动追加二期</text>
  <text x="596" y="92" text-anchor="middle" font-size="11.5" fill="#3c4c44">剔除补贴后分部毛利与单位经济转正</text>
  <text x="596" y="118" text-anchor="middle" font-size="11" fill="#23695a">规模摊薄清晰（扩产期 FCF 可暂负）</text>
  <text x="596" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#23695a">→ 可作为核心增长路径赋予主权重</text>
</svg>
</div>
<figcaption>不带预付款的战略合作备忘录不进收入基准；只有看到合同负债入表与老客户二期扩单，商业化飞轮才算真正咬合。</figcaption>
</figure>

刚刚我们在 GOOGL、CMI 与 CAT 身上都看到了同一个结构性现象：成熟现金牛主业、高景气增长分部与仍在烧钱的新技术孵化，常常被装在同一家上市公司壳子里。如果直接拿合并报表的单一增速或单一市盈率去给整家公司画像，就会把方向相反的几条周期搅成一团。下一篇[《业务集合与共享资源》](/zh/notebook/business-portfolios-shared-resources/)专门拆解多业务企业内部的周期错配与金融子公司隔离边界。

[^gev-order]: GE Vernova，[2023 年 EnBW 燃气热电联产发电设备订单公告](https://www.gevernova.com/news/press-releases/ge-vernova-secures-two-h-class-combined-cycle-equipment-orders-hydrogen-capability)，关于 H 级燃气轮机氢能掺烧与未来转换能力的说明。
[^enbw-phases]: EnBW，[Heilbronn Combined Heat and Power Plant — Project Phases](https://www.enbw.com/company/topics/coal-phaseout/heilbronn-combined-heat-and-power-plant/)，项目先以天然气替代燃煤投运、待氢能基础设施完备后再过渡至氢气的分阶段安排。
[^tsm-20f]: Taiwan Semiconductor Manufacturing Company Limited，[FY2025 Form 20-F](https://www.sec.gov/Archives/edgar/data/1046179/000162828026025362/tsm-20251231.htm)，先进制程节点良率学习曲线、新厂初期毛利率摊薄与 CoWoS 先进封装产能说明。
[^asml-20f]: ASML Holding N.V.，[FY2025 Form 20-F](https://www.sec.gov/Archives/edgar/data/937966/000162828026011378/asml-20251231.htm)，EUV 与 High-NA EUV 光刻系统研发、装机周期及客户量产导入节奏。
[^talen-ppa]: Talen Energy，[Expands Nuclear Energy Relationship with Amazon / Q2 2026 AWS PPA Update](https://ir.talenenergy.com/static-files/90cce90c-e281-42c6-b686-ed6010dd8699)，核电站存量并网电力直供 AWS 数据中心的长期协议安排。
[^cat-10q]: Caterpillar Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)，发电设备需求增长与 780 亿美元全集团积压订单交付周期披露。
[^cmi-10q]: Cummins Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/26172/000002617226000037/cmi-20260930.htm)，Power Systems 分部高盈利（前 9 个月 EBITDA 利润率 26.3%）与 Accelera 零排放分部持续亏损对比。
[^amzn-10k]: Amazon.com, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm)，Note 1 关于部分服务器与网络设备预计使用寿命由 6 年缩短至 5 年的会计估计变更。
[^amzn-10q]: Amazon.com, Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)，技术基础设施资本开支与折旧摊销变动披露。
[^googl-10k]: Alphabet Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm)，Note 10（Waymo 外部融资与少数股东权益 34 亿美元）及 Note 15（Other Bets 收入 15.37 亿美元、营业亏损 −75.15 亿美元）。

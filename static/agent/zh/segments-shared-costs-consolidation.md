# 分部、共同成本与合并

从 KO 与 GOOGL 2025 财年 10-K 分部加总与合并表对不上号的真实落差切入，讲清 CODM 分部划界与改组陷阱、内部交易抵销与总部共同成本，并通过互动合并桥和股权边界图厘清控股合并、少数股东权益、权益法与财务投资怎样改写三张表。

Entry: zh-segments-shared-costs-consolidation | Node: NB-E04 | Language: zh | Editorial revision: 2026-12-08

[网页原文](https://ou-liu-red-sugar.github.io/zh/notebook/segments-shared-costs-consolidation/) · [纯正文与脚注](https://ou-liu-red-sugar.github.io/llms/zh/notebook/segments-shared-costs-consolidation.md) · [Agent 索引](https://ou-liu-red-sugar.github.io/agent/zh/index.md)

## 按节读取

- [披露分部与研究口径](https://ou-liu-red-sugar.github.io/agent/zh/read/segments-shared-costs-consolidation/nb-e04-segment-scope.md)
- [内部交易抵销与总部共同成本](https://ou-liu-red-sugar.github.io/agent/zh/read/segments-shared-costs-consolidation/nb-e04-eliminations-shared.md)
- [互动分部合并桥](https://ou-liu-red-sugar.github.io/agent/zh/read/segments-shared-costs-consolidation/nb-e04-bridge-section.md)
- [控股合并、少数股东权益与权益法](https://ou-liu-red-sugar.github.io/agent/zh/read/segments-shared-costs-consolidation/nb-e04-ownership-consolidation.md)

单节文件保留本节引用的脚注。下文收录原稿，文后列出核对资料。

## Supplied entry
<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261208b">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

翻开 **The Coca-Cola Company**（KO）2025 财年年报的分部附注，把几个区域分部、装瓶投资和总部的收入一项项加起来，你会得到约 489.5 亿美元；可翻回前面的合并利润表，总收入明明写着 479.4 亿美元。营业利润差得更明显——五个经营分部加起来有 155.8 亿美元，合并利润表上却只剩 137.6 亿美元。[^ko-10k] 这多出来的 10.1 亿美元收入和 18.2 亿美元利润，去哪儿了？

上一篇[《业务集合与共享资源》](/zh/notebook/business-portfolios-shared-resources/)让我们把多业务集团按经济逻辑拆开了，可真要把拆出来的分部数字拼回合并报表，常常会在三个地方卡壳：公司披露的分部和我们想看的产品线对不上号；直接把各分部相加，会漏掉内部抵销和总部开销；走到营业利润以下，不同持股比例的外部实体还会按各自规则改写三张表。

## 披露分部与研究口径 {#nb-e04-segment-scope}

<span data-text-versions id="nb-e04-text-codm">第一次翻 **Alphabet**（GOOGL）年报的人，多半想先查两件事：YouTube 一年到底赚多少钱，搜索广告的利润率还在不在高位？顺着附注 15 找下去，Search、YouTube、订阅与硬件各自的收入摆得清清楚楚，可一找对应的营业利润，线索却停在了整个 **Google Services** 的汇总行上。[^googl-10k] 这是因为美国公认会计准则（US GAAP）下的 **FASB ASC 280** 按“管理视角”划定分部：对外披露哪几个分部、细到哪一层，取决于公司内部拍板拨预算的**首席经营决策者**（Chief Operating Decision Maker，简称 CODM）平时怎么看账，未必顺着外部投资者想看的产品线来切<span data-text-detail>（按 ASC 280 数量门槛，一个经营分部的收入、损益绝对值或总资产只要达到全部经营分部合计的 10% 即须单独报告，且所有可报告分部对外收入合计至少覆盖合并外部收入的 75%。已于 2024—2025 年在年报与季报全面生效的 FASB ASU 2023-07 要求明示 CODM 职位头衔，并披露向其常规汇报的重要分部费用——GOOGL FY2025 附注 15 据此拆分了 Google Services 与 Google Cloud 各自的员工薪酬与其他成本费用；2027 财年对公众企业生效的 ASU 2024-03（DISE）还将要求在合并附注拆出营业成本与费用中的员工薪酬、折旧、摊销与存货采购，与分部费用披露形成互补）</span>。[^asc280]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

在 GOOGL，CODM 是首席执行官 **Sundar Pichai**，他内部把搜索、YouTube、Android 和硬件当成共用服务器与流量的同一套生态来考核，只同 Google Cloud 和 Other Bets 分开算利润，外部能看到的利润也就止步于这一层。反过来，KO 把浓缩液按四大地理大区拆开，却把直营装瓶厂单独拎出来，正是因为轻资产卖糖浆和重资产开装瓶厂的毛利率与资本密度差太远——混在一张区域表里，连管理层自己都分不清业绩波动来自糖浆卖得好，还是装瓶厂新开了产线。企业内部管理账与对外法定合并财报怎样从同一套总账分流，可对照[《会计的边界、账簿流转与三地体制总图》](/zh/accounting/accounting-boundaries-three-jurisdictions/#ac-01-direction-three-books)。

<figure class="flow-figure e04-codm-map" id="nb-e04-codm-map-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">研究视角 vs CODM 分部口径：归并切分与跨年改组</p><div class="ff-switch" role="group" aria-label="切换视角" hidden><button type="button" data-ff-view-choice="googl" aria-pressed="true">GOOGL · CODM 归并</button><button type="button" data-ff-view-choice="ko" aria-pressed="false">KO · 2025 分部改组</button></div></div>
<div data-ff-only="googl" class="business-exchange" aria-label="Alphabet FY2025 CODM 分部归并（M 美元）：Search、Network、YouTube 与订阅硬件合并入 Google Services（收入 342,721、营业利润 139,404），Google Cloud 单列（58,705 / 13,910），Waymo 等入 Other Bets（−7,515），前沿共享 AI 研发留作 Alphabet-level 未分配（−16,760）。">
<div class="e04-box">
<div class="e04-bhead"><strong>GOOGL FY25 · CODM 口径归并（M 美元）</strong><span>CODM：Sundar Pichai</span></div>
<div class="e04-flow-cols">
<div>
<div class="e04-col-lbl">投资者常拆的产品线</div>
<div class="e04-stack">
<div class="e04-chip"><b>Search &amp; Network</b>224,532 ＋ 29,792（仅收入）</div>
<div class="e04-chip"><b>YouTube &amp; 订阅硬件</b>40,367 ＋ 48,030（无单独利润）</div>
<div class="e04-chip"><b>GCP ＋ Workspace</b>58,705（企业云与办公）</div>
<div class="e04-chip"><b>Waymo / X · 共享 AI 研发</b>小分部汇总 ＋ 总部未分配</div>
</div>
</div>
<div class="e04-mid-arrow" aria-hidden="true">→</div>
<div>
<div class="e04-col-lbl">10-K 披露分部</div>
<div class="e04-stack">
<div class="e04-chip e04-chip-seg"><b>Google Services</b>收入 342,721 · 利润 139,404</div>
<div class="e04-chip e04-chip-seg"><b>Google Cloud</b>收入 58,705 · 利润 13,910</div>
<div class="e04-chip e04-chip-seg"><b>Other Bets</b>收入 1,537 · 亏损 −7,515</div>
<div class="e04-chip e04-chip-corp"><b>Alphabet-level</b>未分配共同亏损 −16,760</div>
</div>
</div>
</div>
</div>
</div>
<div data-ff-only="ko" hidden class="business-exchange" aria-label="Coca-Cola 2025 年 1 月 1 日分部改组：撤销原 Global Ventures 分部，Costa 门店、innocent 与 doğadan 并入 EMEA，Costa 即饮与 Monster 协调费归入对应地理大区，跨年对比须核对重述列。">
<div class="e04-box">
<div class="e04-bhead"><strong>KO 2025 分部改组</strong><span>Effective 2025-01-01</span></div>
<div class="e04-reseg">
<div class="e04-reseg-old"><b>旧口径（2019–2024）：单设 Global Ventures</b>归集 Costa、innocent、doğadan 及 Monster 分销协调费。</div>
<div class="e04-reseg-arrow">↓ 2025 年撤销 Global Ventures，业务迁回地理大区 ↓</div>
<div class="e04-reseg-new"><b>新口径（2025 起）：5 个经营分部</b>Costa 门店、innocent 与 doğadan 并入 EMEA；其余归入对应地理大区；直营装瓶留在 Bottling Investments。</div>
<div class="e04-warn">跨年拉数据时，记得用最新 10-K 追溯重述后的可比列，别把业务搬家算成增长。</div>
</div>
</div>
</div>
<figcaption>点击切换 GOOGL 与 KO 案例。数据取自两家 FY2025 Form 10-K（GOOGL Note 15；KO Item 1 及 Note 20）。</figcaption>
</figure>

既然分部跟着管理架构走，公司一旦调整组织架构，就会触发**分部改组**（re-segmentation）。把上图切到 KO 这一侧就能看到：2025 年初 KO 撤销了原 Global Ventures 分部，把 Costa、innocent 等业务重新装回了 EMEA 等地理大区。[^ko-10k] 新年报会把前两年的比较数字按新架构追溯重述，但平时整理多年数据时，如果顺手从旧 PDF 里抄出前几年的 EMEA 收入，直接拼到 2025 年数据后面，欧洲区看起来就会莫名其妙提速——实际上只是几块业务换了个抽屉。一般而言，拉跨年分部序列时，宁可多花两分钟从最新一份年报的追溯重述列往回抄，也别拿不同年份的旧表硬拼。

## 内部交易抵销与总部共同成本 {#nb-e04-eliminations-shared}

回到开头那道差额：为什么把 KO 各分部直接相加，收入会多出约 10.1 亿美元、营业利润会多出 18.2 亿美元？拆开看，偏差来自两道各自独立的扣减。

<span data-text-versions id="nb-e04-text-elim">第一道挡在收入端，叫**分部间内部交易抵销**（Intersegment Eliminations）。在 KO 内部，欧洲和亚太浓缩液大区常常要把糖浆卖给集团自己控股的装瓶厂；对大区经理来说，货发出去理当记成收入，装瓶厂也得记成进货成本，不然两边都没法考核。可站在母公司股东角度看，这批糖浆压根没卖出公司大门，不过是从左手口袋倒进了右手口袋，合并报表时必须把这笔内部收入和内部成本同步冲掉<span data-text-detail>（如果期末这批货还压在自营装瓶厂仓库里、尚未卖给外部超市或消费者，连浓缩液分部内部确认的未实现毛利也要一并剔除。KO FY2025 五大经营分部向自营装瓶厂供应浓缩液共产生 1,009 M 美元内部收入——仅 EMEA 680 与 Asia Pacific 310 两区便占了 990——合并时与营业成本同步抵销，总收入从 48,950 回到 47,941 M 美元；GOOGL 内部算力与办公多按成本分摊，收入调节项主要来自未分配的外汇套保损益 −127 M 美元，三分部之和 402,963 扣除此项后得合并收入 402,836 M 美元）</span>。[^ko-10k]<sup>，</sup>[^googl-10k]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

第二道挡在利润和资本端，叫**总部未分配共同成本**（Corporate / Unallocated Expenses）。一家跨国集团总有一些花销很难硬派给某个分部——全球品牌治理、法务诉讼、高管与总部职能，以及 GOOGL 里同时喂养搜索、YouTube 和云业务的通用前沿 AI 研发。硬按收入比例分摊反而容易失真，公司干脆把它们留在集团层单独记账；虽然挂在分部外面，花出去的每一块钱却都由全体股东实打实买单。同样挂在集团层、不拆进单个经营分部的，通常还有公司整体的债务利息与所得税。合起来，分部营业利润走到合并营业利润的账目关系就是：

\[
\text{合并营业利润}=\sum_{i}\text{经营分部营业利润}_{i}+\text{分部间未实现利润抵销}+\text{总部未分配共同损益}.
\]

<figure class="flow-figure e04-dual-compare" id="nb-e04-dual-compare-fig" data-e04-dual-tabs>
<div class="ff-head"><p class="ff-title">从分部加总到合并利润：漏扣总部成本高估约 13%（FY2025）</p><span class="ff-sub">切换公司查看单家勾稽桥 · 单位：M 美元</span></div>
<div class="e04-dual-tabs" role="group" aria-label="切换公司案例" hidden><button type="button" class="e04-dual-tab" data-e04-dual-tab="ko" aria-pressed="true">Coca-Cola · FY2025</button><button type="button" class="e04-dual-tab" data-e04-dual-tab="googl" aria-pressed="false">Alphabet · FY2025</button></div>
<div class="nb-fig-stage" data-e04-dual-panel="ko">
<div class="nb-flow has-lbl">
  <div class="nb-step">
    <p class="nb-step-title">五大分部直接相加</p>
    <p class="nb-kpi-big" style="color:var(--ff-ink)">15,578 M</p>
    <p class="nb-step-foot" style="color:var(--ff-cash-text)">漏扣总部高估 +13.2%</p>
  </div>
  <span class="nb-arrow-lbl" style="--lbl-c:var(--ff-risk)">扣总部 −1,816</span>
  <div class="nb-step is-solid-core">
    <p class="nb-step-title">合并营业利润</p>
    <p class="nb-kpi-big">13,762 M</p>
    <p class="nb-step-foot">总部另担 585 M 资本开支</p>
  </div>
  <span class="nb-arrow-lbl" style="--lbl-c:var(--ff-share)">联营与息税</span>
  <div class="nb-step is-warn">
    <p class="nb-step-title">归母净利润</p>
    <p class="nb-kpi-big">13,107 M</p>
    <p class="nb-step-foot">联营 +2,031 · 息税 −2,656 · 少数股东 −30</p>
  </div>
</div>
</div>
<div class="nb-fig-stage" data-e04-dual-panel="googl" hidden>
<div class="nb-flow has-lbl">
  <div class="nb-step">
    <p class="nb-step-title">三大分部净额</p>
    <p class="nb-kpi-big" style="color:var(--ff-ink)">145,799 M</p>
    <p class="nb-step-foot" style="color:var(--ff-cash-text)">已含 Other Bets −7,515</p>
  </div>
  <span class="nb-arrow-lbl" style="--lbl-c:var(--ff-risk)">扣总部 −16,760</span>
  <div class="nb-step is-solid-core">
    <p class="nb-step-title">合并营业利润</p>
    <p class="nb-kpi-big">129,039 M</p>
    <p class="nb-step-foot">漏扣总部高估 +13.0%</p>
  </div>
  <span class="nb-arrow-lbl" style="--lbl-c:var(--ff-share)">营业外调节</span>
  <div class="nb-step is-warn">
    <p class="nb-step-title">合并净利润</p>
    <p class="nb-kpi-big">132,170 M</p>
    <p class="nb-step-foot">含股权公允重估 +24,080</p>
  </div>
</div>
</div>
<figcaption>点击切换两家巨头 2025 财年勾稽桥。细分大区与营业外调节项可在下方互动合并桥逐项开关核对。</figcaption>
</figure>

<span data-text-versions id="nb-e04-text-corp">把 KO 和 GOOGL 切过来对比，会发现一个很扎眼的比例：两家生意完全不搭边，漏扣总部共同成本却都让测算出的营业利润虚高了约 **13%**。平时看卖方报告或自己做**分部加总估值**（Sum of the Parts，简称 SOTP），最容易犯的错正是顺手给各经营分部套完倍数，却把这一大块总部开销丢在脑后。其实这部分钱支撑着主业运转，删掉总部、砍掉通用 AI 研发，Google Services 和 KO 各大区不可能照常赚钱；估值时要么按动因分摊回各分部利润，要么在加总结果里把永续总部费用折现扣掉。另外别只盯着利润表——KO 总部当年还背着 5.85 亿美元资本开支，占了全公司近三成，漏掉这笔投入，各分部的自由现金流也会显得比真实情况漂亮得多<span data-text-detail>（KO FY2025 总部 −1,816 M 美元亏损由全球战略、平台服务、法务与重组相关的 1,915 M 美元销售、一般及行政费用（SG&A）和 216 M 美元其他营业费用构成，被少量收入与成本冲减项部分冲抵，总部 CapEx 585 M 美元占全公司 2,112 M 美元的 27.7%；GOOGL 的 Alphabet-level 未分配亏损则从 2023 年的 −9,186、2024 年的 −10,541 扩至 2025 年的 −16,760 M 美元，主要承载全集团共享的前沿 AI 研发薪酬与算力折旧）</span>。[^ko-10k]<sup>，</sup>[^googl-10k]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

不过同样是亏损项，**总部共同成本**和**独立的亏损孵化业务**在估值里不能按同一把尺子处理。拿 GOOGL 的 Other Bets（含 Waymo 等项目，当年亏损约 75.2 亿美元）来说，它在合并利润表里实实在在消耗现金，分析时当然不能假装看不见；可如果因为它在亏钱，就拿成熟主业 25 倍市盈率直接去乘这笔亏损，把它算成一个近两千亿美元的“负资产”，显然不合常理——毕竟没人会倒贴两千亿美元把 Waymo 送出去。对这类可独立拆分的探索性业务，更合理的做法是从主业盈利里拆出来单独看：参考外部融资估值或期权价值，再扣掉它走向盈亏平衡前预计还要烧掉的现金。

## 互动分部合并桥 {#nb-e04-bridge-section}

下面的合并桥装进了 KO 与 GOOGL 2025 财年 10-K 的完整数据（保留年报原口径 M 美元，比如 48,950 M 即 489.5 亿美元）。你可以先点一下“模拟漏扣（仅分部相加）”，再把三类调节开关一个个合回来，看看漏扣哪一层会让收入、营业利润率和最终净利润偏出多少：

<figure class="flow-figure e04-bridge-lab" id="nb-e04-bridge-lab" data-e04-bridge>
<div class="ff-head"><p class="ff-title">互动分部合并桥：从经营分部相加到合并归母净利润</p><span class="ff-sub" data-e04-v="co-name">The Coca-Cola Company（KO）· FY2025</span></div>
<div class="e04-controls" hidden>
<div class="e04-ctrl-row">
<span class="e04-ctrl-lbl">切换公司：</span>
<button type="button" class="e04-tab" data-e04-co="ko" aria-pressed="true">Coca-Cola（KO）· FY25</button>
<button type="button" class="e04-tab" data-e04-co="googl" aria-pressed="false">Alphabet（GOOGL）· FY25</button>
<button type="button" class="e04-preset" data-e04-preset>模拟漏扣（仅分部相加）</button>
</div>
<div class="e04-ctrl-row">
<span class="e04-ctrl-lbl">合并调节开关：</span>
<button type="button" class="e04-tog" data-e04-toggle="elim" aria-pressed="true">✓ 扣分部间抵销 −1,009</button>
<button type="button" class="e04-tog" data-e04-toggle="corp" aria-pressed="true">✓ 扣总部共同成本 −1,816</button>
<button type="button" class="e04-tog" data-e04-toggle="below" aria-pressed="true">✓ 计入权益法 +2,031 与扣 NCI −30</button>
</div>
</div>
<div class="e04-bgrid business-exchange" aria-label="互动分部合并桥（静态默认展示 Coca-Cola KO FY2025 官方全口径合并调节，M 美元）：收入端，五大经营分部加 Corporate 收入之和 48,950，扣减分部间内部交易抵销 −1,009，得合并净营收 47,941（若漏扣抵销则收入高估 2.1%）；营业利润端，五大经营分部营业利润之和 15,578，扣减 Corporate 总部未分配共同成本 −1,816，得合并营业利润 13,762、营业利润率 28.7%（若漏扣总部费用则营业利润高估 13.2%）；营业利润以下，加权益法投资收益 +2,031、加利息净额与其他收益减所得税净额 −2,656，得合并净利润 13,137，再扣归属少数股东损益 −30，落得归母净利润 13,107。切换至 Alphabet GOOGL FY2025 后：三大分部收入之和 402,963 扣未分配套保 −127 得 402,836；三大分部营业利润之和 145,799 扣 Alphabet-level activities −16,760 得合并营业利润 129,039（漏扣高估 13.0%）；营业利润以下加股权证券公允价值净收益 +24,080、权益法 +281、利息及其他减所得税 −21,230，落得合并净利润 132,170。">
<div class="e04-panel">
<div class="e04-phead"><strong>一、收入与营业利润桥</strong><span>M 美元</span></div>
<div class="e04-bsec">
<div class="e04-bsec-t">收入调节</div>
<div class="e04-rows">
<div class="e04-row"><span data-e04-v="rev-base-lbl">五大分部＋Corporate 收入直接相加</span><strong data-e04-v="rev-base">48,950</strong></div>
<div class="e04-row e04-row-adj" data-e04-row="elim"><span data-e04-v="elim-lbl">分部间内部交易抵销（Eliminations）</span><strong data-e04-v="elim-val">−1,009</strong></div>
<div class="e04-row e04-row-tot" data-e04-row="rev-tot"><span>当前测算总收入</span><strong data-e04-v="cur-rev">47,941</strong></div>
</div>
<p class="e04-seglist" data-e04-v="rev-seg-detail">EMEA 11,513 ＋ LatAm 6,334 ＋ NA 19,586 ＋ APAC 5,638 ＋ 装瓶投资 5,735 ＋ Corporate 144</p>
</div>
<div class="e04-bsec">
<div class="e04-bsec-t">营业利润调节</div>
<div class="e04-rows">
<div class="e04-row"><span data-e04-v="op-base-lbl">五个经营分部营业利润之和</span><strong data-e04-v="op-base">15,578</strong></div>
<div class="e04-row e04-row-adj" data-e04-row="corp"><span data-e04-v="corp-lbl">总部未分配共同成本（Corporate 营业亏损）</span><strong data-e04-v="corp-val">−1,816</strong></div>
<div class="e04-row e04-row-tot" data-e04-row="op-tot"><span>当前测算营业利润</span><strong data-e04-v="cur-op">13,762（利润率 28.7%）</strong></div>
</div>
<p class="e04-seglist" data-e04-v="op-seg-detail">EMEA 4,298 ＋ LatAm 3,742 ＋ NA 5,070 ＋ APAC 2,042 ＋ 装瓶投资 426（内部收入与成本同步抵销）</p>
</div>
</div>
<div class="e04-panel">
<div class="e04-phead"><strong>二、营业利润以下 → 归母净利润</strong><span>M 美元</span></div>
<div class="e04-rows">
<div class="e04-row"><span>起点：当前测算营业利润</span><strong data-e04-v="below-op">13,762</strong></div>
<div class="e04-row e04-row-adj" data-e04-row="eqm"><span data-e04-v="eqm-lbl">权益法投资收益（联营装瓶商等，实收现金分红 993）</span><strong data-e04-v="eqm-val">+2,031</strong></div>
<div class="e04-row e04-row-adj" data-e04-row="eqs" hidden><span data-e04-v="eqs-lbl">股权证券公允价值重估（本案主要归入其他项）</span><strong data-e04-v="eqs-val">0</strong></div>
<div class="e04-row"><span data-e04-v="ot-lbl">利息净额 −868 ＋ 其他收益净额 1,073 − 所得税 2,861</span><strong data-e04-v="ot-val">−2,656</strong></div>
<div class="e04-row e04-row-adj" data-e04-row="nci"><span data-e04-v="nci-lbl">减：归属少数股东净利润（NCI）</span><strong data-e04-v="nci-val">−30</strong></div>
<div class="e04-row e04-row-tot" data-e04-row="ni-tot"><span>当前测算归母净利润</span><strong data-e04-v="cur-ni">13,107</strong></div>
</div>
<div class="e04-barwrap">
<div class="e04-barrow"><span>收入高估率</span><div class="e04-bartrack"><div class="e04-barfill" data-e04-bar="rev" style="width:97.9%"></div></div><b data-e04-v="rev-bar-pct">0.0%</b></div>
<div class="e04-barrow"><span>营业利润高估</span><div class="e04-bartrack"><div class="e04-barfill" data-e04-bar="op" style="width:88.3%"></div></div><b data-e04-v="op-bar-pct">0.0%</b></div>
</div>
</div>
</div>
<p class="e04-alert" data-e04-alert>KO FY2025 已完整还原官方 10-K 合并报表：收入 47,941、营业利润 13,762（营业利润率 28.7%）、归母净利润 13,107 M 美元。注意权益法利润 2,031 中仅 993 收到现金分红，差额 1,038 在经营现金流中扣回。</p>
<figcaption>进度条长度反映当前测算值占分部直接加总原值的比例，右侧百分比显示相对官方 10-K 合并数的偏差；关闭上方调节开关即可查看漏扣后的高估幅度。</figcaption>
</figure>

把开关全部还原成官方合并数后，顺手把视线移到右半栏，两家公司各冒出一个不太直觉的现象。KO 这边，营业利润明明只有 137.6 亿美元，往下走却凭空多出一笔 **+20.3 亿美元**的“权益法投资收益”，末尾又被切走 3,000 万美元“少数股东损益”。切到 GOOGL 更反常：营业利润 1,290 亿美元，缴完 267 亿美元所得税，最后的净利润非但没少，反而涨到了 **1,322 亿美元**——秘密就在中间那一行 **+240.8 亿美元**的股权证券公允价值重估净收益。

营业利润反映的是公司自己主营业务的赚赔，这些藏在营业利润下方、动辄撬动几十亿甚至两百多亿美元的数字，全来自上市公司对外持有的各类股权。

## 控股合并、少数股东权益与权益法 {#nb-e04-ownership-consolidation}

现实里的大公司很少只拥有 100% 全资子公司，账上常常同时挂着持股 5%、18%、28% 乃至 60% 的外部企业。这些公司怎么装进母公司的三张表，取决于母公司对它们有没有**控制权**或**重大影响**。先看下面这三档最常见的并账路径：

<figure class="flow-figure e04-ownership-matrix" id="nb-e04-ownership-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">持股边界与三表并账路径：控制权决定怎么进表</p><div class="ff-switch" role="group" aria-label="切换并账类别" hidden><button type="button" data-ff-view-choice="ctrl" aria-pressed="true">控股合并（＞50%）</button><button type="button" data-ff-view-choice="eq" aria-pressed="false">权益法（20–50%）</button><button type="button" data-ff-view-choice="fin" aria-pressed="false">财务投资（＜20%）</button></div></div>
<div class="nb-fig-stage" data-ff-only="ctrl">
<div class="nb-branches">
  <div class="nb-flow">
    <div class="nb-step is-core"><p class="nb-step-title">资产负债表</p><p class="nb-step-text"><strong>100% 全额并表</strong> · 总权益单列少数股东 NCI</p></div>
    <span class="nb-arrow" aria-hidden="true"></span>
    <div class="nb-step"><p class="nb-step-title">利润表</p><p class="nb-step-text"><strong>全额进营业利润</strong> · 底端扣 NCI 得归母净利</p></div>
    <span class="nb-arrow" aria-hidden="true"></span>
    <div class="nb-step is-solid-core"><p class="nb-step-title">现金流量表</p><p class="nb-step-text"><strong>100% 并入 CFO/CapEx</strong> · 向少数股东派息入融资</p></div>
  </div>
  <p class="nb-step-foot" style="color:var(--ff-share);font-weight:600">实例：KO 扣 NCI 30 M · GOOGL Waymo NCI 34 亿（ASC 810）</p>
</div>
</div>
<div class="nb-fig-stage" data-ff-only="eq" hidden>
<div class="nb-branches">
  <div class="nb-flow">
    <div class="nb-step is-warn"><p class="nb-step-title">资产负债表</p><p class="nb-step-text"><strong>收入债务不并表</strong> · 资产端单挂权益法投资</p></div>
    <span class="nb-arrow is-warn" aria-hidden="true"></span>
    <div class="nb-step"><p class="nb-step-title">利润表</p><p class="nb-step-text"><strong>营业利润下单行</strong> · 按持股比例认联营净利</p></div>
    <span class="nb-arrow is-warn" aria-hidden="true"></span>
    <div class="nb-step is-warn"><p class="nb-step-title">现金流量表</p><p class="nb-step-text"><strong>只认实收分红</strong> · 未收现差额从 CFO 扣回</p></div>
  </div>
  <p class="nb-step-foot" style="color:var(--ff-cash-text);font-weight:600">实例：KO 联营 2,031 M vs 分红 993 M（ASC 323）</p>
</div>
</div>
<div class="nb-fig-stage" data-ff-only="fin" hidden>
<div class="nb-branches">
  <div class="nb-flow">
    <div class="nb-step"><p class="nb-step-title">资产负债表</p><p class="nb-step-text"><strong>完全不并表</strong> · 记金融投资／非上市股权</p></div>
    <span class="nb-arrow" aria-hidden="true"></span>
    <div class="nb-step"><p class="nb-step-title">利润表</p><p class="nb-step-text"><strong>重估进营业外</strong> · 市价或同轮融资涨跌入账</p></div>
    <span class="nb-arrow" aria-hidden="true"></span>
    <div class="nb-step is-core"><p class="nb-step-title">现金流量表</p><p class="nb-step-text"><strong>账面重估零现金</strong> · 仅收息或出售变现入账</p></div>
  </div>
  <p class="nb-step-foot" style="color:var(--ff-slate);font-weight:600">实例：GOOGL FY25 股权公允重估 +24,080 M（ASC 321）</p>
</div>
</div>
<figcaption>点击切换三类持股并账路径（ASC 810 / 323 / 321）。估值核对时，控股留意企业价值（EV）加回少数股东权益（NCI），权益法留意分红转化率，财务投资须剥离重估波动。</figcaption>
</figure>

<span data-text-versions id="nb-e04-text-nci">先看最上档的**控股合并**。按常理猜，占一家子公司 60% 股份，似乎该按 60% 拼进收入、利润和债务；会计准则却不按比例切蛋糕。只要母公司握有控制权、能决定整家子公司怎么花钱和运营，准则就要求把子公司 **100%** 的收入、利润、现金和债务全部并进来，再在利润表最底端和净资产里，把外方合伙人的 40% 单独划出，记成**少数股东权益**（Noncontrolling Interests，简称 NCI）。理顺这一层，估值里一个常见的口径错配就一目了然：算每股收益（EPS）时，我们只能拿扣完 NCI 的**归母净利润**除以总股本；可算 EV / EBITDA 时，分母装的是子公司 100% 的盈利，市值却只买下我们手里的 60%，如果不把分子里的企业价值（EV）加上 NCI，就等于拿 60% 的标价去除 100% 的盈利，会把控股子公司众多的公司误算得格外便宜<span data-text-detail>（KO FY2025 合并净利润 13,137 M 美元，底端扣减少数股东损益 30 M 美元得归母净利润 13,107 M 美元；期末总权益 34,275 M 美元中，2,106 M 美元归属少数股东、32,169 M 美元归属 KO 股东。GOOGL 控股并表的 Waymo 等实体在 2025 年底形成 34 亿美元 NCI，其中 8.41 亿美元为可赎回少数股东权益）</span>。[^ko-10k]<sup>，</sup>[^googl-10k]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<span data-text-versions id="nb-e04-text-eqm">往下走一档，拿不到控制权、却靠董事会席位或深度协议具备**重大影响**（常见 20%–50%）时，就改走**权益法**。KO 在全球参股的独立装瓶商一年合起来做着 1,028 亿美元营收、背着 643 亿美元债务，全都不进 KO 的合并表，KO 只在营业利润下方按持股比例认一行**权益法投资收益**。读这一行最怕把纸面利润当成真金白银：KO 当年认了 20.3 亿美元收益，装瓶商却把一半多利润留着自己扩产，打回 KO 账户的分红只有 9.9 亿美元，没进银行卡的 10.4 亿美元得在经营现金流里扣回去。遇上体量庞大的战略联营公司，这一行还会剧烈甩动净利润——例如 **Microsoft**（MSFT）对 OpenAI 的权益法损益，两年间就从 −48 亿美元税前亏损翻成了 +65 亿美元净收益<span data-text-detail>（KO 2025 年底持有 Coca-Cola Europacific Partners（CCEP）18%、Monster 21%、AC Bebidas 20%、Coca-Cola FEMSA 28%、Coca-Cola HBC 22% 与 Coca-Cola Bottlers Japan 24% 等联营股权，这些联营体全年合计净营收 102,800 M 美元、总负债 64,339 M 美元，KO 资产端仅挂 20,235 M 美元权益法投资，当年确认收益 2,031 M 美元、实收分红 993 M 美元，CFO 扣回未收现差额 1,038 M 美元；MSFT FY2026 因 OpenAI 资本重组稀释确认 65 亿美元税前权益法净收益，增厚净利润 50 亿美元、稀释 EPS 0.67 美元，而 FY2025 同口径为 −48 亿美元税前净亏损；此外，2027-01-01 生效的 IFRS 18／HKFRS 18 将统一把联营与合营企业的权益法损益划入营业利润下方的“投资”类别）</span>。[^ko-10k]<sup>，</sup>[^msft-10k]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<span data-text-versions id="nb-e04-text-eqs">再往下到持股低于 20% 且没有重大影响的**财务投资**，前面 GOOGL 合并桥里的反常一幕也就解开了。这类投资既不并表，也不分享对方经营盈利，改按期末**公允价值**重估，涨跌直接记入营业利润下方的其他收益——二级市场股票随股价浮动，没有公开报价的非上市初创公司，则常在对方新一轮融资时按最新估值重算。GOOGL 2025 年手握 641 亿美元非上市股权，几家被投公司高估值融资就触发了 240.8 亿美元账面浮盈，直接把净利润推到了营业利润上方。这笔浮盈没有给银行账户带来一分经营现金，看搜索和云的真实盈利时，顺手剥离出去就行<span data-text-detail>（无公开报价的非上市股权常采用成本减减值并随可观察同轮融资价格重估的替代法，即 measurement alternative；GOOGL 2025 年底按该替代法计量的非上市股权账面价值达 641 亿美元，其中 456 亿美元当年触发重估，全年在营业外其他收益录得 24,080 M 美元股权证券净收益，较 2024 年的 3,714 M 美元大增，将合并净利润推升至 132,170 M 美元，高于营业利润 129,039 M 美元；跨区对照时，US GAAP ASC 321 将股权公允变动计入净利润，IFRS 9／HKFRS 9／中国 CAS 22 则允许对非交易性权益投资做出不可撤销指定，将重估变动计入其他综合收益（FVOCI）而绕过净利润，且日后处置时累计公允变动亦不得重分类转回净利润，仅在权益内结转留存收益）</span>。[^googl-10k]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<span data-text-versions id="nb-e04-text-vie">最后补一条实务边界：20% 和 50% 只是方便判断的经验线，会计归类最终盯的是控制权与重大影响的实质。比如 KO 对 **Coca-Cola Europacific Partners**（CCEP）的持股只有 18%，没过 20% 这道线，但靠着董事会席位和装瓶体系协议实实在在握有重大影响，依然按权益法核算；反过来，只要一家公司满足**可变利益实体**（Variable Interest Entity，简称 VIE）的主要受益人条件——能主导对方最核心的经营决策并承担主要损益——哪怕投票权不到 50%，也得纳入全额控股合并<span data-text-detail>（国际准则 IFRS 10 与中国大陆 CAS 33 未单设美式 VIE 轨道，统一适用“权力、可变回报及运用权力影响回报的能力”三要素控制模型。此外，母公司与权益法联营公司之间的内部交易同样须按持股比例抵销未实现利润——KO FY2025 附注 6 披露向权益法联营装瓶商净销售额达 19,044 M 美元，相关内部未实现利润已按比例剔除）</span>。[^ko-10k]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

分部怎么切、内部交易和总部开销怎么扣、不同持股比例怎样进表，把这些账一层层核清楚之后，摆在我们面前的才是真正属于母公司股东的盈利和现金底座。不过利润表上算得再干净，债务本息和刚性付款仍挂在集团层面、按日历准点扣款；下一篇[《债务、融资与现金低谷》](/zh/notebook/debt-financing-cash-troughs/)接着看，当经营现金流碰上周期低谷或回款推迟，资产负债表上的到期结构和融资渠道能不能扛过去。

<script src="/notebook/segments-consolidation/ui.js?v=20261127c" defer></script>

[^asc280]: Financial Accounting Standards Board，[Segment Reporting (Topic 280) & ASU 2023-07 Completed Project Summary](https://fasb.org/projects/recently-completed-projects/segment-reporting)，CODM 管理视角、10% 数量门槛、75% 收入覆盖要求及重要分部费用披露规则，2026-11-27 查阅。
[^ko-10k]: The Coca-Cola Company，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm)，2026-02-20 提交 SEC，Item 1（2025-01-01 撤销 Global Ventures 分部）、Consolidated Statements of Income / Balance Sheets / Cash Flows、Note 6（Equity Method Investments）与 Note 20（Operating Segments）。
[^googl-10k]: Alphabet Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm)，2026-02-05 提交 SEC，Consolidated Statements of Income、Note 3（Non-marketable Equity Securities）、Note 7（Other Income (Expense), Net）、Note 10（Waymo / Noncontrolling Interests）与 Note 15（Information about Segments and Geographic Areas）。
[^msft-10k]: Microsoft Corporation，[FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm)，2026-07-29 提交 SEC，Item 7 Summary Results of Operations 与 Other Income (Expense), Net（OpenAI 权益法投资 FY2026 稀释净收益 65 亿美元、FY2025 净亏损 −48 亿美元）。

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线核心篇 NB-E04《分部、共同成本与合并》，承接 NB-E01 与 NB-E03 的公司整体三表认识，把分业务研究接回母公司合并报表。全篇分四节：一、披露分部与研究口径：依 FASB ASC 280 与 ASU 2023-07 解释 CODM 管理视角（GOOGL 由 CEO Sundar Pichai 仅按 Services / Cloud / Other Bets 审阅，不公开 Search 与 YouTube 独立利润；KO 按四大地理大区加 Bottling Investments 审阅，并于 2025-01-01 撤销 Global Ventures 发生分部改组）。二、内部交易抵销与总部共同成本：双案例对照 KO FY2025（五大分部加 Corporate 收入 48,950 扣分部间抵销 −1,009 得合并净营收 47,941；五分部营业利润 15,578 扣 Corporate −1,816 得合并营业利润 13,762，漏扣高估 13.2%；Corporate 占 CapEx 585 / 2,112 = 27.7%）与 GOOGL FY2025（三分部收入 402,963 扣未分配套保 −127 得 402,836；三分部营业利润 145,799 扣 Alphabet-level activities 通用 AI 共享研发与总部费用 −16,760 得 129,039，漏扣高估 13.0%，若同略 Other Bets 则高估 18.8%）。三、互动分部合并桥（ui.js）：在 KO 与 GOOGL 两套真实 10-K 数据间切换，逐项开关分部间抵销、总部共同成本与营业外权益法／公允价值／NCI 调节，实时量化漏扣高估幅度。四、控股合并、少数股东权益与权益法：厘清 ASC 810（>50% 或 VIE 主受益人全额并表并底端扣 NCI：KO 归母净利 13,107 vs 合并 13,137、期末 NCI 2,106；GOOGL Waymo 等期末 NCI 34 亿美元）、ASC 323（20%–50% 重大影响单行合并且现金流只认实收分红：KO 联营收入 102,800 不并表，记权益法利润 2,031 但仅收现分红 993、CFO 扣回 1,038；MSFT FY26 记 OpenAI 权益法净收益 +65 亿美元 vs 上年 −48 亿美元）与 ASC 321（<20% 公允价值／替代法重估进营业外：GOOGL 期末替代法非上市股权 641 亿美元，FY25 录得股权证券净收益 24,080 M 美元）。衔接下一篇 NB-E05《债务、融资与现金低谷》。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-e04-fasb-asc280",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://fasb.org/projects/recently-completed-projects/segment-reporting"
      },
      "required_unit": {
        "locator": "FASB ASC Topic 280 管理视角与 ASU 2023-07（Improvements to Reportable Segment Disclosures）核心条款。",
        "scope": "核对 CODM 身份披露、重要分部费用原则以及经营分部认定口径。",
        "purpose": "核对本篇披露分部口径与研究口径差异的准则依据。"
      },
      "title": "FASB：ASC Topic 280 Segment Reporting 与 ASU 2023-07（Improvements to Reportable Segment Disclosures）",
      "authors": [
        "Financial Accounting Standards Board"
      ],
      "version": "2026-11-27 核对 FASB 官网"
    },
    {
      "source_id": "nb-e04-ko-10k-fy25",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm"
      },
      "required_unit": {
        "locator": "Item 1（Global Ventures 撤销与改组）、Consolidated Statements、Note 6（Equity Method Investments）与 Note 20（Operating Segments）。",
        "scope": "核对 KO FY2025 分部加总收入 48,950、抵销 −1,009、合并收入 47,941；分部营业利润之和 15,578、Corporate −1,816、合并营业利润 13,762；Corporate CapEx 585 / 2,112；权益法收益 2,031、实收联营分红 993、CFO 扣回 −1,038；合并净利 13,137、少数股东损益 30、归母净利 13,107 及期末 NCI 2,106（M 美元）。",
        "purpose": "核对分部抵销、总部费用、分部改组、权益法现金差额与少数股东权益的完整实证。"
      },
      "title": "The Coca-Cola Company：FY2025 Form 10-K（Item 1、Note 6 与 Note 20）",
      "authors": [
        "The Coca-Cola Company"
      ],
      "version": "2026-11-27 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-b01-source-alphabet",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm"
      },
      "required_unit": {
        "locator": "Consolidated Statements of Income、Note 3（Investments）、Note 7（Other Income (Expense), Net）、Note 10（VIE / NCI）与 Note 15（Information about Segments）。",
        "scope": "核对 GOOGL FY2025 CODM（Sundar Pichai）、Google Services（342,721 / 139,404）、Google Cloud（58,705 / 13,910）、Other Bets（1,537 / −7,515）、Hedging −127、合并收入 402,836、Alphabet-level activities −16,760、合并营业利润 129,039、股权证券公允价值净收益 24,080、合并净利润 132,170 及期末 NCI 34 亿美元。",
        "purpose": "核对科技集团共享 AI 研发总部成本、单分部合并多产品线以及财务投资公允价值重估的双案例对照。"
      },
      "title": "Alphabet 2025 Form 10-K",
      "authors": [
        "Alphabet"
      ],
      "version": "本篇材料核查日期：2026-09-24；具体版本与采用范围见正文脚注。"
    },
    {
      "source_id": "nb-e02-msft-10k-fy26",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm"
      },
      "required_unit": {
        "locator": "Item 7 Summary Results of Operations 与 Other Income (Expense), Net 中对 OpenAI 权益法投资损益的披露。",
        "scope": "核对 MSFT FY2026 因 OpenAI 资本重组确认 65 亿美元税前权益法净收益（增厚净利润 50 亿美元、稀释 EPS 0.67 美元），上年同口径为 −48 亿美元税前净亏损。",
        "purpose": "核对大型战略联营投资按权益法进营业外收益、剧烈摆动净利润的真实案例。"
      },
      "title": "Microsoft Corporation：FY2026 Form 10-K（截至 2026-06-30）",
      "authors": [
        "Microsoft Corporation"
      ],
      "version": "2026-11-27 核对 SEC EDGAR"
    }
  ],
  "runtime_reading_log": [],
  "optional_readings": [],
  "export_mode": "public"
}
```

## Sources
- [Alphabet 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm): Alphabet 2025 Form 10-K，Item 5、Note 11、Note 12；股份权利说明，Voting Rights、Liquidation Rights、Conversion。
- [Microsoft Corporation：FY2026 Form 10-K（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm): Microsoft 2026 财年经审计年报（2026 年 7 月 29 日提交 SEC）：总收入 331,839、营业成本 106,374、期末应收账款净额 80,876（上年 69,905）、存货 1,397（上年 938）、应付账款 42,416（上年 27,724）、短期未实现收入 72,965（上年 64,555）及长期未实现收入 2,747（合计 75,712）。Note 6 披露截至 2026-06-30 尚计入应付账款的固定资产资本开支采购达 267 亿美元（上年 69 亿美元）；Note 12 披露全年新增递延收入 194,184、当期确认 185,737（M 美元）。
- [FASB：ASC Topic 280 Segment Reporting 与 ASU 2023-07（Improvements to Reportable Segment Disclosures）](https://fasb.org/projects/recently-completed-projects/segment-reporting): 美国财务会计准则委员会（FASB）分部报告准则 ASC 280 及 2023 年 11 月发布的 ASU 2023-07：确立首席经营决策者（CODM）管理视角、10% 数量门槛与 75% 外部收入覆盖要求，并新增披露 CODM 职位身份及常规向 CODM 汇报的重要分部费用（significant segment expenses）。
- [The Coca-Cola Company：FY2025 Form 10-K（Item 1、Note 6 与 Note 20）](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm): Coca-Cola 2025 财年年报（2026 年 2 月 20 日提交 SEC）：Item 1 披露自 2025 年 1 月 1 日起撤销 Global Ventures 分部并改组至地理大区；Note 20 披露五个经营分部加 Corporate 收入 48,950 M 美元、分部间抵销 −1,009、合并净营收 47,941，五个经营分部营业利润之和 15,578、Corporate 营业亏损 −1,816、合并营业利润 13,762，以及 Corporate 资本开支 585（占全年 2,112 的 27.7%）；Note 6 与主表披露联营企业合计收入 102,800、负债 64,339，KO 录得权益法投资收益 2,031、实收联营现金分红 993（经营现金流扣除未收现差额 −1,038），合并净利润 13,137、少数股东损益 30、归母净利润 13,107，期末少数股东权益 2,106。

## Content relations
```json
[
  {
    "from": "zh-segments-shared-costs-consolidation",
    "relation": "part_of",
    "to": "topic-E",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [三张财报与经营活动](https://ou-liu-red-sugar.github.io/zh/notebook/three-financial-statements/)
- [客户、产品与收费方式](https://ou-liu-red-sugar.github.io/zh/notebook/customers-products-pricing/)
- [收入增长与市场预期](https://ou-liu-red-sugar.github.io/zh/notebook/revenue-growth-expectations/)
- [股东回报：分红、回购与增发](https://ou-liu-red-sugar.github.io/zh/notebook/shareholder-returns-buybacks-issuance/)

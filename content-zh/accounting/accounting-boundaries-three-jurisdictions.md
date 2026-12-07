---
title: "会计的边界、账簿流转与三地体制总图"
description: "理清业务台账与底层总账如何分流生成管理账、法定财报与税务表并通往外部公开年报，建立五大基础会计假设的生效边界，并通过 0016.HK、600519.SH 与 MSFT 最新公开年报对照香港、中国大陆与美国三套账簿体制。"
ac_id: "AC-01"
difficulty: "入门"
depth: "详解"
study_time: "阅读与练习 · 约 20–30 分钟"
revised: "2026-12-08"
period: "法规口径截至 2026-12（含 2027-01-01 生效之 HKFRS 18 提示）；公司年报取自 0016.HK FY25/26、600519.SH FY25 与 MSFT FY26"
math: true
draft: false
---

在投资学笔记[《三张财报与经营活动》](/zh/notebook/three-financial-statements/)里，我们已经从外部股票投资者的位置拆解过 **Microsoft**（MSFT）与 **Coca-Cola**（KO）的公开财报。站在二级市场读财报，手里拿到的是经过审计师签字、已经合并汇总好的成品数字；回到会计学原理，观察方向需要调转到财务报表的上游生产线——看清原始合同、商业发票、银行月结单和内部审批记录，怎样按统一规则汇总成一套会计账簿，再对外生成财务报表与税务申报表。

这一节我们主要关心以下三个内容：

1. 公司内部治理怎样经由业务台账与底层总账，分流生成管理账、法定财报与税务申报表，以及外部投资者最终看到哪一段；
2. 支撑全部记账规则的五大基础会计假设在什么条件下会失灵，破界后会怎样改写财务报表与审计结论；
3. 香港、中国大陆与美国三套账簿体制在准则、凭证、税制、审计与法定追责上的真实分界。

## 从内部治理到外部财报：几种账簿的生成流程 {#ac-01-direction-three-books}

一家正常运转的公司，账务沿着一条从内部治理出发、向外部披露收束的流水线展开，依次会遇到五类名称相近但职责不同的账与表：

- **业务台账（Register / 备查簿）**：复式记账之外的业务登记清单（常见为合同台账、固定资产台账、银行授权台账），按业务进展逐笔留底，本身不受借贷平衡约束，月底用来与会计总账交叉核对。
- **底层总账与明细账（General Ledger &amp; Sub-ledger）**：法定复式记账的唯一底座（Single Source of Truth）。原始合同、Commercial Invoice、验收单与银行回单经内部审批后录成分录，按科目汇总成总账、按客户／供应商／银行账户拆出明细账，严格受借贷平衡约束，月底核对并锁账。
- **由总账分流出的三类账表**：① **管理账**（Management Accounts）按部门、项目和 13 周现金预测拆解经营效率，供董事会内部决策；② **法定财务报表**（Statutory Financial Statements）按 HKFRS 或 SME-FRS 编报、经香港执业会计师法定审计并由董事签署，供股东与银行核验；③ **税务计算表**（Tax Computation）以经审计会计利润为起点，按香港《税务条例》（Cap. 112）做纳税调增调减，报送税务局。

外部股票投资者在二级市场读到的公开年报——也就是投资学笔记 [NB-E01](/zh/notebook/three-financial-statements/) 至 [NB-E06](/zh/notebook/earnings-quality-comparability/) 的分析起点——处在整条流水线的最末端，仅包含分支 ② 合并汇总后的对外披露版本；会计学的日常记录、对账与口径切换全部发生在前三个环节，决定原始经济事实能否完整、可核验地进入账簿并准确分流。

<figure class="flow-figure ac-widget" id="ac-01-fig-direction" data-ac-flow data-ac-lens="overview">
<div class="ff-head"><p class="ff-title">几种账簿的生成流转：从公司内部治理到外部投资者看到的公开财报</p><span class="ff-sub">整条链条始终完整可见 · 点击切换镜头查看机制总览、120 万港元跨年合同追踪或账务控制关口</span></div>
<div class="ac-flow-shell">
<div class="ac-flow-toolbar">
<div class="ac-lens-group" role="group" aria-label="切换流程观察镜头">
<button type="button" class="ac-lens-btn" data-lens-btn="overview" aria-pressed="true">机制总览</button>
<button type="button" class="ac-lens-btn" data-lens-btn="case" aria-pressed="false">追踪 120 万跨年合同</button>
<button type="button" class="ac-lens-btn" data-lens-btn="control" aria-pressed="false">标出账务控制关口</button>
</div>
<span class="ac-flow-hint" data-lens-text data-lens-overview="上游决定真实性，下游决定阅读口径" data-lens-case="场景：香港顾问公司 12 月签 120 万收 40 万定金，次年 1 月交付、2 月收尾款" data-lens-control="高亮节点决定账簿真实性、完整性和对外披露合规边界">上游决定真实性，下游决定阅读口径</span>
</div>
<div class="ac-pipeline">
<div class="ac-pipe-top">
<div class="ac-stage is-control-gate">
<span class="ac-stage-num">01 · 内部治理与业务台账</span>
<strong>授权审批、原始凭证与台账</strong>
<p data-lens-text data-lens-overview="合同、Commercial Invoice、验收单与银行回单按审批流归档，并记入合同／资产等业务台账（备查登记，不受借贷约束）。" data-lens-case="12 月签 120 万顾问合同登进合同台账；客户电汇 40 万定金入对公银行账户，留存银行回单与签单审批。" data-lens-control="签约审批与付款执行分离，原始单据与银行回单完整归档（香港 Cap. 622 s. 377 要求保存满 7 年）。">合同、Commercial Invoice、验收单与银行回单按审批流归档，并记入合同／资产等业务台账（备查登记，不受借贷约束）。</p>
</div>
<div class="ac-pipe-conn" aria-hidden="true"></div>
<div class="ac-stage is-core is-control-gate">
<span class="ac-stage-num">02 · 统一底层总账</span>
<strong>总账（GL）与明细账</strong>
<p data-lens-text data-lens-overview="全部审验凭证经复式分录汇入唯一底层总账与明细账；月末与业务台账、银行月结单逐项核平并锁账。" data-lens-case="12 月录银行存款 +40 万、合同负债 +40 万（当年收入为 0）；次年 1 月凭客户验收单全额确认收入 120 万并挂应收 80 万。" data-lens-control="月末完成银行余额调节、总账与合同台账核平、手工调整分录复核，关账后锁定历史账期。">全部审验凭证经复式分录汇入唯一底层总账与明细账；月末与业务台账、银行月结单逐项核平并锁账。</p>
</div>
</div>
<div class="ac-pipe-fork-bar" aria-hidden="true"><div class="ac-pipe-fork-drops"><span></span><span></span><span></span></div></div>
<div class="ac-fork-col">
<div class="ac-branch is-control-gate">
<div class="ac-branch-head"><strong>① 管理账</strong><span>对内 · 经营决策</span></div>
<p data-lens-text data-lens-overview="按部门、项目毛利与 13 周现金预测拆解，不受法定报表格式限制。" data-lens-case="12 月即在管线与现金预测反映：新签单 120 万、已到账 40 万、预计 2 月回款 80 万。" data-lens-control="按月追踪预算偏差、应收账龄与其他应收／往来异常，数据口径须可追溯回底层总账。">按部门、项目毛利与 13 周现金预测拆解，不受法定报表格式限制。</p>
</div>
<div class="ac-branch is-statutory is-control-gate">
<div class="ac-branch-head"><strong>② 法定财务报表</strong><span>审计 · 银行</span></div>
<p data-lens-text data-lens-overview="按 HKFRS / SME-FRS 编报，经香港执业会计师法定审计并由董事签字。" data-lens-case="12 月年结利润表收入严格为 0，资产负债表列示现金 40 万与合同负债 40 万；120 万收入落入次年。" data-lens-control="经外部审计核验调整分录、关联方往来附注（s. 383）与可分配利润红线（s. 297）后定稿签署。">按 HKFRS / SME-FRS 编报，经香港执业会计师法定审计并由董事签字。</p>
</div>
<div class="ac-branch is-tax">
<div class="ac-branch-head"><strong>③ 税务计算表</strong><span>报税 · IRD</span></div>
<p data-lens-text data-lens-overview="以经审计会计利润为起点，按税法做折旧免税额、不可扣税项与来源地调节。" data-lens-case="基于经审计利润起算利得税，不因 12 月提前收到 40 万定金就提前纳税。" data-lens-control="留存纳税调增调减明细与税务亏损结转台账，确保税会差异公开可追溯。">以经审计会计利润为起点，按税法做折旧免税额、不可扣税项与来源地调节。</p>
</div>
</div>
<div class="ac-pipe-vlink is-from-mid" aria-hidden="true"><span></span></div>
<div class="ac-stage is-ext">
<div class="ac-ext-head"><span class="ac-stage-num">04 · 流水线末端（仅来自 ②）</span><strong>外部投资者看到的公开年报</strong></div>
<p data-lens-text data-lens-overview="上市公司经合并与公开披露后，二级市场仅见分支 ② 汇总出的三张主表与附注，无从直查上游台账、审批流与银企调节。" data-lens-case="只见年末合并现金增 40 万、合同负债增 40 万；凭三表勾稽倒推生意景气度，不承担编报法定责任。" data-lens-control="外部读表（投资学 NB-E01–E06）只能在成品阶段事后辨识异常；账簿的完整性由上游 01–03 关决定。">上市公司经合并与公开披露后，二级市场仅见分支 ② 汇总出的三张主表与附注，无从直查上游台账、审批流与银企调节。</p>
</div>
</div>
<p class="ac-flow-foot" data-lens-text data-lens-overview="整条流转的底线纪律：业务台账与底层总账每月互核，三路输出共用同一套真实底账，差异靠透明口径与调节表说明。" data-lens-case="同一笔 120 万合同在管理账（12 月看签单与现金）、法定财报（次年 1 月确收）和税务表里各司其职，且全部能追回同一份合同与银行回单。" data-lens-control="如果省掉 01–02 关、只在年底拼凑分支 ② 和 ③，日常经营与期末审计都会失去凭证底账支撑，极易触发范围受限保留意见。">整条流转的底线纪律：业务台账与底层总账每月互核，三路输出共用同一套真实底账，差异靠透明口径与调节表说明。</p>
</div>
<figcaption>点击上方三个镜头，在同一张流转图上切换“机制定义”“120 万跨年合同实数”与“账务控制关口”。</figcaption>
</figure>

<span data-text-versions id="ac-01-text-threebooks">中小私营公司在账务上最容易滑向一种省事做法：平时只看银行卡余额，不做月度关账，到了年底把一沓银行月结单和发票交给外包代账机构，按“尽量少交税、能报税就行”的思路凑出一套年报。这种做法会同时破坏两件事——董事会全年拿不到准确的月度经营毛利和应收账龄，只能凭感觉做预算；到了银行授信、外部融资或税务抽查时，又会因为日常凭证残缺、收入成本跨期错配而拿不到干净的审计意见<span data-text-detail>（尤其需要区分“合法的税会差异调节”与“违法的两套账”：合法做法只有一套真实完整的企业总账，对外按会计准则出财务报表，报税时另附一张公开可追溯的利得税计算表或企业所得税纳税调整表说明差额；违法“两套账”则是用私人账户收款、隐匿销售或虚列费用，人为制造一套对内看真实利润、一套对外少报税的假账。在内地 2024 年 7 月 1 日施行的新《会计法》下，伪造变造会计资料或授意指使造假的单位罚款与直接负责主管人员处罚均大幅加重；在香港《税务条例》Cap. 112 与《公司条例》Cap. 622 下，隐瞒入息或签署虚假账目同样面临高额罚金与刑事风险）</span>。[^hk-cap622]<sup>，</sup>[^prc-acclaw]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 五大基础会计假设：记账规则的生效边界 {#ac-01-assumptions}

会计记账的所有具体规则都站在五条基础假设之上：**会计主体**（Accounting Entity）、**持续经营**（Going Concern）、**会计分期**（Periodicity）、**货币计量**（Monetary Unit）与**权责发生制**（Accrual Basis）。平时它们退在背景里几乎不被察觉；一旦其中某一条前提在真实企业里被击穿，整份财务报表就会立刻变形。把每条假设分别落到一桩真实公开案例上，能直观看到破界后的真实后果与账务识别抓手：[^evergrande-prop]<sup>，</sup>[^evergrande-gc]<sup>，</sup>[^ua-sec]<sup>，</sup>[^meli-asc830]<sup>，</sup>[^worldcom-costco]

<figure class="flow-figure ac-widget" id="ac-01-fig-assumptions" data-ac-tabs>
<div class="ff-head"><p class="ff-title">五大基础会计假设：真实企业破界样本与账务识别要点</p><span class="ff-sub">按假设切换 · 每条假设对应一桩公开监管或年报真实案例</span></div>
<div class="ac-tablist" role="tablist" focusgroup="tablist nomemory" aria-label="五大基础会计假设">
<button type="button" class="ac-tab" role="tab" id="ac01-a-entity" aria-selected="true" focusgroupstart>会计主体</button>
<button type="button" class="ac-tab" role="tab" id="ac01-a-gc" aria-selected="false">持续经营</button>
<button type="button" class="ac-tab" role="tab" id="ac01-a-period" aria-selected="false">会计分期</button>
<button type="button" class="ac-tab" role="tab" id="ac01-a-currency" aria-selected="false">货币计量</button>
<button type="button" class="ac-tab" role="tab" id="ac01-a-accrual" aria-selected="false">权责发生制</button>
</div>
<div class="ac-panels">
<div class="ac-panel" role="tabpanel" aria-labelledby="ac01-a-entity" tabindex="0">
<div class="ac-panel-inner">
<div class="ac-assume-sheet">
<div class="ac-assume-case">
<div class="ac-assume-case-head"><strong>真实案例 · Evergrande Property Services（6666.HK）134 亿元存款质押案</strong><span>HKEX 独立调查与纪律处分（2022–2023）</span></div>
<p>6666.HK 于 2022 年 3 月在年报审计中曝出，旗下 6 家子公司于 2020 年 12 月至 2021 年 8 月间将约 134 亿元（占 IPO 募资逾半）银行定期存款质押为关联方借款提供担保，款项经中间渠道回流母公司 China Evergrande（3333.HK）并遭银行强制划扣。公司停牌 16 个月，多名涉事董事遭香港联交所裁定“不适合担任董事”。</p>
</div>
<div class="ac-assume-grid">
<div class="ac-assume-box"><h4>正常运作前提</h4><p>每一家法人的资产、负债、收入与费用严格独立于控股股东、董事个人及其他关联公司，哪怕同属一个集团也不得无协议混用资金。</p></div>
<div class="ac-assume-box is-check"><h4>账务识别与边界要点</h4><p>重点体现在受限资金、“其他应收款”与关联方／股东往来科目；在香港 Cap. 622 下，公私混用或违规向董事及控权实体垫资直接触碰第 11 部贷款限制与 s. 383 强制披露红线。</p></div>
</div>
</div>
</div>
</div>
<div class="ac-panel" role="tabpanel" aria-labelledby="ac01-a-gc" hidden="until-found">
<div class="ac-panel-inner">
<div class="ac-assume-sheet">
<div class="ac-assume-case">
<div class="ac-assume-case-head"><strong>真实案例 · China Evergrande（3333.HK）2022 年报无法表示意见</strong><span>HKEX 2022 年报 · Prism 依 HKSA 出具</span></div>
<p>截至 2022 年 12 月 31 日，3333.HK 合并总负债约 2.44 万亿元、名义总资产约 1.83 万亿元，已严重资不抵债且面临多项债务重组与流动性不确定性。香港执业核数师 Prism Hong Kong and Shanghai Limited（上会栢诚）以“与持续经营相关的多项不确定性”为由，拒绝发表审计意见（Disclaimer of Opinion）。</p>
</div>
<div class="ac-assume-grid">
<div class="ac-assume-box"><h4>正常运作前提</h4><p>假定公司在可预见的未来（至少未来 12 个月）将继续正常经营、不会被迫停业或低价变卖清算，历史成本计价与分年折旧才有依据。</p></div>
<div class="ac-assume-box is-check"><h4>账务识别与边界要点</h4><p>关键看未来 12 个月流动性缺口与到期债务展期安排；即便尚未资不抵债，只要存在重大不确定性，香港审计报告也须依 HKSA 570 单列独立警示段，直接影响融资与估值。</p></div>
</div>
</div>
</div>
</div>
<div class="ac-panel" role="tabpanel" aria-labelledby="ac01-a-period" hidden="until-found">
<div class="ac-panel-inner">
<div class="ac-assume-sheet">
<div class="ac-assume-case">
<div class="ac-assume-case-head"><strong>真实案例 · Under Armour（UAA）连续 6 季跨期提前拉单</strong><span>SEC 2021-05-03 执法令 · 900 万美元罚款</span></div>
<p>2015 Q3 至 2016 Q4 连续 6 个季度，UAA 为维持季度营收增速达标，累计将 4.08 亿美元原本属于后续季度的客户订单提前拉入当季发货（仅 2015 Q4 就从 2016 Q1 拉回约 9,900 万美元），对外归因于“品牌强劲需求”却隐瞒了透支下季业绩的事实，最终支付 900 万美元 SEC 民事罚款和解。</p>
</div>
<div class="ac-assume-grid">
<div class="ac-assume-box"><h4>正常运作前提</h4><p>将连续经营切分成月度、季度与财年，每一期间只确认本期间真正完成交付的收入与发生的费用，禁止跨期腾挪数字。</p></div>
<div class="ac-assume-box is-check"><h4>账务识别与边界要点</h4><p>集中暴露于结账日前后 7 天的发货与验收截止期（Cutoff）：季末／年末最后两周营收异常冲高伴随次月初集中退货，以及关账后未锁期导致的回溯改账。</p></div>
</div>
</div>
</div>
</div>
<div class="ac-panel" role="tabpanel" aria-labelledby="ac01-a-currency" hidden="until-found">
<div class="ac-panel-inner">
<div class="ac-assume-sheet">
<div class="ac-assume-case is-mixed">
<div class="ac-assume-case-head"><strong>真实案例 · MercadoLibre（MELI）阿根廷高通胀重计量</strong><span>SEC Form 10-K · US GAAP ASC 830（2018-07-01 起）</span></div>
<p>2018 年上半年阿根廷三年累计通胀率突破 100%，MELI 自 2018 年 7 月 1 日起按 ASC 830-10-45-12 将阿根廷子公司认定为高通胀经济体，放弃当地比索（ARS）作为功能货币、改以母公司美元（USD）重新计量；货币性资产与负债的汇率贬值损益不再暂存其他综合收益（OCI），直接计入当期净利润。</p>
</div>
<div class="ac-assume-grid">
<div class="ac-assume-box"><h4>正常运作前提</h4><p>所有交易统一换算为单一功能货币计量，并假定该货币的购买力在报告期内保持相对稳定；一旦发生恶性通胀，历史成本数字立刻失去可比性。</p></div>
<div class="ac-assume-box is-check"><h4>账务识别与边界要点</h4><p>功能货币须按主要收支经济环境确定（港美可自选，大陆原则上用人民币）；多币种业务期末须按收盘汇率重估货币性项目，区分损益表汇兑损益与 OCI 报表折算差额。</p></div>
</div>
</div>
</div>
</div>
<div class="ac-panel" role="tabpanel" aria-labelledby="ac01-a-accrual" hidden="until-found">
<div class="ac-panel-inner">
<div class="ac-assume-sheet">
<div class="ac-assume-case is-mixed">
<div class="ac-assume-case-head"><strong>正反样本 · Costco（COST）会员费递延 vs WorldCom（2002）线路费资本化</strong><span>SEC 10-K 与 2002-06-27 欺诈起诉</span></div>
<p><strong>正面守规</strong>：COST 办卡当天全额预收一年会员费现金，但账簿严格挂入流动负债“递延会员费”，按 12 个月每月确认 1/12 收入。<strong>反面破界</strong>：WorldCom 在 2001 年至 2002 Q1 将约 38.5 亿美元日常电信线路费用违规资本化为固定资产，把亏损改写成 2001 年 14 亿美元账面利润，随即破产并催生 Sarbanes-Oxley Act。</p>
</div>
<div class="ac-assume-grid">
<div class="ac-assume-box"><h4>正常运作前提</h4><p>收入在履约完成、控制权转移时确认，费用在经济消耗发生时确认；收钱不等于赚到收入，花钱买长期资产也不等于当天全额计费。</p></div>
<div class="ac-assume-box is-check"><h4>账务识别与边界要点</h4><p>收款端看预收款是否严格挂入合同负债、确收是否对应验收交付证据；支出端看日常运营费用是否被异常资本化进固定或无形资产，造成利润与资本开支同时失真。</p></div>
</div>
</div>
</div>
</div>
</div>
<figcaption>五桩案例横跨港股、美股与跨境通胀场景：会计假设绝非教科书里的空泛前提，每一条被击穿都会直接改写审计结论、监管处罚或企业存亡。</figcaption>
</figure>

把这五桩真实案例拉回中小香港私营公司的日常场景，最容易反复出错的是**会计主体**与**权责发生制 × 会计分期**这两组边界。哪怕规模远小于 6666.HK 或 WorldCom，只要股东习惯用公司卡垫付私人开销、或者年底把 12 月刚收到的 40 万预付款提前记进当年收入，背后破坏的正是同一条底层规则——前者触发香港 Cap. 622 董事贷款红线，后者直接导致当期多交利得税并在年度审计的截止期测试中被执业会计师要求调回。

## 香港、中国大陆与美国：三地账簿体制与真实年报对照 {#ac-01-three-jurisdictions}

复式记账的守恒原理全球一致，但账簿一旦落地到具体司法管辖区，背后的法律约束、凭证形态、准则档位和审计要求会出现鲜明分化。一家香港公司在日常经营中，常常同时面对本地审计与税务局、中国大陆的子公司或供应商，以及美国的客户、云服务商或合作实体。把三套体制放到同一张画布上并列，再用 **Sun Hung Kai Properties**（0016.HK）FY2025/26、**Kweichow Moutai**（600519.SH）FY2025 与 **Microsoft**（MSFT）FY2026 三份最新公开年报作为标本对照，能一次性立住跨法域的制度坐标。[^shkp-fy26]<sup>，</sup>[^moutai-fy25]<sup>，</sup>[^msft-fy26]

<figure class="flow-figure ac-widget" id="ac-01-fig-jurisdictions" data-ac-tabs>
<div class="ff-head"><p class="ff-title">香港 × 中国大陆 × 美国：五维账簿体制与真实公开年报原件标本</p><span class="ff-sub">点击切换法域 · 左侧看该法域五项制度骨架，右侧看最新真实年报核验字段</span></div>
<div class="ac-tablist" role="tablist" focusgroup="tablist nomemory" aria-label="三地账簿体制对照">
<button type="button" class="ac-tab" role="tab" id="ac01-j-hk" aria-selected="true" focusgroupstart>香港（主视角）· 0016.HK</button>
<button type="button" class="ac-tab" role="tab" id="ac01-j-prc" aria-selected="false">中国大陆 · 600519.SH</button>
<button type="button" class="ac-tab" role="tab" id="ac01-j-us" aria-selected="false">美国 · MSFT</button>
</div>
<div class="ac-panels">
<div class="ac-panel" role="tabpanel" aria-labelledby="ac01-j-hk" tabindex="0">
<div class="ac-panel-inner">
<div class="ac-juris-spread">
<dl class="ac-pillar-list">
<div class="ac-pillar-row"><dt>会计准则</dt><dd>HKICPA 三档并行：完整 <strong>HKFRS</strong>（与 IFRS 趋同，2027-01-01 起实施 HKFRS 18）、<strong>HKFRS for PE</strong>，以及满足 Cap. 622 s. 359 报告豁免的小型／合资格私人公司可用 <strong>SME-FRS</strong>。</dd></div>
<div class="ac-pillar-row"><dt>科目与财年</dt><dd>无全国强制编号，企业自建科目表（CoA）；财年截止日可自选（常见 3 月 31 日、6 月 30 日或 12 月 31 日）；记账货币依功能货币确定。</dd></div>
<div class="ac-pillar-row"><dt>凭证与税制</dt><dd>无增值税发票体系，依赖合同、Commercial Invoice、验收／物流单与银行流水闭环；利得税实行两级制（首 200 万港元 8.25%，其后 16.5%）与地域来源原则。</dd></div>
<div class="ac-pillar-row"><dt>法定审计</dt><dd><strong>全员强制</strong>：依 Cap. 622 s. 405，除依法宣告不活动（s. 447）外，所有有限公司无论营收大小每年均须由香港 CPA (Practising) 依 HKSA 审计。报告豁免不免审计。</dd></div>
<div class="ac-pillar-row"><dt>法定追责</dt><dd>Cap. 622 s. 373/377/379/387 规定董事须保存足以随时解释交易的日常账簿至少 <strong>7 年</strong>（与 Cap. 112 s. 51C 并行），并签署资产负债表。</dd></div>
</dl>
<div class="ac-specimen">
<div class="ac-specimen-head"><strong>Sun Hung Kai Properties（0016.HK）</strong><span>FY2025/26 年报原件</span></div>
<dl class="ac-specimen-kv">
<div><dt>注册地与法规</dt><dd>香港 · Cap. 622</dd></div>
<div><dt>财年截止日</dt><dd>2026-06-30（非自然年）</dd></div>
<div><dt>报告准则与币种</dt><dd>HKFRS · 港元（HKD）</dd></div>
<div><dt>年度营收</dt><dd>941.94 亿港元（94,194 M）</dd></div>
<div><dt>账面归母净利</dt><dd>214.26 亿港元（21,426 M）</dd></div>
<div><dt>基础溢利（剔除重估）</dt><dd>228.50 亿港元（22,850 M）</dd></div>
<div><dt>法定审计师</dt><dd>Deloitte Touche Tohmatsu（HKSA 无保留）</dd></div>
</dl>
<p class="ac-specimen-tell">制度特征抓手：账面净利与基础溢利相差 <strong>14.24 亿港元</strong>，直观暴露 HKFRS 允许投资性房地产公允价值变动进损益表，而 Cap. 622 s. 297 法定分红只认已变现利润。</p>
</div>
</div>
</div>
</div>
<div class="ac-panel" role="tabpanel" aria-labelledby="ac01-j-prc" hidden="until-found">
<div class="ac-panel-inner">
<div class="ac-juris-spread">
<dl class="ac-pillar-list">
<div class="ac-pillar-row"><dt>会计准则</dt><dd>财政部<strong>《企业会计准则》（PRC CAS）</strong>（与 IFRS 实质趋同，但在长期资产减值禁止转回、固定资产仅历史成本等处更审慎），小微企业可选《小企业会计准则》。</dd></div>
<div class="ac-pillar-row"><dt>科目与财年</dt><dd>财政部统一规定一级科目编号与名称（如 1002 银行存款、1122 应收账款、2221 应交税费）；<strong>强制自然年</strong>（1 月 1 日至 12 月 31 日）；原则上以人民币为本位币。</dd></div>
<div class="ac-pillar-row"><dt>凭证与税制</dt><dd>增值税价外税与“以票控税”体系（专票／普票、进销项抵扣与四流合一），利润表单列“税金及附加”；企业所得税按年度汇算清缴作纳税调整。</dd></div>
<div class="ac-pillar-row"><dt>法定审计</dt><dd>上市公司、金融机构及特定企业强制依中国注册会计师审计准则（CSA）审计；一般内资非上市中小企业无普遍年度法定审计义务。</dd></div>
<div class="ac-pillar-row"><dt>法定追责</dt><dd>2024 修订《会计法》（2024-07-01 施行）明确<strong>单位负责人</strong>对会计资料真实性、完整性负责，并大幅提高伪造会计资料与授意造假的罚款和法律责任。</dd></div>
</dl>
<div class="ac-specimen">
<div class="ac-specimen-head"><strong>Kweichow Moutai（600519.SH）</strong><span>2025 年年度报告原件</span></div>
<dl class="ac-specimen-kv">
<div><dt>注册地与法规</dt><dd>中国大陆 · 《会计法》</dd></div>
<div><dt>财年截止日</dt><dd>2025-12-31（强制自然年）</dd></div>
<div><dt>报告准则与币种</dt><dd>PRC CAS · 人民币（RMB）</dd></div>
<div><dt>营业总收入</dt><dd>1,720.54 亿元</dd></div>
<div><dt>其中：营业收入 / 利息</dt><dd>1,688.38 亿 / 32.16 亿元</dd></div>
<div><dt>归母净利润</dt><dd>823.20 亿元</dd></div>
<div><dt>法定审计师</dt><dd>天健会计师事务所（CSA 标准无保留）</dd></div>
</dl>
<p class="ac-specimen-tell">制度特征抓手：严格对齐自然年；因合并报表包含持牌集团财务公司，按 PRC CAS 列报规范将 <strong>32.16 亿元</strong>金融利息收入与 1,688.38 亿元营业收入并列汇总为“营业总收入”。</p>
</div>
</div>
</div>
</div>
<div class="ac-panel" role="tabpanel" aria-labelledby="ac01-j-us" hidden="until-found">
<div class="ac-panel-inner">
<div class="ac-juris-spread">
<dl class="ac-pillar-list">
<div class="ac-pillar-row"><dt>会计准则</dt><dd><strong>US GAAP</strong>（FASB Accounting Standards Codification, ASC），规则导向细密，在允许存货 LIFO、研发常规费用化、长期资产减值两步法且禁止转回上与 HKFRS/CAS 分歧明显。</dd></div>
<div class="ac-pillar-row"><dt>科目与财年</dt><dd>企业自建 CoA；财年截止日可依行业淡旺季自选（如 6 月 30 日或 52/53 周财年）；私营企业常区分报税用的 Tax Basis 与对外融资用的 GAAP Basis。</dd></div>
<div class="ac-pillar-row"><dt>凭证与税制</dt><dd>无联邦增值税；州／地方销售税（Sales Tax）由卖方代收代缴、挂流动负债不进损益；联邦与州两层所得税，依赖 PO、Invoice、Receipt 与银行流水闭环。</dd></div>
<div class="ac-pillar-row"><dt>法定审计</dt><dd><strong>非上市私营公司无联邦法定强制审计</strong>（常由银行贷款契约或 VC/PE 投资协议触发）；上市公司须接受 PCAOB 准则下的财报审计与 SOX 404 内控审计。</dd></div>
<div class="ac-pillar-row"><dt>法定追责</dt><dd>州公司法（如特拉华州）设定董事信义义务；上市公司高管须依 SOX 302/906 对财报真实性与内控有效性亲笔认证，IRS 对税基实施独立稽查。</dd></div>
</dl>
<div class="ac-specimen">
<div class="ac-specimen-head"><strong>Microsoft Corporation（MSFT）</strong><span>FY2026 Form 10-K 原件</span></div>
<dl class="ac-specimen-kv">
<div><dt>注册地与申报</dt><dd>美国华盛顿州 · SEC 10-K</dd></div>
<div><dt>财年截止日</dt><dd>2026-06-30（2026-07-29 提交）</dd></div>
<div><dt>报告准则与币种</dt><dd>US GAAP · 美元（USD）</dd></div>
<div><dt>年度总收入</dt><dd>3,318.39 亿美元（331,839 M）</dd></div>
<div><dt>GAAP 净利润</dt><dd>1,337.49 亿美元（133,749 M）</dd></div>
<div><dt>剩余履约义务（RPO）</dt><dd>6,840 亿美元</dd></div>
<div><dt>审计师与准则</dt><dd>Deloitte &amp; Touche LLP（PCAOB 双无保留）</dd></div>
</dl>
<p class="ac-specimen-tell">制度特征抓手：同为 6 月 30 日结账且由 Deloitte 体系审计，但 MSFT 10-K 内含<strong>两份独立审计意见</strong>——除财务报表本身外，还依 PCAOB 对 COSO 2013 内控有效性单独出具意见。</p>
</div>
</div>
</div>
</div>
</div>
<figcaption>三家公司原件均来自最新公开年报（0016.HK FY25/26、600519.SH FY25、MSFT FY26 Form 10-K）。对照年报扉页与独立审计报告，就能直接读出三套账簿体制的制度差异。</figcaption>
</figure>

把这三套坐标摆在一起，有两个极容易踩空的跨法域错觉会立刻暴露出来。第一，习惯中国大陆或美国私营企业做法的人，常以为“初创香港公司营业额不大，先不请审计师、等做大了再审”。但在香港《公司条例》（Cap. 622）第 405 条下，只要公司不是依法通过特别决议宣告的**不活动公司（dormant，s. 447）**，哪怕全年只有几笔银行流水甚至零营收，也必须接受香港执业会计师（CPA (Practising)）的年度法定审计。[^hk-cap622]

<span data-text-versions id="ac-01-text-hk-exemption">第二，香港没有内地式的税务局统一发售增值税发票系统，这并不意味着香港对凭证的要求更宽松；恰恰相反，因为缺少外部税务发票平台背书，香港审计师和税务局会更严密地核验商业合同、Commercial Invoice、发货或服务验收单、银行月结单与董事会批准记录组成的自洽证据链<span data-text-detail>（同时需要注意：符合 Cap. 622 s. 359 报告豁免的小型私人公司——即年营收不超过 1 亿港元、总资产不超过 1 亿港元、雇员不超过 100 人，满足三项中至少两项——可以改用简化的 SME-FRF &amp; SME-FRS 编报，免去公允价值计量、递延税项与现金流量表等复杂披露，显著降低做账与审计成本；但它豁免的是“报告披露复杂度”，绝不豁免年度法定审计。如果公司计划向香港银行申请较大授信、引入机构投资人或纳入采用 IFRS 的集团合并，提前采用完整 HKFRS 往往比日后重编历史报表更稳妥。此外，若采用完整 HKFRS，2027 年 1 月 1 日起强制生效的 HKFRS 18 将取代 HKAS 1，把利润表固定划分为经营、投资、筹资、所得税与终止经营五大类并强制列示营业利润小计，我们在 AC-04 与 AC-11 会专题拆解）</span>。[^hkicpa-frameworks]<sup>，</sup>[^hkfrs18]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 一套账簿的六项基础设定 {#ac-01-ledger-parameters}

在下一篇正式写入第一笔借贷分录之前，任何一家有限公司的账簿都需要先把六个坐标系参数定死；缺少其中任意一项，会计期间、币种折算或准则口径就会在入账时产生歧义：

1. **法人会计主体与财年截止日**：先界定独立核算的法人边界（单家公司还是合并集团）以及会计年度起止日（大陆强制 12 月 31 日，香港与美国可自选如 3 月 31 日、6 月 30 日或 12 月 31 日），由此锁定每年的结账截止点与税务申报周期。
2. **功能货币与账户范围**：依据主要现金收支所处的经济环境确定功能货币（Functional Currency），并把公司名下全部银行账户、多币种账户及第三方支付账户纳入总账科目表，避免出现脱离总账核算的体外资金池。
3. **适用报告准则档位**：明确账簿对外编报采用的准则框架——例如香港私人公司在完整 HKFRS、HKFRS for PE 与 SME-FRS 之间的档位，或中国大陆 CAS 与美国 US GAAP——它直接决定研发支出、租赁、公允价值与递延税项的后续分录规则。
4. **原始凭证证据链与保存期**：按所在法域规定确定入账所需的原始单据组合（如香港的合同、Commercial Invoice、验收单与银行回单，或大陆的增值税发票与四流合一凭证）及法定保存年限（香港 Cap. 622 s. 377 与 Cap. 112 s. 51C 为 7 年）。
5. **记账与外部鉴证的独立分界**：区分日常账簿编制（内部或外包记账）与外部独立审计的职责边界，确保财务报表在进入审计程序前有完整、可追溯的总账、明细账与凭证底稿。
6. **公私边界与关联方清单**：明确划出股东、董事及受同一控制关联实体的范围，确保公司账簿不混入私人支出，并在涉及关联往来时按对应法域（如 Cap. 622 s. 383、HKAS 24）单独设明细科目核算与披露。

## 基础练习与真实案例演练 {#ac-01-exercises}

会计基础概念如果不放进具体判断与真实年报里检验，很容易停在字面印象。下面三道练习分别检验三地制度识别、香港私营公司账务合规边界，以及 0016.HK、600519.SH、MSFT 三份真实年报原件里的制度线索。建议先自行作答，再展开分步解析核对。

<div class="ac-problem ac-widget" data-ac-quiz>
<div class="ac-ex-head"><span class="ac-ex-tag">01 · 实时自测</span><span class="ac-ex-source">0016.HK FY25/26 · 600519.SH FY25 · MSFT FY26 · Cap. 622</span></div>
<p class="ac-ex-prompt">一家在香港注册成立的私人有限公司，当年营收 2,800 万港元、总资产 4,500 万港元、全职雇员 14 人，不属任何集团成员。顾问提出：“公司满足《公司条例》小型私人公司门槛，今年可申请免除年度审计，只需提交简化管理账报税。”下面哪一项判断准确？</p>
<div class="ac-quiz-options" role="group" aria-label="练习 1 选项">
<button type="button" class="ac-quiz-opt" data-quiz-choice data-correct="false" data-reason="不准确。满足 s. 359 门槛只能适用 SME-FRS 简化报表披露，不免除年度法定审计。"><span class="ac-quiz-key" aria-hidden="true"><span>A</span></span><span>顾问说法正确：满足营收与资产均不超过 1 亿港元的门槛即可免审。</span></button>
<button type="button" class="ac-quiz-opt" data-quiz-choice data-correct="true" data-reason="判断准确。Cap. 622 s. 359 给的是“报告豁免”（可用 SME-FRS 简化披露），但 s. 405 强制所有非不活动香港有限公司接受年度 CPA 审计；唯一免审情形是依 s. 447 正式宣告为不活动公司（dormant）。"><span class="ac-quiz-key" aria-hidden="true"><span>B</span></span><span>顾问混淆了“报告豁免”与“审计豁免”：该公司可用 SME-FRS 简化编报，但仍须经香港 CPA 完成年度法定审计。</span></button>
<button type="button" class="ac-quiz-opt" data-quiz-choice data-correct="false" data-reason="不准确。是否需要审计与是否盈利或规模大小无关，只要公司非依法宣告不活动，就必须接受年度审计。"><span class="ac-quiz-key" aria-hidden="true"><span>C</span></span><span>只要当年应评税利润低于 200 万港元（适用 8.25% 优惠税率）就可以免审。</span></button>
<button type="button" class="ac-quiz-opt" data-quiz-choice data-correct="false" data-reason="不准确。香港私营公司与美国私营公司不同：美国无联邦法定强制审计，香港则是法律层面全员强制审计。"><span class="ac-quiz-key" aria-hidden="true"><span>D</span></span><span>私营公司无需法定审计，只有银行贷款合同要求时才需要聘请审计师。</span></button>
</div>
<p class="ac-quiz-feedback" data-quiz-feedback hidden aria-live="polite"></p>
<details class="ac-solution">
<summary>展开完整法条依据与三地对比解析</summary>
<div class="ac-solution-body">
<p><strong>正确选项：B。</strong></p>
<ul>
<li><strong>香港口径</strong>：该公司三项指标（营收 2,800 万 ≤ 1 亿港元、总资产 4,500 万 ≤ 1 亿港元、雇员 14 人 ≤ 100 人）全部达标，自动符合 Cap. 622 s. 359 小型私人公司报告豁免，可采用 <strong>SME-FRF &amp; SME-FRS</strong> 编制简化财务报表（豁免递延税项、公允价值计量及现金流量表等）。但 s. 405 强制审计不设规模门槛，除依法宣告 s. 447 不活动公司外均须由香港执业会计师审计。</li>
<li><strong>为何容易混淆</strong>：选项 D 是<strong>美国私营公司</strong>的典型规则，选项 A 则常与英国、新加坡的小公司审计豁免或中国大陆一般内资中小企业的实务混淆。跨法域履职时绝不能把内地或美国的免审经验直接平移到香港。</li>
</ul>
</div>
</details>
</div>

<div class="ac-problem ac-widget">
<div class="ac-ex-head"><span class="ac-ex-tag">02 · 账务边界排雷</span><span class="ac-ex-source">香港私营有限公司 12 月 31 日财年结账前夕（教学设定）</span></div>
<p class="ac-ex-prompt">一家以 12 月 31 日为财年截止日的香港贸易兼技术服务公司，在年结前出现以下三项账务提议。请逐项判断它们分别触碰了哪条会计假设或制度边界，以及按会计与税法口径应如何处理：</p>
<ol>
<li>销售总监提出：客户已于 12 月 26 日银行电汇年度维保费 60 万港元，合同服务期为次年 1 月 1 日至 12 月 31 日，既然钱已经进了公司账户，建议计入当年收入以完成年度业绩考核。</li>
<li>兼职会计提出：公司今年新购一批 50 万港元办公电脑与服务器，香港税务局允许首年享受高比例折旧免税额（甚至 100% 扣除），建议财务账直接一次性费用化，免得年底做利得税计算表时再调税会差异。</li>
<li>大股东兼董事用公司网银直接向一家装潢公司支付了 20 万港元私人住宅装修费，嘱咐会计“先记在管理费用—维修费里，明年有分红再说”。</li>
</ol>
<details class="ac-solution">
<summary>展开逐项诊断与纠正处理</summary>
<div class="ac-solution-body">
<ol>
<li><strong>触碰权责发生制与会计分期假设</strong>：12 月 26 日收款时服务尚未提供，不能确认当年收入，必须挂入<strong>合同负债（递延收入）60 万港元</strong>，待次年 1 至 12 月按月分期确认为每月 5 万港元收入。若销售团队需要追踪签单回款业绩，应在<strong>管理账</strong>的“签约与回款看板”单独考核，不得篡改法定财务账。</li>
<li><strong>混淆财务账与税务账边界</strong>：香港税务局给予的折旧免税额（或指定硬件首年扣除）属于税务优惠政策，不影响固定资产在财务账中按实际使用年限（如 3–5 年）计提折旧。正确做法是财务账按会计准则正常资本化并逐年折旧，年底由税务代表在<strong>利得税计算表</strong>中加回会计折旧、扣减税务免税额；若按完整 HKFRS 编报，两者时间差再通过递延税项核算（SME-FRS 免提递延税项）。</li>
<li><strong>同时违反会计主体假设、Cap. 622 董事贷款规管与税法扣除红线</strong>：私人装修支出绝不能混入公司管理费用（既虚减利润、又属不可扣税的私人开支，会直接触发税务稽查）。该笔支出必须如实挂入<strong>应收董事款项（董事往来账 DCA 欠款）</strong>，并由董事尽快全额归还公司；同时核查该笔垫款是否违反 Cap. 622 第 11 部关于无股东预先批准不得向董事提供贷款的限制，且须按 s. 383 在年报附注中如实披露年内最高欠款余额。</li>
</ol>
</div>
</details>
</div>

<div class="ac-problem ac-widget">
<div class="ac-ex-head"><span class="ac-ex-tag">03 · 真实年报对比分析</span><span class="ac-ex-source">0016.HK FY25/26 · 600519.SH FY25 · MSFT FY26 Form 10-K</span></div>
<p class="ac-ex-prompt">对照上方三地账簿体制切换卡里的三家真实公司最新公开年报标本，回答下面三个问题，验证你是否能从扉页与摘要数字直接读出背后法域的会计制度：</p>
<ol>
<li>0016.HK 与 MSFT 都把财年定在 6 月 30 日，而 600519.SH 的财年截止日是 12 月 31 日。如果 600519.SH 希望模仿 MSFT 把财年改成 6 月 30 日，法律上是否可行？为什么？</li>
<li>0016.HK FY25/26 的账面归母净利为 214.26 亿港元，而基础溢利为 228.50 亿港元，两者相差 14.24 亿港元。这 14.24 亿港元缺口说明了 HKFRS 哪一项计量特点？如果换成一家受 US GAAP 约束的美国地产运营公司，利润表里通常会出现同样性质的重估损益波动吗？</li>
<li>为什么 MSFT 的 Form 10-K 里，Deloitte &amp; Touche LLP 除了对财务报表出具无保留意见，还必须单独签发第二份针对“财务报告内部控制（ICFR）”的审计意见，而香港多数私营公司的法定审计报告里通常没有这份独立内控审计意见？</li>
</ol>
<details class="ac-solution">
<summary>展开真实原件对照解析</summary>
<div class="ac-solution-body">
<ol>
<li><strong>不可行。</strong>中国《会计法》第十一条明确规定会计年度自公历 1 月 1 日起至 12 月 31 日止，境内企业没有自选非自然财年的空间；而香港《公司条例》与美国证券法／税法允许公司按自身商业周期选定财年截止日，因此 0016.HK 与 MSFT 均采用 7 月 1 日至次年 6 月 30 日作为财年。跨法域对比这三家公司时，必须先对齐时间窗口或折算 TTM。</li>
<li><strong>揭示了 HKFRS 的投资性房地产公允价值模型。</strong>依据 HKAS 40，香港公司可选择按公允价值计量投资性房地产，并把每年市值涨跌直接计入当期利润表，因此 0016.HK FY25/26 账面净利低于基础溢利 14.24 亿港元（反映投资性房地产公允价值净下跌等非经营重估效应），公司因此同步披露“基础溢利”帮助投资者看清真实租金与卖楼盈利。相比之下，US GAAP 坚持历史成本计量，除投资公司外通常不允许把房地产重估增值计入利润表，这也体现了我们在 AC-08 将深入展开的三地计量分歧。</li>
<li><strong>源于美国 SOX 404 对上市公司的强制双审计要求。</strong>MSFT 作为美国大型加速申报上市公司，须依据 Sarbanes-Oxley Act（SOX）第 404 条，由管理层基于 COSO 2013 框架评估财务报告内部控制有效性，并由独立审计师依 PCAOB 准则出具单独的内控审计意见。香港法定审计（HKSA）虽然要求审计师了解被审单位内控以评估舞弊与错报风险、并将识别出的重大内控缺陷写入<strong>管理层建议书（Management Letter，HKSA 265）</strong>沟通，但并不强制对私营公司签发独立的公开内控审计意见——两种制度在内控鉴证范围上的差异，会在 AC-15 与 AC-16 专题拆解。</li>
</ol>
</div>
</details>
</div>

到这里，从内部治理、业务台账与总账流向对外财报的整条链路、五大假设的失灵条件以及港、陆、美三地账簿体系的坐标已经立清。下一篇 AC-02《复式记账的守恒结构：借贷方向、科目表与会计分录》将正式进入底层总账内部，从扩展会计恒等式的“来源 → 去向”守恒结构导出借贷方向，并用拓印翻页 T-字账本小册子完整走通起步八笔交易。

---

[^hk-cap622]: Hong Kong e-Legislation，[Companies Ordinance (Cap. 622), Part 9: Accounts and Audit (ss. 359, 373, 377, 379, 383, 387, 405, 447) &amp; Part 6 (s. 297)](https://www.elegislation.gov.hk/hk/cap622)，香港有限公司保存会计记录 7 年、报告豁免门槛、董事签署财报与全员法定审计条款。
[^prc-acclaw]: 全国人民代表大会常务委员会，[关于修改〈中华人民共和国会计法〉的决定](http://www.npc.gov.cn/)（2024 年 6 月 28 日通过，自 2024 年 7 月 1 日起施行），明确公历会计年度、单位负责人对会计资料真实性完整性负责，并强化对虚假会计资料与授意造假的法律责任。
[^shkp-fy26]: Sun Hung Kai Properties Limited（0016.HK），*Annual Report 2025/26*（截至 2026 年 6 月 30 日财年，[SHKP 官方网站](https://www.shkp.com/)），依香港《公司条例》及 HKFRS 编制，营收 94,194 M 港元、账面归母净利 21,426 M 港元、基础溢利 22,850 M 港元，Deloitte Touche Tohmatsu 依 HKSA 出具无保留意见。
[^moutai-fy25]: 贵州茅台酒股份有限公司（Kweichow Moutai Co., Ltd.，600519.SH），*2025 年年度报告*（截至 2025 年 12 月 31 日，[贵州茅台官网](https://www.moutaichina.com/)），依财政部《企业会计准则》编制，营业总收入 1,720.54 亿元（营业收入 1,688.38 亿元、利息收入 32.16 亿元）、归母净利润 823.20 亿元，天健会计师事务所（特殊普通合伙）出具标准无保留意见。
[^msft-fy26]: Microsoft Corporation（MSFT），[FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/789019/000119312526323632/msft-ex99_1.htm)（2026-07-29 提交，截至 2026 年 6 月 30 日），依 US GAAP 编制，总收入 331,839 M 美元、GAAP 净利润 133,749 M 美元、剩余履约义务 6,840 亿美元，Deloitte &amp; Touche LLP 依 PCAOB 准则对合并财报与 COSO 2013 内部控制出具双无保留意见。
[^hkicpa-frameworks]: Hong Kong Institute of Certified Public Accountants (HKICPA)，[Financial Reporting Standards in Hong Kong (Full HKFRS, HKFRS for Private Entities, SME-FRF &amp; SME-FRS)](https://www.hkicpa.org.hk/)，三档报告框架适用条件与核心计量差异。
[^hkfrs18]: HKICPA，[HKFRS 18 Presentation and Disclosure in Financial Statements](https://www.hkicpa.org.hk/)（2024 年 7 月发布，自 2027 年 1 月 1 日或之后开始的年度报告期间强制生效，取代 HKAS 1 并相应修订 HKAS 7）。
[^evergrande-prop]: Evergrande Property Services Group Limited（6666.HK），[独立调查主要结果公告](https://www.hkexnews.hk/)（2023-02-15）及香港联交所纪律行动声明，关于约 134 亿元银行定期存款被质押担保并遭强制划扣之事件与董事处分。
[^evergrande-gc]: China Evergrande Group（3333.HK），*2022 年年度报告*（[HKEXnews](https://www.hkexnews.hk/)），截至 2022 年 12 月 31 日合并资产负债表与 Prism Hong Kong and Shanghai Limited（上会栢诚）依 HKSA 出具的持续经营多项不确定性无法表示意见报告。
[^ua-sec]: U.S. Securities and Exchange Commission，[SEC Charges Under Armour Inc. With Disclosure Failures (Press Release 2021-78)](https://www.sec.gov/news/press-release/2021-78)，2021-05-03，关于 2015 Q3 至 2016 Q4 跨期提前拉单 4.08 亿美元及 900 万美元民事罚款和解令。
[^meli-asc830]: MercadoLibre, Inc.（MELI），Form 10-K Note 2（[SEC EDGAR](https://www.sec.gov/edgar/browse/?CIK=0001099590)），关于自 2018 年 7 月 1 日起依 US GAAP ASC 830-10-45-12 将阿根廷业务认定为高通胀经济体并改以美元重新计量的披露。
[^worldcom-costco]: Costco Wholesale Corporation（COST）Form 10-K Note 1（[SEC EDGAR](https://www.sec.gov/edgar/browse/?CIK=0000909832)），会员费按 12 个月递延摊销政策；U.S. SEC，[SEC Charges WorldCom With Massive Accounting Fraud (Litigation Release No. 17588)](https://www.sec.gov/litigation/litreleases/lr17588.htm)，2002-06-27，关于 2001 至 2002 Q1 违规资本化约 38.5 亿美元线路成本的起诉书。

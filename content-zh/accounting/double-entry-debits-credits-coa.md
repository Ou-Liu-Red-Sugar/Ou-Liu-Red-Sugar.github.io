---
title: "复式记账的守恒结构：Debit / Credit 方向、科目表与会计分录"
description: "跳过容易引发字面混淆的中文译名，直接从扩展会计恒等式的守恒拆分推导 Debit（左栏去向）与 Credit（右栏来源）规则，厘清银行入账通知为何方向相反，对照大陆统一 4 位一级科目表与港美自建 CoA 及备抵科目，并在拓印翻页 T-字账本中走通起步八笔交易与 MSFT、0700.HK、600519.SH 真实年报科目映射。"
ac_id: "AC-02"
difficulty: "入门"
depth: "详解"
study_time: "阅读与练习 · 约 25–35 分钟"
revised: "2026-12-08"
period: "准则口径截至 2026-12；真实年报科目标本取自 MSFT FY26 Form 10-K、0700.HK FY25 与 600519.SH FY25"
math: true
draft: false
---

上一篇 [AC-01](/zh/accounting/accounting-boundaries-three-jurisdictions/) 划定了业务台账与底层总账的分界：台账可以按单据逐条登记，底层总账则必须严守复式记账的两栏配平。

学习复式记账时，中文译名常把日常语义带进会计方向里造成干扰。本系列直接采用国际通行的 **Debit**（简写 **Dr**，左栏）与 **Credit**（简写 **Cr**，右栏），既避开字面牵扯，也与香港、美国会计软件及银行对账单的原件标识保持一致。

## Debit 与 Credit 的直观模型：来源、去向与 DEALER 守恒 {#ac-02-conservation-debit-credit}

初学者在复式记账上最常卡壳，根源来自日常生活把两个词教反了：刷储蓄卡（**Debit Card**）让人想到扣钱，收到银行短信“Account **Credited**”让人想到进钱。走进企业账簿，第一件事是把这两种日常联想先清空——在会计语言里，**Debit**（Dr）只代表账户左栏，**Credit**（Cr）只代表账户右栏，本身不带“好坏”或“加减”含义。

这套双栏设计源自 15 世纪威尼斯商贸实务，1494 年由 Luca Pacioli 在 *Summa de arithmetica* 中整理成书。[^pacioli]纸面账本不能靠写负号做减法（添减一笔负号极易舞弊或算错），于是把每个账户劈成左右两栏只写正数：变多记在本位栏，变少记在对面栏，期末两栏相减即得余额。

目前中英文会计入门教学里，最快建立直觉的模型叫做“**从 Credit 来，到 Debit 去**”（From Credit to Debit）。把企业想象成一个价值守恒的封闭池子，钱和资源既不会凭空冒出来，也不会莫名蒸发；每发生一笔业务，总有一端放出价值、另一端接住价值：

- **Credit（右栏）回答“钱或价值从哪儿来”**：股东掏出的本钱（权益）、从银行或供应商筹来的资金与赊账（负债）、靠卖货和交付服务赚来的回报（收入），以及动用存款买东西时放出现金的那只银行账户。
- **Debit（左栏）回答“钱或价值落到哪儿去”**：变成账户里的现金、买成电脑和库存商品（资产）、花掉用来交房租发工资（费用），或者分红派给股东（股息）。

拿两笔日常小事套一下就能立刻感受出来。花 10,000 港元买一台电脑，钱从银行账户流出（**Cr 银行存款**），换回了一台设备（**Dr 办公设备**）。替客户做完咨询收现 20,000 港元，价值靠专业服务赚来（**Cr 主营业务收入**），落进了对公账户（**Dr 银行存款**）。每一元钱落到去向（Dr），必然对应同额的来源（Cr），整本账在任意时刻都像能量守恒一样满足 $\sum \text{Dr} = \sum \text{Cr}$。

把这六类账户排进一句国际会计教学最流行的 6 字母口诀——**DEALER**——就能把直觉和会计恒等式直接打通。从正中间劈成左右两半。左半边 **D · E · A**（股息 Dividends、费用 Expenses、资产 Assets）站在等式左侧，统统 **Dr 增、Cr 减**；右半边 **L · E · R**（负债 Liabilities、结账前权益 Equity、收入 Revenue）站在等式右侧，统统 **Cr 增、Dr 减**：

\[
\underbrace{\text{股息 (D)} + \text{费用 (E)} + \text{资产 (A)}}_{\text{DEA（去向）：Debit 增加、Credit 减少}} \;=\; \underbrace{\text{负债 (L)} + \text{结账前权益 (E)} + \text{收入 (R)}}_{\text{LER（来源）：Credit 增加、Debit 减少}}.
\]

<span data-text-versions id="ac-02-text-dealer">这条把减项全部移到等式左侧的**扩展会计恒等式**，正是 **DEALER** 成立的数学底座<span data-text-detail>（香港与英国 ACCA 考试体系里也常流行另一句同义口诀 **DEAD CLIC**：**D**ebit 增加 **E**xpenses、**A**ssets、**D**rawings/Dividends；**C**redit 增加 **L**iabilities、**I**ncome、**C**apital，与 **DEA ＝ LER** 对应完全相同的六类要素；式中的“结账前权益”指期初权益加上当期净增资，由于期末权益 ＝ 结账前权益 ＋ 收入 − 费用 − 股息，把负号项移至左端即得全正号的恒等式）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

上手写分录时，**DEALER** 锁定的只是每类科目的**增加方向**，任何科目都不会被焊死在某一栏。实操拆成两步：先用 DEALER 判断它归属左半边（DEA）还是右半边（LER），定出增加栏；再看这笔业务让它变多还是变少——变多留本位栏，变少翻去对面栏。哪怕分文未付，只要银行协议减免一笔贷款本金，负债同样减少，“银行贷款”照样翻入 Debit 栏。切换下方三个标签，可以直接核对 DEALER 速查盘、贷款借入／偿还／减免的跨栏三幕，以及银行入账通知为何与企业账本恰好镜像相反。

<figure class="flow-figure ac-widget" id="ac-02-fig-conservation" data-ac-tabs>
<div class="ff-head"><p class="ff-title">DEALER 直观守恒盘、同科目跨栏与银行短信镜像</p><span class="ff-sub">切换标签 · 用 DEALER 速查六类要素增减、追踪贷款减免跨栏，并拆解银行通知为何与企业账本相反</span></div>
<div class="ac-tablist" role="tablist" focusgroup="tablist nomemory" aria-label="Debit 与 Credit 守恒、跨栏与银行视角">
<button type="button" class="ac-tab" role="tab" id="ac02-c-eq" aria-selected="true" focusgroupstart>DEALER 六类要素速查</button>
<button type="button" class="ac-tab" role="tab" id="ac02-c-switch" aria-selected="false">同科目跨栏 · 贷款减免</button>
<button type="button" class="ac-tab" role="tab" id="ac02-c-bank" aria-selected="false">银行通知为何“Dr / Cr 相反”</button>
</div>
<div class="ac-panels">
<div class="ac-panel" role="tabpanel" aria-labelledby="ac02-c-eq" tabindex="0">
<div class="ac-panel-inner">
<div class="ac-eq-board">
<div class="ac-eq-side is-left">
<div class="ac-eq-side-head"><strong>左半边 DEA · 钱／资源去向（To Debit）</strong><span>Dr 增 · Cr 减 · 正常 Debit</span></div>
<div class="ac-eq-list">
<div class="ac-eq-row"><div class="ac-eq-row-top"><strong><span class="ac-eq-letter is-dr">D</span> 股息分配（Dividends）</strong><span class="ac-dir-chip is-dr">＋Dr / －Cr</span></div><p>把赚到的利润分给股东：钱离开留存收益流向股东，方向与费用一致。</p></div>
<div class="ac-eq-row"><div class="ac-eq-row-top"><strong><span class="ac-eq-letter is-dr">E</span> 费用与成本（Expenses）</strong><span class="ac-dir-chip is-dr">＋Dr / －Cr</span></div><p>日常消耗掉的资源去向：已销商品成本、房租、员工薪酬、设备折旧。</p></div>
<div class="ac-eq-row"><div class="ac-eq-row-top"><strong><span class="ac-eq-letter is-dr">A</span> 资产（Assets）</strong><span class="ac-dir-chip is-dr">＋Dr / －Cr</span></div><p>留在企业手里的财产落点：银行存款、客户欠条（应收账款）、存货、电脑设备。</p></div>
</div>
</div>
<div class="ac-eq-pivot" aria-hidden="true">＝</div>
<div class="ac-eq-side is-right">
<div class="ac-eq-side-head"><strong>右半边 LER · 钱／价值来源（From Credit）</strong><span>Cr 增 · Dr 减 · 正常 Credit</span></div>
<div class="ac-eq-list">
<div class="ac-eq-row"><div class="ac-eq-row-top"><strong><span class="ac-eq-letter is-cr">L</span> 负债（Liabilities）</strong><span class="ac-dir-chip is-cr">＋Cr / －Dr</span></div><p>外部借来或预收的资金来源：银行贷款、欠供应商货款、预收客户定金、应付工资。</p></div>
<div class="ac-eq-row"><div class="ac-eq-row-top"><strong><span class="ac-eq-letter is-cr">E</span> 所有者权益（Equity）</strong><span class="ac-dir-chip is-cr">＋Cr / －Dr</span></div><p>股东投入与历年留存的本钱来源：实收股本、资本公积、未分配利润。</p></div>
<div class="ac-eq-row"><div class="ac-eq-row-top"><strong><span class="ac-eq-letter is-cr">R</span> 收入与利得（Revenue）</strong><span class="ac-dir-chip is-cr">＋Cr / －Dr</span></div><p>做生意赚回来的价值来源：卖货收入、咨询服务费、利息及债务豁免利得。</p></div>
</div>
</div>
</div>
</div>
</div>
<div class="ac-panel" role="tabpanel" aria-labelledby="ac02-c-switch" hidden="until-found">
<div class="ac-panel-inner">
<div class="ac-table-wrap">
<table class="ac-coa-table">
<thead><tr><th>发生事件</th><th>对“2500 银行贷款”的影响</th><th>该科目落入栏位</th><th>完整分录（单位：港元）</th></tr></thead>
<tbody>
<tr><td class="is-code">事件 ① 取得贷款</td><td>负债<strong>增加</strong> 500,000（资金来源）</td><td><span class="ac-dir-chip is-cr">Credit (Cr)</span></td><td><code>Dr 1010 银行存款 500,000</code> ／ <code>Cr 2500 银行贷款 500,000</code></td></tr>
<tr><td class="is-code">事件 ② 偿还本金</td><td>负债<strong>减少</strong> 200,000（现金同步流出）</td><td><span class="ac-dir-chip is-dr">Debit (Dr)</span></td><td><code>Dr 2500 银行贷款 200,000</code> ／ <code>Cr 1010 银行存款 200,000</code></td></tr>
<tr><td class="is-code">事件 ③ 银行减免贷款</td><td>负债<strong>减少</strong> 100,000（<strong>无现金流</strong>，转作利得）</td><td><span class="ac-dir-chip is-dr">Debit (Dr)</span></td><td><code>Dr 2500 银行贷款 100,000</code> ／ <code>Cr 4900 债务重组利得 100,000</code></td></tr>
</tbody>
</table>
</div>
<p class="ac-flow-foot" style="margin-top:10px;border:1px solid var(--ac-rule);border-radius:var(--ac-r-sm);">三笔事件结束后，“2500 银行贷款”左栏 Dr 累计 300,000、右栏 Cr 累计 500,000，期末仍保留正常 <strong>Credit 余额 200,000 港元</strong>。同一科目站在 Dr 还是 Cr，完全取决于该笔事件令它减少还是增加。</p>
</div>
</div>
<div class="ac-panel" role="tabpanel" aria-labelledby="ac02-c-bank" hidden="until-found">
<div class="ac-panel-inner">
<div class="ac-mirror-grid">
<div class="ac-mirror-col">
<div class="ac-mirror-head"><strong>企业的账本（你的视角）</strong><span>存款 ＝ 企业资产</span></div>
<p>客户电汇 400,000 港元预付定金进公司账户。对公司而言，银行存款是左端<strong>资产增加</strong>，须记在左栏 Debit：</p>
<div class="ac-mirror-entry">Dr 1010 银行存款　　　400,000<br>　Cr 2210 合同负债　　400,000</div>
<p>此时公司总账里“银行存款”的 Debit 余额上升 400,000 港元。</p>
</div>
<div class="ac-mirror-col">
<div class="ac-mirror-head"><strong>银行的账本（对账单视角）</strong><span>存款 ＝ 银行负债</span></div>
<p>同一笔钱落入商业银行，银行欠下客户 400,000 港元活期款。在银行账簿里，这是右端<strong>负债增加</strong>，记在右栏 Credit：</p>
<div class="ac-mirror-entry">Dr 现金／央行准备金　　400,000<br>　Cr 客户活期存款　　　400,000</div>
<p>银行发来的“Account <strong>Credited</strong> 400,000”站在银行自己的账本说话，扣款才通知“<strong>Debited</strong>”。</p>
</div>
</div>
</div>
</div>
</div>
<figcaption>先定本位、再看增减：同一科目在增加与减少事件中会分别进入不同栏位；银行对账单与企业总账遵守同一套规则，只是记账主体互为交易对手。</figcaption>
</figure>

<span data-text-versions id="ac-02-text-mnemonic">用“左端去向 Dr 增、右端来源 Cr 增”这把尺子，远比死记“收现金就记 Dr”可靠。凡是现金分文未动、只在资产内部换形态或靠应计挂账完成的业务，单边收付口诀都会立刻卡壳，而来源与去向模型能完整覆盖左右同增、左右同减与单侧内部转换全部四类交易<span data-text-detail>（例如用银行存款买一台电脑时，现金流出与设备流入都在资产内部发生：资产“银行存款”作为资金放出端记 Cr，资产“办公设备”作为资源落点记 Dr；又如月底计提尚未发放的员工工资时，银行存款分文未动，左端“运营及薪酬费用”增加记 Dr，右端“应付薪酬”负债增加记 Cr）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 科目表结构、备抵科目与三地编号对照 {#ac-02-chart-of-accounts}

确定记账方向之后，账簿还需要一张穷尽、互斥的分类索引——**科目表**（Chart of Accounts, CoA）。同一笔开支如果上月记进办公费、下月记进其他管理费用，利润表前后期就失去可比性。读懂科目表，先分清三层颗粒度：对外披露的汇总口径是**财务报表项目**（如“货币资金”“存货”）；账本里的独立主抽屉是**一级总账科目**（如“银行存款”“库存商品”）；挂在一级科目之下的**二级明细与辅助维度**（Sub-ledger / Dimensions）则用来追踪具体客户、供应商、部门或产品线。

<span data-text-versions id="ac-02-text-classes">科目表按**存量账户**与**期间流量账户**两大组排开。资产、负债与所有者权益属于存量账户，期末余额滚存至下一期；预收未履约的订阅费或定金归入流动负债**合同负债**，代扣待缴的社保、香港强积金（MPF）与税金单列应付科目。收入与费用属于期间流量账户，期末结转清零并入留存收益。落地到三地编号，中国大陆由财政部统一规范一级科目名称并配发 4 位参考码，还单设 **5xxx 成本类**（归集在产品与研发支出）与 **3xxx 共同类**（承接双向浮动的衍生合约）；香港与美国则按行业自建科目表，配合维度标签出管理账。[^prc-coa]<sup>，</sup>[^hk-us-coa]<span data-text-detail> 权益口袋的拆法三地也有差异：香港本地公司依 Cap. 622 实行无面值股，融资全额入 Share Capital，但开曼等离岸注册的港股主体（如 Tencent，0700.HK）仍按注册地保留面值与股本溢价；中国大陆税后利润须先提法定**盈余公积**再入未分配利润。另有暂不进当期利润表的未实现权益变动（当期称 **OCI**，累计余额称 **AOCI**），例如符合现金流量套期的远期锁汇，有效浮盈或浮亏先停泊在权益端套期储备，待实际采购或销售发生时再结转对冲。</span><button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<span data-text-versions id="ac-02-text-contra">除了主科目，规范科目表还成对配置**备抵科目**（Contra Accounts）——它们挂在主科目名下，正常余额方向与主科目恰好相反，用来在不抹除历史原值的前提下记录折耗与减值。设备随使用磨损时，账簿保留固定资产原值不变，每月另记折旧费用与**累计折旧**。同样，当客户账款严重逾期但尚未正式破产时，账簿不能直接冲掉应收账款抹除法律追索线索；规范做法是先计提**坏账准备**抵减净额，待未来确认彻底收不回时再做正式核销（Dr 坏账准备 ／ Cr 应收账款），届时资产净额与当期利润均不再重复受损。<span data-text-detail> 如果已核销的坏账后来意外收回，账务上先反向恢复债权（Dr 应收账款 ／ Cr 坏账准备），再记录收款（Dr 银行存款 ／ Cr 应收账款），确保客户信用档案留痕。权益与收入端同样配有反向备抵，具体对照见下方表格第三栏。</span><button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure ac-widget" id="ac-02-fig-coa" data-ac-tabs>
<div class="ff-head"><p class="ff-title">三地科目表结构、核心科目释义与四类备抵科目对照</p><span class="ff-sub">按标签切换 · 读懂大陆 4 位统一大类、港美自建 CoA 与维度，以及反向备抵科目的真实年报原件</span></div>
<div class="ac-tablist" role="tablist" focusgroup="tablist nomemory" aria-label="科目表与备抵科目对照">
<button type="button" class="ac-tab" role="tab" id="ac02-coa-prc" aria-selected="true" focusgroupstart>中国大陆 · 统一 4 位科目</button>
<button type="button" class="ac-tab" role="tab" id="ac02-coa-hkus" aria-selected="false">香港与美国 · 自建 CoA</button>
<button type="button" class="ac-tab" role="tab" id="ac02-coa-contra" aria-selected="false">四类核心备抵科目（含坏账与折旧）</button>
</div>
<div class="ac-panels">
<div class="ac-panel" role="tabpanel" aria-labelledby="ac02-coa-prc" tabindex="0">
<div class="ac-panel-inner">
<div class="ac-table-wrap" tabindex="0" role="region" aria-label="中国大陆统一 4 位会计科目大类与释义">
<table class="ac-coa-table">
<thead><tr><th scope="col">码段</th><th scope="col">法定大类</th><th scope="col">代表一级科目与记录内容（财政部规范名称及参考码）</th><th scope="col">正常余额</th></tr></thead>
<tbody>
<tr><th scope="row" class="is-code">1xxx</th><td>资产类</td><td><code>1002</code> 银行存款、<code>1122</code> 应收账款（备抵 <code>1231</code> 坏账准备）、<code>1405</code> 库存商品、<code>1601</code> 固定资产（备抵 <code>1602</code> 累计折旧）——企业控制的经济资源</td><td><span class="ac-dir-chip is-dr">Debit</span></td></tr>
<tr><th scope="row" class="is-code">2xxx</th><td>负债类</td><td><code>2001</code> 短期借款、<code>2202</code> 应付账款、<code>2205</code> 合同负债（预收未履约，软件惯例码）、<code>2211</code> 应付职工薪酬（欠薪及社保公积金）、<code>2221</code> 应交税费</td><td><span class="ac-dir-chip is-cr">Credit</span></td></tr>
<tr><th scope="row" class="is-code">3xxx</th><td>共同类</td><td><code>3101</code> 衍生工具、<code>3201</code> 套期工具——远期外汇等双向浮动合约，逐项合约浮盈呈 Debit 按资产列报，浮亏呈 Credit 按负债列报</td><td><span class="ac-dir-chip is-flip">视余额定</span></td></tr>
<tr><th scope="row" class="is-code">4xxx</th><td>所有者权益</td><td><code>4001</code> 实收资本（注册面值）、<code>4002</code> 资本公积（超面值溢价）、其他综合收益（跨期套期储备等）、<code>4101</code> 盈余公积（法定留存）、<code>4104</code> 利润分配（备抵 <code>4201</code> 库存股）</td><td><span class="ac-dir-chip is-cr">Credit</span></td></tr>
<tr><th scope="row" class="is-code">5xxx</th><td>成本类</td><td><code>5001</code> 生产成本、<code>5101</code> 制造费用、<code>5301</code> 研发支出——尚未完工或资本化前的临时归集池，完工转入存货或无形资产，不等同于已销成本</td><td><span class="ac-dir-chip is-dr">Debit</span></td></tr>
<tr><th scope="row" class="is-code">6xxx</th><td>损益类</td><td>收入 <code>6001</code> 主营业务收入（Cr）；成本与费用 <code>6401</code> 主营业务成本、<code>6602</code> 管理费用、<code>6701</code> 资产减值损失、<code>6702</code> 信用减值损失（坏账计提）、<code>6801</code> 所得税费用（Dr）</td><td>收入 Cr／费用 Dr</td></tr>
</tbody>
</table>
</div>
</div>
</div>
<div class="ac-panel" role="tabpanel" aria-labelledby="ac02-coa-hkus" hidden="until-found">
<div class="ac-panel-inner">
<div class="ac-table-wrap" tabindex="0" role="region" aria-label="香港与美国自建科目表惯例码段与维度">
<table class="ac-coa-table">
<thead><tr><th scope="col">惯例码段</th><th scope="col">要素分层</th><th scope="col">港美自建 CoA 核心科目含义与软件维度</th><th scope="col">正常余额</th></tr></thead>
<tbody>
<tr><th scope="row" class="is-code">1000–1999</th><td>Assets</td><td>Cash at Bank（按币种分账）、Accounts Receivable（应收账款，简称 AR；配 Allowance 坏账备抵）、Inventory &amp; WIP（未完工在产品直接放资产类）、固定资产 PP&amp;E（Property, Plant &amp; Equipment，配 Accumulated Depreciation）</td><td><span class="ac-dir-chip is-dr">Debit</span></td></tr>
<tr><th scope="row" class="is-code">2000–2999</th><td>Liabilities</td><td>Accounts Payable（欠供应商）、Contract Liabilities / Deferred Revenue（预收未履约）、Accrued Payroll &amp; MPF Payable（欠薪与香港强积金）、Profits Tax Payable</td><td><span class="ac-dir-chip is-cr">Credit</span></td></tr>
<tr><th scope="row" class="is-code">3000–3999</th><td>Equity</td><td>香港本地公司依 Cap. 622 无面值制全额入 Share Capital ＋ Retained Earnings；美国多拆 Common Stock (Par) ＋ APIC（超面值资本公积）＋ AOCI（累计其他综合收益，含套期储备）＋ Treasury Stock（备抵）</td><td><span class="ac-dir-chip is-cr">Credit</span></td></tr>
<tr><th scope="row" class="is-code">4000–4999</th><td>Revenue</td><td>Product Sales、Advisory Service Revenue；另设 Sales Returns &amp; Allowances（销售退回备抵，Dr）；偶发利得如 <code>4900</code> Gain on Debt Forgiveness 单独隔离</td><td><span class="ac-dir-chip is-cr">Credit</span></td></tr>
<tr><th scope="row" class="is-code">5000–7999</th><td>COGS &amp; OPEX</td><td><code>5xxx</code> 直接销售／交付成本（COGS）；<code>6xxx–7xxx</code> 薪酬、租金、Bad Debt Expense（坏账费用）与折旧；叠加部门／项目／地区标签（Dimensions）出管理账</td><td><span class="ac-dir-chip is-dr">Debit</span></td></tr>
</tbody>
</table>
</div>
</div>
</div>
<div class="ac-panel" role="tabpanel" aria-labelledby="ac02-coa-contra" hidden="until-found">
<div class="ac-panel-inner">
<div class="ac-table-wrap" tabindex="0" role="region" aria-label="四类核心备抵科目与真实年报原件对照">
<table class="ac-coa-table">
<thead><tr><th scope="col">备抵科目</th><th scope="col">配对主科目与设立目的</th><th scope="col">正常余额</th><th scope="col">真实公开年报原件样本</th></tr></thead>
<tbody>
<tr><th scope="row" class="is-code">累计折旧<br>Accumulated Depreciation</th><td>配对固定资产（Dr）——保留历史购置原值，累计记录使用损耗</td><td><span class="ac-dir-chip is-cr">Credit（反向）</span></td><td><strong>Microsoft（MSFT）FY26</strong> 附注括号单列 <strong>1,186.91 亿美元</strong>，将约 4,317.67 亿美元设备原值折抵为净值 3,130.76 亿美元。</td></tr>
<tr><th scope="row" class="is-code">坏账准备<br>Allowance for Doubtful Accounts</th><td>配对应收账款（Dr）——保留客户法律欠款原值，预先抵减违约风险</td><td><span class="ac-dir-chip is-cr">Credit（反向）</span></td><td><strong>MSFT FY26</strong> 单列坏账准备 <strong>10.40 亿美元</strong>，将应收原值约 819.16 亿美元折抵为净额 808.76 亿美元。</td></tr>
<tr><th scope="row" class="is-code">库存股／奖励持股<br>Treasury Shares</th><td>配对所有者权益（Cr）——公司现金回购自家股票，不得列作投资资产</td><td><span class="ac-dir-chip is-dr">Debit（反向）</span></td><td><strong>Tencent（0700.HK）FY25</strong> 在权益栏以括号负数列示 Treasury shares <strong>−34.50 亿元</strong>与股份奖励持股 <strong>−71.24 亿元</strong>。</td></tr>
<tr><th scope="row" class="is-code">销售退回与折让<br>Sales Returns &amp; Allowances</th><td>配对营业收入（Cr）——保留总开票规模，单独暴露渠道退货波动</td><td><span class="ac-dir-chip is-dr">Debit（反向）</span></td><td>直接冲减主营收入会掩盖退货率攀升；单设反向备抵后，总额、退货额与净营收同步可见。</td></tr>
</tbody>
</table>
</div>
</div>
</div>
</div>
<figcaption>好的科目表遵循三条原则：原值与减值分设（备抵科目）、经营与偶发隔离（主营 vs 利得）、性质与对象分离（一级总账保持精简，客户与项目交给明细和维度）。</figcaption>
</figure>

理解正常余额方向，还能直接读出账簿里的异常信号。如果月末科目余额表上，正常应为 Debit 余额的“应收账款”突然翻成 **Credit 余额**，或者正常应为 Credit 余额的“应付账款”出现 **Debit 余额**，多半意味着客户多付或预付款被错冲进了应收、重复向供应商付款，或是过账时把两家客户串了户。遇到这类反常余额，应先调出明细账核对具体往来客商，再判断是否需要重分类（调入对应负债或资产项目）或更正错账，不要在汇总报表里拿正负余额直接相抵。

## 会计分录与拓印翻页 T-字账本：起步八笔交易 {#ac-02-journal-and-booklet}

每笔业务进入总账之前，都要先翻译成规范的**会计分录**（Journal Entry）：标明日期与凭证编号，Debit 行顶格列在上方（标注 Dr），Credit 行缩进列在下方（标注 Cr），单笔分录内的 Dr 合计与 Cr 合计严格相等。只有一笔 Dr 对应一笔 Cr 的叫**简单分录**；涉及多个科目同时变动的叫**复合分录**（如现销加赊销同步结转存货成本），实务中应避免把两件无关的业务硬拼成含糊的多对多分录。

下面我们跟随一家简化的香港贸易兼技术顾问公司（教学设定，单位：港元），按时间顺序走完开业首月的 **8 笔连续交易**。翻动下方这册**拓印翻页 T-字账本**：每向后翻一页，当步新分录以深墨绿（Debit）与暖赭石（Credit）落印，前序记录退为淡灰墨拓印留在账页上；切到**科目活页**即可按分类书签查看每个 T-字账的累计拓印与期末余额。

<figure class="flow-figure ac-widget" id="ac-02-fig-booklet" data-ac-booklet>
<div class="ff-head"><p class="ff-title">拓印翻页 T-字账本：起步八笔交易与扩展恒等式守恒</p><span class="ff-sub">按交易步逐页翻动 · 淡灰墨保留历史印迹，彩色新墨标示当前落印，底栏实时校验守恒</span></div>
<div class="ac-booklet" data-bk-shell hidden>
<div class="ac-booklet-bar">
<div class="ac-booklet-steps" data-bk-steps role="group" aria-label="选择交易步骤"></div>
<div class="ac-booklet-controls">
<button type="button" class="ac-booklet-nav-btn" data-bk-prev>← 上一步</button>
<button type="button" class="ac-booklet-nav-btn" data-bk-next>下一步 →</button>
<button type="button" class="ac-booklet-mode-btn" data-bk-mode="spread" aria-pressed="true">对开账页</button>
<button type="button" class="ac-booklet-mode-btn" data-bk-mode="index" aria-pressed="false">科目活页</button>
</div>
</div>
<div class="ac-booklet-event" data-bk-event></div>
<div data-bk-stage></div>
<div class="ac-booklet-strip" data-bk-strip></div>
</div>
<div data-bk-fallback>
<p>简化起步八笔交易汇总（单位：港元）：① 股东注资 1,000,000（Dr 银行存款 / Cr 实收股本）；② 现购办公设备 180,000（Dr 办公设备 / Cr 银行存款）；③ 赊购商品 300,000（Dr 库存商品 / Cr 应付账款）；④ 预收咨询定金 160,000（Dr 银行存款 / Cr 合同负债）；⑤ 交付商品售 450,000［现收 200,000、应收 250,000］并结转成本 210,000（Dr 银行存款 200,000、应收账款 250,000、主营业务成本 210,000 / Cr 主营业务收入 450,000、库存商品 210,000）；⑥ 咨询首期履约确收 160,000（Dr 合同负债 / Cr 主营业务收入）；⑦ 偿还供应商货款 200,000（Dr 应付账款 / Cr 银行存款）；⑧ 现付月租 40,000 并计提月薪 110,000（Dr 运营及薪酬费用 150,000 / Cr 银行存款 40,000、应付薪酬 110,000）。月末汇总：左端（资产 1,460,000 ＋ 费用 360,000）＝ 1,820,000 ＝ 右端（负债 210,000 ＋ 股本 1,000,000 ＋ 收入 610,000），当月净利 250,000。</p>
</div>
<script type="application/json">
{
  "unit": "港元",
  "accounts": [
    {"id": "cash", "name": "1010 银行存款", "category": "资产 · Dr 增 Cr 减", "group": "资产", "normal": "dr", "eqSide": "left"},
    {"id": "ar", "name": "1120 应收账款", "category": "资产 · Dr 增 Cr 减", "group": "资产", "normal": "dr", "eqSide": "left"},
    {"id": "inv", "name": "1400 库存商品", "category": "资产 · Dr 增 Cr 减", "group": "资产", "normal": "dr", "eqSide": "left"},
    {"id": "ppe", "name": "1600 办公设备", "category": "资产 · Dr 增 Cr 减", "group": "资产", "normal": "dr", "eqSide": "left"},
    {"id": "ap", "name": "2010 应付账款", "category": "负债 · Cr 增 Dr 减", "group": "负债", "normal": "cr", "eqSide": "right"},
    {"id": "unearned", "name": "2210 合同负债", "category": "负债 · Cr 增 Dr 减", "group": "负债", "normal": "cr", "eqSide": "right"},
    {"id": "accrued", "name": "2220 应付薪酬", "category": "负债 · Cr 增 Dr 减", "group": "负债", "normal": "cr", "eqSide": "right"},
    {"id": "cap", "name": "3010 实收股本", "category": "权益 · Cr 增 Dr 减", "group": "权益", "normal": "cr", "eqSide": "right"},
    {"id": "rev", "name": "4010 主营业务收入", "category": "收入 · Cr 增 Dr 减", "group": "损益", "normal": "cr", "eqSide": "right"},
    {"id": "cogs", "name": "5010 主营业务成本", "category": "费用 · Dr 增 Cr 减", "group": "损益", "normal": "dr", "eqSide": "left"},
    {"id": "opex", "name": "6010 运营及薪酬费用", "category": "费用 · Dr 增 Cr 减", "group": "损益", "normal": "dr", "eqSide": "left"}
  ],
  "steps": [
    {
      "short": "#1 注资",
      "date": "1 月 2 日 · 凭证 #1",
      "narrative": "股东认缴并电汇 1,000,000 港元初始股本至公司账户（香港无面值股份全额计入实收股本）。",
      "journal": "Dr 1010 银行存款 1,000,000 ／ Cr 3010 实收股本 1,000,000",
      "boundaryNote": "左右同增 · 资金从股东权益流向银行存款",
      "entries": [
        {"account": "cash", "side": "dr", "amount": 1000000, "tag": "#1 注资"},
        {"account": "cap", "side": "cr", "amount": 1000000, "tag": "#1 股本"}
      ]
    },
    {
      "short": "#2 设备",
      "date": "1 月 5 日 · 凭证 #2",
      "narrative": "银行转账 180,000 港元购入服务器与办公设备，预计使用 3 年。",
      "journal": "Dr 1600 办公设备 180,000 ／ Cr 1010 银行存款 180,000",
      "boundaryNote": "左端内部搬家 · 资产总额维持 1,000,000 不变",
      "entries": [
        {"account": "ppe", "side": "dr", "amount": 180000, "tag": "#2 设备"},
        {"account": "cash", "side": "cr", "amount": 180000, "tag": "#2 购设备"}
      ]
    },
    {
      "short": "#3 赊购",
      "date": "1 月 8 日 · 凭证 #3",
      "narrative": "向供应商采购转售硬件商品 300,000 港元并验收入库，约定 30 天账期，当日未付款。",
      "journal": "Dr 1400 库存商品 300,000 ／ Cr 2010 应付账款 300,000",
      "boundaryNote": "左右同增 · 供应商信用成为库存商品来源",
      "entries": [
        {"account": "inv", "side": "dr", "amount": 300000, "tag": "#3 入库"},
        {"account": "ap", "side": "cr", "amount": 300000, "tag": "#3 赊购"}
      ]
    },
    {
      "short": "#4 定金",
      "date": "1 月 12 日 · 凭证 #4",
      "narrative": "签署技术咨询合同，客户当日预付首期定金 160,000 港元入账，但服务尚未交付。",
      "journal": "Dr 1010 银行存款 160,000 ／ Cr 2210 合同负债 160,000",
      "boundaryNote": "左右同增 · 未履约收款必须挂负债，收入仍为 0",
      "entries": [
        {"account": "cash", "side": "dr", "amount": 160000, "tag": "#4 定金"},
        {"account": "unearned", "side": "cr", "amount": 160000, "tag": "#4 预收"}
      ]
    },
    {
      "short": "#5 赊销",
      "date": "1 月 18 日 · 凭证 #5（复合分录）",
      "narrative": "交付一批商品售价 450,000 港元（现收 200,000、挂应收 250,000），同步结转该批商品成本 210,000 港元。",
      "journal": "Dr 银行存款 200,000 ＋ 应收账款 250,000 ＋ 主营业务成本 210,000 ／ Cr 主营业务收入 450,000 ＋ 库存商品 210,000",
      "boundaryNote": "收入与成本配比落账 · 本笔毛利 240,000",
      "entries": [
        {"account": "cash", "side": "dr", "amount": 200000, "tag": "#5 现收"},
        {"account": "ar", "side": "dr", "amount": 250000, "tag": "#5 赊销"},
        {"account": "cogs", "side": "dr", "amount": 210000, "tag": "#5 成本"},
        {"account": "rev", "side": "cr", "amount": 450000, "tag": "#5 收入"},
        {"account": "inv", "side": "cr", "amount": 210000, "tag": "#5 发出"}
      ]
    },
    {
      "short": "#6 确收",
      "date": "1 月 24 日 · 凭证 #6",
      "narrative": "完成 #4 咨询合同首阶段交付并取得客户验收单，冲销原合同负债并确认服务收入 160,000 港元。",
      "journal": "Dr 2210 合同负债 160,000 ／ Cr 4010 主营业务收入 160,000",
      "boundaryNote": "右端内部结转 · 现金不动，合同负债清零转入收入",
      "entries": [
        {"account": "unearned", "side": "dr", "amount": 160000, "tag": "#6 冲销"},
        {"account": "rev", "side": "cr", "amount": 160000, "tag": "#6 确收"}
      ]
    },
    {
      "short": "#7 还账",
      "date": "1 月 28 日 · 凭证 #7",
      "narrative": "网银转账 200,000 港元支付 #3 供应商部分货款，剩余 100,000 港元下月结算。",
      "journal": "Dr 2010 应付账款 200,000 ／ Cr 1010 银行存款 200,000",
      "boundaryNote": "左右同减 · 资产与负债同步收缩 200,000",
      "entries": [
        {"account": "ap", "side": "dr", "amount": 200000, "tag": "#7 还账"},
        {"account": "cash", "side": "cr", "amount": 200000, "tag": "#7 付款"}
      ]
    },
    {
      "short": "#8 租薪",
      "date": "1 月 31 日 · 凭证 #8（复合分录）",
      "narrative": "银行支付当月办公室租金 40,000 港元，并计提当月员工薪酬 110,000 港元（约定次月 5 日发放）。",
      "journal": "Dr 6010 运营及薪酬费用 150,000 ／ Cr 1010 银行存款 40,000 ＋ 2220 应付薪酬 110,000",
      "boundaryNote": "调整前简化净利 ＝ 收入 610,000 － 费用 360,000 ＝ 250,000（尚未计提折旧与利得税）",
      "entries": [
        {"account": "opex", "side": "dr", "amount": 150000, "tag": "#8 租薪"},
        {"account": "cash", "side": "cr", "amount": 40000, "tag": "#8 付租"},
        {"account": "accrued", "side": "cr", "amount": 110000, "tag": "#8 提薪"}
      ]
    }
  ]
}
</script>
<figcaption>翻到 #8 后切换到“科目活页”，能完整核对四项资产合计 1,460,000 ＝ 负债 210,000 ＋ 实收股本 1,000,000 ＋ 当月调整前简化净利（收入 610,000 － 费用 360,000，尚未计提折旧与利得税）250,000。</figcaption>
</figure>

#1 到 #8 里有两处容易看漏的跨期机制。其一，#4 预收定金与 #6 履约确收把一笔服务的“收款”和“确收”拆成了两张独立凭证：收钱那天现金与合同负债同增，利润表毫无变化；验收那天现金不动，负债账户 Dr 冲销清零、收入账户 Cr 落印。其二，#8 同时混合了付现费用（租金）与应计费用（薪酬）：不论次月 5 日发薪是否打款，1 月份消耗的 150,000 港元资源已完整进入左端费用（Dr），未付部分留在右端应付薪酬（Cr）等待下月销账。

## 基础练习与真实案例演练 {#ac-02-exercises}

下面四道练习依次检验科目设账判断、分录落印、银行镜像与异常余额排查，以及 **Microsoft**（MSFT）、**Tencent**（0700.HK）与 **Kweichow Moutai**（600519.SH）三份真实年报的科目映射。前两道分别支持按三地准则（HKFRS / PRC CAS / US GAAP）与三地考区（HKICPA / ACCA、CPA、US CPA FAR）切换，按需挑选一个最关注的法域练熟即可，其余两地可随时对照。[^msft-fy26-bs]<sup>，</sup>[^tencent-fy25]<sup>，</sup>[^moutai-fy25-bs]

<div class="ac-problem ac-widget" id="ac-02-fig-coa-sim" data-ac-coa-sim>
<div class="ac-ex-head"><span class="ac-ex-tag">01 · 科目设账模拟器：15 组经营情形（3 法域对照）</span><span class="ac-ex-source">香港 HKFRS · 中国大陆 PRC CAS · 美国 US GAAP</span></div>
<p class="ac-ex-prompt">遇到新业务时，要判断它归入现有大类、配对设反向备抵、放进过渡池、暂存权益储备，还是下沉到明细与维度。先选定一个法域（含基础情形与涉及卷二准则的进阶情形，按需作答即可），即时核对当前法域判析与另两地差异。</p>
<div class="ac-sim-shell" data-sim-shell hidden>
<div class="ac-sim-juris-bar" data-sim-juris hidden></div>
<div class="ac-sim-bar">
<div class="ac-sim-nav" data-sim-nav role="group" aria-label="选择模拟经营情形"></div>
<div class="ac-sim-progress" data-sim-progress>已完成 0 / 15</div>
</div>
<div class="ac-sim-prompt" data-sim-prompt></div>
<fieldset class="ac-sim-choices" data-sim-choices>
<legend class="ac-sr-only">选择该经营情形对应的科目表处理方案</legend>
</fieldset>
<div class="ac-sim-result" data-sim-result aria-live="polite">
<p class="ac-sim-placeholder">选定上方一种设账方案，即刻查看当前法域的机制判析、常见陷阱，以及另两地科目表的对照落位。</p>
</div>
</div>
<div data-sim-fallback>
<p>15 组模拟情形三地科目落位速查（支持在交互视图切换香港 HKFRS、中国大陆 PRC CAS 与美国 US GAAP）：① 客户逾期坏账：保留应收原值，成对增设坏账准备（Cr）与信用减值／坏账损失（Dr）（大陆 <code>1231</code>＋信用减值损失，香港 HKFRS 9 ECL，美国 ASC 326 CECL）；② 未指定套期的远期锁汇：大陆入 <code>3101</code> 衍生工具（3xxx 共同类，按余额定资产／负债），香港与美国不设共同类、直接分列 Derivative Assets / Liabilities；③ 车间未完工产品：大陆入 <code>5001</code> 生产成本／<code>5101</code> 制造费用（5xxx 成本类过渡池），香港与美国直接入 <code>1xxx</code> 流动资产 Work in Progress (WIP)；④ 溢价发行新股：香港本地公司依 Cap. 622 无面值制全额入 Share Capital，大陆拆 <code>4001</code> 实收资本＋<code>4002</code> 资本公积，美国拆 Common Stock (Par)＋APIC；⑤ 新增 30 家客户与多区域管理账：保持一级总账精简，客户入应收明细账，地区与产品线挂维度／辅助核算；⑥ 设备折旧损耗：保留原值，配对增设资产备抵累计折旧（Cr）（大陆 <code>1602</code>，香港／美国 Accumulated Depreciation）；⑦ 预收全年订阅费与法定薪酬代扣：均挂流动负债（合同负债／Deferred Revenue ＋ 香港 MPF Payable ／ 大陆 <code>2211</code> 社保公积金 ／ 美国 Payroll Taxes Payable）；⑧ 上市公司回购自家股票暂未注销：权益备抵库存股（Treasury Shares / <code>4201</code>，Dr 余额；香港 2025-04-17 修订仅适用本地上市公司，大陆《公司法》第 162 条减资 10 日注销、其他法定用途 3 年内不超 10%）；⑨ 银行豁免剩余贷款本金：隔离单列非经常性利得（大陆 CAS 12 <code>6111</code> 投资收益—债务重组；香港 HKFRS 9 <code>4900</code> 利得；美国结清入 Gain on Extinguishment，重组续存按 ASC 470-60 检验）；⑩ 跨期现金流量套期保值：有效变动暂存权益端其他综合收益—套期储备（AOCI），大陆 CAS 24 与香港 HKFRS 9 于采购入库时调整存货初始成本，美国 ASC 815 不分拆无效且留存 AOCI 至存货售出转 COGS 时重分类；⑪ 非软件通用技术研发支出：香港 HKAS 38 与大陆 CAS 6（<code>5301</code> 研发支出）分轨处理（研究费用化、达标开发资本化），美国 US GAAP（ASC 730）原则全额费用化；⑫ 3 年不可撤销办公租约：起租日三地均按租金现值成对确认使用权资产（Dr）与租赁负债（Cr），后续损益香港 HKFRS 16 与大陆 CAS 21 拆折旧＋利息、美国 ASC 842 经营租约用单一租赁费用且无低价值豁免；⑬ 2 年免费产品质保：销售当月计提预计负债（Warranty Provision，Cr）并配对主营业务成本（COGS；大陆依 2024 解释 18 号计入 <code>6401</code> 主营业务成本）；⑭ 控股股东临时资金拆借：单设或明细隔离于关联方／股东往来负债（大陆 <code>2241</code> 其他应付款—关联方，香港／美国 Due to Shareholder / Related Party）；⑮ 过季存货跌破可变现净值：香港 HKAS 2 与大陆 CAS 1 计提存货跌价准备且市价回升可转回，美国 ASC 330 减记入 COGS 形成新成本基数、禁止转回。</p>
</div>
<script type="application/json">
{
  "jurisdictions": [
    { "id": "hk", "label": "香港 · HKFRS", "short": "香港 HKFRS", "badge": "题设主体：香港公司（HKFRS）", "currency": "港元" },
    { "id": "prc", "label": "中国大陆 · PRC CAS", "short": "中国大陆 CAS", "badge": "题设主体：中国大陆公司（PRC CAS）", "currency": "元" },
    { "id": "us", "label": "美国 · US GAAP", "short": "美国 US GAAP", "badge": "题设主体：美国公司（US GAAP）", "currency": "美元" }
  ],
  "defaultJurisdiction": "hk",
  "placeholder": "选定上方一种设账方案，即刻查看当前法域的机制判析、常见陷阱，以及另两地科目表的对照落位。",
  "scenarios": [
    {
      "num": "01",
      "short": "坏账",
      "tag": "资产备抵 · 信用减值",
      "prompt": "B2B 客户有一笔 <strong class=\"ac-hl-amt\">80,000 {cur}</strong> 应收货款已逾期 150 天，对方陷入资金紧张、<strong class=\"ac-hl-key\">预计很可能收不回，但尚未正式破产注销</strong>。科目表里该如何承接这笔坏账风险？",
      "correct": "b",
      "options": [
        {
          "id": "a",
          "title": "直接 Credit 冲减应收账款 80,000",
          "desc": "不新增科目，直接把客户应收余额减掉",
          "why": "提前直接冲减应收账款会抹除法律上仍可追索的债权原值，催收团队和审计师将无法从总账核对客户实际仍欠多少款。"
        },
        {
          "id": "b",
          "title": "保留应收原值，成对增设「坏账准备」",
          "desc": "备抵科目挂应收名下（Cr），配对损益确认减值（Dr）",
          "why": "先记 Dr 坏账／信用减值损失 ／ Cr 坏账准备，报表同时呈现应收原值、预计违约额与净额；将来确认彻底收不回时再做 Dr 坏账准备 ／ Cr 应收账款 核销，不重复冲击后续利润。"
        },
        {
          "id": "c",
          "title": "暂不入账，等法院裁定破产再记费用",
          "desc": "避免提前估算，等既成事实再处理",
          "why": "拖到破产年度才记损失，会导致当期应收资产与净利润被高估，违背权责发生制与预期信用损失原则（出现违约迹象即须预先估损）。"
        },
        {
          "id": "d",
          "title": "把 80,000 转入「其他应收款」挂账",
          "desc": "换一个资产抽屉隔离问题账款",
          "why": "在两个资产科目之间挪动位置，资产总额与当期利润分文未减，只是把坏账风险藏进了不透明的“其他应收款”。"
        }
      ],
      "cards": {
        "hk": {
          "codes": "1129 Allowance for Doubtful Accounts ＋ 6450 Bad Debt Expense",
          "role": "Contra-Asset Cr ＋ OPEX Dr",
          "tone": "cr",
          "note": "依 HKFRS 9 简化模型按全生命周期预期信用损失（ECL）计提坏账备抵，财务状况表以应收账款净额列示，附注披露原值与减值准备。"
        },
        "prc": {
          "codes": "1231 坏账准备 ＋ 6702 信用减值损失（6xxx 损益）",
          "role": "资产备抵 Cr ＋ 损益 Dr",
          "tone": "cr",
          "note": "依 CAS 22 列示“应收账款净额 ＝ 1122 余额 − 1231 余额”；金融债权减值入“信用减值损失”，正式核销时 Dr 1231 ／ Cr 1122。"
        },
        "us": {
          "codes": "Allowance for Credit Losses ＋ Bad Debt Expense（ASC 326）",
          "role": "Contra-AR Cr ＋ OPEX Dr",
          "tone": "cr",
          "note": "依 ASC 326（CECL）确认全生命周期预期信用损失；如 MSFT FY26 在应收原值旁括号单列 10.40 亿美元坏账准备。"
        }
      }
    },
    {
      "num": "02",
      "short": "锁汇",
      "tag": "未指定套期 · 双向浮动",
      "prompt": "出口企业签下 6 个月<strong class=\"ac-hl-key\">未指定套期的远期外汇合约</strong>，签约日未收付现金；此后每逢月末，合约公允价值随汇率波动<strong class=\"ac-hl-amt\">时而浮盈、时而浮亏</strong>。应归入哪类科目？",
      "variants": {
        "hk": {
          "correct": "b",
          "options": [
            {
              "id": "a",
              "title": "固定放进「银行存款」子科目",
              "desc": "与外汇相关的合约都归入货币资金",
              "why": "远期合约只是尚未交割的权利或义务，无法像现金一样随时支取，且浮亏时代表应付义务，放进银行存款会扭曲现金余额。"
            },
            {
              "id": "b",
              "title": "按期末浮盈／浮亏分列「衍生金融资产／负债」",
              "desc": "浮盈呈 Debit 入资产，浮亏呈 Credit 入负债",
              "why": "香港自建 CoA 不单设“共同类”编码段：依 HKFRS 9，报告日逐项按合约公允价值正负分别列作衍生金融资产（Dr）或衍生金融负债（Cr），未指定套期的公允价值变动直接计入当期损益。"
            },
            {
              "id": "c",
              "title": "照搬内地做法增设「3xxx 共同类」大类",
              "desc": "在香港 CoA 中把 3xxx 改作共同类核算",
              "why": "香港惯例 CoA 中 3xxx 通常代表所有者权益（Equity），并无官方“共同类”编码段；直接按资产与负债两类衍生科目承接更清晰。"
            },
            {
              "id": "d",
              "title": "存续期不入账，等 6 个月到期再记损益",
              "desc": "省去每月末按最新汇率重估盈亏",
              "why": "衍生工具在存续期内已形成真实敞口，不入表会让报表阅读者完全看不到期末潜伏的汇兑浮亏或浮盈。"
            }
          ]
        },
        "prc": {
          "tag": "大陆共同类 · 双向浮动",
          "correct": "b",
          "options": [
            {
              "id": "a",
              "title": "固定放进「1002 银行存款」子科目",
              "desc": "与外汇相关的合约都归入货币资金",
              "why": "远期合约只是尚未交割的权利或义务，无法像现金一样随时支取，且浮亏时代表应付义务，放进银行存款会扭曲现金余额。"
            },
            {
              "id": "b",
              "title": "归入「3xxx 共同类 · 3101 衍生工具」",
              "desc": "逐项合约按期末浮盈归资产、浮亏归负债",
              "why": "中国大陆专门设立 3xxx 共同类（3101 衍生工具）承接这类“身份随市价翻转”的合约：单项合约余额在 Debit 侧按资产列报，翻到 Credit 侧按负债列报，未指定套期时配对 6101 公允价值变动损益。"
            },
            {
              "id": "c",
              "title": "固定归入「2202 应付账款」",
              "desc": "当作未来要付钱的供应商往来处理",
              "why": "远期合约不是采购货款，且汇率朝有利方向波动时对手方欠公司钱，属于金融资产而非负债。"
            },
            {
              "id": "d",
              "title": "存续期不入账，等 6 个月到期再记损益",
              "desc": "省去每月末按最新汇率重估盈亏",
              "why": "衍生工具在存续期内已形成真实敞口，不入表会让报表阅读者完全看不到资产负债表日潜伏的汇兑浮亏或浮盈。"
            }
          ]
        },
        "us": {
          "correct": "b",
          "options": [
            {
              "id": "a",
              "title": "固定放进「Cash and Cash Equivalents」",
              "desc": "与外汇相关的合约都归入货币资金",
              "why": "远期合约只是尚未交割的衍生权利或义务，不具现金流动性，且浮亏时形成负债，不能归入现金及等价物。"
            },
            {
              "id": "b",
              "title": "按期末浮盈／浮亏分列「衍生资产／衍生负债」",
              "desc": "浮盈呈 Debit 入资产，浮亏呈 Credit 入负债",
              "why": "US GAAP 自建 CoA 不设“共同类”：依 ASC 815，报告日逐项按合约公允价值列示 Derivative Assets（Dr）或 Derivative Liabilities（Cr），未指定套期时公允价值变动直接入当期损益。"
            },
            {
              "id": "c",
              "title": "照搬内地做法增设「3xxx 共同类」大类",
              "desc": "在美国 CoA 中把 3xxx 改作共同类核算",
              "why": "美国 CoA 惯例 3xxx 属股东权益（Equity），不存在共同类大段；须直接按衍生资产与衍生负债列报。"
            },
            {
              "id": "d",
              "title": "存续期不入账，等 6 个月到期再记损益",
              "desc": "省去每月末按最新汇率重估盈亏",
              "why": "ASC 815 要求全部衍生工具以公允价值入表，到期才记账会漏报当期汇率风险敞口。"
            }
          ]
        }
      },
      "cards": {
        "hk": {
          "codes": "1250 Derivative Assets ／ 2350 Derivative Liabilities（HKFRS 9）",
          "role": "Asset Dr ／ Liability Cr",
          "tone": "flip",
          "note": "香港不设共同类编码段，无合法抵销权时逐项按浮盈列资产、浮亏列负债，未指定套期变动直接入当期损益。"
        },
        "prc": {
          "codes": "3101 衍生工具（共同类）＋ 6101 公允价值变动损益",
          "role": "共同类 · 视余额定方向",
          "tone": "flip",
          "note": "大陆单设 3xxx 共同类：逐项合约 Debit 余额入衍生金融资产，Credit 余额入衍生金融负债（指定套期另入 3201）。"
        },
        "us": {
          "codes": "Derivative Assets ／ Derivative Liabilities（ASC 815）",
          "role": "Asset Dr ／ Liability Cr",
          "tone": "flip",
          "note": "美国按报告日公允价值列资产或负债（满足总净额结算协议时附注可按净额列报），未指定套期变动计入当期损益。"
        }
      }
    },
    {
      "num": "03",
      "short": "在产",
      "tag": "未完工产品 · 成本归集",
      "prompt": "工厂本月领用 <strong class=\"ac-hl-amt\">120,000 {cur}</strong> 钢材，并支付车间电费与产线工人薪酬 <strong class=\"ac-hl-amt\">60,000 {cur}</strong>；月底这批设备<strong class=\"ac-hl-key\">仅完工 70%、尚未入库出售</strong>。这 180,000 {cur} 先归入什么科目？",
      "variants": {
        "hk": {
          "correct": "c",
          "options": [
            {
              "id": "a",
              "title": "全部计入「管理费用（Operating Expenses）」",
              "desc": "当月花出去的钱统一进期间费用",
              "why": "直接材料与车间产线薪酬凝结在未完工产品里，未来出售后会带来收入；一次性费用化会压低当月利润并漏计存货。"
            },
            {
              "id": "b",
              "title": "直接计入「主营业务成本（COGS）」",
              "desc": "反正都是造产品的成本，直接进销售成本",
              "why": "COGS 只匹配已经交付客户并确认收入的商品；还在车间里的半成品尚未卖出，不能提前结转损益。"
            },
            {
              "id": "c",
              "title": "归入流动资产「在产品存货（WIP）」",
              "desc": "先在 1xxx 存货归集，完工转成品、售出转 COGS",
              "why": "香港自建 CoA 不另设“5xxx 成本类”大段，直接把未完工产品的料、工、费归集在 1xxx 流动资产项下的 Work in Progress（WIP，在产品存货），完工转 Finished Goods，对外售出才结转 COGS。"
            },
            {
              "id": "d",
              "title": "计入「固定资产（PP&E）」",
              "desc": "金额较大且形态是设备，先挂固定资产",
              "why": "这批设备是为对外出售制造的存货，不留作企业长期自用，不能归入固定资产。"
            }
          ]
        },
        "prc": {
          "tag": "大陆成本类 · 未完工归集",
          "correct": "c",
          "options": [
            {
              "id": "a",
              "title": "全部计入「6602 管理费用」",
              "desc": "当月花出去的钱统一进期间费用",
              "why": "直接材料与车间产线薪酬凝结在未完工产品里，未来出售后会带来收入；一次性费用化会人为压低当月利润并漏计存货资产。"
            },
            {
              "id": "b",
              "title": "直接计入「6401 主营业务成本」",
              "desc": "反正都是造产品的成本，直接进 COGS",
              "why": "主营业务成本只匹配“已经交付给客户并确认收入”的商品；还在车间里的半成品尚未卖出，不能提前结转损益。"
            },
            {
              "id": "c",
              "title": "归入「5xxx 成本类（生产成本）」",
              "desc": "先归集在产成本，完工入库、售出转成本",
              "why": "中国大陆单设 5xxx 成本类（5001 生产成本／5101 制造费用）正是为此：先汇总直接材料、产线人工与车间制造费用形成在产品价值，完工入库转 1405 库存商品，对外售出才进 6401 主营业务成本。"
            },
            {
              "id": "d",
              "title": "计入「1601 固定资产」",
              "desc": "金额较大且形态是设备，先挂固定资产",
              "why": "这批设备是为对外出售制造的存货，不留作企业长期自用，不能归入固定资产。"
            }
          ]
        },
        "us": {
          "correct": "c",
          "options": [
            {
              "id": "a",
              "title": "全部计入「Operating Expenses（期间费用）」",
              "desc": "当月花出去的钱统一进运营费用",
              "why": "依 ASC 330，生产环节的直接材料、直接人工与合理分摊制造费用须计入存货成本，不能在完工售出前直接费用化。"
            },
            {
              "id": "b",
              "title": "直接计入「Cost of Goods Sold（COGS）」",
              "desc": "反正都是造产品的成本，直接进销售成本",
              "why": "COGS 仅确认已售商品的成本；尚未完工售出的设备仍属资产负债表存货。"
            },
            {
              "id": "c",
              "title": "归入流动资产「Work in Progress (WIP)」",
              "desc": "在 1xxx 存货子类归集，完工转成品、售出转 COGS",
              "why": "美国 CoA 不单设“成本类”编码段，直接在 1xxx 存货下设 Work in Progress（WIP）归集料、工、费，完工转 Finished Goods，交付确收时再结转 COGS。"
            },
            {
              "id": "d",
              "title": "计入「Property, Plant & Equipment (PP&E)」",
              "desc": "金额较大且形态是设备，先挂固定资产",
              "why": "对外销售的待产设备属流动资产存货，而非长期自用的 PP&E。"
            }
          ]
        }
      },
      "cards": {
        "hk": {
          "codes": "1420 Work in Progress (WIP Inventory，HKAS 2)",
          "role": "流动资产存货子类（Dr）",
          "tone": "dr",
          "note": "香港 CoA 不单设 5xxx 成本类，未完工料工费直接归集在 1xxx 存货 WIP，完工转 Finished Goods，售出转 COGS。"
        },
        "prc": {
          "codes": "5001 生产成本 ＋ 5101 制造费用（5xxx 成本类）",
          "role": "成本类过渡池（Dr）",
          "tone": "dr",
          "note": "月末制造费用分摊转入 5001 生产成本；期末未完工 5001 余额在资产负债表并入“存货”项目列示。"
        },
        "us": {
          "codes": "Work in Progress (WIP) Inventory（ASC 330）",
          "role": "Current Asset（Dr）",
          "tone": "dr",
          "note": "美国同样直接挂在 1xxx 流动资产存货项下，遵循完全吸收成本法归集制造费用，售出时转入 COGS。"
        }
      }
    },
    {
      "num": "04",
      "short": "溢价股",
      "tag": "法定股本制度 · 权益入账",
      "variants": {
        "hk": {
          "prompt": "香港本地注册有限公司按每股 <strong class=\"ac-hl-amt\">10 港元</strong> 增发 <strong class=\"ac-hl-amt\">100 万股</strong> 融资 1,000 万港元（<strong class=\"ac-hl-key\">香港 Cap. 622 实行无面值股份制</strong>）。权益科目如何入账？",
          "correct": "b",
          "options": [
            {
              "id": "a",
              "title": "将 1,000 万港元计入「主营业务收入」",
              "desc": "公司账上实实在在收进了 1,000 万资金",
              "why": "股东增资属于资本注入，与卖商品或提供服务赚来的经营收入无关，不能进入利润表虚增营收。"
            },
            {
              "id": "b",
              "title": "全额 1,000 万计入「Share Capital（股本）」",
              "desc": "无面值制取消股本溢价，融资款全额入实收股本",
              "why": "香港《公司条例》（Cap. 622）对所有香港本地注册公司强制实行无面值股份制，已取消股份面值与 Share Premium（股本溢价），1,000 万港元全额记 Cr Share Capital（注：在开曼等离岸地注册的港股如 0700.HK 仍依注册地公司法保留面值与股本溢价）。"
            },
            {
              "id": "c",
              "title": "拆成面值 100 万入股本、900 万入「Share Premium」",
              "desc": "按有面值制把超面值部分单列股本溢价",
              "why": "香港本地公司自 2014 年新《公司条例》（Cap. 622）施行起已废除面值与 Share Premium 科目；拆分股本与溢价是中国大陆、美国有面值股或开曼离岸公司的做法。"
            },
            {
              "id": "d",
              "title": "把融资溢价直接放进「未分配利润」",
              "desc": "反正是股东的钱，合并进留存收益省一个科目",
              "why": "未分配利润只记录经营累计赚得的留存收益；混入股东出资会虚增历史盈利能力与法定可分配利润基数。"
            }
          ]
        },
        "prc": {
          "prompt": "中国大陆公司按<strong class=\"ac-hl-key\">每股面值 1 元</strong>、发行价 <strong class=\"ac-hl-amt\">10 元</strong> 增发 <strong class=\"ac-hl-amt\">100 万股</strong> 融资 1,000 万元。权益科目如何入账？",
          "correct": "c",
          "options": [
            {
              "id": "a",
              "title": "将 1,000 万元计入「6001 主营业务收入」",
              "desc": "公司账上实实在在收进了 1,000 万资金",
              "why": "股东增资属于资本注入，与日常经营收入无关，不能进入利润表。"
            },
            {
              "id": "b",
              "title": "全额 1,000 万合并计入「4001 实收资本／股本」",
              "desc": "不区分面值与溢价，全部放进股本科目",
              "why": "中国大陆实行面值登记制，4001 实收资本／股本须严格对应工商登记面值（100 万），把溢价全塞进去会与登记注册资本脱节（全额入股本是香港无面值制的做法）。"
            },
            {
              "id": "c",
              "title": "面值 100 万入「4001 股本」，900 万入「4002 资本公积」",
              "desc": "按法定面值与超面值溢价分仓入权益",
              "why": "记 Dr 1002 银行存款 1,000 万 ／ Cr 4001 实收资本（股本）100 万 ／ Cr 4002 资本公积—股本溢价 900 万，既对齐工商注册资本，又与留存收益严格隔离。"
            },
            {
              "id": "d",
              "title": "把 900 万溢价放进「4104 利润分配—未分配利润」",
              "desc": "反正是股东的钱，合并进留存收益省一个科目",
              "why": "未分配利润仅核算经营赚得的留存盈利；混入股东出资溢价会扭曲盈利能力与可分红基数。"
            }
          ]
        },
        "us": {
          "prompt": "美国公司按<strong class=\"ac-hl-key\">面值 Par 0.01 美元</strong>、发行价 <strong class=\"ac-hl-amt\">10 美元</strong> 增发 <strong class=\"ac-hl-amt\">100 万股</strong> 融资 1,000 万美元。权益科目如何入账？",
          "correct": "c",
          "options": [
            {
              "id": "a",
              "title": "将 1,000 万美元计入「Revenue（营业收入）」",
              "desc": "公司账上实实在在收进了 1,000 万资金",
              "why": "增发融资是股东资本交易，不能进入利润表虚增营收。"
            },
            {
              "id": "b",
              "title": "全额 1,000 万计入「Common Stock (Par)」",
              "desc": "不拆面值与溢价，全部放进普通股科目",
              "why": "美股有面值股须将票面金额（100 万 × 0.01 ＝ 1 万美元）与超面值溢价（999 万美元）分开核算；全额入股本适用于无面值股（如香港 Cap. 622）。"
            },
            {
              "id": "c",
              "title": "面值 1 万入「Common Stock」，999 万入「APIC」",
              "desc": "按票面面额与超面值资本公积（APIC）分列",
              "why": "记 Dr Cash 1,000 万 ／ Cr Common Stock (Par 0.01 美元) 1 万 ／ Cr Additional Paid-in Capital (APIC) 999 万，清晰区分法定面额、股东超额投入与经营留存收益。"
            },
            {
              "id": "d",
              "title": "把 999 万溢价放进「Retained Earnings」",
              "desc": "反正是股东的钱，合并进留存收益省一个科目",
              "why": "Retained Earnings 只累计经营留存净利润，不可混入股东增资溢价。"
            }
          ]
        }
      },
      "cards": {
        "hk": {
          "codes": "3010 Share Capital（1,000 万港元全额入账，Cap. 622）",
          "role": "Equity（Cr · 无面值）",
          "tone": "cr",
          "note": "香港本地注册公司废除面值与 Share Premium，融资全额入 Share Capital；开曼离岸港股（如 0700.HK）仍保留面值与股本溢价。"
        },
        "prc": {
          "codes": "4001 实收资本／股本（100 万）＋ 4002 资本公积（900 万）",
          "role": "所有者权益（Cr）",
          "tone": "cr",
          "note": "4001 严格对齐工商注册资本，超面值溢价入 4002 资本公积—股本溢价，与未分配利润分账。"
        },
        "us": {
          "codes": "Common Stock (Par 0.01 美元：1 万) ＋ APIC (999 万)",
          "role": "Equity（Cr · 有面值）",
          "tone": "cr",
          "note": "美国有面值股将法定面额与超面值溢价（Additional Paid-in Capital）拆开列报，与 Retained Earnings 隔离。"
        }
      }
    },
    {
      "num": "05",
      "short": "明细维度",
      "tag": "总账粒度 vs 辅助核算",
      "prompt": "B2B 软件公司本季新增 <strong class=\"ac-hl-amt\">30 家企业客户</strong>，管理层同时要求按<strong class=\"ac-hl-key\">两个业务区域与 3 条产品线</strong>核对各自毛利。科目表该如何扩展？",
      "correct": "b",
      "options": [
        {
          "id": "a",
          "title": "为 30 家客户与各地区分别新建一级总账科目",
          "desc": "所有管理拆解需求都靠增加一级科目实现",
          "why": "把对象与维度的两两组合乘积塞进一级总账，科目表很快膨胀到上千行，试算平衡、月结与跨期同比维护成本极高。"
        },
        {
          "id": "b",
          "title": "一级总账保持精简，客户入明细、地区挂维度",
          "desc": "总账定经济性质，明细定往来对象，维度定管理视角",
          "why": "一级科目只保留“应收账款”“主营业务收入”等稳定抽屉；30 家客户挂在应收明细账里管账龄（按各笔欠款逾期天数追踪），地区与产品线用软件维度标签（Dimensions / 辅助核算）多维切表。"
        },
        {
          "id": "c",
          "title": "全部合记在一级科目，不留明细靠 Excel 查",
          "desc": "科目越少越干净，具体客户月底人工翻合同",
          "why": "缺少明细账会丢失逐户对账与账龄追踪能力，客户多付、串户或逾期坏账在账簿里全成盲区。"
        },
        {
          "id": "d",
          "title": "把每家新客户建成独立的损益一级科目",
          "desc": "按客户把收入和成本直接拆成一级总账",
          "why": "把往来客户对象混成一级损益科目既破坏标准报表结构，也会在客户增减时令历史科目表无法横向比较。"
        }
      ],
      "cards": {
        "hk": {
          "codes": "1120 Accounts Receivable (AR Sub-ledger) ＋ Tracking Categories",
          "role": "总账统驭 ＋ 维度标签",
          "tone": "dr",
          "note": "香港常用 Xero / NetSuite 保持精简 CoA，30 家客户挂入应收明细账管账龄，地区与产品线通过 Tracking Categories 切出管理账。"
        },
        "prc": {
          "codes": "1122 应收账款（客商辅助）＋ 6001／6401（部门／项目辅助）",
          "role": "一级总账 ＋ 辅助核算",
          "tone": "dr",
          "note": "大陆一级 4 位参考码保持不动，用财务软件“客商＋部门＋项目”辅助核算一键导出分客户账龄与分产品线毛利。"
        },
        "us": {
          "codes": "AR Sub-ledger ＋ Class / Department Dimensions",
          "role": "Control Account ＋ Dimensions",
          "tone": "dr",
          "note": "美国 QuickBooks / NetSuite 同样将客户沉淀于应收明细账，用 Class 与 Department 维度多维汇总管理损益。"
        }
      }
    },
    {
      "num": "06",
      "short": "折旧",
      "tag": "资产备抵 · 保留原值",
      "prompt": "公司花 <strong class=\"ac-hl-amt\">180,000 {cur}</strong> 买进服务器预计使用 3 年，需要<strong class=\"ac-hl-key\">每月反映折旧损耗，但审计与税务均要求保留 180,000 历史原值</strong>。该如何设科目？",
      "correct": "b",
      "options": [
        {
          "id": "a",
          "title": "每月直接 Credit「办公设备」5,000 {cur}",
          "desc": "设备用旧了就直接把原值数字改小",
          "why": "直接冲减主科目会擦除原始购置成本，18 个月后报表只剩 90,000，外人分不清这是“9 万买的新机”还是“18 万用了半程的旧机”。"
        },
        {
          "id": "b",
          "title": "保留设备原值，配对增设「累计折旧」备抵",
          "desc": "每月 Dr 折旧费用 ／ Cr 累计折旧，保留原值算净值",
          "why": "历史投入固定在主科目，历月累计损耗沉淀在反向备抵科目“累计折旧”里，原值、成新率（净值占购置原值的比例）与账面净值三者一目了然。"
        },
        {
          "id": "c",
          "title": "购入当月一次性全额记入「管理费用」",
          "desc": "省去 36 个月的逐月折旧分录",
          "why": "服务器在未来 36 个月持续产生效用，首月全额费用化会让当月利润失真暴跌、后续 35 个月虚高（税务首年加速扣税须在税务计算表调节，不改财务底账）。"
        },
        {
          "id": "d",
          "title": "在负债类增设「应付折旧」科目",
          "desc": "累计折旧余额在 Credit，所以归入负债",
          "why": "Credit 余额不等于负债。折旧并不欠任何外部机构现金，累计折旧是资产的抵减项（Contra-Asset），列报在资产端减项而非负债端。"
        }
      ],
      "cards": {
        "hk": {
          "codes": "1600 Office Equipment（Dr）＋ 1609 Accumulated Depreciation（Cr）",
          "role": "PP&E Dr ＋ Contra-Asset Cr",
          "tone": "cr",
          "note": "依 HKAS 16 保留设备原值并按预计寿命折旧；香港税法订明固定资产（Cap. 112 s. 16G）100% 首年扣税另在利得税计算表调节。"
        },
        "prc": {
          "codes": "1601 固定资产（原值 Dr）＋ 1602 累计折旧（备抵 Cr）",
          "role": "主资产 Dr ＋ 资产备抵 Cr",
          "tone": "cr",
          "note": "每月计提 Dr 6602 管理费用—折旧（或 5101 制造费用） ／ Cr 1602 累计折旧，主表列净值、附注披露原值与累计折旧。"
        },
        "us": {
          "codes": "PP&E (Dr) ＋ Accumulated Depreciation (Cr，ASC 360)",
          "role": "PP&E Dr ＋ Contra-Asset Cr",
          "tone": "cr",
          "note": "同 MSFT FY26 资产负债表结构：4,317.67 亿美元设备原值与 1,186.91 亿美元累计折旧分轨记录，净值 3,130.76 亿美元。"
        }
      }
    },
    {
      "num": "07",
      "short": "预收款",
      "tag": "流动负债 · 未履约与代扣",
      "variants": {
        "hk": {
          "prompt": "1 月 1 日一次收到客户支付的<strong class=\"ac-hl-key\">全年 SaaS 订阅费</strong> <strong class=\"ac-hl-amt\">120,000 港元</strong>（未来 12 个月按月交付），月底发薪时还代扣员工<strong class=\"ac-hl-key\">香港强积金（MPF）</strong>。收款与代扣款应归入什么科目？",
          "correct": "c",
          "options": [
            {
              "id": "a",
              "title": "收款当天全额记入「主营业务收入」120,000",
              "desc": "钱已落袋且不可退回，当月直接认收入",
              "why": "收现不等于履约完成。未来 12 个月仍须持续提供云服务，首月全额确收会把全年营收提前透支到一个月。"
            },
            {
              "id": "b",
              "title": "直接 Credit「应收账款」，让应收挂成负数",
              "desc": "都是客户往来款，放进应收账款少建一个科目",
              "why": "把预收义务硬塞进资产端应收账款，既低估流动负债，又会制造异常应收 Credit 余额、干扰真实回款分析。"
            },
            {
              "id": "c",
              "title": "预收款入「合同负债」，代扣 MPF 入应付薪酬",
              "desc": "未履约义务与代扣待缴强积金均挂流动负债",
              "why": "服务交付前预收订阅费属于流动负债 Contract Liabilities（Deferred Revenue），每月交付 1/12 再结转收入；代扣员工强积金属暂存待缴受托人的法定义务，挂 MPF Payable 负债。"
            },
            {
              "id": "d",
              "title": "把预收年费记入「Share Capital（股本）」",
              "desc": "当作长期沉淀在账上的资金池",
              "why": "股本只承接股东资本交易，客户预付的服务费必须通过履行合同才能转为收入，属于负债而非权益。"
            }
          ]
        },
        "prc": {
          "prompt": "1 月 1 日一次收到客户支付的<strong class=\"ac-hl-key\">全年 SaaS 订阅费</strong> <strong class=\"ac-hl-amt\">120,000 元</strong>（未来 12 个月按月交付），月底发薪时还代扣员工<strong class=\"ac-hl-key\">个人社保与住房公积金</strong>。应归入什么科目？",
          "correct": "c",
          "options": [
            {
              "id": "a",
              "title": "收款当天全额记入「6001 主营业务收入」",
              "desc": "钱已落袋且不可退回，当月直接认收入",
              "why": "依 CAS 14，未来 12 个月尚未履约的订阅费不能在收款当天一次确收，否则会虚增首月利润。"
            },
            {
              "id": "b",
              "title": "直接 Credit「1122 应收账款」挂成负数",
              "desc": "都是客户往来款，放进应收账款少建一个科目",
              "why": "预收未履约义务须与资产端应收账款分仓列报，硬冲 1122 会同时低估资产与流动负债。"
            },
            {
              "id": "c",
              "title": "预收款入「2205 合同负债」，代扣入「2211 应付职工薪酬」",
              "desc": "未履约义务与代扣待缴社保公积金均挂流动负债",
              "why": "收款时 Dr 1002 银行存款 ／ Cr 2205 合同负债（不含税额，另计增值税待转销项），按月履约结转 6001 收入；代扣个人社保公积金暂挂 2211 应付职工薪酬（或 2241 其他应付款）待次月缴纳。"
            },
            {
              "id": "d",
              "title": "把预收年费记入「4002 资本公积」",
              "desc": "当作长期沉淀在账上的资金池",
              "why": "资本公积只承接股东资本交易，客户预付服务费属于流动负债而非所有者权益。"
            }
          ]
        },
        "us": {
          "prompt": "1 月 1 日一次收到客户支付的<strong class=\"ac-hl-key\">全年 SaaS 订阅费</strong> <strong class=\"ac-hl-amt\">120,000 美元</strong>（未来 12 个月按月交付），月底发薪时还代扣员工<strong class=\"ac-hl-key\">联邦工资税（FICA）</strong>。应归入什么科目？",
          "correct": "c",
          "options": [
            {
              "id": "a",
              "title": "收款当天全额记入「SaaS Revenue」120,000",
              "desc": "钱已落袋且不可退回，当月直接认收入",
              "why": "依 ASC 606，订阅服务在未来 12 个月随时间推移履行，收现当天不得提前全额确收。"
            },
            {
              "id": "b",
              "title": "直接 Credit「Accounts Receivable」挂成负数",
              "desc": "都是客户往来款，放进应收账款少建一个科目",
              "why": "把预收年费冲减 AR 会低估流动负债并在应收明细里制造异常 Credit 余额。"
            },
            {
              "id": "c",
              "title": "预收款入「Deferred Revenue」，代扣入应付工资税",
              "desc": "未履约义务与代扣 FICA 均挂流动负债",
              "why": "尽管英文带 Revenue，Deferred / Unearned Revenue 在交付前属于流动负债（同 MSFT 729.65 亿美元 Unearned Revenue），按月转入 Revenue；代扣 FICA 挂 Payroll Taxes Payable 待向 IRS 缴纳。"
            },
            {
              "id": "d",
              "title": "把预收年费记入「APIC（资本公积）」",
              "desc": "当作长期沉淀在账上的资金池",
              "why": "APIC 仅核算股东股权出资溢价，客户预付款属于负债而非股东权益。"
            }
          ]
        }
      },
      "cards": {
        "hk": {
          "codes": "2210 Contract Liabilities (Deferred Revenue) ＋ 2225 MPF Payable",
          "role": "Current Liabilities（Cr）",
          "tone": "cr",
          "note": "同 0700.HK（Deferred revenue 1,103.09 亿元），按月履约结转入收入；代扣员工强积金 MPF 挂流动负债待汇缴受托人。"
        },
        "prc": {
          "codes": "2205 合同负债 ＋ 2211 应付职工薪酬（社保／公积金）",
          "role": "流动负债（Cr 增）",
          "tone": "cr",
          "note": "同 Kweichow Moutai（600519.SH）预收货款入合同负债（80.07 亿元），交付时 Dr 合同负债 ／ Cr 6001 主营业务收入。"
        },
        "us": {
          "codes": "Deferred / Unearned Revenue ＋ Payroll Taxes Payable（FICA）",
          "role": "Current Liabilities（Cr）",
          "tone": "cr",
          "note": "同 MSFT FY26 流动负债 Unearned revenue 729.65 亿美元；代扣员工 FICA 与联邦个税挂 Payroll Taxes Payable。"
        }
      }
    },
    {
      "num": "08",
      "short": "回购股",
      "tag": "权益备抵 · 反向 Debit",
      "prompt": "上市公司动用 <strong class=\"ac-hl-amt\">5,000 万{cur}</strong> 现金在二级市场<strong class=\"ac-hl-key\">回购自家普通股，暂未注销</strong>，计划留作员工股权激励或择机注销。这笔支出应设在什么科目？",
      "correct": "b",
      "options": [
        {
          "id": "a",
          "title": "归入资产类「交易性金融资产」",
          "desc": "买的是二级市场股票，按金融投资记资产",
          "why": "企业买回自己的股票无法构成对外部主体的索取权，属于向退出股东返还资本；记为资产会同时虚增总资产与股东权益。"
        },
        {
          "id": "b",
          "title": "归入权益备抵科目「库存股」（Dr）",
          "desc": "在权益栏以负数抵减股东权益，不改原股本",
          "why": "库存股是所有者权益的反向备抵科目（Contra-Equity）：回购时 Dr 库存股 ／ Cr 银行存款，不改变原发股本记录，在权益总额中单独扣除回购消耗的资本。"
        },
        {
          "id": "c",
          "title": "直接记入当期「管理费用」",
          "desc": "用于员工激励，先一次性扣掉利润",
          "why": "购回自身权益工具属于与股东之间的资本交易，不进入利润表；未来真正授予员工股份时，再按授予日公允价值在等待期内分摊确认薪酬费用。"
        },
        {
          "id": "d",
          "title": "归入负债类「应付股利」",
          "desc": "回购相当于替代分红，挂在股利科目",
          "why": "5,000 万{cur}现金已实际支付完毕，不存在尚未支付的外部债务，不能挂在负债端应付股利。"
        }
      ],
      "cards": {
        "hk": {
          "codes": "3090 Treasury Shares（Contra-Equity，Dr 反向）",
          "role": "Contra-Equity（Dr 反向）",
          "tone": "dr",
          "note": "香港本地上市公司自 2025-04-17 Cap. 622 修订生效起可合法持有库存股（非上市香港私企回购仍须即刻注销）；同 0700.HK 负数列示库存股。"
        },
        "prc": {
          "codes": "4201 库存股（所有者权益备抵，Dr 反向）",
          "role": "权益备抵（Dr 反向）",
          "tone": "dr",
          "note": "回购时 Dr 4201 ／ Cr 1002；依 2023《公司法》第 162 条，减资回购须 10 日内注销，股权激励／转债／护盘用途合计不超 10% 且 3 年内转让或注销。"
        },
        "us": {
          "codes": "Treasury Stock（Contra-Equity，ASC 505-30）",
          "role": "Contra-Equity（Dr 反向）",
          "tone": "dr",
          "note": "美股普遍采用成本法以负项列于股东权益底部（如 Home Depot（HD）累计库存股 −959.71 亿、McDonald's（MCD）−793.16 亿美元），无强制注销年限。"
        }
      }
    },
    {
      "num": "09",
      "short": "减免贷款",
      "tag": "非经常性利得隔离",
      "prompt": "公司资金紧张，经正式债务清偿协议，银行不可撤销地<strong class=\"ac-hl-key\">豁免了 100,000 {cur} 剩余贷款本金</strong>（<strong class=\"ac-hl-amt\">零现金流入</strong>，且非日常主营销售）。Credit 一侧该归入什么科目？",
      "variants": {
        "hk": {
          "correct": "c",
          "options": [
            {
              "id": "a",
              "title": "归入「主营业务收入（Revenue）」",
              "desc": "净资产确实增加了 100,000，直接算营收",
              "why": "把一次性银行让利混进主营营收，会扭曲核心营收增速与毛利率，误导对真实产品竞争力的判断。"
            },
            {
              "id": "b",
              "title": "Credit 冲减「管理费用」或「财务费用」",
              "desc": "少还了银行钱，就把费用扣掉 100,000",
              "why": "本金豁免属于非经常性资本利得，冲减运营费用会人为压低正常开销基数，掩盖企业真实的日常耗费。"
            },
            {
              "id": "c",
              "title": "单设「债务豁免利得（Other Gains）」",
              "desc": "Dr 银行贷款减少，Cr 隔离列示非经常利得",
              "why": "依 HKFRS 9，金融负债获豁免终止确认时，账面值与支付对价之差计入隔离单列的非经常性利得（Gain on Debt Forgiveness），清晰区分持续主营收入与一次性让利。"
            },
            {
              "id": "d",
              "title": "记入「银行存款」Debit 100,000",
              "desc": "银行免了 10 万，等于账户多出 10 万",
              "why": "银行豁免本金并未向账户打入一分钱，货币资金余额毫无变化；变化的是负债栏里欠银行的本金减少（Dr 银行贷款）。"
            }
          ]
        },
        "prc": {
          "correct": "c",
          "options": [
            {
              "id": "a",
              "title": "归入「6001 主营业务收入」",
              "desc": "净资产确实增加了 100,000，直接算营收",
              "why": "把一次性银行让利混进主营营收，会扭曲核心营收增速与毛利率。"
            },
            {
              "id": "b",
              "title": "Credit 冲减「6602 管理费用」或「财务费用」",
              "desc": "少还了银行钱，就把费用扣掉 100,000",
              "why": "本金豁免属于非经常性利得，不能用来冲减正常期间费用基数。"
            },
            {
              "id": "c",
              "title": "归入「6111 投资收益（—债务重组利得）」",
              "desc": "依 CAS 12 隔离列示金融负债终止确认利得",
              "why": "现行 CAS 12（债务重组）规定，无关联银行豁免金融负债本金产生的利得计入 6111 投资收益（不再计入旧口径的营业外收入），既与主营收入隔离，又符合现行报表规范（若为控股股东豁免则视同出资入 4002 资本公积）。"
            },
            {
              "id": "d",
              "title": "记入「1002 银行存款」Debit 100,000",
              "desc": "银行免了 10 万，等于账户多出 10 万",
              "why": "银行豁免本金并未打入现金，货币资金分文未增，变化的是负债端借款减少。"
            }
          ]
        },
        "us": {
          "correct": "c",
          "options": [
            {
              "id": "a",
              "title": "归入「Revenue（营业收入）」",
              "desc": "净资产确实增加了 100,000，直接算营收",
              "why": "一次性债权人减免不属客户合同履约收入，不得混入营业收入。"
            },
            {
              "id": "b",
              "title": "Credit 冲减「Operating Expenses」",
              "desc": "少还了银行钱，就把运营费用扣掉 100,000",
              "why": "冲减运营费用会人为压低正常经营成本，掩盖真实盈利质量。"
            },
            {
              "id": "c",
              "title": "单设「Gain on Extinguishment of Debt」",
              "desc": "Dr 银行贷款（负债减），Cr 非经常性债务清偿利得",
              "why": "债务在清偿协议下不可撤销终止确认时，依 ASC 405-20 / 470-50 将豁免额单列于营业外债务清偿利得；若债务未结清仅做条款修改（TDR，ASC 470-60），则仅当剩余未折现现金总流出低于原账面值时才即时确利得。"
            },
            {
              "id": "d",
              "title": "记入「Cash」Debit 100,000",
              "desc": "银行免了 10 万，等于账户多出 10 万",
              "why": "豁免本金无现金流入，记账变动发生在负债减少（Dr Bank Loan）与利得增加。"
            }
          ]
        }
      },
      "cards": {
        "hk": {
          "codes": "4900 Gain on Debt Forgiveness（HKFRS 9，Other Gains）",
          "role": "Non-Operating Gain Cr",
          "tone": "cr",
          "note": "HKFRS 9 按终止确认差额即时确认 Dr Bank Loan ／ Cr 4900 利得，与主营业务收入隔离（控股股东单方豁免常视同资本投入入权益）。"
        },
        "prc": {
          "codes": "6111 投资收益（—债务重组利得，CAS 12）",
          "role": "损益类 · 非主营利得 Cr",
          "tone": "cr",
          "note": "配对 Dr 2001／2501 借款 ／ Cr 6111 投资收益（金融负债终止确认利得）；控股股东豁免视同权益出资入 4002 资本公积。"
        },
        "us": {
          "codes": "Gain on Extinguishment of Debt（ASC 405-20 / 470-50）",
          "role": "Non-Operating Gain Cr",
          "tone": "cr",
          "note": "彻底清偿豁免即时确利得；若属续存条款修改（ASC 470-60），仅当剩余未折现本息总流出低于原账面值时即时确利得，否则调低实际利率。"
        }
      }
    },
    {
      "num": "10",
      "short": "跨期保值",
      "tag": "套期工具 ＋ OCI 权益暂存",
      "prompt": "12 月为锁定<strong class=\"ac-hl-key\">明年 3 月原材料采购价</strong>，企业签下远期锁价合约并指定为<strong class=\"ac-hl-key\">跨期现金流量套期</strong>；年末 12 月 31 日该合约<strong class=\"ac-hl-amt\">浮盈 50,000 {cur}</strong>（反向行情则可能浮亏）。年末该记哪个方向、落入什么科目？",
      "variants": {
        "hk": {
          "correct": "b",
          "options": [
            {
              "id": "a",
              "title": "Dr 套期资产 ／ Cr 当期损益 50,000",
              "desc": "年末浮盈直接计入今年利润表",
              "why": "被套期采购发生在明年 3 月，今年把有效套期浮盈灌进利润表会制造跨期错配（仅未能有效对冲的无效套期部分才直接进当期损益）。"
            },
            {
              "id": "b",
              "title": "Dr 衍生套期资产 ／ Cr OCI 套期储备",
              "desc": "有效浮盈暂存权益 OCI，明年入库调减存货成本",
              "why": "依 HKFRS 9：浮盈时 Dr Derivative Hedge Asset ／ Cr OCI—Cash Flow Hedge Reserve（浮亏则两栏倒置）；明年 3 月原材料采购入库时，直接从套期储备转出调整存货初始成本（成本基数调整）。"
            },
            {
              "id": "c",
              "title": "Dr 原材料存货 ／ Cr 应付账款 50,000",
              "desc": "直接调增仓库里的原材料账面金额",
              "why": "12 月 31 日明年 3 月的原材料尚未采购入库，合约对手是锁价交易方而非供应商，不能提前挂存货或应付账款。"
            },
            {
              "id": "d",
              "title": "Dr 银行存款 ／ Cr 实收股本 50,000",
              "desc": "把远期合约账面浮盈当作股东出资",
              "why": "实收股本无法在明年重分类转出对冲采购成本；跨期保值的有效损益必须停泊在可重分类的 OCI 套期储备。"
            }
          ]
        },
        "prc": {
          "correct": "b",
          "options": [
            {
              "id": "a",
              "title": "Dr 3201 套期工具 ／ Cr 当期损益 50,000",
              "desc": "年末浮盈直接计入今年利润表",
              "why": "被套期采购发生在明年 3 月，把有效浮盈提前灌进当年利润表会造成跨期错配（仅无效部分计入“套期损益”）。"
            },
            {
              "id": "b",
              "title": "Dr 3201 套期工具 ／ Cr 其他综合收益—套期储备",
              "desc": "有效浮盈暂存权益 OCI，明年入库调减存货成本",
              "why": "依 2017 版 CAS 24：浮盈记 Dr 3201 套期工具（共同类呈资产）／ Cr 其他综合收益—套期储备（浮亏则反向）；明年 3 月采购入库时转出抵减存货初始成本（成本基数调整），无效部分进“套期损益”。"
            },
            {
              "id": "c",
              "title": "Dr 1403 原材料 ／ Cr 2202 应付账款 50,000",
              "desc": "直接调增仓库里的原材料账面金额",
              "why": "明年 3 月的原材料尚未采购入库，不能提前挂原材料或供应商应付账款。"
            },
            {
              "id": "d",
              "title": "Dr 1002 银行存款 ／ Cr 4002 资本公积 50,000",
              "desc": "把远期合约账面浮盈当作股东资本公积",
              "why": "资本公积只承接股东资本交易，后续无法转出调整存货成本；跨期保值有效变动须入其他综合收益—套期储备。"
            }
          ]
        },
        "us": {
          "correct": "b",
          "options": [
            {
              "id": "a",
              "title": "Dr Derivative Asset ／ Cr Net Income 50,000",
              "desc": "年末浮盈直接计入今年利润表",
              "why": "被套期采购尚未发生，提前进今年损益会扭曲利润期间匹配；ASC 815 要求合资格现金流量套期变动先暂存权益 AOCI。"
            },
            {
              "id": "b",
              "title": "Dr Derivative Asset ／ Cr AOCI（套期储备）",
              "desc": "全额暂存 AOCI，待明年存货售出转 COGS 时重分类",
              "why": "依 US GAAP（ASC 815，经 ASU 2017-12 修订）：浮盈时 Dr Derivative Hedge Asset ／ Cr AOCI（浮亏反记），不再单独分拆无效部分，且<strong>禁止</strong>入库时调整存货成本——须留存 AOCI 至存货售出确认 COGS 时同步重分类。"
            },
            {
              "id": "c",
              "title": "Dr Raw Materials ／ Cr Accounts Payable 50,000",
              "desc": "直接调增仓库里的原材料账面金额",
              "why": "年末原材料尚未采购入库，且 US GAAP 即使明年入库也不允许用套期储备直接调整存货初始成本。"
            },
            {
              "id": "d",
              "title": "Dr Cash ／ Cr APIC 50,000",
              "desc": "把远期合约账面浮盈当作资本公积",
              "why": "APIC 不可重分类转入利润表，合资格套期变动须停泊在 AOCI（Cash Flow Hedge Reserve）。"
            }
          ]
        }
      },
      "cards": {
        "hk": {
          "codes": "Derivative Hedge Asset/Liab. ＋ OCI (Cash Flow Hedge Reserve)",
          "role": "Dr Asset / Cr OCI · 浮亏反记",
          "tone": "flip",
          "note": "HKFRS 9 有效部分暂存 OCI，明年采购入库时转出调整存货初始成本（成本基数调整）；无效部分计入当期损益。"
        },
        "prc": {
          "codes": "3201 套期工具（共同类）＋ 其他综合收益—套期储备",
          "role": "浮盈 Dr 资产／浮亏反记",
          "tone": "flip",
          "note": "CAS 24（2017）与 HKFRS 9 一致：入库时做成本基数调整抵减存货成本；无效部分单入“套期损益”。"
        },
        "us": {
          "codes": "Derivative Hedge Asset/Liab. ＋ AOCI（ASC 815）",
          "role": "Dr Asset / Cr AOCI · 浮亏反记",
          "tone": "flip",
          "note": "ASC 815（经 ASU 2017-12 修订）不分拆无效部分且禁止调整存货初始成本，须待存货售出转入 COGS 时自 AOCI 重分类。"
        }
      }
    },
    {
      "num": "11",
      "short": "研发支出",
      "tag": "研发会计分歧 · 费用化 vs 资本化",
      "prompt": "科技公司投入 <strong class=\"ac-hl-amt\">300 万{cur}</strong> 开展<strong class=\"ac-hl-key\">非软件类通用硬件与材料研发</strong>：其中 <strong class=\"ac-hl-amt\">180 万{cur}</strong> 为前期探索（研究阶段），<strong class=\"ac-hl-amt\">120 万{cur}</strong> 已通过技术可行性论证进入商业化开发阶段。科目表如何承接？",
      "variants": {
        "hk": {
          "correct": "b",
          "options": [
            {
              "id": "a",
              "title": "300 万港元全部直接资本化为「无形资产」",
              "desc": "研发出的都是技术资产，统一放资产负债表",
              "why": "研究阶段能否转化为未来经济利益高度不确定，HKAS 38 严禁将研究阶段支出资本化。"
            },
            {
              "id": "b",
              "title": "分轨核算：研究费用化、开发资本化",
              "desc": "研究 180 万入费用，达标开发 120 万入无形资产",
              "why": "香港 HKAS 38 将内部研发切为两段：180 万研究阶段直接进当期 R&D Expense，满足技术可行性等六项条件的 120 万开发支出资本化为无形资产（后续按期计提累计摊销）。"
            },
            {
              "id": "c",
              "title": "300 万港元当期全额计入「研发费用」",
              "desc": "不论是否达标，所有研发开支一律当期费用化",
              "why": "这是美国 US GAAP（ASC 730）对一般研发的处理；在香港 HKAS 38 下，已满足六项资本化条件的 120 万开发阶段支出应资本化而非强制费用化。"
            },
            {
              "id": "d",
              "title": "全部挂进「长期待摊费用」分 5 年摊销",
              "desc": "用长期待摊平滑各年利润波动",
              "why": "长期待摊费用不能用来规避 HKAS 38 严格的研究费用化与开发资本化测试。"
            }
          ]
        },
        "prc": {
          "correct": "b",
          "options": [
            {
              "id": "a",
              "title": "300 万元全部直接计入「1701 无形资产」",
              "desc": "研发出的都是技术资产，统一放资产负债表",
              "why": "CAS 6 规定研究阶段支出必须费用化，全额资本化会虚增总资产并美化当期利润。"
            },
            {
              "id": "b",
              "title": "通过「5301 研发支出」分轨归集",
              "desc": "研究 180 万转损益，开发 120 万转无形资产",
              "why": "中国大陆 CAS 6 通过 5301 研发支出分设“费用化支出”与“资本化支出”：180 万研究支出期末转损益（利润表单列研发费用），120 万达预定用途转 1701 无形资产并配对 1702 累计摊销。"
            },
            {
              "id": "c",
              "title": "300 万元当期全额费用化，不得资本化",
              "desc": "不论是否达标，所有研发开支一律直接进利润表",
              "why": "这是美国 US GAAP（ASC 730）的规则；中国大陆 CAS 6 对满足条件的 120 万开发阶段支出允许并要求按资本化路径核算。"
            },
            {
              "id": "d",
              "title": "归入「5001 生产成本」合并核算",
              "desc": "都在 5xxx 成本类里，混进车间生产成本",
              "why": "5001 归集制造待售存货的成本，混入研发支出会扭曲当期产品毛利率。"
            }
          ]
        },
        "us": {
          "correct": "c",
          "options": [
            {
              "id": "a",
              "title": "300 万美元全部直接资本化为「Intangible Assets」",
              "desc": "研发出的都是技术资产，统一放资产负债表",
              "why": "US GAAP 对内部研发极为保守，严禁把前期探索与一般研发全额资本化。"
            },
            {
              "id": "b",
              "title": "按阶段分轨：研究 180 万费用化，开发 120 万资本化",
              "desc": "已通过可行性论证的开发支出转入无形资产",
              "why": "注意法域分歧！这是香港 HKAS 38 与中国大陆 CAS 6 的做法；在 US GAAP（ASC 730）下，除内部软件（ASC 350-40）与对外软件（ASC 985-20）等特定例外外，通用硬件与材料研发即使通过可行性论证仍须全额费用化。"
            },
            {
              "id": "c",
              "title": "300 万美元当期全额计入「R&D Expense」",
              "desc": "依 ASC 730，一般内部研发支出发生即全额费用化",
              "why": "在 US GAAP（ASC 730）下，非软件类内部研发不论研究还是开发阶段，原则上均于发生当期全额计入利润表 R&D Expense（仅软件开发在 ASC 350-40 / 985-20 存在特定资本化阶段），因此跨国对比美股与港／A 股科技利润率前须先对齐研发口径。"
            },
            {
              "id": "d",
              "title": "全部挂进「Prepaid / Deferred Charges」分 5 年摊销",
              "desc": "用长期待摊平滑各年利润波动",
              "why": "不能用预付或待摊科目规避 ASC 730 的研发当期费用化强制要求。"
            }
          ]
        }
      },
      "cards": {
        "hk": {
          "codes": "R&D Expense（180 万）＋ Capitalized Dev. Costs（120 万，HKAS 38）",
          "role": "OPEX Dr ＋ Intangible Dr",
          "tone": "dr",
          "note": "HKAS 38 区分研究费用化与达标开发资本化（需同时满足技术可行性、商业意图、经济利益等六项条件）。"
        },
        "prc": {
          "codes": "5301 研发支出（—费用化 180 万 ／ —资本化 120 万）",
          "role": "成本类双轨归集（Dr）",
          "tone": "dr",
          "note": "依 CAS 6 及财会〔2018〕15 号，费用化入利润表“研发费用”，资本化完工转 1701 无形资产并按期 Cr 1702 累计摊销。"
        },
        "us": {
          "codes": "R&D Expense（300 万全额费用化，ASC 730）",
          "role": "OPEX Dr（原则全额费用）",
          "tone": "dr",
          "note": "ASC 730 要求一般内部研发全额费用化（仅内部软件 ASC 350-40 及技术可行后对外软件 ASC 985-20 允许特定阶段资本化）。"
        }
      }
    },
    {
      "num": "12",
      "short": "办公租约",
      "tag": "租赁入表 · 使用权与租赁负债",
      "prompt": "公司签下 <strong class=\"ac-hl-key\">3 年不可撤销写字楼租约</strong>，年租金 <strong class=\"ac-hl-amt\">60 万{cur}</strong>（按月支付），起租日尚未付满全年现金。当前法域主流准则下，起租日应启用哪对科目？",
      "correct": "c",
      "options": [
        {
          "id": "a",
          "title": "起租日不入账，仅按月付租记管理费用",
          "desc": "按旧习惯当作表外经营租赁处理",
          "why": "现行 HKFRS 16、CAS 21 与 ASC 842 均已取消承租人一年以上“表外经营租赁”通道（仅香港简化 SME-FRS 保留表外处理）；3 年不可撤销租金承诺构成真实表内负债。"
        },
        {
          "id": "b",
          "title": "直接记入「固定资产」与「应付账款」",
          "desc": "把租来的办公室当作自有房产挂固定资产",
          "why": "公司只取得 3 年使用权，并未拥有房产所有权，且 3 年租金现值是长期融资性质的租赁义务，与日常采购应付账款不同。"
        },
        {
          "id": "c",
          "title": "成对确认「使用权资产」与「租赁负债」",
          "desc": "按租金现值记 Dr 资产 ／ Cr 负债入表",
          "why": "起租日三地主流准则均按未来 3 年租金折现现值记 Dr 使用权资产（ROU Asset）／ Cr 租赁负债（Lease Liability）；后续损益存在法域分歧——HKFRS 16 与 CAS 21 采取单轨模型拆算折旧＋利息，US GAAP ASC 842 保留双轨模型、写字楼经营租约确认单一的直线法租赁费用。"
        },
        {
          "id": "d",
          "title": "把 3 年 180 万租金首月全记「管理费用」",
          "desc": "提前把全部合同义务一次性费用化",
          "why": "办公室在未来 36 个月持续提供使用空间，首月全额费用化既违背权责发生制，也漏记了持续存在的资产使用权。"
        }
      ],
      "cards": {
        "hk": {
          "codes": "1650 Right-of-Use (ROU) Assets ＋ 2550 Lease Liabilities（HKFRS 16）",
          "role": "ROU Dr ＋ Lease Liab. Cr",
          "tone": "dr",
          "note": "HKFRS 16 采用单模型（后续利润表拆折旧＋利息，抬高 EBITDA），豁免 ≤12 月短期及低价值租约；若采 SME-FRS 则仍不上表。"
        },
        "prc": {
          "codes": "使用权资产（配对累计折旧）＋ 租赁负债（CAS 21）",
          "role": "资产 Dr ＋ 负债 Cr 入表",
          "tone": "dr",
          "note": "CAS 21 与 HKFRS 16 趋同（单模型拆折旧＋利息），租赁负债下设“租赁付款额”与备抵“未确认融资费用”轧抵为现值。"
        },
        "us": {
          "codes": "Operating Lease ROU Assets ＋ Lease Liabilities（ASC 842）",
          "role": "ROU Dr ＋ Lease Liab. Cr",
          "tone": "dr",
          "note": "ASC 842 保留双模型：写字楼经营租赁表内确认但利润表计单一的直线法 Lease Expense，且仅设 ≤12 月短期豁免、无低价值豁免。"
        }
      }
    },
    {
      "num": "13",
      "short": "质保预计",
      "tag": "预计负债 · 售后义务匹配",
      "prompt": "硬件公司本月售出设备营收 <strong class=\"ac-hl-amt\">500 万{cur}</strong>，附带 <strong class=\"ac-hl-key\">2 年免费质保</strong>；历史返修率约 3%（预计未来维修成本 <strong class=\"ac-hl-amt\">15 万{cur}</strong>），但本月<strong class=\"ac-hl-key\">尚无客户报修、也未收到维修商发票</strong>。科目表应如何处理？",
      "correct": "b",
      "options": [
        {
          "id": "a",
          "title": "本月不设科目，等明年送修付款再记费用",
          "desc": "没拿到维修发票，暂时不确认负债与费用",
          "why": "质保义务在产品售出当月已经产生，拖到明年返修才记费用会导致今年利润虚高、明年毛利无故承压，违背收入与成本匹配原则。"
        },
        {
          "id": "b",
          "title": "销售当月即计提「预计负债」并配对质保成本",
          "desc": "虽需合理估算，但售出即形成免费维修义务",
          "why": "本月先记 Dr 主营业务成本（质保支出）15 万 ／ Cr 预计负债—产品质量保证 15 万；未来真正返修领用备件或付维修费时，Dr 预计负债 ／ Cr 存货或银行存款，不再二次扣减未来月份利润。"
        },
        {
          "id": "c",
          "title": "把 15 万{cur}挂进普通「应付账款」",
          "desc": "反正都是以后要花出去的钱，统一放应付账款",
          "why": "应付账款记录已收货、金额与债权人均已确定的商业欠款；质保义务尚无具体报修客户与发票，须与普通应付账款分仓提示估计属性。"
        },
        {
          "id": "d",
          "title": "把 15 万{cur}放进「坏账准备」",
          "desc": "同属按比例预估的风险准备，合并放坏账准备",
          "why": "坏账准备是应收账款的资产备抵（抵减收不回的钱），质保义务是未来需提供免费维修的现时负债（预计负债），两者分属不同要素。"
        }
      ],
      "cards": {
        "hk": {
          "codes": "2610 Warranty Provision ＋ 5250 Warranty Expense (COGS，HKAS 37)",
          "role": "Provision Cr ＋ Cost Dr",
          "tone": "cr",
          "note": "HKAS 37 要求很可能发生（>50%）且可合理估计时即计提预计负债，2 年期质保按到期结构拆列流动与非流动项。"
        },
        "prc": {
          "codes": "2801 预计负债（—产品质量保证）＋ 6401 主营业务成本",
          "role": "预计负债 Cr ＋ 成本 Dr",
          "tone": "cr",
          "note": "依 2024 年财政部《解释第 18 号》，保证类质保计提 Dr 6401 主营业务成本 ／ Cr 2801 预计负债（不再入销售费用）；延保服务入合同负债。"
        },
        "us": {
          "codes": "Warranty Liability ＋ Warranty Expense (COGS，ASC 460 / 450)",
          "role": "Liability Cr ＋ COGS Dr",
          "tone": "cr",
          "note": "ASC 460-10 / 450-20 要求保证类质保在售出当期计提负债进 COGS；独立出售的延长质保按 ASC 606 挂入递延收入。"
        }
      }
    },
    {
      "num": "14",
      "short": "关联拆借",
      "tag": "治理边界 · 关联往来隔离",
      "prompt": "公司短期周转吃紧，控股股东个人临时转入 <strong class=\"ac-hl-amt\">50 万{cur}</strong> 救急，<strong class=\"ac-hl-key\">约定 6 个月后归还（无增资决议，也非采购货款）</strong>。这笔资金应落入什么科目？",
      "correct": "c",
      "options": [
        {
          "id": "a",
          "title": "记入「实收资本／Share Capital」",
          "desc": "股东自己打进公司的钱都算股本",
          "why": "未经股东会增资决议与法定注册变更，且约定到期归还的资金在法律上属于债权债务关系，记入股本会虚增权益、低估真实负债率。"
        },
        {
          "id": "b",
          "title": "混入普通「应付账款」",
          "desc": "反正要还钱，挂在供应商应付账款里省事",
          "why": "应付账款只承接日常商品与服务采购欠款；把股东资金拆借混进去会掩盖关联方资金往来，审计时会被重分类并要求附注单独披露。"
        },
        {
          "id": "c",
          "title": "单设或明细隔离为「关联方／股东往来负债」",
          "desc": "确认为负债，并与供应商应付、股本严格分账",
          "why": "股东临时拆借是真实外部负债，但与经营性应付账款和银行借款来源不同；单设关联方负债科目既守住会计主体边界，又便于年报关联交易披露与随时核对归还状态。"
        },
        {
          "id": "d",
          "title": "记入「主营业务收入」",
          "desc": "银行进账 50 万先按收入入账，还钱时再记费用",
          "why": "借入周转金不产生任何经营增值，计入营收与费用会双向污染利润表。"
        }
      ],
      "cards": {
        "hk": {
          "codes": "2410 Amount Due to a Shareholder / Director（HKAS 24）",
          "role": "Related-Party Liab. Cr",
          "tone": "cr",
          "note": "香港账簿惯例单设股东／董事往来科目，在报表与附注中明确区分于 Trade Payables 与 Bank Borrowings，并按 HKAS 24 披露条款。"
        },
        "prc": {
          "codes": "2241 其他应付款（—关联方／股东拆借，CAS 36）",
          "role": "流动负债 · 关联隔离 Cr",
          "tone": "cr",
          "note": "收到时 Dr 1002 银行存款 ／ Cr 2241 其他应付款—股东，归还反记，年报附注按 CAS 36 单列关联方资金拆借。"
        },
        "us": {
          "codes": "Due to Related Party / Shareholder Loan（ASC 850）",
          "role": "Related-Party Liab. Cr",
          "tone": "cr",
          "note": "依 ASC 850 须单列关联方借款与偿还条款，不得与商业应付账款混计，防止隐藏关联融资依赖。"
        }
      }
    },
    {
      "num": "15",
      "short": "存货跌价",
      "tag": "存货减值 · 成本与可变现净值孰低",
      "prompt": "电子公司仓库积压一批上代配件，账面采购成本 <strong class=\"ac-hl-amt\">200 万{cur}</strong>；新品上市后预计清仓扣除销售费用后最多收回 <strong class=\"ac-hl-amt\">130 万{cur}</strong>（可变现净值），但<strong class=\"ac-hl-key\">目前尚未清仓卖出</strong>。跌价差额 <strong class=\"ac-hl-amt\">70 万{cur}</strong> 该如何入账？",
      "variants": {
        "hk": {
          "correct": "b",
          "options": [
            {
              "id": "a",
              "title": "暂不入账，等明年真正清仓卖出再认亏",
              "desc": "货还在仓库里没卖掉，亏损还没真正实现",
              "why": "存货可变现净值已明显低于成本，继续按 200 万挂账会高估流动资产与本期利润，违背 HKAS 2 成本与可变现净值孰低规则。"
            },
            {
              "id": "b",
              "title": "保留原值，计提「存货跌价准备」",
              "desc": "备抵 Cr 压低净值至 130 万，回升可转回",
              "why": "依 HKAS 2：计提 Dr COGS（存货减记）70 万 ／ Cr 存货跌价准备 70 万，不抹除历史采购成本同时消化风险；日后若市价回升，允许在原已计提减记额内转回。"
            },
            {
              "id": "c",
              "title": "把 70 万港元记入「坏账准备」",
              "desc": "都是资产减值准备，放进同一个备抵科目",
              "why": "坏账准备只配对金融债权（应收账款等），实物存货跌价须由配对存货的跌价准备单独抵减。"
            },
            {
              "id": "d",
              "title": "把 70 万港元转入「在产品（WIP）」",
              "desc": "配件贬值算生产环节的损耗成本",
              "why": "WIP 归集的是在产新货投入，把呆滞存货跌价转进 WIP 只会虚增新产品估值。"
            }
          ]
        },
        "prc": {
          "correct": "b",
          "options": [
            {
              "id": "a",
              "title": "暂不入账，等明年真正清仓卖出再认亏",
              "desc": "货还在仓库里没卖掉，亏损还没真正实现",
              "why": "存货可变现净值已明显低于成本，继续按 200 万挂账会高估流动资产与本期利润，违背 CAS 1 成本与可变现净值孰低规则。"
            },
            {
              "id": "b",
              "title": "保留存货原值，计提「1471 存货跌价准备」",
              "desc": "配对 Dr 6701 资产减值损失，市价回升可转回",
              "why": "依 CAS 1：计提 Dr 6701 资产减值损失 70 万 ／ Cr 1471 存货跌价准备 70 万，资产负债表按净额 130 万列示；后续若市价回升，允许在原计提额内转回（售出时同步 Dr 1471 冲减主营业务成本）。"
            },
            {
              "id": "c",
              "title": "把 70 万元记入「1231 坏账准备」",
              "desc": "都是资产减值准备，放进同一个备抵科目",
              "why": "1231 坏账准备只配对金融债权（应收账款等），实物存货跌价须由配对存货的 1471 存货跌价准备单独抵减。"
            },
            {
              "id": "d",
              "title": "把 70 万元转入「5001 生产成本」",
              "desc": "配件贬值算生产环节的损耗成本",
              "why": "5001 生产成本归集制造新产品的投入，把呆滞存货跌价塞进生产成本会虚高新产品存货估值。"
            }
          ]
        },
        "us": {
          "correct": "b",
          "options": [
            {
              "id": "a",
              "title": "暂不入账，等明年真正清仓卖出再认亏",
              "desc": "货还在仓库里没卖掉，亏损还没真正实现",
              "why": "依 ASC 330（非后进先出法与零售法采用成本与可变现净值孰低），存货净值跌破成本须当期确认减记，不能推迟到清仓年度。"
            },
            {
              "id": "b",
              "title": "将存货减记 70 万入 COGS，形成不可转回新成本",
              "desc": "计入销售成本压低至 130 万，日后涨价亦禁止转回",
              "why": "依 US GAAP（ASC 330）：将 70 万美元减记计入 COGS（实务常通过 Inventory Valuation Reserve 核算），压低后的 130 万美元直接确立为新成本基数——与 HKAS 2／CAS 1 最大区别在于后续即使市价回升，也<strong>严禁转回</strong>。"
            },
            {
              "id": "c",
              "title": "把 70 万美元记入「Allowance for Credit Losses」",
              "desc": "都是资产减值准备，放进同一个备抵科目",
              "why": "Allowance for Credit Losses 仅配对金融应收债权（ASC 326），实物存货减值须按 ASC 330 核算。"
            },
            {
              "id": "d",
              "title": "把 70 万美元转入「Work in Progress (WIP)」",
              "desc": "配件贬值算生产环节的损耗成本",
              "why": "WIP 核算未完工产线存货，转入呆滞存货跌价只会高估新产品存货价值。"
            }
          ]
        }
      },
      "cards": {
        "hk": {
          "codes": "1490 Inventory Valuation Allowance ＋ COGS（HKAS 2）",
          "role": "Contra-Inventory Cr · 可转回",
          "tone": "cr",
          "note": "HKAS 2 减记通常入 COGS，价值回升时允许在原减记额内转回；主表列示净值 130 万港元。"
        },
        "prc": {
          "codes": "1471 存货跌价准备（备抵 Cr）＋ 6701 资产减值损失（Dr）",
          "role": "资产备抵 Cr · 可转回",
          "tone": "cr",
          "note": "CAS 1 资产负债表按 200 万 − 70 万 ＝ 130 万净额列示，价值回升可转回，售出时 Dr 1471 冲减主营业务成本。"
        },
        "us": {
          "codes": "Inventory Reserve / Write-down ＋ COGS（ASC 330）",
          "role": "COGS Dr · 禁止转回",
          "tone": "cr",
          "note": "ASC 330（FIFO / 加权平均）按成本与可变现净值孰低减记至 130 万美元并确立新成本基数，日后市价回升不得转回。"
        }
      }
    }
  ]
}
</script>
</div>

<div class="ac-problem ac-widget" id="ac-02-ex-stamp" data-ac-stamp>
<div class="ac-ex-head"><span class="ac-ex-tag" id="ac02-stamp-heading">02 · 三法域真题 × 真实案例落印操练（6 题 × 3 考区）</span><span class="ac-ex-source">HKICPA / ACCA · 中国大陆 CPA · US CPA (FAR) · 结合 0700.HK、600519.SH、MSFT 等真例</span></div>
<p class="ac-ex-prompt">先在顶部切换考区，再按题号完成各地区 6 道改编真题（共 18 题），覆盖无面值与权益分配、预收履约、应计与费用化、反向备抵、库存股回购与负债跨栏。每选一个科目，下方即时提示增减方向；输入 Debit 金额时右侧默认同步镜像，可随时点击「科目说明」或「⇄ 互换 Dr / Cr」。</p>
<div class="ac-stamp-shell" data-stamp-shell hidden>
<div class="ac-sim-juris-bar" data-stamp-juris hidden></div>
<div class="ac-stamp-bar">
<div class="ac-stamp-tasks" data-stamp-tasks role="group" aria-label="选择三法域落印练习题号"></div>
<div class="ac-stamp-meta">
<span class="ac-stamp-progress" data-stamp-progress>已完成 0 / 6</span>
<button type="button" class="ac-stamp-glossary-btn" data-stamp-glossary-toggle aria-expanded="false">科目说明</button>
</div>
</div>
<div class="ac-stamp-glossary" data-stamp-glossary hidden></div>
<div class="ac-stamp-prompt" data-stamp-prompt></div>
<form class="ac-stamp-form" data-stamp-form aria-labelledby="ac02-stamp-heading" novalidate>
<div class="ac-stamp-grid">
<fieldset class="ac-stamp-fieldset is-dr">
<legend>Debit (Dr) · 左栏</legend>
<div class="ac-stamp-field">
<label for="ac02-dr-acct">Debit 科目 *</label>
<select id="ac02-dr-acct" name="dr_account" required data-error="ac02-dr-acct-err"></select>
<p class="ac-stamp-error" id="ac02-dr-acct-err" hidden>错误：请选择 Debit 科目。</p>
<div class="ac-stamp-acct-info is-empty" data-stamp-dr-info></div>
</div>
<div class="ac-stamp-field">
<div class="ac-stamp-label-row"><label for="ac02-dr-amt">Debit 金额（<span data-stamp-unit>港元</span>）*</label><button type="button" class="ac-stamp-quick-btn" data-stamp-fill-amount>填入金额</button></div>
<input id="ac02-dr-amt" name="dr_amount" type="text" inputmode="numeric" pattern="[0-9,]+" required autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="next" data-error="ac02-dr-amt-err">
<p class="ac-stamp-error" id="ac02-dr-amt-err" hidden>错误：请输入大于 0 的数字金额。</p>
</div>
</fieldset>
<fieldset class="ac-stamp-fieldset is-cr">
<legend>Credit (Cr) · 右栏</legend>
<div class="ac-stamp-field">
<label for="ac02-cr-acct">Credit 科目 *</label>
<select id="ac02-cr-acct" name="cr_account" required data-error="ac02-cr-acct-err"></select>
<p class="ac-stamp-error" id="ac02-cr-acct-err" hidden>错误：请选择 Credit 科目。</p>
<div class="ac-stamp-acct-info is-empty" data-stamp-cr-info></div>
</div>
<div class="ac-stamp-field">
<div class="ac-stamp-label-row"><label for="ac02-cr-amt">Credit 金额（<span data-stamp-unit>港元</span>）*</label><span class="ac-stamp-mirror-hint">默认同步 Dr，可单独改写</span></div>
<input id="ac02-cr-amt" name="cr_amount" type="text" inputmode="numeric" pattern="[0-9,]+" required autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" data-error="ac02-cr-amt-err">
<p class="ac-stamp-error" id="ac02-cr-amt-err" hidden>错误：请输入大于 0 的数字金额。</p>
</div>
</fieldset>
</div>
<div class="ac-stamp-actions">
<button type="submit" class="ac-stamp-submit">落印校验</button>
<button type="button" class="ac-stamp-swap" data-stamp-swap>⇄ 互换 Dr / Cr</button>
<button type="button" class="ac-stamp-reset" data-stamp-reset>清空本题</button>
</div>
</form>
<p class="ac-quiz-feedback" data-stamp-feedback role="status" aria-live="polite" hidden></p>
<div class="ac-stamp-next-wrap" data-stamp-next-wrap hidden><button type="button" class="ac-stamp-next" data-stamp-next>下一题 →</button></div>
<div class="ac-stamp-preview" data-stamp-preview hidden></div>
</div>
<script type="application/json">
{
  "jurisLabel": "选择考试法域",
  "defaultJurisdiction": "hk",
  "jurisdictions": [
    {
      "id": "hk",
      "label": "香港 · HKICPA / ACCA",
      "short": "香港",
      "badge": "香港考区 · HKICPA / ACCA · HKFRS",
      "unit": "港元",
      "accounts": [
        {"id": "cash", "label": "1010 银行存款", "group": "资产与备抵", "shortKind": "银行存款", "normal": "dr", "desc": "公司对公银行账户可用资金，属流动资产。"},
        {"id": "ar", "label": "1120 应收账款", "group": "资产与备抵", "shortKind": "应收账款", "normal": "dr", "desc": "已交付商品或服务、尚未收回的客户赊销款项。"},
        {"id": "bad_allow", "label": "1129 坏账准备（备抵）", "group": "资产与备抵", "shortKind": "坏账准备", "normal": "cr", "desc": "资产反向备抵科目：反映 HKFRS 9 预期信用损失，抵减应收账款净额而不抹除原值。"},
        {"id": "ppe", "label": "1600 办公及服务器设备", "group": "资产与备抵", "shortKind": "办公设备原值", "normal": "dr", "desc": "长期使用的服务器与办公设备历史原值。"},
        {"id": "unearned", "label": "2210 递延收入（合同负债）", "group": "负债", "shortKind": "递延收入负债", "normal": "cr", "desc": "已收到客户订阅或预付款但尚未履约的流动负债（参照 0700.HK 报表科目）。"},
        {"id": "accrued_pay", "label": "2220 应付薪酬", "group": "负债", "shortKind": "应付薪酬负债", "normal": "cr", "desc": "员工当月已提供劳动、将于次月发放的应付工资负债。"},
        {"id": "loan", "label": "2500 银行贷款", "group": "负债", "shortKind": "银行贷款负债", "normal": "cr", "desc": "向银行筹借的债务本金；借款增加记 Cr，还本或获银行豁免减少翻入 Dr。"},
        {"id": "cap", "label": "3010 实收股本（Share Capital）", "group": "权益与备抵", "shortKind": "实收股本", "normal": "cr", "desc": "香港 Cap. 622 无面值股制下，发行普通股收到的全部出资额均归入本科目。"},
        {"id": "share_prem", "label": "3020 股本溢价（Share Premium）", "group": "权益与备抵", "shortKind": "股本溢价", "normal": "cr", "desc": "保留股份面值制法域的超面值融资溢价科目（请核对香港 Cap. 622 是否适用）。"},
        {"id": "treasury", "label": "3120 库存股（权益备抵）", "group": "权益与备抵", "shortKind": "库存股（权益减项）", "normal": "dr", "desc": "公司回购自身股份形成的权益反向备抵科目，本位在 Dr，抵减股东权益。"},
        {"id": "div", "label": "3150 股息分配（权益减项）", "group": "权益与备抵", "shortKind": "股息分配", "normal": "dr", "desc": "从可分配留存收益派发给股东的股息，属权益减少而非期间费用。"},
        {"id": "rev", "label": "4010 主营业务收入", "group": "收入与利得", "shortKind": "主营业务收入", "normal": "cr", "desc": "日常销售或履约完成时确认的经营收入。"},
        {"id": "debt_gain", "label": "4900 债务重组利得（非经营利得）", "group": "收入与利得", "shortKind": "债务重组利得", "normal": "cr", "desc": "非关联债权人豁免贷款本金带来的非经营性净资产增益。"},
        {"id": "opex", "label": "6010 运营及薪酬费用", "group": "费用与损失", "shortKind": "运营及薪酬费用", "normal": "dr", "desc": "当期实际消耗的员工薪酬与日常运营期间费用。"},
        {"id": "impair_exp", "label": "6080 信用减值损失", "group": "费用与损失", "shortKind": "信用减值损失", "normal": "dr", "desc": "按 HKFRS 9 预期信用损失模型计提的当期坏账减值损失。"}
      ],
      "tasks": [
        {
          "num": "01",
          "group": "HKICPA / ACCA · Cap. 622 无面值股制",
          "short": "无面值增发",
          "prompt": "参照香港本地注册上市公司（如 <strong class=\"ac-hl-key\">Sun Hung Kai Properties（0016.HK）</strong>）适用的《公司条例》（Cap. 622）无面值股份制：某香港有限公司按每股 12 港元增发 100,000 股普通股，全额收到股东银行汇款 <strong class=\"ac-hl-amt\">1,200,000 港元</strong>。请落印分录。",
          "amount": 1200000,
          "dr": "cash",
          "cr": "cap",
          "traps": {
            "cash|share_prem": "香港 2014 年施行的新《公司条例》（Cap. 622）已全面废除股份面值与“股本溢价”科目，发行价款 1,200,000 港元须全额记入 3010 实收股本。",
            "cash|rev": "股东增资属于所有者权益投入而非日常经营收入，Credit 栏应选 3010 实收股本。"
          },
          "note": "左右同增：香港无面值制不拆面值与溢价，收到的发行价全额落印 Cr 3010 实收股本，同时 Dr 1010 银行存款。"
        },
        {
          "num": "02",
          "group": "HKICPA / ACCA · 参照 0700.HK 递延收入",
          "short": "递延确收",
          "prompt": "参照 <strong class=\"ac-hl-key\">Tencent（0700.HK）</strong> FY25 年报披露 1,103.09 亿元流动递延收入的核算机理：港企此前预收客户全年云服务与虚拟道具款 120,000 港元并挂入递延收入，本季完成首期履约，需将其中 <strong class=\"ac-hl-amt\">30,000 港元</strong>结转为收入（<strong class=\"ac-hl-key\">无现金流</strong>）。",
          "amount": 30000,
          "dr": "unearned",
          "cr": "rev",
          "traps": {
            "cash|rev": "预收款早前已入账，本季履约确收没有新现金流入；Debit 栏须冲减负债 2210 递延收入（合同负债）。"
          },
          "note": "右端内部搬家：递延收入收款时记 Cr，履约交付时翻入 Dr 冲减，同步确认 Cr 4010 主营业务收入。"
        },
        {
          "num": "03",
          "group": "HKICPA / ACCA · 权责发生制预提",
          "short": "预提薪酬",
          "prompt": "月末香港研发团队已完成全月交付，核算当月工资 <strong class=\"ac-hl-amt\">110,000 港元</strong>，按雇佣合约于<strong class=\"ac-hl-key\">次月 5 日</strong>经银行自动转账发放。月末应如何落印？",
          "amount": 110000,
          "dr": "opex",
          "cr": "accrued_pay",
          "traps": {
            "opex|cash": "工资到次月 5 日才打款，月末银行存款尚未流出；Credit 栏应挂流动负债 2220 应付薪酬。"
          },
          "note": "左右同增：本月已消耗的人力计入 Dr 运营及薪酬费用，未付工资挂入 Cr 应付薪酬待次月发薪时冲销。"
        },
        {
          "num": "04",
          "group": "HKICPA / ACCA · HKFRS 9 预期信用损失",
          "short": "坏账备抵",
          "prompt": "期末评估某逾期客户存在信用恶化迹象，港企按 <strong class=\"ac-hl-key\">HKFRS 9</strong> 预期信用损失模型计提坏账准备 <strong class=\"ac-hl-amt\">25,000 港元</strong>（<strong class=\"ac-hl-key\">尚未正式核销</strong>）。请在不抹除应收原值的前提下落印。",
          "amount": 25000,
          "dr": "impair_exp",
          "cr": "bad_allow",
          "traps": {
            "impair_exp|ar": "正式核销前不得直接 Cr 冲减 1120 应收账款原值，必须通过反向备抵科目 1129 坏账准备抵减净额。",
            "opex|bad_allow": "预期信用减值在 HKFRS 9 下应单独计入 6080 信用减值损失，与日常运营费用区分。"
          },
          "note": "信用减值损失记 Dr，资产反向备抵科目 1129 坏账准备增加记 Cr，报表按净值列示而保留原值。"
        },
        {
          "num": "05",
          "group": "HKICPA / ACCA · 参照 0700.HK 与 2025 Cap. 622",
          "short": "库存股回购",
          "prompt": "2025 年 4 月香港 Cap. 622 修订生效后，香港本地上市公司可合法持有库存股（非上市港企回购仍须即刻注销）；参照 <strong class=\"ac-hl-key\">0700.HK</strong> FY25 合并报表权益栏括号列示库存股 (34.50) 亿元的做法，某香港本地上市公司动用银行存款 <strong class=\"ac-hl-amt\">300,000 港元</strong>回购本公司股票作库存股。请落印。",
          "amount": 300000,
          "dr": "treasury",
          "cr": "cash",
          "traps": {
            "ppe|cash": "回购自家股份属于所有者权益减项而非企业资产，Debit 栏应选权益备抵 3120 库存股。",
            "div|cash": "股份回购虽属股东回报，但账面记入权益反向备抵 3120 库存股，与现金股息分账核算。",
            "cap|cash": "暂作库存股持有而非即时注销时，不直接冲减 3010 实收股本，应 Dr 3120 库存股（权益备抵）。"
          },
          "note": "左右同减：库存股属权益反向备抵（本位 Dr 增），回购增加权益减项记 Dr，现金流出记 Cr。"
        },
        {
          "num": "06",
          "group": "HKICPA / ACCA · 同科目跨栏（贷款豁免）",
          "short": "贷款豁免",
          "prompt": "非关联贷款银行签署书面重组协议，无条件<strong class=\"ac-hl-key\">豁免</strong>港企前期银行贷款本金 <strong class=\"ac-hl-amt\">100,000 港元</strong>（<strong class=\"ac-hl-key\">无需支付现金</strong>）。同一负债科目在减少时如何落印？",
          "amount": 100000,
          "dr": "loan",
          "cr": "debt_gain",
          "traps": {
            "loan|cash": "银行直接豁免债务未发生现金付款，银行存款分文未动；Credit 栏应选 4900 债务重组利得。",
            "loan|rev": "债务豁免不属于日常向客户销售赚取的收入，应记 4900 债务重组利得（非经营利得）。"
          },
          "note": "右端内部搬家：银行贷款负债减少翻入 Debit 栏，非关联债权人豁免带来的净资产增益记入 Credit 栏债务重组利得。"
        }
      ]
    },
    {
      "id": "prc",
      "label": "中国大陆 · 注册会计师 CPA",
      "short": "大陆",
      "badge": "中国大陆考区 · CPA · PRC CAS",
      "unit": "元",
      "accounts": [
        {"id": "cash", "label": "1002 银行存款", "group": "资产与备抵", "shortKind": "银行存款", "normal": "dr", "desc": "企业对公银行基本结算户可用资金。"},
        {"id": "ar", "label": "1122 应收账款", "group": "资产与备抵", "shortKind": "应收账款", "normal": "dr", "desc": "已交付商品或服务尚未收回的客户赊销款。"},
        {"id": "bad_allow", "label": "1231 坏账准备（备抵）", "group": "资产与备抵", "shortKind": "坏账准备", "normal": "cr", "desc": "资产反向备抵科目：按 CAS 22 计提的应收账款预期信用损失准备。"},
        {"id": "contract_liab", "label": "2205 合同负债", "group": "负债", "shortKind": "合同负债", "normal": "cr", "desc": "CAS 14 规定：已收客户货款或定金、尚未转移商品控制权的履约义务（不含税）。"},
        {"id": "other_ap", "label": "2241 其他应付款（应付母公司）", "group": "负债", "shortKind": "应付母公司拆借款", "normal": "cr", "desc": "企业向控股股东拆借资金形成的关联方应付款负债。"},
        {"id": "prov", "label": "2801 预计负债", "group": "负债", "shortKind": "预计负债", "normal": "cr", "desc": "因产品质量保证等现时义务计提的预计流动／非流动负债。"},
        {"id": "cap", "label": "4001 实收资本", "group": "权益与备抵", "shortKind": "实收资本", "normal": "cr", "desc": "股东按注册资本面额实缴投入企业的法定资本。"},
        {"id": "cap_res", "label": "4002 资本公积", "group": "权益与备抵", "shortKind": "资本公积", "normal": "cr", "desc": "资本溢价以及控股股东以股东身份豁免债务等权益性交易利得归属科目。"},
        {"id": "treasury", "label": "4201 库存股（权益备抵）", "group": "权益与备抵", "shortKind": "库存股（权益减项）", "normal": "dr", "desc": "依 2023《公司法》§162 回购本公司股份但尚未注销或转让前的权益备抵科目。"},
        {"id": "rev", "label": "6001 主营业务收入", "group": "损益", "shortKind": "主营业务收入", "normal": "cr", "desc": "日常销售商品或提供服务转移控制权时确认的经营收入。"},
        {"id": "inv_gain", "label": "6111 投资收益", "group": "损益", "shortKind": "投资收益", "normal": "cr", "desc": "金融工具处置或非关联金融负债重组损益归属科目（不适用于股东权益性豁免）。"},
        {"id": "cogs", "label": "6401 主营业务成本", "group": "损益", "shortKind": "主营业务成本", "normal": "dr", "desc": "已售商品成本；依 2024《解释第 18 号》，保证类质保费用亦计入本科目。"},
        {"id": "sell_exp", "label": "6601 销售费用", "group": "损益", "shortKind": "销售费用", "normal": "dr", "desc": "广告推广与销售渠道费用（2024《解释第 18 号》已将保证类质保移出本科目）。"},
        {"id": "impair_exp", "label": "6702 信用减值损失", "group": "损益", "shortKind": "信用减值损失", "normal": "dr", "desc": "依 CAS 22 计提应收款项预期信用损失计入的利润表损失科目。"}
      ],
      "tasks": [
        {
          "num": "01",
          "group": "中国大陆 CPA · 注册资本认缴实缴",
          "short": "平价注资",
          "prompt": "中国大陆有限责任公司获战略股东以现金平价认缴新增注册资本 <strong class=\"ac-hl-amt\">1,000,000 元</strong>（无资本溢价），资金已汇入公司基本结算户。请按 PRC CAS 落印。",
          "amount": 1000000,
          "dr": "cash",
          "cr": "cap",
          "traps": {
            "cash|cap_res": "平价认缴注册资本面额部分全额记 4001 实收资本，只有超出注册资本份额的溢价才进 4002 资本公积。",
            "cash|rev": "股东出资属于所有者权益增加，不是日常经营赚取的 6001 主营业务收入。"
          },
          "note": "左右同增：股东现金出资落入 1002 银行存款（Dr），平价认缴额对应计入 4001 实收资本（Cr）。"
        },
        {
          "num": "02",
          "group": "中国大陆 CPA · 参照 600519.SH 合同负债",
          "short": "预收合同负债",
          "prompt": "参照 <strong class=\"ac-hl-key\">Kweichow Moutai（600519.SH）</strong> FY25 年报披露 80.07 亿元合同负债的先款后货模式：某消费品公司收到经销商预付货款 <strong class=\"ac-hl-amt\">200,000 元</strong>（教学简化不含增值税，商品<strong class=\"ac-hl-key\">下月发货</strong>）。收款日如何落印？",
          "amount": 200000,
          "dr": "cash",
          "cr": "contract_liab",
          "traps": {
            "cash|rev": "商品下月才发货、控制权尚未转移，不得提前确认为 6001 主营业务收入，应先挂流动负债 2205 合同负债。",
            "cash|ar": "收到客户预付订货款属于对客户的履约义务，应 Cr 2205 合同负债，切勿直接冲减应收账款导致反向余额。"
          },
          "note": "左右同增：先款后货收钱那天银行存款增加（Dr）、2205 合同负债增加（Cr），利润表分文未动。"
        },
        {
          "num": "03",
          "group": "中国大陆 CPA · 财会〔2024〕24 号《解释第 18 号》",
          "short": "质保新规计提",
          "prompt": "依现行有效的财政部<strong class=\"ac-hl-key\">《企业会计准则解释第 18 号》（财会〔2024〕24 号）</strong>，制造业企业按历史返修率对本月已售设备计提<strong class=\"ac-hl-key\">随产品附赠、非单独售卖的保证类产品质量保证费用</strong> <strong class=\"ac-hl-amt\">45,000 元</strong>（尚未实际发生维修支出）。请按现行准则核对损益归属。",
          "amount": 45000,
          "dr": "cogs",
          "cr": "prov",
          "traps": {
            "sell_exp|prov": "准则已调整：财会〔2024〕24 号《解释第 18 号》已取消将保证类质保计入“6601 销售费用”的旧做法，现行准则统一计入 6401 主营业务成本。",
            "cogs|cash": "质保系按概率期末计提，尚未实际支付维修款，Credit 栏应挂 2801 预计负债。"
          },
          "note": "《解释第 18 号》将保证类质保统一归入 6401 主营业务成本（Dr）并同步确认 2801 预计负债（Cr），使毛利率口径与 IFRS 对齐。"
        },
        {
          "num": "04",
          "group": "中国大陆 CPA · CAS 22 预期信用损失",
          "short": "信用减值",
          "prompt": "大陆企业期末对应收账款组合按整个存续期预期信用损失（<strong class=\"ac-hl-key\">CAS 22</strong>）补提坏账准备 <strong class=\"ac-hl-amt\">35,000 元</strong>（尚未达到核销条件）。请按现行 PRC CAS 一级科目落印。",
          "amount": 35000,
          "dr": "impair_exp",
          "cr": "bad_allow",
          "traps": {
            "impair_exp|ar": "在尚未满足核销条件前，不得直接冲减 1122 应收账款原值，应 Cr 反向备抵 1231 坏账准备。"
          },
          "note": "CAS 22 下金融资产减值单走 6702 信用减值损失（Dr），通过 1231 坏账准备（Cr）保留应收账款历史原值。"
        },
        {
          "num": "05",
          "group": "中国大陆 CPA · 2023《公司法》§162 回购",
          "short": "回购库存股",
          "prompt": "A 股上市公司依修订后《公司法》第 162 条，动用银行存款 <strong class=\"ac-hl-amt\">500,000 元</strong>在二级市场回购本公司股份，拟后续用于员工持股计划（<strong class=\"ac-hl-key\">当日尚未注销</strong>）。请落印回购日分录。",
          "amount": 500000,
          "dr": "treasury",
          "cr": "cash",
          "traps": {
            "cap|cash": "回购当日股份尚未正式注销，不得直接冲减 4001 实收资本，必须先 Dr 权益反向备抵科目 4201 库存股。"
          },
          "note": "左右同减：4201 库存股属所有者权益备抵科目（本位在 Dr），回购使权益减项增加记 Dr、银行存款减少记 Cr。"
        },
        {
          "num": "06",
          "group": "中国大陆 CPA · CAS 12 股东豁免（权益性交易）",
          "short": "股东豁免债",
          "prompt": "控股母公司以股东身份与大陆子公司签署正式协议，无条件<strong class=\"ac-hl-key\">豁免</strong>子公司前期拆借款本金 <strong class=\"ac-hl-amt\">100,000 元</strong>（明确构成股东对子公司的变相资本投入，即<strong class=\"ac-hl-key\">权益性交易</strong>，无现金流出）。负债减少翻入 Dr，Credit 栏不得计入损益，应选哪个科目？",
          "amount": 100000,
          "dr": "other_ap",
          "cr": "cap_res",
          "traps": {
            "other_ap|inv_gain": "非关联金融负债重组利得可走 6111 投资收益，但控股股东基于股东身份的债务豁免属权益性交易，CAS 12 规定不得计入当期损益，须 Cr 4002 资本公积。",
            "other_ap|rev": "控股股东豁免债务不是向客户销售赚取的收入，不得以此粉饰利润表，必须计入 4002 资本公积。"
          },
          "note": "右端内部搬家：应付母公司负债减少翻入 Debit 栏，因属股东权益性投入，Credit 栏直接增加 4002 资本公积而不影响净利润。"
        }
      ]
    },
    {
      "id": "us",
      "label": "美国 · US CPA (FAR)",
      "short": "美国",
      "badge": "美国考区 · US CPA (FAR) · US GAAP",
      "unit": "美元",
      "accounts": [
        {"id": "cash", "label": "1010 银行存款（Cash）", "group": "Assets & Contra", "shortKind": "银行存款", "normal": "dr", "desc": "公司对公银行账户可用现金。"},
        {"id": "ppe", "label": "1600 数据中心设备（PP&E）", "group": "Assets & Contra", "shortKind": "设备原值", "normal": "dr", "desc": "服务器与机房设备历史采购原值，折旧时不直接冲减本科目。"},
        {"id": "acc_dep", "label": "1609 累计折旧（Accumulated Depr. · 备抵）", "group": "Assets & Contra", "shortKind": "累计折旧", "normal": "cr", "desc": "资产反向备抵科目：抵减 PP&E 账面净值而保留原值（参照 MSFT FY26 列报）。"},
        {"id": "intang", "label": "1700 无形资产（Intangible Assets）", "group": "Assets & Contra", "shortKind": "无形资产", "normal": "dr", "desc": "外购专利或特定软件资产（US GAAP ASC 730 规定常规早期研发不得挂入本科目）。"},
        {"id": "unearned", "label": "2210 未赚取收入（Unearned Revenue）", "group": "Liabilities", "shortKind": "未赚取收入负债", "normal": "cr", "desc": "预收会员年费或云软件订阅款形成的流动履约负债（参照 MSFT 与 Costco Wholesale（COST）列报）。"},
        {"id": "div_pay", "label": "2240 应付股息（Dividends Payable）", "group": "Liabilities", "shortKind": "应付股息负债", "normal": "cr", "desc": "董事会宣告现金派息日产生、待支付日清偿的流动负债。"},
        {"id": "loan", "label": "2500 长期银行借款（Notes Payable）", "group": "Liabilities", "shortKind": "长期银行借款", "normal": "cr", "desc": "企业向银行借入的长期债务本金；获豁免清偿减少时翻入 Dr 栏。"},
        {"id": "treasury", "label": "3120 库存股（Treasury Stock · 备抵）", "group": "Equity & Contra", "shortKind": "库存股（权益减项）", "normal": "dr", "desc": "成本法下公司回购普通股形成的权益反向备抵科目（美股教材亦译库藏股，参照 HD 报表列报）。"},
        {"id": "re_div", "label": "3200 留存收益（Retained Earnings）", "group": "Equity & Contra", "shortKind": "留存收益", "normal": "cr", "desc": "历年累计未分配利润（所有者权益，本位 Cr 增 / Dr 减）；董事会宣告现金股息时直接扣减本科目（记 Dr），不进入利润表费用。"},
        {"id": "rev", "label": "4010 营业收入（Revenue）", "group": "Revenues & Gains", "shortKind": "营业收入", "normal": "cr", "desc": "随会员期或服务履约按期确认的日常经营收入。"},
        {"id": "debt_gain", "label": "4900 债务清偿利得（Gain on Extinguishment）", "group": "Revenues & Gains", "shortKind": "债务清偿利得", "normal": "cr", "desc": "依 ASC 405-20 非关联债权人豁免债务本金确认的非经营利得。"},
        {"id": "dep_exp", "label": "6050 折旧费用（Depreciation Expense）", "group": "Expenses", "shortKind": "当期折旧费用", "normal": "dr", "desc": "当月分摊的服务器与设备折耗费用，与 1609 累计折旧配对使用。"},
        {"id": "rd_exp", "label": "6300 研发费用（R&D Expense）", "group": "Expenses", "shortKind": "研发费用", "normal": "dr", "desc": "依 US GAAP ASC 730 发生即全额费用化的研究与开发支出。"}
      ],
      "tasks": [
        {
          "num": "01",
          "group": "US CPA FAR · 参照 MSFT 股息宣告日",
          "short": "股息宣告",
          "prompt": "参照 <strong class=\"ac-hl-key\">Microsoft（MSFT）</strong> 季度先宣告再派发的节奏：董事会于宣告日正式宣布向普通股股东派发现金股息 <strong class=\"ac-hl-amt\">500,000 美元</strong>（支付日在 30 天后，<strong class=\"ac-hl-key\">当日尚未付款</strong>）。宣告日应如何落印？",
          "amount": 500000,
          "dr": "re_div",
          "cr": "div_pay",
          "traps": {
            "re_div|cash": "宣告日银行尚未打款，不能 Cr 1010 银行存款；一旦董事会正式宣告即产生不可撤销负债，应 Cr 2240 应付股息。",
            "rd_exp|div_pay": "现金股息属于对股东的留存收益分配而非利润表费用，Debit 栏应选 3200 留存收益（Retained Earnings）。"
          },
          "note": "右端内部搬家：股息宣告日即锁定支付义务，留存收益减少记 Dr，流动负债 2240 应付股息增加记 Cr；30 天后付款才动现金。"
        },
        {
          "num": "02",
          "group": "US CPA FAR · 参照 MSFT 与 COST 递延摊销",
          "short": "年费月摊确收",
          "prompt": "参照 <strong class=\"ac-hl-key\">MSFT</strong> FY26 年报 729.65 亿美元短期递延收入与 <strong class=\"ac-hl-key\">Costco Wholesale（COST）</strong> 会员年费摊销模式：美企年初预收全年会员与软件订阅费 <strong class=\"ac-hl-amt\">120,000 美元</strong>并挂入未赚取收入，首月履约届满，请按直线法落印<strong class=\"ac-hl-key\">首月 1/12 确收分录</strong>。",
          "amount": 10000,
          "hideQuickAmount": true,
          "dr": "unearned",
          "cr": "rev",
          "amountTraps": {
            "120000": "120,000 美元是覆盖 12 个月的全年总预收款，首月仅履约 1/12，应确认 120,000 ÷ 12 ＝ 10,000 美元收入。"
          },
          "traps": {
            "cash|rev": "会员费年初已收齐，月末按期确收没有新现金流入，须 Dr 冲减负债 2210 未赚取收入。"
          },
          "note": "右端内部搬家：120,000 ÷ 12 ＝ 10,000 美元，每月 Dr 冲减未赚取收入负债、Cr 确认当月营业收入。"
        },
        {
          "num": "03",
          "group": "US CPA FAR · ASC 730 研发支出费用化",
          "short": "研发费用化",
          "prompt": "依 US GAAP <strong class=\"ac-hl-key\">ASC 730</strong>，美国科技企业（不含已达技术可行性的特定软件）当月现付实验室新产品研发薪酬与耗材 <strong class=\"ac-hl-amt\">180,000 美元</strong>。即便管理层认为项目前景极佳，US GAAP 下仍须如何落印？",
          "amount": 180000,
          "dr": "rd_exp",
          "cr": "cash",
          "traps": {
            "intang|cash": "不同于 IFRS / PRC CAS 允许开发阶段有条件资本化，US GAAP ASC 730 要求常规研发支出发生时全额费用化，不得挂入无形资产。"
          },
          "note": "左端内部搬家：现金流出记 Cr，常规研发支出全额记 Dr 6300 研发费用直击当期利润表。"
        },
        {
          "num": "04",
          "group": "US CPA FAR · 参照 MSFT FY26 累计折旧",
          "short": "设备折旧备抵",
          "prompt": "参照 <strong class=\"ac-hl-key\">MSFT</strong> FY26 年报保留资产原值并单列 1,186.91 亿美元累计折旧的做法：美企月末对数据中心服务器计提当月折旧 <strong class=\"ac-hl-amt\">65,000 美元</strong>（<strong class=\"ac-hl-key\">无现金流</strong>）。请落印。",
          "amount": 65000,
          "dr": "dep_exp",
          "cr": "acc_dep",
          "traps": {
            "dep_exp|ppe": "不能直接 Cr 1600 数据中心设备抹去历史原值，必须通过反向备抵科目 1609 累计折旧记录累计损耗。",
            "dep_exp|cash": "折旧属于非现金成本分摊，没有资金流出，Credit 栏应选 1609 累计折旧（备抵）。"
          },
          "note": "当期折旧费用记 Dr，资产反向备抵科目 1609 累计折旧增加记 Cr，净值递减而原值清晰可见。"
        },
        {
          "num": "05",
          "group": "US CPA FAR · 参照 Home Depot（HD）成本法",
          "short": "成本法库存股",
          "prompt": "参照 <strong class=\"ac-hl-key\">Home Depot（HD）</strong> 长期采用成本法（Cost Method，按实际回购现金全额记入权益备抵、不拆面值）回购库存股的列报模式：美企动用现金 <strong class=\"ac-hl-amt\">400,000 美元</strong>在公开市场回购本公司普通股作库存股。请落印。",
          "amount": 400000,
          "dr": "treasury",
          "cr": "cash",
          "traps": {
            "re_div|cash": "成本法回购股份当日先记入权益反向备抵科目 3120 库存股（Treasury Stock），不直接扣减留存收益。",
            "ppe|cash": "企业持有的自家股票并非资产，属于抵减股东权益的反向备抵科目 3120 库存股。"
          },
          "note": "左右同减：库存股（Treasury Stock）本位在 Dr，成本法下按回购全价记 Dr 抵减权益总额、Cr 银行存款。"
        },
        {
          "num": "06",
          "group": "US CPA FAR · ASC 405-20 债务豁免跨栏",
          "short": "债务清偿利得",
          "prompt": "依 US GAAP <strong class=\"ac-hl-key\">ASC 405-20</strong>，非关联商业银行书面豁免企业前期长期银行借款本金 <strong class=\"ac-hl-amt\">100,000 美元</strong>（<strong class=\"ac-hl-key\">非股东注资、无现金流出</strong>）。负债减少跨入 Debit 栏，请落印完整分录。",
          "amount": 100000,
          "dr": "loan",
          "cr": "debt_gain",
          "traps": {
            "loan|cash": "银行系直接豁免本金，公司未支付现金，Credit 栏应确认 4900 债务清偿利得。",
            "loan|rev": "债务豁免不属于向客户销售形成的日常营业收入，应单列 4900 债务清偿利得（Gain on Extinguishment）。"
          },
          "note": "右端内部搬家：长期借款因获豁免而终止确认（从账簿消除）翻入 Debit 栏，非关联债务豁免增益记入 Credit 栏债务清偿利得。"
        }
      ]
    }
  ]
}
</script>
<details class="ac-solution">
<summary>展开三法域全部 18 题完整分录与真题解析</summary>
<div class="ac-solution-body">
<p><strong>香港考区（HKICPA / ACCA · HKFRS · 单位：港元）</strong></p>
<ol>
<li><strong>Cap. 622 无面值股增发 1,200,000</strong>：<code>Dr 1010 银行存款 ／ Cr 3010 实收股本</code>（参照 0016.HK 适用的香港无面值制，废除股本溢价）。</li>
<li><strong>递延收入履约确收 30,000</strong>：<code>Dr 2210 递延收入（合同负债） ／ Cr 4010 主营业务收入</code>（参照 0700.HK 流动递延收入机理，无现金流）。</li>
<li><strong>月末预提未发薪酬 110,000</strong>：<code>Dr 6010 运营及薪酬费用 ／ Cr 2220 应付薪酬</code>（权责发生制归属当月费用）。</li>
<li><strong>HKFRS 9 预期信用减值 25,000</strong>：<code>Dr 6080 信用减值损失 ／ Cr 1129 坏账准备（备抵）</code>（通过反向备抵保留应收原值）。</li>
<li><strong>回购库存股 300,000</strong>：<code>Dr 3120 库存股（权益备抵） ／ Cr 1010 银行存款</code>（参照 0700.HK 列报与 2025 Cap. 622 库存股修订）。</li>
<li><strong>非关联银行贷款豁免 100,000</strong>：<code>Dr 2500 银行贷款 ／ Cr 4900 债务重组利得（非经营利得）</code>（无现金流，负债减少跨入 Dr）。</li>
</ol>
<p><strong>中国大陆考区（注册会计师 CPA · PRC CAS · 单位：元）</strong></p>
<ol>
<li><strong>平价认缴实收资本 1,000,000</strong>：<code>Dr 1002 银行存款 ／ Cr 4001 实收资本</code>（平价全额入实收资本，超额溢价方入 4002 资本公积）。</li>
<li><strong>先款后货预收货款 200,000</strong>：<code>Dr 1002 银行存款 ／ Cr 2205 合同负债</code>（参照 600519.SH 先款后货模式，发货前不确收）。</li>
<li><strong>《解释第 18 号》保证类质保计提 45,000</strong>：<code>Dr 6401 主营业务成本 ／ Cr 2801 预计负债</code>（财会〔2024〕24 号已明确不再计入 6601 销售费用）。</li>
<li><strong>CAS 22 信用减值损失 35,000</strong>：<code>Dr 6702 信用减值损失 ／ Cr 1231 坏账准备（备抵）</code>（保留 1122 应收账款原值）。</li>
<li><strong>2023《公司法》§162 库存股回购 500,000</strong>：<code>Dr 4201 库存股（权益备抵） ／ Cr 1002 银行存款</code>（注销前不直接冲减 4001 实收资本）。</li>
<li><strong>控股股东豁免拆借款 100,000</strong>：<code>Dr 2241 其他应付款（应付母公司） ／ Cr 4002 资本公积</code>（CAS 12 权益性交易不得计入当期损益）。</li>
</ol>
<p><strong>美国考区（US CPA FAR · US GAAP · 单位：美元）</strong></p>
<ol>
<li><strong>现金股息宣告日 500,000</strong>：<code>Dr 3200 留存收益（Retained Earnings） ／ Cr 2240 应付股息</code>（参照 MSFT 季度派息节奏，宣告即生负债、不进费用）。</li>
<li><strong>会员／订阅年费首月确收 10,000</strong>：<code>Dr 2210 未赚取收入 ／ Cr 4010 营业收入</code>（参照 MSFT 与 COST 模式，120,000 ÷ 12 ＝ 10,000，无现金流）。</li>
<li><strong>ASC 730 研发支出全额费用化 180,000</strong>：<code>Dr 6300 研发费用 ／ Cr 1010 银行存款</code>（US GAAP 常规研发发生即费用化，不得资本化）。</li>
<li><strong>服务器月度折旧备抵 65,000</strong>：<code>Dr 6050 折旧费用 ／ Cr 1609 累计折旧（备抵）</code>（参照 MSFT FY26 保留 PP&amp;E 原值并单列累计折旧）。</li>
<li><strong>成本法回购库存股 400,000</strong>：<code>Dr 3120 库存股（Treasury Stock · 备抵） ／ Cr 1010 银行存款</code>（参照 Home Depot（HD）成本法列报，抵减股东权益）。</li>
<li><strong>ASC 405-20 债务豁免清偿 100,000</strong>：<code>Dr 2500 长期银行借款 ／ Cr 4900 债务清偿利得</code>（无现金流，负债终止确认跨入 Dr）。</li>
</ol>
</div>
</details>
</div>

<div class="ac-problem ac-widget" data-ac-quiz>
<div class="ac-ex-head"><span class="ac-ex-tag">03 · 实时自测：银行镜像与异常余额</span><span class="ac-ex-source">记账主体切换与明细账余额排查</span></div>
<p class="ac-ex-prompt">月末复核账簿时同时看到两件事：① 银行发来入账提醒：“Account Credited HKD 150,000（客户 A 结清前期应收货款）”；② 公司应收账款明细账中，客户 B 期末显示为 <strong>Credit 余额 20,000 港元</strong>。下面哪一项会计判断准确？</p>
<div class="ac-quiz-options" role="group" aria-label="练习 3 选项">
<button type="button" class="ac-quiz-opt" data-quiz-choice data-correct="false" data-reason="不准确。银行通知里的 Credited 站在银行账本（客户存款是银行负债）角度；在公司账本里收钱增加银行存款，应记 Dr 银行存款。"><span class="ac-quiz-key" aria-hidden="true"><span>A</span></span><span>公司应按银行提示记 Cr“银行存款 150,000”，并记 Dr“应收账款—客户 A 150,000”。</span></button>
<button type="button" class="ac-quiz-opt" data-quiz-choice data-correct="true" data-reason="判断准确。① 在公司账簿里收到客户 A 回款应记 Dr“银行存款 150,000”、Cr“应收账款—客户 A 150,000”；② 应收账款正常为 Debit 余额，客户 B 出现 Credit 余额 20,000 港元属于反常方向，通常对应客户多付、预付款直接冲挂应收或串户，应核查原因并在编报时重分类至合同负债／预收款项。"><span class="ac-quiz-key" aria-hidden="true"><span>B</span></span><span>① 公司账簿应记 Dr“银行存款 150,000”、Cr“应收账款—客户 A 150,000”；② 客户 B 的应收 Credit 余额属反向异常，需查明是否属客户预付／多付或串户并视情重分类为负债。</span></button>
<button type="button" class="ac-quiz-opt" data-quiz-choice data-correct="false" data-reason="不准确。应收账款出现 Credit 余额代表公司反过来欠客户货或款（预收／多收），并非客户还欠公司 20,000 港元。"><span class="ac-quiz-key" aria-hidden="true"><span>C</span></span><span>客户 B 应收账款 Credit 余额 20,000 港元说明客户 B 仍欠公司 20,000 港元未结清，属正常状态。</span></button>
<button type="button" class="ac-quiz-opt" data-quiz-choice data-correct="false" data-reason="不准确。在资产负债表编制中，不同客户的应收 Debit 余额与预收性质的 Credit 余额不能随意直接正负抵销（轧差）掩盖，以免同时低估资产与负债。"><span class="ac-quiz-key" aria-hidden="true"><span>D</span></span><span>只要全公司“应收账款”总账合计仍为 Debit 余额，客户 B 的单户 Credit 余额无需核查，直接与客户 A 正负抵销（轧差）列报即可。</span></button>
</div>
<p class="ac-quiz-feedback" data-quiz-feedback hidden aria-live="polite"></p>
<details class="ac-solution">
<summary>展开完整分录与重分类依据</summary>
<div class="ac-solution-body">
<p><strong>正确选项：B。</strong></p>
<ul>
<li><strong>银行视角反转</strong>：客户 A 结清前期应收账款，对公司来说左端资产内部一增一减——<code>Dr 1010 银行存款 150,000 ／ Cr 1120 应收账款—客户 A 150,000</code>。银行通知称 Credited，只因为客户存款在商业银行账簿里是负债。</li>
<li><strong>反向余额排雷</strong>：正常情况下资产科目余额落在 Debit 栏。客户 B 在应收明细账里出现 Credit 余额 20,000 港元，说明收款总额大于已开票应收额，常见原因包括未走“合同负债”科目直接把客户预付款记入应收 Cr 栏、客户重复打款待退，或误把客户 C 的回款串记到了客户 B 名下。查实若属预收或待退款项，期末编报须重分类至流动负债，避免与其余客户的应收账款相互抵销。</li>
</ul>
</div>
</details>
</div>

<div class="ac-problem ac-widget">
<div class="ac-ex-head"><span class="ac-ex-tag">04 · 真实年报科目映射</span><span class="ac-ex-source">Microsoft（MSFT）FY26 · Tencent（0700.HK）FY25 · Kweichow Moutai（600519.SH）FY25</span></div>
<p class="ac-ex-prompt">下表抽取自三家真实上市公司最新公开合并资产负债表的 10 个真实项目。请先逐项判断每个项目属于哪一大类要素（标出其中的<strong>备抵科目</strong>）以及它在底层总账中的<strong>正常余额方向</strong>（Debit 或 Credit），再回答表后的两道辨析题：</p>
<div class="ac-table-wrap">
<table class="ac-coa-table">
<thead><tr><th>序号</th><th>公司与准则</th><th>年报原件项目名称</th><th class="is-num">期末报告金额</th></tr></thead>
<tbody>
<tr><td class="is-code">1</td><td>MSFT（US GAAP）</td><td>Accumulated depreciation（附注括号抵减 PP&amp;E）</td><td class="is-num">1,186.91 亿美元</td></tr>
<tr><td class="is-code">2</td><td>MSFT（US GAAP）</td><td>Allowance for doubtful accounts（抵减应收账款）</td><td class="is-num">10.40 亿美元</td></tr>
<tr><td class="is-code">3</td><td>MSFT（US GAAP）</td><td>Short-term unearned revenue</td><td class="is-num">729.65 亿美元</td></tr>
<tr><td class="is-code">4</td><td>0700.HK（IFRS）</td><td>Treasury shares（权益栏括号列示）</td><td class="is-num">(34.50) 亿元</td></tr>
<tr><td class="is-code">5</td><td>0700.HK（IFRS）</td><td>Shares held for share award schemes（权益栏括号列示）</td><td class="is-num">(71.24) 亿元</td></tr>
<tr><td class="is-code">6</td><td>0700.HK（IFRS）</td><td>Deferred revenue（Current）</td><td class="is-num">1,103.09 亿元</td></tr>
<tr><td class="is-code">7</td><td>0700.HK（IFRS）</td><td>Accounts payable</td><td class="is-num">1,211.27 亿元</td></tr>
<tr><td class="is-code">8</td><td>600519.SH（PRC CAS）</td><td>存货</td><td class="is-num">614.27 亿元</td></tr>
<tr><td class="is-code">9</td><td>600519.SH（PRC CAS）</td><td>合同负债</td><td class="is-num">80.07 亿元</td></tr>
<tr><td class="is-code">10</td><td>600519.SH（PRC CAS）</td><td>未分配利润</td><td class="is-num">1,919.05 亿元</td></tr>
</tbody>
</table>
</div>
<ol>
<li>第 1、2 项出现在资产端，第 4、5 项出现在权益端，为什么它们在总账里的正常余额方向都与所在大类相反？</li>
<li>第 3 项（Short-term unearned revenue）、第 6 项（Deferred revenue）与第 9 项（合同负债）里，前两项英文名字都带着“revenue（收入）”，为什么三者在资产负债表上全部归为负债、期末余额落在 Credit 栏？</li>
</ol>
<details class="ac-solution">
<summary>展开 10 项完整科目映射与辨析解析</summary>
<div class="ac-solution-body">
<div class="ac-table-wrap">
<table class="ac-coa-table">
<thead><tr><th>序号</th><th>项目名称</th><th>要素分类（含备抵标注）</th><th>正常余额方向</th></tr></thead>
<tbody>
<tr><td class="is-code">1</td><td>Accumulated depreciation</td><td>资产备抵科目（Contra-Asset）</td><td><span class="ac-dir-chip is-cr">Credit</span></td></tr>
<tr><td class="is-code">2</td><td>Allowance for doubtful accounts</td><td>资产备抵科目（Contra-Asset）</td><td><span class="ac-dir-chip is-cr">Credit</span></td></tr>
<tr><td class="is-code">3</td><td>Short-term unearned revenue</td><td>流动负债（Liability）</td><td><span class="ac-dir-chip is-cr">Credit</span></td></tr>
<tr><td class="is-code">4</td><td>Treasury shares</td><td>权益备抵科目（Contra-Equity）</td><td><span class="ac-dir-chip is-dr">Debit</span></td></tr>
<tr><td class="is-code">5</td><td>Shares held for share award schemes</td><td>权益备抵科目（Contra-Equity）</td><td><span class="ac-dir-chip is-dr">Debit</span></td></tr>
<tr><td class="is-code">6</td><td>Deferred revenue（Current）</td><td>流动负债（Liability）</td><td><span class="ac-dir-chip is-cr">Credit</span></td></tr>
<tr><td class="is-code">7</td><td>Accounts payable</td><td>流动负债（Liability）</td><td><span class="ac-dir-chip is-cr">Credit</span></td></tr>
<tr><td class="is-code">8</td><td>存货</td><td>流动资产（Asset）</td><td><span class="ac-dir-chip is-dr">Debit</span></td></tr>
<tr><td class="is-code">9</td><td>合同负债</td><td>流动负债（Liability）</td><td><span class="ac-dir-chip is-cr">Credit</span></td></tr>
<tr><td class="is-code">10</td><td>未分配利润</td><td>所有者权益（Equity）</td><td><span class="ac-dir-chip is-cr">Credit</span></td></tr>
</tbody>
</table>
</div>
<ol>
<li><strong>四项全部属于备抵科目（Contra Accounts）</strong>：MSFT 的累计折旧与坏账准备分别抵减固定资产与应收账款，因此采用与资产（Debit）相反的 <strong>Credit 余额</strong>，用来在不抹除历史原值的前提下记录累计折耗与信用减值；0700.HK 的库存股（34.50 亿元）与股份奖励计划所持股份（71.24 亿元）属于公司出资购回的自身权益工具，抵减所有者权益（Credit），因此在总账里呈 <strong>Debit 余额</strong>，并在合并资产负债表权益栏以括号负数抵减。</li>
<li><strong>三者对应完全相同的经济实质——已收款、未履约的未来交付义务</strong>：无论是 MSFT 预收的云服务与软件订阅款（729.65 亿美元）、0700.HK 预收的游戏虚拟道具与订阅费（1,103.09 亿元），还是 600519.SH 预收的经销商打款（80.07 亿元），在商品或服务尚未交付给客户前，公司对客户负有履约义务，因此都属于资产负债表上的流动负债（Cr 增加）；只有随时间推移或实际发货履约时，才按本篇 #6 那样 Dr 合同负债／递延收入、Cr 利润表主营业务收入。</li>
</ol>
</div>
</details>
</div>

单笔分录与 T-字账本解决了交易如何落账；下一篇将向前接回原始凭证，向后走通明细账、总账到调整前试算平衡表的完整循环。

---

[^pacioli]: Luca Pacioli，*Summa de arithmetica, geometria, proportioni et proportionalita*（Venice, 1494），第 9 编第 11 论 *Particularis de computis et scripturis*，系统记录威尼斯双栏非负复式记账、日记账、总账与试算核对程序。
[^prc-coa]: 中华人民共和国财政部，《企业会计准则——应用指南》（含会计科目和主要账务处理，4 位一级码为财政部参考编号）及后续修订之 CAS 12、14、21、22、24 与《企业会计准则解释第 18 号》（财会〔2024〕24 号），规范一级科目名称（如“合同负债”“信用减值损失”“使用权资产”“其他综合收益”等）与六大要素分类。
[^hk-us-coa]: Hong Kong Companies Ordinance (Cap. 622) Part 9 及 FASB Accounting Standards Codification (ASC)；香港与美国均不强制全国统一科目编号，企业按业务结构自建科目表（Chart of Accounts）并配合维度标签编制法定财报与管理账。
[^msft-fy26-bs]: Microsoft Corporation（MSFT），[FY2026 Form 10-K](https://www.sec.gov/edgar/browse/?CIK=0000789019)（截至 2026 年 6 月 30 日合并资产负债表），披露 Property and equipment 净值 313,076 M 美元（扣除累计折旧 118,691 M 美元）、应收账款净值 80,876 M 美元（扣除坏账准备 1,040 M 美元）及短期递延收入 72,965 M 美元。
[^tencent-fy25]: Tencent Holdings Limited（0700.HK），*2025 Annual Results / Annual Report*（截至 2025 年 12 月 31 日合并财务状况表，[Tencent IR](https://www.tencent.com/en-us/investors.html)），披露库存股 −34.50 亿元（原表 RMB (3,450) M）、股份奖励计划所持股份 −71.24 亿元（RMB (7,124) M）、流动递延收入 1,103.09 亿元（RMB 110,309 M）与应付账款 1,211.27 亿元（RMB 121,127 M）。
[^moutai-fy25-bs]: 贵州茅台酒股份有限公司（Kweichow Moutai Co., Ltd.，600519.SH），*2025 年年度报告*（截至 2025 年 12 月 31 日合并资产负债表，[贵州茅台官网](https://www.moutaichina.com/)），披露货币资金 516.91 亿元、存货 614.27 亿元、合同负债 80.07 亿元、应交税费 76.97 亿元及未分配利润 1,919.05 亿元。

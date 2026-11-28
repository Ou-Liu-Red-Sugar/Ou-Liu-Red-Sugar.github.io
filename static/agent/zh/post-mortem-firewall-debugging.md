# 对手盘复盘、数据除错与前向迭代

复盘 AMZN、CAT 与 UNH 对手盘防火墙暴露出的概率展平、分部重分类误读与幽灵引用拦截，拆解 weather.py、xbrl_metrics.toml 与 META、CRWV、GOOGL 六类真实数据及代码除错案例，并收束于收尾四视角审计的规则固化闭环。

Entry: zh-post-mortem-firewall-debugging | Node: NB-J03 | Language: zh | Editorial revision: 2026-11-28

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线收束篇 NB-J03《对手盘复盘、数据除错与前向迭代》，沿两类真实事后复盘展开研究方法如何从错误中自我加固：（1）对手盘防火墙复盘（AMZN/CAT/UNH）：AMZN 的 normalized 展平 10% 纯下行余量导致期望值虚高 14.86 美元/股（292.68 -> 277.82 美元）、漏掉共识世界 A4，且经裁判隔离 hw_pass_through（−1.93 / −2.15 美元而非 −7.63 美元）、纠正信用代理日期（2026-11-03）与租赁双扣；CAT 将 Rail 分部由 P&E 重分类至 RI（9M26 外部收入 24.71 亿美元）误称为“剥离”（7 处失真）并写错 1.5GW 产能重启时态，裁判将 A 类缺陷归因从 +26.04 美元/股削减至 +5.51 美元/股；UNH 抓出 9 个幽灵 F-* 事实编号并在 tools/forest.py:804–806 固化硬校验；（2）六类具体数据/代码除错案例：weather.py:597 raw 误用漏掉 also_series 掩盖了 GOOGL 29.27% 回撤（0.1931 -> 0.2927）及 SPX-DD（0.0079 -> 0.0595）；xbrl_metrics.toml:157 漏掉 DebtSecuritiesCurrent 令 NVDA 现金看似 224.43 亿美元净负债而非 565.86 亿美元（+232.20 亿美元净现金）；weather.py R.AI-BUYER-SELLER 等权 fmean（+44.57 pp 假张力）改为美元加权同比（+20.41 pp 已对账）；META 非 GAAP CapEx 349.1 亿美元已含 9.64 亿美元融资租赁本金防重复扣 35.23 亿 TTM FL；CRWV 区分 10-K 67.0% 与 Q2 10-Q 36% 集中度时滞及 61.8 亿 XBRL 对 75.13 亿 10-Q 12M 债务拆分；GOOGL v37 将表外兜底由 1,051 亿去重至 985 亿美元（剔除含在 228 亿 MD&A 中的 66 亿 TPU 重叠）；（3）以 .claude/workflows/closing-retro.js 的四路只读审计视角（study、others、tools、process）收束主线闭环，并明确前向检验纪律：不做回测、记录日事前冻结（ex-ante）、路径到期按事后基本面价值（不以事后股价）核对价值区间，个案教训写入 forests/lessons.md 备查。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-i02-cat-q3-26",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm"
      },
      "required_unit": {
        "locator": "Note 16 Segment Information（Rail 业务由 Power & Energy 调入 Resource Industries，9M26 外部收入 24.71 亿美元）及 MD&A 1.5GW 产能计划表述。",
        "scope": "核对 CAT 申报文件对分部重分类与产能重启时态的原始措辞，与对手盘声称“剥离”及“已交付”的 7 项失真对照。",
        "purpose": "演示独立裁判如何逐条核实原件并把 A 类缺陷估价从 +26.04 美元/股削减至 +5.51 美元/股。"
      },
      "title": "Caterpillar Inc.：Q3 2026 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Caterpillar Inc."
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-j03-unh-q3-26",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/731766/000073176626000266/unh-20260930.htm"
      },
      "required_unit": {
        "locator": "Form 10-Q 财务附注与研究事实台账核对范围。",
        "scope": "核对 UNH 对手盘分析中出现的 9 个幽灵 F-* 事实编号未在 facts.json 登记的问题。",
        "purpose": "说明为何必须由 tools/forest.py 在代码层对事实编号做硬校验而非依赖人工肉眼抽查。"
      },
      "title": "UnitedHealth Group Incorporated：Q3 2026 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "UnitedHealth Group Incorporated"
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-i02-nvda-q2fy27",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm"
      },
      "required_unit": {
        "locator": "Condensed Consolidated Balance Sheets（Cash and cash equivalents 224.43 亿美元、Marketable securities / DebtSecuritiesCurrent 341.43 亿美元、Total debt 333.66 亿美元）。",
        "scope": "核对 xbrl_metrics.toml 遗漏 DebtSecuritiesCurrent 时如何把 NVDA 误读为净负债，补齐后现金及短期投资达 565.86 亿美元（净现金 +232.20 亿美元）。",
        "purpose": "验证 XBRL 标签换代时静态映射文件引发的系统性口径偏差。"
      },
      "title": "NVIDIA Corporation：Q2 FY2027 Form 10-Q（截至 2026-07-26）",
      "authors": [
        "NVIDIA Corporation"
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-i02-meta-q3-26",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm"
      },
      "required_unit": {
        "locator": "MD&A Non-GAAP Free Cash Flow 调节表（非 GAAP CapEx 349.1 亿美元 vs GAAP CapEx 339.42 亿美元及融资租赁本金偿付）。",
        "scope": "核对非 GAAP CapEx 已包含当季 9.64 亿美元融资租赁本金，再重复扣除 35.23 亿美元 TTM 融资租赁会造成双重计算。",
        "purpose": "建立跨口径自由现金流与现金跑道测算的防重复纪律。"
      },
      "title": "Meta Platforms, Inc.：Q3 2026 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Meta Platforms, Inc."
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    }
  ],
  "runtime_reading_log": [],
  "export_mode": "public",
  "optional_readings": []
}
```

## Supplied entry
<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261127d">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

[《路径森林与 Market Graph 2.0：开放实验框架》](/zh/notebook/market-graph-three-statements/)搭起了四表分片与只读隔离的研究骨架，[《对手盘分析、四分法防火墙与前向更新》](/zh/notebook/counterparty-analysis-firewall/)也加上了 `Steelman` 对手盘和独立裁判两道闸门。可是在真实投研里，框架合乎逻辑并不自动保住算出来的数字——分析员会读错附注时态，模型会编造事实编号，代码也会在 XBRL 标签切换时悄悄丢掉几百亿美元现金。

把 `investing-forest` 在实际运行与 `AI CapEx Funding`（`v36 → v37`）复现过程中抓出的真实错误摊开，才能看清前向检验与规则迭代到底修补了什么。

## 对手盘防火墙复盘：余量展平、附注误读与幽灵引用 {#nb-j03-counterparty-postmortem}

加了对手盘角色之后，研究里出现的三次大偏差分别落在数学展平、财报语义误读和凭空捏造引用上。所幸三类失真都在独立裁判与脚本硬校验里被拦了下来。

<span data-text-versions id="nb-j03-text-cp">先看计算与引用防线：在 **Amazon.com, Inc.**（AMZN）森林里，只看 `normalized` 口径会把 10% 纯下行未知余量（`residual`）按 `÷ 0.90` 直接抹平，把同日期望值虚高了 14.86 美元/股，而且遗漏了市场一致预期世界（`A4`）；在 **Caterpillar Inc.**（CAT）森林里，对手盘分析员把 2026 年 3 月 Rail 分部重分类误读成“业务剥离”并写错产能重启时态，经裁判逐条核对原件后，A 类缺陷归因从 +26.04 美元/股大幅压回 +5.51 美元/股；而在 **UnitedHealth Group Incorporated**（UNH）的对手盘草稿里，脚本硬校验直接在 `steelman.hardest_facts` 拦截到 9 个未登记的幽灵 `F-*` 事实编号<span data-text-detail>（AMZN 裁判同时纠偏了三处细节：信用代理日期应为 `2026-11-03` 而非评级日 `2026-03`；`A2` 硬件成本转嫁 `hw_pass_through` 从 0.50 调至 1.00 隔离在 `A2` 内仅影响 −1.93 / −2.15 美元，而非全林通扣 −7.63 美元；并防止 EV 桥接与租金费用重复扣除经营租赁。CAT 裁判则把 `A1` 至 `A4` 分别核定为 +2.83、+1.79、+4.23、−3.34 美元/股，剔除 `C5` 终端 EBIT 并按 64 次 LHS 实测凸性 +4.23 美元。UNH 的校验教训最终固化在 `tools/forest.py` 第 804–806 行的强拦截报错与回归测试里）</span>。[^amzn-q3]<sup>，</sup>[^cat-q3]<sup>，</sup>[^unh-q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-j03-fig-counterparty" data-ff-views>
<div class="ff-head"><p class="ff-title">三起对手盘防火墙复盘：数学展平、附注误读与幽灵引用</p><div class="ff-switch" role="group" aria-label="切换公司案例" hidden><button type="button" data-ff-view-choice="amzn" aria-pressed="true">AMZN · 余量与归因</button><button type="button" data-ff-view-choice="cat" aria-pressed="false">CAT · 附注与时态</button><button type="button" data-ff-view-choice="unh" aria-pressed="false">UNH · 幽灵编号</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="amzn" aria-label="AMZN 对手盘与裁判复盘：一、normalized 口径把 10% 纯下行余量除以 0.90 展平，令期望值从 277.82 美元虚高 14.86 美元至 292.68 美元；二、补充缺失的共识世界 A4（A1 2028E EPS 11.39 美元对共识 14.34 美元）；三、独立裁判隔离 A2 hw_pass_through 影响为 -1.93 / -2.15 美元而非跨路径 -7.63 美元，修正信用代理日期为 2026-11-03，守住 unmoved 不碰权重，把 A3 融资窗口由开收窄。">
<svg viewBox="0 0 720 190" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="j03-f1-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="16" y="20" width="212" height="150" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.3"/>
  <text x="122" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">AMZN 初始偏差</text>
  <text x="30" y="74" font-size="11.5" fill="#3c4c44">• normalized 抹平 10% 余量</text>
  <text x="30" y="96" font-size="11.5" fill="#b5483a">  虚高 +14.86 美元（292.68）</text>
  <text x="30" y="120" font-size="11.5" fill="#3c4c44">• 缺 A4 共识；误用 −7.63 通扣</text>
  <text x="30" y="144" font-size="11.5" fill="#5e6d65">• 信用代理日期写错成 03 月</text>
  <line x1="228" y1="95" x2="264" y2="95" stroke="#23695a" stroke-width="2" marker-end="url(#j03-f1-a)"/>
  <rect x="270" y="20" width="434" height="150" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="487" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">裁判纠偏与防火墙锁定结果</text>
  <text x="288" y="76" font-size="11.5" fill="#22392f">1. 含余量基准拉回 277.82 美元，A1/A4 锁入 unmoved（不改权重）</text>
  <text x="288" y="102" font-size="11.5" fill="#22392f">2. hw_pass_through 隔离至 A2 路径：−1.93（序贯）/ −2.15（独立）</text>
  <text x="288" y="128" font-size="11.5" fill="#22392f">3. 防止 EV 桥与租金费用双重扣除经营租赁；信用代理改 2026-11-03</text>
  <text x="288" y="152" font-size="11.5" fill="#8f6033">动作：A3 融资窗口收窄 · B3 FTC 仲裁写入 would_change_my_mind</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="cat" hidden aria-label="CAT 对手盘与裁判复盘：分析员把 Rail 分部由 P&amp;E 调入 RI（9M26 外部收入 24.71 亿美元）误称为“业务剥离”（7 处失实），又把 1.5GW 产能计划重启误写成“2026Q4 已发运”，把 A 类缺陷拉高到 +26.04 美元/股。独立裁判逐条否决 7 项伪剥离声明与时态错误，扣掉超截止日终端 EBIT，把 A 类缺陷大幅削减至 +5.51 美元/股（A1 +2.83、A2 +1.79、A3 +4.23、A4 -3.34）。">
<svg viewBox="0 0 720 190" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="j03-f1-b" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="16" y="20" width="248" height="150" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.3"/>
  <text x="140" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">CAT 分析员声称（+26.04/股）</text>
  <text x="30" y="76" font-size="11.5" fill="#3c4c44">• 7 处误称 Rail 重分类为“剥离”</text>
  <text x="30" y="100" font-size="11.5" fill="#3c4c44">• “1.5GW Q4 已交付”时态错写</text>
  <text x="30" y="124" font-size="11.5" fill="#3c4c44">• 混入 11-05 后终端 EBIT 与高估凸性</text>
  <text x="30" y="150" font-size="11.5" fill="#b5483a">合计 A 缺陷：+26.04 美元/股</text>
  <line x1="264" y1="95" x2="306" y2="95" stroke="#23695a" stroke-width="2" marker-end="url(#j03-f1-b)"/>
  <rect x="312" y="20" width="392" height="150" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="508" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">裁判核对 10-Q/电话会后裁决（+5.51/股）</text>
  <text x="330" y="76" font-size="12" fill="#22392f">1. Rail 仅由 P&amp;E 调入 RI（9M26 外部收入 24.71 亿），零剥离</text>
  <text x="330" y="102" font-size="12" fill="#22392f">2. 1.5GW 系计划重启产能，2026Q4 刚起步、2027 爬坡</text>
  <text x="330" y="128" font-size="12" fill="#22392f">3. 归因缩水 79%：A1 +2.83 / A2 +1.79 / A3 +4.23 / A4 −3.34</text>
  <text x="330" y="152" font-size="11.5" fill="#5e6d65">注：实测 64-LHS 凸性 +4.23 美元（非分析员宣称的 +6.21）</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="unh" hidden aria-label="UNH 幽灵引用拦截与代码加固：对手盘分析员在 steelman.hardest_facts 里写入 9 个不存在于 facts.json 或 model.json 中的幽灵 F-* 事实编号；旧版 counterparty_problems() 静默跳过了不存在的键。修复后在 tools/forest.py 第 804 至 806 行加入强校验，直接报错拦截并补齐回归测试。">
<svg viewBox="0 0 720 190" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="j03-f1-c" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="16" y="28" width="248" height="134" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.3"/>
  <text x="140" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">UNH 幽灵引用穿透</text>
  <text x="30" y="88" font-size="12" fill="#3c4c44">steelman.hardest_facts 编造</text>
  <text x="30" y="112" font-size="13" font-weight="700" fill="#b5483a">9 个不存在的 F-* 事实编号</text>
  <text x="30" y="140" font-size="11.5" fill="#5e6d65">旧版脚本静默跳过缺键检查</text>
  <line x1="264" y1="95" x2="306" y2="95" stroke="#23695a" stroke-width="2" marker-end="url(#j03-f1-c)"/>
  <rect x="312" y="28" width="392" height="134" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="508" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">tools/forest.py:804–806 规则固化</text>
  <text x="330" y="88" font-size="12" fill="#22392f">• 编译校验强制核对每条引用必须在 facts.json 登记</text>
  <text x="330" y="114" font-size="12" fill="#22392f">• 缺号立即抛出 cites fact id(s) ... not in facts.json</text>
  <text x="330" y="140" font-size="11.5" fill="#23695a">同步补入回归测试与 .toml 姿态提案扫描</text>
</svg>
</div>
<figcaption>点击切换三家公司复盘样本。凡是能被脚本静态拦截的错误（如幽灵编号），都不应该留到裁判肉眼环节再发现。</figcaption>
</figure>

这三起案例说明了一件事：无论模型推理多流畅，只要缺少原件时态核对与确定性键名检查，语言包装就会把“分部口径挪动”包装成“资产剥离”，也会把纯下行尾部风险悄悄除以 `0.90` 抹平。

## 代码与映射除错：隐藏回撤、漏计现金与假警报 {#nb-j03-code-bugs}

如果说对手盘复盘抓的是“人和 Agent 的建模失误”，那么在 `AI CapEx` 研究复现过程里挖出的三处代码与映射漏洞，则证明**程序本身同样会制造系统性盲区**。

<span data-text-versions id="nb-j03-text-bugs">第一处漏洞出在 `tools/weather.py:597`：`drawdown` 函数调用 `self.raw(...)` 而非 `self.raw_on(...)`，漏掉了 `also_series` 里的最新行情序列，把 **Alphabet Inc.**（GOOGL）的真实回撤硬生生藏掉了近 10 个百分点；第二处漏洞出在 `graph/taxonomy/xbrl_metrics.toml:157`：因遗漏 `DebtSecuritiesCurrent` 标签，**NVIDIA Corporation**（NVDA）看起来像是背着净负债；第三处则是前一篇提到的 `R.AI-BUYER-SELLER` 等权均值 `fmean` 制造的假张力<span data-text-detail>（`weather.py:597` 修复前，GOOGL 混用了 10 月 28 日旧价 324.89 美元，回撤仅报 `0.1931`（接近），修复后暴露为 `0.2927`（29.27%，已越过），标普回撤 `B.RISK.SPX-DD` 也从 `0.0079` 显形为 `0.0595`。`xbrl_metrics.toml:157` 修复前，NVDA 只读到 224.43 亿美元现金及等价物、相对 333.66 亿美元总债呈 +109.2 亿美元净负债；补回 341.43 亿美元短期可变现债务证券后，现金与短投合计 565.86 亿美元，实为 +232.20 亿美元净现金；`R.AI-BUYER-SELLER`（规则键 `buyer_vs_seller`）改按美元金额加权同比后，买卖方剪刀差从 +44.57 pp 假张力收窄为 +20.41 pp 已对账）</span>。[^nvda-q2]<sup>，</sup>[^googl-q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-j03-fig-bugs">
<div class="ff-head"><p class="ff-title">三处真实代码与 XBRL 映射除错：修复前误判 vs 修复后真值</p><span class="ff-sub">来源：tools/weather.py、graph/taxonomy/xbrl_metrics.toml 与 study reproduce.py 核对</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="三处代码与映射除错对比：一、weather.py 第 597 行由 self.raw 改为 self.raw_on 后，补充了 also_series 行情，GOOGL 回撤由 19.31% 接近翻转为 29.27% 已越过（差 9.96 个百分点），SPX-DD 由 0.79% 变为 5.95%；二、xbrl_metrics.toml 第 157 行补入 DebtSecuritiesCurrent（341.43 亿美元），NVDA 现金从 224.43 亿美元（误判净负债 +109.2 亿）恢复为 565.86 亿美元（净现金 +232.20 亿）；三、weather.py R.AI-BUYER-SELLER 由等权 fmean 改为美元金额加权同比，差值由 +44.57 pp 假张力修正为 +20.41 pp 已对账。">
<svg viewBox="0 0 720 210" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="j03-f2-s" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="14" y="16" width="222" height="54" rx="8" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.2"/>
  <text x="28" y="38" font-size="12" font-weight="700" fill="#22392f">weather.py:597</text>
  <text x="28" y="57" font-size="11" fill="#5e6d65">raw 漏读 also_series 续接</text>
  <rect x="250" y="16" width="200" height="54" rx="8" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.2"/>
  <text x="350" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="#b5483a">GOOGL 19.31%（接近）</text>
  <text x="350" y="57" text-anchor="middle" font-size="11" fill="#5e6d65">SPX-DD 仅 0.79%</text>
  <line x1="450" y1="43" x2="486" y2="43" stroke="#23695a" stroke-width="2" marker-end="url(#j03-f2-s)"/>
  <rect x="492" y="16" width="214" height="54" rx="8" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="599" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">29.27%（已越过 −9.96pp）</text>
  <text x="599" y="57" text-anchor="middle" font-size="11" fill="#3c4c44">raw_on 修复 · SPX-DD 5.95%</text>
  <rect x="14" y="80" width="222" height="54" rx="8" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.2"/>
  <text x="28" y="102" font-size="12" font-weight="700" fill="#22392f">xbrl_metrics.toml:157</text>
  <text x="28" y="121" font-size="11" fill="#5e6d65">漏映射 DebtSecuritiesCurrent</text>
  <rect x="250" y="80" width="200" height="54" rx="8" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.2"/>
  <text x="350" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#b5483a">NVDA 现金 224.4 亿美元</text>
  <text x="350" y="121" text-anchor="middle" font-size="11" fill="#5e6d65">误判净负债 +109.2 亿</text>
  <line x1="450" y1="107" x2="486" y2="107" stroke="#23695a" stroke-width="2" marker-end="url(#j03-f2-s)"/>
  <rect x="492" y="80" width="214" height="54" rx="8" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="599" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">现金+短投 565.9 亿美元</text>
  <text x="599" y="121" text-anchor="middle" font-size="11" fill="#3c4c44">真实净现金 +232.2 亿美元</text>
  <rect x="14" y="144" width="222" height="54" rx="8" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.2"/>
  <text x="28" y="166" font-size="12" font-weight="700" fill="#22392f">R.AI-BUYER-SELLER</text>
  <text x="28" y="185" font-size="11" fill="#5e6d65">weather.py 等权 fmean</text>
  <rect x="250" y="144" width="200" height="54" rx="8" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.2"/>
  <text x="350" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="#b5483a">+44.57 pp（假“张力”）</text>
  <text x="350" y="185" text-anchor="middle" font-size="11" fill="#5e6d65">+110.60% vs +66.03%</text>
  <line x1="450" y1="171" x2="486" y2="171" stroke="#23695a" stroke-width="2" marker-end="url(#j03-f2-s)"/>
  <rect x="492" y="144" width="214" height="54" rx="8" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="599" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">+20.41 pp（已对账）</text>
  <text x="599" y="185" text-anchor="middle" font-size="11" fill="#3c4c44">美元加权 +94.56% vs +74.14%</text>
</svg>
</div>
<figcaption>三个漏洞均已写入 tools/weather.py 与 graph/taxonomy/xbrl_metrics.toml，并通过研究复现脚本回归核对。</figcaption>
</figure>

这组除错提醒了一项反直觉的检验原则：**凡是和常识或大盘体感明显冲突的绿灯或红灯，往往源于取数路径、标签换代或聚合权重在静默作祟**。每次复核都应直接回跑原始 `reproduce.py` 与 `snapshot` 读数，不能只看报告摘要。

## 财报口径防重复与时滞陷阱：租赁、债务与兜底清洗 {#nb-j03-filing-dedup}

就算代码本身没有 bug，跨公司汇总不同财报附注时，依然容易掉进“同一笔钱扣两次”或“用去年年报覆盖今年季报”的语义陷阱。`v36 → v37` 期间连续清理了 **Meta Platforms, Inc.**（META）、**CoreWeave, Inc.**（CRWV）与 GOOGL 三起口径重叠或时滞错位。

<span data-text-versions id="nb-j03-text-dedup">META 的陷阱藏在非 GAAP 资本开支口径里：公司披露的非 GAAP CapEx 已包含当季融资租赁本金偿付，若按 GAAP 习惯在上方再扣一轮 TTM 融资租赁，就会把同一笔租赁流出算重一次；CRWV 则暴露出年报客户集中度滞后季报的更新频率错配，以及标准 XBRL 映射漏计附注分拆有/无追索权短期债务的落差；而 GOOGL 草案曾把单独披露的 TPU 回购担保与已包含该项的 MD&amp;A 担保总额直接相加，经 `v37` 剔除交叉重叠后才校准表外兜底规模<span data-text-detail>（在 META 调节表口径下，GAAP CapEx 339.42 亿美元加当季融资租赁本金 9.64 亿美元即得 349.1 亿美元非 GAAP CapEx，因此 `reproduce.py` 强制保留 `GAAP + TTM 融资租赁 35.23 亿美元` 或 `Non-GAAP 不重复扣 FL` 两条干净基准，测出的怀疑者现金跑道一致落在 59.5–60.7 个月。对 CRWV，脚本在 `extracted.json` 严格区分 `annual_10k`（67.0%）与 `quarterly_10q`（36%）更新频率，同时用 `10-Q` 附注 75.13 亿美元 12 个月到期债务替代 XBRL 的 61.8 亿美元口径，算得 2.0 个月现金跑道。GOOGL 草案原累加至 1,051 亿美元（误把 66 亿美元 TPU 回购与含该项的 228 亿美元 MD&amp;A 担保并计），在 `v37` 去重后落定为 985 亿美元，由 757 亿美元数据中心兜底、162 亿美元能源设备担保与 66 亿美元 TPU 回购组成）</span>。[^meta-q3]<sup>，</sup>[^crwv-10k]<sup>，</sup>[^crwv-q2]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-j03-fig-dedup">
<div class="ff-head"><p class="ff-title">财报防重复与时滞清洗：META、CRWV 与 GOOGL 三项口径定标</p><span class="ff-sub">统一以 SEC 原始附注的边界定义为准，不跨非 GAAP 与 GAAP 口径混拼</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="三项财报口径清洗：一、META：GAAP CapEx 339.42 亿加当季融资租赁 9.64 亿等于非 GAAP CapEx 349.1 亿，禁止在非 GAAP 之上再扣 TTM 融资租赁 35.23 亿，保持 59.5 至 60.7 个月跑道口径一致；二、CRWV：区分 10-K 67.0% 与 Q2 10-Q 36% 客户集中度时滞，并用 10-Q 附注 75.13 亿 12M 债务替换 XBRL 61.8 亿；三、GOOGL：66 亿 TPU 回购原已包在 228 亿 MD&amp;A 担保中，v37 剔除重叠后表外兜底由 1,051 亿修正为 985 亿美元。">
<svg viewBox="0 0 720 190" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="20" width="214" height="150" rx="10" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="123" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">META · 防租赁双扣</text>
  <text x="30" y="76" font-size="11.5" fill="#3c4c44">GAAP CapEx：339.42 亿</text>
  <text x="30" y="98" font-size="11.5" fill="#3c4c44">+ Q3 FL 本金 9.64 亿</text>
  <text x="30" y="120" font-size="11.5" fill="#23695a">= Non-GAAP 349.1 亿</text>
  <text x="30" y="148" font-size="11" fill="#b5483a">禁再扣 35.23 亿 TTM FL</text>
  <rect x="253" y="20" width="214" height="150" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="360" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">CRWV · 频率与债务缺口</text>
  <text x="267" y="76" font-size="11.5" fill="#3c4c44">集中度：10-K 67% 滞后</text>
  <text x="267" y="98" font-size="11.5" fill="#23695a">Q2 10-Q 已降至 36%</text>
  <text x="267" y="122" font-size="11.5" fill="#3c4c44">12M 债：XBRL 61.8 亿</text>
  <text x="267" y="148" font-size="11" fill="#b5483a">→ 10-Q 附注实为 75.13 亿</text>
  <rect x="490" y="20" width="214" height="150" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="597" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">GOOGL · v37 兜底去重</text>
  <text x="504" y="76" font-size="11.5" fill="#3c4c44">草案累加：1,051 亿美元</text>
  <text x="504" y="98" font-size="11.5" fill="#b5483a">（66 亿 TPU 含于 228 亿）</text>
  <text x="504" y="122" font-size="12" font-weight="700" fill="#23695a">去重后：985 亿美元</text>
  <text x="504" y="148" font-size="11" fill="#5e6d65">757 DC + 162 能源 + 66 TPU</text>
</svg>
</div>
<figcaption>跨年报（10-K）与季报（10-Q）读取时必须分轨标注更新频率，否则最新季报披露的结构分散会被去年旧数字覆盖。</figcaption>
</figure>

## 收尾四视角闭环：从单次除错到规则固化 {#nb-j03-closing-retro}

发现一次漏洞很容易变成“只改这一家公司数字”的打补丁。为了保证每一次复盘都能沉淀为方法进步，研究流程在收尾阶段（Stage 5）引入了 `.claude/workflows/closing-retro.js`：派出四个互相独立、受工具调用次数上限约束（各不超过 20 次）的只读审计视角并行扫描[^retro-wf]。

<span data-text-versions id="nb-j03-text-retro">`study` 视角回看本研究的逻辑与止损线；`others` 视角横向比对跨研究重复踩中的老毛病；`tools` 视角深入 `tools/forest.py` 与 `tools/sources.py` 查清程序盲区；`process` 视角核对价格防火墙和研究纪律是否全程守住<span data-text-detail>（四路只读审计最终汇总出按问题编号、领域、根因、后果与修复类型分类的结构化清单，区分“一次性样本噪声”与“须写入 `lessons.md` 或发起如 `v37` 架构变更的共性规则缺陷”，再交由后续前向新研究验证）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure research-loop" id="nb-j03-fig-retro">
<div class="ff-head"><p class="ff-title">closing-retro.js 收尾四视角并行只读审计与方法固化闭环</p><span class="ff-sub">单次除错先经四路归因分类，共性盲区再固化进代码校验或图谱新版本</span></div>
<ol class="rl-steps business-exchange" aria-label="收尾四视角闭环（.claude/workflows/closing-retro.js）：一、study 视角检查本案 log 与 /counterparty 裁决、B 类仲裁器是否接入 would_change_my_mind 及未过关项；二、others 视角对照跨研究历史，区分偶发错误与重复爆发的共性漏洞；三、tools 视角直接排查 forest.py 与 sources.py 的代码盲区并落地校验测试；四、process 视角核验 research-process 纪律与价格防火墙是否全程守住。最终输出结构化问题清单并写入 lessons.md 或 v37 变更，供下一轮前向研究检验。">
<li><span class="rl-who rl-who-agent">视角 1 · study</span><strong>本案核查</strong><small>log、/counterparty 与 B 类仲裁线接线</small></li>
<li><span class="rl-who rl-who-both">视角 2 · others</span><strong>跨案对照</strong><small>识别跨研究反复出现的共性盲区</small></li>
<li><span class="rl-who rl-who-agent">视角 3 · tools</span><strong>代码定位</strong><small>查 forest.py / weather.py 硬校验缺口</small></li>
<li><span class="rl-who">视角 4 · process</span><strong>纪律审计</strong><small>核验价格防火墙与材料冻结是否守住</small></li>
</ol>
<div class="rl-return"><span>结构化归因沉淀进 lessons.md 与图谱变更账本，经下一轮前向研究独立验证</span></div>
</figure>

规则固化后的验证同样守着一条前向纪律：**不做回测**，也不拿事后答案回去微调旧参数。每次研究都在记录日将事实、模型与路径权重做事前冻结（ex-ante）；等后续财报陆续落地、路径走到一至三年到期日时，再把记录日至终点之间实际发生的经营数据代入当时的估值框架，按**事后基本面价值**核对当年算出的价值区间，不以事后的股价涨跌充当对错裁判。复盘得到的个案教训记入 `forests/lessons.md` 备查，只有经过四视角审计并写进回归测试的共性漏洞，才会被固化为下一轮前向研究的硬边界。

从[《Agent 时代的基本面投资》](/zh/notebook/investment-returns/)的生存底线与风险收益守恒出发，经[三张财报](/zh/notebook/three-financial-statements/)、跨公司资金传导、[Minsky 姿态](/zh/notebook/claims-bridge-minsky-posture/)与两层组合防线，最终落到这套带有硬校验、口径锁与收尾复盘的研究闭环——投资研究没有一劳永逸的公式，真正能够复利积累的，正是把每一次抓错事实、修补脚本与重绘边界的教训写成下一次研究再也不会踩空的铁轨。

[^amzn-q3]: Amazon.com, Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)（2026-10-30）及 [FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm)；结合 `forests/AMZN/forest.json` 对手盘裁判记录与 `methods/changes/2026-11-27-counterparty-analysis.md`。 
[^cat-q3]: Caterpillar Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)（2026-11-04）与 [Q2 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000046/cat-20260630.htm)；结合 `forests/CAT/forest.json` 裁判裁决。
[^unh-q3]: UnitedHealth Group Incorporated，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/731766/000073176626000266/unh-20260930.htm)（2026-11-03）；结合 `methods/changes/2026-11-28-counterparty-fact-ref-check.md` 与 `tools/forest.py` 第 804–806 行。
[^nvda-q2]: NVIDIA Corporation，[Q2 FY2027 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm)（2026-08-26）；结合 `graph/taxonomy/xbrl_metrics.toml` 第 157 行修复。
[^googl-q3]: Alphabet Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm)（2026-10-29）；结合 `tools/weather.py` 第 597 行与第 980–1033 行，以及 `v37` 变更文件。
[^meta-q3]: Meta Platforms, Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm)（2026-10-22），第 727 行非 GAAP 资本开支口径；结合 `studies/2026-11-28-ai-capex-funding/README.md`。
[^crwv-10k]: CoreWeave, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm)（2026-03-02），披露 2025 年度 67.0% 客户集中度。
[^crwv-q2]: CoreWeave, Inc.，[Q2 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm)（2026-08-12），Note 2（Significant Customers 表第 436–438 行）与 Risk Factors（第 1365 行）披露 Q2 集中度降至 36%（第二、三大客户 26% 与 10%）；资产负债表及 Note 10（Debt，第 180–181、780、787 行）披露 75.13 亿美元（62.35 + 12.78 亿美元）12 个月到期有/无追索权债务。
[^retro-wf]: `investing-forest` 收尾工作流 `.claude/workflows/closing-retro.js`，定义 `study`、`others`、`tools`、`process` 四路只读审计视角与结构化沉淀输出。


## Sources
- [Amazon.com, Inc. FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm): Amazon.com, Inc.
- [NVIDIA Corporation：FY2026 Form 10-K（截至 2026-01-25）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm): NVIDIA 2026 财年年报（2026 年 2 月 25 日提交 SEC）：财年截止于每年一月最后一个周日（2026 财年截至 2026 年 1 月 25 日），展示跨自然年财年与季度编号的典型错位。
- [Caterpillar Inc.：Q3 2026 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm): Caterpillar 2026 年第 3 季度 Form 10-Q（2026-11-04 提交 SEC）：披露发电设备客户预付款达 87.06 亿美元（环比 +19.6%）、Rail 分部由 Power & Energy 重分类至 Resource Industries（9M26 外部收入 24.71 亿美元）及 1.5GW 发动机产能计划重启而非已交付口径。
- [CoreWeave, Inc.：Q2 2026 Form 10-Q（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm): CoreWeave 2026 年第 2 季度 Form 10-Q（2026-08-12 提交 SEC）：披露单一大客户收入占比已由 2025 年报的 67.0% 降至 Q2 的 36%（客户 B 占 26%、客户 C 占 10%），并披露有追索权与无追索权 12 个月到期债务合计 75.13 亿美元及递延收入 96.92 亿美元。
- [Alphabet Inc.：Q3 2026 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm): Alphabet 2026 年第 3 季度 Form 10-Q（2026-10-29 提交 SEC）：披露数据中心信用衍生与合资兜底（757 亿美元）、能源设备担保（162 亿美元）与 TPU 回购担保（66 亿美元），v37 去重后非重叠表外兜底总计 985 亿美元。
- [Meta Platforms, Inc.：Q3 2026 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm): Meta Platforms 2026 年第 3 季度 Form 10-Q（2026-10-22 提交 SEC）：披露 Q3 非 GAAP 资本开支 349.1 亿美元已包含约 9.64 亿美元融资租赁本金支付（对应 GAAP 资本开支 339.42 亿美元），并披露未起租表外租赁承诺 3,557.3 亿美元。
- [NVIDIA Corporation：Q2 FY2027 Form 10-Q（截至 2026-07-26）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm): NVIDIA 2027 财年第 2 季度 Form 10-Q（2026-08-26 提交 SEC）：合并资产负债表将 341.43 亿美元短期可变现债务证券记入 DebtSecuritiesCurrent（叠加 224.43 亿美元现金及等价物后现金及短期投资总额达 565.86 亿美元），并披露 AI 云业务租赁担保（35 亿美元）与额外采购/投资承诺。
- [Oracle Corporation：Q1 FY2027 Form 10-Q（截至 2026-08-31）](https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm): Oracle 2027 财年第 1 季度 Form 10-Q（2026-09-11 提交 SEC）：披露资本开支大幅扩张、TTM 客户押金净流入（160.0 亿美元）、未起租数据中心租赁承诺（2,880.0 亿美元）与资本开支后融资缺口。
- [Caterpillar Inc.：Q2 2026 Form 10-Q（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000046/cat-20260630.htm): Caterpillar 2026 年第 2 季度 Form 10-Q（2026-08-05 提交 SEC）：配合 Q3 Form 10-Q 核对 Rail 分部重分类与产能重启时态表述，验证对手盘“剥离”误读与裁判修正。
- [CoreWeave, Inc.：FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm): CoreWeave 2025 财年年报（2026-03-02 提交 SEC）：披露年度客户集中度 67.0%，与 2026 年 Q2 Form 10-Q 的 36% 形成年报—季报频率错配除错样本。
- [UnitedHealth Group Incorporated：Q3 2026 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/731766/000073176626000266/unh-20260930.htm): UnitedHealth Group 2026 年第 3 季度 Form 10-Q（2026-11-03 提交 SEC）：用于核对 UNH 路径森林 facts.json 与对手盘防火墙中 9 个幽灵 F-* 事实编号的校验拦截。
- [Amazon.com, Inc.：Q3 2026 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm): Amazon 2026 年第 3 季度 Form 10-Q（2026-10-30 提交 SEC）：披露 AWS 营业利润率、资本开支与未起租数据中心租赁承诺，用于检验路径森林 A1–A4 假设及对手盘复盘。

## Content relations
```json
[
  {
    "from": "zh-post-mortem-firewall-debugging",
    "relation": "part_of",
    "to": "topic-J",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [事实、判断与“价格不进权重”](https://ou-liu-red-sugar.github.io/zh/notebook/facts-judgments-price-firewall/)
- [对手盘分析、四分法防火墙与前向更新](https://ou-liu-red-sugar.github.io/zh/notebook/counterparty-analysis-firewall/)
- [路径森林与 Market Graph 2.0：开放实验框架](https://ou-liu-red-sugar.github.io/zh/notebook/market-graph-three-statements/)
- [上下游分工与利润分配](https://ou-liu-red-sugar.github.io/zh/notebook/value-chain-profit-allocation/)
- [需求、库存与产能周期](https://ou-liu-red-sugar.github.io/zh/notebook/demand-inventory-capacity-cycles/)
- [索取权桥接、Minsky 融资姿态与普通股所得](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/)

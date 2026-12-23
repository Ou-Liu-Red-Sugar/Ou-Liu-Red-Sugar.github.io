# 截止日冻结与五档披露质量标记

NB-I01 · Agent 协作分工：机制判断与事实核对 · 修订于 2026-12-02

在跨公司或多时点研究里，两类技术隐患最容易在无声中破坏可信度：**后见信息穿越**与**口径颗粒度混为一谈**。

先说时间边界。每一份 SEC 申报都有两个不同日期——**会计期末**（`period_end`）与**公开提交日**（`filing_date`）；确定性程序一律按 `filing_date <= 研究截止日` 设立硬过滤门，绝不提前读入尚未公开的报表（例如同样截至 `2026-09-30` 的三季报，Amazon（AMZN）提交日为 `2026-10-30`，CAT 为 `2026-11-04`；依据美国 SEC Regulation FD 公平信息披露规则，上市公司不得向少数机构提前泄露重大未公开信息，因此在 10 月中旬做截面研究时，即便三季度已结束，系统也须拦截 11 月初才披露的季报）。[^sec-regfd]，[^finra-earnings]

再说披露质量。现实财报从来不是整齐划一的数据库，各家公司在客户集中度、债务到期拆分或细分毛利上的披露深度千差万别。让 Agent 和脚本在入库时给每一条数值显式贴上**五档质量标记**，就能防止模糊代理伪装成精确事实：

披露读数五档质量标记谱系：从直接申报到“未知不补零”

程序与 Agent 入库时必须显式标注数据成色，禁止静默用零或粗糙代理冒充一手直出

**① 直接申报（Reported）** 主表或附注原文直出，绑定提交日与表项名称 → 直接进入恒等式复算

**② 口径代理（Proxy）** 显式写明替代公式与偏差方向（例：CRWV 主表短债 61.8 亿 vs 附注全口径 75.13 亿）

**③ 年度／滚动折算（TTM）** 跨季报年报拼接必标频率，防旧年报口径覆盖新季报（例：CRWV 67% vs 36%）

**④ 重分类断点（Break）** 分部或口径变更处强制切断前后同比（例：CAT 铁路业务从 P&E 调入 RI）

**⑤ 未单列披露（Unknown）** 严守“未知绝不按 0 填补”，如实记录披露盲区并输出行业覆盖率

**把五档质量标签固化在数据表字段里，后续做跨公司汇总与异常预警时，就能一眼看清缺口究竟来自真风险还是统计盲区。**

其中最容易被忽视的是第二档与第五档的交叉隐患（以 CoreWeave（CRWV）为例：若自动化脚本只读取主表 XBRL 简项标签，会抓到 61.8 亿美元的一年内到期债务代理值，漏掉债务附注 Note 10 中追索与非追索合并后的 75.13 亿美元全口径；而一旦在程序里强制标注“主表代理，待附注核实”，研究者在触碰偿债红线前就会立刻翻开附注补齐 13.33 亿美元差额。同样地，某家供应商未披露客户预付款时保留“未单列”标记，才能避免跨公司汇总把缺数当成零预收）。[^crwv-q2]，[^crwv-10k]

[^sec-regfd]: U.S. Securities and Exchange Commission，[Final Rule Release No. 33-7881：Selective Disclosure and Insider Trading（Regulation FD）](https://www.sec.gov/rules/final/33-7881.htm)，2000-08-15 发布。

[^finra-earnings]: FINRA，[What Is Earnings Season?](https://syndication.finra.org/content/what-earnings-season)，2026-09-23 查阅，关于季度财报公布日与市场重估时序的说明。

[^crwv-q2]: CoreWeave, Inc.，[Q2 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm)，2026-08-12 提交，Note 2（Q2 单季客户集中度 36%）与 Note 10（合并追索与非追索一年内到期债务 75.13 亿美元）。

[^crwv-10k]: CoreWeave, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm)，2026-03-02 提交，2025 年度客户集中度 67.0%，与季报口径对照。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/agent-collaboration-judgment-verification/#nb-i01-cutoff-quality) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/agent-collaboration-judgment-verification.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/agent-collaboration-judgment-verification.md)

<!-- Generated from published notebook Markdown. -->

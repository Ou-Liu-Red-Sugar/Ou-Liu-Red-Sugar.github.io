# CDS：为企业违约与信用恶化买一份合约保险

NB-P05 · 信用与尾部风险对冲 · 修订于 2026-11-27

在机构信用市场上，用来直接对冲企业或一篮子发行人违约风险的标准工具是**信用违约互换**（Credit Default Swap，CDS），包括针对单一公司的单名 CDS，以及覆盖一篮子投资级或高收益企业的指数 CDS（如北美 CDX 指数）。[^cds-fed]

把 CDS 拆成常态和危机两段现金流，结构很直白：

CDS 信用保护：常态现金流 vs 触发违约赔付（示意）

CDS 常态期间（名义本金 1,000 万美元、年化息差 500 bps）：买方按季付 12.5 万美元息差；若恐慌推高新息差至 1,200 bps，原有合约市价跳涨，买方无需等违约即可平仓获利。

CDS 触发违约赔付：经 ISDA 委员会裁定破产或违约，拍卖定回收率 40%，卖方赔付面值回收差额 600 万美元。

**点击切换常态与违约阶段。简化示意未计期初标准化票息前端折溢价（upfront payment）。**

CDS 赔付之所以严格依赖标准合同，是因为历史上曾出现过围绕“算不算违约”的激烈博弈。国际互换与衍生品协会（ISDA）2014 年信用衍生品定义将企业 CDS 常见触发条件归为**破产**（Bankruptcy）与**到期未能付款**（Failure to Pay）等标准事件，由地区认定委员会（Determinations Committee）投票裁定并组织统一拍卖确定回收率（为了堵塞部分市场参与者与债务人合谋制造“技术性违约”骗取 CDS 赔付的漏洞，ISDA 于 2020 年 1 月 27 日正式在多数企业 CDS 合约中生效了“窄口径信用事件”修订条款，要求到期未能付款必须直接或间接源于、或导致参考实体信用状况恶化，才能触发赔付。此外，美联储 FEDS 2022-023 显示约 62% 的交易商未平仓 CDS 名义本金经中央对手方清算，以降低类似 2008 年 AIG 那样的对手方违约链式风险）。[^isda-cds]，[^cds-fed]

[^cds-fed]: Federal Reserve Board（FEDS 2022-023），[Credit Default Swaps](https://www.federalreserve.gov/econres/feds/files/2022023pap.pdf)，2022，CDS 定期息差、违约赔付、约 62% 中央对手方清算比例及 OTC 市场结构。

[^isda-cds]: ISDA，[2014 Credit Derivatives Definitions & Guidelines](https://www.isda.org/a/ur4TE/Guidelines-for-Smart-Contracts-CDS.pdf)，标准信用事件（Bankruptcy、Failure to Pay 等）、认定委员会裁定、拍卖回收率结算及 2020 年信用恶化条款修订。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/credit-tail-risk-hedging/#nb-p05-cds) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/credit-tail-risk-hedging.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/credit-tail-risk-hedging.md)

<!-- Generated from published notebook Markdown. -->

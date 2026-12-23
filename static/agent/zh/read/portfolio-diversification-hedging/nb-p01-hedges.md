# 合约级对冲：期货、期权与 CDS

NB-P01 · 投资组合：分散、多资产与风险制衡 · 修订于 2026-11-27

跨资产制衡依赖历史相关性，一旦状态切换就可能失效。想要跳过对相关性的猜测、直接按合同条款锁定反向赔付，组合里通常会引入**期货空头**、**保护性期权**与**信用违约互换（CDS）** 三类工具：[^contracts]，[^cds-fed]，[^cds-sec]

三类合约对冲工具的机制、代价与门槛

机制归机制，个人账户执行另看准入与现金约束

比较期货、保护性期权与 CDS 三类对冲工具：一、期货（如股指 MES、美债期货）：对称线性对冲，常态代价为让渡对应方向上行收益，期间现金需履约保证金与逐日盯市，个人期货账户可直接交易。二、保护性期权（如股指、债基或 HYG Put）：非对称保险式对冲，锁住极端下行并保留上行，常态代价为持续支付并损耗权利金，买方权利金预先付清、无追加保证金，个人期权账户可直接交易。三、CDS（单名或 CDX 指数）：针对企业或主权违约与信用利差飙升的凸性赔付，常态代价为按季支付约定息差，机构 OTC 市场需担保品与协议，个人通常无法直接开户交易，可以 HYG Put、减持高信用风险资产或切换国债作近似替代。

**具体保证金、张数估算与盯市划转见[《保证金、对冲与期间现金》](https://ou-liu-red-sugar.github.io/zh/notebook/settlement-margin-cash/)；合约定价与交割细节见期权与期货专题。**

三类工具的实务分界主要落在**期间现金**与**账户门槛**上。期货空头不消耗权利金，但标的上涨时逐日盯市会立刻扣减账户现金；期权买方把最大亏损锁在预先付出的权利金里，代价是平稳行情下的时间损耗；至于专门对冲违约与信用利差飙升的 CDS，主要在机构场外（OTC）市场达成，普通个人投资者往往用高收益债 ETF（如 HYG）看跌期权、降杠杆或切回超短国债作现实替代（美联储 FEDS 2022-023 引用的 2020 年国际清算银行调查显示，主要交易商未平仓 CDS 名义本金中约 62% 通过中央对手方清算；场外双边交易通常需签订标准法律协议并配套初始与变动担保品安排。常见合约期限为 1 至 10 年，以 5 年期最为普遍）。[^cds-fed]，[^cds-sec]，[^hyg]

当机构把多资产与合约工具系统组合起来时，会衍生出四条经典范式：[《股票多空与市场中性》](https://ou-liu-red-sugar.github.io/zh/notebook/long-short-market-neutral/)、[《全球宏观与跨资产配置》](https://ou-liu-red-sugar.github.io/zh/notebook/global-macro-cross-asset/)、[《风险平价与全天候配置》](https://ou-liu-red-sugar.github.io/zh/notebook/risk-parity-all-weather/)与[《信用与尾部风险对冲》](https://ou-liu-red-sugar.github.io/zh/notebook/credit-tail-risk-hedging/)。这四篇收在按需进阶专题中，读者完成基础篇或后续单票估值后，可按实际需要随时选读。

[^contracts]: [CME：Micro E-mini FAQ](https://www.cmegroup.com/articles/faqs/micro-e-mini-equity-index-futures-frequently-asked-questions.html) 与 [OCC：ETF Options](https://www.theocc.com/clearance-and-settlement/clearing/etf-options)，股指期货合约规则、保证金盯市及标准 ETF 期权权利义务。

[^cds-fed]: Federal Reserve Board（FEDS 2022-023），[Credit Default Swaps](https://www.federalreserve.gov/econres/feds/files/2022023pap.pdf)，2022，CDS 定期息差支付、违约赔付、常见 5 年期、OTC 市场结构与中央对手方清算比例。

[^cds-sec]: SEC，[Testimony Concerning Credit Default Swaps](https://www.sec.gov/newsroom/speeches-statements/ts101508ers-testimony-concerning-credit-default-swaps)，CDS 在 OTC 市场由成熟机构协商达成、不在传统交易所挂牌及合成信用空头用途。

[^hyg]: BlackRock iShares，[iShares iBoxx USD High Yield Corporate Bond ETF（HYG）](https://www.ishares.com/us/products/239565/ishares-iboxx-high-yield-corporate-bond-etf)，跟踪美元计价的非投资级高收益企业债指数。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-diversification-hedging/#nb-p01-hedges) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/portfolio-diversification-hedging.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/portfolio-diversification-hedging.md)

<!-- Generated from published notebook Markdown. -->

# 保证金账户与资金支持

NB-B03 · 保证金、对冲与期间现金 · 修订于 2026-11-26

前图合计了股票和对冲工具的盈亏，但它们未必同时变成现金。例如 C，股票上涨形成的增值仍留在持仓里，MES 空头的亏损却需要结算支付。要判断这个方案能否持有到预定期限，就得先看账户承认哪些担保，以及付款时能调用哪些资金。

证券现金账户使用自有资金支付交易；证券保证金账户允许按相应条件借款，也会用账户权益支持持仓。本例股票与 Put 都以现有资金支付，使用保证金账户并不意味着已经发生借款。

在证券保证金账户中，普通保证金与投资组合保证金（Portfolio Margin，PM）采用不同的计算方式。普通规则根据各项持仓及认可的组合确定保证金要求，其中也包括保护性 Put 的抵扣；PM 则在规定的价格和波动率情景中重估相关持仓，观察组合可能损失多少。[^ordinary]，[^pm]

以本例的证券部分比较，按 IBKR 公开普通规则的设定，未买 Put 时维持要求约为 38,876 美元；买入一张 Put 后，100 份 VOO 得到对应规则的保护，证券维持要求降至约 30,512 美元，AMZN 与 GOOGL 仍按各自股票要求计算。下图把两套口径和加买 Put 前后的变化放在同一标尺上对比：

证券维持保证金：普通规则 vs 分组风险扫描示意

仅持股票 加买 1 张 VOO Put Put 带来的降幅

同一组证券持仓（VOO 100 份、AMZN 200 股、GOOGL 100 股）的维持要求对比（美元）：普通证券维持要求从 38,876 美元降至加买 1 张 VOO Put 后的 30,512 美元，减少 8,364 美元（−21.5%）；分组风险扫描示意从 18,352 美元降至 16,253 美元，减少 2,099 美元（−11.4%）。

**两组共用 0—40,000 美元标尺：虚线区显示 1 张 VOO Put 带来的维持要求减免；组合风险扫描只按分组压力估算，并非真实券商 PM 预估。**

下方这组扫描示意呈现了按组合风险计算的思路：VOO 与 Put 放在同一类中重估，AMZN 与 GOOGL 则分别进行个股价格压力计算，再合计结果（VOO 类使用 −8% 至 +6% 的十个价格点，期权波动率乘 0.25、1 或 1.75，保留对应期权最低额；两只个股分别扫描 ±15%，此处不采用跨类别抵扣。该式未重建券商的全部历史压力、集中度及其他调整，因此名称保持“分组风险扫描示意”。上方普通规则股票维持比例取 25%，保护性 Put 部分按公开公式取较低额；Reg T 日终初始要求另为股票市值的 50%，基准约 77,752 美元。具体证券的 house 要求可能不同，本例固定这些公开公式进行比较）。[^ordinary]，[^pm]

这些要求需要与账户权益比较。本例普通证券的担保权益口径（EWL）计入证券现金和股票价值，不计美国多头 Put 的市值。A 按这个口径合计为 200,000 美元，减去约 38,876 美元的普通维持要求，得到约 161,124 美元权益余量；账户实际现金仍只有约 44,496 美元。已经付清的股票参与担保，所以保证金余量可以远大于现金余额。[^balances]

MES 则放在期货分部，需要留出履约保证金，并结算持有期间的盈亏。本例固定采用 9 月 26 日读取的 IBKR 公开 MES 空头隔夜参考：每张初始约 2,876 美元、维持约 2,614 美元。C 的 3 张空头需要初始约 8,627 美元、维持约 7,843 美元，我们先把 15,000 美元分配到期货分部，其余现金留在证券分部。划转只是改变钱在哪个分部，合计现金不会因此减少。[^mes-margin]

初始要求用于建立相应持仓，维持要求用于判断能否继续持有。期货盯市亏损会减少现金，余额不足时就需要补入资金或调整头寸；期货的名义金额与保证金之间的差额，也没有因此自动成为券商贷款（本例为便于对照，按每 10 个交易日节点结算并模拟从证券分部划转补足；真实账户里股指期货实行**逐日盯市结算**，且像 IBKR 这类券商对剩余流动性实行**盘中实时监控与自动强平**，未必留出隔日追保宽限期，T+1 未交收卖出款也无法即时跨分部救火。每张采用 2,875.64／2,614.22 美元，不是观察分钟的真实账户预估；“共同压力”情景另设第 10 日起两项要求提高 50%。证券 PM 的示意没有自动抵扣 MES，图中合计只把证券要求与期货要求相加展示）。[^mes-margin]，[^futures]

对于前面已经买入的 Put，权利金已经从现金中支付，后来卖出这张期权是结束多头、收回卖款。若改为卖出期权开仓，就会产生另一种履约义务；比如现金担保看跌期权收到权利金以后，还需要保留支持潜在买股义务的资金。读到“卖出”时，要先看原来持有什么。[^options]

永续合约的逐仓与全仓，则回答哪些资金共同支持持仓。以 Bybit 的 USDT 合约模式为例，逐仓主要以分配给相应仓位的保证金支持该持仓；全仓按账户规则共享可用担保。合约持仓期间还会有资金费收付：比如某次结算时多头名义价值为 10,000 USDT、资金费率为正 0.01%，多头就要向空头付 1 USDT。哪怕手里的合约张数没变，账户余额也已经在一点点变化了。简单说，普通保证金和 PM 差在怎么算风险，初始和维持差在开仓还是持仓阶段，逐仓和全仓则差在拿哪一摊钱出来扛亏损。[^perpetual]

[^ordinary]: [IBKR：US Stocks Margin](https://portal.interactivebrokers.com/en/trading/margin-stocks.php?ex=us&hm=us&pm=1&rgt=1&rsk=0&rst=101004100808) 与 [US Options Margin](https://portal.interactivebrokers.com/en/trading/margin-options.php?ex=us&hm=us&pm=1&rgt=1&rsk=0&rst=101004100808)，普通股票及 Protective Put 规则；按正文所述适用条件计算。

[^pm]: [FINRA Rule 4210(g)](https://www.finra.org/rules-guidance/rulebooks/finra-rules/4210)；[IBKR/CBOE Portfolio Margin 教材](https://www.interactivebrokers.com/webinars/WB_1569_CBOE_Portfolio_Margin_Option_Positions.pdf)，证券压力类别、广基 ETF 与期权重估。本文风险扫描未取得真实券商 PM 预估。

[^balances]: [IBKR Account Balances](https://www.ibkrguides.com/traderworkstation/account-balances.htm) 与 [Available for Trading](https://www.ibkrguides.com/traderworkstation/available-for-trading.htm)，证券权益、现金与维持余量；[Excess Funds Sweep](https://www.ibkrguides.com/brokerportal/excessfundssweep.htm)，分部资金划转。

[^mes-margin]: [IBKR US Futures Margin](https://portal.interactivebrokers.com/en/trading/margin-futures-fops.php?ex=us&hm=us&pm=0&rgt=0&rsk=1&rst=101004110808)，读取于 2026-09-26，MES 空头隔夜初始 2,875.64、维持 2,614.22 美元／张。

[^futures]: [CME：Money Calculations for Futures and Options](https://www.cmegroup.com/education/articles-and-reports/money-calculations-for-futures-and-options)，期货现金盯市；[CME：Margin—Know What's Needed](https://www.cmegroup.com/education/courses/introduction-to-futures/margin-know-what-is-needed)，初始、维持与后续资金处理。

[^options]: [OIC：All Strategies](https://prd-web.optionseducation.org/strategies/all-strategies-en)，保护性 Put、现金担保 Put 等不同持仓方向与义务。

[^perpetual]: [Bybit：Margin Modes](https://www.bybit.com/en/help-center/article/Differences-Between-the-Margin-Modes-Under-the-Unified-Trading-Account) 与 [Funding Fee Calculation](https://www.bybit.com/en/help-center/article/Funding-fee-calculation)，逐仓、全仓及资金费；10,000 USDT 与 0.01% 为本文的一次收付设定。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/settlement-margin-cash/#nb-b03-margin) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/settlement-margin-cash.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/settlement-margin-cash.md)

<!-- Generated from published notebook Markdown. -->

# 持有期间的现金变化

NB-B03 · 保证金、对冲与期间现金 · 修订于 2026-11-26

持仓结束后，担保要求会随之解除，现金又会怎样变？先看 C 的三张 MES：假设按上一次盯市结算价平仓，暂不计平仓费，就能排除新增价格损益，单独观察担保要求解除后的余额。期货分部已有 15,000 美元，买入三张相同月份的 MES，就能结束原来的空头；此后不再需要为这笔头寸保留约 8,627 美元的初始保证金，15,000 美元现金仍在期货分部。等到划回证券分部，两边的余额会改变，合计仍是同一笔钱。

再从 C 建好后的起点出发，按模型的三个观察节点看上涨过程。VOO 在第 10、20、30 日相对起点分别上涨 4%、7%、10%，MES 同幅变化；本例在每个节点先结算期货盈亏，再检查余额。下图沿着两个分部记录这几次盯市收付与划转：

C 方案在上涨路径中的盯市结算与分部划转

金额单位：美元 · 维持参考约 7,843，初始参考约 8,627

建好 C 时，期货现金 15,000 美元，证券现金 29,489 美元。第 10 日累计上涨 4%，期货盯市扣款 4,680 美元，剩 10,320 美元，高于维持参考 7,843 美元，无需划转，证券现金仍为 29,489 美元。第 20 日累计上涨 7%，期货盯市再扣 3,510 美元，先降到 6,809 美元，低于维持参考，从证券分部转入 1,818 美元后回到 8,627 美元，证券现金剩 27,671 美元。第 30 日累计上涨 10%，期货盯市再扣 3,510 美元，从证券分部转入 3,510 美元后回到 8,627 美元，证券现金剩 24,160 美元。

**每个节点先结算期货损益；期货现金低于维持参考约 7,843 美元时，从证券分部补足至初始参考约 8,627 美元。**

第 20 日结算后，期货现金先降到约 6,809 美元，低于约 7,843 美元的维持参考；从证券分部转入约 1,818 美元后，才恢复到初始要求。第 30 日又有一笔约 3,510 美元的盯市亏损，所以还要继续调拨。整个路径累计补入约 5,328 美元，期末总现金约为 32,787 美元。

这时 C 的整个账户仍盈利约 8,222 美元，因为股票增值超过了期货亏损。股票增值还留在持仓里，期货亏损却已经用现金支付。为期货留足约 8,627 美元以后，证券分部还剩约 24,160 美元现金，高于本例希望准备的 20,000 美元；这笔钱的来源和沿途去向，都能从上面的几步追溯。

换到“先涨后跌”和“先跌后回升”，两条路径都以 VOO 下跌 5% 结束，其他股票、剩余期限和期权波动率的终点也保持相同。C 在两条路径的期末损益均约为 −4,122 美元，但先涨的路径中累计调入了约 5,328 美元，先跌的路径没有发生这项补入。终点结果相同，途中需要准备的钱仍然不同。

如果要靠卖出股票补足现金，还得把[《报价、订单与实际成交》](https://ou-liu-red-sugar.github.io/zh/notebook/quotes-orders-execution/)讲过的 T+1 交收时间算进去。若在本例报价所在的周五卖出 50 股 GOOGL，且之后没有额外假日，成交先确定约 17,190 美元价款，到周一才完成交收；这与当天买入后当天卖出的 T+0 回转交易不同，卖款何时能转入期货分部或银行，仍要结合账户的交收与付款安排（例如现金账户用已交收资金买入后当日卖出，与再拿未交收卖款买另一只证券并在付款资金交收前卖出，存在不同的付款条件；是否还有其他已交收资金也会影响判断。美国股票、ETF 和标准股票期权的通常交易交收按 T+1，期货盯市、期权行权及永续资金费分别依合约处理。图中的初始现金按各方案所需建仓交收已经完成的共同起点记录；此处单独说明之后调仓卖款的等待）。[^settlement]，[^cash-account]

[^settlement]: [SEC：T+1 Settlement](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/new-t1-settlement-cycle-what-investors-need-know-investor-bulletin)；[OIC：The Impact of T+1 on Options](https://www.optionseducation.org/news/understanding-t-1-conversion)，美国通常证券交易的交收周期。

[^cash-account]: [Fidelity：About Your Account](https://www.fidelity.com/trading/faqs-about-account) 与 [Trading Restrictions](https://www.fidelity.com/trading/faqs-trading-restrictions)，现金账户已交收资金、可交易与可提款余额的不同用途。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/settlement-margin-cash/#nb-b03-cash) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/settlement-margin-cash.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/settlement-margin-cash.md)

<!-- Generated from published notebook Markdown. -->

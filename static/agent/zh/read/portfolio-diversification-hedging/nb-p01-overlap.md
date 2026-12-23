# 穿透重叠：代码多不等于分散

NB-P01 · 投资组合：分散、多资产与风险制衡 · 修订于 2026-11-27

就算单只股票的账面权重都不算太重，几笔持仓叠在一起，真实集中度也可能远高于表面数字。假设手里有 100,000 美元长期资金，按 40% VOO、20% NVIDIA（NVDA）、15% Amazon（AMZN）、10% Coca-Cola（KO）加 15% 现金配置；对照[《指数、基金与 ETF》](https://ou-liu-red-sugar.github.io/zh/notebook/indices-funds-etfs/#nb-v01-concentration)拆解过的 VOO 持仓（NVDA 占 7.5%、AMZN 占 3.6%、信息技术占 38.0%），把藏在宽基里的重叠份额穿透合并，真实敞口立刻改观：[^voo-sheet]

100,000 美元组合：表面配置 vs VOO 穿透后的真实敞口

直接持有 藏在 VOO 里的重叠份额

100,000 美元组合表面配置为 VOO 40,000 美元（40%）、NVDA 20,000 美元（20%）、AMZN 15,000 美元（15%）、KO 10,000 美元（10%）、现金 15,000 美元（15%）。按 VOO 2026 年 6 月 30 日持仓穿透（NVDA 7.5%、AMZN 3.6%、信息技术行业 38.0%）：VOO 内部另含 NVDA 3,000 美元、AMZN 1,440 美元及信息技术合计 15,200 美元。合并后：NVDA 真实敞口升至 23,000 美元（23.0%），AMZN 升至 16,440 美元（16.4%），GICS 信息技术合计 35,200 美元（35.2%），信息技术加上同属云与 AI 资本开支链的 AMZN 合计达 51,640 美元，占总组合约 51.6%、占股票仓位约 60.8%。

**横条均按 100,000 美元总组合（满格 100%）绘制；AMZN 在 GICS 中归属可选消费，但业务上与云计算和 AI 资本开支紧密相连。穿透口径沿用 VOO 2026-06-30 官方季度资料。**

账面最高单票只有 20%，穿透合并后却有超过一半总资金（占股票仓位约六成）绑在同一条云与 AI 资本开支链上（VOO 中还持有 KO 及其他消费必需品成分，因 KO 未列于该期前十大持仓表，图中未对 KO 另作穿透叠加；40,000 美元 VOO 对应的消费必需品板块整体约为 1,840 美元。穿透时既要合并同一只股票，也要合并不同行业标签下共享的客户预算与融资条件）。[^voo-sheet]，[^finra-div]

这种“代码分散、底层同因”在跨市场配置里同样常见：同时买美股 NVDA、台股 TSMC（TSM）、韩股 SK hynix（000660）与欧股 ASML Holding（ASML），横跨四个交易所和四种货币，底层仍押在同一条半导体与算力资本开支周期上。关于跨市场共同因子与局部背离，可按需查阅进阶专题[《全球宏观与跨资产配置》](https://ou-liu-red-sugar.github.io/zh/notebook/global-macro-cross-asset/)。

[^voo-sheet]: Vanguard，[VOO 官方季度资料](https://fund-docs.vanguard.com/F0968.pdf)，2026-06-30，第 2 页前十大持仓（NVDA 7.5%、AMZN 3.6%）与行业权重（Information Technology 38.0%）；原始摘录见[本篇复用数据](https://ou-liu-red-sugar.github.io/notebook/index-funds/inputs.json)。

[^finra-div]: FINRA，[Asset Allocation and Diversification](https://www.finra.org/investors/investing/investing-basics/asset-allocation-diversification)，集中度风险、低相关性资产互补及集合基金底层分散核查，2026-11-26 查阅。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-diversification-hedging/#nb-p01-overlap) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/portfolio-diversification-hedging.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/portfolio-diversification-hedging.md)

<!-- Generated from published notebook Markdown. -->

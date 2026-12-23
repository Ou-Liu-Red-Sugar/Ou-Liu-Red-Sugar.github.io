# 美元中性、beta 中性与因子暴露

NB-P02 · 股票多空与市场中性 · 修订于 2026-11-26

把多头市值与空头市值配成 1∶1，只完成了**美元中性**（Dollar-Neutral），距离真正剥离大盘风险还差两步。

第一步是 **beta 中性**（Beta-Neutral）。同样在 2022 年把 100% 多头配 100% 空头，我们拿两组真实同行业配对来验算：一组是大型零售里的“多 WMT／空 TGT”，另一组是饮料里的“多 KO／空 PEP”。两笔组合的净金额都是 0，结果却差得很远：

2022 年两组 1∶1 美元中性配对实测：WMT/TGT vs KO/PEP

2021-12-31 至 2022-12-30 日频调整后收盘价 · 参照 SPY（年化波动 24.2%）

2022 年两组 1 比 1 美元中性配对实测对照：一、多 WMT 空 TGT：WMT 当年相对 SPY 的 beta 为 0.44、TGT 为 1.15，等金额配对后净 beta 达 −0.71，与 SPY 日相关性为 −0.430，100/100 配对年化波动率高达 39.9%（高于 SPY 的 24.2%）；虽然后验 2022 熊市里获得显著价差，但实际隐含重度做空大盘的负 beta 暴露。二、多 KO 空 PEP：KO 与 PEP 2022 年相对 SPY 的 beta 均为 0.49，等金额配对后净 beta 降至 0.00，与 SPY 日相关性仅 +0.003，配对年化波动率由各自约 19.6% 降至 11.2%，真正剥离大盘方向。

**beta 满格按 1.50 绘制。WMT/TGT 与 KO/PEP 的事前 2021 年 beta 同样分别呈现错配（0.48 vs 0.88）与接近（0.56 vs 0.53）。[查看完整日频数据](https://ou-liu-red-sugar.github.io/notebook/market-neutral/pair-daily.csv)。**

在“多 WMT／空 TGT”里，因为 TGT 相对大盘的敏感度远高于 WMT，等金额配对留下了 −0.71 的净 beta，配对年化波动高达 39.9%，比单买 SPY（24.2%）波动还大得多。要想把净 beta 压近零，两腿金额就不能 1∶1，得按各自 beta 倒数调整仓位。相比之下，“多 KO／空 PEP”两腿的 beta 原本就接近，1∶1 配对就把相对 SPY 的净 beta 压到了 0.00，2022 年熊市（SPY −18.2%）和 2024 年牛市（SPY +24.9%）里，KO 相对 PEP 的价差都分别走出正值（约 +3.8% 与 +16.5%，未扣借券与交易成本）（这里采用 Yahoo Finance 调整后收盘价计算 2021-12-31 至 2022-12-30 及 2023-12-29 至 2024-12-31 的总回报与日收益率线性回归，未再减同期无风险利率；2024 年 KO 含分红涨 8.9%、PEP 跌 7.6%。需要留意的是，历史 beta 会随公司经营状态变化，事前用 2021 年 beta 算出的中性比例在 2022 年仍会出现偏离）。[^pair-data]

第二步是**行业中性与风格因子中性**（Sector & Factor Neutral）。就算整套组合的净 beta 恰好等于 0，只要多头集中押在高增长、高动量或小盘股上，空头集中押在低估值、高股息的大盘周期股上，组合就依然背着巨大的风格押注。一旦利率飙升或宏观风格切换，市场里的低估值板块突然反弹、高动量成长股急跌，多空两边就会同时亏钱。因此，大型市场中性基金还会把组合分解到行业、市值、估值、动量与波动率等多个因子上，分别把残留暴露压在狭窄区间内。

[^pair-data]: [Yahoo Finance：SPY、WMT、TGT、KO、PEP 与 GME 历史行情](https://finance.yahoo.com/quote/SPY/history/)，2026-11-26 读取调整后收盘价（含分红与拆股调整）；GME 拆股前价格按 2022 年 7 月一拆四还原（2020-12-31 约 18.84 美元，2021-01-27 约 347.51 美元）。配对复算数列见[配对日频数据](https://ou-liu-red-sugar.github.io/notebook/market-neutral/pair-daily.csv)。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/long-short-market-neutral/#nb-p02-neutrality) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/long-short-market-neutral.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/long-short-market-neutral.md)

<!-- Generated from published notebook Markdown. -->

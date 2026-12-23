# VWAP：当天买入者的平均成本

NB-B05 · 指标与趋势交易 · 修订于 2026-11-26

前面几个指标用的都是日线价格。VWAP 把镜头拉回一天之内：从开盘起，把每一笔成交的价格按成交量加权平均，算出当天截至此刻的成交均价，每个交易日重新归零起算。[^vwap] 成交越密集的价位，在均价里的分量越重，因此 VWAP 近似于当天买入者的平均成本：价格高于 VWAP，当天进场的人整体在赚钱；低于 VWAP，则整体在亏钱。Schwab 的说明也提到，机构交易员常用 VWAP 来衡量大额订单的平均成交价。[^vwap]

当天买入者的平均成本

SPY 五分钟收盘价与 VWAP，相对开盘

SPY 两个交易日的五分钟收盘价与日内 VWAP，纵轴为相对当日开盘价的变化。8 月 4 日：开盘 760.63 美元，最高 773.41、最低 760.52；78 根五分钟 K 线中有 78 根收在当日 VWAP 上方；最后一根收于 771.28 美元，VWAP 为 769.01 美元，较开盘 +1.40%。9 月 23 日：开盘 772.79 美元，最高 773.05、最低 766.50；78 根五分钟 K 线中有 1 根收在当日 VWAP 上方；最后一根收于 767.78 美元，VWAP 为 768.61 美元，较开盘 -0.65%。

五分钟收盘价 VWAP：当日累计成交均价

**VWAP 按每根五分钟 K 线最高价、最低价与收盘价的平均值乘以成交量累计计算，从 9:30 起算；纵轴为相对当日开盘价的涨跌。[查看数据](https://ou-liu-red-sugar.github.io/notebook/indicators/spy-intraday-vwap.csv)。**

8 月 4 日，SPY 以 760.63 美元开盘，开盘那几分钟便是全天最低点，此后 78 根五分钟 K 线全部收在 VWAP 上方，收盘价高出当日均价约 2.3 美元——这一天买进的人，到收盘时平均都在盈利。反过来，9 月 23 日以 772.79 美元开盘，第一根五分钟 K 线就是全天最高点，78 根里只有 10:50 那一根收在 VWAP 之上；开盘买入的人到收盘亏了约 0.65%，当天整体买家同样处于浮亏（图中 VWAP 按每根五分钟 K 线的最高价、最低价与收盘价的平均值乘以成交量累计，与逐笔成交计算的结果略有差异；只计 9:30 到 16:00 的常规交易时段。五分钟数据的最后一根收盘价与日线的官方收盘价可能相差几美分，8 月 4 日、9 月 23 日的日线收盘分别为 771.33、767.81 美元）。[^intraday]后文的交易规则，就会把“收盘是否高于当天 VWAP”放进条件里。

[^vwap]: [Charles Schwab：How to Use Volume-Weighted Indicators in Trading](https://www.schwab.com/learn/story/how-to-use-volume-weighted-indicators-trading)，2025-08-04，VWAP 的定义、按当日成交量加权的计算与开盘起算，以及机构交易员用它衡量大额订单的平均成交价。

[^intraday]: [Yahoo Finance：SPY 行情图表](https://finance.yahoo.com/chart/SPY)，2026-08-04 与 2026-09-23 常规交易时段的五分钟 OHLCV，各 78 根，[日内输入与 VWAP](https://ou-liu-red-sugar.github.io/notebook/indicators/spy-intraday-vwap.csv)；规则所用的日线 VWAP 由 2023-11-10 起的每小时 OHLCV 计算。时间为纽约时间。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/indicators-trend-trading/#nb-b05-vwap) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/indicators-trend-trading.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/indicators-trend-trading.md)

<!-- Generated from published notebook Markdown. -->

# MACD：近期均价与较早均价

NB-B05 · 指标与趋势交易 · 修订于 2026-11-26

MACD 比较的是两条指数移动平均线。12 日均线给近期收盘价更高的权重，大致反映最近两三周的成交价水平；26 日均线拉得更长，大致对应最近五六周。两者相减得到 DIF，再对 DIF 取 9 日指数平均得到 DEA，柱体则是两者之差的两倍。[^macd] DIF 为正，说明近期均价高于较早的一段，买方愿意出的价钱在抬升。DIF 从下方穿过 DEA 叫金叉，表示近期均价相对较早均价的走势开始抬头；DIF 从上方跌破 DEA 叫死叉（指数移动平均每天按 2÷（天数＋1）的权重纳入当天收盘价，12 日均线约为 15.4%，26 日均线约为 7.4%，更早的价格权重逐日递减；本文以 2020 年 1 月 2 日的收盘价为初值。Fidelity 的说明称 MACD 主要用于趋势交易，交叉离零轴越远，信号越强）。

近期均价与较早均价的差距

SPY，2026 年 3 月 2 日至 6 月 5 日

SPY 2026 年 3 月 2 日至 6 月 5 日收盘价、12 日与 26 日指数移动平均线，以及 MACD（12，26，9）。3 月 30 日收盘 631.97 美元，12 日均线比 26 日均线低 11.49 美元，DIF 为年内最低。① 4 月 2 日 DIF 上穿 DEA，收盘 655.83 美元，比 3 月 30 日高 3.8%。② 4 月 13 日 DIF 由负转正，12 日均线回到 26 日均线上方。③ 4 月 17 日柱体最长，约 13.1；此后柱体缩短，价格继续上涨到 5 月 14 日的 748.17 美元。④ 5 月 18 日 DIF 跌破 DEA，收盘 738.65 美元，比 5 月 14 日低 1.3%；6 月 2 日价格又收在 759.57 美元的新高。

650 700 750 ① ② ③ ④
收盘价 · **12 日均线**  · **26 日均线**

副图的逐日数值见图注与数据表。

-10 0 10 3 月 4 月 5 月
**DIF**  · **DEA**  · 柱体

**DIF 是 12 日均线减 26 日均线，DEA 是 DIF 的 9 日指数平均，柱体为两者之差的 2 倍。① 4 月 2 日金叉；② 4 月 13 日 DIF 回到 0 以上；③ 4 月 17 日柱体最长；④ 5 月 18 日死叉。[查看数据](https://ou-liu-red-sugar.github.io/notebook/indicators/spy-2026-daily.csv)。**

3 月 30 日价格见底时，12 日均线比 26 日均线低 11.49 美元，DIF 落在年内最低。三个交易日后的 4 月 2 日，DIF 上穿 DEA 形成金叉（①），当天收盘 655.83 美元，已经比低点反弹了 3.8%。4 月 13 日 DIF 由负转正（②），近两三周的平均成交价重新站回五六周均价之上。柱体在 4 月 17 日拉到最长（③），随后逐步缩短，价格却照旧涨到 5 月 14 日——走势仍在抬升，只是斜率已经放缓。5 月 18 日 DIF 跌破 DEA（④），当天收盘 738.65 美元，只比 5 月 14 日高点低 1.3%，到了 6 月 2 日价格又创下新高。

两次交叉都落在价格转折之后。均线由过去的价格算出，价格先动，均线和它们的差才慢慢跟上来；这种滞后让 MACD 不容易被一两天的毛刺打乱，代价则是在趋势起头和收尾时都慢上半拍。Fidelity 也提醒，到了横盘区间，MACD 很容易来回给出相反的信号。[^macd]

[^macd]: [Fidelity：MACD](https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide/macd)，Description、How this indicator works、Calculation；12 日与 26 日指数均线之差、9 日信号线，以及区间行情中的来回信号。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/indicators-trend-trading/#nb-b05-macd) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/indicators-trend-trading.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/indicators-trend-trading.md)

<!-- Generated from published notebook Markdown. -->

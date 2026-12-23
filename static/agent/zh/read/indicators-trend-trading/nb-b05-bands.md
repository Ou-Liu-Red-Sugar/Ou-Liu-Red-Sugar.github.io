# 布林带与 Keltner 通道

NB-B05 · 指标与趋势交易 · 修订于 2026-11-26

跟踪 S&P 500 的 SPDR S&P 500 ETF Trust（SPY）在 2026 年 3 月 30 日收于 631.97 美元，比 1 月 27 日 695.49 美元的收盘价低了约 9.1%。随后两个月它几乎一路上行，到 6 月 2 日收在 759.57 美元，较低点高出约 20%；进入 6 月以后，价格大多在 725 到 780 美元之间来回拉锯。[^spy]，[^prices] 这几个月里，同一只基金先被担心继续下跌的人卖出，又被觉得价格已经划算的人接走，后来还有怕错过上涨的人追高。每一笔成交，都是一位买方和一位卖方在同一价位达成一致，因此一段时期的价格和成交量，记录下了这段时间里大多数参与者实际是怎么出价的。

技术指标把这份记录压缩成几个数字，帮我们看清场内参与者的处境和情绪：最近两周买入的人多数在赚还是在亏，价格有没有走出大家一个月来习惯的区间，近期成交价相对更早的成交价是在抬升还是回落，当天成交的平均成本又落在哪里。不过，指标读到的只有成交本身，看不到成交背后的理由（同样一段下跌，可能来自恐慌，也可能来自一只大基金按计划调整持仓；成交量大的参与者，在价格和成交量里的分量也更重。遇到足以改变经营预期的新消息时，旧的价格区间还会很快失去参照意义，《亏损、波动与持有能力》中 MSFT 财报后的重新定价就是一例。研究里也有相近的读法：持有人整体的浮盈或浮亏、短期均线离长期均线有多远，都被发现与之后一段时间的股价表现有关）。[^psych]接下来我们沿着 SPY 2026 年的行情，先看布林带、Keltner 通道、KDJ、MACD 与 VWAP 各自回答什么问题，再把这些观察写成事先定好的交易规则，放进 2026 年和 2022 年两段走势里完整回放。

布林带以最近 20 个交易日收盘价的均值作中轨，在中轨上下各加减 2 倍标准差，画出上轨和下轨。[^bands] 20 个交易日差不多就是一个月。中轨好比这一个月里成交价的平均锚点，上下轨之间则是这段时间价格通常的波动范围。一旦收盘价落到轨道外面，就说明当天的价格超出了参与者一个月来习惯的幅度；轨道张开，意味着最近价格起伏变大，轨道收窄则说明成交价正慢慢聚拢在更小的区间里（标准差按这 20 个收盘价计算，衡量它们偏离均值的程度，本文用总体标准差，即平方和除以 20；带宽＝（上轨－下轨）÷中轨。Fidelity 列出的常用参数还有 10 日加减 1.5 倍、50 日加减 2.5 倍，分别对应更短和更长的观察期）。

一个月来习惯的区间

SPY 收盘价与布林带，美元

SPY 2026 年 1 月 2 日至 10 月 9 日的收盘价与布林带（20 日收盘均值为中轨，上下各 2 倍标准差）。1、2 月价格在约 677 到 700 美元之间来回，带宽为中轨的 2.4% 到 3.6%。① 3 月 6 日至 30 日六次收在下轨下方，3 月 30 日收于 631.97 美元，带宽扩大到 9.0%。② 4 月 14、15 日收在上轨之上，此后到 6 月 4 日收盘一直在中轨上方，带宽在 4 月 23 日达到 15.4%。③ 8 月 4、5 日收在上轨之上，随后在 763 到 778 美元之间横盘，8 月 24 日回到中轨下方。④ 8 月 31 日带宽 2.0%，为年内最窄；9 月带宽在 2.1% 到 2.8% 之间。10 月 9 日收于 778.57 美元。

650 700 750 800 2 月 3 月 4 月 5 月 6 月 7 月 8 月 9 月
① ② ③ ④

收盘价 中轨：20 日均值 上下轨：±2 倍标准差

**① 3 月 6 日至 30 日六次收在下轨下方；② 4 月 14、15 日收在上轨之上，此后贴着上轨上行；③ 8 月 4、5 日收在上轨之上，随后横盘并回到中轨；④ 8 月底至 9 月，带宽为年内最窄。[查看数据](https://ou-liu-red-sugar.github.io/notebook/indicators/spy-2026-daily.csv)。**

2026 年里，这条轨道的宽窄变化很大。1、2 月 SPY 在约 677 到 700 美元之间窄幅来回，带宽只有中轨的 2.4% 到 3.6%。3 月下跌时，收盘价先后六次跌到下轨下方（①），轨道随之张开，3 月 30 日带宽扩大到 9.0%。收在下轨外面并没有立刻换来反弹：下跌还在延续，大家一个月来习惯的价位天天往下挪，急着卖的人还没出清。

4 月 14、15 日，收盘价连续两天站上上轨（②）。此后价格贴着上轨一路走高，从 4 月 6 日到 6 月 4 日，连续 43 个交易日都收在中轨上方，带宽在 4 月 23 日拉宽到 15.4%。到了 8 月 4、5 日，SPY 同样连续两天收在上轨之上（③），随后却转入 763 到 778 美元之间的横盘，并在 8 月 24 日落回中轨下方。8 月 31 日带宽缩至 2.0%，整个 9 月也保持在 2.1% 到 2.8% 之间，是年内最窄的一段（④）；8 月 24 日到 10 月 9 日的 34 个交易日里，收盘价反复 9 次穿过中轨。

同样是收在轨道外面，后续往往分出两种走法。如果价格很快退回原来的区间，说明超出习惯的那一截报价没有赢得更多人认可；如果价格留在轨外，或贴着一侧轨道继续推进，中轨就会跟着移动，新的价位慢慢变成大家习惯的区间。前一种常见于横盘震荡，中轨走平，价格围着它上下穿梭；后一种则是趋势行情，价格长时间停在中轨一侧，中轨朝同一方向倾斜。Fidelity 的说明也提到，强势趋势中价格可以长时间贴着一条轨道运行，出轨后若立刻退回带内，这种强势便要打折扣。[^bands] 单看当天收盘有没有碰到上轨，分不出 4 月和 8 月这两种走法，还得结合随后几天的价格和其他指标给出的线索。

布林带的宽度来自收盘价的分散程度，Keltner 通道则换了一把尺子量波动：以 20 日指数均线为中线，上下各加减若干倍的平均真实波幅（ATR）。真实波幅量的是一天之内最高价与最低价的距离，遇到开盘跳空时还会把跳空缺口一并算进去；ATR 就是最近一段时间真实波幅的均值。[^kc] 换句话说，布林带量的是一个月里收盘价散在多宽的范围，Keltner 通道量的是这一个月里每天盘中通常要走多远（真实波幅取当天最高价减最低价、最高价减前一日收盘价、前一日收盘价减最低价三者中的最大值。thinkorswim 的 Keltner 通道默认加减 2 倍 ATR；本文判断挤压时取 20 个交易日的均线和 ATR，上下各 1.5 倍，ATR 用真实波幅的简单平均）。

把两条通道叠在同一张图上，就能看出收盘价是不是比日内波幅更集中。当布林带整条缩进 Keltner 通道里面，意味着盘中价格照常上下摆动，可每天收盘都一次次落回相近的价位，买卖双方暂时在这里打成了平手——这种状态常被称为挤压。[^squeeze]

收盘的分散与日内的波幅

SPY，2026 年 1 月 2 日至 4 月 17 日，美元

SPY 2026 年 1 月 2 日至 4 月 17 日的收盘价、布林带（20 日收盘均值加减 2 倍标准差）与 Keltner 通道（20 日指数均线加减 1.5 倍 20 日平均真实波幅）。1 月 30 日至2 月 4 日布林带完全落在 Keltner 通道之内；2 月 6 日至3 月 12 日布林带完全落在 Keltner 通道之内。3 月 13 日布林带下轨移出通道，当天收盘 662.29 美元，低于下轨；两周后的 3 月 27 日收于 634.09 美元。3 月 30 日收盘 631.97 美元后回升，4 月中旬布林带远宽于 Keltner 通道。

收盘价 布林带：20 日 ±2 倍标准差 Keltner 通道：20 日均线 ±1.5 倍 ATR

**浅褐色区间是布林带完全落在 Keltner 通道之内的日子，常称为挤压：收盘价比日内常见的波幅更集中。2 月 6 日至 3 月 12 日的挤压结束时，价格向下离开。[查看数据](https://ou-liu-red-sugar.github.io/notebook/indicators/spy-2026-daily.csv)。**

2026 年 SPY 一共出现过三段挤压：1 月 30 日至 2 月 4 日、2 月 6 日至 3 月 12 日，以及 7 月 2 日至 8 日。最长的一段持续了 24 个交易日，直到 3 月 13 日才结束：当天 SPY 收在 662.29 美元、跌破布林带下轨，两周后就落到了 634.09 美元。挤压只告诉我们平衡僵持了多久，并没有预告打破平衡的方向；Schwab 的说明也指出，挤压之后价格既可能向上突破，也可能向下离开。[^squeeze] 另外，指标定义本身也会左右判断：8 月底到 9 月布林带虽是全年最窄的一段，可那时 ATR 也降到每天约 5.6 美元，Keltner 通道同步收窄，布林带始终没有缩进通道内部，按这条口径并不算出现挤压。

[^spy]: [State Street：SPDR S&P 500 ETF Trust（SPY）](https://www.ssga.com/us/en/individual/etfs/state-street-spdr-sp-500-etf-trust-spy)，基金目标为在扣除费用前，大致对应 S&P 500 指数的价格与收益表现。

[^prices]: [Yahoo Finance：SPY 历史行情](https://finance.yahoo.com/quote/SPY/history/)，2020-01-02 至 2026-10-09 的日线开盘价、最高价、最低价、收盘价、成交量与分红，价格未按分红调整。指标从 2020 年 1 月 2 日起计算，正文采用 2022 年与 2026 年部分；[2026 年](https://ou-liu-red-sugar.github.io/notebook/indicators/spy-2026-daily.csv)与 [2022 年](https://ou-liu-red-sugar.github.io/notebook/indicators/spy-2022-daily.csv)的日线输入、指标与规则条件见数据表。

[^psych]: [Grinblatt & Han：Prospect Theory, Mental Accounting, and Momentum](https://ideas.repec.org/a/eee/jfinec/v78y2005i2p311-339.html)，Journal of Financial Economics，2005，持有人整体浮盈浮亏与动量；[Avramov, Kaplanski & Subrahmanyam：Moving Average Distance as a Predictor of Equity Returns](https://ideas.repec.org/a/wly/revfec/v39y2021i2p127-145.html)，Review of Financial Economics，2021，短期与长期均线的距离与股票的相对收益。

[^bands]: [Fidelity：Bollinger Bands](https://www.fidelity.com/learning-center/trading-investing/technical-analysis/technical-indicator-guide/bollinger-bands)，Description、How this indicator works、Calculation；20 日简单均值加减 2 倍标准差，带宽收窄与扩大，以及强势趋势中价格贴着轨道运行的说明。

[^kc]: [thinkorswim：KeltnerChannels](https://toslc.thinkorswim.com/center/reference/Tech-Indicators/studies-library/G-L/KeltnerChannels)，移动平均线上下加减 ATR 的若干倍，默认 2 倍，与布林带使用标准差的区别。

[^squeeze]: [thinkorswim：TTM_Squeeze](https://toslc.thinkorswim.com/center/reference/Tech-Indicators/studies-library/T-U/TTM-Squeeze)，布林带落在 Keltner 通道之内的区段；[Charles Schwab：TTM Squeeze Indicator](https://www.schwab.com/learn/story/ttm-squeeze-indicator-technical-signals-traders)，用两者的关系识别盘整，之后的突破可能向上也可能向下。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/indicators-trend-trading/#nb-b05-bands) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/indicators-trend-trading.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/indicators-trend-trading.md)

<!-- Generated from published notebook Markdown. -->

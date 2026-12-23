---
title: "从二叉树到 Black–Scholes 与波动率微笑"
slug: from-binomial-trees-to-black-scholes
date: 2026-12-16
lastmod: 2026-12-17
isCJKLanguage: true
math: true
draft: false
description: "从零公式的一步二叉树出发，建立复制组合、步幅标度与 Black–Scholes 曲率平衡方程，再用跳跃与双体制市场检验常波动率假设，理解波动率微笑与 Breeden–Litzenberger 蝶式套利边界。"
tags:
  - 金融工程
  - Black–Scholes
  - 二叉树
  - 波动率微笑
  - 交互实验
categories:
  - 数学
ShowToc: true
TocOpen: false
comments: true
---

一只现价 $100$ 美元的股票，明天只可能涨到 $130$ 美元或跌到 $80$ 美元。利率为零，行权价 $100$ 美元的看涨期权在这两种情形下分别支付 $30$ 美元和 $0$ 美元。如果上涨的概率是 $70\%$，期望支付就是 $21$ 美元。为什么花 $12$ 美元就能买到同样的两笔支付？

用 $\Delta$ 股股票和 $B$ 美元现金来复制这份期权。先调持股量，让组合的两个终值相差 $30$ 美元，再调现金，让下跌时的终值归零。两个终值都对上以后，改动上涨概率 $p$，看看建仓成本会不会跟着变。

{{< bs-geometry-lab "replicate" >}}

解方程 $130\Delta+B=30$ 与 $80\Delta+B=0$，得到 $\Delta=0.60$、$B=-48$。买 $0.60$ 股股票要花 60 美元，借入 48 美元后，净成本为 12 美元。明天无论涨跌，组合与期权的支付都相同，因此今天的价格也应相同。把建仓成本写成终值的加权平均，就得到风险中性权重
\[
    V_0 = \Delta S_0 + B = q\,C_u + (1 - q)\,C_d, \qquad q = \frac{S_0 - S_d}{S_u - S_d} = 0.40.
\]
利率为零时，按 $q$ 加权的明日股价恰好等于现价，$0.40\times130+0.60\times80=100$，所以称它为风险中性权重。在图的第 2 页，把真实上涨概率 $p$ 从 $0.70$ 调到 $0.40$，期望赔付就从 21 美元降到 12 美元，恰好与一直没动的复制成本相等。再把市场报价改为 16 美元。不计交易费用，卖出期权、买入复制组合，今天能净收 4 美元，到期的现金流恰好相抵。

在这个模型里，明天只有两种状态，股价又各不相同。任给一对赔付，我们都能像上面那样解出持股量和现金。这正是单期模型里的市场完备性。若明天还可能收在 $100$ 美元，刚才的组合在这个新状态下值多少？

{{< breakable-proof "third" >}}

## 二叉树的步幅与到期风险 {#melting-the-kink}

一步二叉树只有两个落点，真实股价却在到期前不停细碎跳动。把剩余期限 $T$ 切分成 $N$ 步、每步 $\Delta t = T/N$，设年化波动率为 $\sigma$，假设每格股价乘以 $u = e^{\sigma(\Delta t)^\alpha}$ 或 $d = 1/u$，就能从到期赔付 $(S_T - K)^+$ 出发，一步步倒推回今天，每格都只是重复刚才的复制术。

先固定现价和期限，把步数从 $4$ 增到 $64$。右图把不同步数的价格画在同一把尺上，蓝色虚线是 Black–Scholes 价格。若变动步幅指数 $\alpha$，树价还会向这条线靠近吗？

{{< bs-geometry-lab "melt" >}}

每步对数涨跌幅的大小是 $\sigma(\Delta t)^\alpha$。把平方加起来，得到 $N\sigma^2(T/N)^{2\alpha}$。取 $\alpha=1$ 时，这个和随步数增加而趋于零，期权价格趋近到期赔付。取 $\alpha=1/4$ 时，它与 $\sqrt N$ 成正比，树价逐渐偏离基准。只有 $\alpha=1/2$ 时，这个和始终等于 $\sigma^2T$。这就是 Cox–Ross–Rubinstein 树所用的步幅，沿它加密，价格收敛到 **{{< wiki "black-scholes-formula" "Black–Scholes" >}}** 价格。

切到“临近到期”，把视野缩到行权价 $100$ 附近。曲线的{{< wiki "option-greeks" "斜率" >}} $\Delta$ 给出每份期权的对冲股数，$\Gamma$ 则衡量股价每动一美元，$\Delta$ 在这一点变化得有多快。图中按每年 $252$ 个交易日、每天 $390$ 分钟折算，取 $r=0$、$\sigma=25\%$。到期前十分钟，股价从 $99.5$ 涨到 $100.5$，$\Delta$ 就从约 $0.02$ 升到 $0.98$。这时股价若在行权价附近来回移动，对冲仓位会反复大幅调整。

## 曲率、时间衰减与 Black–Scholes 方程 {#curvature-and-gamma}

持有一份剩余期限 $T = 0.25$ 年的看涨期权，同时卖空 $\Delta=\partial V/\partial S$ 股股票，就抵消了股价变动带来的一阶损益。把股价往两边各挪一次，期权价格都高于切线。图中直接用两者相减，得出一份期权的价差。变动很小时，这个差约为 $\frac12\Gamma(\Delta S)^2$，其中 $\Gamma=\partial^2 V/\partial S^2$。

{{< bs-geometry-lab "curvature" >}}

若股价沿光滑曲线变化，每步的 $\Delta S$ 与 $\Delta t$ 同阶，把各步的平方加起来，极限就是零。二叉树的对数涨跌幅按 $\sigma\sqrt{\Delta t}$ 缩放，相对变动满足 $\Delta S/S\approx\pm\sigma\sqrt{\Delta t}$，每步平方 $(\Delta S)^2\approx\sigma^2 S^2\Delta t$ 与 $\Delta t$ 同阶，累加以后就留下了曲率项。Brown 运动的相应计算见[二次变差](../from-binomial-trees-to-brownian-motion/#qv-and-roughness)。

右图按 100 份期权估算一天的损益。对冲抵消了股价变动的一次项，而 $(\pm\sigma\sqrt{\Delta t})^2=\sigma^2\Delta t$，所以涨跌两种情形都留下相同的曲率收益 $\frac12\sigma^2 S^2\Gamma\,\Delta t$ 和时间项 $\Theta\,\Delta t$（$\Theta=\partial V/\partial t$）。在这一阶近似下，对冲组合 $V-\Delta S$ 局部无风险。无套利要求它赚取利息 $r(V-\Delta S)\Delta t$。两边消去 $\Delta t$ 即得
\[
    \Theta + \frac{1}{2}\sigma^2 S^2 \Gamma = r(V - \Delta S).
\]
这就是 Black–Scholes 方程。图中 $r=0$，当实际波动率等于定价波动率时，曲率收益恰好抵消时间衰减。若对冲时采用的波动率是 $\sigma_0$，在一小段时间里，对冲后的损益近似为
\[
    \Delta\Pi \approx \frac{1}{2}\Gamma S^2 \left[\left(\frac{\Delta S}{S}\right)^2 - \sigma_0^2\,\Delta t\right].
\]
再切到图中的做市商持仓（取 $T=0.15$ 年、$\sigma=22\%$）。图中每卖出一份行权价为 $92$ 的看涨期权，就买入约 $0.86$ 份行权价为 $108$ 的看涨期权。这个比例取两份期权在 $S=100$ 处的 $\Gamma$ 之比，因而此时净 $\Gamma$ 恰好为零。对冲所需的股票仓位为 $-\Delta$，所以小幅涨价后要调整的股数约为 $-\Gamma\,\Delta S$。选 $90$ 和 $108$ 这两个现价，净 $\Gamma$ 一负一正，同样的涨价就对应相反的买卖方向。

<details>
<summary>热方程与到期折角</summary>

上面的树价还可以从热方程理解。把刚得到的 Black–Scholes 方程写成剩余期限 $\tau=T-t$、对数坐标 $x=\ln(S/K)+(r-\sigma^2/2)\tau$ 和 $u(x,\tau)=e^{r\tau}C(S,\tau)$ 的形式，就得到
\[
    \frac{\partial u}{\partial\tau} = \frac{1}{2}\sigma^2 \frac{\partial^2 u}{\partial x^2}, \qquad u(x, 0) = K(e^x - 1)^+.
\]
随着剩余期限 $\tau\gt 0$ 增大，热扩散把初值在行权价处的尖折角逐步抹圆，这正是前面期权价格曲线离开折线、向上凸起的原因。

</details>

## 波动率微笑与蝶式价差 {#volatility-smile}

固定期限，把不同行权价 $K$ 的看涨期权价格逐一代入 Black–Scholes 公式，反解出使公式成立的波动率 $\sigma_{\mathrm{imp}}(K)$。若所有报价都来自同一个常波动率模型，反解出来的曲线就是水平线。

以下实验取 $r=3\%$、$T=0.5$ 年。先在“常波动 BS”和“暴跌跳跃”之间切换，再试“双体制”。把两幅图上的竖线一起移到 $K=70$，比较同一行权价处的{{< wiki "implied-volatility" "隐含波动率" >}}和风险中性密度。最后选“凸性失效”。拿左右两边的报价取平均，会比中间的报价还便宜吗？

{{< bs-geometry-lab "smile" >}}

跳跃模型允许价格向下跳一大步，低行权价一侧的隐含波动率就会升高。双体制模型按 $75\%$ 和 $25\%$ 的权重混合波动率为 $16\%$ 和 $42\%$ 的两组价格，反解出来的曲线两翼较高。

假定到期股价在{{< wiki "risk-neutral-measure" "风险中性测度" >}}下有连续密度 $q$。由 $C(K)=e^{-rT}\int_K^\infty(s-K)q(s)\,ds$，对 $K$ 求一次导数，积分下限处的被积函数为零，得到 $\partial_K C=-e^{-rT}\int_K^\infty q(s)\,ds$。再求一次导数，就得到 **Breeden–Litzenberger 公式**
\[
    q(K) = e^{rT}\,\frac{\partial^2 C}{\partial K^2}.
\]
图中用间隔 $h=0.5$ 的三个报价近似二阶导数。买入两翼各一份看涨期权，卖出中间两份，成本为 $C(K-h)-2C(K)+C(K+h)$。这个**蝶式价差**到期时的支付为 $(h-|S_T-K|)^+$，处处非负。因此只要图中有一个负成本，就能指出违反凸性的三个报价。反过来，有限个采样点上成本都非负，还不能保证所有行权价上的报价都合理。

## 作为报价坐标系的 Black–Scholes {#quoting-coordinates}

真实市场违背了常波动率假设，却仍继续沿用 Black–Scholes 模型。原因在于，只要期权价格落在无套利带内，Black–Scholes 看涨公式对波动率严格单调递增（$\operatorname{Vega} = \partial C/\partial\sigma \gt 0$），在美元报价与隐含波动率之间建起了光滑的一一对应。

原始美元价格把标的高低、在值程度与剩余期限混在一处；把每个报价经由 Black–Scholes 映射换成隐含波动率，相当于先剥离基准对数正态扩散的影响，让残余的倾斜、双翼翘起与曲面扭动以几何形状直接呈现，分别对应跳跃风险、体制切换与对冲摩擦。

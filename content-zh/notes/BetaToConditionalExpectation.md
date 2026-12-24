---
title: "从 β 到条件期望"
slug: from-beta-to-conditional-expectation
date: 2026-12-24T03:30:00+08:00
lastmod: 2026-12-24T13:05:00+08:00
isCJKLanguage: true
math: true
draft: false
description: "卖出平价跨式期权的组合在大盘下跌时必然亏钱，它的市场 β 却等于零。从二维线性回归子空间出发，走进 L²(σ(X)) 闭子空间正交投影与三段方差分解，再经连续观测零概率障碍与重尾 L¹ 边界引出关于子 σ-代数的 Radon–Nikodym 条件期望，最后看线性 β 对冲为何抹不平左尾条件亏损。"
tags:
  - 贝塔系数
  - 条件期望
  - 最小二乘法
  - Radon–Nikodym 定理
  - 交互实验
categories:
  - 数学
ShowToc: true
TocOpen: false
comments: true
---

假设某宽基指数现价为 $100$ 点，当月无风险利率为零。月初我们动用本金卖出平价跨式期权组合（同时卖出执行价为 $100$ 的看涨与看跌期权），期初收取占本金 $4\%$ 的权利金；到月末结算时，无论大盘往哪一侧移动，被行权的一腿都要按大盘涨跌幅绝对值的 $1.2$ 倍赔付。记大盘当月超额收益率为 $X$，组合当月超额收益率便由 $Y = 4\% - 1.2|X|$ 完全决定。

若这个月大盘跌 $5\%$、走平或涨 $5\%$ 的概率各为 $1/3$，三种市况下的组合收益率依次为 $-2\%$、$+4\%$ 和 $-2\%$。一旦得知大盘当月收益率 $X$，组合收益率 $Y$ 就没有任何剩余不确定性，而且每逢大盘下跌 $5\%$，组合必然亏损 $2\%$。可如果拿大盘收益率去线性拟合组合收益率，算出来的市场 $\beta$ 却恰好等于零。用来度量市场敏感度的斜率为什么对确定的下跌亏损视而不见，又该用什么数学对象把观测 $X$ 所携带的全部预测信息找回来？

## 最小二乘直线与二维投影 {#regression-line}

固定概率空间 $(\Omega,\mathcal F,\mathbb P)$，其中期望由 {{< wiki "lebesgue-integral" "Lebesgue 积分" >}} $\mathbb E[U]=\int_\Omega U\,\mathrm d\mathbb P$ 给出。设大盘与组合的超额收益率 $X,Y$ 均平方可积（$\mathbb E[X^2]\lt\infty$，$\mathbb E[Y^2]\lt\infty$），且大盘具有正方差 $\operatorname{Var}(X)\gt 0$。当我们把预测规则限制为 $X$ 的仿射函数 $a+bX$ 时，最小二乘法寻找使均方误差 $\mathbb E[(Y-a-bX)^2]$ 最小的截距 $a$ 与斜率 $b$。

把预测残差 $e=Y-a-bX$ 拆成零均值波动项 $\bigl(Y-\mathbb E[Y]-b(X-\mathbb E[X])\bigr)$ 与常数偏差 $\bigl(\mathbb E[Y]-b\mathbb E[X]-a\bigr)$ 之和。展开平方后交叉项期望为零，均方误差随之分离为两项：
\[
    \mathbb E\bigl[(Y-a-bX)^2\bigr]
    =\operatorname{Var}(Y-bX)+\bigl(\mathbb E[Y]-b\mathbb E[X]-a\bigr)^2.
\]
对任意固定的斜率 $b$，令 $a=\mathbb E[Y]-b\mathbb E[X]$ 即可使第二项归零，也就是把直线平移到残差均值为零的高度。余下的第一项展开为关于 $b$ 的二次三项式 $\operatorname{Var}(Y)-2b\operatorname{Cov}(X,Y)+b^2\operatorname{Var}(X)$；由 $\operatorname{Var}(X)\gt 0$ 配方即得唯一极小点，对应斜率正是组合相对于该基准的{{< wiki "portfolio-beta" "贝塔系数" >}}：[^beta]
\[
    \beta=\frac{\operatorname{Cov}(X,Y)}{\operatorname{Var}(X)},
    \qquad
    a=\mathbb E[Y]-\beta\,\mathbb E[X].
\]

放进平方可积随机变量空间 $L^2(\Omega,\mathcal F,\mathbb P)$ 中配备内积 $\langle U,V\rangle=\mathbb E[UV]$，最优参数 $(a,\beta)$ 恰好由两条**正规方程**刻画：
\[
    \mathbb E[e\cdot 1]=0,
    \qquad
    \mathbb E[e\cdot X]=0.
\]
两条方程合在一起，说明最优残差 $e=Y-(a+\beta X)$ 与常数 $1$ 和大盘收益率 $X$ 张成的二维平面 $V_{\mathrm{lin}}=\operatorname{span}\{1,X\}$ 正交。回归直线 $\widehat Y_{\mathrm{lin}}=a+\beta X$ 因而就是 $Y$ 在二维线性子空间 $V_{\mathrm{lin}}$ 上的正交投影。按勾股定理，$\operatorname{Var}(Y)=\beta^2\operatorname{Var}(X)+\operatorname{Var}(e)$，常见的决定系数 $R^2=\beta^2\operatorname{Var}(X)/\operatorname{Var}(Y)$ 度量的只是 $Y$ 落在 $X-\mathbb E[X]$ 这一条方向上的方差份额。

回到开篇的三状态市场 $X\in\{-5\%,0\%,+5\%\}$（概率各为 $1/3$），把三种市况下的组合收益率记为 $(y_-,y_0,y_+)$。这里 $\mathbb E[X]=0$，基底 $1$ 与 $X$ 已经正交，截距与斜率各自独立算出：
\[
    a=\frac{y_-+y_0+y_+}{3},
    \qquad
    \beta=\frac{-5\%\cdot y_-+5\%\cdot y_+}{(-5\%)^2+(5\%)^2}=\frac{y_+-y_-}{10\%}.
\]
走平状态 $X=0$ 在分子乘积 $XY$ 中权重为零，因此 $y_0$ 只抬升截距 $a$，完全不进入 $\beta$；只要两端涨跌时的收益率满足 $y_-=y_+$，分子相减便精确抵消为 $\beta=0$。在跨式期权空头 $(-2\%,+4\%,-2\%)$ 中，非线性项 $|X|$（在该三点支撑集上等于 $X^2/5\%$）关于原点偶对称，满足 $\mathbb E[X|X|]=0$，故 $|X|-\mathbb E[|X|]$ 与整个二维平面 $\operatorname{span}\{1,X\}$ 垂直，投影到直线上自然什么也留不下。

{{< beta-lab "slope" >}}

保持“两端联动”，把左端圆点往下拉到 $-5\%$：大盘下跌时的亏损扩大了，水平回归线跟着下移到 $-2\%$，$\beta$ 与 $R^2$ 却纹丝不动地停在零，下跌组仍留下 $-3$ 个百分点的负残差。取消勾选后单独抬高右端，破坏左右对称，$\beta$ 才开始向正值倾斜。

## 分组平均与 L² 子空间投影 {#conditional-means}

实际组合很少由单一指数决定全部盈亏。保持三状态大盘概率不变，把大盘跌 $5\%$ 那一组拆成等概率的两种情形：组合亏 $1\%$ 或亏 $3\%$（总概率各为 $1/6$），其余两组也允许存在类似的组内个体波动。此时只看大盘涨跌幅 $X$，已经无法事先算准单个样本的 $Y$；任何仅凭 $X$ 给出的预测函数 $g(X)$，在同一市况切面 $\{X=x_i\}$ 内部都只能输出同一个常数 $c_i=g(x_i)$。

单看下跌组 $\{X=-5\%\}$，以百分点为单位，用常数 $c$ 预测该组结果的条件均方误差为
\[
    \frac{(-1-c)^2+(-3-c)^2}{2}=1+(c+2)^2.
\]
当 $c$ 取组内均值 $-2$ 时，二次项归零，组内均方误差达到最小值 $1$（即组内条件方差）；而水平回归线在该组给出预测 $c=0$，不仅承担 $1$ 个单位的组内固有波动，还额外背上 $(-2-0)^2=4$ 个单位的条件偏差平方，组内均方误差升至 $5$。

对每个正概率切面 $\{X=x_i\}$ 分别取组内平均 $m(x_i)=\mathbb E[Y\mathbf 1_{\{X=x_i\}}]/\mathbb P(X=x_i)$，再随观测到的 $X$ 代入对应数值，所得随机变量 $m(X)=\mathbb E[Y\mid X]$ 就是给定 $X$ 时 $Y$ 的{{< wiki "conditional-expectation" "条件期望" >}}。放开“预测函数必须是直线”这道人为限制后，全部仅依赖 $X$ 的平方可积预测组成了 {{< wiki "lp-spaces" "L² 空间" >}}中的一个无穷维闭子空间
\[
    L^2(\sigma(X))=\bigl\{g(X)\in L^2(\mathbb P):g\colon\mathbb R\to\mathbb R\text{ Borel 可测}\bigr\},
\]
而二维平面 $V_{\mathrm{lin}}=\operatorname{span}\{1,X\}$ 只是嵌在其中的一个二维子平面。

{{< proposition id="prop-l2-projection" title="L² 最佳预测与三段方差分解" >}}
设 $Y\in L^2(\Omega,\mathcal F,\mathbb P)$，记 $\mathcal G=\sigma(X)$。则 $Y$ 在闭子空间 $L^2(\mathcal G)$ 上存在几乎必然唯一的正交投影 $M\in L^2(\mathcal G)$，且具有以下等价刻画与分解：
1. **局部积分与正交性等价**：$M\in L^2(\mathcal G)$ 满足对一切 $Z\in L^2(\mathcal G)$ 有 $\mathbb E[(Y-M)Z]=0$，当且仅当对一切可测事件 $B\in\mathcal G$ 有 $\mathbb E[M\mathbf 1_B]=\mathbb E[Y\mathbf 1_B]$。对任意预测 $Z\in L^2(\mathcal G)$，均方误差满足勾股恒等式
\[
    \mathbb E\bigl[(Y-Z)^2\bigr]=\mathbb E\bigl[(Y-M)^2\bigr]+\mathbb E\bigl[(M-Z)^2\bigr].
\]
2. **两步投影与三段方差分解**：若同时有 $X\in L^2(\mathbb P)$ 且 $\operatorname{Var}(X)\gt 0$，则回归直线 $\widehat Y_{\mathrm{lin}}=a+\beta X$ 既是 $Y$ 在 $V_{\mathrm{lin}}$ 上的正交投影，也是条件期望 $M$ 在 $V_{\mathrm{lin}}$ 上的正交投影；线性回归残差 $e=Y-\widehat Y_{\mathrm{lin}}$ 满足 $\mathbb E[e\mid X]=M-(a+\beta X)$，且总方差正交分解为三项非负分量：
\[
    \operatorname{Var}(Y)
    =\beta^2\operatorname{Var}(X)
    +\mathbb E\bigl[(M-a-\beta X)^2\bigr]
    +\mathbb E\bigl[(Y-M)^2\bigr].
\]
{{< /proposition >}}

{{< proof >}}
空间 $L^2(\mathcal G)=L^2(\Omega,\mathcal G,\mathbb P|_{\mathcal G})$ 自身是完备的 Hilbert 空间，嵌入 $L^2(\Omega,\mathcal F,\mathbb P)$ 时保持范数不变，因而是闭子空间；由 Hilbert 空间投影定理，使 $\|Y-Z\|_2$ 最小的 $M\in L^2(\mathcal G)$ 存在且几乎必然唯一，并由正交条件 $\forall Z\in L^2(\mathcal G),\,\mathbb E[(Y-M)Z]=0$ 唯一刻画。

取 $Z=\mathbf 1_B$（$B\in\mathcal G$）即得 $\mathbb E[M\mathbf 1_B]=\mathbb E[Y\mathbf 1_B]$。反过来，若对一切 $B\in\mathcal G$ 均有 $\mathbb E[(Y-M)\mathbf 1_B]=0$，由期望线性性知上式对一切 $\mathcal G$-可测简单函数成立。任取 $Z\in L^2(\mathcal G)$，先用有界截断 $Z_n=Z\mathbf 1_{\{|Z|\le n\}}$ 在 $L^2$ 中逼近 $Z$，再用一致有界的 $\mathcal G$-可测简单函数列逐点（从而在 $L^2$ 中）逼近每个 $Z_n$；结合 Cauchy–Schwarz 不等式 $|\mathbb E[(Y-M)(Z-S)]|\le\|Y-M\|_2\|Z-S\|_2\to 0$，即证 $\mathbb E[(Y-M)Z]=0$。把 $Y-Z=(Y-M)+(M-Z)$ 平方取期望，因 $M-Z\in L^2(\mathcal G)$ 与 $Y-M$ 正交，交叉项消去，给出第一条的勾股等式。

当 $X\in L^2(\mathbb P)$ 且 $\operatorname{Var}(X)\gt 0$ 时，$1,X\in L^2(\mathcal G)$，故 $\mathbb E[M]=\mathbb E[Y]$ 且 $\mathbb E[MX]=\mathbb E[YX]$，从而 $\operatorname{Cov}(X,M)=\operatorname{Cov}(X,Y)$，$M$ 与 $Y$ 在 $V_{\mathrm{lin}}=\operatorname{span}\{1,X\}$ 上共享同一条投影直线 $\widehat Y_{\mathrm{lin}}=a+\beta X$。对一切 $B\in\mathcal G$，因 $\widehat Y_{\mathrm{lin}}\in L^2(\mathcal G)$，有 $\mathbb E[(e-(M-\widehat Y_{\mathrm{lin}}))\mathbf 1_B]=\mathbb E[(Y-M)\mathbf 1_B]=0$，故 $\mathbb E[e\mid X]=M-\widehat Y_{\mathrm{lin}}$。最后将中心化变量拆为
\[
    Y-\mathbb E[Y]=\bigl(\widehat Y_{\mathrm{lin}}-\mathbb E[Y]\bigr)+\bigl(M-\widehat Y_{\mathrm{lin}}\bigr)+\bigl(Y-M\bigr).
\]
第三项与整个 $L^2(\mathcal G)$（含前两项）正交；第二项 $M-\widehat Y_{\mathrm{lin}}$ 是 $M$ 投影到 $V_{\mathrm{lin}}$ 后的残差，与第一项 $\beta(X-\mathbb E[X])\in V_{\mathrm{lin}}$ 正交。三项两两正交，平方取期望即得三段方差分解。
{{< /proof >}}

三段方差分解把线性回归残差 $\operatorname{Var}(e)$ 进一步剖成了性质截然不同的两块：最后一项 $\mathbb E[(Y-M)^2]$ 是即便完全知道 $X$ 也无法消除的组内固有噪声，中间项 $\mathbb E[(M-a-\beta X)^2]$ 则是 $X$ 已经确定给出、却因条件均值弯曲而被直线漏掉的非线性信号。

什么时候中间这项非线性偏离会彻底消失，让回归直线直接等于条件期望？最典型的情形是 $(X,Y)$ 服从**联合 Gauss 分布**（$\operatorname{Var}(X)\gt 0$）。此时线性变换 $(X,e)=(X,\,Y-a-\beta X)$ 仍服从联合 Gauss 分布，而正规方程保证了 $\operatorname{Cov}(X,e)=0$。对联合 Gauss 向量而言，零协方差直接等价于统计独立，于是 $e$ 与 $X$ 独立：对任意 Borel 集 $A\subseteq\mathbb R$，都有 $\mathbb E[e\mathbf 1_{\{X\in A\}}]=\mathbb E[e]\mathbb P(X\in A)=0$，对照 {{< thmref "prop-l2-projection" >}} 第一条即知 $\mathbb E[Y\mid X]=a+\beta X$ 几乎必然成立。一旦收益含有期权凹凸性或尾部去杠杆机制，正交（不相关）不再推出独立，$m(X)$ 就会偏离回归直线。

{{< beta-lab "projection" >}}

在上方切换三种分布形态：选“联合 Gauss”时，青色条件均值曲线与蓝色回归直线完全重合，下方方差条中的金色非线性分量归零；切回“卖出跨式”或“左尾加速”并拖动曲率 $\kappa$ 与切面位置 $X$，就能看到方差如何从蓝色线性项转入金色非线性偏离项，并在左侧切面形成显著的负条件残差 $\mathbb E[e\mid X]$。

## 连续观测、σ-代数与 Radon–Nikodym 定理 {#radon-nikodym}

走到这里，似乎直接把条件期望定义成 $L^2$ 正交投影就够了。但只要往真实数据迈出半步，初等分组公式与 $L^2$ 投影会先后撞上两道障碍：

第一道障碍来自**连续型观测**。当大盘收益率 $X$ 服从具有密度的连续分布时，对每一个具体实数 $x\in\mathbb R$，单点事件 $\{X=x\}$ 的概率都是 $\mathbb P(X=x)=0$。初等公式 $\mathbb E[Y\mathbf 1_{\{X=x\}}]/\mathbb P(X=x)$ 变成 $0/0$，没法再按单个取值先分组再除以概率。

第二道障碍来自**重尾分布的矩边界**。金融极端亏损、巨灾赔付或高杠杆爆仓分布常呈现 Pareto 幂律尾 $\mathbb P(|Y|\gt y)\sim c\,y^{-\alpha}$。当尾部指数落在 $1\lt\alpha\le 2$ 时，一阶绝对矩 $\mathbb E[|Y|]\lt\infty$ 依然有限，讨论“给定市况后的平均盈亏”在概率上完全有意义；然而二阶矩 $\mathbb E[Y^2]=+\infty$ 发散，方差、协方差、$\beta$ 乃至整个 Hilbert 空间 $L^2$ 内积都失去定义，正交投影无从谈起。

回头看 {{< thmref "prop-l2-projection" >}} 第一条里的等价刻画，跨过这两道障碍的出路其实已经写在局部积分等式 $\mathbb E[M\mathbf 1_B]=\mathbb E[Y\mathbf 1_B]$ 里：它既不做概率除法（改在一切正测度可观测事件 $B=\{X\in A\}$ 上核对积分），又只要求 $Y$ 与 $M$ 一阶可积（$L^1$）。更进一步，把“由单个变量 $X$ 判定的事件族 $\sigma(X)$”推广为任意记录当前可辨认信息的{{< wiki "sigma-algebra-and-measurable-space" "子 σ-代数" >}} $\mathcal G\subseteq\mathcal F$，同一套定义便能统一处理单个市场指数、多因子向量乃至连续时间价格滤流 $(\mathcal F_t)_{t\ge 0}$。

{{< definition id="def-cond-exp" title="关于子 σ-代数的条件期望" >}}
设随机变量 $Y\in L^1(\Omega,\mathcal F,\mathbb P)$，$\mathcal G\subseteq\mathcal F$ 为子 $\sigma$-代数。若随机变量 $M\in L^1(\Omega,\mathcal F,\mathbb P)$ 满足：
1. **信息可决定性**：$M$ 是 $\mathcal G$-可测的；
2. **局部积分守恒**：对任意事件 $B\in\mathcal G$，都有
\[
    \int_B M\,\mathrm d\mathbb P=\int_B Y\,\mathrm d\mathbb P,
\]
则称 $M$ 为 $Y$ 关于 $\mathcal G$ 的**条件期望**的一个版本，记作 $M=\mathbb E[Y\mid\mathcal G]$。
{{< /definition >}}

定义中的两条要求缺一不可。如果丢掉第一条 $\mathcal G$-可测性，直接取 $M=Y$ 就能让第二条积分等式对所有 $B\in\mathcal G$ 恒成立，却偷看了 $\mathcal G$ 之外尚未揭晓的结果；反过来，如果保留 $\mathcal G$-可测性，却把第二条放宽成只在全空间 $B=\Omega$（或只对 $1$ 和 $X$）保持积分相等，常数 $\mathbb E[Y]$ 与回归直线 $a+\beta X$ 都能蒙混过关，恰恰在大盘暴跌子集 $B=\{X\le -4\%\}\in\sigma(X)$ 上算错局部平均值。在仅假定 $Y\in L^1(\mathbb P)$ 的一般情形下，满足这两条的随机变量靠 {{< wiki "radon-nikodym-and-lebesgue-decomposition" "Radon–Nikodym 定理" >}}构造出来。[^mean]

{{< theorem id="thm-rn-cond-exp" title="条件期望的存在唯一性与基本运算" >}}
对任意 $Y\in L^1(\Omega,\mathcal F,\mathbb P)$ 与子 $\sigma$-代数 $\mathcal G\subseteq\mathcal F$：
1. **存在唯一性**：满足 {{< thmref "def-cond-exp" >}} 的随机变量 $\mathbb E[Y\mid\mathcal G]$ 一定存在，且任意两个版本几乎必然相等。
2. **塔性质与已知因子提出**：若子 $\sigma$-代数满足 $\mathcal H\subseteq\mathcal G\subseteq\mathcal F$，则几乎必然有
\[
    \mathbb E\bigl[\mathbb E[Y\mid\mathcal G]\,\big|\,\mathcal H\bigr]=\mathbb E[Y\mid\mathcal H];
\]
若 $Z$ 是 $\mathcal G$-可测随机变量且 $ZY\in L^1(\mathbb P)$，则 $\mathbb E[ZY\mid\mathcal G]=Z\,\mathbb E[Y\mid\mathcal G]$ 几乎必然成立。
3. **条件 Jensen 压缩与 L² 回归**：对任意凸函数 $\varphi\colon\mathbb R\to\mathbb R$，只要 $\varphi(Y)\in L^1(\mathbb P)$，就有 $\varphi(\mathbb E[Y\mid\mathcal G])\le\mathbb E[\varphi(Y)\mid\mathcal G]$ a.s.；特别地，对一切 $1\le p\le\infty$，条件期望是 $L^p$ 范数压缩算子（$\|\mathbb E[Y\mid\mathcal G]\|_p\le\|Y\|_p$），当 $p=2$ 时退回 {{< thmref "prop-l2-projection" >}} 的正交投影。
{{< /theorem >}}

{{< proof >}}
**唯一性**：设 $M_1,M_2\in L^1(\Omega,\mathcal G,\mathbb P)$ 均为满足定义的版本，考察事件 $B_+=\{M_1-M_2\gt 0\}$。由两者皆 $\mathcal G$-可测知 $B_+\in\mathcal G$，局部积分相等给出 $\int_{B_+}(M_1-M_2)\,\mathrm d\mathbb P=0$；而被积函数在 $B_+$ 上严格为正，故 $\mathbb P(B_+)=0$。同理 $\mathbb P(M_1-M_2\lt 0)=0$，即 $M_1=M_2$ a.s.

**存在性**：将 $Y=Y_+-Y_-$ 拆为非负正负部，在较小可测空间 $(\Omega,\mathcal G)$ 上定义集合函数 $\nu_\pm(B)=\int_B Y_\pm\,\mathrm d\mathbb P$（$B\in\mathcal G$）。因 $Y\in L^1(\mathbb P)$，$\nu_+$ 与 $\nu_-$ 是 $(\Omega,\mathcal G)$ 上的有限测度；且一旦 $B\in\mathcal G$ 满足 $\mathbb P(B)=0$，积分必为零，故 $\nu_\pm\ll\mathbb P|_{\mathcal G}$。对 $(\Omega,\mathcal G)$ 应用 Radon–Nikodym 定理，存在非负 $\mathcal G$-可测密度 $U,V$ 使一切 $B\in\mathcal G$ 满足 $\nu_+(B)=\int_B U\,\mathrm d\mathbb P$ 与 $\nu_-(B)=\int_B V\,\mathrm d\mathbb P$。取 $B=\Omega$ 知 $U,V$ 积分有限，故 $\mathcal G$-可测例外集 $N=\{U=\infty\}\cup\{V=\infty\}$ 满足 $\mathbb P(N)=0$；令 $M=(U-V)\mathbf 1_{N^c}$，则 $M$ 实值 $\mathcal G$-可测、$|M|\le(U+V)\mathbf 1_{N^c}\in L^1(\mathbb P)$，且在每个 $B\in\mathcal G$ 上积分恰为 $\nu_+(B)-\nu_-(B)=\int_B Y\,\mathrm d\mathbb P$。

**塔性质与已知因子提出**：记 $M=\mathbb E[Y\mid\mathcal G]$。因 $\mathcal H\subseteq\mathcal G$，对每个 $B\in\mathcal H$ 亦有 $B\in\mathcal G$，故
\[
    \int_B \mathbb E[M\mid\mathcal H]\,\mathrm d\mathbb P
    =\int_B M\,\mathrm d\mathbb P
    =\int_B Y\,\mathrm d\mathbb P,
\]
结合 $\mathbb E[M\mid\mathcal H]$ 的 $\mathcal H$-可测性与唯一性立得塔性质。对 $\mathcal G$-可测的 $Z$：若 $Z=\mathbf 1_A$（$A\in\mathcal G$），对任意 $B\in\mathcal G$ 由 $A\cap B\in\mathcal G$ 有 $\int_B\mathbf 1_A M\,\mathrm d\mathbb P=\int_{A\cap B}M\,\mathrm d\mathbb P=\int_{A\cap B}Y\,\mathrm d\mathbb P=\int_B\mathbf 1_A Y\,\mathrm d\mathbb P$，线性组合即覆盖非负 $\mathcal G$-可测简单函数；当 $Y\ge 0,Z\ge 0$ 时（此时由单调性 $M\ge 0$ a.s.），取递增 $\mathcal G$-可测简单函数列 $0\le Z_n\uparrow Z$，在每个 $B\in\mathcal G$ 上用单调收敛定理即得 $\int_B ZM\,\mathrm d\mathbb P=\int_B ZY\,\mathrm d\mathbb P$（取 $B=\Omega$ 同时保证 $ZM\in L^1$）；一般实值情形把 $Z=Z_+-Z_-$ 与 $Y=Y_+-Y_-$ 拆成四项非负乘积（均受 $|ZY|\in L^1$ 控制），逐项套用后再线性合并即可。

**条件 Jensen 压缩**：实轴上的凸函数 $\varphi$ 可表为可列族支撑直线的上确界 $\varphi(x)=\sup_{j\ge 1}(a_j x+b_j)$。对每个 $j$，由 $a_j Y+b_j\le\varphi(Y)$ 及条件期望的线性性与保序性（非负变量的条件期望几乎必然非负），有 $a_j\mathbb E[Y\mid\mathcal G]+b_j\le\mathbb E[\varphi(Y)\mid\mathcal G]$ a.s.；合并可列个零测例外集后对 $j$ 取上确界即得条件 Jensen 不等式。对 $1\le p\lt\infty$ 取 $\varphi(x)=|x|^p$ 并两边求期望得 $\|\mathbb E[Y\mid\mathcal G]\|_p^p\le\mathbb E[\mathbb E[|Y|^p\mid\mathcal G]]=\|Y\|_p^p$；$p=\infty$ 由保序性直接给出。当 $p=2$ 时，$\mathbb E[Y\mid\mathcal G]\in L^2(\mathcal G)$ 且满足局部积分守恒，由 {{< thmref "prop-l2-projection" >}} 第一条即为 $L^2(\mathcal G)$ 正交投影。
{{< /proof >}}

借助 {{< thmref "def-cond-exp" >}}，连续型随机变量的条件期望无需除以零概率就能直接写出闭式版本。设实值随机向量 $(X,Y)$ 具有非负联合密度 $f_{X,Y}(x,y)$，记边缘密度为 $f_X(x)=\int_{\mathbb R}f_{X,Y}(x,y)\,\mathrm dy$。在 $0\lt f_X(x)\lt\infty$ 的区域（$X$ 几乎必然落入其中）定义条件均值函数
\[
    m(x)=\int_{\mathbb R}y\,\frac{f_{X,Y}(x,y)}{f_X(x)}\,\mathrm dy,
\]
其余位置置零。对任意 Borel 集 $A\in\mathcal B(\mathbb R)$，令 $B=\{X\in A\}\in\sigma(X)$，由 Tonelli 与 Fubini 定理：
\[
    \int_{\{X\in A\}}m(X)\,\mathrm d\mathbb P
    =\int_A m(x)f_X(x)\,\mathrm dx
    =\int_A\int_{\mathbb R}y\,f_{X,Y}(x,y)\,\mathrm dy\,\mathrm dx
    =\int_{\{X\in A\}}Y\,\mathrm d\mathbb P.
\]
因为 $m(X)$ 天然 $\sigma(X)$-可测且满足全部 $B\in\sigma(X)$ 上的局部积分守恒，它就是 $\mathbb E[Y\mid X]$ 的精确版本。

## 组合的 β 对冲与尾部条件敞口 {#portfolio-hedge}

回到投资组合的风险管理：既然单只资产或策略的 $\beta$ 只捕捉二维平面 $\operatorname{span}\{1,X\}$ 上的一阶斜率，当我们把账户的整体 $\beta$ {{< wiki "hedging" "对冲" >}}到零时，究竟消掉了什么，又留下了什么？

固定市场基准 $X$（$\operatorname{Var}(X)\gt 0$）。对期初权重固定为 $w_1,\dots,w_n$ 的多资产组合，协方差关于第二变量的线性性给出组合 $\beta$ 的加权公式：[^portfolio]
\[
    \beta\!\left(\sum_{i=1}^n w_i Y_i\right)=\sum_{i=1}^n w_i\beta(Y_i).
\]
给定同一个观测 $X$，{{< thmref "thm-rn-cond-exp" >}} 中的线性性同样保证条件期望按相同权重相加：$\mathbb E[\sum_{i=1}^n w_i Y_i\mid X]=\sum_{i=1}^n w_i\mathbb E[Y_i\mid X]$。两种算子关于**资产权重 $w_i$** 都是线性的；两者的分水岭在于，回归拟合值 $a+\beta X$ 关于**市场涨跌幅 $X$** 只能是一条直线，而条件期望 $m(X)$ 可以随 $X$ 发生弯折。

考察一个常见的非对称多头策略——备兑看涨组合（或上行封顶、下行带杠杆的高收益信用债组合）：持有 $1.8$ 倍市场敞口的底仓，同时卖出平价看涨期权收取 $3\%$ 权利金并封住上行收益，给定大盘超额收益率 $X$ 时的条件期望曲线为
\[
    m(X)=\min(3\%,\;3\%+1.8X)=3\%+0.9X-0.9|X|.
\]
在开篇的三状态等概基准 $X\in\{-5\%,0\%,+5\%\}$ 上，该组合的条件均值依次为 $(-6\%,+3\%,+3\%)$，总期望收益率为 $0\%$，全样本 $\beta$ 为 $(3\%-(-6\%))/10\%=0.90$。它看起来就像一个常规的 $\beta=0.90$ 多头组合。

现在做空 $h$ 份市场指数（通过股指期货或零息融券），对冲后组合的超额收益率为 $Y_h=Y-hX$，对应 $\beta(Y_h)=0.90-h$，条件期望变为 $m_h(X)=m(X)-hX$：

{{< beta-lab "hedge" >}}

按全样本回归取 $h=0.90$ 做成“$\beta$ 中性”账簿后，线性项 $0.9X$ 被精确抹平，回归直线贴在水平零轴上（$\beta(Y_{0.9})=0$），但余下的条件期望恰好化为
\[
    m_{0.9}(X)=\bigl(3\%+0.9X-0.9|X|\bigr)-0.9X=3\%-0.9|X|,
\]
当场还原为开篇那种双向凹陷的跨式期权空头结构：当大盘跌 $5\%$ 时，指数空头赚回的 $4.5\%$ 只能抵消底仓 $6\%$ 平均亏损中的线性部分，账户平均仍亏 $1.5\%$；若遭遇 $X=-8\%$ 的尾部急跌，条件亏损更会扩大到 $4.2\%$。

在图中继续向右拖动 $h$ 可以看清线性工具的几何边界：做空指数 $-hX$ 只是把整条曲线绕原点刚性旋转，无论 $h$ 取何值都改变不了曲线在 $X=0$ 处的折角曲率。把比例提高到 $h=1.20$ 虽能让 $X=-5\%$ 处的条件均值归零，在 $X=-8\%$ 时依旧亏损 $1.8\%$；一直加到 $h=1.80$ 才能彻底拉平左侧下跌斜率，代价是全样本 $\beta$ 翻成 $-0.90$，一旦大盘反弹 $5\%$ 就要倒亏 $6.0\%$。

放到一般连续分布的市场中，只要融资收紧、去杠杆抛售或内嵌空头期权使资产在暴跌事件 $B=\{X\le -c\}\in\sigma(X)$ 上的左尾斜率陡于平静期均值，用全样本 $\beta$ 配平一阶敞口后，左尾局部积分
\[
    \mathbb E\bigl[Y-\beta X\;\big|\;X\le -c\bigr]
    =\frac{1}{\mathbb P(X\le -c)}\int_{\{X\le -c\}}\bigl(m(X)-\beta X\bigr)\,\mathrm d\mathbb P
\]
依然显著为负。消除这部分位于 $L^2(\sigma(X))\ominus\operatorname{span}\{1,X\}$ 中的非线性尾部暴露，靠加减指数现货或期货无法完成，只能直接按压力事件下的条件亏损限制仓位，或引入本身在左尾向上弯折的非线性保护合约（如虚值看跌期权）去重塑整条条件期望曲线 $m(X)$。

[^beta]: $\beta$ 作为超额收益率最小二乘回归斜率的金融解释见 [MIT 15.414，第 11 讲，第 8 页](https://ocw.mit.edu/courses/15-414-financial-management-summer-2003/73c891e18e10fbb48a44424e81f0222f_lec11_capm.pdf#page=8)；带截距线性最小均方估计的正规方程推导见 [Pishro-Nik，第 9.1.6 节](https://www.probabilitycourse.com/chapter9/9_1_6_linear_MMSE_estimat_of_random_vars.php)。

[^mean]: 关于子 $\sigma$-代数的条件期望存在唯一性、条件 Jensen 不等式与 $L^2$ 闭子空间正交投影的完整展开见[《随机过程与金融市场》第 2.4.2 节](/learning/stochastic.pdf#page=61)及[命题 2.48](/learning/stochastic.pdf#page=66)。

[^portfolio]: 固定基准下组合 $\beta$ 的线性加权见 [MIT 15.414，第 11 讲，第 22 页](https://ocw.mit.edu/courses/15-414-financial-management-summer-2003/73c891e18e10fbb48a44424e81f0222f_lec11_capm.pdf#page=22)；多只股票相对于共同基准的散点回归与期间保证金对冲账本见[《保证金、对冲与期间现金》](/zh/notebook/settlement-margin-cash/#nb-b03-beta)。

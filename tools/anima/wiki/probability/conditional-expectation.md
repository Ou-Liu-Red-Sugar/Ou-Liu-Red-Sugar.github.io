+++
order = 3
catalog_order = 453
related = ["sigma-algebra-and-measurable-space", "measurable-function", "lp-spaces", "radon-nikodym-and-lebesgue-decomposition", "filtration-and-stopping-time", "martingale", "markov-process", "binary-option"]
aliases = ["条件数学期望"]
keywords = [
  "条件均值", "conditional mean", "条件概率", "conditional probability", "正交投影", "L2 正交投影", "orthogonal projection",
  "塔性质", "tower property", "全期望公式", "law of total expectation", "条件 Jensen 不等式", "正则条件分布", "regular conditional distribution",
]
passages = [
  { url = "/notes/from-beta-to-conditional-expectation/#conditional-means", order = 3 },
  { url = "/learning/stochastic.pdf#page=61", order = 103 },
  { url = "/learning/stochastic.pdf#page=62", order = 104 },
  { url = "/learning/stochastic.pdf#page=63", order = 105 },
  { url = "/learning/stochastic.pdf#page=64", order = 106 },
  { url = "/learning/stochastic.pdf#page=65", order = 106 },
  { url = "/learning/stochastic.pdf#page=66", order = 107 },
  { url = "/learning/stochastic.pdf#page=67", order = 107 },
  { url = "/learning/stochastic.pdf#page=68", order = 108 },
  { url = "/learning/stochastic.pdf#page=163", order = 133, example = true },
  { url = "/learning/stochastic.pdf#page=164", order = 134, example = true },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=61"
zh = "随机过程与金融市场 PDF · 定义 2.40（给定事件的条件概率）"
en = "Stochastic Processes and Financial Markets PDF · Definition 2.40 (conditioning on an event)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=62"
zh = "随机过程与金融市场 PDF · 第 2.4.2 节（已知信息与局部积分）"
en = "Stochastic Processes and Financial Markets PDF · Section 2.4.2 (information and integrals over events)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=63"
zh = "随机过程与金融市场 PDF · 命题 2.43、定理 2.44 和定义 2.45（唯一性、存在性和定义）"
en = "Stochastic Processes and Financial Markets PDF · Proposition 2.43, Theorem 2.44 and Definition 2.45 (uniqueness, existence and definition)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=64"
zh = "随机过程与金融市场 PDF · 分组平均与命题 2.46（基本性质）"
en = "Stochastic Processes and Financial Markets PDF · Group means and Proposition 2.46 (basic properties)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=65"
zh = "随机过程与金融市场 PDF · 塔性质的证明与定理 2.47（条件 Jensen 不等式）"
en = "Stochastic Processes and Financial Markets PDF · Proof of the tower property and Theorem 2.47 (conditional Jensen inequality)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=66"
zh = "随机过程与金融市场 PDF · 命题 2.48 和定义 2.49（正交投影与正则条件分布）"
en = "Stochastic Processes and Financial Markets PDF · Proposition 2.48 and Definition 2.49 (projection and regular conditional distributions)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=67"
zh = "随机过程与金融市场 PDF · 定理 2.50（标准 Borel 空间上的正则条件分布）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 2.50 (regular conditional distributions on standard Borel spaces)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=68"
zh = "随机过程与金融市场 PDF · 联合密度与条件密度"
en = "Stochastic Processes and Financial Markets PDF · Joint and conditional densities"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=163"
zh = "随机过程与金融市场 PDF · 定义 6.38（事件合约的支付）"
en = "Stochastic Processes and Financial Markets PDF · Definition 6.38 (event contract payoff)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=164"
zh = "随机过程与金融市场 PDF · 第 6.3.3 节（贴现与定价测度）"
en = "Stochastic Processes and Financial Markets PDF · Section 6.3.3 (discounting and pricing measures)"

[[sources]]
collection = "notes"
url = "/zh/notes/from-beta-to-conditional-expectation/#conditional-means"
url_en = "/en/notes/from-beta-to-conditional-expectation/#conditional-means"
zh = "分组平均与 L² 子空间投影"
en = "Group means and L² subspace projection"
+++

# 条件期望

有人掷了一枚公平的六面骰子，记点数为 $X$。你看不见结果，只能问他一句“点数超过 3 吗？”怎样根据他的回答估计点数？

回答“没有”时，可能的点数是 $1,2,3$，平均为 $2$。回答“超过了”时，可能的点数是 $4,5,6$，平均为 $5$。根据回答取相应的组内平均数，就得到随机变量

$$
Y=\begin{cases}
2,&X\le 3,\\
5,&X>3
\end{cases}.
$$

这就是只知道点数是否超过 3 时 $X$ 的**条件期望**。

同一组里的点数给出相同的回答，因而 $Y$ 在每组内都取同一个值。用 $Y$ 代替 $X$，每组的平均数都保持不变。把组内平均数乘以这组的概率，就得到在这组上的积分。例如在 $B=\{X\le 3\}$ 上，

$$
\begin{aligned}
\int_B X\,\mathrm dP&=\frac{1+2+3}{6}=1,\\
\int_B Y\,\mathrm dP&=2P(B)=1.
\end{aligned}
$$

在另一组 $B^c$ 上，两个积分也相等。只凭回答就能判定的事件有四个，即 $B$、$B^c$、它们的并 $\Omega$ 和空集。由积分的可加性，在这四个事件中的任意一个上，$X$ 和 $Y$ 的积分都相等。

再看回答怎样确定 $Y$。例如，$Y\le 2$ 恰好对应回答“没有”，即 $\{Y\le 2\}=B$。把 $2$ 换成任意实数 $a$，事件 $\{Y\le a\}$ 仍是这四个事件之一。

一般地，用子 σ-代数 $\mathcal G$ 表示凭已有信息能判定的所有事件。对每个实数 $a$ 都能判定 $Y\le a$ 是否成立，用数学语言说就是 $Y$ 关于 $\mathcal G$ 可测。

## 定义

设 $(\Omega,\mathcal F,P)$ 为概率空间，$\mathcal G\subseteq\mathcal F$ 为子 [[sigma-algebra-and-measurable-space|σ-代数]]，$X$ 为可积的实值随机变量。若可积的实值随机变量 $Y$ 是 $\mathcal G$-可测的，且对每个 $B\in\mathcal G$ 都有

$$
\int_B Y\,\mathrm dP=\int_B X\,\mathrm dP,
$$

就称 $Y$ 为 $X$ 关于 $\mathcal G$ 的**条件期望**，记作 $\mathbb E[X\mid\mathcal G]$。

给定随机变量 $U$ 时，记

$$
\mathbb E[X\mid U]=\mathbb E[X\mid\sigma(U)].
$$

对事件 $A\in\mathcal F$ 的指示函数取条件期望，得到 $A$ 关于 $\mathcal G$ 的**条件概率**

$$
P(A\mid\mathcal G)=\mathbb E[\mathbf 1_A\mid\mathcal G].
$$

## 例子

**给定事件与给定信息.** 仍然只问点数是否超过 3。怎样根据回答算出掷出偶数的概率？记 $A=\{X\text{ 为偶数}\}$，$B=\{X\le 3\}$。凭回答能判定的事件组成 σ-代数

$$
\mathcal G=\sigma(B)=\{\varnothing,B,B^c,\Omega\}.
$$

这次把每个点数换成相应的指示函数值 $\mathbf 1_A$，再分组取平均。

![点数 1、2、3 的平均数为 2，对应的指示函数值 0、1、0 的平均数为三分之一。点数 4、5、6 的平均数为 5，对应的指示函数值 1、0、1 的平均数为三分之二。](#fig-1)
*着色的列对应偶数。每组里的三种点数等可能，所以第二行中 1 所占的比例就是这一组里掷出偶数的概率。*

已知 $B$ 发生，只需看第一组，得到一个数 $P(A\mid B)=1/3$。如果要根据 $B$ 是否发生分别作答，就要算出每一组里掷出偶数的概率。这样得到的是随机变量

$$
P(A\mid\sigma(B))=
\begin{cases}
1/3,&X\le 3,\\
2/3,&X>3
\end{cases}.
$$

一般地，$P(A\mid\sigma(B))$ 是 $\sigma(B)$-可测的，因而在 $B$ 上取常数 $c$。在 $B$ 上用定义中的积分等式，得到 $cP(B)=P(A\cap B)$。若 $P(B)>0$，就有

$$
c=P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$

**可测性与积分条件.** 用实际点数 $X$ 本身作预测，各组上的积分当然都不变。可是听到“没有”还分不清 $1,2,3$，所以单凭回答无法确定 $X$，即 $X$ 不是 $\mathcal G$-可测的。

反过来，无论听到什么都报 $3.5$，这个常数是 $\mathcal G$-可测的，总体平均也对。但在 $B$ 上，它的积分是 $3.5/2=1.75$，与点数在这一组上的积分 $1$ 不同。

## 性质

**存在性与唯一性.** 在 $(\Omega,\mathcal G)$ 上定义有限符号测度

$$
\nu(B)=\int_B X\,\mathrm dP,\qquad B\in\mathcal G.
$$

若 $P(B)=0$，就有 $\nu(B)=0$。因此 $\nu$ 关于限制测度 $P|_{\mathcal G}$ 绝对连续。由 [[radon-nikodym-and-lebesgue-decomposition|Radon–Nikodym 定理]]，存在可积的 $\mathcal G$-可测导数

$$
Y=\frac{\mathrm d\nu}{\mathrm d(P|_{\mathcal G})}.
$$

导数的积分等式正是定义中的要求。任意两个这样的导数几乎必然相等，称为同一条件期望的不同版本。下文随机变量之间的等式与不等式都按几乎必然的意义理解。

**塔性质.** 假如连点数是否超过 3 也不知道，就要把刚才两组的平均数按各组出现的概率再平均一次，得到

$$
\tfrac12\cdot2+\tfrac12\cdot5=3.5=\mathbb E[X].
$$

一般地，若 $\mathcal H\subseteq\mathcal G$ 是两个子 σ-代数，就有

$$
\mathbb E[\mathbb E[X\mid\mathcal G]\mid\mathcal H]
=\mathbb E[X\mid\mathcal H].
$$

事实上，令 $Y=\mathbb E[X\mid\mathcal G]$，$Z=\mathbb E[Y\mid\mathcal H]$。每个 $B\in\mathcal H$ 也属于 $\mathcal G$，所以

$$
\int_B Z\,\mathrm dP=\int_B Y\,\mathrm dP=\int_B X\,\mathrm dP.
$$

又因 $Z$ 是 $\mathcal H$-可测的，结论由唯一性得到。取 $\mathcal H=\{\varnothing,\Omega\}$，就得到全期望公式 $\mathbb E[Y]=\mathbb E[X]$。

**均方误差最小的预测.** 回到掷骰子的例子。仍然只知道点数是否超过 3，若把两组的预测值 $2$ 和 $5$ 换成别的数，能使均方误差更小吗？

只用 $\mathcal G$ 中的信息作出的平方可积预测构成 $L^2(\mathcal F)$ 的闭子空间 $L^2(\mathcal G)$。若 $X$ [[lp-spaces|平方可积]]，由条件 Jensen 不等式，$Y=\mathbb E[X\mid\mathcal G]$ 也在这个子空间中。要看它与其他预测有何不同，可以把定义中的积分等式写成

$$
\mathbb E[(X-Y)\mathbf 1_B]=0,\quad B\in\mathcal G.
$$

这说明预测误差 $X-Y$ 与每个这样的指示函数正交。由于这些指示函数的线性组合在 $L^2(\mathcal G)$ 中稠密，$X-Y$ 就与整个子空间正交。因此 $Y$ 是 $X$ 在这个子空间上的**正交投影**。图中的 $Z$ 表示利用同样信息作出的另一个平方可积预测。

![水平线表示可用的平方可积预测。X 到水平线的垂足为条件期望 Y，点 Z 与 Y 都在这条线上。](#fig-2)
*线段 $XY$ 和 $XZ$ 的长度平方分别是用 $Y$ 和 $Z$ 预测 $X$ 的均方误差。改用 $Z$ 多出的均方误差，正是底边 $YZ$ 的长度平方。*

因为 $Y-Z$ 也在 $L^2(\mathcal G)$ 中，所以它与 $X-Y$ 正交。由勾股定理得

$$
\begin{aligned}
\mathbb E[(X-Z)^2]&=\mathbb E[(X-Y)^2]\\
&\quad+\mathbb E[(Y-Z)^2].
\end{aligned}
$$

所以 $Z$ 的均方误差最小，当且仅当 $Z=Y$ 几乎必然成立。以骰子为例，两组都报 $3.5$，无论在哪组都与组内平均数相差 $1.5$，均方误差就比按组报 $2$ 和 $5$ 多 $1.5^2=2.25$。

## 关联

**随时间获得的信息.** 设[[filtration-and-stopping-time|滤流]]（也称滤过）$(\mathcal F_t)_{t\ge 0}$ 记录截至各时刻所掌握的信息。对 $0\le s<t$，要用 $\mathcal F_s$ 预测实值过程 $X$ 在 $t$ 时的取值，[[martingale|鞅]]和 [[markov-process|Markov 过程]]给出两种不同的结论。

若 $X$ 是关于这一滤流的鞅，未来值的条件均值就是当前值，

$$
\mathbb E[X_t\mid\mathcal F_s]=X_s.
$$

若 $X$ 是关于这一滤流的 Markov 过程，则给定当前状态就已足够预测未来状态的分布。对每个 Borel 集 $D$，

$$
P(X_t\in D\mid\mathcal F_s)=P(X_t\in D\mid X_s).
$$

**二元期权.** 把骰子例子中“掷出偶数”换成到期日 $T$ 能判定的事件 $A\in\mathcal F_T$。若 $A$ 发生就支付固定金额 $C>0$，否则不付，这份[[binary-option|二元期权]]的支付就是 $C\mathbf 1_A$。

以现金账户 $B_t>0$ 为计价单位，记相应的风险中性测度为 $Q$，期权价格为 $V_t$。若 $V_t/B_t$ 在 $[0,T]$ 上是 $Q$-鞅，则对 $0\le t\le T$ 有

$$
\frac{V_t}{B_t}=\mathbb E_Q\!\left[
\frac{C\mathbf 1_A}{B_T}\mid\mathcal F_t\right].
$$

把两边乘以 $B_t$。由于 $B_t$ 在时刻 $t$ 已知，只要从 $T$ 贴现到 $t$ 的支付 $C(B_t/B_T)\mathbf 1_A$ 在 $Q$ 下可积，就可以把 $B_t$ 移入条件期望，得到

$$
V_t=C\,\mathbb E_Q\!\left[
\frac{B_t}{B_T}\mathbf 1_A\mid\mathcal F_t\right].
$$

若在时刻 $t$ 已知整个贴现因子 $B_t/B_T$，例如利率是确定的，就可以将它提出条件期望，得到

$$
V_t=C\,\frac{B_t}{B_T}\,Q(A\mid\mathcal F_t).
$$

若贴现因子还取决于未来不确定的利率，一般就要把它与支付相乘后再取条件期望。

## 补充

### 已知因子和条件 Jensen 不等式

设 $X$ 可积，$Y=\mathbb E[X\mid\mathcal G]$。由积分的线性性和条件期望的唯一性可知，条件期望是线性的。若 $X\ge0$，则在事件 $\{Y<0\}\in\mathcal G$ 上，$Y$ 的积分等于 $X$ 的积分，因而非负。这只有在该事件的概率为零时才可能，所以 $Y\ge0$ 几乎必然成立。对两个可积随机变量的差应用这一结论，就得到单调性。

**独立性.** 若 $X$ 与 $\mathcal G$ 独立，则对每个 $B\in\mathcal G$，

$$
\int_B X\,\mathrm dP=P(B)\mathbb E[X].
$$

所以常数 $\mathbb E[X]$ 就是 $Y$ 的一个版本。

**提出已知因子.** 设实值随机变量 $Z$ 是 $\mathcal G$-可测的，且 $ZX$ 可积。则

$$
\mathbb E[ZX\mid\mathcal G]=ZY.
$$

若 $Z=\mathbf 1_A$，其中 $A\in\mathcal G$，只需在定义中把 $B$ 换成 $A\cap B$。由线性性，等式对简单函数 $Z$ 也成立。

当 $X,Z\ge0$ 时，$Y$ 也非负。取一列非负的 $\mathcal G$-可测简单函数 $Z_n\uparrow Z$。对每个 $B\in\mathcal G$，由单调收敛定理，

$$
\begin{aligned}
\int_B ZY\,\mathrm dP
&=\lim_n\int_B Z_nY\,\mathrm dP\\
&=\lim_n\int_B Z_nX\,\mathrm dP\\
&=\int_B ZX\,\mathrm dP.
\end{aligned}
$$

取 $B=\Omega$ 可见 $ZY$ 可积。一般情形把 $X,Z$ 各自分成正部和负部。所得四个非负乘积都不超过 $|ZX|$，故可分别应用上述结果，再按符号相加。

**条件 Jensen 不等式.** 设 $\varphi\colon\mathbb R\to\mathbb R$ 为凸函数，$\varphi(X)$ 可积。则

$$
\varphi(Y)\le\mathbb E[\varphi(X)\mid\mathcal G].
$$

在每个有理点取 $\varphi$ 的一条支撑直线，依次记作 $\ell_1,\ell_2,\ldots$。这些直线的上确界是有限凸函数，在有理点上与 $\varphi$ 一致，由连续性知处处相等。由条件期望的线性性和单调性，

$$
\ell_n(Y)=\mathbb E[\ell_n(X)\mid\mathcal G]
\le\mathbb E[\varphi(X)\mid\mathcal G].
$$

因为直线只有可数条，所有这些不等式在同一个概率为 1 的事件上成立。对左侧取上确界就得到所求的不等式。此时 $\varphi(Y)$ 介于可积的下界 $\ell_1(Y)$ 和右侧的可积随机变量之间，所以它也可积。

对 $1\le p<\infty$ 和 $X\in L^p$，取 $\varphi(x)=|x|^p$ 再取期望，得到 $\|Y\|_p\le\|X\|_p$。当 $p=\infty$ 时，对 $-\|X\|_\infty\le X\le\|X\|_\infty$ 用单调性即可。

### 正交投影与线性预测

若 $X\in L^2$，由条件 Jensen 不等式，$Y=\mathbb E[X\mid\mathcal G]$ 也平方可积。$L^2(\mathcal G)$ 本身完备，嵌入 $L^2(\mathcal F)$ 时范数不变，因而是闭子空间。

定义给出 $X-Y$ 与每个 $\mathcal G$-可测的指示函数正交，由线性性知它与每个 $\mathcal G$-可测简单函数正交。对任意 $Z\in L^2(\mathcal G)$，取这样的简单函数 $Z_n$ 在 $L^2$ 中逼近 $Z$。由 Cauchy–Schwarz 不等式，

$$
\begin{aligned}
|\mathbb E[(X-Y)Z]|
&=|\mathbb E[(X-Y)(Z-Z_n)]|\\
&\le \|X-Y\|_2\|Z-Z_n\|_2\to0.
\end{aligned}
$$

反过来，在正交关系中取 $Z=\mathbf 1_B$ 就得到定义中的积分等式。

**带截距的线性回归.** 若只观察到平方可积的实随机变量 $U$，就取 $\mathcal G=\sigma(U)$。由 [[measurable-function|Doob–Dynkin 引理]]，$L^2(\mathcal G)$ 恰由所有平方可积的 $g(U)$ 组成，其中 $g$ 是 Borel 函数。若只考虑形如 $a+bU$ 的预测，且 $\operatorname{Var}(U)>0$，则均方误差最小的预测为

$$
\begin{aligned}
L&=\mathbb E[X]+b(U-\mathbb E[U]),\\
b&=\frac{\operatorname{Cov}(X,U)}{\operatorname{Var}(U)}.
\end{aligned}
$$

代入可验，残差 $R=X-L$ 的均值为零，且 $\operatorname{Cov}(R,U)=0$。于是 $R$ 与 $1,U$ 张成的子空间正交，$L$ 就是 $X$ 在这个子空间上的正交投影。若 $X,U$ 联合正态，$R,U$ 也联合正态，此时不相关就能推出独立。因此 $\mathbb E[R\mid U]=0$，从而 $\mathbb E[X\mid U]=L$。

一般情况下，最佳线性预测未必等于条件期望。例如，让 $U$ 以相同的概率取 $-1,0,1$，令 $X=U^2$。由于 $\mathbb E[U]=\mathbb E[U^3]=0$，回归直线的斜率为零，截距为 $\mathbb E[U^2]=2/3$。但知道 $U$ 就知道 $X$，所以 $\mathbb E[X\mid U]=U^2$，预测误差为零。

### 连续观测与正则条件分布

**条件密度.** 设实随机变量 $X,U$ 有联合密度 $f(x,u)$，$h\colon\mathbb R\to\mathbb R$ 为 Borel 函数，且 $h(X)$ 可积。对每个 $u$ 都有 $P(U=u)=0$，因此不能用事件概率相除。怎样检验候选函数 $g(U)$ 是不是 $\mathbb E[h(X)\mid U]$？

取非负 Borel 版本的密度。记 $U$ 的边缘密度为 $m$，令

$$
\begin{aligned}
m(u)&=\int_{\mathbb R} f(x,u)\,\mathrm dx,\\
g(u)&=\frac{\int_{\mathbb R}h(x)f(x,u)\,\mathrm dx}{m(u)}.
\end{aligned}
$$

第二式只用于 $0<m(u)<\infty$ 且分子绝对收敛的情形。在其余点取 $g(u)=0$。对 $h$ 的正部和负部分别用 Tonelli 定理，可知 $g$ 是 Borel 可测的。由 $h(X)$ 的可积性，例外点组成的集合在 $U$ 的分布下为零测集，且 $\mathbb E|g(U)|\le\mathbb E|h(X)|$。

$\sigma(U)$ 中的每个事件都形如 $\{U\in D\}$，其中 $D$ 是 Borel 集。由 Fubini 定理，

$$
\begin{aligned}
\int_{\{U\in D\}}g(U)\,\mathrm dP
&=\int_D g(u)m(u)\,\mathrm du\\
&=\int_D\int_{\mathbb R}h(x)f(x,u)\,\mathrm dx\,\mathrm du\\
&=\int_{\{U\in D\}}h(X)\,\mathrm dP.
\end{aligned}
$$

这就验证了定义中的等式。改动任意一个点上的 $g(u)$，上述积分都不变，因而条件期望本身不能指定每一点的函数值。

**正则条件分布.** 现在让 $h$ 取遍实轴上所有 Borel 集 $A$ 的指示函数。能否对每个 $u$ 都把这些条件概率放在一起，得到一个概率测度？当 $0<m(u)<\infty$ 时，$x\mapsto f(x,u)/m(u)$ 是概率密度。在上式中取 $h=\mathbf 1_A$，就得到

$$
K_u(A)=\int_A\frac{f(x,u)}{m(u)}\,\mathrm dx.
$$

在 $m(u)=0$ 或 $m(u)=\infty$ 的点上，若对每个 $A$ 都沿用上文取零的约定，就会有 $K_u(\mathbb R)=0$。为了让 $K_u$ 在这些点上也是概率测度，可以统一取 $K_u=\delta_0$，即把全部概率放在 $0$。这样对每个固定的 $A$，$K_U(A)$ 仍是 $P(X\in A\mid U)$ 的一个版本。

如果为每个 $A$ 分别选取版本，例外零测集可能随 $A$ 改变。不可数个零测集的并未必是零测集，所以分别选出的版本未必能给出概率测度。

上例中，给定观测值 $u$ 就得到概率测度 $K_u$。把实际观测值 $U(\omega)$ 代入，便可写成

$$
K(\omega,A)=K_{U(\omega)}(A).
$$

一般地，设随机元素 $X$ 取值于可测空间 $(E,\mathcal E)$。若对每个 $\omega$，$K(\omega,\cdot)$ 都是 $(E,\mathcal E)$ 上的概率测度，且对每个 $A\in\mathcal E$，$K(\cdot,A)$ 是 $\mathcal G$-可测的并满足

$$
K(\cdot,A)=P(X\in A\mid\mathcal G)\quad\text{a.s.},
$$

就称 $K$ 为 $X$ 关于 $\mathcal G$ 的**正则条件分布**。当 $(E,\mathcal E)$ 是标准 Borel 空间时，这样的 $K$ 总存在。若 $h$ 可测且 $h(X)$ 可积，则

$$
\mathbb E[h(X)\mid\mathcal G](\omega)
=\int_E h(x)\,K(\omega,\mathrm dx)
$$

对几乎所有 $\omega$ 成立。对指示函数，这正是 $K$ 的定义。先取有限线性组合，再用单调收敛定理处理非负函数，最后取正负部之差，就得到可积情形。

# conditional expectation

Someone rolls a fair six-sided die. You cannot see the result $X$, but you can ask whether it exceeds 3. How would you estimate $X$ from the answer?

If the answer is no, the possible outcomes are $1,2,3$, with mean $2$. If the answer is yes, they are $4,5,6$, with mean $5$. Choosing the corresponding group mean gives the random variable

$$
Y=\begin{cases}
2,&X\le 3,\\
5,&X>3
\end{cases}.
$$

This is the **conditional expectation** of $X$ given whether the roll exceeds 3.

Outcomes in the same group give the same answer, so $Y$ is constant within each group. Replacing $X$ by $Y$ preserves each group mean. Multiplying the mean by the probability of the group gives the integral over that group. For example, on $B=\{X\le 3\}$,

$$
\begin{aligned}
\int_B X\,\mathrm dP&=\frac{1+2+3}{6}=1,\\
\int_B Y\,\mathrm dP&=2P(B)=1.
\end{aligned}
$$

The integrals also agree on the other group, $B^c$. The answer alone tells us whether each of four events has occurred, namely $B$, $B^c$, their union $\Omega$ and the empty set. By additivity, the integrals of $X$ and $Y$ agree on all four.

The answer also determines $Y$. For instance, $Y\le 2$ exactly when the answer is no, so $\{Y\le 2\}=B$. Replace $2$ by any real number $a$ and $\{Y\le a\}$ is still one of the four events.

In general, a sub-σ-algebra $\mathcal G$ consists of the events whose occurrence we can determine from the available information. For each real number $a$, we want this information to tell us whether $Y\le a$. This is precisely the requirement that $Y$ be $\mathcal G$-measurable.

## Definition

Let $(\Omega,\mathcal F,P)$ be a probability space, $\mathcal G\subseteq\mathcal F$ a [[sigma-algebra-and-measurable-space|sub-σ-algebra]] and $X$ an integrable real-valued random variable. An integrable real-valued random variable $Y$ is a **conditional expectation** of $X$ given $\mathcal G$, written $\mathbb E[X\mid\mathcal G]$, if it is $\mathcal G$-measurable and satisfies

$$
\int_B Y\,\mathrm dP=\int_B X\,\mathrm dP
$$

for every $B\in\mathcal G$.

For a random variable $U$, write

$$
\mathbb E[X\mid U]=\mathbb E[X\mid\sigma(U)].
$$

Taking the conditional expectation of the indicator of an event $A\in\mathcal F$ defines its **conditional probability** given $\mathcal G$,

$$
P(A\mid\mathcal G)=\mathbb E[\mathbf 1_A\mid\mathcal G].
$$

## Examples

**Conditioning on an event or on a σ-algebra.** Suppose we again ask whether the roll exceeds 3. How can we use the answer to find the probability of an even roll? Let $A$ be the event that $X$ is even and let $B=\{X\le 3\}$. The events we can distinguish from the answer form the σ-algebra

$$
\mathcal G=\sigma(B)=\{\varnothing,B,B^c,\Omega\}.
$$

Replace each outcome by the corresponding value of $\mathbf 1_A$ and average within each group as before.

![The outcomes 1, 2, 3 have mean 2. The corresponding indicator values 0, 1, 0 have mean one third. For the outcomes 4, 5, 6 the mean is 5, and the indicator values 1, 0, 1 have mean two thirds.](#fig-1)
*Shaded columns mark even rolls. The three outcomes in each group are equally likely, so the fraction of ones in the second row is the probability of an even roll in that group.*

If we know that $B$ occurred, only the first group matters. We get a single number, $P(A\mid B)=1/3$. If we condition on whether $B$ occurred, we need the probability of an even roll in each group. The result is a random variable,

$$
P(A\mid\sigma(B))=
\begin{cases}
1/3,&X\le 3,\\
2/3,&X>3
\end{cases}.
$$

In general, $P(A\mid\sigma(B))$ is $\sigma(B)$-measurable, so it takes a constant value $c$ on $B$. Applying the defining identity on $B$ gives $cP(B)=P(A\cap B)$. If $P(B)>0$, then

$$
c=P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$

**Why both requirements matter.** Predicting $X$ by $X$ itself would preserve the integral over each group. But when the answer is no, we cannot tell which of $1,2,3$ came up. Thus $X$ is not $\mathcal G$-measurable.

Always reporting $3.5$ gives a $\mathcal G$-measurable prediction with the correct overall mean. Yet its integral over $B$ is $3.5/2=1.75$, whereas the integral of $X$ over $B$ is $1$.

## Properties

**Existence and uniqueness.** Define a finite signed measure on $(\Omega,\mathcal G)$ by

$$
\nu(B)=\int_B X\,\mathrm dP,\qquad B\in\mathcal G.
$$

If $P(B)=0$, then $\nu(B)=0$. Thus $\nu$ is absolutely continuous with respect to the restriction $P|_{\mathcal G}$. The [[radon-nikodym-and-lebesgue-decomposition|Radon–Nikodym theorem]] gives an integrable $\mathcal G$-measurable derivative

$$
Y=\frac{\mathrm d\nu}{\mathrm d(P|_{\mathcal G})}.
$$

The integral identity for this derivative is precisely the one in the definition. Any two such derivatives agree almost surely and are called versions of the same conditional expectation. Equalities and inequalities between random variables below hold almost surely.

**Tower property.** Suppose you did not hear the answer after all. Average the two predictions again, weighting each by its group probability, to obtain

$$
\tfrac12\cdot2+\tfrac12\cdot5=3.5=\mathbb E[X].
$$

More generally, for two sub-σ-algebras $\mathcal H\subseteq\mathcal G$,

$$
\mathbb E[\mathbb E[X\mid\mathcal G]\mid\mathcal H]
=\mathbb E[X\mid\mathcal H].
$$

Indeed, let $Y=\mathbb E[X\mid\mathcal G]$ and $Z=\mathbb E[Y\mid\mathcal H]$. Every $B\in\mathcal H$ also belongs to $\mathcal G$, so

$$
\int_B Z\,\mathrm dP=\int_B Y\,\mathrm dP=\int_B X\,\mathrm dP.
$$

Since $Z$ is $\mathcal H$-measurable, uniqueness gives the result. Taking $\mathcal H=\{\varnothing,\Omega\}$ gives the law of total expectation, $\mathbb E[Y]=\mathbb E[X]$.

**Minimum mean squared error.** Suppose again that we know whether the roll exceeds 3. Could we reduce the mean squared error by choosing a different pair of predictions?

The square-integrable predictors based on $\mathcal G$ form a closed subspace $L^2(\mathcal G)$ of $L^2(\mathcal F)$. If $X$ is [[lp-spaces|square-integrable]], the conditional form of Jensen's inequality shows that $Y=\mathbb E[X\mid\mathcal G]$ belongs to this subspace. What distinguishes $Y$ from the other predictors? The defining identity gives

$$
\mathbb E[(X-Y)\mathbf 1_B]=0,\quad B\in\mathcal G.
$$

Thus the prediction error $X-Y$ is orthogonal to each of these indicators. Since their linear combinations are dense in $L^2(\mathcal G)$, the error is orthogonal to the entire subspace. It follows that $Y$ is the **orthogonal projection** of $X$ onto this subspace. The point $Z$ below represents another square-integrable predictor based on the same information.

![The horizontal line represents the available square-integrable predictors. The perpendicular from X meets it at the conditional expectation Y. Both Y and Z lie on this line.](#fig-2)
*The squared lengths of $XY$ and $XZ$ give the mean squared errors of $Y$ and $Z$, respectively. The squared length of $YZ$ gives the increase in mean squared error when we switch to $Z$.*

Since $Y-Z$ belongs to $L^2(\mathcal G)$, it is orthogonal to $X-Y$. The Pythagorean theorem gives

$$
\begin{aligned}
\mathbb E[(X-Z)^2]&=\mathbb E[(X-Y)^2]\\
&\quad+\mathbb E[(Y-Z)^2].
\end{aligned}
$$

Thus $Z$ minimizes the mean squared error if and only if $Z=Y$ almost surely. In the die example, the constant prediction $3.5$ differs from each group mean by $1.5$. Its mean squared error therefore exceeds that of the group means by $1.5^2=2.25$.

## Connections

**Information over time.** Let $(\mathcal F_t)_{t\ge 0}$ be a [[filtration-and-stopping-time|filtration]], with $\mathcal F_t$ representing the information available by time $t$. For a real-valued process $X$ and $0\le s<t$, what does $\mathcal F_s$ tell us about $X_t$?

For a [[martingale]] with respect to this filtration, the conditional mean of the future value is the current value,

$$
\mathbb E[X_t\mid\mathcal F_s]=X_s.
$$

For a [[markov-process|Markov process]] with respect to the filtration, the current state suffices to determine the conditional distribution of the future state. For every Borel set $D$,

$$
P(X_t\in D\mid\mathcal F_s)=P(X_t\in D\mid X_s).
$$

**Binary options.** Replace the event of an even roll by an event $A\in\mathcal F_T$ observable by expiry $T$. A cash-or-nothing [[binary-option|binary option]] that pays a fixed amount $C>0$ if $A$ occurs and zero otherwise has payoff $C\mathbf 1_A$.

Take the cash account $B_t>0$ as numeraire and let $Q$ be the associated risk-neutral measure. Write $V_t$ for the option price. If $V_t/B_t$ is a $Q$-martingale on $[0,T]$, then for $0\le t\le T$,

$$
\frac{V_t}{B_t}=\mathbb E_Q\!\left[
\frac{C\mathbf 1_A}{B_T}\mid\mathcal F_t\right].
$$

Multiply both sides by $B_t$. Since $B_t$ is known at time $t$, we can move it inside the conditional expectation provided the payoff discounted from $T$ to $t$, $C(B_t/B_T)\mathbf 1_A$, is integrable under $Q$. This gives

$$
V_t=C\,\mathbb E_Q\!\left[
\frac{B_t}{B_T}\mathbf 1_A\mid\mathcal F_t\right].
$$

If the entire discount factor $B_t/B_T$ is known at time $t$, as it is when interest rates are deterministic, we can take it outside the conditional expectation. Then

$$
V_t=C\,\frac{B_t}{B_T}\,Q(A\mid\mathcal F_t).
$$

If the discount factor depends on uncertain future rates, we generally have to keep it inside the conditional expectation along with the payoff.

## Supplements

### Known factors and conditional Jensen's inequality

Let $X$ be integrable and set $Y=\mathbb E[X\mid\mathcal G]$. Linearity of the integral and uniqueness imply that conditional expectation is linear. Suppose $X\ge0$. On the event $\{Y<0\}\in\mathcal G$, the integral of $Y$ equals that of $X$ and is therefore nonnegative. This is possible only if the event has probability zero, so $Y\ge0$ almost surely. Applying this result to the difference of two integrable random variables gives monotonicity.

**Independence.** If $X$ is independent of $\mathcal G$, then for every $B\in\mathcal G$,

$$
\int_B X\,\mathrm dP=P(B)\mathbb E[X].
$$

Thus the constant $\mathbb E[X]$ is a version of $Y$.

**Taking out a known factor.** If a real random variable $Z$ is $\mathcal G$-measurable and $ZX$ is integrable, then

$$
\mathbb E[ZX\mid\mathcal G]=ZY.
$$

For $Z=\mathbf 1_A$ with $A\in\mathcal G$, replace $B$ by $A\cap B$ in the definition. Linearity extends the result to simple functions $Z$.

If $X,Z\ge0$, then $Y\ge0$ as well. Choose nonnegative $\mathcal G$-measurable simple functions $Z_n\uparrow Z$. For every $B\in\mathcal G$, monotone convergence gives

$$
\begin{aligned}
\int_B ZY\,\mathrm dP
&=\lim_n\int_B Z_nY\,\mathrm dP\\
&=\lim_n\int_B Z_nX\,\mathrm dP\\
&=\int_B ZX\,\mathrm dP.
\end{aligned}
$$

Taking $B=\Omega$ shows that $ZY$ is integrable. In general, decompose both $X$ and $Z$ into positive and negative parts. Each of the four nonnegative products is bounded by $|ZX|$, so we can apply the result to each and combine them with the appropriate signs.

**Conditional Jensen's inequality.** If $\varphi\colon\mathbb R\to\mathbb R$ is convex and $\varphi(X)$ is integrable, then

$$
\varphi(Y)\le\mathbb E[\varphi(X)\mid\mathcal G].
$$

Choose a supporting line to $\varphi$ at each rational point and enumerate these lines as $\ell_1,\ell_2,\ldots$. Their supremum is a finite convex function that agrees with $\varphi$ on the rationals and hence everywhere by continuity. Linearity and monotonicity give

$$
\ell_n(Y)=\mathbb E[\ell_n(X)\mid\mathcal G]
\le\mathbb E[\varphi(X)\mid\mathcal G].
$$

There are only countably many lines, so these inequalities all hold on a single event of probability one. Taking the supremum on the left proves the claim. The integrable lower bound $\ell_1(Y)$ and the integrable upper bound on the right show that $\varphi(Y)$ is integrable.

For $1\le p<\infty$ and $X\in L^p$, put $\varphi(x)=|x|^p$ and take expectations to obtain $\|Y\|_p\le\|X\|_p$. For $p=\infty$ apply monotonicity to $-\|X\|_\infty\le X\le\|X\|_\infty$.

### Orthogonal projection and linear prediction

For $X\in L^2$, the conditional form of Jensen's inequality gives $Y=\mathbb E[X\mid\mathcal G]\in L^2$. The space $L^2(\mathcal G)$ is complete and embeds isometrically in $L^2(\mathcal F)$, so its image is closed.

The defining identity makes $X-Y$ orthogonal to every $\mathcal G$-measurable indicator and hence to every $\mathcal G$-measurable simple function. Given $Z\in L^2(\mathcal G)$, choose such simple functions $Z_n$ converging to $Z$ in $L^2$. By Cauchy–Schwarz,

$$
\begin{aligned}
|\mathbb E[(X-Y)Z]|
&=|\mathbb E[(X-Y)(Z-Z_n)]|\\
&\le \|X-Y\|_2\|Z-Z_n\|_2\to0.
\end{aligned}
$$

Conversely, taking $Z=\mathbf 1_B$ in the orthogonality condition recovers the integral identity.

**Linear regression with an intercept.** Suppose we observe only a square-integrable real random variable $U$, so $\mathcal G=\sigma(U)$. By the [[measurable-function|Doob–Dynkin lemma]], $L^2(\mathcal G)$ consists of the square-integrable random variables $g(U)$ with $g$ Borel measurable. What if we restrict the predictors to the form $a+bU$? For $\operatorname{Var}(U)>0$, the affine predictor with the smallest mean squared error is

$$
\begin{aligned}
L&=\mathbb E[X]+b(U-\mathbb E[U]),\\
b&=\frac{\operatorname{Cov}(X,U)}{\operatorname{Var}(U)}.
\end{aligned}
$$

Substitution gives $\mathbb E[R]=0$ and $\operatorname{Cov}(R,U)=0$ for the residual $R=X-L$. Thus $R$ is orthogonal to the span of $1$ and $U$, so $L$ is the orthogonal projection of $X$ onto this subspace. If $X$ and $U$ are jointly Gaussian, so are $R$ and $U$, and zero covariance implies independence. Hence $\mathbb E[R\mid U]=0$, giving $\mathbb E[X\mid U]=L$.

In general the best affine predictor need not equal the conditional expectation. For example, let $U$ take the values $-1,0,1$ with equal probabilities and set $X=U^2$. Since $\mathbb E[U]=\mathbb E[U^3]=0$, the regression line has slope zero and intercept $\mathbb E[U^2]=2/3$. Yet $U$ determines $X$ exactly, so $\mathbb E[X\mid U]=U^2$ predicts $X$ without error.

### Continuous observations and regular conditional distributions

**Conditional density.** Suppose real random variables $X,U$ have joint density $f(x,u)$ and $h\colon\mathbb R\to\mathbb R$ is a Borel function with $h(X)$ integrable. Since $P(U=u)=0$ for every $u$, we cannot divide by the probability of observing $u$. How can we check that a candidate $g(U)$ is a version of $\mathbb E[h(X)\mid U]$?

Take a nonnegative Borel version of the density. Write $m$ for the marginal density of $U$ and set

$$
\begin{aligned}
m(u)&=\int_{\mathbb R} f(x,u)\,\mathrm dx,\\
g(u)&=\frac{\int_{\mathbb R}h(x)f(x,u)\,\mathrm dx}{m(u)}.
\end{aligned}
$$

Use the second formula where $0<m(u)<\infty$ and the numerator is absolutely convergent. Set $g(u)=0$ elsewhere. Applying Tonelli's theorem separately to the positive and negative parts of $h$ shows that $g$ is Borel measurable. Since $h(X)$ is integrable, the exceptional set has measure zero under the law of $U$, and $\mathbb E|g(U)|\le\mathbb E|h(X)|$.

Every event in $\sigma(U)$ has the form $\{U\in D\}$ for a Borel set $D$. Fubini's theorem gives

$$
\begin{aligned}
\int_{\{U\in D\}}g(U)\,\mathrm dP
&=\int_D g(u)m(u)\,\mathrm du\\
&=\int_D\int_{\mathbb R}h(x)f(x,u)\,\mathrm dx\,\mathrm du\\
&=\int_{\{U\in D\}}h(X)\,\mathrm dP.
\end{aligned}
$$

This verifies the defining identity. Changing $g$ at any single point leaves all these integrals unchanged, so the conditional expectation alone does not specify every pointwise value.

**Regular conditional distributions.** Now take $h=\mathbf 1_A$ for every Borel set $A\subseteq\mathbb R$. Can we choose the conditional probabilities so that for each $u$ they define a probability measure? When $0<m(u)<\infty$, the function $x\mapsto f(x,u)/m(u)$ is a probability density. The formula for $g$ gives

$$
K_u(A)=\int_A\frac{f(x,u)}{m(u)}\,\mathrm dx.
$$

If $m(u)=0$ or $m(u)=\infty$, setting every value to zero as we did for a single $g$ would give $K_u(\mathbb R)=0$. To obtain a probability measure at these points as well, we can set $K_u=\delta_0$, the point mass at $0$. For each fixed $A$, $K_U(A)$ is still a version of $P(X\in A\mid U)$.

If we chose a version separately for each $A$, the exceptional null set could vary with $A$. An uncountable union of null sets need not be null, so these choices might fail to define a probability measure.

In the density example, each observation $u$ gives a probability measure $K_u$. Substituting the observed value $U(\omega)$ gives

$$
K(\omega,A)=K_{U(\omega)}(A).
$$

In general, let $X$ be a random element of a measurable space $(E,\mathcal E)$. A **regular conditional distribution** of $X$ given $\mathcal G$ is a kernel $K$ such that $K(\omega,\cdot)$ is a probability measure on $(E,\mathcal E)$ for every $\omega$, while for every $A\in\mathcal E$, $K(\cdot,A)$ is $\mathcal G$-measurable and satisfies

$$
K(\cdot,A)=P(X\in A\mid\mathcal G)\quad\text{a.s.}
$$

Such a kernel exists whenever $(E,\mathcal E)$ is a standard Borel space. For measurable $h$ with $h(X)$ integrable,

$$
\mathbb E[h(X)\mid\mathcal G](\omega)
=\int_E h(x)\,K(\omega,\mathrm dx)
$$

for almost every $\omega$. This holds by definition for indicators. Take finite linear combinations, use monotone convergence for nonnegative functions and finally subtract the negative part from the positive part to obtain the integrable case.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth,line cap=round,font=\large]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node at (.58,4.32) {已知};
  \node at (4.12,4.32) {组内取值};
  \node at (7.39,4.32) {平均};
  \draw[black!42] (-.21,3.88)--(8.12,3.88);
  \draw[black!25] (-.21,1.68)--(8.12,1.68);
  \foreach \y/\evt/\a/\b/\c/\d/\e/\f/\mn/\pr in {
   3.28/{X\le3}/1/2/3/0/1/0/2/1,
   1.09/{X>3}/4/5/6/1/0/1/5/2}{
    \node at (.58,{\y-.46}) {$\evt$};
    \node at (2.20,\y) {$X$};
    \node at (2.20,{\y-.92}) {$\mathbf 1_A$};
    \foreach \x/\v/\w in {3.34/\a/\d,4.38/\b/\e,5.42/\c/\f}{
      \ifnum\w=1
        \fill[rust!10,rounded corners=3pt] ({\x-.31},{\y+.33}) rectangle ({\x+.31},{\y-1.25});
        \node[text=rust] at (\x,\y) {$\v$};
        \node[text=rust] at (\x,{\y-.92}) {$\w$};
      \else
        \node at (\x,\y) {$\v$};
        \node at (\x,{\y-.92}) {$\w$};
      \fi
    }
    \draw[->,thick,sea] (6.00,\y)--(6.85,\y);
    \draw[->,thick,sea] (6.00,{\y-.92})--(6.85,{\y-.92});
    \node[text=sea] at (7.39,\y) {$\mn$};
    \node[text=sea] at (7.39,{\y-.92}) {$\pr/3$};
  }
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth,line cap=round,font=\large]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node at (.58,4.32) {Given};
  \node at (4.12,4.32) {Values};
  \node at (7.39,4.32) {Mean};
  \draw[black!42] (-.21,3.88)--(8.12,3.88);
  \draw[black!25] (-.21,1.68)--(8.12,1.68);
  \foreach \y/\evt/\a/\b/\c/\d/\e/\f/\mn/\pr in {
   3.28/{X\le3}/1/2/3/0/1/0/2/1,
   1.09/{X>3}/4/5/6/1/0/1/5/2}{
    \node at (.58,{\y-.46}) {$\evt$};
    \node at (2.20,\y) {$X$};
    \node at (2.20,{\y-.92}) {$\mathbf 1_A$};
    \foreach \x/\v/\w in {3.34/\a/\d,4.38/\b/\e,5.42/\c/\f}{
      \ifnum\w=1
        \fill[rust!10,rounded corners=3pt] ({\x-.31},{\y+.33}) rectangle ({\x+.31},{\y-1.25});
        \node[text=rust] at (\x,\y) {$\v$};
        \node[text=rust] at (\x,{\y-.92}) {$\w$};
      \else
        \node at (\x,\y) {$\v$};
        \node at (\x,{\y-.92}) {$\w$};
      \fi
    }
    \draw[->,thick,sea] (6.00,\y)--(6.85,\y);
    \draw[->,thick,sea] (6.00,{\y-.92})--(6.85,{\y-.92});
    \node[text=sea] at (7.39,\y) {$\mn$};
    \node[text=sea] at (7.39,{\y-.92}) {$\pr/3$};
  }
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzpicture}[>=Stealth,line join=round,line cap=round,font=\large]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \draw[black!58,thick] (-.35,0)--(7.82,0);
  \node[anchor=west] at (-.34,.44) {$L^2(\mathcal G)$};
  \draw[sea,line width=1.20pt] (2.43,3.34)--(2.43,0);
  \draw[sea,thick] (2.43,.28)--(2.71,.28)--(2.71,0);
  \draw[sea,thick] (2.43,0)--(6.82,0);
  \draw[rust,dashed,thick] (2.43,3.34)--(6.82,0);
  \fill (2.43,3.34) circle (2pt) node[above=2pt] {$X$};
  \fill[sea] (2.43,0) circle (2pt) node[below=4pt,text=sea] {$Y=\mathbb E[X\mid\mathcal G]$};
  \fill[rust] (6.82,0) circle (2pt) node[below=4pt,text=rust] {$Z$};
  \node[anchor=east,text=sea] at (2.21,1.73) {$X-Y$};
  \node[text=rust] at (5.79,1.84) {$X-Z$};
  \node[text=sea] at (4.5,.39) {$Y-Z$};
\end{tikzpicture}
```

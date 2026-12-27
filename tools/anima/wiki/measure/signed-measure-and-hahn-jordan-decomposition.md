+++
order = 9
catalog_order = 471
related = ["sigma-algebra-and-measurable-space", "measure-and-caratheodory-extension", "lebesgue-integral", "convergence-theorems-of-integration", "radon-nikodym-and-lebesgue-decomposition", "lp-spaces"]
keywords = [
  "符号测度", "有限符号测度", "signed measure", "finite signed measure",
  "Hahn 分解", "Jordan 分解", "Hahn decomposition", "Jordan decomposition",
  "正集", "负集", "正变差", "负变差",
  "全变差测度", "全变差范数", "全变差距离", "total variation measure",
  "total variation norm", "total variation distance", "TV distance",
  "Riesz–Markov–Kakutani 表示定理", "Riesz–Markov–Kakutani representation theorem",
]
passages = [
  { url = "/learning/stochastic.pdf#page=28", order = 90 },
  { url = "/learning/stochastic.pdf#page=29", order = 91 },
  { url = "/learning/stochastic.pdf#page=30", order = 91 },
  { url = "/learning/stochastic.pdf#page=31", order = 91 },
  { url = "/learning/stochastic.pdf#page=32", order = 92 },
  { url = "/learning/stochastic.pdf#page=33", order = 92 },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=28"
zh = "随机过程与金融市场 PDF · 定义 1.44（符号测度）"
en = "Stochastic Processes and Financial Markets PDF · Definition 1.44 (signed measures)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=29"
zh = "随机过程与金融市场 PDF · 定义 1.45、定理 1.46（正集、负集与 Hahn 分解）"
en = "Stochastic Processes and Financial Markets PDF · Definition 1.45 and Theorem 1.46 (positive and negative sets, Hahn decomposition)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=30"
zh = "随机过程与金融市场 PDF · 定理 1.46 的证明、定理 1.48（Jordan 分解）"
en = "Stochastic Processes and Financial Markets PDF · Proof of Theorem 1.46 and Theorem 1.48 (Jordan decomposition)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=31"
zh = "随机过程与金融市场 PDF · 定义 1.49、1.50（全变差测度、图例与互相奇异）"
en = "Stochastic Processes and Financial Markets PDF · Definitions 1.49 and 1.50 (total variation, the illustrated example and mutual singularity)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=32"
zh = "随机过程与金融市场 PDF · 定理 1.51（候选密度与逐点最大值）"
en = "Stochastic Processes and Financial Markets PDF · Theorem 1.51 (candidate densities and pointwise maxima)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=33"
zh = "随机过程与金融市场 PDF · 定理 1.51 的证明（剩余测度与正集）"
en = "Stochastic Processes and Financial Markets PDF · Proof of Theorem 1.51 (residual measure and a positive set)"

[[references]]
author = "Scott Sheffield"
title = "18.175, Lecture 12. DeMoivre-Laplace and weak convergence"
url = "https://math.mit.edu/~sheffield/175/Lecture12.pdf"
lang = "en"
locators = [{ locator = "Total variation norm", page = 33 }]

[[references]]
author = "Lyudmila Turowska"
title = "Functional Analysis"
url = "https://www.math.chalmers.se/Math/Grundutb/GU/MMA120/A15/fa_notes_chalmers.pdf"
lang = "en"
locators = [{ locator = "Theorem 16.4", page = 90 }]
+++

# 符号测度与 Hahn–Jordan 分解

设 $P,Q$ 是同一可测空间 $(X,\mathcal F)$ 上的两个概率测度。同一事件 $A$ 在这两个测度下的概率可能不同，记两者之差为

$$
\nu(A)=P(A)-Q(A).
$$

如果 $A$ 在 $P$ 下更容易发生，它的补集在 $Q$ 下就更容易发生。事实上，$\nu(A^c)=-\nu(A)$。与 $P,Q$ 一样，$\nu$ 也可数可加，但它可以取负值。这就是**符号测度**的一个例子。

$\nu(A)$ 和 $\nu(A^c)$ 恰好抵消，因而只看 $\nu(X)=0$，分不出哪些事件在 $P$ 下更容易发生。能不能把 $X$ 分成两个可测集 $H_+,H_-$，使 $H_+$ 中的每个事件 $E$ 都满足 $P(E)\ge Q(E)$，而 $H_-$ 中的每个事件都满足 $P(E)\le Q(E)$？这样的划分总能找到，称为 $\nu$ 的 **Hahn 分解**。

一个事件 $A$ 可能横跨两边。记 $A_+=A\cap H_+$，$A_-=A\cap H_-$，令

$$
\begin{aligned}
\nu^+(A)&=P(A_+)-Q(A_+),\\
\nu^-(A)&=Q(A_-)-P(A_-).
\end{aligned}
$$

这样得到的两个非负测度分别集中在 $H_+$ 和 $H_-$ 上。把 $\nu$ 写成它们的差 $\nu^+-\nu^-$，就得到了 $\nu$ 的 **Jordan 分解**。

## 定义

设 $(X,\mathcal F)$ 是可测空间。若映射 $\nu\colon\mathcal F\to[-\infty,\infty]$ 在空集上取值为零，至多取到 $+\infty$ 和 $-\infty$ 中的一个，且满足可数可加性，就称 $\nu$ 为**符号测度**。这里的可数可加性是指，对每列两两不交的可测集 $A_n$，都有

$$
\nu\left(\bigsqcup_{n=1}^\infty A_n\right)
=\sum_{n=1}^\infty \nu(A_n),
$$

右边的和有意义且与求和次序无关。若 $\nu$ 只取有限值，称它为**有限符号测度**。

若 $H\in\mathcal F$ 的每个可测子集 $E$ 都满足 $\nu(E)\ge 0$，称 $H$ 为 $\nu$ 的**正集**。若每个这样的 $E$ 都满足 $\nu(E)\le 0$，则称 $H$ 为**负集**。把 $X$ 分成正集 $H_+$ 和负集 $H_-$ 的划分

$$
X=H_+\sqcup H_-
$$

称为 $\nu$ 的 **Hahn 分解**。

若 $X$ 上的两个非负测度 $\alpha,\beta$ 分别集中在某个可测划分 $X=B\sqcup C$ 的两边，即 $\alpha(C)=\beta(B)=0$，就称它们**互相奇异**，记作 $\alpha\perp\beta$。

若 $\nu^+,\nu^-$ 是互相奇异的非负测度，且至少一个有限，则称表示式

$$
\nu=\nu^+-\nu^-
$$

为 $\nu$ 的 **Jordan 分解**。称 $\nu^+$ 和 $\nu^-$ 分别为 $\nu$ 的**正部**和**负部**，也称正变差和负变差。它们的和

$$
|\nu|=\nu^++\nu^-
$$

称为 $\nu$ 的**全变差测度**。

## 例子

**两个概率测度之差.** 在 $[0,1]$ 上定义两个概率测度。对任意 Borel 集 $A$，令

$$
P(A)=\int_A 2x\,\mathrm dx,\qquad
Q(A)=\int_A 1\,\mathrm dx.
$$

令 $\nu=P-Q$。在整个区间上，密度之差 $2x-1$ 的积分为零，所以 $|\nu([0,1])|=0$。若先取绝对值再积分，结果会怎样？

![上图中直线 2x−1 在 x 等于二分之一处穿过横轴，左右两半的积分分别为负四分之一和四分之一。下图中左半段沿横轴翻到上方，两半的积分都为四分之一。](#fig-1)
*上图的两块三角形面积相等，对积分的贡献恰好抵消。下图画的是密度之差的绝对值，两块面积相加。*

在 $H_-=[0,1/2)$ 上，$2x-1$ 非正，对 $H_-$ 的每个 Borel 子集 $E$ 都有 $\nu(E)\le 0$，所以 $H_-$ 是负集。同理，$H_+=[1/2,1]$ 是正集。这就给出一组 Hahn 分解。

负部 $\nu^-$ 也是非负测度，所以在 $H_-$ 上要把密度之差换成它的相反数。这样，$\nu$ 的正部和负部分别为

$$
\begin{aligned}
\nu^+(A)&=\int_{A\cap H_+}(2x-1)\,\mathrm dx,\\
\nu^-(A)&=\int_{A\cap H_-}(1-2x)\,\mathrm dx.
\end{aligned}
$$

由图中两个三角形的面积可知，$\nu^+([0,1])=\nu^-([0,1])=1/4$，因此

$$
\begin{aligned}
|\nu|([0,1])&=\int_0^1|2x-1|\,\mathrm dx\\
&=\frac14+\frac14=\frac12.
\end{aligned}
$$

一个集合的 $\nu$ 值小于零，就一定是负集吗？取 $A=[0,3/4]$。用 $2x-1$ 的原函数 $x^2-x$ 计算可得

$$
\begin{aligned}
\nu([0,3/4])&=-3/16,\\
\nu([1/2,3/4])&=1/16.
\end{aligned}
$$

$A$ 虽然满足 $\nu(A)<0$，却含有一个 $\nu$ 值为正的子集，因而不是负集。

再看整个区间和单点集 $\{1/2\}$。它们的 $\nu$ 值都是零。整个区间上的零来自正负抵消，单点集的每个子集却都取零值。因此中点可以划给任一边，所得的 $\nu^+,\nu^-$ 不变。

**全变差距离.** 选哪个事件，能让 $P$ 和 $Q$ 给出的概率相差最多？对同一可测空间 $(X,\mathcal F)$ 上的任意两个概率测度 $P,Q$，令 $\nu=P-Q$。由于 $\nu(X)=0$，$\nu$ 的正部和负部总量相等。对每个事件 $A$，都有

$$
-\nu^-(X)\le P(A)-Q(A)\le\nu^+(X).
$$

在 Hahn 分解的负集和正集上，概率差分别达到这两个界。因此按概率论中常用的约定，**全变差距离**为

$$
\begin{aligned}
d_{\mathrm{TV}}(P,Q)
&=\sup_{A\in\mathcal F}|P(A)-Q(A)|\\
&=\nu^+(X)=\nu^-(X)\\
&=\frac12|P-Q|(X).
\end{aligned}
$$

在上例中，$P([1/2,1])=3/4$，而 $Q([1/2,1])=1/2$。两者相差 $1/4$，正好是全变差测度在整个区间上取值的一半。

**无穷值.** 设 $\lambda$ 是实直线的 Borel $\sigma$-代数上的 Lebesgue 测度，$\delta_0$ 是集中在 $0$ 上的单位点质量。由于 $\lambda(\{0\})=0$，这两个测度互相奇异。虽然 $\lambda$ 的总量无穷，$\delta_0$ 的总量却只有 $1$，所以 $\nu=\lambda-\delta_0$ 已是 Jordan 分解，且

$$
\nu(\mathbb R)=+\infty,\qquad
\nu(\{0\})=-1.
$$

再看同一可测空间上的两个测度

$$
\begin{aligned}
\alpha(A)&=\lambda(A\cap(-\infty,0)),\\
\beta(A)&=\lambda(A\cap[0,\infty)).
\end{aligned}
$$

它们也互相奇异，可是 $\alpha(\mathbb R)-\beta(\mathbb R)$ 成了 $\infty-\infty$，因而不能这样定义符号测度。

## 性质

**Hahn 分解定理.** 每个符号测度都有 Hahn 分解。

先设 $\nu$ 不取 $-\infty$。我们想找一个负集 $N$，使它的补集是正集。若补集里还有 $\nu$ 值为负的可测集 $A$，就得继续扩大 $N$。但前面区间 $[0,3/4]$ 的例子表明，$A$ 自身未必是负集，不能直接把它并入 $N$。

不过，每个这样的 $A$ 都含有负集 $B$，使 $\nu(B)<0$。把 $B$ 并入 $N$ 会使 $\nu$ 值变小。于是我们在所有负集中选取 $\nu$ 值最小的 $N$。补充中证明了这样的 $B$ 存在，也证明了最小值能取到。若这个 $N$ 的补集中还有这样的 $A$，则 $N\sqcup B$ 仍是负集，且

$$
\nu(N\sqcup B)=\nu(N)+\nu(B)<\nu(N),
$$

与最小性矛盾。故 $X\setminus N$ 是正集。若 $\nu$ 取 $-\infty$，对 $-\nu$ 作同样的分解，再交换两边即可。

Hahn 分解可以不唯一。给定两组分解

$$
X=H_+\sqcup H_-=H'_+\sqcup H'_-,
$$

改变了归属的部分有两块，分别是 $H_+\cap H'_-$ 和 $H_-\cap H'_+$。每一块既是正集又是负集，因而 $\nu$ 在它的每个可测子集上都取零值。

**Jordan 分解定理.** 每个符号测度都有唯一的 Jordan 分解。任取一组 Hahn 分解，对每个可测集 $A$ 令

$$
\begin{aligned}
\nu^+(A)&=\nu(A\cap H_+),\\
\nu^-(A)&=-\nu(A\cap H_-).
\end{aligned}
$$

由 $\nu$ 的可数可加性，$\nu^+,\nu^-$ 也可数可加。正集和负集的定义保证这两个测度非负，而且它们分别集中在 $H_+$ 和 $H_-$ 上。如果两者的总量都无穷，就有 $\nu(H_+)=+\infty$ 和 $\nu(H_-)=-\infty$，这与符号测度的定义矛盾。因而 $\nu=\nu^+-\nu^-$ 是 Jordan 分解。

反过来，若 $\nu=\alpha-\beta$ 是 Jordan 分解，取可测划分 $X=B\sqcup C$ 使 $\alpha(C)=\beta(B)=0$。在 $B$ 的每个可测子集上，$\nu$ 等于 $\alpha$，在 $C$ 的每个可测子集上，$\nu$ 等于 $-\beta$。因此 $B,C$ 构成一组 Hahn 分解，把它们代入上面两式就得到 $\alpha,\beta$。换一组 Hahn 分解时，改变归属的部分对两式都没有贡献，所以 $\alpha=\nu^+$，$\beta=\nu^-$。

若 $|\nu|(A)=0$，正部和负部在 $A$ 的每个可测子集上都为零。反过来，若 $\nu$ 在 $A$ 的每个可测子集上都为零，把这个条件分别用在 $A\cap H_+$ 和 $A\cap H_-$ 上，就得到 $|\nu|(A)=0$。因此两组 Hahn 分解中正集的对称差满足

$$
|\nu|(H_+\mathbin{\triangle}H'_+)=0.
$$

**命题（最小性）.** 在密度分别为 $2x$ 和 $1$ 的例子中，$P,Q$ 有一个相减时恰好抵消的公共部分 $m$。它的密度是两个密度的逐点最小值。于是

$$
\begin{aligned}
m(A)&=\int_A\min\{2x,1\}\,\mathrm dx,\\
P&=\nu^++m,\qquad Q=\nu^-+m.
\end{aligned}
$$

这里 $m([0,1])=3/4$。从 $P,Q$ 中各减去 $m$，差仍然是 $\nu$，剩下的两项才是 $\nu^+,\nu^-$，总量各为 $1/4$。

一般地，设 $\nu=\mu_1-\mu_2$，其中 $\mu_1,\mu_2$ 是非负测度，至少一个有限。Jordan 分解的两项分别是所有这类表示中最小的。事实上，由 Hahn 分解和非负测度的单调性，对任意可测集 $A$ 有

$$
\begin{aligned}
\nu^+(A)&=\nu(A\cap H_+)\le\mu_1(A),\\
\nu^-(A)&=-\nu(A\cap H_-)\le\mu_2(A).
\end{aligned}
$$

若两个概率测度 $P,Q$ 互相奇异，则 $\nu=P-Q$ 已经是 Jordan 分解。由最小性可知，这时不能再从 $P,Q$ 中同时减去一个非零的非负测度，使两项都保持非负。

**等价刻画（全变差测度）.** 让 $\mathcal E$ 遍历 $A$ 的有限可测划分，则

$$
|\nu|(A)=\sup_{\mathcal E}
\sum_{E\in\mathcal E}|\nu(E)|.
$$

每一项都满足 $|\nu(E)|\le|\nu|(E)$，所以右边不超过左边。沿 $H_+,H_-$ 把 $A$ 分开，舍去空集，同一块内不再发生正负抵消，等号就成立了。

**极分解.** 对一组 Hahn 分解，令 $s=\mathbf1_{H_+}-\mathbf1_{H_-}$。在 $H_+$ 上，$|\nu|$ 与 $\nu$ 相等，在 $H_-$ 上则与 $-\nu$ 相等。因此对每个可测集 $A$ 都有

$$
\nu(A)=\int_A s\,\mathrm d|\nu|.
$$

这个积分有意义，因为正部和负部至少有一个有限。当 $\nu$ 有限时，上式给出了 $\nu$ 关于 $|\nu|$ 的 Radon–Nikodym 导数

$$
\frac{\mathrm d\nu}{\mathrm d|\nu|}=s.
$$

等式在 $|\nu|$ 意义下几乎处处成立。换一组 Hahn 分解，$s$ 只可能在两个正集的对称差上改变，而这个集合的全变差为零。

**全变差范数.** $\nu$ 只取有限值当且仅当 $|\nu|(X)<\infty$。这可以直接从 $\nu(H_+)$ 和 $\nu(H_-)$ 看出。固定 $(X,\mathcal F)$，全体有限符号测度在范数

$$
\|\nu\|_{\mathrm{TV}}=|\nu|(X)
$$

下构成实 Banach 空间。按这里的约定，$\|P-Q\|_{\mathrm{TV}}=2d_{\mathrm{TV}}(P,Q)$。

## 关联

**连续线性泛函的表示.** 在 $C([0,1],\mathbb R)$ 上，泛函 $L(f)=f(1)-f(0)$ 可写成对 $\rho=\delta_1-\delta_0$ 的积分，其中 $\delta_a$ 是点 $a$ 处的单位点质量。$L$ 在常函数上取零。若 $\|f\|_\infty\le 1$，两个端点的函数值都在 $[-1,1]$ 内，故 $|L(f)|\le 2$。取 $f(x)=2x-1$ 时等号成立。这个最大值恰好等于 $|\rho|([0,1])$。

一般地，设 $K$ 是局部紧 Hausdorff 空间，$C_0(K)$ 是在无穷远处趋于零的连续函数组成的空间，配备一致范数。由 **Riesz–Markov–Kakutani 表示定理**，每个连续线性泛函 $L$ 都有唯一的积分表示

$$
L(f)=\int_K f\,\mathrm d\rho,\qquad
\|L\|=|\rho|(K).
$$

实值函数的情形取有限正则 Borel 符号测度 $\rho$，复值函数的情形取有限正则 Borel 复测度。这里的正则性都指全变差测度 $|\rho|$ 的正则性。对复测度，$|\rho|(A)$ 是 $\sum_{E\in\mathcal E}|\rho(E)|$ 在 $A$ 的所有有限可测划分 $\mathcal E$ 上的上确界，其中 $|\rho(E)|$ 是复数的模。

**Radon–Nikodym 定理.** 设 $\mu,\eta$ 是 $(X,\mathcal F)$ 上的有限非负测度，$\eta\ll\mu$。要构造 $\eta$ 关于 $\mu$ 的密度，可以先找非负可测函数 $u$，使得对每个可测集 $A$ 都有

$$
\int_A u\,\mathrm d\mu\le\eta(A).
$$

如果只检查整个空间，会漏掉什么？设 $P,Q$ 是 $[0,1]$ 上的两个概率测度，它们关于 Lebesgue 测度的密度分别为 $2x$ 和 $1$。取 $\eta=P$，$\mu=Q$，试把零函数在整个区间上增加到 $3/4$。分别取全区间和左半段 $H_-=[0,1/2)$ 来检验，得到

$$
\begin{aligned}
\frac34 Q([0,1])&=\frac34<1=P([0,1]),\\
\frac34 Q(H_-)&=\frac38>\frac14=P(H_-).
\end{aligned}
$$

在全区间上，不等式成立。可是在左半段，常函数 $3/4$ 关于 $Q$ 的积分已经超过了 $P(H_-)$。

一般地，设 $h$ 是非负可测函数，对每个可测集 $A$ 都有 $\int_A h\,\mathrm d\mu\le\eta(A)$。令 $\lambda(A)=\eta(A)-\int_A h\,\mathrm d\mu$，就得到非负测度 $\lambda$。若要在可测集 $H$ 上把 $h$ 增加 $\varepsilon>0$，又不破坏原来的不等式，就要对每个可测子集 $E\subseteq H$ 都有

$$
\lambda(E)-\varepsilon\mu(E)\ge 0.
$$

这正是 $H$ 为 $\lambda-\varepsilon\mu$ 的正集的条件。反过来，若 $H$ 是这样的正集，对任意可测集 $A$，把这个条件用在 $A\cap H$ 上，再用 $\lambda$ 的单调性，就有

$$
\varepsilon\mu(A\cap H)\le\lambda(A\cap H)\le\lambda(A).
$$

把 $h$ 换成 $h+\varepsilon\mathbf1_H$ 后，左端正是 $A$ 上积分的增量，右端是 $\eta(A)$ 与原积分之差。因此新函数在每个可测集上仍满足不等式。这就说明了 [[radon-nikodym-and-lebesgue-decomposition|Radon–Nikodym 定理]]的一种证明为什么用到 Hahn 分解。

## 补充

### Hahn 分解的存在性

设 $\nu$ 是 $(X,\mathcal F)$ 上不取 $-\infty$ 的符号测度。

**从取负值的集合中取出负集.** 设 $A$ 可测，$\nu(A)<0$。我们要在 $A$ 中找一个负集 $B$，使 $\nu(B)<0$。先看 $A$ 的可测子集 $E$。若 $\nu(E)=+\infty$，由于 $\nu(A\setminus E)>-\infty$，就有 $\nu(A)=+\infty$。因此 $\nu$ 在 $A$ 的每个可测子集上取有限值。

我们逐次去掉 $\nu$ 值为正的可测子集。为使最后不留下这样的子集，每一步都先看剩余部分中的可测子集能取到多大的 $\nu$ 值。

令 $A_0=A$。在第 $n$ 步取

$$
s_n=\sup_{\substack{E\subseteq A_{n-1}\\ E\in\mathcal F}}\nu(E).
$$

因为空集也在其中，$s_n\ge 0$。若 $s_n=0$，则 $A_{n-1}$ 已是负集，取 $B=A_{n-1}$ 即可。否则取可测集 $E_n\subseteq A_{n-1}$，使

$$
\nu(E_n)>\min\{1,s_n/2\},
$$

并令 $A_n=A_{n-1}\setminus E_n$。即使 $s_n=+\infty$，也只需选取 $\nu(E_n)>1$ 的集合。

若上述过程没有停下，去掉的集合两两不交，并集仍是 $A$ 的可测子集，故

$$
\sum_{n=1}^\infty\nu(E_n)
=\nu\left(\bigcup_{n=1}^\infty E_n\right)<\infty.
$$

因而 $\nu(E_n)\to 0$。若剩下的集合 $B=A\setminus\bigcup_n E_n$ 还有可测子集 $D$ 满足 $\nu(D)>0$，那么每一步都有 $s_n\ge\nu(D)$。按选取规则，每个 $\nu(E_n)$ 都大于同一个正数 $\min\{1,\nu(D)/2\}$，与上面的极限矛盾。因此 $B$ 是负集。无论经过有限步还是无穷多步，都有

$$
\nu(B)=\nu(A)-\sum_n\nu(E_n)\le\nu(A)<0.
$$

**取得最小值.** 先证明可数个负集的并仍是负集。设 $N_n$ 都是负集，$E$ 是 $\bigcup_nN_n$ 的可测子集。按每个点首次出现的下标把 $E$ 分成互不相交的可测集。由于第 $n$ 块包含在 $N_n$ 中，有

$$
\begin{aligned}
E_n&=(E\cap N_n)\setminus\bigcup_{k<n}N_k,\\
\nu(E)&=\sum_{n=1}^{\infty}\nu(E_n)\le 0.
\end{aligned}
$$

令 $\beta$ 为所有负集的 $\nu$ 值的下确界。空集是负集，所以 $\beta\le 0$。取负集 $N_n$ 使 $\nu(N_n)\to\beta$，令 $N=\bigcup_n N_n$。由于 $N$ 是负集，$N\setminus N_n$ 的 $\nu$ 值非正，因而

$$
\beta\le\nu(N)\le\nu(N_n).
$$

令 $n\to\infty$，得 $\beta=\nu(N)>-\infty$。若 $X\setminus N$ 不是正集，其中就有 $\nu$ 值小于零的可测子集。由第一步，这个子集又含有负集 $B$，且 $\nu(B)<0$。于是 $N\sqcup B$ 是负集，却有

$$
\nu(N\sqcup B)=\beta+\nu(B)<\beta,
$$

与最小性矛盾。故 $N$ 与它的补集给出所求的 Hahn 分解。

### 全变差范数的完备性

对有限符号测度，按有限可测划分求上确界的公式给出范数的三角不等式。设 $(\nu_n)$ 是全变差范数下的 Cauchy 列。由

$$
\sup_{A\in\mathcal F}|\nu_n(A)-\nu_m(A)|
\le\|\nu_n-\nu_m\|_{\mathrm{TV}}
$$

可知这列集合函数在 $\mathcal F$ 上一致收敛到某个实值集合函数 $\nu$。有限可加性可以直接取极限得到。还需证明 $\nu$ 有可数可加性。

设 $A_j\downarrow\varnothing$。对任意 $n$ 都有

$$
\begin{aligned}
|\nu(A_j)|&\le|\nu_n(A_j)|\\
&\quad+\sup_{A\in\mathcal F}|\nu(A)-\nu_n(A)|.
\end{aligned}
$$

给定 $\varepsilon>0$，由一致收敛可先取 $n$ 使右端第二项小于 $\varepsilon/2$。固定这个 $n$，由于 $\nu_n$ 是两个有限测度之差，$\nu_n(A_j)\to 0$。当 $j$ 充分大时，第一项也小于 $\varepsilon/2$，因而 $\nu(A_j)\to 0$。

现在设 $E_k$ 是两两不交的可测集，令 $E=\bigcup_{k\ge 1}E_k$，$A_j=\bigcup_{k>j}E_k$，则 $A_j\downarrow\varnothing$。由有限可加性可得

$$
\nu(E)=\sum_{k=1}^j\nu(E_k)+\nu(A_j).
$$

令 $j\to\infty$，便得到可数可加性。

最后要从可测集上的一致收敛回到全变差范数收敛。对任意有限符号测度 $\sigma$，取其 Hahn 分解 $X=H_+\sqcup H_-$，就有

$$
\begin{aligned}
\|\sigma\|_{\mathrm{TV}}
&=\sigma(H_+)-\sigma(H_-)\\
&\le 2\sup_{A\in\mathcal F}|\sigma(A)|.
\end{aligned}
$$

令 $\sigma=\nu_n-\nu$，由一致收敛即得 $\|\nu_n-\nu\|_{\mathrm{TV}}\to 0$。

### 用正集构造密度

设 $\mu,\eta$ 是 $(X,\mathcal F)$ 上的有限非负测度，$\eta\ll\mu$。对非负可测函数 $u$ 记

$$
(u\mu)(A)=\int_A u\,\mathrm d\mu.
$$

我们要找 $h$ 使 $h\mu=\eta$。先把等式放宽为不等式，在所有满足 $u\mu\le\eta$ 的非负可测函数中求 $\int_X u\,\mathrm d\mu$ 的上确界 $M$。这里要求每个可测集 $A$ 都有 $(u\mu)(A)\le\eta(A)$。零函数满足条件，且 $M\le\eta(X)<\infty$。

若 $u,v$ 都满足条件，把任意可测集 $A$ 按 $u\ge v$ 和 $u<v$ 分成两部分，分别计算积分，就知道 $\max(u,v)$ 仍满足条件。取一列满足条件的 $u_n$，使其积分趋于 $M$。为了得到递增的函数列，令

$$
h_n=\max_{1\le k\le n}u_k,\qquad
h=\lim_{n\to\infty}h_n.
$$

每个 $h_n$ 都满足条件，且 $h_n\ge u_n$，所以 $h_n$ 的积分也趋于 $M$。由[[convergence-theorems-of-integration|单调收敛定理]]，$h\mu\le\eta$ 且 $\int_X h\,\mathrm d\mu=M$。

现在只需证明剩余测度 $\lambda=\eta-h\mu$ 为零。假如它非零，能否找到一个可测集，在上面增大 $h$，同时保留每个可测集上的不等式？

由于 $\lambda(X)>0$ 且 $\mu(X)<\infty$，可取 $\varepsilon>0$ 使 $\lambda(X)>\varepsilon\mu(X)$。令 $H$ 为 $\lambda-\varepsilon\mu$ 的 Hahn 分解中的正集。由于这个符号测度在补集上取非正值，

$$
\lambda(H)-\varepsilon\mu(H)>0.
$$

特别地，$\lambda(H)>0$。又因 $0\le\lambda\le\eta\ll\mu$，有 $\mu(H)>0$。对任意可测集 $A$，把正集条件用在 $A\cap H$ 上得到

$$
\begin{aligned}
&\int_A(h+\varepsilon\mathbf1_H)\,\mathrm d\mu\\
&=\int_A h\,\mathrm d\mu+\varepsilon\mu(A\cap H)\\
&\le\int_A h\,\mathrm d\mu+\lambda(A\cap H)\\
&\le\int_A h\,\mathrm d\mu+\lambda(A)=\eta(A).
\end{aligned}
$$

新函数仍满足条件，总积分却增加了 $\varepsilon\mu(H)>0$，与 $M$ 的定义矛盾。因此 $\eta=h\mu$。

# signed measure and Hahn–Jordan decomposition

Two probability measures $P,Q$ on the same measurable space $(X,\mathcal F)$ may assign different probabilities to the same event $A$. Write

$$
\nu(A)=P(A)-Q(A).
$$

If $A$ is more likely under $P$, its complement is more likely under $Q$. In fact, $\nu(A^c)=-\nu(A)$. Like $P$ and $Q$, their difference $\nu$ is countably additive, but it can take negative values. It is an example of a **signed measure**.

The differences for an event and its complement cancel, so $\nu(X)=0$ tells us nothing about which events are more likely under $P$. Can we partition $X$ into two measurable sets $H_+$ and $H_-$ so that $P(E)\ge Q(E)$ for every event $E$ contained in $H_+$ and $P(E)\le Q(E)$ for every event contained in $H_-$? Such a partition always exists and is called a **Hahn decomposition** of $\nu$.

An event $A$ may meet both parts. Write $A_+=A\cap H_+$ and $A_-=A\cap H_-$. Set

$$
\begin{aligned}
\nu^+(A)&=P(A_+)-Q(A_+),\\
\nu^-(A)&=Q(A_-)-P(A_-).
\end{aligned}
$$

This gives two nonnegative measures concentrated on $H_+$ and $H_-$, respectively. Writing $\nu$ as their difference $\nu^+-\nu^-$ gives the **Jordan decomposition** of $\nu$.

## Definition

A **signed measure** on a measurable space $(X,\mathcal F)$ is a countably additive map $\nu\colon\mathcal F\to[-\infty,\infty]$ that vanishes on the empty set and takes at most one of the values $+\infty$ and $-\infty$. Countable additivity means that for every sequence of pairwise disjoint measurable sets $A_n$,

$$
\nu\left(\bigsqcup_{n=1}^\infty A_n\right)
=\sum_{n=1}^\infty \nu(A_n),
$$

where the sum is defined and independent of the order of summation. If $\nu$ takes only finite values, it is a **finite signed measure**.

A set $H\in\mathcal F$ is **positive** for $\nu$ if $\nu(E)\ge 0$ for every measurable $E\subseteq H$. It is **negative** if $\nu(E)\le 0$ for every such $E$. A **Hahn decomposition** of $\nu$ is a partition

$$
X=H_+\sqcup H_-
$$

into a positive set $H_+$ and a negative set $H_-$.

Two nonnegative measures $\alpha,\beta$ are **mutually singular**, written $\alpha\perp\beta$, if there is a measurable partition $X=B\sqcup C$ with $\alpha(C)=\beta(B)=0$.

A **Jordan decomposition** is a representation

$$
\nu=\nu^+-\nu^-
$$

by mutually singular nonnegative measures, at least one of which is finite. The measures $\nu^+$ and $\nu^-$ are the **positive and negative parts** of $\nu$, also called its positive and negative variations. Their sum

$$
|\nu|=\nu^++\nu^-
$$

is the **total variation measure** of $\nu$.

## Examples

**A difference of probability measures.** Define two probability measures on $[0,1]$ by setting, for each Borel set $A$,

$$
P(A)=\int_A 2x\,\mathrm dx,\qquad
Q(A)=\int_A 1\,\mathrm dx.
$$

Let $\nu=P-Q$. The difference of the densities, $2x-1$, integrates to zero over the whole interval, so $|\nu([0,1])|=0$. What happens if we take the absolute value before integrating?

![In the upper plot the line 2x−1 crosses the axis at one half. The integrals on the left and right halves are minus one quarter and one quarter. In the lower plot the left segment is reflected across the axis, and both integrals are one quarter.](#fig-1)
*In the upper plot the two triangles have equal areas, so their contributions to the integral cancel. Taking the absolute value reflects the left triangle across the horizontal axis. The two areas now add up.*

On $H_-=[0,1/2)$ the difference $2x-1$ is nonpositive. Thus $\nu(E)\le 0$ for every Borel subset $E$ of $H_-$, making $H_-$ a negative set. Similarly, $H_+=[1/2,1]$ is a positive set. This gives a Hahn decomposition.

The negative part of $\nu$ is itself a nonnegative measure, so we reverse the sign of the integrand on $H_-$. This gives

$$
\begin{aligned}
\nu^+(A)&=\int_{A\cap H_+}(2x-1)\,\mathrm dx,\\
\nu^-(A)&=\int_{A\cap H_-}(1-2x)\,\mathrm dx.
\end{aligned}
$$

The two triangular areas give $\nu^+([0,1])=\nu^-([0,1])=1/4$, so

$$
\begin{aligned}
|\nu|([0,1])&=\int_0^1|2x-1|\,\mathrm dx\\
&=\frac14+\frac14=\frac12.
\end{aligned}
$$

Does a set of strictly negative measure have to be a negative set? Take $A=[0,3/4]$. Using the antiderivative $x^2-x$ of $2x-1$ gives

$$
\begin{aligned}
\nu([0,3/4])&=-3/16,\\
\nu([1/2,3/4])&=1/16.
\end{aligned}
$$

Although $\nu(A)<0$, the set $A$ contains a subset of strictly positive measure, so $A$ is not a negative set.

Both the whole interval and the singleton $\{1/2\}$ have signed measure zero. On the interval this is due to cancellation. Every subset of the singleton, by contrast, has signed measure zero. Moving the midpoint to the other part of the partition therefore leaves $\nu^+$ and $\nu^-$ unchanged.

**Total variation distance.** Which event makes the probabilities differ most? For any two probability measures $P,Q$ on the same measurable space $(X,\mathcal F)$, let $\nu=P-Q$. Since $\nu(X)=0$, the two parts have equal total mass. For every event $A$,

$$
-\nu^-(X)\le P(A)-Q(A)\le\nu^+(X).
$$

The negative and positive sets of a Hahn decomposition attain the respective bounds. With the usual convention in probability, the **total variation distance** is therefore

$$
\begin{aligned}
d_{\mathrm{TV}}(P,Q)
&=\sup_{A\in\mathcal F}|P(A)-Q(A)|\\
&=\nu^+(X)=\nu^-(X)\\
&=\frac12|P-Q|(X).
\end{aligned}
$$

In the example, $P([1/2,1])=3/4$ and $Q([1/2,1])=1/2$. The difference is $1/4$, exactly half the total variation on the interval.

**Infinite values.** Let $\lambda$ be Lebesgue measure on the Borel sets of the real line and $\delta_0$ the unit point mass at $0$. Since $\lambda(\{0\})=0$, the two measures are mutually singular. Although $\lambda$ has infinite mass, $\delta_0$ has mass $1$. Thus $\nu=\lambda-\delta_0$ is a Jordan decomposition, with

$$
\nu(\mathbb R)=+\infty,\qquad
\nu(\{0\})=-1.
$$

On the same measurable space consider the measures

$$
\begin{aligned}
\alpha(A)&=\lambda(A\cap(-\infty,0)),\\
\beta(A)&=\lambda(A\cap[0,\infty)).
\end{aligned}
$$

These are again mutually singular, but $\alpha(\mathbb R)-\beta(\mathbb R)$ would be $\infty-\infty$. Their difference does not define a signed measure.

## Properties

**Hahn decomposition theorem.** Every signed measure admits a Hahn decomposition.

First suppose that $\nu$ never takes the value $-\infty$. We seek a negative set $N$ whose complement is positive. If the complement contains a measurable set $A$ with $\nu(A)<0$, we need to enlarge $N$. But as the example of $[0,3/4]$ shows, $A$ need not itself be a negative set, so we cannot simply add all of $A$ to $N$.

Yet every such $A$ contains a negative set $B$ with $\nu(B)<0$. Adjoining $B$ to $N$ decreases its signed measure. This suggests choosing $N$ to minimize $\nu$ among all negative sets. The supplement on existence proves that we can find $B$ and that the minimum is attained. If the complement of a minimizing $N$ contained such an $A$, then $N\sqcup B$ would be a negative set with

$$
\nu(N\sqcup B)=\nu(N)+\nu(B)<\nu(N),
$$

contradicting minimality. Thus $X\setminus N$ is positive. If $\nu$ takes the value $-\infty$, apply the argument to $-\nu$ and interchange the two parts.

A Hahn decomposition need not be unique. Given two decompositions

$$
X=H_+\sqcup H_-=H'_+\sqcup H'_-,
$$

the two pieces that change sides, $H_+\cap H'_-$ and $H_-\cap H'_+$, are both positive and negative. Thus each of their measurable subsets has signed measure zero.

**Jordan decomposition theorem.** Every signed measure has a unique Jordan decomposition. Choose any Hahn decomposition and set, for each measurable $A$,

$$
\begin{aligned}
\nu^+(A)&=\nu(A\cap H_+),\\
\nu^-(A)&=-\nu(A\cap H_-).
\end{aligned}
$$

Both $\nu^+$ and $\nu^-$ inherit countable additivity from $\nu$. The sign conditions make them nonnegative measures concentrated on $H_+$ and $H_-$, respectively. If both had infinite mass, we would have $\nu(H_+)=+\infty$ and $\nu(H_-)=-\infty$, contrary to the definition of a signed measure. Thus $\nu=\nu^+-\nu^-$ is a Jordan decomposition.

Conversely, given a Jordan decomposition $\nu=\alpha-\beta$, take a measurable partition $X=B\sqcup C$ with $\alpha(C)=\beta(B)=0$. On every measurable subset of $B$, $\nu$ agrees with $\alpha$. On every measurable subset of $C$, it agrees with $-\beta$. Hence $B,C$ form a Hahn decomposition, and substituting them into the two formulas above recovers $\alpha,\beta$. Changing the partition affects only sets that contribute zero to both formulas. Thus $\alpha=\nu^+$ and $\beta=\nu^-$.

If $|\nu|(A)=0$, both parts vanish on every measurable subset of $A$. Conversely, if $\nu$ vanishes on each such subset, apply this condition to $A\cap H_+$ and $A\cap H_-$ to obtain $|\nu|(A)=0$. Thus the symmetric difference of the positive sets in any two Hahn decompositions satisfies

$$
|\nu|(H_+\mathbin{\triangle}H'_+)=0.
$$

**Proposition (minimality).** In the example with densities $2x$ and $1$, the measures $P$ and $Q$ have a common part that cancels on subtraction. The pointwise minimum of the densities gives this common part $m$.

$$
\begin{aligned}
m(A)&=\int_A\min\{2x,1\}\,\mathrm dx,\\
P&=\nu^++m,\qquad Q=\nu^-+m.
\end{aligned}
$$

Here $m([0,1])=3/4$. Subtracting $m$ from both $P$ and $Q$ leaves their difference unchanged and gives the Jordan components $\nu^+$ and $\nu^-$, each of mass $1/4$.

More generally, suppose $\nu=\mu_1-\mu_2$ for nonnegative measures $\mu_1,\mu_2$ with at least one finite. Among all such representations, the Jordan decomposition minimizes each term. Indeed, the Hahn decomposition and monotonicity give, for every measurable set $A$,

$$
\begin{aligned}
\nu^+(A)&=\nu(A\cap H_+)\le\mu_1(A),\\
\nu^-(A)&=-\nu(A\cap H_-)\le\mu_2(A).
\end{aligned}
$$

When $P$ and $Q$ are mutually singular, $\nu=P-Q$ is already the Jordan decomposition. By minimality, no nonzero nonnegative measure can be subtracted from both while leaving both nonnegative.

**Equivalent characterization of total variation.** As $\mathcal E$ ranges over all finite measurable partitions of $A$,

$$
|\nu|(A)=\sup_{\mathcal E}
\sum_{E\in\mathcal E}|\nu(E)|.
$$

Since $|\nu(E)|\le|\nu|(E)$ for each $E$, the right side is at most the left. Splitting $A$ along $H_+,H_-$ and dropping any empty pieces eliminates cancellation within each piece, giving equality.

**Polar decomposition.** Given a Hahn decomposition, put $s=\mathbf1_{H_+}-\mathbf1_{H_-}$. On $H_+$ the measure $|\nu|$ agrees with $\nu$, and on $H_-$ it agrees with $-\nu$. Hence for every measurable set $A$,

$$
\nu(A)=\int_A s\,\mathrm d|\nu|.
$$

The integral is defined because at least one of the two parts is finite. When $\nu$ is finite, this integral representation identifies its Radon–Nikodym derivative with respect to $|\nu|$ as

$$
\frac{\mathrm d\nu}{\mathrm d|\nu|}=s.
$$

The equality holds $|\nu|$-almost everywhere. A different Hahn decomposition can change $s$ only on the symmetric difference of the two positive sets, which has total variation zero.

**Total variation norm.** A signed measure takes only finite values if and only if $|\nu|(X)<\infty$, as is seen by considering $\nu(H_+)$ and $\nu(H_-)$. On a fixed measurable space $(X,\mathcal F)$, the finite signed measures form a real Banach space with norm

$$
\|\nu\|_{\mathrm{TV}}=|\nu|(X).
$$

In this convention, $\|P-Q\|_{\mathrm{TV}}=2d_{\mathrm{TV}}(P,Q)$.

## Connections

**Representation of continuous linear functionals.** On $C([0,1],\mathbb R)$, the functional $L(f)=f(1)-f(0)$ is integration against $\rho=\delta_1-\delta_0$, where $\delta_a$ is the unit point mass at $a$. The functional vanishes on constants. If $\|f\|_\infty\le1$, both endpoint values lie in $[-1,1]$, so $|L(f)|\le2$. The function $f(x)=2x-1$ attains this bound, which equals $|\rho|([0,1])$.

More generally, let $K$ be locally compact Hausdorff and give the space $C_0(K)$ of continuous functions vanishing at infinity the uniform norm. By the **Riesz–Markov–Kakutani representation theorem**, every continuous linear functional $L$ has a unique integral representation

$$
L(f)=\int_K f\,\mathrm d\rho,\qquad
\|L\|=|\rho|(K).
$$

The representing measure $\rho$ is a finite regular signed Borel measure in the real case and a finite regular complex Borel measure in the complex case. Regularity here refers to $|\rho|$. For a complex measure, $|\rho|(A)$ is the supremum of $\sum_{E\in\mathcal E}|\rho(E)|$ over all finite measurable partitions $\mathcal E$ of $A$, where $|\rho(E)|$ denotes the complex modulus.

**The Radon–Nikodym theorem.** Let $\mu,\eta$ be finite nonnegative measures on $(X,\mathcal F)$ with $\eta\ll\mu$. To construct a density of $\eta$ with respect to $\mu$, first consider nonnegative measurable functions $u$ satisfying, for every measurable set $A$,

$$
\int_A u\,\mathrm d\mu\le\eta(A).
$$

What goes wrong if we check only the whole space? Take two probability measures $P$ and $Q$ on $[0,1]$. Their densities with respect to Lebesgue measure are $2x$ and $1$, respectively. Set $\eta=P$ and $\mu=Q$. Try replacing the zero function by the constant $3/4$. Compare the whole interval with its left half $H_-=[0,1/2)$.

$$
\begin{aligned}
\frac34 Q([0,1])&=\frac34<1=P([0,1]),\\
\frac34 Q(H_-)&=\frac38>\frac14=P(H_-).
\end{aligned}
$$

The inequality holds on the whole interval, but on the left half the integral of $3/4$ with respect to $Q$ exceeds $P(H_-)$.

In general, suppose a nonnegative measurable function $h$ satisfies $\int_A h\,\mathrm d\mu\le\eta(A)$ for every measurable set $A$. Then $\lambda(A)=\eta(A)-\int_A h\,\mathrm d\mu$ defines a nonnegative measure. To increase $h$ by $\varepsilon>0$ on a measurable set $H$ while preserving all the inequalities, we need

$$
\lambda(E)-\varepsilon\mu(E)\ge 0
$$

for every measurable $E\subseteq H$. This says exactly that $H$ is a positive set for $\lambda-\varepsilon\mu$. Conversely, suppose $H$ is such a set and $A$ is any measurable set. Applying the condition to $A\cap H$ and using monotonicity of $\lambda$ gives

$$
\varepsilon\mu(A\cap H)\le\lambda(A\cap H)\le\lambda(A).
$$

Replacing $h$ by $h+\varepsilon\mathbf1_H$ increases the integral over $A$ by the amount on the left. The right side is the gap between $\eta(A)$ and the original integral. Thus the new function still satisfies all the inequalities. This is where a Hahn decomposition enters one proof of the [[radon-nikodym-and-lebesgue-decomposition|Radon–Nikodym theorem]].

## Supplements

### Existence of a Hahn decomposition

Suppose the signed measure $\nu$ on $(X,\mathcal F)$ does not take the value $-\infty$.

**Extracting a negative set.** Suppose $A$ is measurable and $\nu(A)<0$. We seek a negative set $B\subseteq A$ with $\nu(B)<0$. First observe that every measurable subset of $A$ has finite measure. If one had measure $+\infty$, so would $A$, since $\nu$ cannot take the value $-\infty$.

We remove measurable subsets of strictly positive measure one at a time. To ensure that no such subset remains, we use the supremum of the measures of the subsets still available at each step.

Start with $A_0=A$. At step $n$ let

$$
s_n=\sup_{\substack{E\subseteq A_{n-1}\\ E\in\mathcal F}}\nu(E).
$$

Since the empty set is among these subsets, $s_n\ge0$. If $s_n=0$, then $A_{n-1}$ is already a negative set and we take $B=A_{n-1}$. Otherwise choose a measurable $E_n\subseteq A_{n-1}$ such that

$$
\nu(E_n)>\min\{1,s_n/2\},
$$

and put $A_n=A_{n-1}\setminus E_n$. If $s_n=+\infty$, it is enough to choose a set of measure greater than $1$.

If the procedure never stops, the sets removed are disjoint and their union is still a measurable subset of $A$, so

$$
\sum_{n=1}^\infty\nu(E_n)
=\nu\left(\bigcup_{n=1}^\infty E_n\right)<\infty.
$$

Thus $\nu(E_n)\to0$. If the remainder $B=A\setminus\bigcup_n E_n$ contained a measurable subset $D$ with $\nu(D)>0$, we would have $s_n\ge\nu(D)$ at every step. This would keep all the $\nu(E_n)$ above the same positive constant $\min\{1,\nu(D)/2\}$, a contradiction. So $B$ is a negative set. Whether the procedure stops or continues indefinitely, we have

$$
\nu(B)=\nu(A)-\sum_n\nu(E_n)\le\nu(A)<0.
$$

**Attaining the minimum.** First we show that a countable union of negative sets is negative. Let $N_n$ be negative sets and $E$ a measurable subset of their union. Partition $E$ according to the first set containing each point. The pieces are disjoint, and since the $n$th piece lies in $N_n$, we have

$$
\begin{aligned}
E_n&=(E\cap N_n)\setminus\bigcup_{k<n}N_k,\\
\nu(E)&=\sum_{n=1}^{\infty}\nu(E_n)\le 0.
\end{aligned}
$$

Let $\beta$ be the infimum of $\nu$ over all negative sets. Since the empty set is negative, $\beta\le0$. Take negative sets $N_n$ with $\nu(N_n)\to\beta$ and put $N=\bigcup_n N_n$. The set $N$ is negative, so $\nu(N\setminus N_n)\le0$. Hence

$$
\beta\le\nu(N)\le\nu(N_n).
$$

Letting $n\to\infty$ gives $\beta=\nu(N)>-\infty$. If $X\setminus N$ were not positive, it would contain a measurable subset of strictly negative measure. By the first step, this subset would contain a negative set $B$ with $\nu(B)<0$. The union $N\sqcup B$ would then be negative with

$$
\nu(N\sqcup B)=\beta+\nu(B)<\beta,
$$

contradicting minimality. Thus $N$ and its complement form a Hahn decomposition.

### Completeness in total variation

For finite signed measures the formula in terms of finite partitions gives the triangle inequality for the norm. Let $(\nu_n)$ be a Cauchy sequence in that norm. Since

$$
\sup_{A\in\mathcal F}|\nu_n(A)-\nu_m(A)|
\le\|\nu_n-\nu_m\|_{\mathrm{TV}},
$$

the sequence converges uniformly on $\mathcal F$ to a real-valued set function $\nu$. Finite additivity passes to the limit. We still have to prove countable additivity.

Let $A_j\downarrow\varnothing$. For every $n$ we have

$$
\begin{aligned}
|\nu(A_j)|&\le|\nu_n(A_j)|\\
&\quad+\sup_{A\in\mathcal F}|\nu(A)-\nu_n(A)|.
\end{aligned}
$$

Given $\varepsilon>0$, use uniform convergence to choose $n$ so that the second term on the right is less than $\varepsilon/2$. For this fixed $n$, $\nu_n$ is a difference of finite measures, so $\nu_n(A_j)\to0$. The first term is therefore less than $\varepsilon/2$ for all sufficiently large $j$. This proves that $\nu(A_j)\to0$.

For a disjoint sequence of measurable sets $E_k$, take $E=\bigcup_{k\ge1} E_k$ and $A_j=\bigcup_{k>j}E_k$. Then $A_j\downarrow\varnothing$ and finite additivity gives

$$
\nu(E)=\sum_{k=1}^j\nu(E_k)+\nu(A_j).
$$

Letting $j\to\infty$ proves countable additivity.

It remains to pass from uniform convergence on measurable sets to convergence in total variation. Take a Hahn decomposition $X=H_+\sqcup H_-$ of any finite signed measure $\sigma$. Then

$$
\begin{aligned}
\|\sigma\|_{\mathrm{TV}}
&=\sigma(H_+)-\sigma(H_-)\\
&\le 2\sup_{A\in\mathcal F}|\sigma(A)|.
\end{aligned}
$$

For $\sigma=\nu_n-\nu$, uniform convergence now gives $\|\nu_n-\nu\|_{\mathrm{TV}}\to0$.

### Constructing a density using a positive set

Let $\mu,\eta$ be finite nonnegative measures on $(X,\mathcal F)$ with $\eta\ll\mu$. For a nonnegative measurable function $u$ write

$$
(u\mu)(A)=\int_A u\,\mathrm d\mu.
$$

We seek $h$ such that $h\mu=\eta$. First relax equality to $u\mu\le\eta$, meaning that $(u\mu)(A)\le\eta(A)$ for every measurable set $A$. Let $M$ be the supremum of $\int_X u\,\mathrm d\mu$ over all such nonnegative measurable functions. The zero function is admissible and $M\le\eta(X)<\infty$.

If $u,v$ are admissible, split any measurable set $A$ into the parts where $u\ge v$ and where $u<v$. Integrating separately on these parts shows that $\max(u,v)$ is also admissible. Choose admissible functions $u_n$ whose integrals approach $M$. To obtain an increasing sequence, set

$$
h_n=\max_{1\le k\le n}u_k,\qquad
h=\lim_{n\to\infty}h_n.
$$

Each $h_n$ is admissible and dominates $u_n$, so its integral also tends to $M$. By the [[convergence-theorems-of-integration|monotone convergence theorem]], $h\mu\le\eta$ and $\int_X h\,\mathrm d\mu=M$.

It remains to show that the residual measure $\lambda=\eta-h\mu$ vanishes. If some mass remains, where can we increase $h$ without violating any of the inequalities?

Since $\lambda(X)>0$ and $\mu(X)<\infty$, we can choose $\varepsilon>0$ with $\lambda(X)>\varepsilon\mu(X)$. Let $H$ be the positive set in a Hahn decomposition of $\lambda-\varepsilon\mu$. Since this signed measure is nonpositive on the complement,

$$
\lambda(H)-\varepsilon\mu(H)>0.
$$

In particular $\lambda(H)>0$. From $0\le\lambda\le\eta\ll\mu$ we obtain $\mu(H)>0$. For every measurable $A$, positivity on $A\cap H$ gives

$$
\begin{aligned}
&\int_A(h+\varepsilon\mathbf1_H)\,\mathrm d\mu\\
&=\int_A h\,\mathrm d\mu+\varepsilon\mu(A\cap H)\\
&\le\int_A h\,\mathrm d\mu+\lambda(A\cap H)\\
&\le\int_A h\,\mathrm d\mu+\lambda(A)=\eta(A).
\end{aligned}
$$

The new function is admissible, yet its integral has increased by $\varepsilon\mu(H)>0$, contradicting the definition of $M$. Thus $\eta=h\mu$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=6.35cm,y=1.85cm,>=stealth,font=\large,line cap=round]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \begin{scope}
    \fill[rust!15] (0,0)--(0,-1)--(.5,0)--cycle;
    \fill[sea!16] (.5,0)--(1,1)--(1,0)--cycle;
    \draw[densely dotted,gray] (0,1)--(1,1)--(1,0);
    \draw[->] (0,0)--(1.085,0) node[right] {$x$};
    \draw[->] (0,-1.08)--(0,1.28);
    \draw[rust,very thick] (0,-1)--(.5,0);
    \draw[sea,very thick] (.5,0)--(1,1);
    \node[left] at (0,-1) {$-1$};
    \node[left] at (0,0) {$0$};
    \node[left] at (0,1) {$1$};
    \node[below] at (.50,-.04) {$1/2$};
    \node[below] at (1,0) {$1$};
    \node at (.45,.69) {$2x-1$};
    \node[text=rust] at (.155,-.295) {$-1/4$};
    \node[text=sea] at (.845,.295) {$1/4$};
  \end{scope}
  \begin{scope}[yshift=-5.30cm]
    \fill[rust!15] (0,0)--(0,1)--(.5,0)--cycle;
    \fill[sea!16] (.5,0)--(1,1)--(1,0)--cycle;
    \draw[densely dotted,gray] (0,1)--(1,1)--(1,0);
    \draw[->] (0,0)--(1.085,0) node[right] {$x$};
    \draw[->] (0,-.11)--(0,1.34);
    \draw[rust,very thick] (0,1)--(.5,0);
    \draw[sea,very thick] (.5,0)--(1,1);
    \node[left] at (0,0) {$0$};
    \node[left] at (0,1) {$1$};
    \node[below] at (.5,0) {$1/2$};
    \node[below] at (1,0) {$1$};
    \node at (.50,.70) {$|2x-1|$};
    \node[text=rust] at (.155,.295) {$1/4$};
    \node[text=sea] at (.845,.295) {$1/4$};
  \end{scope}
\end{tikzpicture}
```

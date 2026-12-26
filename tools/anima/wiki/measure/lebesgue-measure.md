+++
order = 3
catalog_order = 465
related = ["sigma-algebra-and-measurable-space", "measure-and-caratheodory-extension", "measurable-function", "lebesgue-integral", "radon-nikodym-and-lebesgue-decomposition"]
keywords = [
  "Lebesgue 外测度", "Lebesgue outer measure", "勒贝格测度", "零测集", "null set", "平移不变性",
  "Cantor 三分集", "Cantor set", "Vitali 不可测集", "Vitali set", "Haar 测度",
]
passages = [
  { url = "/learning/stochastic.pdf#page=19", order = 85 },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=19"
zh = "随机过程与金融市场 PDF · 定义 1.24–1.26"
en = "Stochastic Processes and Financial Markets PDF · Definitions 1.24–1.26"

[[references]]
author = "Terence Tao"
title = "245A, Notes 1: Lebesgue measure"
url = "https://terrytao.wordpress.com/2010/09/09/245a-notes-1-lebesgue-measure/"
lang = "en"
locators = [{ locator = "Exercises 19–21" }]
+++

# Lebesgue 测度

Lebesgue 测度把区间的长度推广到更一般的集合。例如，有理数在 $[0,1)$ 中稠密。单看这个区间里的有理数，它们合起来有多长？

若用有限个有界区间盖住这些有理数，再给每个区间补上端点，就能盖住整个 $[0,1]$。这是因为有限个闭区间的并仍是闭集，包含这些有理数就得包含它们的闭包。补上端点不改变区间的长度，所以原来那些区间的总长至少是 $1$。

如果允许用可列多个区间，就可以给每个有理数单独分配一小段。只要让各段的长度减小得足够快，总长就能任意小。

在实直线上，用一列有界区间覆盖给定的集合，把这些区间的长度加起来。对所有这样的覆盖取总长的下确界，就得到这个集合的 **Lebesgue 外测度**。这样算会不会连区间本身的长度也低估了？换到平面上，用矩形的面积代替区间的长度，也会遇到同一个问题。

## 定义

设 $d\ge 1$ 是整数。在 $\mathbb R^d$ 中，记有界半开矩形 $I$ 的体积为 $|I|$，即

$$
I=\prod_{i=1}^d[a_i,b_i),\qquad
|I|=\prod_{i=1}^d(b_i-a_i),
$$

其中 $a_i\le b_i$。若某个 $a_i=b_i$，则 $I=\varnothing$。

给定 $E\subseteq\mathbb R^d$，考虑由有界半开矩形组成的序列 $(I_n)_{n\ge1}$。若

$$
E\subseteq\bigcup_{n=1}^\infty I_n,
$$

就称 $(I_n)$ 为 $E$ 的一个覆盖。记所有此类覆盖组成的集合为 $\mathcal C(E)$。定义 $E$ 的 **Lebesgue 外测度**为

$$
\lambda_d^*(E)=\inf_{(I_n)\in\mathcal C(E)}
\sum_{n=1}^\infty |I_n|.
$$

设 $A\subseteq\mathbb R^d$。若 $A$ 对每个 $E\subseteq\mathbb R^d$ 都满足 [[measure-and-caratheodory-extension|Carathéodory 可测性条件]]

$$
\lambda_d^*(E)=\lambda_d^*(E\cap A)+\lambda_d^*(E\setminus A),
$$

就称 $A$ 为 **Lebesgue 可测集**。记所有这样的集合组成的 $\sigma$-代数为 $\mathcal L(\mathbb R^d)$。外测度在其上的限制

$$
\lambda_d=\lambda_d^*|_{\mathcal L(\mathbb R^d)}
$$

称为 $d$ 维 **Lebesgue 测度**。

## 例子

**可数集.** 把 $[0,1)$ 中的有理数排成一列 $q_1,q_2,\ldots$。给定 $\varepsilon>0$，取

$$
I_n=[q_n,q_n+2^{-n}\varepsilon).
$$

每个 $q_n$ 都在 $I_n$ 里，且 $\sum_{n\ge1}|I_n|=\varepsilon$。由于 $\varepsilon$ 可以任意小，$\mathbb Q\cap[0,1)$ 的外测度为零。同样的办法适用于实直线上的任意可数集。

外测度为零的集合 $A$ 一定可测。事实上，对任意 $E$，有 $\lambda_d^*(E\cap A)=0$。由单调性和次可加性，

$$
\lambda_d^*(E\setminus A)\le\lambda_d^*(E)
\le 0+\lambda_d^*(E\setminus A).
$$

两端相等，所以 $A$ 满足可测性条件。零测集的任意子集也有零外测度，因而都可测。

实直线上的可数集都是零测集。反过来，零测集一定可数吗？

**Cantor 三分集.** 从 $C_0=[0,1]$ 出发，每步把余下的每个闭区间三等分，去掉中间的开区间。记第 $n$ 步余下的集合为 $C_n$。

![四行线段分别表示单位区间和前三步留下的区间。各行依次有 1、2、4、8 段，右侧标出的总长依次为 1、2/3、4/9、8/27。](#fig-1)
*虚线表示这一步去掉的中间三分之一。第 $n$ 步留下 $2^n$ 个闭区间，每个长 $3^{-n}$。*

图中每一步都保留了上一步总长的 $2/3$。由下文的矩形测度公式，半开区间的测度就是它的长度。单点的测度为零，补上右端点不改变测度，所以图中的闭区间也可以按长度计算。

各步留下的集合递减，它们的交集 $C=\bigcap_{n\ge0}C_n$ 称为 **Cantor 三分集**。因为 $\lambda_1(C_0)=1<\infty$，由测度的从上连续性可得

$$
\lambda_1(C)=\lim_{n\to\infty}(2/3)^n=0.
$$

要看 $C$ 有多少点，可以从图中第一行开始，每步选左边或右边的一段，再在选中的区间里继续选。这样得到的闭区间套的长度趋于零，恰好确定 $C$ 中的一点。反过来，左右两段互不相交，所以 $C$ 中的每个点也唯一确定了每步的选择。把左、右分别记成 $0,2$，就得到了该点只用这两个数字的三进制展开，例如 $1=(0.222\ldots)_3$。因此 $C$ 与所有无穷二元序列的集合等势，基数是 $\mathfrak c=2^{\aleph_0}$。

$C$ 的每个子集都 Lebesgue 可测。它们也都是 Borel 集吗？可以比较这两类集合的基数。

实直线上，有理端点的开区间构成可数拓扑基。从这些基本开集出发，用一棵可数树记录取补和作可列并的过程。给一列这样的树添一个共同的根，就能记录可列并，取补也只需添一个节点。能这样记录的集合构成包含所有基本开集的 $\sigma$-代数，因而每个 Borel 集都有这样的记录。

给节点编号后，连线可以用自然数对的集合表示，每个节点的标签可以从可数多个基本开集和两种运算中选取。这样的记录至多有 $\mathfrak c$ 种，而 $C$ 有 $2^{\mathfrak c}$ 个子集，所以其中有些子集不是 Borel 集。结合下文证明的 Borel 集的可测性，得到

$$
\mathcal B(\mathbb R)\subsetneq\mathcal L(\mathbb R).
$$

**Vitali 集.** Cantor 三分集的测度为零，所以它的每个子集都可测。换成单位区间，它的每个子集还都 Lebesgue 可测吗？在 $[0,1)$ 上规定

$$
x\sim y\quad\Longleftrightarrow\quad x-y\in\mathbb Q.
$$

用选择公理从每个等价类中取一点，组成集合 $V$。这样一来，对不同的有理数 $r$，平移集 $V+r$ 两两不交。若 $v+r=w+s$，其中 $v,w\in V$，$r,s\in\mathbb Q$，则 $v-w=s-r\in\mathbb Q$，于是 $v=w$，从而 $r=s$。

另一方面，$[0,1)$ 中的每个点与它的代表元之差都属于 $D=\mathbb Q\cap(-1,1)$。因此

$$
[0,1)\subseteq\bigsqcup_{r\in D}(V+r)\subseteq[-1,2).
$$

若 $V$ 可测，由下文的平移不变性和测度的可列可加性，

$$
1\le\sum_{r\in D}\lambda_1(V)\le3.
$$

然而可列无穷个相同的非负数之和只能是零或无穷大。故 $V$ 不可测。

## 性质

**命题（矩形的测度）.** 每个有界半开矩形 $I$ 都可测，且

$$
\lambda_d(I)=|I|.
$$

空集的情形由定义可知。设 $I$ 非空，先看可测性。任取 $E\subseteq\mathbb R^d$ 及其覆盖 $(I_n)\in\mathcal C(E)$。沿 $I$ 各个面所在的超平面，把每个 $I_n$ 切成有限个互不相交的半开矩形。切分前后总体积相同。落在 $I$ 内外的两组小矩形分别覆盖 $E\cap I$ 与 $E\setminus I$，故

$$
\lambda_d^*(E\cap I)+\lambda_d^*(E\setminus I)
\le\sum_n |I_n|.
$$

对所有覆盖取下确界，右边就成为 $\lambda_d^*(E)$。反向不等式由次可加性得到，故 $I$ 可测。由于这些矩形生成 Borel $\sigma$-代数，所有 Borel 集也都可测。

用 $I$ 自己覆盖 $I$，就有 $\lambda_d(I)\le|I|$。要回答引言中的问题，还得说明所有可列覆盖的总体积都不小于 $|I|$。

先看有限个矩形覆盖一个矩形的情形。沿各坐标轴，按原矩形和覆盖矩形的所有端点分割，得到一个有限网格。只要覆盖矩形与某个小块的内部相交，就包含小块的整个内部。每个小块的体积按边长之积计算。将各个覆盖矩形的体积相加时，原矩形中的每个小块就至少算了一次。这个比较与矩形是否包含各个面无关。

为了把可列覆盖化成有限覆盖，取 $(I_n)\in\mathcal C(I)$。给定 $\varepsilon>0$，把 $I$ 缩成闭矩形 $K\subseteq I$，再把每个 $I_n$ 扩成开矩形 $U_n\supseteq I_n$，使

$$
\begin{aligned}
|I|-|K|&<\varepsilon,\\
|U_n|-|I_n|&<2^{-n}\varepsilon.
\end{aligned}
$$

由于 $K$ 紧，开覆盖 $(U_n)$ 有有限子覆盖。用刚才的网格比较可知，$|K|$ 不超过这个有限子覆盖的总体积，当然也不超过全部 $U_n$ 的总体积。因此

$$
\begin{aligned}
|I|&\le |K|+\varepsilon\\
&\le\sum_n |U_n|+\varepsilon\\
&\le\sum_n |I_n|+2\varepsilon.
\end{aligned}
$$

令 $\varepsilon\downarrow0$，再对覆盖取下确界，即得 $|I|\le\lambda_d(I)$。

**正则性与完备化.** 计算外测度时，可以改用有界开矩形覆盖。像刚才那样把第 $n$ 个半开矩形扩大成开矩形，增加的体积小于 $2^{-n}\varepsilon$，总共增加的体积就不超过 $\varepsilon$。反过来，给开矩形的每个因子补上左端点，就得到体积相同、包含原矩形的半开矩形。两种覆盖给出的下确界因而相同。

由此可以用开集从外面逼近可测集 $E$。若 $\lambda_d(E)<\infty$，给定 $\varepsilon>0$，选取总体积小于 $\lambda_d(E)+\varepsilon$ 的开矩形覆盖。它们的并是开集 $U\supseteq E$，由次可加性知 $\lambda_d(U)<\lambda_d(E)+\varepsilon$，故 $\lambda_d(U\setminus E)<\varepsilon$。

若 $E$ 的测度无穷，就把上述办法用在各个 $E_m=E\cap[-m,m)^d$ 上。对每个 $m\ge1$ 取开集 $U_m\supseteq E_m$，使 $\lambda_d(U_m\setminus E_m)<2^{-m}\varepsilon$。令 $U=\bigcup_m U_m$，由

$$
U\setminus E\subseteq\bigcup_m(U_m\setminus E_m)
$$

仍得 $\lambda_d(U\setminus E)<\varepsilon$。对 $E$ 的补集也这样做，把所得开集取补，就得到闭集 $F_\varepsilon\subseteq E$，满足 $\lambda_d(E\setminus F_\varepsilon)<\varepsilon$。

取一列趋于零的误差，把相应的开集取交、闭集取并，便得到 $G_\delta$ 集 $G$ 和 $F_\sigma$ 集 $F$，满足

$$
F\subseteq E\subseteq G,\qquad\lambda_d(G\setminus F)=0.
$$

因此 $E$ 是 Borel 集 $F$ 与 $E\setminus F$ 的并，而 $E\setminus F$ 是 Borel 零测集 $G\setminus F$ 的子集。反过来，Borel 零测集的每个子集都 Lebesgue 可测。因此，把 Lebesgue 测度限制在 Borel 集上，再取**完备化**，就得到原来的 Lebesgue 测度。

要用紧集从内部逼近 $E$，先固定 $\varepsilon>0$，取上面的闭集 $F_\varepsilon$。紧集 $F_\varepsilon\cap[-m,m]^d$ 随 $m$ 递增到 $F_\varepsilon$。由测度的从下连续性，它们的测度趋于 $\lambda_d(F_\varepsilon)$。再令 $\varepsilon\downarrow0$，结合前面用开集逼近 $E$ 的结果，就有

$$
\begin{aligned}
\lambda_d(E)&=\sup_{K\subseteq E}\lambda_d(K)\\
&=\inf_{U\supseteq E}\lambda_d(U),
\end{aligned}
$$

其中 $K$ 遍历紧集，$U$ 遍历开集。

**平移与线性变换.** 把覆盖 $E$ 的所有矩形同时平移 $v\in\mathbb R^d$，就得到 $E+v$ 的一个覆盖，总体积不变。反过来，把 $E+v$ 的覆盖平移 $-v$ 就得到 $E$ 的覆盖。因此

$$
\lambda_d^*(E+v)=\lambda_d^*(E).
$$

把可测性条件中的测试集也作相同的平移，可见可测集平移后仍可测，而且测度不变。

若 $T\colon\mathbb R^d\to\mathbb R^d$ 是可逆线性映射，$E$ 是 Lebesgue 可测集，则 $T(E)$ 可测，且

$$
\lambda_d(T(E))=|\det T|\,\lambda_d(E).
$$

先看 Borel 集。可逆线性映射是同胚，因而把 Borel 集映到 Borel 集。交换坐标不改变开矩形的体积，沿某一坐标轴伸缩则使体积乘以伸缩系数的绝对值。即使系数为负，开矩形的像也仍是开矩形。对变换及其逆变换各比较一次开矩形覆盖，就知道对 Borel 集也有相同的结论。

再把一个坐标的倍数加到另一个坐标上。固定其余坐标后，沿后一坐标轴的截面只发生平移，长度不变。由 [[product-measure-and-fubini-tonelli|Tonelli 定理]]，把这些截面的长度积分就得到总体积，所以这种变换也保持体积。把 $T$ 分解为上述初等变换的复合，就得到行列式公式。特别地，正交变换保持体积。

行列式公式还说明，可逆线性映射把 Borel 零测集映到 Borel 零测集。一般的 Lebesgue 可测集 $E$ 可以像上面那样分成 Borel 集 $F$ 和零测集 $E\setminus F$。后一部分包含在 Borel 零测集 $G\setminus F$ 中，所以它的像仍是零测集。因此 $T(E)$ 可测，且行列式公式仍成立。

若 $T$ 不可逆，它的像落在过原点的某个超平面内。用正交变换可以把这个超平面变成坐标超平面。沿垂直方向取截面，每个截面都只有一个点，所以坐标超平面的测度为零。由完备性，$T(E)$ 也可测。即使 $\lambda_d(E)=\infty$，仍有 $\lambda_d(T(E))=0$。

这里的目标空间也是 $\mathbb R^d$。若改为投影到低维空间，可测集的像甚至可能不可测。例如，取前面的 Vitali 集 $V$。集合 $V\times\{0\}$ 包含在平面中的横轴上，因而是平面零测集。投影 $(x,y)\mapsto x$ 却把它映到直线上的不可测集 $V$。

## 关联

**Haar 测度.** 把 $\lambda_d$ 限制在 Borel 集上，就得到加法群 $(\mathbb R^d,+)$ 上的 Haar 测度。任何非零的平移不变 Radon 测度都是它的正常数倍。规定单位立方体的测度为 $1$，就得到了定义卷积和 Fourier 变换时常用的归一化。

**联合概率密度.** 设 $X$ 是取值于 $\mathbb R^d$ 的随机向量。它的分布 $P_X$ 定义在 Borel $\sigma$-代数上，所以也把 $\lambda_d$ 限制在这个 $\sigma$-代数上。此时 $P_X$ 有限，$\lambda_d$ 是 $\sigma$-有限的。由 [[radon-nikodym-and-lebesgue-decomposition|Radon–Nikodym 定理]]，$P_X$ 关于 $\lambda_d$ 绝对连续，当且仅当存在非负 Borel 函数 $f$，使每个 Borel 集 $B\subseteq\mathbb R^d$ 都满足

$$
P_X(B)=\int_B f\,d\lambda_d.
$$

称这样的 $f$ 为 $X$ 的联合概率密度。取 $B=\mathbb R^d$ 可知 $f$ 的积分为 $1$。同一分布的任意两个密度几乎处处相等。

# Lebesgue measure

Lebesgue measure extends the notion of length beyond intervals. For instance, the rationals are dense in $[0,1)$. How much of the interval's length do they occupy?

Suppose we cover these rationals by finitely many bounded intervals. Adding the endpoints gives a finite union of closed intervals. This union is closed, so it contains the closure of the rationals in question, namely $[0,1]$. Since adding endpoints does not change the lengths, the original intervals must have total length at least $1$.

With countably many intervals available, we can give each rational point its own interval. By making the lengths decrease fast enough, we can make their sum as small as we like.

For any set on the line, the infimum of the total lengths of its countable interval covers is its **Lebesgue outer measure**. Could this procedure underestimate the length of an interval itself? The same question arises in the plane when we replace intervals by rectangles and length by area.

## Definition

Let $d$ be a positive integer. Write $|I|$ for the volume of a bounded half-open box $I$ in $\mathbb R^d$,

$$
I=\prod_{i=1}^d[a_i,b_i),\qquad
|I|=\prod_{i=1}^d(b_i-a_i),
$$

where $a_i\le b_i$. The box is empty if $a_i=b_i$ for some $i$.

For $E\subseteq\mathbb R^d$, let $\mathcal C(E)$ be the set of all sequences $(I_n)_{n\ge1}$ of bounded half-open boxes with

$$
E\subseteq\bigcup_{n=1}^\infty I_n.
$$

The **Lebesgue outer measure** of $E$ is

$$
\lambda_d^*(E)=\inf_{(I_n)\in\mathcal C(E)}
\sum_{n=1}^\infty |I_n|.
$$

A set $A\subseteq\mathbb R^d$ is **Lebesgue measurable** if it satisfies the [[measure-and-caratheodory-extension|Carathéodory criterion]]

$$
\lambda_d^*(E)=\lambda_d^*(E\cap A)+\lambda_d^*(E\setminus A)
$$

for every $E\subseteq\mathbb R^d$. Write $\mathcal L(\mathbb R^d)$ for the $\sigma$-algebra of such sets. The restriction

$$
\lambda_d=\lambda_d^*|_{\mathcal L(\mathbb R^d)}
$$

is **$d$-dimensional Lebesgue measure**.

## Examples

**Countable sets.** Enumerate the rationals in $[0,1)$ as $q_1,q_2,\ldots$. Given $\varepsilon>0$, take

$$
I_n=[q_n,q_n+2^{-n}\varepsilon).
$$

Each $I_n$ contains $q_n$, and $\sum_{n\ge1}|I_n|=\varepsilon$. Since $\varepsilon$ can be arbitrarily small, these rationals form a set of outer measure zero. The same construction works for any countable set on the line.

Every set $A$ of outer measure zero is measurable. Indeed, for any $E$ we have $\lambda_d^*(E\cap A)=0$. Monotonicity and subadditivity give

$$
\lambda_d^*(E\setminus A)\le\lambda_d^*(E)
\le 0+\lambda_d^*(E\setminus A).
$$

Equality holds throughout, so $A$ satisfies the measurability criterion. Every subset of a null set also has outer measure zero and is therefore measurable.

Every countable set on the line is a null set. Must every null set be countable?

**The Cantor set.** Start with $C_0=[0,1]$ and remove the open middle third of each remaining interval at every step. Write $C_n$ for the set left after $n$ steps.

![Four rows show the unit interval and the first three stages of removal. They contain 1, 2, 4 and 8 intervals, respectively. The total lengths on the right are 1, 2/3, 4/9 and 8/27.](#fig-1)
*Dashes mark the middle third removed at that step. At step $n$ there are $2^n$ closed intervals of length $3^{-n}$.*

At each step we retain two thirds of the previous total length. By the box formula proved below, a half-open interval has measure equal to its length. A singleton has measure zero, so adding the right endpoint leaves the measure unchanged. We can therefore use the lengths of the closed intervals in the figure.

The remaining sets decrease to their intersection $C=\bigcap_{n\ge0}C_n$, the **Cantor ternary set**. Since $\lambda_1(C_0)=1$, continuity from above gives

$$
\lambda_1(C)=\lim_{n\to\infty}(2/3)^n=0.
$$

How many points remain in $C$? Starting in the top row, choose the left or right interval at each step and continue inside it. The resulting nested closed intervals have lengths tending to zero and determine a unique point of $C$. Conversely, the left and right intervals are disjoint, so each point of $C$ determines a unique sequence of choices. Writing $0$ for left and $2$ for right gives a ternary expansion using just these digits, as in $1=(0.222\ldots)_3$. Thus $C$ has as many points as there are infinite binary sequences, namely $\mathfrak c=2^{\aleph_0}$.

Every subset of $C$ is Lebesgue measurable. Are they all Borel sets? To answer this, compare the sizes of the two families.

The open intervals with rational endpoints form a countable base for the real line. Starting with basic open sets, we can record complements and countable unions in a countable tree. To record a countable union, attach the corresponding trees to a common root. A complement needs only one new node. The sets we can describe this way form a $\sigma$-algebra containing the base, so every Borel set has such a description.

Once we number the nodes, the edges form a set of pairs of natural numbers. Each node is labeled by a basic open set or one of the two operations. There are at most $\mathfrak c$ such records, whereas $C$ has $2^{\mathfrak c}$ subsets. Some subsets of $C$ are therefore not Borel. Since every Borel set is Lebesgue measurable, as shown below, we obtain

$$
\mathcal B(\mathbb R)\subsetneq\mathcal L(\mathbb R).
$$

**A Vitali set.** Every subset of the Cantor set is measurable because the Cantor set has measure zero. Is every subset of the unit interval Lebesgue measurable too? On $[0,1)$ put

$$
x\sim y\quad\Longleftrightarrow\quad x-y\in\mathbb Q.
$$

Use the axiom of choice to pick one representative from each equivalence class and call the resulting set $V$. Distinct rational translates of $V$ are disjoint. Indeed, if $v+r=w+s$ with $v,w\in V$ and $r,s\in\mathbb Q$, then $v-w=s-r\in\mathbb Q$, so $v=w$ and hence $r=s$.

Every point of $[0,1)$ differs from its representative by an element of $D=\mathbb Q\cap(-1,1)$. Thus

$$
[0,1)\subseteq\bigsqcup_{r\in D}(V+r)\subseteq[-1,2).
$$

If $V$ were measurable, translation invariance, proved below, and countable additivity would give

$$
1\le\sum_{r\in D}\lambda_1(V)\le3.
$$

An infinite sum of equal nonnegative terms can only be zero or infinite. Thus $V$ is not measurable.

## Properties

**Proposition (measure of a box).** Every bounded half-open box $I$ is measurable and

$$
\lambda_d(I)=|I|.
$$

The empty box satisfies the claim by definition. Suppose $I$ is nonempty. To prove measurability, take any $E\subseteq\mathbb R^d$ and any cover $(I_n)\in\mathcal C(E)$. Cut each $I_n$ along the hyperplanes containing the faces of $I$. This gives finitely many disjoint half-open boxes with the same total volume as $I_n$. The pieces inside and outside $I$ cover $E\cap I$ and $E\setminus I$, respectively, so

$$
\lambda_d^*(E\cap I)+\lambda_d^*(E\setminus I)
\le\sum_n |I_n|.
$$

Taking the infimum over covers gives $\lambda_d^*(E)$ on the right. Subadditivity gives the reverse inequality, so $I$ is measurable. Since these boxes generate the Borel $\sigma$-algebra, every Borel set is measurable.

Covering $I$ by itself gives $\lambda_d(I)\le|I|$. To answer the question in the introduction, we must show that no countable cover of $I$ can have total volume less than $|I|$.

First consider a finite cover of a box by boxes. In each coordinate, use all the endpoints of the original and covering boxes to form a finite grid. If a covering box meets the interior of a cell, it contains that entire interior. Each covering box has volume equal to the sum of the volumes of its cells, computed as products of side lengths. Adding over the covering boxes counts every cell of the original box at least once. This works whether or not the boxes include their faces.

To reduce a countable cover to the finite case, take $(I_n)\in\mathcal C(I)$. Given $\varepsilon>0$, shrink $I$ to a closed box $K\subseteq I$ and enlarge each $I_n$ to an open box $U_n\supseteq I_n$ so that

$$
\begin{aligned}
|I|-|K|&<\varepsilon,\\
|U_n|-|I_n|&<2^{-n}\varepsilon.
\end{aligned}
$$

Since $K$ is compact, its open cover $(U_n)$ has a finite subcover. The grid argument bounds $|K|$ by the total volume of this finite subcover, and hence by that of the full cover. Thus

$$
\begin{aligned}
|I|&\le |K|+\varepsilon\\
&\le\sum_n |U_n|+\varepsilon\\
&\le\sum_n |I_n|+2\varepsilon.
\end{aligned}
$$

Letting $\varepsilon\downarrow0$ and taking the infimum over covers gives $|I|\le\lambda_d(I)$.

**Regularity and completion.** We can also compute outer measure using bounded open boxes. As above, enlarge the $n$th half-open box to an open box with an increase in volume of less than $2^{-n}\varepsilon$. The total increase is at most $\varepsilon$. Conversely, adding the left endpoint to each factor of an open box gives a half-open box of the same volume containing it. The two infima therefore agree.

This lets us approximate a measurable set $E$ from outside by open sets. If $\lambda_d(E)<\infty$, take $\varepsilon>0$ and choose a cover by open boxes of total volume less than $\lambda_d(E)+\varepsilon$. Their union is an open set $U\supseteq E$. By subadditivity, $\lambda_d(U)<\lambda_d(E)+\varepsilon$, so $\lambda_d(U\setminus E)<\varepsilon$.

If $E$ has infinite measure, set $E_m=E\cap[-m,m)^d$. For each $m\ge1$ take an open set $U_m\supseteq E_m$ with $\lambda_d(U_m\setminus E_m)<2^{-m}\varepsilon$. Set $U=\bigcup_m U_m$. Since

$$
U\setminus E\subseteq\bigcup_m(U_m\setminus E_m),
$$

we still have $\lambda_d(U\setminus E)<\varepsilon$. Applying the same argument to the complement of $E$ and taking the complement of the resulting open set gives a closed set $F_\varepsilon\subseteq E$ with $\lambda_d(E\setminus F_\varepsilon)<\varepsilon$.

As the error tends to zero along a sequence, intersect the open sets and take the union of the closed sets. This yields a $G_\delta$ set $G$ and an $F_\sigma$ set $F$ such that

$$
F\subseteq E\subseteq G,\qquad\lambda_d(G\setminus F)=0.
$$

Thus $E$ is the union of the Borel set $F$ and a subset $E\setminus F$ of the Borel null set $G\setminus F$. Conversely, every subset of a Borel null set is Lebesgue measurable. Lebesgue measure is therefore the **completion** of its restriction to the Borel sets.

To approximate $E$ from within by compact sets, fix $\varepsilon>0$ and take the closed set $F_\varepsilon$ above. The compact sets $F_\varepsilon\cap[-m,m]^d$ increase to $F_\varepsilon$ as $m$ grows, so their measures tend to $\lambda_d(F_\varepsilon)$ by continuity from below. Letting $\varepsilon\downarrow0$ and using the outer approximation by open sets, we obtain

$$
\begin{aligned}
\lambda_d(E)&=\sup_{K\subseteq E}\lambda_d(K)\\
&=\inf_{U\supseteq E}\lambda_d(U),
\end{aligned}
$$

where $K$ ranges over compact sets and $U$ over open sets.

**Translations and linear maps.** Translating every box in a cover of $E$ by $v\in\mathbb R^d$ gives a cover of $E+v$ of the same total volume. Translating by $-v$ takes covers of $E+v$ back to covers of $E$. Thus

$$
\lambda_d^*(E+v)=\lambda_d^*(E).
$$

Translating the test sets in the Carathéodory criterion as well shows that translates of measurable sets are measurable and have the same measure.

If $T\colon\mathbb R^d\to\mathbb R^d$ is invertible and linear and $E$ is Lebesgue measurable, then $T(E)$ is measurable and

$$
\lambda_d(T(E))=|\det T|\,\lambda_d(E).
$$

First consider Borel sets. An invertible linear map is a homeomorphism, so it sends Borel sets to Borel sets. Exchanging coordinates preserves the volume of an open box, and scaling one coordinate multiplies it by the absolute value of the scale factor. Even for a negative scale factor, the image of an open box is again an open box. Comparing covers by open boxes under each map and its inverse gives the same volume rules for Borel sets.

Now add a multiple of one coordinate to another. With all other coordinates fixed, each section parallel to the latter axis is simply translated, so its length stays the same. By [[product-measure-and-fubini-tonelli|Tonelli's theorem]], integrating these lengths gives the volume, which is therefore unchanged. Factoring $T$ into these elementary transformations gives the determinant formula. In particular, orthogonal maps preserve volume.

The formula also shows that $T$ sends Borel null sets to Borel null sets. By the completion result above, any Lebesgue measurable set $E$ is the union of a Borel set $F$ and a subset of a Borel null set. The image of this subset lies in a Borel null set, so $T(E)$ is measurable and the determinant formula still holds.

If $T$ is singular, its range lies in a hyperplane through the origin. An orthogonal map sends this hyperplane to a coordinate hyperplane, which has measure zero since each perpendicular section is a singleton. By completeness $T(E)$ is measurable, and $\lambda_d(T(E))=0$ even when $\lambda_d(E)=\infty$.

Here the target is still $\mathbb R^d$. Under projection to a lower-dimensional space, the image of a measurable set can even be nonmeasurable. Take the Vitali set $V$ above. The set $V\times\{0\}$ lies on the horizontal axis and hence has planar measure zero. Yet its image under $(x,y)\mapsto x$ is the nonmeasurable set $V$ on the line.

## Connections

**Haar measure.** The restriction of $\lambda_d$ to the Borel sets is a Haar measure on the additive group $(\mathbb R^d,+)$. Every nonzero translation-invariant Radon measure on this group is a positive multiple of it. Giving the unit cube measure $1$ yields the usual normalization for convolution and Fourier analysis.

**Joint probability densities.** Let $X$ be a random vector in $\mathbb R^d$. Its law $P_X$ is defined on the Borel $\sigma$-algebra, so we restrict $\lambda_d$ to that same $\sigma$-algebra. The measure $P_X$ is finite and $\lambda_d$ is $\sigma$-finite. By the [[radon-nikodym-and-lebesgue-decomposition|Radon–Nikodym theorem]], $P_X$ is absolutely continuous with respect to $\lambda_d$ if and only if there exists a nonnegative Borel function $f$ such that for every Borel set $B\subseteq\mathbb R^d$,

$$
P_X(B)=\int_B f\,d\lambda_d.
$$

Such an $f$ is a joint probability density of $X$. Taking $B=\mathbb R^d$ shows that $f$ integrates to $1$. Any two densities of the same law agree almost everywhere.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=0.19cm, y=0.92cm, line cap=butt, font=\small]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \foreach \i/\len in {0/1,1/{2/3},2/{4/9},3/{8/27}} {
    \node[left=4pt] at (0,-\i) {$C_{\i}$};
    \node[right=5pt, text=sea] at (27,-\i) {$\lambda_1(C_{\i})=\len$};
  }
  \tikzset{kept/.style={sea,line width=2.6pt},cut/.style={rust!65,densely dashed,line width=.75pt}}
  \draw[kept] (0,0) -- (27,0);
  \draw[cut] (9,-1) -- (18,-1);
  \foreach \a in {0,18} {
    \draw[kept] (\a,-1) -- ++(9,0);
    \draw[cut] (\a+3,-2) -- ++(3,0);
  }
  \foreach \a in {0,6,18,24} {
    \draw[kept] (\a,-2) -- ++(3,0);
    \draw[cut] (\a+1,-3) -- ++(1,0);
  }
  \foreach \a in {0,2,6,8,18,20,24,26} \draw[kept] (\a,-3) -- ++(1,0);
\end{tikzpicture}
```

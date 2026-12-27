+++
order = 3
catalog_order = 465
related = ["sigma-algebra-and-measurable-space", "measure-and-caratheodory-extension", "measurable-function", "lebesgue-integral", "radon-nikodym-and-lebesgue-decomposition"]
keywords = [
  "Lebesgue 外测度", "Lebesgue outer measure", "勒贝格测度", "零测集", "null set", "平移不变性",
  "Cantor 三分集", "Cantor set", "Vitali 不可测集", "Vitali set", "Haar 测度",
  "Lebesgue 可测集", "Lebesgue measurable set", "Lebesgue σ-代数", "Lebesgue sigma-algebra",
]
passages = [
  { url = "/learning/stochastic.pdf#page=19", order = 85 },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=19"
zh = "随机过程与金融市场 PDF · 定义 1.24–1.26（Lebesgue 外测度、可测集与测度）"
en = "Stochastic Processes and Financial Markets PDF · Definitions 1.24–1.26 (Lebesgue outer measure, measurable sets and measure)"

[[references]]
author = "Terence Tao"
title = "245A, Notes 1: Lebesgue measure"
url = "https://terrytao.wordpress.com/2010/09/09/245a-notes-1-lebesgue-measure/"
lang = "en"
locators = [{ locator = "Exercises 19–21" }]

[[references]]
author = "David Marker"
title = "Descriptive Set Theory"
url = "https://homepages.math.uic.edu/~marker/math512/dst.pdf"
lang = "en"
locators = [{ locator = "Borel codes, Definitions 7.1–7.2", page = 62 }, { locator = "Exercise 7.3", page = 63 }]
+++

# Lebesgue 测度

Lebesgue 测度把区间的长度推广到更一般的集合。以 $[0,1)$ 中的有理数为例。每个非空开子区间里都有有理数，这些点合起来有多长？

若用有限个有界区间盖住这些有理数，再给每个区间补上端点，就能盖住整个 $[0,1]$。这是因为有限个闭区间的并仍是闭集，包含这些有理数就得包含它们的闭包。补上端点不改变区间的长度，所以原来那些区间的总长至少是 $1$。

如果允许用可列个区间，结果就不同了。把这些有理数排成一列，每个点用一个区间来盖。我们可以事先把总长定得任意小。第一个区间用去总长的一半，以后每个区间用去剩余长度的一半。

给定实直线上的任意集合，用一列有界半开区间来覆盖它。对所有这样的覆盖取总长的下确界，就得到这个集合的 **Lebesgue 外测度**。若要覆盖的集合本身就是半开区间，这个下确界会不会比它的长度还小？

平面上也有同样的问题。用一列矩形覆盖一个矩形，这列矩形的面积之和会不会小于原矩形的面积？在 $\mathbb R^d$ 中，我们用半开矩形和它们的体积来作同样的比较。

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

每个 $q_n$ 都在 $I_n$ 里，且 $\sum_{n\ge1}|I_n|=\varepsilon$。无论 $\varepsilon$ 多小，都能这样选取一列区间，因此 $\mathbb Q\cap[0,1)$ 的外测度为零。这里仅用到这些点可以逐个列出，所以实直线上的任意可数集都有零外测度。

要说这些集合的测度为零，还须说明它们可测。一般地，若 $A\subseteq\mathbb R^d$ 的外测度为零，则对任意 $E\subseteq\mathbb R^d$ 都有 $\lambda_d^*(E\cap A)=0$。由单调性和次可加性，

$$
\lambda_d^*(E\setminus A)\le\lambda_d^*(E)
\le 0+\lambda_d^*(E\setminus A).
$$

两端相等，所以 $A$ 满足可测性条件，且 $\lambda_d(A)=0$。这样的集合称为**零测集**。零测集的任意子集也有零外测度，因而都可测。

实直线上的可数集都是零测集。反过来，零测集一定可数吗？

**Cantor 三分集.** 从 $C_0=[0,1]$ 出发，每步把余下的每个闭区间三等分，去掉中间的开区间。记第 $n$ 步余下的集合为 $C_n$。

![四行线段分别表示单位区间和前三步留下的区间。各行依次有 1、2、4、8 段，右侧标出的总长依次为 1、2/3、4/9、8/27。](#fig-1)
*虚线标出这一步去掉的中间三分之一，右侧的数是本行所留区间的总长。第 $n$ 步留下 $2^n$ 个闭区间，每个长 $3^{-n}$。*

图中留下的都是闭区间。由下文的矩形测度公式，半开区间的测度等于它的长度。补上右端点只添了一个零测集，所以闭区间的测度也等于它的长度。同一行的闭区间两两不交，因此 $C_n$ 的测度就是这些区间的总长 $(2/3)^n$。

各步留下的集合递减，它们的交集 $C=\bigcap_{n\ge0}C_n$ 称为 **Cantor 三分集**。因为 $\lambda_1(C_0)=1<\infty$，由测度的从上连续性可得

$$
\lambda_1(C)=\lim_{n\to\infty}(2/3)^n=0.
$$

那么 $C$ 中还剩下多少点？从图中第一行的 $[0,1]$ 开始，每步选左、右两段中的一段，再在选中的区间里继续选。所得闭区间套的长度趋于零，恰好确定 $C$ 中的一点。反过来，由于左右两段互不相交，$C$ 中的每个点也唯一确定了每步的选择。于是 $C$ 与所有无穷二元序列组成的集合等势，基数为 $\mathfrak c=2^{\aleph_0}$。

从所选区间的左端点还能读出这个点的三进制展开。第 $n$ 步若选左段，左端点不变。若选右段，左端点就向右移动 $2\cdot3^{-n}$。记两种选择分别为 $a_n=0$ 和 $a_n=2$。这些左端点的极限就是选出的点
$$
x=\sum_{n=1}^{\infty}a_n3^{-n}.
$$
例如，一直选右段就得到 $1=(0.222\ldots)_3$。

$C$ 是零测集，所以它的每个子集都 Lebesgue 可测。这些子集是否都是 Borel 集？$C$ 有 $2^{\mathfrak c}$ 个子集。要估计实直线上有多少个 Borel 集，可以用树来记录从基本开集出发构造它们的步骤。

在实直线上，端点都是有理数的开区间构成可数基。取一棵至多有可数个节点的有根树，在每片叶子上标一个基本开集。其余节点有两种标记。标着“取补”的节点只有一个子节点，表示对这个子节点所代表的集合取补。标着“取并”的节点表示把各个子节点所代表的集合取并。我们要求从根出发沿子节点往下走，无论怎样选，最终都会到达叶子。各条路径的长度不必有共同的上限。

每棵这样的树都能确定唯一的集合。要看这一点，可以考察以各个节点为根的子树。叶子所表示的集合已经给定。若某个节点的每个直接子节点都确定了唯一的集合，按该节点标明的运算就能确定它所表示的唯一集合。因此，若树根不能确定唯一的集合，就有一个直接子节点也不能。这样一直选下去，就会得到一条无穷分支，与要求矛盾。

只用一个节点就能表示基本开集。要取补，就给原来的树添一个标着“取补”的新根。要取可列并，就把相应的树接在一个标着“取并”的新根下。新树的节点仍至多可数。从新根往下走一步就进入了原来的一棵树，所以新树也没有无穷分支。因此能这样表示的集合构成包含所有基本开集的 $\sigma$-代数，每个 Borel 集都有这样的表示。

用自然数给节点编号，根的编号取 $0$。用父节点和子节点的编号记录一条边。标签也只有可数种，可以用节点编号和标签编号记录每处标记。这样，一棵树可以用两组自然数对来记录。由于自然数对只有可数多个，所有记录至多有 $\mathfrak c$ 种。由 Cantor 定理，$2^{\mathfrak c}>\mathfrak c$，所以 $C$ 的子集中有些不是 Borel 集。结合下文证明的 Borel 集的可测性，得到

$$
\mathcal B(\mathbb R)\subsetneq\mathcal L(\mathbb R).
$$

**Vitali 集.** 刚才从 $C$ 的测度为零推出了它的每个子集都可测。若把 $C$ 换成单位区间，是否每个子集仍然可测？在 $[0,1)$ 上规定

$$
x\sim y\quad\Longleftrightarrow\quad x-y\in\mathbb Q.
$$

用选择公理从每个等价类中取一点，组成集合 $V$。这样一来，对不同的有理数 $r$，平移集 $V+r$ 两两不交。若 $v+r=w+s$，其中 $v,w\in V$，$r,s\in\mathbb Q$，则 $v-w=s-r\in\mathbb Q$，于是 $v=w$，从而 $r=s$。

令 $D=\mathbb Q\cap(-1,1)$。$[0,1)$ 中的每个点与它的代表元之差都属于 $D$，所以当 $r$ 遍历 $D$ 时，平移集 $V+r$ 就覆盖了 $[0,1)$。又因为 $V\subseteq[0,1)$，这些平移集都包含在 $[-1,2)$ 中。于是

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

先看有限个矩形覆盖一个矩形的情形。沿各坐标轴，按原矩形和覆盖矩形的所有端点分割，得到一个有限网格。只要覆盖矩形与某个小块的内部相交，就包含小块的整个内部。把每个矩形的边长写成各段长度之和，再展开边长的乘积，就得到各小块的体积之和。因此，将所有覆盖矩形的体积相加，原矩形中的每个小块就至少算了一次。这个比较与矩形是否包含各个面无关。

现在考虑可列覆盖 $(I_n)\in\mathcal C(I)$。要用刚才的网格比较，我们希望先选出有限个矩形来覆盖 $I$。可是半开矩形 $I$ 不一定紧，覆盖它的 $I_n$ 也未必是开集，不能直接用紧性来选取有限子覆盖。

为此，给定 $\varepsilon>0$，把 $I$ 缩成闭矩形 $K\subseteq I$，再把每个 $I_n$ 扩成开矩形 $U_n\supseteq I_n$。矩形体积是边长的乘积，所以只要各个面的移动足够小，就可以使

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

对每个 $n\ge1$，取 $\varepsilon=1/n$，把从外面逼近 $E$ 的开集记作 $O_n$。令
$$
G=\bigcap_{n\ge1}O_n,\qquad F=\bigcup_{n\ge1}F_{1/n}.
$$
这样 $G$ 是 $G_\delta$ 集，$F$ 是 $F_\sigma$ 集。对每个 $n$，$G\setminus E$ 和 $E\setminus F$ 的测度都小于 $1/n$，所以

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

若 $E$ 可测，要检验 $E+v$ 是否可测，只需把任意测试集先平移 $-v$，再用 $E$ 的可测性条件。由于平移不改变外测度，$E+v$ 也可测，而且与 $E$ 有相同的测度。

若 $T\colon\mathbb R^d\to\mathbb R^d$ 是可逆线性映射，$E$ 是 Lebesgue 可测集，则 $T(E)$ 可测，且

$$
\lambda_d(T(E))=|\det T|\,\lambda_d(E).
$$

先看 Borel 集。可逆线性映射是同胚，因而把 Borel 集映到 Borel 集。交换坐标不改变开矩形的体积，沿某一坐标轴伸缩则使体积乘以伸缩系数的绝对值。即使系数为负，开矩形的像也仍是开矩形。对变换及其逆变换各比较一次开矩形覆盖，就知道对 Borel 集也有相同的结论。

再把一个坐标的倍数加到另一个坐标上。例如在平面上，变换 $(x,y)\mapsto(x,y+cx)$ 在每条竖直线上只作平移，平移量是 $cx$。一般地，固定其余坐标后，沿被改变的坐标轴所取的截面也只发生平移，长度不变。由 [[product-measure-and-fubini-tonelli|Tonelli 定理]]，把这些截面的长度积分就得到总体积，所以这种变换也保持体积。

每个可逆线性映射都是上述初等变换的复合。每做一次变换，集合的体积就乘以相应行列式的绝对值。由于行列式对复合满足乘法公式，就得到了 $T$ 的行列式公式。特别地，正交变换保持体积。

行列式公式还说明，可逆线性映射把 Borel 零测集映到 Borel 零测集。一般的 Lebesgue 可测集 $E$ 可以像上面那样分成 Borel 集 $F$ 和零测集 $E\setminus F$。后一部分包含在 Borel 零测集 $G\setminus F$ 中，所以它的像仍是零测集。因此 $T(E)$ 可测，且行列式公式仍成立。

若 $T$ 不可逆，它的像落在过原点的某个超平面内。用正交变换可以把这个超平面变成坐标超平面。沿垂直方向取截面，每个截面都只有一个点，所以坐标超平面的测度为零。由完备性，$T(E)$ 也可测。即使 $\lambda_d(E)=\infty$，仍有 $\lambda_d(T(E))=0$。

这里的目标空间也是 $\mathbb R^d$。若改为投影到低维空间，可测集的像甚至可能不可测。例如，取前面的 Vitali 集 $V$。集合 $V\times\{0\}$ 包含在平面中的横轴上，因而是平面零测集。投影 $(x,y)\mapsto x$ 却把它映到直线上的不可测集 $V$。

## 关联

**Haar 测度.** 把 $\lambda_d$ 限制在 Borel 集上，就得到加法群 $(\mathbb R^d,+)$ 上的 Haar 测度。任何非零的平移不变 Radon 测度都是它的正常数倍。规定单位立方体的测度为 $1$，就得到了定义卷积和 Fourier 变换时常用的归一化。

**联合概率密度.** 设 $X$ 是取值于 $\mathbb R^d$ 的随机向量。它的分布 $P_X$ 定义在 Borel $\sigma$-代数上，所以也把 $\lambda_d$ 限制在这个 $\sigma$-代数上。此时 $P_X$ 有限，$\lambda_d$ 是 $\sigma$-有限的。由 [[radon-nikodym-and-lebesgue-decomposition|Radon–Nikodym 定理]]，$P_X$ 关于 $\lambda_d$ 绝对连续，当且仅当存在非负 Borel 函数 $f$，使每个 Borel 集 $B\subseteq\mathbb R^d$ 都满足

$$
P_X(B)=\int_B f\,d\lambda_d.
$$

称这样的 $f$ 为 $X$ 的联合概率密度。取 $B=\mathbb R^d$ 可知 $f$ 的积分为 $1$。若 $f$ 和 $g$ 是同一分布的密度，则 $f=g$ 在 Lebesgue 测度下几乎处处成立。

# Lebesgue measure

Lebesgue measure extends the notion of length beyond intervals. Consider the rationals in $[0,1)$. Every nonempty open subinterval contains some of these points. How much of the unit interval's length do they account for?

Suppose we cover these rationals by finitely many bounded intervals. Adding the endpoints gives a finite union of closed intervals. This union is closed, so it contains the closure of the rationals in question, namely $[0,1]$. Since adding endpoints does not change the lengths, the original intervals must have total length at least $1$.

What changes if we allow countably many intervals? We can list the rationals in $[0,1)$ and cover each by its own interval. Choose any positive total length, however small. Give the first interval half of this length, the second half of what remains, and so on.

For any set on the line, consider all countable covers by bounded half-open intervals. The infimum of their total lengths is the **Lebesgue outer measure** of the set. If the set itself is a half-open interval, could this infimum be smaller than its length?

The same question arises in the plane. Can a sequence of rectangles cover a rectangle if the sum of their areas is less than its area? In $\mathbb R^d$ we make the same comparison using half-open boxes and their volumes.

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

Each $I_n$ contains $q_n$, and $\sum_{n\ge1}|I_n|=\varepsilon$. We can choose such a cover for every $\varepsilon>0$, so the rationals in $[0,1)$ have outer measure zero. The argument uses only the fact that we can list the points. It works for any countable set on the line.

To conclude that these sets have measure zero, we still need to show that they are measurable. In general, if $A\subseteq\mathbb R^d$ has outer measure zero, then $\lambda_d^*(E\cap A)=0$ for every $E\subseteq\mathbb R^d$. Monotonicity and subadditivity give

$$
\lambda_d^*(E\setminus A)\le\lambda_d^*(E)
\le 0+\lambda_d^*(E\setminus A).
$$

Equality holds throughout, so $A$ satisfies the measurability criterion and $\lambda_d(A)=0$. Such a set is called a **null set**. Every subset of a null set also has outer measure zero and is therefore measurable.

Every countable set on the line is a null set. Must every null set be countable?

**The Cantor set.** Start with $C_0=[0,1]$ and remove the open middle third of each remaining interval at every step. Write $C_n$ for the set left after $n$ steps.

![Four rows show the unit interval and the first three stages of removal. They contain 1, 2, 4 and 8 intervals, respectively. The total lengths on the right are 1, 2/3, 4/9 and 8/27.](#fig-1)
*Dashes mark the middle third removed at that step. The number on the right gives the total length of the remaining intervals. At step $n$ there are $2^n$ closed intervals of length $3^{-n}$.*

The intervals that remain after each step are closed. By the formula for boxes proved below, a half-open interval has measure equal to its length. Adding the right endpoint leaves the measure unchanged because a singleton has measure zero. The remaining intervals in each row are disjoint, so the measure of $C_n$ is their total length, $(2/3)^n$.

The remaining sets decrease to their intersection $C=\bigcap_{n\ge0}C_n$, the **Cantor ternary set**. Since $\lambda_1(C_0)=1$, continuity from above gives

$$
\lambda_1(C)=\lim_{n\to\infty}(2/3)^n=0.
$$

How many points remain in $C$? Starting in the top row, choose the left or right interval at each step and continue inside it. The resulting nested closed intervals have lengths tending to zero and determine a unique point of $C$. Conversely, the two intervals at each step are disjoint, so each point of $C$ determines a unique sequence of choices. Thus $C$ has as many points as there are infinite binary sequences, namely $\mathfrak c=2^{\aleph_0}$.

Tracking the left endpoints gives a ternary expansion of the point. At step $n$, choosing the left interval leaves the left endpoint unchanged. Choosing the right interval moves it to the right by $2\cdot3^{-n}$. Write $a_n=0$ for a left choice and $a_n=2$ for a right choice. The left endpoints converge to the chosen point
$$
x=\sum_{n=1}^{\infty}a_n3^{-n}.
$$
For example, always choosing the right interval gives $1=(0.222\ldots)_3$.

Since $C$ is a null set, all of its $2^{\mathfrak c}$ subsets are Lebesgue measurable. Are they all Borel? To bound the number of Borel sets on the line, we can use trees to record how they are built.

The open intervals with rational endpoints form a countable base for the real line. Take a countable rooted tree and label each leaf with a basic open set. Each internal node carries one of two labels. A complement node takes the complement of the set at its only child. A union node takes the union of the sets at its children. We require that there be no infinite path starting at the root. The lengths of the paths from the root to the leaves need not have a common upper bound.

Each such tree determines a unique set. To see why, consider the subtree rooted at each node. Every leaf specifies a set. If each immediate child of a node determines a unique set, the operation at that node determines a unique set as well. If the root failed to determine a unique set, the same would be true of at least one of its children. Continuing in this way would give an infinite branch, contrary to our assumption.

A single node suffices to represent a basic open set. To take a complement, add a complement node as the new root. To take a countable union, attach the corresponding trees to a new union node. The new tree is still countable. A path from its root enters one of the original trees after a single step, so there is still no infinite branch. Thus the sets we can represent form a $\sigma$-algebra containing the base and hence include every Borel set.

Number the nodes with natural numbers, assigning $0$ to the root. Each edge is determined by the numbers of a parent and a child. The possible labels also form a countable set. We can therefore record the edges and labels as sets of pairs of natural numbers. Since there are only countably many such pairs, there are at most $\mathfrak c$ descriptions. Cantor's theorem gives $2^{\mathfrak c}>\mathfrak c$, so some subsets of $C$ are not Borel. Since every Borel set is Lebesgue measurable, as shown below, we obtain

$$
\mathcal B(\mathbb R)\subsetneq\mathcal L(\mathbb R).
$$

**A Vitali set.** Every subset of the Cantor set is measurable because the Cantor set has measure zero. Is every subset of the unit interval Lebesgue measurable too? On $[0,1)$ put

$$
x\sim y\quad\Longleftrightarrow\quad x-y\in\mathbb Q.
$$

Use the axiom of choice to pick one representative from each equivalence class and call the resulting set $V$. Distinct rational translates of $V$ are disjoint. Indeed, if $v+r=w+s$ with $v,w\in V$ and $r,s\in\mathbb Q$, then $v-w=s-r\in\mathbb Q$, so $v=w$ and hence $r=s$.

Let $D=\mathbb Q\cap(-1,1)$. Every point of $[0,1)$ differs from its representative by an element of $D$, so the translates $V+r$ with $r\in D$ cover $[0,1)$. Since $V\subseteq[0,1)$, each of these translates lies in $[-1,2)$. Thus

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

First consider a finite cover of a box by boxes. In each coordinate, use all the endpoints of the original and covering boxes to form a finite grid. If a covering box meets the interior of a cell, it contains that entire interior. Write each side length of a box as a sum of lengths of grid intervals. Expanding the product of these sums gives the sum of the volumes of the cells in the box. Adding over the covering boxes counts every cell of the original box at least once. This works whether or not the boxes include their faces.

Now take a countable cover $(I_n)\in\mathcal C(I)$. To use the grid argument, we would like to extract a finite subcover. But $I$ need not be compact, and the covering boxes need not be open.

Given $\varepsilon>0$, shrink $I$ to a closed box $K\subseteq I$ and enlarge each $I_n$ to an open box $U_n\supseteq I_n$. Since volume is a continuous function of the side lengths, we can make these changes small enough that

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

For each $n\ge1$ take $\varepsilon=1/n$ and write $O_n$ for the corresponding open set containing $E$. Set
$$
G=\bigcap_{n\ge1}O_n,\qquad F=\bigcup_{n\ge1}F_{1/n}.
$$
Then $G$ is a $G_\delta$ set and $F$ is an $F_\sigma$ set. Each of $G\setminus E$ and $E\setminus F$ has measure less than $1/n$ for every $n$, so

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

Suppose $E$ is measurable. To test $E+v$ for measurability, translate an arbitrary test set by $-v$ and apply the Carathéodory criterion for $E$. Since translation preserves outer measure, $E+v$ is measurable and has the same measure as $E$.

If $T\colon\mathbb R^d\to\mathbb R^d$ is invertible and linear and $E$ is Lebesgue measurable, then $T(E)$ is measurable and

$$
\lambda_d(T(E))=|\det T|\,\lambda_d(E).
$$

First consider Borel sets. An invertible linear map is a homeomorphism, so it sends Borel sets to Borel sets. Exchanging coordinates preserves the volume of an open box, and scaling one coordinate multiplies it by the absolute value of the scale factor. Even for a negative scale factor, the image of an open box is again an open box. Comparing covers by open boxes under each map and its inverse gives the same volume rules for Borel sets.

Now add a multiple of one coordinate to another. In the plane, for example, the shear $(x,y)\mapsto(x,y+cx)$ acts on each vertical line by translation through $cx$. In any dimension, fixing all coordinates except the one that changes gives a section that is merely translated. Its length stays the same. By [[product-measure-and-fubini-tonelli|Tonelli's theorem]], integrating the lengths of the sections gives the volume, so this transformation preserves volume.

Every invertible linear map is a composition of these elementary transformations. At each step the volume is multiplied by the absolute value of the determinant of that step. Multiplicativity of the determinant gives the formula for $T$. In particular, orthogonal maps preserve volume.

The formula also shows that $T$ sends Borel null sets to Borel null sets. By the completion result above, any Lebesgue measurable set $E$ is the union of a Borel set $F$ and a subset of a Borel null set. The image of this subset lies in a Borel null set, so $T(E)$ is measurable and the determinant formula still holds.

If $T$ is singular, its range lies in a hyperplane through the origin. An orthogonal map sends this hyperplane to a coordinate hyperplane, which has measure zero since each perpendicular section is a singleton. By completeness $T(E)$ is measurable, and $\lambda_d(T(E))=0$ even when $\lambda_d(E)=\infty$.

Here the target is still $\mathbb R^d$. Under projection to a lower-dimensional space, the image of a measurable set can even be nonmeasurable. Take the Vitali set $V$ above. The set $V\times\{0\}$ lies on the horizontal axis and hence has planar measure zero. Yet its image under $(x,y)\mapsto x$ is the nonmeasurable set $V$ on the line.

## Connections

**Haar measure.** The restriction of $\lambda_d$ to the Borel sets is a Haar measure on the additive group $(\mathbb R^d,+)$. Every nonzero translation-invariant Radon measure on this group is a positive multiple of it. Giving the unit cube measure $1$ yields the usual normalization for convolution and Fourier analysis.

**Joint probability densities.** Let $X$ be a random vector in $\mathbb R^d$. Its law $P_X$ is defined on the Borel $\sigma$-algebra, so we restrict $\lambda_d$ to that same $\sigma$-algebra. The measure $P_X$ is finite and $\lambda_d$ is $\sigma$-finite. By the [[radon-nikodym-and-lebesgue-decomposition|Radon–Nikodym theorem]], $P_X$ is absolutely continuous with respect to $\lambda_d$ if and only if there exists a nonnegative Borel function $f$ such that for every Borel set $B\subseteq\mathbb R^d$,

$$
P_X(B)=\int_B f\,d\lambda_d.
$$

Such an $f$ is a joint probability density of $X$. Taking $B=\mathbb R^d$ shows that $f$ integrates to $1$. Any two densities of the same law agree $\lambda_d$-almost everywhere.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=0.17cm, y=0.82cm, line cap=butt, font=\large]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \foreach \i/\len in {0/1,1/{2/3},2/{4/9},3/{8/27}} {
    \node[left=4pt] at (0,-\i) {$C_{\i}$};
    \node[right=5pt, text=sea] at (27,-\i) {$\len$};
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

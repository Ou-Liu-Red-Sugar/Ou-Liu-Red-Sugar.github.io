+++
order = 22
catalog_order = 394
related = ["topological-k-theory", "smash-product", "wedge", "suspension", "classifying-space", "spectrum", "postnikov-tower", "eilenberg-maclane-spectrum", "filtration", "bott-element", "kgl-spectrum", "slice-filtration", "complex-orientation", "continuous-k-theory"]
aliases = ["Bott 周期律", "拓扑 K-理论与 Bott 周期性", "topological K-theory and Bott periodicity"]
keywords = ["Bott 周期性定理", "Bott 周期性映射", "Bott 映射", "Bott periodicity theorem", "Bott map", "实 Bott 周期性", "复 Bott 周期性", "约化外积", "Toeplitz 算子", "Toeplitz operator"]
tags = ["G7FU", "GUBC", "GTGN", "GGSF"]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/complex-k-theory/bott-periodicity-and-periodic-complex-k-theory/index.html"
lang = "en"
locators = [{ locator = "§9.5, Definition 9.5.1 and Theorem 9.5.2" }, { locator = "Construction 9.5.3, Corollary 9.5.4, Definition 9.5.5 and Proposition 9.5.6" }, { locator = "Corollary 9.5.8" }]

[[references]]
author = "Allen Hatcher"
title = "Vector Bundles and K-Theory"
url = "https://pi.math.cornell.edu/~hatcher/VBKT/VB.pdf"
lang = "en"
locators = [{ locator = "§1.2, bundles over the circle", page = 29 }, { locator = "Theorem 2.2 and Corollary 2.3", page = 45 }, { locator = "Proposition 2.4", page = 47 }, { locator = "Proposition 2.6", page = 49 }, { locator = "Proposition 2.7", page = 50 }, { locator = "Lemma 2.8", page = 51 }, { locator = "Proposition 2.9", page = 55 }, { locator = "Theorem 2.11", page = 58 }, { locator = "Corollary 2.12", page = 59 }]

[[references]]
author = "Duke University"
title = "Lecture 14. K-theory, KO-theory, and James periodicity"
url = "https://sites.math.duke.edu/~kgw/8803_Stable/L14_K-theory.pdf"
lang = "en"
locators = [{ locator = "Theorem 2.2", page = 3 }]

[[references]]
author = "Richard B. Melrose"
title = "18.157, Classifying sequence for K-theory"
url = "https://math.mit.edu/~rbm/18.157-F05-Chapter13.pdf"
lang = "en"
locators = [{ locator = "Lecture 13, Theorems 7–8 (smooth families)", page = 8 }]

[[references]]
author = "Daniel S. Freed"
title = "Lectures 9 & 10, Fredholm operators"
url = "https://people.math.harvard.edu/~dafr/M392C-2015/Notes/lecture9.pdf"
lang = "en"
locators = [{ locator = "Lemma 9.16", page = 3 }, { locator = "Theorem 9.24", page = 5 }]

[[references]]
author = "Jacob Shapiro"
title = "Functional Analysis, Princeton MAT520"
url = "https://web.math.princeton.edu/~js129/PDFs/teaching/MAT520_fall_2023/MAT520_Lecture_Notes.pdf"
lang = "en"
locators = [{ locator = "Theorem 9.51", page = 99 }]
+++

# Bott 周期性

在[[topological-k-theory|复拓扑 $K$-理论]]中，相差两度的群自然同构。给出这个同构的是二维球面上的一个类
$$
\beta=1-[\mathcal O(-1)]\in\widetilde K^0(S^2).
$$
可在环 $K^0(S^2)$ 中，$\beta$ 的平方却是零。乘以 $\beta$ 怎么还能给出同构？

先取两个球面，在每个球面上各取一个 $\beta$。沿两个投影拉回再相乘，得到 $S^2\times S^2$ 上的类 $c=p_1^*\beta\cdot p_2^*\beta$。

![从一个球面到两个球面的积的对角映射、从积到缩积的商映射和积的两个投影。](#fig-products)
*沿对角映射 $\Delta$ 拉回 $c$，得到同一个球面上的平方 $\beta^2$。沿商映射 $q$ 拉回四维球面上的约化外积，得到 $c$。*

这样就有两个不同的乘积。一个在 $S^2$ 上，另一个在 $S^2\wedge S^2\cong S^4$ 上。Bott 周期性说的是后一种乘法。

## 定义

取 $S^2=\mathbb{CP}^1$，以 $\infty$ 为基点。记万有商线丛为 $L=\mathcal O(1)$，其对偶为 $H=\mathcal O(-1)$。称
$$
\beta=1-[H]\in\widetilde K^0(S^2)
$$
为复拓扑 $K$-理论的 **Bott 元**。这里 $1$ 是平凡复线丛的类。

设 $(X,x_0)$ 是带基点的紧 Hausdorff 空间。记 $p_1,p_2$ 为 $X\times S^2$ 的两个投影，$q$ 为将[[wedge|楔和]] $X\vee S^2$ 压成一点所得的商映射。对 $\alpha\in\widetilde K^0(X)$，**约化外积** $\alpha\boxtimes\beta$ 是[[smash-product|缩积]] $X\wedge S^2$ 上唯一满足
$$
q^*(\alpha\boxtimes\beta)=p_1^*\alpha\cdot p_2^*\beta
$$
的约化类。这样定义的同态称为 **Bott 映射**
$$
\begin{aligned}
b_X\colon\widetilde K^0(X)&\longrightarrow
\widetilde K^0(X\wedge S^2),\\
\alpha&\longmapsto\alpha\boxtimes\beta.
\end{aligned}
$$
这里 $X\wedge S^2\cong\Sigma^2 X$ 是 $X$ 的两次[[suspension|约化纬悬]]。

## 例子

**二维球面与四维球面.** 在 $\mathbb{CP}^1$ 上，万有商映射 $\mathcal O^{\oplus 2}\to L$ 的核是线丛，取行列式可知它同构于 $H$。将这条短正合列张量上 $H$，得到
$$
0\longrightarrow H^{\otimes 2}\longrightarrow
H^{\oplus 2}\longrightarrow\mathcal O\longrightarrow0.
$$
由加性，$[H]^2+1=2[H]$，所以 $\Delta^*c=(1-[H])^2=0$。

再看四维球面。由下文的周期性定理，$b_{S^2}$ 是同构。由于 $\beta$ 生成 $\widetilde K^0(S^2)\cong\mathbb Z$，它的像 $\beta\boxtimes\beta$ 就生成 $\widetilde K^0(S^4)\cong\mathbb Z$。

**奇偶维球面.** $S^0$ 有两个点，故 $\widetilde K^0(S^0)\cong\mathbb Z$。圆周上的复向量丛可以由区间上的平凡丛在两端粘合得到。由于 $\mathrm{GL}_r(\mathbb C)$ 道路连通，粘合矩阵可以连续变到单位矩阵，故这样的丛都平凡。于是 $\widetilde K^0(S^1)=0$。反复应用周期性定理，对 $m\ge 0$ 得
$$
\widetilde K^0(S^{2m})\cong\mathbb Z,\qquad
\widetilde K^0(S^{2m+1})=0.
$$

## 性质

**定理（复 Bott 周期性）.** 对每个带基点的紧 Hausdorff 空间 $X$，与 $\beta$ 作约化外积给出自然同构
$$
b_X\colon\widetilde K^0(X)\xrightarrow{\;\cong\;}
\widetilde K^0(\Sigma^2 X).
$$

**证明.** 把开头两个球面中的第一个换成 $X$。要算缩积上的约化群，可以先算 $X\times S^2$ 上的群，再找出限制到两条坐标轴都为零的类。

![X 和二球面分别沿两个坐标轴嵌入积。每个嵌入与相应投影复合都给出恒等映射。](#fig-axes)
*这里 $i(x)=(x,\infty)$，$j(y)=(x_0,y)$。两条轴的并就是 $X\vee S^2$。*

为什么可以只看这两次限制？记 $Y=X\times S^2$，$A=X\vee S^2$。楔和 $A$ 是 $Y$ 中的闭子空间，且 $Y/A=X\wedge S^2$。空间对 $(Y,A)$ 的正合列中有一段
$$
\begin{aligned}
\widetilde K^{-1}(Y)&\xrightarrow{r}\widetilde K^{-1}(A)
\xrightarrow{\partial}\widetilde K^0(Y/A)\\
&\xrightarrow{q^*}\widetilde K^0(Y)
\xrightarrow{r}\widetilde K^0(A).
\end{aligned}
$$
这里 $r$ 是限制映射。楔和的约化群是两部分的约化群的直和，负一次也如此，因为约化纬悬保持楔和。这样，$r$ 就是 $(i^*,j^*)$，而
$$
(a,b)\longmapsto p_1^*a+p_2^*b
$$
给出它的截面。由负一次的 $r$ 满射可知 $\partial=0$，所以 $q^*$ 是单射。再由零次的正合性，$q^*$ 的像恰好是限制到两条轴都为零的类。

特别地，沿 $i$ 限制时，$\beta$ 在基点处为零。沿 $j$ 限制时，$\alpha$ 在基点处为零。因此 $p_1^*\alpha\cdot p_2^*\beta$ 唯一地确定了缩积上的约化类。

由复 $K$-理论的乘积定理（Hatcher，定理 2.2），$K^0(X\times S^2)$ 中的每个类都可唯一地写成
$$
p_1^*a+p_1^*b\cdot p_2^*\beta,\qquad a,b\in K^0(X).
$$
沿 $i$ 限制得到 $a$，沿 $j$ 限制得到
$$
\operatorname{rk}_{x_0}(a)\cdot 1+\operatorname{rk}_{x_0}(b)\cdot\beta.
$$
两者同时为零，恰好要求 $a=0$ 且 $b\in\widetilde K^0(X)$。于是缩积上的类恰好是 $b\boxtimes\beta$，且 $b$ 唯一。各步都与保持基点的映射所诱导的拉回相容。

**谱与酉群.** 设 $\mathrm{ku}$ 为连合复 $K$-理论谱。对 $n\ge 0$ 有 $\pi_n\mathrm{ku}\cong\widetilde K^0(S^n)$。在这个对应下，谱的乘法把两个球面上的类送到它们的约化外积。因而 $\beta\in\pi_2\mathrm{ku}$ 的平方就是前面四维球面上的生成元。由各维球面的计算，
$$
\pi_*\mathrm{ku}\cong\mathbb Z[\beta],\qquad|\beta|=2.
$$
此时 $\beta$ 的幂都非零，可是 $\pi_{-2}\mathrm{ku}=0$，还没有 $\beta$ 的逆元。将 $\beta$ 求逆，就得到周期复 $K$-理论谱
$$
\mathrm{KU}=\mathrm{ku}[\beta^{-1}],\qquad
\pi_*\mathrm{KU}\cong\mathbb Z[\beta^{\pm 1}].
$$
于是乘以 $\beta$ 给出等价 $\Sigma^2\mathrm{KU}\simeq\mathrm{KU}$。对 CW 复形 $X$ 和每个整数 $n$，它诱导
$$
\mathrm{KU}^{n+2}(X)\xrightarrow{\;\cong\;}\mathrm{KU}^{n}(X).
$$

由于 $\mathrm{ku}\to\mathrm{KU}$ 在非负次数的同伦群上诱导同构，两个谱的无限环路生象都等价于 $\mathbb Z\times BU$。将周期等价写成 $\mathrm{KU}\simeq\Omega^2\mathrm{KU}$，再取 $\Omega^\infty$，便有
$$
\mathbb Z\times BU\simeq\Omega^2(\mathbb Z\times BU).
$$
这里 $U=\operatorname{colim}_r\mathrm U(r)$ 是稳定酉群。以零类为基点，$\Omega(\mathbb Z\times BU)\simeq U$，所以也有 $\Omega U\simeq\mathbb Z\times BU$。

**定理（实 Bott 周期性）.** 设 $X$ 是带基点的紧 Hausdorff 空间。对实拓扑 $K$-理论，相应的周期元属于 $\widetilde{KO}^0(S^8)$。与它作约化外积，给出自然同构
$$
\widetilde{KO}^0(X)\cong\widetilde{KO}^0(\Sigma^8 X).
$$
复理论的二周期在这里不成立。圆周上的 Möbius 线丛减去平凡实线丛，生成 $\widetilde{KO}^0(S^1)\cong\mathbb Z/2$，而 $\widetilde{KO}^0(S^3)=0$。

## 关联

设 $S$ 是拟紧且拟分离的概形。在母题同伦论中，带基点的射影直线 $(\mathbb P^1_S,\infty)$ 对应球面 $S^{2,1}$。同样的差 $1-[\mathcal O(-1)]$ 给出[[bott-element|代数 Bott 元]]。射影丛公式给出两项分解，其中约化项对应与这个类作外积。将它用于同伦 $K$-理论 $\mathrm{KH}$，就得到[[kgl-spectrum|母题 $K$-理论谱 $\mathrm{KGL}_S$]]的周期等价
$$
\Sigma^{2,1}\mathrm{KGL}_S\simeq\mathrm{KGL}_S.
$$

## 补充

### 赤道上的转移函数

乘积定理说，每个类都由两个系数 $a,b\in K^0(X)$ 唯一确定。沿 $X\times\{\infty\}$ 限制就能读出 $a$。另一个系数 $b$ 在哪里？

将球面沿赤道分成两个闭圆盘。由于圆盘可缩，$X\times S^2$ 上的丛 $V$ 在两片上都同构于从 $X$ 拉回的丛。在赤道上固定一点，就能把这两个丛认作同一个丛 $E$。于是粘合只需一族自同构
$$
g(x,z)\colon E_x\longrightarrow E_x,\qquad |z|=1.
$$
记 $s,t$ 为标准基在商线中的像。取 $z=t/s$，从 $t$ 图的纤维坐标换到 $s$ 图。用 $1$ 粘合两条平凡线丛得到平凡线丛，用 $z$ 粘合得到 $L$。由万有商线的短正合列，
$$
[L]+[H]=2,\qquad [L]=1+\beta.
$$

**两项分解的存在性.** 先看 $g(z)=zI-T$，这里 $T$ 是 $E$ 的自同态。由于 $g$ 在单位圆上可逆，$T$ 的特征值都在圆内或圆外。投影
$$
P=\frac{1}{2\pi\mathrm i}
\int_{|z|=1}(zI-T)^{-1}\,\mathrm dz
$$
随 $x$ 连续变化，积分沿逆时针方向。它的像和核给出子丛 $E_{<},E_{>}$，分别对应单位圆内和圆外的广义特征空间。

在 $E_{<}$ 上，令 $t$ 从 $1$ 变到 $0$，$zI-tT$ 一直可逆。故转移函数可变到 $zI$。在 $E_{>}$ 上改用 $tzI-T$，就变到了与 $z$ 无关的 $-T$。把一片上的丛同构与 $-T$ 或其逆复合，就能把这部分转移函数变为恒等映射。因此
$$
[V]=p_1^*[E]+p_1^*[E_{<}]\cdot p_2^*\beta.
$$

一般的转移函数怎样化到这一步？对圆周变量作 Fourier 展开，取 Fejér 平均，就能用 Laurent 多项式一致逼近 $g$。由于 $X$ 紧，逼近得足够近时，连接 $g$ 和这个多项式的直线同伦全程可逆。同伦的转移函数给出同构的丛。

乘上 $z^m$ 消去负次幂，相当于把丛张量上 $p_2^*L^{\otimes m}$。由于 $\beta^2=0$，最后只需乘 $1-mp_2^*\beta$ 就能还原原来的类。

对得到的多项式 $Q(z)$，添上若干个从 $X$ 拉回的丛，就可以把次数降到一次。例如当 $Q(z)=A_2z^2+A_1z+A_0$ 时，
$$
\begin{aligned}
&\begin{pmatrix}I&-zI\\ A_2z+A_1&A_0\end{pmatrix}\\[4pt]
&\quad\sim\begin{pmatrix}I&0\\ A_2z+A_1&Q(z)\end{pmatrix}\\[4pt]
&\quad\sim\begin{pmatrix}I&0\\0&Q(z)\end{pmatrix}.
\end{aligned}
$$
把第一列乘 $z$ 加到第二列，再消去左下角即可。两步初等变换都能连续地从恒等变换开始。一般情形写成 $Q(z)=R(z)z+A_0$，以 $R(z)$ 代替左下角，反复用这个办法即可。

最后，设一次式为 $Az+B$。对 $0\le t<1$，令
$$
g_t(z)=(A+tB)z+(tA+B).
$$
这相当于先把 $z$ 换成单位圆上的 $(z+t)/(1+tz)$，再乘以非零数 $1+tz$，故 $g_t$ 在圆上仍可逆。由于 $A+B$ 可逆且 $X$ 紧，可取充分接近 $1$ 的 $t<1$ 使 $A+tB$ 处处可逆。于是改变一片上的丛同构，就能把一次项的系数化为 $I$。这样就回到了开头的 $zI-T$ 情形。

### 第二个系数与族指标

要说明 $b$ 唯一，可以直接从转移函数恢复它。给 $E$ 添一个补丛，并在补丛上用恒等映射粘合。这样 $g$ 就是取值于 $\mathrm{GL}_N(\mathbb C)$ 的矩阵函数。

对每个 $x$，让 $g(x,-)$ 乘在圆周上的 $\mathbb C^N$ 值平方可积函数上。只保留非负的 Fourier 模式，记相应的正交投影为 $P_+$。在它的像 $\mathcal H_+$ 上定义 **Toeplitz 算子**
$$
T_{g,x}f=P_+\bigl(g(x,-)f\bigr).
$$
例如 $g=zI$ 时，$T_{g,x}$ 把每个模式 $z^k$ 移到 $z^{k+1}$。它的核为零，余核由常值函数组成。

这些算子为什么是 Fredholm 算子？记乘法算子为 $M_g$。若 $g$ 是 Laurent 多项式，只有有限多个模式在相乘时会越过零次，因而交换子 $[P_+,M_g]$ 有限秩。取一致极限，可知对连续 $g$，交换子是紧算子。于是 $T_{g^{-1},x}$ 模紧算子是 $T_{g,x}$ 的逆，由 Atkinson 定理即得结论。

这族算子关于 $x$ 在算子范数下连续。选取有限维子空间 $W\subset\mathcal H_+$，使 $\operatorname{im} T_{g,x}+W=\mathcal H_+$ 对每个 $x$ 都成立。这种选择在每点附近都能做到，取有限覆盖后将相应的子空间相加即可。各个 $T_{g,x}^{-1}W$ 组成向量丛 $F$，族指标为
$$
\operatorname{ind}T_g=[F]-[X\times W]\in K^0(X).
$$
它与 $W$ 的选择无关，且在同伦下不变（Freed，定理 9.24）。对两个算子族的直和，取 $W_1\oplus W_2$，可见指标对直和可加。

改变任一片上的平凡化，转移函数就会乘上能延拓到圆盘的矩阵函数。把圆盘收缩到一点，可将这个因子变到只依赖 $x$ 的矩阵。若 $A,B$ 是这样的可逆矩阵，则 $T_{AgB}=A T_g B$，所以指标不变。

添上恒等粘合的直和项也不改变指标。若选了两个不同的补丛，可在两边分别添上由 $E$ 与另一个补丛组成的平凡丛，再交换直和项来比较。

因此族指标给出 $K^0(X\times S^2)\to K^0(X)$ 的同态。它在 $p_1^*a$ 上为零。再看 $p_1^*D\otimes p_2^*L$，其中 $D$ 是 $X$ 上的向量丛。转移函数在 $D$ 上是 $zI$，在添上的补丛上是恒等。相应算子族的核为零，余核丛就是 $D$，故指标为 $-[D]$。由 $\beta=[L]-1$ 得
$$
\operatorname{ind}T_g=-b.
$$
这样，给定 $[V]$ 就能读出两个系数，分解是唯一的。

### 复 K-理论谱的 Postnikov 塔

由于 $\pi_{2j}\mathrm{KU}=\mathbb Z\beta^j$ 而奇次同伦群为零，$\mathrm{KU}$ 的 [[postnikov-tower|Postnikov 塔]]每隔一级才出现一个非零纤维。对 $j\in\mathbb Z$，以 $\beta^j$ 为生成元，有纤维序列
$$
\Sigma^{2j}H\mathbb Z\longrightarrow
\tau_{\le 2j}\mathrm{KU}\longrightarrow
\tau_{\le 2j-1}\mathrm{KU}.
$$
这里 $H\mathbb Z$ 是整数的 [[eilenberg-maclane-spectrum|Eilenberg–MacLane 谱]]。对有限 CW 复形，这个塔给出计算复拓扑 $K$-群的 Atiyah–Hirzebruch 谱序列。

在完美域 $k$ 上，$\mathrm{KGL}_k$ 的[[slice-filtration|切片滤链]]也有相似的规律。由 Bott 周期性和零次切片的计算，
$$
s^j\mathrm{KGL}_k\simeq\Sigma^{2j,j}H\mathbb Z_k,
$$
其中 $H\mathbb Z_k$ 是表出母题上同调的谱。

# Bott periodicity

In [[topological-k-theory|complex topological $K$-theory]], groups two degrees apart are naturally isomorphic. The isomorphism is given by multiplication by a class on the two-sphere,
$$
\beta=1-[\mathcal O(-1)]\in\widetilde K^0(S^2).
$$
Yet $\beta$ squares to zero in the ring $K^0(S^2)$. How can multiplication by $\beta$ be an isomorphism?

Take two copies of the sphere and a copy of $\beta$ on each. Pull the classes back along the two projections and multiply them to get $c=p_1^*\beta\cdot p_2^*\beta$ on $S^2\times S^2$.

![The diagonal into the product of two spheres, the projections to the factors and the quotient map to the smash product.](#fig-products)
*Pulling $c$ back along $\Delta$ gives the square $\beta^2$ on a single sphere. Pulling the reduced external product on the four-sphere back along $q$ gives $c$.*

The two products thus live on different spaces, one on $S^2$ and the other on $S^2\wedge S^2\cong S^4$. Bott periodicity concerns the second product.

## Definition

Identify $S^2$ with $\mathbb{CP}^1$ pointed at $\infty$. Write $L=\mathcal O(1)$ for the universal quotient line bundle and $H=\mathcal O(-1)$ for its dual. The **Bott element** of complex topological $K$-theory is
$$
\beta=1-[H]\in\widetilde K^0(S^2),
$$
where $1$ is the class of the trivial complex line bundle.

Let $(X,x_0)$ be a pointed compact Hausdorff space. Write $p_1,p_2$ for the projections from $X\times S^2$ and $q$ for the quotient map collapsing the [[wedge|wedge]] $X\vee S^2$ to a point. For $\alpha\in\widetilde K^0(X)$, the **reduced external product** $\alpha\boxtimes\beta$ is the unique reduced class on the [[smash-product|smash product]] $X\wedge S^2$ satisfying
$$
q^*(\alpha\boxtimes\beta)=p_1^*\alpha\cdot p_2^*\beta.
$$
The **Bott map** is the resulting homomorphism
$$
\begin{aligned}
b_X\colon\widetilde K^0(X)&\longrightarrow
\widetilde K^0(X\wedge S^2),\\
\alpha&\longmapsto\alpha\boxtimes\beta.
\end{aligned}
$$
Here $X\wedge S^2\cong\Sigma^2 X$ is the double [[suspension|reduced suspension]] of $X$.

## Examples

**The two-sphere and the four-sphere.** On $\mathbb{CP}^1$ the kernel of the universal quotient map $\mathcal O^{\oplus 2}\to L$ is a line bundle. Taking determinants identifies it with $H$. Tensoring the resulting short exact sequence with $H$ gives
$$
0\longrightarrow H^{\otimes 2}\longrightarrow
H^{\oplus 2}\longrightarrow\mathcal O\longrightarrow0.
$$
Additivity gives $[H]^2+1=2[H]$, so $\Delta^*c=(1-[H])^2=0$.

The periodicity theorem below makes $b_{S^2}$ an isomorphism. Since $\beta$ generates $\widetilde K^0(S^2)\cong\mathbb Z$, its image $\beta\boxtimes\beta$ generates $\widetilde K^0(S^4)\cong\mathbb Z$.

**Even and odd spheres.** The two points of $S^0$ give $\widetilde K^0(S^0)\cong\mathbb Z$. A complex vector bundle over the circle is obtained by gluing the ends of a trivial bundle on the interval. Since $\mathrm{GL}_r(\mathbb C)$ is path connected, the gluing matrix can be deformed to the identity. All such bundles are therefore trivial and $\widetilde K^0(S^1)=0$. Repeated applications of periodicity give, for $m\ge 0$,
$$
\widetilde K^0(S^{2m})\cong\mathbb Z,\qquad
\widetilde K^0(S^{2m+1})=0.
$$

## Properties

**Theorem (complex Bott periodicity).** For every pointed compact Hausdorff space $X$, the reduced external product with $\beta$ gives a natural isomorphism
$$
b_X\colon\widetilde K^0(X)\xrightarrow{\;\cong\;}
\widetilde K^0(\Sigma^2 X).
$$

**Proof.** Replace the first of the two spheres in the diagram above by $X$. To compute the reduced group of the smash product, we will find the classes on $X\times S^2$ that restrict to zero on both axes.

![The two axes in the product of X and the sphere. Each inclusion followed by the corresponding projection is the identity.](#fig-axes)
*Here $i(x)=(x,\infty)$ and $j(y)=(x_0,y)$. The union of the axes is $X\vee S^2$.*

Why do these two restrictions suffice? Put $Y=X\times S^2$ and $A=X\vee S^2$. The wedge $A$ is closed in $Y$, with $Y/A=X\wedge S^2$. The exact sequence of the pair $(Y,A)$ contains the segment
$$
\begin{aligned}
\widetilde K^{-1}(Y)&\xrightarrow{r}\widetilde K^{-1}(A)
\xrightarrow{\partial}\widetilde K^0(Y/A)\\
&\xrightarrow{q^*}\widetilde K^0(Y)
\xrightarrow{r}\widetilde K^0(A).
\end{aligned}
$$
Here $r$ is restriction. The reduced group of the wedge is the direct sum of the two reduced groups. This holds in degree $-1$ as well, since reduced suspension preserves wedges. Thus $r=(i^*,j^*)$ has a section
$$
(a,b)\longmapsto p_1^*a+p_2^*b.
$$
Surjectivity of $r$ in degree $-1$ gives $\partial=0$, so $q^*$ is injective. By exactness in degree zero, the image of $q^*$ consists precisely of the classes that restrict to zero on both axes.

For $p_1^*\alpha\cdot p_2^*\beta$, restriction along $i$ kills the second factor and restriction along $j$ kills the first. Their product therefore comes from a unique reduced class on the smash product.

The product theorem in complex $K$-theory (Hatcher, Theorem 2.2) gives a unique expression for every class in $K^0(X\times S^2)$,
$$
p_1^*a+p_1^*b\cdot p_2^*\beta,\qquad a,b\in K^0(X).
$$
Restriction along $i$ gives $a$, and restriction along $j$ gives
$$
\operatorname{rk}_{x_0}(a)\cdot 1+\operatorname{rk}_{x_0}(b)\cdot\beta.
$$
Both vanish precisely when $a=0$ and $b\in\widetilde K^0(X)$. Thus every reduced class on the smash product is $b\boxtimes\beta$ for a unique $b$. Each step commutes with pullback along pointed maps.

**Spectra and the unitary group.** Let $\mathrm{ku}$ denote the connective complex $K$-theory spectrum. For $n\ge 0$ we have $\pi_n\mathrm{ku}\cong\widetilde K^0(S^n)$. Under this identification multiplication in the homotopy ring agrees with the reduced external product on spheres. Thus the square of $\beta\in\pi_2\mathrm{ku}$ is precisely the generator on the four-sphere above. Our calculation on spheres gives
$$
\pi_*\mathrm{ku}\cong\mathbb Z[\beta],\qquad|\beta|=2.
$$
Now all powers of $\beta$ are nonzero, but $\beta$ has no inverse since $\pi_{-2}\mathrm{ku}=0$. Inverting $\beta$ gives the periodic complex $K$-theory spectrum
$$
\mathrm{KU}=\mathrm{ku}[\beta^{-1}],\qquad
\pi_*\mathrm{KU}\cong\mathbb Z[\beta^{\pm 1}].
$$
Multiplication by $\beta$ is now an equivalence $\Sigma^2\mathrm{KU}\simeq\mathrm{KU}$. For every CW complex $X$ and every integer $n$ it induces an isomorphism
$$
\mathrm{KU}^{n+2}(X)\xrightarrow{\;\cong\;}\mathrm{KU}^{n}(X).
$$

The map $\mathrm{ku}\to\mathrm{KU}$ induces isomorphisms on homotopy groups in nonnegative degrees, so the infinite loop anima of either spectrum is equivalent to $\mathbb Z\times BU$. Write the periodicity equivalence as $\mathrm{KU}\simeq\Omega^2\mathrm{KU}$ and apply $\Omega^\infty$ to obtain
$$
\mathbb Z\times BU\simeq\Omega^2(\mathbb Z\times BU).
$$
Let $U=\operatorname{colim}_r\mathrm U(r)$ be the stable unitary group. Taking the zero class as basepoint gives $\Omega(\mathbb Z\times BU)\simeq U$ and hence $\Omega U\simeq\mathbb Z\times BU$.

**Theorem (real Bott periodicity).** Let $X$ be a pointed compact Hausdorff space. The periodicity class in real $K$-theory lies in $\widetilde{KO}^0(S^8)$. Reduced external product with this class gives a natural isomorphism
$$
\widetilde{KO}^0(X)\cong\widetilde{KO}^0(\Sigma^8 X).
$$
Period two fails for real $K$-theory. The difference between the Möbius line bundle and the trivial real line bundle generates $\widetilde{KO}^0(S^1)\cong\mathbb Z/2$, whereas $\widetilde{KO}^0(S^3)=0$.

## Connections

Let $S$ be a quasi-compact quasi-separated scheme. In motivic homotopy theory the pointed projective line $(\mathbb P^1_S,\infty)$ represents the sphere $S^{2,1}$. The same difference $1-[\mathcal O(-1)]$ gives the [[bott-element|algebraic Bott element]]. The projective bundle formula gives two summands, and external product with this class identifies the reduced summand. Applied to homotopy $K$-theory $\mathrm{KH}$, this gives the periodicity equivalence for the [[kgl-spectrum|motivic $K$-theory spectrum $\mathrm{KGL}_S$]]
$$
\Sigma^{2,1}\mathrm{KGL}_S\simeq\mathrm{KGL}_S.
$$

## Supplements

### Clutching along the equator

The product theorem says that two coefficients $a,b\in K^0(X)$ determine each class uniquely. Restriction to $X\times\{\infty\}$ recovers $a$. Where can we find $b$?

Cut the sphere along the equator into two closed discs. Since the discs are contractible, a bundle $V$ on $X\times S^2$ is pulled back from $X$ on each piece. Restricting to a point on the equator identifies the two bundles on $X$ with a single bundle $E$. To glue the pieces we need a family of automorphisms
$$
g(x,z)\colon E_x\longrightarrow E_x,\qquad |z|=1.
$$
Let $s,t$ be the images of the standard basis vectors in the quotient line. Set $z=t/s$ and pass from fibre coordinates in the $t$-chart to those in the $s$-chart. Gluing trivial lines by $1$ gives the trivial line, while gluing by $z$ gives $L$. The exact sequence of the universal quotient line gives
$$
[L]+[H]=2,\qquad [L]=1+\beta.
$$

**Existence of the decomposition.** First take $g(z)=zI-T$ with $T$ an endomorphism of $E$. As $g$ is invertible on the unit circle, each eigenvalue of $T$ lies either inside or outside that circle. The projection
$$
P=\frac{1}{2\pi\mathrm i}
\int_{|z|=1}(zI-T)^{-1}\,\mathrm dz
$$
depends continuously on $x$, with the circle oriented counterclockwise. Its image and kernel are subbundles $E_{<},E_{>}$ given by the generalised eigenspaces for eigenvalues inside and outside the circle respectively.

On $E_{<}$ the map $zI-tT$ stays invertible as $t$ runs from $1$ to $0$. This deforms the clutching function to $zI$. On $E_{>}$ use $tzI-T$ instead to reach $-T$, independent of $z$. Changing the identification with the pullback of $E_{>}$ on one piece absorbs this factor. Hence
$$
[V]=p_1^*[E]+p_1^*[E_{<}]\cdot p_2^*\beta.
$$

How do we get here from a general clutching function? The Fejér means of the Fourier series in the circle variable approximate $g$ uniformly by Laurent polynomials. By compactness of $X$, the straight-line homotopy to a sufficiently close approximation stays invertible. Homotopic clutching functions yield isomorphic bundles.

Multiplying by $z^m$ to clear negative powers amounts to tensoring with $p_2^*L^{\otimes m}$. Since $\beta^2=0$, we can undo this at the end by multiplying by $1-mp_2^*\beta$.

For the resulting polynomial $Q(z)$, adding bundles pulled back from $X$ lets us lower the degree to one. For example, if $Q(z)=A_2z^2+A_1z+A_0$, then
$$
\begin{aligned}
&\begin{pmatrix}I&-zI\\ A_2z+A_1&A_0\end{pmatrix}\\[4pt]
&\quad\sim\begin{pmatrix}I&0\\ A_2z+A_1&Q(z)\end{pmatrix}\\[4pt]
&\quad\sim\begin{pmatrix}I&0\\0&Q(z)\end{pmatrix}.
\end{aligned}
$$
Add $z$ times the first column to the second, then clear the lower left block. Both elementary operations can be performed continuously starting at the identity. In general write $Q(z)=R(z)z+A_0$ and repeat the argument with $R(z)$ in the lower left block.

Finally, given a linear expression $Az+B$, put
$$
g_t(z)=(A+tB)z+(tA+B),\qquad 0\le t<1.
$$
This replaces $z$ by $(z+t)/(1+tz)$ on the unit circle and multiplies the result by the nonzero scalar $1+tz$. Thus $g_t$ stays invertible on the circle. Since $A+B$ is invertible and $X$ is compact, we can choose $t<1$ close enough to $1$ for $A+tB$ to be invertible everywhere. Changing the bundle identification on one piece then makes the leading coefficient $I$. This brings us back to the case $zI-T$.

### The second coefficient and the family index

To prove uniqueness we can recover $b$ directly from the clutching function. Choose a complement to $E$ and glue by the identity on this complement. Now $g$ takes values in $\mathrm{GL}_N(\mathbb C)$.

For each $x$, let $g(x,-)$ act by multiplication on square-integrable $\mathbb C^N$-valued functions on the circle. Write $P_+$ for the orthogonal projection onto the nonnegative Fourier modes. On its image $\mathcal H_+$ define the **Toeplitz operator**
$$
T_{g,x}f=P_+\bigl(g(x,-)f\bigr).
$$
For example, when $g=zI$, the operator shifts each mode $z^k$ to $z^{k+1}$. Its kernel is zero and its cokernel consists of the constant functions.

Why are these operators Fredholm? Write $M_g$ for multiplication by $g$. If $g$ is a Laurent polynomial, only finitely many modes can cross the cut between negative and nonnegative powers, so the commutator $[P_+,M_g]$ has finite rank. Uniform approximation makes this commutator compact for continuous $g$. It follows that $T_{g^{-1},x}$ is an inverse for $T_{g,x}$ modulo compact operators. Atkinson's theorem now applies.

The family is continuous in the operator norm. Choose a finite-dimensional subspace $W\subset\mathcal H_+$ such that $\operatorname{im} T_{g,x}+W=\mathcal H_+$ for every $x$. We can do this locally, then sum the subspaces for a finite cover. The spaces $T_{g,x}^{-1}W$ form a vector bundle $F$, and the family index is
$$
\operatorname{ind}T_g=[F]-[X\times W]\in K^0(X).
$$
It is independent of $W$ and invariant under homotopies (Freed, Theorem 9.24). For a direct sum take $W_1\oplus W_2$ to see that the indices add.

Changing a trivialisation on either piece multiplies the clutching function by a matrix function extending over the disc. Contracting the disc deforms this factor to a matrix depending only on $x$. For two such invertible matrices $A,B$ we have $T_{AgB}=A T_g B$, so the index is unchanged.

Adding a summand glued by the identity also leaves the index unchanged. To compare two complements, add to each side the trivial bundle formed by $E$ and the other complement, then permute the summands.

Thus the family index defines a homomorphism $K^0(X\times S^2)\to K^0(X)$. It vanishes on $p_1^*a$. Now consider $p_1^*D\otimes p_2^*L$ for a bundle $D$ on $X$. The clutching function is $zI$ on $D$ and the identity on the added complement. The family has zero kernel and cokernel bundle $D$, so its index is $-[D]$. Since $\beta=[L]-1$, we get
$$
\operatorname{ind}T_g=-b.
$$
Both coefficients can therefore be read off from $[V]$, proving uniqueness.

### The Postnikov tower of complex K-theory

Since $\pi_{2j}\mathrm{KU}=\mathbb Z\beta^j$ and the odd homotopy groups vanish, only every other stage of the [[postnikov-tower|Postnikov tower]] of $\mathrm{KU}$ has nonzero fibre. Using $\beta^j$ as generator gives, for $j\in\mathbb Z$, the fibre sequence
$$
\Sigma^{2j}H\mathbb Z\longrightarrow
\tau_{\le 2j}\mathrm{KU}\longrightarrow
\tau_{\le 2j-1}\mathrm{KU}.
$$
Here $H\mathbb Z$ is the integral [[eilenberg-maclane-spectrum|Eilenberg–MacLane spectrum]]. For finite CW complexes this tower gives the Atiyah–Hirzebruch spectral sequence computing complex topological $K$-groups.

Over a perfect field $k$ the [[slice-filtration|slice filtration]] of $\mathrm{KGL}_k$ behaves similarly. Bott periodicity and the calculation of the zeroth slice give
$$
s^j\mathrm{KGL}_k\simeq\Sigma^{2j,j}H\mathbb Z_k,
$$
where $H\mathbb Z_k$ represents motivic cohomology.

# 图源 / Figure sources

```tikz fig-products
\begin{tikzcd}[column sep=2em,row sep=1.7em]
 & S^2 & \\
 S^2\arrow[r,"\Delta"]\arrow[ur,"{\mathrm{id}}"]\arrow[dr,"{\mathrm{id}}"'] &
 S^2\times S^2\arrow[u,"p_1"']\arrow[d,"p_2"]\arrow[r,"q"] &
 S^2\wedge S^2 \\
 & S^2 &
\end{tikzcd}
```

```tikz fig-axes
\begin{tikzcd}[column sep=2em,row sep=2em]
 X\arrow[r,"i"]\arrow[d,"{\mathrm{id}}"'] &
 X\times S^2\arrow[dl,"p_1"]\arrow[dr,"p_2"'] &
 S^2\arrow[l,"j"']\arrow[d,"{\mathrm{id}}"] \\
 X && S^2
\end{tikzcd}
```

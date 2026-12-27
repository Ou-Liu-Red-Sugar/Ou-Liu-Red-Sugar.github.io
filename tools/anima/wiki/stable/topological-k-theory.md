+++
related = ["bott-periodicity-topology", "group-completion", "classifying-space", "suspension", "spectrum", "complex-orientation", "postnikov-tower", "connective-k-theory", "continuous-k-theory", "virtual-vector-bundle", "cartesian-square"]
aliases = ["拓扑 K 理论", "复拓扑 K-理论", "complex topological K-theory"]
keywords = ["拓扑 K-群", "约化 K-理论", "reduced K-theory", "实拓扑 K-理论", "real K-theory", "稳定同构", "稳定分类", "连合复 K-理论", "connective complex K-theory", "KU", "ku", "KO", "BU"]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/chapter/complex-k-theory/index.html"
lang = "en"
locators = [{ locator = "§9.3, Definition 9.3.1, Example 9.3.5, Lemma 9.3.6, Theorem 9.3.7, Lemma 9.3.9 and Proposition 9.3.11" }, { locator = "§9.4, Definition 9.4.3, Corollaries 9.4.4 and 9.4.6, Example 9.4.7" }, { locator = "§9.5, Theorem 9.5.2" }]

[[references]]
author = "Allen Hatcher"
title = "Vector Bundles and K-Theory"
url = "https://pi.math.cornell.edu/~hatcher/VBKT/VB.pdf"
lang = "en"
locators = [{ locator = "Proposition 1.3", page = 16 }, { locator = "Proposition 1.4", page = 17 }, { locator = "Example 1.10", page = 26 }, { locator = "Proposition 2.1", page = 43 }, { locator = "Theorem 2.11", page = 58 }, { locator = "Proposition 2.24", page = 70 }, { locator = "Proposition 4.5", page = 115 }]

[[references]]
author = "Geoffrey Powell"
title = "Topological K-theory and its applications"
url = "https://math.univ-angers.fr/~powell/documents/2015/kthy.pdf"
lang = "en"
locators = [{ locator = "§3.7, Proposition 3.57", page = 33 }, { locator = "Remark 3.58", page = 34 }]

[[references]]
author = "Daniel S. Freed"
title = "Lectures 9 & 10, Fredholm operators"
url = "https://people.math.harvard.edu/~dafr/M392C-2015/Notes/lecture9.pdf"
lang = "en"
locators = [{ locator = "Theorem 9.24", page = 5 }]

[[references]]
author = "Duke University"
title = "Lecture 14. K-theory, KO-theory, and James periodicity"
url = "https://sites.math.duke.edu/~kgw/8803_Stable/L14_K-theory.pdf"
lang = "en"
locators = [{ locator = "Theorem 2.2", page = 3 }]

[[references]]
author = "Animarium"
title = "Efimov K-theory"
url = "https://animarium.org/efimov-k-theory/entry/continuous-k-theory-of-compact-operators/index.html"
lang = "en"
locators = [{ locator = "Example 1.14" }]
+++

# 拓扑 K-理论

拓扑 $K$-理论研究拓扑空间上向量丛的稳定分类。先看一点上的复向量丛，也就是有限维复向量空间。它的同构类由维数决定，取直和就相当于把维数相加。再允许两个维数相减，我们就从自然数得到了整数。

把这一点换成紧 Hausdorff 空间 $X$，仍然可以用直和把复向量丛的同构类相加。再允许这些类作差，得到的群就记作 $K^0(X)$。实向量丛也有相应的群。对这两类向量丛，我们都可以问，两个不同构的向量丛会不会在群里给出同一个类？

## 定义

设 $X$ 是紧 Hausdorff 空间。以下向量丛均为有限秩，秩函数局部常值。记 $\operatorname{Vect}_{\mathbb C}(X)$ 为 $X$ 上复向量丛的同构类在直和下组成的交换幺半群。它的[[group-completion|群完备化]]
$$
K^0(X)=\operatorname{Vect}_{\mathbb C}(X)^{\mathrm{grp}}
$$
叫作 $X$ 的**零次复拓扑 $K$-群**。其中的元素称为**虚向量丛**，写成形式差 $[E]-[F]$。两个形式差 $[E]-[F]$ 和 $[E']-[F']$ 相等，是指存在向量丛 $G$ 使得
$$
E\oplus F'\oplus G\cong E'\oplus F\oplus G.
$$
把复向量丛换成实向量丛，得到**零次实拓扑 $K$-群** $KO^0(X)$。

在 $X$ 上选定基点 $x_0$。虚向量丛在 $x_0$ 的秩为
$$
\operatorname{rk}_{x_0}([E]-[F])
=\dim_{\mathbb C} E_{x_0}-\dim_{\mathbb C} F_{x_0}.
$$
称这个秩为零的类组成的子群为**约化 $K$-群**，记作 $\widetilde K^0(X)$。

用[[suspension|约化纬悬]]定义负次群。对 $m\geq 0$，令
$$
\widetilde K^{-m}(X)=\widetilde K^0(\Sigma^m X),
\qquad K^{-m}(X)=\widetilde K^0(\Sigma^m X_+),
$$
其中 $X_+=X\sqcup\{*\}$ 以新添的点为基点。由 [[bott-periodicity-topology|Bott 周期性]]，复理论按周期 $2$ 延拓到所有整数次。实理论的相应周期为 $8$。

## 例子

**一点与两点.** 维数差给出 $K^0(*)\cong\mathbb Z$。若 $X=\{a,b\}$ 是离散两点空间，可以分别指定两点处的维数，故 $K^0(X)\cong\mathbb Z^2$。以 $a$ 为基点，约化群是 $\{0\}\times\mathbb Z$。可见在不连通的空间上，约化类在别的分支上仍可有非零的秩。

**球面上的复线丛.** 把 $S^2$ 看作复射影直线。沿赤道把两个半球上的平凡复线丛粘在一起，所得的线丛取决于赤道上的转移函数。用恒等变换粘合，得到平凡线丛 $\mathbf 1$。再看万有商线丛 $\mathcal O(1)$ 的对偶 $H=\mathcal O(-1)$。

记标准基在商线中的像为 $s,t$。在 $s\ne 0$ 和 $t\ne 0$ 的两张坐标图上，分别以 $s$ 和 $t$ 为商线的局部基。若 $z=t/s$，两组对偶基就满足 $h_t=z^{-1}h_s$。因此在赤道 $|z|=1$ 上，从 $t$ 图的纤维坐标转到 $s$ 图的转移函数是
$$
g\colon S^1\longrightarrow\mathbb C^\times,\qquad
z\longmapsto z^{-1}.
$$
这里沿逆时针方向走一圈，$g$ 的环绕数是 $-1$。更换半球上的平凡化只会乘上能延拓到圆盘的函数，这些函数的环绕数为零。因此 $H$ 不平凡。

这两条线丛在 $K^0(S^2)$ 中仍能区分。若 $[H]=[\mathbf 1]$，就有 $H\oplus G\cong\mathbf 1\oplus G$。取行列式得到
$$
H\otimes\det G\cong\det G.
$$
两边再张量上 $(\det G)^\vee$ 就会得到 $H\cong\mathbf 1$，矛盾。因此 $1-[H]$ 是一个非零的约化类，这里 $1=[\mathbf 1]$。

**球面的实切丛.** 仍看 $S^2$，这次考虑它的实切丛 $TS^2$。在每一点 $p\in S^2$，切平面与法线 $\mathbb Rp$ 的直和就是 $\mathbb R^3$。法线丛有处处非零的截面 $p\mapsto p$，故
$$
TS^2\oplus\underline{\mathbb R}
\cong\underline{\mathbb R}^{\,3}.
$$
下划线表示平凡丛。于是 $[TS^2]=[\underline{\mathbb R}^{\,2}]$ 在 $KO^0(S^2)$ 中成立。

然而 $TS^2$ 并不平凡。否则可以选取连续的单位切向量场 $v$，从而有同伦
$$
(p,t)\longmapsto
\cos(\pi t)p+\sin(\pi t)v(p),\qquad 0\le t\le 1.
$$
两个向量正交，故右边始终在球面上。这会把恒等映射连续变到对径映射，可它们的映射度分别是 $1$ 和 $-1$。

## 性质

**稳定同构.** 设 $E,F$ 是紧 Hausdorff 空间 $X$ 上的复向量丛。两者在 $K^0(X)$ 中给出同一个类，当且仅当对某个 $n\ge 0$ 有
$$
E\oplus\underline{\mathbb C}^{\,n}
\cong F\oplus\underline{\mathbb C}^{\,n}.
$$
这时称 $E$ 和 $F$ **稳定同构**。实向量丛也有同样的判据。

按形式差的定义，$[E]=[F]$ 等价于存在向量丛 $G$ 使得 $E\oplus G\cong F\oplus G$。为什么可以把 $G$ 换成平凡丛？

取 $G$ 的有限平凡化开覆盖 $(U_i)$ 和从属于这个覆盖的单位分解 $(\rho_i)$。记局部平凡化给出的纤维坐标为 $\phi_i$。把 $\rho_i\phi_i$ 延拓为 $U_i$ 外的零映射。若 $G$ 在 $U_i$ 上秩为 $r_i$，就得到
$$
\begin{aligned}
G_x&\longrightarrow\bigoplus_i\mathbb C^{r_i},\\
v&\longmapsto\bigl(\rho_i(x)\phi_i(v)\bigr)_i.
\end{aligned}
$$
每个 $x$ 处总有一个 $\rho_i(x)>0$，所以这族映射把 $G$ 嵌入秩为 $n=\sum_i r_i$ 的平凡丛。取像的正交补 $G'$，就有 $G\oplus G'\cong\underline{\mathbb C}^{\,n}$。在原来的同构两边再添上 $G'$ 即得所需的同构。反过来，取 $G=\underline{\mathbb C}^{\,n}$ 即可。

同样，给 $F$ 添上补丛 $F'$，就能把任意虚向量丛写成
$$
[E]-[F]=[E\oplus F']-[\underline{\mathbb C}^{\,m}].
$$

**短正合列.** 对 $X$ 上的复向量丛短正合列
$$
0\longrightarrow A\xrightarrow{u}B\xrightarrow{v}C\longrightarrow0,
$$
给 $B$ 选取一个 Hermitian 度量。由于 $\ker v=u(A)$，$v$ 把 $u(A)$ 的正交补同构地映到 $C$。于是 $B\cong A\oplus C$，从而 $[B]=[A]+[C]$。

**乘法与拉回.** 张量积对直和满足分配律，所以 $[E][F]=[E\otimes F]$ 在 $K^0(X)$ 上定义了以 $1$ 为单位元的交换环结构。

设 $f\colon Y\to X$ 是紧 Hausdorff 空间之间的连续映射，$p\colon E\to X$ 是复向量丛。下图是[[cartesian-square|拉回方块]]。

![上边从拉回丛到原丛，下边是从 Y 到 X 的 f，两条竖直箭头都是丛投影。](#fig-pull)
*在 $y$ 处，方块的上边把拉回丛的纤维同构地映到 $E_{f(y)}$。*

拉回保持直和、张量积和平凡丛，所以诱导环同态
$$
f^*\colon K^0(X)\longrightarrow K^0(Y),\qquad [E]\longmapsto[f^*E].
$$
若两个映射同伦，沿它们拉回同一个向量丛，所得的两个丛同构。因此这两个映射诱导相同的环同态。

**分类空间与谱.** 设 $X$ 是紧 Hausdorff 空间。$X$ 上秩为 $r$ 的复向量丛的同构类，与连续映射 $X\to BU(r)$ 的同伦类一一对应。这里 $BU(r)$ 是酉群 $\mathrm U(r)$ 的[[classifying-space|分类空间]]，酉群带通常的拓扑。给向量丛添一条平凡线丛，对应于沿分块嵌入 $A\mapsto\operatorname{diag}(A,1)$ 诱导的映射
$$
BU(r)\longrightarrow BU(r+1).
$$
记这些分类空间的余极限为 $BU$，从 $BU(r)$ 到 $BU$ 的映射为 $i_r$。对虚向量丛 $[E]-[\underline{\mathbb C}^{\,n}]$，若 $E$ 的秩为 $r$，就可以记下整数 $r-n$ 和 $E$ 在 $BU$ 中的分类映射。

![上方是 BU(r) 到 BU(r+1) 的稳定化映射，两侧都通往整数 r−n 所在的 BU 分支。](#fig-stable)
*同时给两个丛添一条平凡线丛，虚秩不变，所得的两个到 $BU$ 的映射同伦。*

取标准的 CW 模型。由于 $X$ 和 $X\times[0,1]$ 紧，从 $X$ 到 $BU$ 的映射和这类映射之间的同伦都落在某个有限阶段 $BU(N)$。设两个虚秩为 $d$ 的类给出了同伦的映射。取 $N$ 充分大，使这条同伦落在 $BU(N)$ 中。给两个形式差各自的两项同时添上平凡线丛，就能把它们写成
$$
[E_1]-[\underline{\mathbb C}^{\,N-d}],\qquad
[E_2]-[\underline{\mathbb C}^{\,N-d}],
$$
其中 $E_1,E_2$ 的秩都是 $N$。这条同伦说明 $E_1\cong E_2$，所以原来的两个类相等。

反过来，给定整数 $d$ 和映射 $X\to BU$，取足够大的 $N\ge d$，使映射落在 $BU(N)$。从它所分类的丛中减去秩为 $N-d$ 的平凡丛，就得到虚秩为 $d$ 的类。若虚秩不恒定，在虚秩固定的各个开闭子集上分别这样做。于是
$$
K^0(X)\cong [X,\mathbb Z\times BU],
$$
其中方括号表示连续映射的同伦类。

还可以先保留所有秩的分类空间，再对直和作群完备化。这样得到的群状交换幺半[[anima|生象]]对应于一个连合[[spectrum|谱]] $\mathrm{ku}$，称为**连合复 $K$-理论谱**，满足
$$
\Omega^\infty\mathrm{ku}\simeq
\left(\coprod_{r\ge0}BU(r)\right)^{\mathrm{grp}}
\simeq\mathbb Z\times BU.
$$
由补充中的射影丛公式，$\beta=1-[\mathcal O(-1)]$ 生成 $\widetilde K^0(S^2)\cong\pi_2\mathrm{ku}$。把这个生成元变为可逆元，就得到**周期复 $K$-理论谱** $\mathrm{KU}=\mathrm{ku}[\beta^{-1}]$。对 CW 复形 $X$，我们用这个谱定义各次复拓扑 $K$-群
$$
\mathrm{KU}^j(X)=[\Sigma^\infty X_+,\Sigma^j\mathrm{KU}]_{\mathrm{Sp}}.
$$
右边取谱之间映射的同伦类。对有限 CW 复形，这给出的群正是前面定义的 $K^j(X)$。

## 关联

在概形上，向量丛的短正合列未必分裂。[[connective-k-theory|代数 $K$-理论]]将每条短正合列都纳入构造，在零次仍有 $[B]=[A]+[C]$。

拓扑情形中，向量丛的差还可以用算子族表示。设 $H$ 是可分无穷维复 Hilbert 空间。令 $\operatorname{Fred}(H)$ 为具有闭像、有限维核与有限维余核的有界算子 $H\to H$ 所成的空间，取算子范数拓扑。对紧 Hausdorff 空间 $X$，族指标给出
$$
[X,\operatorname{Fred}(H)]\cong K^0(X).
$$
在 [[continuous-k-theory|Efimov $K$-理论]]中，同一空间 $H$ 上的紧算子理想还可用来构造一个可对偶范畴，其连续 $K$-理论是整个周期谱 $\mathrm{KU}$。

## 补充

### 取同伦型时的限制

若紧 Hausdorff 空间 $X$ 有 CW 复形的同伦型，我们可以先取它的奇异同伦型 $\Pi_\infty X$，再到生象范畴里计算
$$
K^0(X)\cong\mathrm{ku}^0(\Pi_\infty X).
$$
只假设紧 Hausdorff 时，这一步可能丢掉信息。取实直线上的紧子空间
$$
X=\{0\}\cup\{1/n\mid n\ge1\}.
$$
任何向量丛在 $0$ 的某个邻域内都平凡，其余只剩有限个孤立点。因而同构类由秩函数决定。反过来，非负整数值的连续函数都可以这样实现，只要在各个取值的原像上取相应的平凡丛。作差以后得到
$$
K^0(X)\cong C(X,\mathbb Z).
$$
这里的函数 $a$ 满足 $a(1/n)$ 从某一项起就等于 $a(0)$。可是 $X$ 中的每条路径都是常值路径。单形道路连通，每个映到 $X$ 的奇异单形也只能是常值的。因此 $\Pi_\infty X$ 是静止生象，所以 $\mathrm{ku}^0(\Pi_\infty X)$ 允许任意函数 $X\to\mathbb Z$。例如在所有 $1/n$ 处取 $1$，在 $0$ 处取 $0$，就得到了一个不能来自向量丛之差的类。

### 射影空间与复定向

在复射影空间上取 $H=\mathcal O(-1)$，即万有商线丛 $\mathcal O(1)$ 的对偶，令 $u=1-[H]$。由射影丛公式，
$$
K^0(\mathbb{CP}^n)\cong\mathbb Z[u]/(u^{n+1}),
\qquad K^{-1}(\mathbb{CP}^n)=0.
$$
向低维射影空间限制相当于截去最高次项。Milnor 正合列中的 $\lim^1$ 项来自这些零群，因此
$$
\mathrm{KU}^0(\mathbb{CP}^\infty)
\cong\lim_n K^0(\mathbb{CP}^n)
\cong\mathbb Z[[u]].
$$
$u$ 在 $\mathbb{CP}^1$ 上限制为 $\beta$，所以 $x=\beta^{-1}u$ 给出 $\mathrm{KU}$ 的一个[[complex-orientation|复定向]]。对线丛 $L$ 记 $x(L)=\beta^{-1}(1-[L^\vee])$。由 $(L\otimes M)^\vee\cong L^\vee\otimes M^\vee$ 得
$$
x(L\otimes M)=x(L)+x(M)-\beta x(L)x(M).
$$
这就是此坐标下的乘法[[formal-group-law|形式群律]]。

### 有限秩向量丛的局限

无穷维复射影空间上的每个幂级数都来自两个有限秩向量丛的差吗？在有限 CW 复形 $Y$ 上，Chern 特征给出有理同构
$$
K^0(Y)\otimes\mathbb Q\xrightarrow{\;\operatorname{ch}\;}
\bigoplus_{j\ge 0}H^{2j}(Y;\mathbb Q).
$$
由上面的射影丛公式，$K^0(\mathbb{CP}^n)$ 是自由 Abel 群。因此在这个群上，Chern 特征在张量上 $\mathbb Q$ 之前就已经是单射。

秩为 $r$ 的复向量丛的 Chern 特征由秩和前 $r$ 个 Chern 类决定。在 $\mathbb{CP}^\infty$ 上，$H^{2j}(\mathbb{CP}^\infty;\mathbb Z)\cong\mathbb Z$，故指定这些数据只需有限多个整数。这些整数决定了丛在每个 $\mathbb{CP}^n$ 上的 $K$-类，进而决定了它在逆极限里的像。所以有限秩向量丛及其形式差只能给出可数多个类，而 $\mathbb Z[[u]]$ 不可数。

# topological K-theory

Topological $K$-theory studies vector bundles on a space up to stable isomorphism. Over a point, a complex vector bundle is just a finite-dimensional complex vector space. Its dimension determines its isomorphism class, and direct sum corresponds to addition of dimensions. Allowing differences of dimensions takes us from the natural numbers to the integers.

Now replace the point by a compact Hausdorff space $X$. Direct sum still lets us add isomorphism classes of complex vector bundles. Taking formal differences gives a group $K^0(X)$. We can do the same for real vector bundles. In either case, can two nonisomorphic bundles represent the same class?

## Definition

Let $X$ be a compact Hausdorff space. All bundles have finite rank, which need only be locally constant on $X$. Write $\operatorname{Vect}_{\mathbb C}(X)$ for the commutative monoid of isomorphism classes of complex vector bundles on $X$ under direct sum. Its [[group-completion|group completion]]
$$
K^0(X)=\operatorname{Vect}_{\mathbb C}(X)^{\mathrm{grp}}
$$
is the **zeroth complex topological $K$-group** of $X$. Its elements are called **virtual vector bundles** and are written as formal differences $[E]-[F]$. Two such differences $[E]-[F]$ and $[E']-[F']$ are equal if there is a vector bundle $G$ with
$$
E\oplus F'\oplus G\cong E'\oplus F\oplus G.
$$
Using real vector bundles gives the **zeroth real topological $K$-group** $KO^0(X)$.

Choose a basepoint $x_0\in X$. The rank of a virtual bundle at $x_0$ is
$$
\operatorname{rk}_{x_0}([E]-[F])
=\dim_{\mathbb C} E_{x_0}-\dim_{\mathbb C} F_{x_0}.
$$
The **reduced $K$-group** $\widetilde K^0(X)$ is the subgroup of classes of rank zero at $x_0$.

Define the groups in negative degrees by [[suspension|reduced suspension]]. For $m\geq 0$, put
$$
\widetilde K^{-m}(X)=\widetilde K^0(\Sigma^m X),
\qquad K^{-m}(X)=\widetilde K^0(\Sigma^m X_+),
$$
where $X_+=X\sqcup\{*\}$ has the added point as basepoint. By [[bott-periodicity-topology|Bott periodicity]], complex $K$-theory extends to all integer degrees with period $2$. Its real counterpart has period $8$.

## Examples

**One point and two points.** The difference of dimensions gives $K^0(*)\cong\mathbb Z$. On the discrete space $X=\{a,b\}$ we can prescribe the two dimensions independently, so $K^0(X)\cong\mathbb Z^2$. Taking $a$ as the basepoint gives the reduced group $\{0\}\times\mathbb Z$. Thus on a disconnected space a reduced class can have nonzero rank on other components.

**Complex line bundles on the sphere.** View $S^2$ as the complex projective line. Glue trivial complex line bundles over the two hemispheres along the equator. The identity gives the trivial line bundle $\mathbf 1$. Now consider the dual $H=\mathcal O(-1)$ of the universal quotient line bundle $\mathcal O(1)$.

Let $s,t$ denote the images of the standard basis vectors in the quotient line. Use $s$ as a local frame where $s\ne 0$ and $t$ where $t\ne 0$. With $z=t/s$, the dual frames satisfy $h_t=z^{-1}h_s$. Thus on the equator $|z|=1$ the transition function taking fibre coordinates in the $t$-chart to those in the $s$-chart is
$$
g\colon S^1\longrightarrow\mathbb C^\times,\qquad
z\longmapsto z^{-1}.
$$
With the equator oriented counterclockwise, $g$ has winding number $-1$. Changing trivialisations over the hemispheres multiplies $g$ by functions that extend over a disc. These have winding number zero, so $H$ is nontrivial.

The two line bundles remain distinct in $K^0(S^2)$. Indeed, if $[H]=[\mathbf 1]$, some $G$ would satisfy $H\oplus G\cong\mathbf 1\oplus G$. Taking determinants would give
$$
H\otimes\det G\cong\det G.
$$
Tensoring with $(\det G)^\vee$ would then give $H\cong\mathbf 1$, a contradiction. Thus $1-[H]$ is a nonzero reduced class, where $1=[\mathbf 1]$.

**The real tangent bundle of the sphere.** Still on $S^2$, consider the real tangent bundle $TS^2$. At each $p\in S^2$ the tangent plane and the normal line $\mathbb Rp$ sum directly to $\mathbb R^3$. The normal bundle has a nowhere vanishing section $p\mapsto p$, so
$$
TS^2\oplus\underline{\mathbb R}
\cong\underline{\mathbb R}^{\,3}.
$$
An underline denotes a trivial bundle. It follows that $[TS^2]=[\underline{\mathbb R}^{\,2}]$ in $KO^0(S^2)$.

Yet $TS^2$ is nontrivial. Otherwise we could choose a continuous unit tangent vector field $v$ and form the homotopy
$$
(p,t)\longmapsto
\cos(\pi t)p+\sin(\pi t)v(p),\qquad 0\le t\le 1.
$$
The two vectors are orthogonal, so the image lies on the sphere. This would give a homotopy from the identity to the antipodal map, whose degrees are $1$ and $-1$ respectively.

## Properties

**Stable isomorphism.** Two complex vector bundles $E,F$ on a compact Hausdorff space $X$ represent the same class in $K^0(X)$ if and only if for some $n\ge 0$ we have
$$
E\oplus\underline{\mathbb C}^{\,n}
\cong F\oplus\underline{\mathbb C}^{\,n}.
$$
We then say that $E$ and $F$ are **stably isomorphic**. The same criterion applies to real vector bundles.

By the definition of formal differences, $[E]=[F]$ if and only if $E\oplus G\cong F\oplus G$ for some vector bundle $G$. Why can we take $G$ to be trivial?

Choose a finite trivialising open cover $(U_i)$ for $G$ and a subordinate partition of unity $(\rho_i)$. Write $\phi_i$ for the fibre coordinates in the local trivialisation. Extend $\rho_i\phi_i$ by zero outside $U_i$. If $G$ has rank $r_i$ on $U_i$, this gives maps
$$
\begin{aligned}
G_x&\longrightarrow\bigoplus_i\mathbb C^{r_i},\\
v&\longmapsto\bigl(\rho_i(x)\phi_i(v)\bigr)_i.
\end{aligned}
$$
At each $x$ at least one $\rho_i(x)$ is positive, so these maps embed $G$ in a trivial bundle of rank $n=\sum_i r_i$. Taking the orthogonal complement $G'$ of the image gives $G\oplus G'\cong\underline{\mathbb C}^{\,n}$. Add $G'$ to both sides of the original isomorphism to obtain the desired one. For the converse, take $G=\underline{\mathbb C}^{\,n}$.

Likewise, choosing a complement $F'$ of $F$ lets us write any virtual bundle in the form
$$
[E]-[F]=[E\oplus F']-[\underline{\mathbb C}^{\,m}].
$$

**Short exact sequences.** Given a short exact sequence of complex vector bundles on $X$
$$
0\longrightarrow A\xrightarrow{u}B\xrightarrow{v}C\longrightarrow0,
$$
choose a Hermitian metric on $B$. Since $\ker v=u(A)$, the map $v$ identifies the orthogonal complement of $u(A)$ with $C$. Thus $B\cong A\oplus C$ and $[B]=[A]+[C]$.

**Products and pullbacks.** Tensor product distributes over direct sum. Hence $[E][F]=[E\otimes F]$ makes $K^0(X)$ a commutative ring with unit $1$.

Let $f\colon Y\to X$ be a continuous map of compact Hausdorff spaces and $p\colon E\to X$ a complex vector bundle. The following is a [[cartesian-square|pullback square]].

![The top arrow maps the pullback bundle to E over the map f from Y to X. Both vertical arrows are bundle projections.](#fig-pull)
*At $y$ the top map identifies the fibre of the pullback with $E_{f(y)}$.*

Pullback preserves direct sums, tensor products and trivial bundles, so it induces a ring homomorphism
$$
f^*\colon K^0(X)\longrightarrow K^0(Y),\qquad [E]\longmapsto[f^*E].
$$
Homotopic maps pull each bundle back to isomorphic bundles and hence induce the same ring homomorphism.

**Classifying spaces and spectra.** Isomorphism classes of rank $r$ complex vector bundles on a compact Hausdorff space $X$ correspond bijectively to homotopy classes of maps $X\to BU(r)$. Here $BU(r)$ is the [[classifying-space|classifying space]] of the unitary group $\mathrm U(r)$ with its usual topology. Adding a trivial line corresponds to the map
$$
BU(r)\longrightarrow BU(r+1)
$$
induced by the block inclusion $A\mapsto\operatorname{diag}(A,1)$. Write $BU$ for the colimit of these spaces and $i_r$ for the map from $BU(r)$ to $BU$. For a virtual bundle $[E]-[\underline{\mathbb C}^{\,n}]$ with $E$ of rank $r$, record the integer $r-n$ and the classifying map of $E$ stabilised to $BU$.

![The stabilisation map from BU(r) to BU(r+1) and the two maps to the component of the stable classifying space indexed by r−n.](#fig-stable)
*Adding a trivial line to both terms preserves the virtual rank and gives homotopic maps to $BU$.*

Use the standard CW models. Since $X$ and $X\times[0,1]$ are compact, each map from $X$ to $BU$ and each homotopy between such maps factors through some finite stage $BU(N)$. Suppose two classes of virtual rank $d$ give homotopic maps. Choose $N$ large enough for the homotopy to factor through $BU(N)$. By adding trivial lines to both terms of each difference we can write the classes as
$$
[E_1]-[\underline{\mathbb C}^{\,N-d}],\qquad
[E_2]-[\underline{\mathbb C}^{\,N-d}],
$$
with $E_1,E_2$ of rank $N$. The homotopy shows that $E_1\cong E_2$, so the original classes agree.

Conversely, given an integer $d$ and a map $X\to BU$, choose $N\ge d$ large enough that the map factors through $BU(N)$. Subtract a trivial bundle of rank $N-d$ from the bundle it classifies to obtain a class of virtual rank $d$. If the virtual rank varies, apply the construction separately on each clopen subset of constant virtual rank. We obtain
$$
K^0(X)\cong[X,\mathbb Z\times BU],
$$
where brackets denote homotopy classes of continuous maps.

We can also keep the classifying spaces for all ranks and take their group completion under direct sum. The resulting grouplike commutative monoid in [[anima|animae]] corresponds to a connective [[spectrum|spectrum]] $\mathrm{ku}$, the **connective complex $K$-theory spectrum**. We have
$$
\Omega^\infty\mathrm{ku}\simeq
\left(\coprod_{r\ge0}BU(r)\right)^{\mathrm{grp}}
\simeq\mathbb Z\times BU.
$$
The projective bundle formula below shows that $\beta=1-[\mathcal O(-1)]$ generates $\widetilde K^0(S^2)\cong\pi_2\mathrm{ku}$. Inverting this generator gives the **periodic complex $K$-theory spectrum** $\mathrm{KU}=\mathrm{ku}[\beta^{-1}]$. For a CW complex $X$ we use this spectrum to define complex topological $K$-theory in all degrees by
$$
\mathrm{KU}^j(X)=[\Sigma^\infty X_+,\Sigma^j\mathrm{KU}]_{\mathrm{Sp}}.
$$
The right side consists of homotopy classes of maps of spectra. For a finite CW complex these are the groups $K^j(X)$ defined above.

## Connections

Short exact sequences of vector bundles on a scheme need not split. [[connective-k-theory|Algebraic $K$-theory]] incorporates every short exact sequence into its construction, so in degree zero we still have $[B]=[A]+[C]$.

In topology we can also represent differences of vector bundles by families of operators. Let $H$ be a separable infinite-dimensional complex Hilbert space. Write $\operatorname{Fred}(H)$ for the space of bounded operators $H\to H$ with closed image and finite-dimensional kernel and cokernel, equipped with the operator norm topology. For $X$ compact Hausdorff the family index gives an isomorphism
$$
[X,\operatorname{Fred}(H)]\cong K^0(X).
$$
In [[continuous-k-theory|Efimov $K$-theory]], the ideal of compact operators on the same $H$ leads to a dualisable category whose continuous $K$-theory is the entire periodic spectrum $\mathrm{KU}$.

## Supplements

### Passing to the homotopy type

If a compact Hausdorff space $X$ has the homotopy type of a CW complex, we may first take its singular homotopy type $\Pi_\infty X$ and compute in animae
$$
K^0(X)\cong\mathrm{ku}^0(\Pi_\infty X).
$$
This step can lose information for a general compact Hausdorff space. Consider the compact subspace of the real line
$$
X=\{0\}\cup\{1/n\mid n\ge1\}.
$$
Every vector bundle is trivial in some neighbourhood of $0$, leaving only finitely many isolated points. Its rank function therefore determines its isomorphism class. Conversely, given a continuous function to the nonnegative integers, take a trivial bundle of the prescribed rank on each level set. Passing to differences gives
$$
K^0(X)\cong C(X,\mathbb Z).
$$
For such a function $a$ the values $a(1/n)$ eventually agree with $a(0)$. Yet every path in $X$ is constant. As each simplex is path connected, every singular simplex in $X$ is constant too. Thus $\Pi_\infty X$ is a discrete anima and $\mathrm{ku}^0(\Pi_\infty X)$ allows arbitrary functions $X\to\mathbb Z$. For example, the function taking value $1$ at every $1/n$ and $0$ at the origin cannot come from a difference of vector bundles.

### Projective spaces and complex orientation

On complex projective space let $H=\mathcal O(-1)$ be the dual of the universal quotient line bundle $\mathcal O(1)$ and set $u=1-[H]$. By the projective bundle formula,
$$
K^0(\mathbb{CP}^n)\cong\mathbb Z[u]/(u^{n+1}),
\qquad K^{-1}(\mathbb{CP}^n)=0.
$$
Restriction to the preceding projective space drops the highest term. The $\lim^1$ term in the Milnor exact sequence comes from these zero groups, so
$$
\mathrm{KU}^0(\mathbb{CP}^\infty)
\cong\lim_n K^0(\mathbb{CP}^n)
\cong\mathbb Z[[u]].
$$
Since $u$ restricts to $\beta$ on $\mathbb{CP}^1$, the class $x=\beta^{-1}u$ gives a [[complex-orientation|complex orientation]] of $\mathrm{KU}$. For a line bundle $L$ put $x(L)=\beta^{-1}(1-[L^\vee])$. The isomorphism $(L\otimes M)^\vee\cong L^\vee\otimes M^\vee$ gives
$$
x(L\otimes M)=x(L)+x(M)-\beta x(L)x(M).
$$
This is the multiplicative [[formal-group-law|formal group law]] in this coordinate.

### Limits of finite-rank bundles

Does every power series on infinite complex projective space come from a difference of two finite-rank bundles? For a finite CW complex $Y$, the Chern character gives a rational isomorphism
$$
K^0(Y)\otimes\mathbb Q\xrightarrow{\;\operatorname{ch}\;}
\bigoplus_{j\ge 0}H^{2j}(Y;\mathbb Q).
$$
By the projective bundle formula above, $K^0(\mathbb{CP}^n)$ is free abelian. Hence the Chern character on this group is injective even before tensoring with $\mathbb Q$.

The Chern character of a rank $r$ complex vector bundle is determined by its rank and first $r$ Chern classes. On $\mathbb{CP}^\infty$ each group $H^{2j}(\mathbb{CP}^\infty;\mathbb Z)$ is isomorphic to $\mathbb Z$, so these data amount to a finite list of integers. They determine the $K$-class of the bundle on each $\mathbb{CP}^n$ and hence its image in the inverse limit. Finite-rank bundles and their formal differences can therefore account for only countably many classes, whereas $\mathbb Z[[u]]$ is uncountable.

# 图源 / Figure sources

```tikz fig-pull
\begin{tikzcd}[column sep=3.7em,row sep=2em]
 f^*E\arrow[r,"\widetilde f"]\arrow[d,"p'"']\arrow[dr,phantom,"\lrcorner"{pos=.17}] & E\arrow[d,"p"]\\
 Y\arrow[r,"f"'] & X
\end{tikzcd}
```

```tikz fig-stable
\begin{tikzcd}[column sep=3.3em,row sep=2.4em]
 BU(r)\arrow[rr,"{+\mathbf 1}"]\arrow[dr,"i_r"'] && BU(r+1)\arrow[dl,"i_{r+1}"]\\
 & \{r-n\}\times BU &
\end{tikzcd}
```

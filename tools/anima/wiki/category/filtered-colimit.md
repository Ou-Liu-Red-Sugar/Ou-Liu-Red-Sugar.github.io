+++
order = 32
catalog_order = 66
related = ["filtered-category", "colimit", "finite-presentation", "ring-localization", "sifted-colimit", "accessible-functor", "phantom-map"]
glossary = ["I:filtered colimit"]
keywords = ["滤余极限", "Milnor 正合列", "Milnor exact sequence", "AB5"]

[[references]]
author = "The Stacks Project Authors"
title = "The Stacks Project"
url = "https://stacks.math.columbia.edu/tag/04AX"
lang = "en"
locators = [{locator = "§4.19, Lemma 4.19.2"}]

[[references]]
author = "The Stacks Project Authors"
title = "The Stacks Project"
url = "https://stacks.math.columbia.edu/tag/00QL"
lang = "en"
locators = [{locator = "Lemmas 10.127.1 and 10.127.3"}]

[[references]]
author = "The Stacks Project Authors"
title = "The Stacks Project"
url = "https://stacks.math.columbia.edu/tag/0G8P"
lang = "en"
locators = [{locator = "Lemma 10.11.4"}]

[[references]]
author = "The Stacks Project Authors"
title = "The Stacks Project"
url = "https://stacks.math.columbia.edu/tag/0BSK"
lang = "en"
locators = [{locator = "Lemmas 10.155.7 and 10.155.11"}]

[[references]]
author = "The Stacks Project Authors"
title = "The Stacks Project"
url = "https://stacks.math.columbia.edu/tag/04HW"
lang = "en"
locators = [{locator = "§59.33"}]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/adjunctions/filtered-and-sifted-categories/index.html"
lang = "en"
locators = [{locator = "Theorem 22.6.3, Corollary 22.6.5"}]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/spectra-and-stable-infinity-categories/homology-and-cohomology-theories-represented-by-spectra/index.html"
lang = "en"
locators = [{locator = "Corollary 4.6.7"}]
+++

# 滤过余极限

要把 $\frac12\in\mathbb Z[1/2]$ 和 $\frac13\in\mathbb Z[1/3]$ 相加，可以先把这两个环都嵌入 $\mathbb Z[1/6]$。在这个环里，
$$
\frac12+\frac13=\frac56.
$$

一般地，令 $A_n=\mathbb Z[1/n]$。当 $n\mid m$ 时，$A_n\subseteq A_m$。任取有限多个正整数，都能找到一个公倍数 $m$。这说明按整除关系排列的正整数构成滤过偏序集，而相应的有限多个环都包含在 $A_m$ 中。

每个分数 $a/b$（$b>0$）都属于 $A_b$，所以这些子环的并是 $\mathbb Q$。给定一族与包含映射相容的环同态 $A_n\to R$，同一分数无论在哪一项取像，结果都一样。这样得到的映射 $\mathbb Q\to R$ 保持加法和乘法，因为任意两个分数都可以放到同一项里做运算。这个环同态由它在各个 $A_n$ 上的限制唯一确定。换言之，$\mathbb Q$ 是这些环的滤过余极限。
$$
\operatorname*{colim}_{n\in(\mathbb Z_{\ge1},\,\mid)}\mathbb Z[1/n]\cong\mathbb Q.
$$

## 定义

设 $I$ 是小[[filtered-category|滤过范畴]]，$D\colon I\to\mathcal C$ 是[[diagram|图表]]。若 $D$ 的[[colimit|余极限]]存在，就称它为**滤过余极限**。

记这个余极限为 $L$，余锥的各分量为 $\iota_i\colon D(i)\to L$。对任意 $T\in\mathcal C$，与这些分量复合给出自然等价
$$
\operatorname{Map}_{\mathcal C}(L,T)
\xrightarrow{\sim}\lim_{i\in I^{\mathrm{op}}}\operatorname{Map}_{\mathcal C}(D(i),T).
$$
右边是以 $T$ 为顶点的余锥所成的生象，包含各分量之间的相容同伦及更高的相容数据。

## 例子

**集合、环和模.** 开头的环都是 $\mathbb Q$ 的子环。若过渡映射不一定是单射，怎样判断两个代表元给出同一元素？

固定交换环 $R$。设 $I$ 是小的经典滤过范畴，$D$ 取值于集合、交换环或 $R$-模的经典范畴。此时映射生象是静止的，余锥的相容条件就化为等式。取各项底层集合的无交并，再取商集
$$
L=\left(\coprod_{i\in I}D(i)\right)\!/\sim.
$$
对 $x\in D(i)$ 和 $y\in D(j)$，规定 $(i,x)\sim(j,y)$ 当且仅当存在 $u\colon i\to k$ 和 $v\colon j\to k$，使得
$$
D(u)(x)=D(v)(y).
$$

再取 $z\in D(\ell)$。要检验传递性，设 $x,y$ 在 $D(k)$ 中的像相同，$y,z$ 在 $D(m)$ 中的像相同。仅仅把 $k,m$ 都映到某个 $t$，还不能保证 $y$ 沿两条路在 $D(t)$ 中的像相同。

![指标 i 和 j 映到 k，j 和 ℓ 映到 m。从 k 和 m 引出虚线到 t，使两条从 j 到 t 的复合相等。](#fig-trans)
*对实线组成的有限图表取余锥，就能选到满足 $av=bw$ 的 $a,b$。*

现在 $y$ 的两个像相同，$x$ 和 $z$ 在 $D(t)$ 中的像也就相同了。再由自反性和对称性，$\sim$ 是等价关系。给定相容的映射 $g_i\colon D(i)\to T$，令 $[i,x]\mapsto g_i(x)$，便得到映射 $L\to T$。这是唯一能同时延拓各个 $g_i$ 的映射。

在环和模中，还要给出加法。任取 $x\in D(i)$ 和 $y\in D(j)$，只需选取 $u\colon i\to k$ 和 $v\colon j\to k$，就可以定义
$$
[i,x]+[j,y]=[k,D(u)(x)+D(v)(y)].
$$
若改选代表元或箭头，把两种选择和用来判定代表元等价的箭头放在同一个有限图表中。对这张图表取余锥，两个和就有相同的像。环的乘法和模的纯量乘法也可这样定义。若各个 $g_i$ 是同态，诱导的映射也保持这些运算，故 $L$ 确实给出相应范畴中的余极限。

## 性质

**紧对象.** 余极限的泛性质描述从 $L$ 映出的态射。反过来，给定 $f\colon B\to L$，能否找到某一项 $D(i)$ 和态射 $g\colon B\to D(i)$，使 $\iota_i g\simeq f$？

设 $\mathcal C$ 有小滤过余极限。若对每个小滤过图表 $D$，下列映射都是等价，就称 $B$ 为[[compact-object|紧对象]]。
$$
\operatorname*{colim}_{i\in I}\operatorname{Map}_{\mathcal C}(B,D(i))
\longrightarrow\operatorname{Map}_{\mathcal C}(B,L).
$$
由于 $\pi_0$ 保持余极限，取 $\pi_0$ 后，每个同伦类 $[f]$ 都来自某一项中的 $[g]$，即 $\iota_i g\simeq f$。映射生象的等价还保留了映射之间的同伦及更高同伦。

在经典范畴中，紧性只需对经典滤过图表检验 $\operatorname{Hom}$ 集合之间的比较映射是否为双射。事实上，取值于经典范畴的图表经由指标范畴的同伦范畴分解。若指标范畴滤过，其同伦范畴也滤过，且静止生象的滤过余极限仍是静止生象。

**有限表现.** 设 $R$ 是交换环。在经典交换 $R$-代数范畴中，紧对象恰好是[[finite-presentation|有限表现]]的代数。设
$$
B=R[t_1,\ldots,t_d]/(f_1,\ldots,f_s).
$$
给定 $R$-代数同态 $f\colon B\to L$。生成元只有有限个，因而能在同一项 $D(i_0)$ 中为它们的像选出代表元。这些选择给出从多项式环出发的同态 $\tilde g$。要使它经由 $B$ 分解，还得让这些代表元满足全部关系。

![商映射 q 从多项式环映到 B。虚线表示先将各变元映到 D(i₀)，再在 D(i₁) 得到从 B 出发的同态，与余锥分量复合后给出 f。](#fig-1)
*$u$ 把 $\tilde g(f_1),\ldots,\tilde g(f_s)$ 同时映为零，故 $u\tilde g$ 经由 $q$ 分解。*

每个 $\tilde g(f_j)$ 在 $L$ 中都等于零，因而经某个过渡映射就变为零。关系也只有有限条，滤过性保证可以取同一个 $u$。这就证明了比较映射的满射性。若两个同态在 $L$ 中相等，只需让它们在有限多个生成元上的取值分别相等。再用一次滤过性，这些等式也能在同一项中成立，故比较映射还是单射。

反过来，每个交换 $R$-代数 $B$ 都是有限表现的 $R$-代数的滤过余极限。若 $B$ 紧，$\operatorname{id}_B$ 就经由某一项 $P$ 分解。
$$
B\xrightarrow{s}P\xrightarrow{r}B,\qquad rs=\operatorname{id}_B.
$$
设 $p_1,\ldots,p_d$ 生成 $P$。在 $P$ 的有限表现中再添上 $p_j=sr(p_j)$ 这 $d$ 条关系，就得到 $B$ 的有限表现。事实上，在这个商代数中每个元素都等于它在 $sr$ 下的像，故 $r,s$ 诱导一对互逆的同构。

在经典 $R$-模范畴中，紧对象也恰好是有限表现的模。这里的有限表现指正合列 $R^s\to R^d\to B\to0$，其中 $s,d$ 有限。

**无穷多条关系.** 若有无穷多条关系，就可能每一条都在某一项中成立，却没有一项能让它们同时成立。设 $k$ 为域，取
$$
\begin{aligned}
R&=k[x_1,x_2,\ldots],\\
A_m&=R/(x_1,\ldots,x_m)\qquad(m\ge1),\\
B&=R/(x_1,x_2,\ldots)\cong k.
\end{aligned}
$$
以商映射为过渡映射。每个多项式只含有限多个变元，故 $\operatorname{colim}_m A_m\cong B$。但对每个 $m$，$x_{m+1}$ 在 $B$ 中为零，在 $A_m$ 中却非零，因而不存在 $R$-代数同态 $B\to A_m$。于是
$$
\begin{aligned}
\operatorname*{colim}_m\operatorname{Hom}_{R\text{-alg}}(B,A_m)&=\varnothing,\\
\operatorname{Hom}_{R\text{-alg}}(B,\operatorname*{colim}_m A_m)&=\{\operatorname{id}_k\}.
\end{aligned}
$$

**有限极限.** 在[[anima|生象]]范畴和集合范畴中，滤过余极限与有限极限交换。对集合值图表，可以先转到指标范畴的同伦范畴去算滤过余极限。要证明取滤过余极限保持有限极限，只需检验终对象和拉回。这两种极限都以有限的经典范畴为指标，因而可以用第一则补充中的证明。那里还给出了可数积的反例。

在经典模范畴和交换群层范畴中，滤过余极限保持短正合列。这是 Grothendieck 的 AB5 性质。

**同伦群.** 设 $(X_i,x_i)$ 是带基点生象的小滤过图表，$x$ 是余极限的基点。遗忘基点保持滤过余极限。由于环路生象 $\Omega X\simeq *\times_X *$ 是拉回，取环路也保持滤过余极限。迭代 $n$ 次再取 $\pi_0$，就得到
$$
\operatorname{colim}_{i\in I}\pi_n(X_i,x_i)\xrightarrow{\sim}\pi_n\!\left(\operatorname{colim}_{i\in I}X_i,x\right)\qquad(n\ge 0).
$$
当 $n=0$ 时，这是带基点集合之间的双射。由 $\Omega^n X\simeq\operatorname{Map}_*(S^n,X)$ 还可看出，带基点球面 $S^n$ 是紧对象。

**余极限与张量积.** 在有小余极限的范畴中，取余极限是常值图表函子的左伴随，所以滤过余极限与其他小余极限交换，例如余积与余等化子。固定交换环 $R$ 上的模 $M$，函子 $M\otimes_R-$ 是 $\operatorname{Hom}_R(M,-)$ 的左伴随，故
$$
M\otimes_R(\operatorname*{colim}_I N_i)\cong\operatorname*{colim}_I(M\otimes_R N_i).
$$

## 关联

**点的邻域.** 对交换环的滤过图表取 $\operatorname{Spec}$，得到仿射概形的余滤过图表，且有
$$
\operatorname{Spec}(\operatorname{colim}_I A_i) \cong \lim_{I^{\mathrm{op}}} \operatorname{Spec} A_i.
$$
例如，设 $\mathfrak p\in\operatorname{Spec} A$。当 $f$ 遍历 $\mathfrak p$ 以外的元素时，各主开邻域 $D(f)$ 的坐标环 $A_f$ 的滤过余极限是局部环 $A_{\mathfrak p}$，所以这些邻域的极限是 $\operatorname{Spec} A_{\mathfrak p}$。

若改用仿射平展邻域，指定 $\mathfrak p$ 上方一点并要求诱导的剩余域映射是同构，所得极限便是 $A_{\mathfrak p}$ 的 Hensel 化的谱。若固定 $\mathfrak p$ 上方的几何点，改取这个几何点的仿射平展邻域，则得到相应的严格 Hensel 化的谱。

**可达函子.** 可达范畴之间的函子若对某个小的无穷正则基数 $\kappa$ 保持小的 $\kappa$-滤过余极限，就称为[[accessible-functor|可达函子]]。

小范畴 $\mathcal C_0$ 的归纳完备化 $\operatorname{Ind}(\mathcal C_0)$ 由可表预层在滤过余极限下生成。由 Yoneda 引理，从可表预层映出相当于在相应对象处求值。求值保持滤过余极限，故这些生成元都是紧对象。

## 补充

### 集合中的有限极限与可数积

**比较映射.** 设 $I$ 是小的经典滤过范畴，$J$ 是只有有限多个对象和有限多条态射的经典范畴。给定 $D\colon I\times J\to\mathsf{Set}$，逐个取坐标得到
$$
\begin{aligned}
\Phi\colon{}&\operatorname{colim}_{i \in I} \lim_{j \in J} D(i, j) \longrightarrow \lim_{j \in J} \operatorname{colim}_{i \in I} D(i, j),\\
&[i,\, (x_j)_{j \in J}] \longmapsto ([i, x_j])_{j \in J}.
\end{aligned}
$$

**满射.** 在右边取一个相容族 $([i_j,x_j])_{j\in J}$。由于 $J$ 只有有限多个对象，可将各个代表元映到同一项 $i_0\in I$，记所得的像为 $y_j$。对每条态射 $\alpha\colon j\to j'$，相容性给出
$$
[i_0,D(\operatorname{id}_{i_0},\alpha)(y_j)]=[i_0,y_{j'}].
$$
等式两边的代表元沿某一对箭头 $i_0\rightrightarrows k_\alpha$ 映到同一个元素。由于 $J$ 只有有限多条态射，可以对所有这些箭头组成的有限图表取余锥。

![从 i₀ 到每个 kα 都有一对平行态射。每一对与通向 i₁ 的虚线复合后都得到同一条 h。](#fig-cocone)
*每个三角形给出同一条 $h\colon i_0\to i_1$，故所有相容等式在第 $i_1$ 项同时成立。*

此时得到的族属于 $\lim_{j \in J} D(i_1, j)$，且映到原来的相容族，故 $\Phi$ 满射。

**单射.** 对左边的两个元素，先在同一项 $i$ 选取代表元。若它们在右边的像相同，则对每个 $j$，两个代表元的第 $j$ 个分量可以沿一对箭头 $i\rightrightarrows m_j$ 映到同一元素。对这些箭头组成的有限图表取余锥，就得到一条态射 $i\to i_2$，使所有分量同时相等。因此左边的两个元素相同。

**可数积.** 把 $J$ 换成可数离散集 $\mathbb{N}$。取 $I = (\mathbb{N}, \le)$，令 $D(i, n) \coloneqq \{0, 1, \dots, i\}$，过渡映射为包含。每个坐标的余极限是 $\mathbb{N}$，然而在第 $i$ 项中，所有坐标都以 $i$ 为上界。故
$$
\bigcup_i\{0,\ldots,i\}^{\mathbb N}\subsetneq\mathbb N^{\mathbb N},
$$
其中数列 $(0, 1, 2, \dots) \in \mathbb{N}^{\mathbb{N}}$ 属于右边，却不属于左边。

![图中绿色数列的各项不超过 2，红色数列从 n 等于 3 起超过 2。](#fig-2)
*绿色数列在指标 $i=2$ 对应的积 $\{0,1,2\}^{\mathbb N}$ 中。红色数列 $a_n=n$ 没有统一上界，因而不属于任何一项的积。*

### 同伦类与幻影映射

**Milnor 正合列.** 给定从余极限映出的态射，若只知道它在各项上的限制的同伦类，能否确定原态射的同伦类？

设 $\mathcal C$ 是局部小的稳定范畴，例如 $\mathsf{Sp}$ 或 $\mathcal D(R)$。设序列 $X_0\to X_1\to\cdots$ 有余极限 $X$。取 $Y\in\mathcal C$，记 $[X,Y]=\pi_0\operatorname{Map}_{\mathcal C}(X,Y)$。从 $X$ 到 $Y$ 的映射谱是从各个 $X_n$ 到 $Y$ 的映射谱所成的塔的极限。对这座塔应用 Milnor 正合列，得到
$$
\begin{aligned}
0\longrightarrow {\lim_n}^1 &\pi_1\operatorname{Map}_{\mathcal C}(X_n,Y)\\
\longrightarrow{}&[X,Y]\\
\longrightarrow{}&\lim_n[X_n,Y]\longrightarrow0.
\end{aligned}
$$
映射 $[X,Y]\to\lim_n[X_n,Y]$ 把同伦类送到它在各项上的限制。它的核正是 $\lim^1$ 项的像。因此，能由这些限制唯一确定原来的同伦类，当且仅当 $\lim^1$ 项为零。

**幻影映射.** 再设 $\mathcal C$ 有小滤过余极限。若 $f\colon X\to Y$ 在每个 $X_n$ 上的限制都零同伦，则对任意紧对象 $K$ 和任意 $g\colon K\to X$，复合 $fg$ 也零同伦，因为 $g$ 在同伦意义下经由某个 $X_n$ 分解。这样的 $f$ 就是[[phantom-map|幻影映射]]。若每个 $X_n$ 都紧，取 $g$ 为各个余锥分量，便知反过来也成立。

# filtered colimit

To add $\frac12\in\mathbb Z[1/2]$ and $\frac13\in\mathbb Z[1/3]$, we can embed both rings in $\mathbb Z[1/6]$, where
$$
\frac12+\frac13=\frac56.
$$

More generally, put $A_n=\mathbb Z[1/n]$. Whenever $n\mid m$, we have $A_n\subseteq A_m$. Given finitely many positive integers, take a common multiple $m$. Then $A_m$ contains all the corresponding rings. The existence of common multiples makes the positive integers a filtered poset under divisibility.

Every fraction $a/b$ with $b>0$ belongs to $A_b$, so these subrings have union $\mathbb Q$. Given ring maps $A_n\to R$ compatible with the inclusions, the image of a fraction is independent of the stage at which we evaluate it. The resulting map $\mathbb Q\to R$ preserves addition and multiplication because we can perform both operations on any two fractions at a common stage. Its restrictions to the $A_n$ determine it uniquely. Thus $\mathbb Q$ is the filtered colimit of these rings.
$$
\operatorname*{colim}_{n\in(\mathbb Z_{\ge1},\,\mid)}\mathbb Z[1/n]\cong\mathbb Q.
$$

## Definition

Let $I$ be a small [[filtered-category|filtered category]] and $D\colon I\to\mathcal C$ a [[diagram|diagram]]. The [[colimit]] of $D$, when it exists, is called a **filtered colimit**.

Write $L$ for this colimit and $\iota_i\colon D(i)\to L$ for the components of the colimit cocone. For every $T\in\mathcal C$, composition with these maps induces a natural equivalence
$$
\operatorname{Map}_{\mathcal C}(L,T)
\xrightarrow{\sim}\lim_{i\in I^{\mathrm{op}}}\operatorname{Map}_{\mathcal C}(D(i),T).
$$
The right side is the anima of cocones with vertex $T$, including the homotopies that witness compatibility and all higher coherences.

## Examples

**Sets, rings and modules.** The rings in the introduction are subrings of $\mathbb Q$. If the transition maps need not be injective, how can we tell when two representatives define the same element?

Fix a commutative ring $R$. Suppose $I$ is a small ordinary filtered category and $D$ takes values in the ordinary category of sets, commutative rings or $R$-modules. Mapping animae are static, so the compatibility conditions for a cocone reduce to equalities. Form the quotient of the disjoint union of the underlying sets
$$
L=\left(\coprod_{i\in I}D(i)\right)\!/\sim.
$$
For $x\in D(i)$ and $y\in D(j)$, put $(i,x)\sim(j,y)$ if and only if there are arrows $u\colon i\to k$ and $v\colon j\to k$ such that
$$
D(u)(x)=D(v)(y).
$$

Take $z\in D(\ell)$. To check transitivity, suppose $x$ and $y$ have the same image in $D(k)$, and $y$ and $z$ have the same image in $D(m)$. For arbitrary arrows from $k$ and $m$ to a common object $t$, the two images of $y$ in $D(t)$ may differ.

![The indices i and j map to k, and j and l map to m. The two composites from j to t agree.](#fig-trans)
*A cocone on the finite diagram of solid arrows supplies $a$ and $b$ with $av=bw$.*

Now the two images of $y$ agree, so $x$ and $z$ have the same image in $D(t)$. Since reflexivity and symmetry are immediate, $\sim$ is an equivalence relation. Given compatible maps $g_i\colon D(i)\to T$, the rule $[i,x]\mapsto g_i(x)$ gives the unique map $L\to T$ extending all the $g_i$.

For rings and modules we also need to define addition. Given any $x\in D(i)$ and $y\in D(j)$, choose arrows $u\colon i\to k$ and $v\colon j\to k$ and put
$$
[i,x]+[j,y]=[k,D(u)(x)+D(v)(y)].
$$
If we change representatives or arrows, form a finite diagram containing both choices and the arrows witnessing equivalence of representatives. A cocone on this diagram takes the two sums to the same element. The same construction works for multiplication in rings and scalar multiplication in modules. If the $g_i$ are homomorphisms, the induced map preserves these operations as well. Thus $L$ gives the colimit in the corresponding category.

## Properties

**Compact objects.** The universal property describes maps out of $L$. What about maps into $L$? Given $f\colon B\to L$, can we find a stage $D(i)$ and a map $g\colon B\to D(i)$ such that $\iota_i g\simeq f$?

Suppose $\mathcal C$ admits small filtered colimits. An object $B$ is [[compact-object|compact]] if the following map is an equivalence for every small filtered diagram $D$.
$$
\operatorname*{colim}_{i\in I}\operatorname{Map}_{\mathcal C}(B,D(i))
\longrightarrow\operatorname{Map}_{\mathcal C}(B,L).
$$
Since $\pi_0$ preserves colimits, every class $[f]$ comes from a class $[g]$ at some stage $i$, so $\iota_i g\simeq f$. The equivalence of mapping animae also captures homotopies between maps and their higher homotopies.

In an ordinary category it suffices to check that the comparison map on $\operatorname{Hom}$ sets is bijective for ordinary filtered diagrams. Indeed, a diagram in an ordinary category factors through the homotopy category of its indexing category. The homotopy category of a filtered category is filtered, and filtered colimits of static animae remain static.

**Finite presentation.** Let $R$ be a commutative ring. In the ordinary category of commutative $R$-algebras the compact objects are precisely the [[finite-presentation|finitely presented]] ones. Suppose
$$
B=R[t_1,\ldots,t_d]/(f_1,\ldots,f_s).
$$
Given an $R$-algebra map $f\colon B\to L$, choose representatives of the images of the generators at a common stage $D(i_0)$. This is possible because there are only finitely many generators. The choices give a map $\tilde g$ from the polynomial ring. For this map to factor through $B$, the representatives must satisfy the relations.

![The quotient map q takes the polynomial ring onto B. The dashed maps give a choice of representatives in D(i₀) and a factorization of f through D(i₁).](#fig-1)
*The map $u$ kills all of $\tilde g(f_1),\ldots,\tilde g(f_s)$, so $u\tilde g$ factors through $q$.*

Each $\tilde g(f_j)$ vanishes in $L$, so some transition map kills it. Since there are only finitely many relations, filteredness gives a single map $u$ that kills all of them. This proves surjectivity of the comparison map. If two maps agree in $L$, their values on each of the finitely many generators eventually agree. By filteredness they agree at a common stage, proving injectivity.

Conversely, every commutative $R$-algebra $B$ is a filtered colimit of finitely presented $R$-algebras. If $B$ is compact, its identity factors through one such algebra $P$.
$$
B\xrightarrow{s}P\xrightarrow{r}B,\qquad rs=\operatorname{id}_B.
$$
Take generators $p_1,\ldots,p_d$ of $P$. Adjoin the $d$ relations $p_j=sr(p_j)$ to a finite presentation of $P$. Every element of $P$ now agrees with its image under $sr$, so $r$ and $s$ induce inverse isomorphisms between the quotient and $B$.

In the ordinary category of $R$-modules the compact objects are again precisely the finitely presented ones. Here a finite presentation is an exact sequence $R^s\to R^d\to B\to0$ with $s,d$ finite.

**Infinitely many relations.** Each relation may hold at some stage without all of them holding at any one stage. For a field $k$, take
$$
\begin{aligned}
R&=k[x_1,x_2,\ldots],\\
A_m&=R/(x_1,\ldots,x_m)\qquad(m\ge1),\\
B&=R/(x_1,x_2,\ldots)\cong k.
\end{aligned}
$$
Use the quotient maps as transition maps. Every polynomial involves only finitely many variables, so $\operatorname{colim}_m A_m\cong B$. But for each $m$, the element $x_{m+1}$ vanishes in $B$ and is nonzero in $A_m$. Thus no $R$-algebra map $B\to A_m$ exists, and we obtain
$$
\begin{aligned}
\operatorname*{colim}_m\operatorname{Hom}_{R\text{-alg}}(B,A_m)&=\varnothing,\\
\operatorname{Hom}_{R\text{-alg}}(B,\operatorname*{colim}_m A_m)&=\{\operatorname{id}_k\}.
\end{aligned}
$$

**Finite limits.** In [[anima|animae]] and sets, filtered colimits commute with finite limits. For diagrams of sets we can compute the filtered colimit over the homotopy category of the indexing category. To prove that this functor preserves finite limits, it suffices to check terminal objects and pullbacks. Both have finite ordinary indexing categories, so the argument in the first supplement applies. That supplement also gives a counterexample for countable products.

In the ordinary categories of modules and of sheaves of abelian groups, filtered colimits preserve short exact sequences. This is Grothendieck's axiom AB5.

**Homotopy groups.** Let $(X_i,x_i)$ be a small filtered diagram of pointed animae and $x$ the induced basepoint of the colimit. Forgetting the basepoint preserves filtered colimits. Since the loop anima $\Omega X\simeq *\times_X *$ is a pullback, taking loops also preserves filtered colimits. Iterating $n$ times and applying $\pi_0$ gives
$$
\operatorname{colim}_{i\in I}\pi_n(X_i,x_i)\xrightarrow{\sim}\pi_n\!\left(\operatorname{colim}_{i\in I}X_i,x\right)\qquad(n\ge 0).
$$
For $n=0$ this is a bijection of pointed sets. The identification $\Omega^n X\simeq\operatorname{Map}_*(S^n,X)$ also shows that the pointed sphere $S^n$ is compact.

**Colimits and tensor products.** In a category with small colimits the colimit functor is left adjoint to the constant diagram functor. Hence filtered colimits commute with other small colimits, such as coproducts and coequalizers. For a fixed module $M$ over a commutative ring $R$, the functor $M\otimes_R-$ is left adjoint to $\operatorname{Hom}_R(M,-)$, so
$$
M\otimes_R(\operatorname*{colim}_I N_i)\cong\operatorname*{colim}_I(M\otimes_R N_i).
$$

## Connections

**Neighborhoods of a point.** Applying $\operatorname{Spec}$ to a filtered diagram of commutative rings gives a cofiltered diagram of affine schemes, with
$$
\operatorname{Spec}(\operatorname{colim}_I A_i) \cong \lim_{I^{\mathrm{op}}} \operatorname{Spec} A_i.
$$
For example, take $\mathfrak p\in\operatorname{Spec} A$. As $f$ ranges over elements outside $\mathfrak p$, the coordinate rings $A_f$ of the principal open neighborhoods $D(f)$ have filtered colimit $A_{\mathfrak p}$. The limit of the neighborhoods is therefore $\operatorname{Spec} A_{\mathfrak p}$.

For affine étale neighborhoods with a chosen point above $\mathfrak p$ inducing an isomorphism of residue fields, the limit is the spectrum of the henselization of $A_{\mathfrak p}$. Fixing a geometric point above $\mathfrak p$ and taking its affine étale neighborhoods instead gives the spectrum of the corresponding strict henselization.

**Accessible functors.** A functor between accessible categories is [[accessible-functor|accessible]] if it preserves small $\kappa$-filtered colimits for some small infinite regular cardinal $\kappa$.

For a small category $\mathcal C_0$, the representable presheaves generate $\operatorname{Ind}(\mathcal C_0)$ under filtered colimits. By the Yoneda lemma, mapping out of a representable amounts to evaluation at the corresponding object. Evaluation preserves filtered colimits, so these generators are compact.

## Supplements

### Finite limits and countable products in sets

**The comparison map.** Let $I$ be a small filtered ordinary category and $J$ an ordinary category with finitely many objects and morphisms. For $D \colon I \times J \to \mathsf{Set}$, coordinate projections give the canonical comparison map
$$
\begin{aligned}
\Phi\colon{}&\operatorname{colim}_{i \in I} \lim_{j \in J} D(i, j) \longrightarrow \lim_{j \in J} \operatorname{colim}_{i \in I} D(i, j),\\
&[i,\, (x_j)_{j \in J}] \longmapsto ([i, x_j])_{j \in J}.
\end{aligned}
$$

**Surjectivity.** Choose a compatible family $([i_j,x_j])_{j\in J}$ on the right. Since $J$ has finitely many objects, we can take the representatives to a common stage $i_0\in I$. Write $y_j$ for their images. For each morphism $\alpha\colon j\to j'$, compatibility gives
$$
[i_0,D(\operatorname{id}_{i_0},\alpha)(y_j)]=[i_0,y_{j'}].
$$
The two representatives therefore agree after transport along some pair of arrows $i_0\rightrightarrows k_\alpha$. Since $J$ has only finitely many morphisms, we can take a cocone on the finite diagram consisting of all these pairs.

![Each pair of parallel arrows from the common stage to a vertex kα composes with the dashed arrow to give h.](#fig-cocone)
*Every triangle yields the same arrow $h\colon i_0\to i_1$. Thus all the compatibility conditions hold at stage $i_1$.*

The resulting family in $\lim_{j \in J} D(i_1, j)$ maps to the original one.

**Injectivity.** Represent two elements on the left at a common stage $i$. If their images on the right agree, then for each $j$ the two $j$th coordinates agree after transport along a pair $i\rightrightarrows m_j$. A cocone on the finite diagram of all these arrows gives a single $i\to i_2$ at which every coordinate agrees. The original two elements on the left are therefore equal.

**Countable products.** Replace $J$ by the countable discrete set $\mathbb{N}$. Take $I = (\mathbb{N}, \le)$ and $D(i, n) \coloneqq \{0, 1, \dots, i\}$ with the inclusions as transition maps. The colimit at each coordinate is $\mathbb{N}$, but at stage $i$ every coordinate is bounded by $i$. Thus
$$
\bigcup_i\{0,\ldots,i\}^{\mathbb N}\subsetneq\mathbb N^{\mathbb N},
$$
where $(0, 1, 2, \dots) \in \mathbb{N}^{\mathbb{N}}$ belongs to the right side but not the left.

![The green sequence is bounded by 2. The red sequence exceeds 2 starting at n equal to 3.](#fig-2)
*The green sequence lies in the product $\{0,1,2\}^{\mathbb N}$ at stage $2$. The red sequence $a_n=n$ is unbounded and hence belongs to no single stage.*

### Homotopy classes and phantom maps

**Milnor's exact sequence.** Is the homotopy class of a map out of a colimit determined by the homotopy classes of its restrictions?

Let $\mathcal C$ be a locally small stable category such as $\mathsf{Sp}$ or $\mathcal D(R)$. Suppose the sequence $X_0\to X_1\to\cdots$ has colimit $X$. For $Y\in\mathcal C$, write $[X,Y]=\pi_0\operatorname{Map}_{\mathcal C}(X,Y)$. The mapping spectrum from $X$ to $Y$ is the limit of the tower of mapping spectra from the $X_n$ to $Y$. Applying Milnor's exact sequence to this tower gives
$$
\begin{aligned}
0\longrightarrow {\lim_n}^1 &\pi_1\operatorname{Map}_{\mathcal C}(X_n,Y)\\
\longrightarrow{}&[X,Y]\\
\longrightarrow{}&\lim_n[X_n,Y]\longrightarrow0.
\end{aligned}
$$
The map $[X,Y]\to\lim_n[X_n,Y]$ sends a homotopy class to the family of its restrictions. Its kernel is the image of the $\lim^1$ term. Thus the homotopy classes of the restrictions determine the original class precisely when the $\lim^1$ term vanishes.

**Phantom maps.** Suppose in addition that $\mathcal C$ admits small filtered colimits. If $f\colon X\to Y$ restricts to a nullhomotopic map on each $X_n$, then $fg$ is nullhomotopic for any map $g\colon K\to X$ with $K$ compact. Indeed, $g$ factors through some $X_n$ up to homotopy. Hence $f$ is a [[phantom-map|phantom map]]. If every $X_n$ is compact, taking the cocone maps for $g$ proves the converse.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[row sep=2.6em, column sep=3.0em]
R[t_1,\dots,t_d] \arrow[r, twoheadrightarrow, "q"] \arrow[d, dashed, "{\exists\,\tilde{g}}"'] & B \arrow[dr, "f"] \arrow[d, dashed, "{\exists\,\tilde{f}}" description] & \\
D(i_0) \arrow[r, "u"'] & D(i_1) \arrow[r, "{\iota_{i_1}}"'] & {\operatorname{colim}_{i \in I} D(i)}
\end{tikzcd}
```

```tikz fig-2
\begin{tikzpicture}[>=stealth, scale=0.82]
  \fill[teal!8] (0,0) rectangle (5.6,2.0);
  \draw[teal!65!black, thick, dashed] (0,2.0) -- (5.6,2.0)
    node[right, font=\small, text=teal!65!black] {$i = 2$};
  \draw[->, thick, black!75] (0,0) -- (6.0,0) node[right, font=\small] {$n \in \mathbb{N}$};
  \draw[->, thick, black!75] (0,0) -- (0,4.3) node[above, font=\small] {$a_n$};
  \foreach \x in {0,1,2,3,4} {
    \draw[black!40] (\x+0.5,-0.08) -- (\x+0.5,0.08);
    \node[below, font=\scriptsize] at (\x+0.5,-0.08) {$\x$};
  }
  \foreach \y in {0,1,2,3,4} {
    \draw[black!40] (-0.08,\y) -- (0.08,\y);
    \node[left, font=\scriptsize] at (-0.08,\y) {$\y$};
  }
  \draw[teal!65!black, dashed] (0.5,1) -- (1.5,2) -- (2.5,0) -- (3.5,2) -- (4.5,1);
  \foreach \p in {(0.5,1),(1.5,2),(2.5,0),(3.5,2),(4.5,1)} {
    \fill[teal!65!black] \p circle (2.2pt);
  }
  \draw[red!62!black, dashed] (0.5,0) -- (1.5,1) -- (2.5,2) -- (3.5,3) -- (4.5,4);
  \foreach \p in {(0.5,0),(1.5,1),(2.5,2),(3.5,3),(4.5,4)} {
    \fill[red!62!black] \p circle (2.3pt);
  }
  \node[right, font=\small, text=red!62!black] at (4.65,3.8) {$a_n=n$};
\end{tikzpicture}
```


```tikz fig-trans
\begin{tikzcd}[column sep=1.4em,row sep=1.8em]
i \arrow[dr,"u"'] && j \arrow[dl,"v"] \arrow[dr,"w"'] && \ell \arrow[dl] \\
& k \arrow[dr,dashed,"a"'] && m \arrow[dl,dashed,"b"] & \\
&& t &&
\end{tikzcd}
```

```tikz fig-cocone
\begin{tikzcd}[column sep=2.9em,row sep=1.5em]
& k_\alpha \arrow[dr,dashed] & \\
i_0 \arrow[ur,shift left=.6ex] \arrow[ur,shift right=.6ex]
\arrow[rr,dashed,"h" near start] \arrow[dr,shift left=.6ex] \arrow[dr,shift right=.6ex]
& {} & i_1\\
& k_\beta \arrow[ur,dashed] &
\end{tikzcd}
```

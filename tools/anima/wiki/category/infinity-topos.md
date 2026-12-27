+++
order = 78
catalog_order = 317
related = ["anima", "sheaf", "sheafification", "presheaf", "site", "nisnevich-cover", "locale", "presentable-category", "geometric-realization-simplicial"]
keywords = ["∞-意象", "Giraud 定理", "Giraud axioms"]
glossary = ["II:∞-topos"]

[[references]]
author = "Bastiaan Cnossen"
title = "Lectures on Topos Theory"
url = "https://animarium.org/topos-theory/section/characterizations-of-topoi/index.html"
lang = "en"
locators = [{locator = "Theorem 2.42 and Proposition 2.43"}]

[[references]]
author = "Bastiaan Cnossen"
title = "Lectures on Topos Theory, Chapter 3"
url = "https://animarium.org/topos-theory/section/truncation/index.html"
lang = "en"
locators = [{locator = "Lemmas 3.8–3.9"}]

[[references]]
author = "Bastiaan Cnossen"
title = "Lectures on Topos Theory, Chapter 4"
url = "https://animarium.org/topos-theory/chapter/topoi-logoi/index.html"
lang = "en"
locators = [{locator = "Definitions 4.1–4.2, Construction 4.9, Proposition 4.10, Remark 4.11 and Lemma 4.15"}]

[[references]]
author = "Marc Hoyois"
title = "A locally presentable locally cartesian closed category that is not a quasitopos"
url = "https://mathoverflow.net/questions/294108/a-locally-presentable-locally-cartesian-closed-category-that-is-not-a-quasitopos"
lang = "en"
locators = [{locator = "Answer of 1 March 2018, Example"}]
+++

# 意象

意象可以看作交换环的范畴化。若把[[presentable-category|可表现范畴]]比作模，那么意象中的乘法就是取积，乘法单位就是终对象。乘法的双线性在这里是说，取积对每个变量分别保持小余极限。

有了乘法，取商时要多考虑什么？设 $R$ 是交换环，$q\colon R\to R/J$ 是对理想 $J$ 的商映射。商环中的等式两边可以同乘任意元素。也就是说，对 $a,b,c\in R$ 有

$$
q(a)=q(b)\quad\Longrightarrow\quad q(ac)=q(bc).
$$

给出可表现范畴时，我们从生象值[[presheaf|预层]]范畴出发，用可达局部化函子 $L$ 取商。这里的关系用态射 $w\colon A\to B$ 表示，要求 $L(w)$ 是等价。若 $L$ 保持积，那么对任意预层 $T$，它也会把 $w\times\operatorname{id}_T$ 送到等价，因为

$$
L(w\times\operatorname{id}_T)\simeq L(w)\times\operatorname{id}_{L(T)}.
$$

这里的“同乘 $T$”就是沿投影 $B\times T\to B$ 拉回 $w$。若把投影换成任意态射 $p\colon E\to B$，$L$ 还会把右图上边的态射送到等价吗？

![左图沿投影拉回 w，右图沿任意的 p 拉回同一个 w](#fig-relations)
*两个方块都是拉回方块。左图是右图取 $E=B\times T$、$p=\operatorname{pr}_1$ 的特例。*

定义意象时，我们要求 $L$ 逆掉的**全部**态射对任意基变换封闭。对预层范畴的反射局部化，这等价于要求 $L$ 保持有限极限，也就是说，$L$ 左正合。

## 定义

若范畴 $\mathcal X$ 等价于某个小范畴 $\mathcal C$ 上生象值预层范畴的**可达左正合局部化**，就称 $\mathcal X$ 为**意象**（$\infty$-topos）。

具体地，记 $\mathcal P(\mathcal C)=\operatorname{Fun}(\mathcal C^{\mathrm{op}},\mathsf{An})$，要求有伴随
$$
L\colon\mathcal P(\mathcal C)\rightleftarrows\mathcal X\colon i,\qquad L\dashv i,
$$
其中 $i$ 全忠实，$L$ 保持有限极限，且 $iL$ 对某个小的无穷正则基数 $\kappa$ 保持小 $\kappa$-滤过余极限。

## 等价刻画

**Giraud 定理.** 只知道范畴 $\mathcal X$，怎样判断它能否这样写成预层范畴的局部化？$\mathcal X$ 是意象，当且仅当它可表现且满足以下三个条件。

1. **余极限的万有性.** 对每个 $f\colon A\to B$，拉回函子 $f^*\colon\mathcal X_{/B}\to\mathcal X_{/A}$ 保持小余极限。

2. **余积不交.** 对任意小族 $(X_i)_{i\in I}$，记 $X=\coprod_i X_i$。各典范态射 $X_i\to X$ 都是单态射，且 $i\ne j$ 时有 $X_i\times_X X_j\simeq\varnothing$。

3. **群胚对象有效.** 对任意群胚对象 $U_\bullet\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathcal X$，记 $|U_\bullet|$ 为其[[geometric-realization-simplicial|几何实现]]。商态射 $U_0\to |U_\bullet|$ 的 Čech 脉能恢复 $U_\bullet$，即每一层都有典范等价
$$
U_n\xrightarrow{\sim}\underbrace{U_0\times_{|U_\bullet|}\cdots\times_{|U_\bullet|}U_0}_{n+1}.
$$

## 例子

**生象与预层.** 取 $L$ 为恒等函子就得到预层意象 $\mathcal P(\mathcal C)$。特别地，$\mathcal P(*)\simeq\mathsf{An}$。

**拓扑空间上的层.** 设 $X$ 是拓扑空间。$X$ 上的生象值[[sheaf|层]]组成意象 $\operatorname{Shv}(X;\mathsf{An})$。这里 $\mathcal C$ 是开集按包含关系组成的偏序集，$L$ 是[[sheafification|层化]]函子。两个层的积可以在每个开集 $U$ 上逐一计算。

$$
(\mathcal F\times\mathcal G)(U)
\simeq\mathcal F(U)\times\mathcal G(U).
$$

再看同一个层 $\mathcal F$ 在两个开集 $U,V$ 上的截面。积 $\mathcal F(U)\times\mathcal F(V)$ 中的点给出一对截面 $s_U,s_V$。要把它们粘起来，还要给出它们在 $U\cap V$ 上的限制之间的一条路径。

![开集 U 和 V 上的两个截面限制到交集后，由红色路径连接](#fig-1)
*红色路径属于截面生象 $\mathcal F(U\cap V)$。固定这条路径后，粘合的所有选择构成可缩生象。*

一对截面连同这样一条路径给出了拉回中的一点。层条件说，限制映射把 $\mathcal F(U\cup V)$ 等同于这个拉回。

![从并集到两个开集再到交集的四条限制映射构成拉回方块](#fig-glue)
*若层取值于集合，两项限制相等时有唯一的粘合，这就是经典的层条件。*

若 $X$ 是离散两点空间，取两个单点开集作覆盖。由于 $\mathcal F(\varnothing)\simeq *$，两个点上的取值可以独立选取，于是 $\operatorname{Shv}(X;\mathsf{An})\simeq\mathsf{An}\times\mathsf{An}$。

**小 Nisnevich 意象.** 卷二对拟紧拟分离概形 $X$ 定义 $X_{\mathrm{Nis}}=\operatorname{Shv}_{\mathrm{Nis}}(\mathsf{Et}^{\mathrm{fp}}_X;\mathsf{An})$。这个[[site|景]]以有限表现的平展 $X$-概形为对象，取 [[nisnevich-cover|Nisnevich 覆盖]]。

## 性质

**积的双线性.** 固定 $U\in\mathcal X$，在 Giraud 定理的第一条中取 $f\colon U\to *$。下图给出 $V\to *$ 沿 $f$ 的拉回。

![沿 U 到终对象的态射拉回 V，得到从 U 与 V 的积到 U 的投影](#fig-bilinear)
*左边的投影是俯范畴 $\mathcal X_{/U}$ 的对象。忘掉到 $U$ 的映射，就得到 $U\times V$。*

由余极限的万有性，拉回函子 $f^*$ 保持小余极限。俯范畴中的余极限可以在 $\mathcal X$ 中计算，因而忘却函子也保持小余极限。它们的复合 $U\times-$ 就保持小余极限。对另一个变量同理。由 Lurie 张量积的泛性质，取积给出乘法

$$
\mu\colon\mathcal X\otimes\mathcal X\to\mathcal X,\qquad
U\otimes V\longmapsto U\times V.
$$

积的结合律、交换律、单位律及其高阶相容性使 $\mathcal X$ 成为 $\mathsf{Pr}^{\mathrm L}$ 中的交换代数对象。单位函子 $\mathsf{An}\to\mathcal X$ 把单点送到终对象。

**群作用的商.** 设群对象 $G$ 作用于 $X$。作用群胚的几何实现记作 $[X/G]$。在群胚有效性的条件中取 $n=1$ 就得到下图的拉回方块。

![作用群胚中两个映向 X 的态射与商映射 q 构成拉回](#fig-2)
*上边和左边分别把 $(g,x)$ 送到 $x$ 和 $g\cdot x$。沿商态射 $q$ 作自拉回，得到的是作用群胚的箭头对象 $G\times X$。*

**保持积与保持拉回.** 让非平凡离散群 $G$ 作用在一点上。在生象中取商得到 $BG$，商映射就是基点 $e\colon *\to BG$。于是引言中若取 $w=p=e$，拉回方块就是下图左边的方块。

取连通分支的函子 $\pi_0\colon\mathsf{An}\to\mathsf{Set}$ 是保持有限积的可达局部化。由于 $BG$ 连通，$\pi_0$ 逆掉 $e$。它也逆掉 $e$ 沿自身的拉回吗？

![左侧是 BG 的基点自拉回，取连通分支后右下角变成单点而左上角仍是 G](#fig-loops)
*左图的同伦把每个 $g$ 送到它表示的环路。右图中两个恒等映射的拉回只有一点。*

右图的上边仍是 $G\to *$，它不是等价。因此只要求保持有限积，并不能保证局部化函子左正合。

也可以直接在 $\mathsf{Set}$ 中检验群胚对象的有效性。同一作用群胚的商是单点，商映射的自拉回只有一个元素，无法恢复箭头集合 $G$。所以经典意象 $\mathsf{Set}$ 不满足上述第三个条件，因而不是 $\infty$-意象。

**环路与截断.** 左正合局部化 $L$ 保持基点的自拉回。设 $x\colon *\to F$ 是预层的基点，则有

$$
L(\Omega_x F)\simeq L(*\times_F *)\simeq *\times_{L(F)} *\simeq\Omega_{Lx}L(F).
$$

对 $n\ge -2$，左正合局部化 $L$ 还与 $n$-截断交换。事实上，$L$ 和它的右伴随 $i$ 都保持有限极限，因而都保持 $n$-截断对象。对任意 $n$-截断对象 $Z\in\mathcal X$，由伴随性有

$$
\begin{aligned}
\operatorname{Map}(L(\tau_{\le n}F),Z)
&\simeq\operatorname{Map}(\tau_{\le n}F,iZ)\\
&\simeq\operatorname{Map}(F,iZ)\\
&\simeq\operatorname{Map}(L(F),Z).
\end{aligned}
$$

中间一步用到 $iZ$ 是 $n$-截断的。由于 $L(\tau_{\le n}F)$ 也是 $n$-截断的，这就说明 $L(\tau_{\le n}F)\simeq\tau_{\le n}L(F)$。

**几何态射.** 连续映射 $f\colon X\to Y$ 诱导两个方向相反的函子。把 $X$ 上的层前推到 $Y$ 时，只须在开集的原像上取截面。

$$
(f_*\mathcal F)(V)=\mathcal F(f^{-1}V).
$$

前推函子 $f_*$ 的左伴随 $f^*$ 从 $Y$ 向 $X$ 拉回层，并且保持有限极限。一般地，从意象 $\mathcal X$ 到意象 $\mathcal Y$ 的**几何态射** $f$ 由下图中的伴随 $f^*\dashv f_*$ 给出，其中要求 $f^*$ 左正合。

![几何态射从 X 指向 Y，左伴随 f* 从 Y 拉回到 X，右伴随 f 下标星从 X 到 Y](#fig-geom)
*在伴随 $f^*\dashv f_*$ 中，几何态射与 $f_*$ 同向。保持乘法的 $f^*$ 则反向，正如空间之间的映射反向诱导函数环同态。*

## 关联

**位象.** 意象 $\mathcal X$ 中终对象的子对象组成一个[[frame|架]] $\operatorname{Sub}_{\mathcal X}(*)$，因而确定一个[[locale|位象]]。例如在 $\operatorname{Shv}(X;\mathsf{An})$ 中，终对象的子对象恰好对应于 $X$ 的开集。

**母题空间.** 设 $k$ 是域。卷二从 $\mathsf{Sm}_k$ 上的 Nisnevich 层意象出发，再作 $\mathbb A^1$-局部化得到 $\mathsf H(k)$。仿射直线的零点和一点原本不相交，局部化后却都成了终对象上的恒等态射。

![左图中仿射直线的零点和一点没有交。右图中这两个点都映到终对象，两者的拉回应是一个点，图中左上角却仍为空。](#fig-3)
*左图是 Nisnevich 层的拉回方块。右图是逐项局部化的结果。右下角变成终对象，而左上角仍是始对象，所以右图不是拉回方块。*

这表明 $\mathbb A^1$-局部化不左正合。要排除 $\mathsf H(k)$ 的其他左正合表现，可以用 Giraud 定理。补充中的开覆盖给出了一个不满足有效性的群胚对象。

## 补充

### 从自由模到多项式环

设 $\mathcal C$ 是小范畴。由 $\mathcal C$ 自由生成的可表现范畴是 $\mathcal P(\mathcal C)$。若要求从它出发的保小余极限函子还保持有限极限，能否照样任意指定生成元的像？看 $\mathcal C=*$ 就够了。此时可表预层是 $\mathsf{An}$ 的终对象，左正合函子必须把它送到终对象。

要让生成元可以任意取值，先对 $\mathcal C$ 自由添加有限极限，再取预层。记所得的范畴为

$$
\mathsf{An}[\mathcal C]=\mathcal P(\mathcal C^{\mathrm{lex}}),
$$

其中 $\mathcal C^{\mathrm{lex}}$ 是 $\mathcal C$ 的自由有限极限完备化。对意象 $\mathcal X$，每个 $\mathcal C\to\mathcal X$ 先延拓为保持有限极限的函子，再沿 Yoneda 嵌入延拓为保小余极限的函子。第二步所得的函子仍然左正合。

![由 C 到 X 的函子先延拓到自由添加有限极限的范畴，再延拓到其预层范畴](#fig-polynomial)
*第一个延拓保持有限极限，第二个延拓还保持小余极限。*

用上标 $\mathrm L,\mathrm{lex}$ 表示这两种保持性。限制到生成元给出等价

$$
\operatorname{Fun}^{\mathrm L,\mathrm{lex}}(\mathsf{An}[\mathcal C],\mathcal X)
\simeq\operatorname{Fun}(\mathcal C,\mathcal X).
$$

这就像从多项式环到交换环的同态由各个变量的值自由确定。若再给生成元加上关系，局部化函子还须左正合。等价地，它逆掉的全部态射要对基变换封闭。

### 母题空间中不满足有效性的群胚对象

设 $k$ 是域，记有限表现光滑 $k$-概形所成的范畴为 $\mathsf{Sm}_k$。在 $\mathsf{Sm}_k$ 上，满足 $\mathbb A^1$-不变性的生象值 Nisnevich 层组成范畴 $\mathsf H(k)$。为了判断 $\mathsf H(k)$ 是不是意象，我们直接检验 Giraud 定理的第三个条件。

**仿射直线的开覆盖.** 沿用 Marc Hoyois 的例子，取

$$
U=\mathbb A^1_k\setminus\{0\},\qquad V=\mathbb A^1_k\setminus\{1\}.
$$

记 $T=U\amalg V$，令 $p\colon T\to\mathbb A^1_k$ 为两个开浸入诱导的覆盖。它在 Nisnevich 层意象中的 Čech 脉 $R_\bullet$ 是群胚对象，几何实现为 $\mathbb A^1_k$。

![覆盖 T 到仿射直线的自拉回给出箭头对象 R₁](#fig-cov)
*取 $R_1$ 中第一项在 $U$、第二项在 $V$ 的部分。两点在仿射直线上的像相同，所以这部分恰是 $U\cap V$。*

**逐项检验不变性.** 每个 $R_n$ 都是若干份 $U,V,U\cap V$ 的不交并。给出从光滑 $k$-概形 $Y$ 到仿射直线的态射，就是给出 $Y$ 上的正则函数 $f$。这个态射经由 $U$ 分解当且仅当 $f$ 可逆，经由 $V$ 分解当且仅当 $f-1$ 可逆。两者都可逆恰好意味着它经由 $U\cap V$ 分解。

现在考虑从 $Y\times\mathbb A^1_k$ 到这三个开集之一的态射。在 $Y$ 的仿射开集 $\operatorname{Spec}A$ 上，相应的正则函数写成 $g(t)\in A[t]$。光滑性保证 $A$ 既约，故 $A[t]^\times=A^\times$。只要 $g(t)$ 或 $g(t)-1$ 可逆，$g(t)$ 就是常数多项式。逐个仿射开集应用这个结论可知，把 $Y$ 换成 $Y\times\mathbb A^1_k$，到 $U,V,U\cap V$ 的态射都不会增加。

要给出到不交并的态射，还要把 $Y$ 分成开闭子集。投影 $Y\times\mathbb A^1_k\to Y$ 的纤维连通，所以乘积中的每个开闭子集都是若干整条纤维的并。沿零截面取原像，就能在 $Y$ 上找回对应的开闭子集。因此每个 $R_n$ 都是 $\mathbb A^1$-不变的。

**局部化后的商.** 由于局部对象的极限仍是局部对象，$R_\bullet$ 在 $\mathsf H(k)$ 中仍是群胚对象。要在 $\mathsf H(k)$ 中求几何实现，先在 Nisnevich 层意象中求，再对所得的仿射直线作局部化。
$$
|R_\bullet|_{\mathsf H(k)}\simeq L_{\mathbb A^1}(\mathbb A^1_k)\simeq *.
$$

**有效性检验.** 在有效性条件中取 $n=1$。由于 $R_0=T$ 且 $|R_\bullet|_{\mathsf H(k)}\simeq *$，若 $R_\bullet$ 有效，下图下边的比较映射就应当是等价。

![R₁ 到 T 与自身的积的比较映射，在第一项属于 U 第二项属于 V 的部分限制为对角映射](#fig-fail)
*左边要求两点在仿射直线上有相同的像。右边只要求它们在终对象中有相同的像。*

由于 $1\in U(k)$ 且 $0\in V(k)$，右上角有一个 $k$-点 $(1,0)$。它不在对角映射的像中。两边都是 $\mathbb A^1$-不变的集合值层，在 $\operatorname{Spec} k$ 处取值就能看出比较映射不是等价。这个群胚对象不满足有效性，故 $\mathsf H(k)$ 不是意象。

# ∞-topos

An $\infty$-topos is a categorification of a commutative ring. In the analogy between [[presentable-category|presentable categories]] and modules, the product in an $\infty$-topos plays the role of multiplication, with the terminal object as unit. Bilinearity means that the product preserves small colimits separately in each variable.

How does multiplication affect the relations we can impose on a quotient? Let $q\colon R\to R/J$ be the quotient of a commutative ring by an ideal. We can multiply both sides of an equality in the quotient by any element. In other words, for $a,b,c\in R$ we have

$$
q(a)=q(b)\quad\Longrightarrow\quad q(ac)=q(bc).
$$

A presentable category can be obtained from a category of anima-valued [[presheaf|presheaves]] by an accessible localization $L$. A relation is now a map $w\colon A\to B$ that we require $L$ to invert. If $L$ preserves products, it also inverts $w\times\operatorname{id}_T$ for every presheaf $T$, since

$$
L(w\times\operatorname{id}_T)\simeq L(w)\times\operatorname{id}_{L(T)}.
$$

Multiplying by $T$ amounts to pulling $w$ back along the projection $B\times T\to B$. If we replace the projection by an arbitrary map $p\colon E\to B$, will $L$ still invert the top arrow in the square on the right?

![The left square pulls w back along a projection and the right square pulls it back along p](#fig-relations)
*Both squares are pullbacks. Taking $E=B\times T$ and $p=\operatorname{pr}_1$ in the right square gives the one on the left.*

For an $\infty$-topos we require the class of **all** maps inverted by $L$ to be closed under arbitrary base change. For a reflective localization of a presheaf category, this is equivalent to requiring $L$ to preserve finite limits, that is, to be left exact.

## Definition

An **$\infty$-topos** is a category $\mathcal X$ equivalent to an **accessible left exact localization** of the category of anima-valued presheaves on some small category $\mathcal C$.

Writing $\mathcal P(\mathcal C)=\operatorname{Fun}(\mathcal C^{\mathrm{op}},\mathsf{An})$, we require an adjunction
$$
L\colon\mathcal P(\mathcal C)\rightleftarrows\mathcal X\colon i,\qquad L\dashv i,
$$
where $i$ is fully faithful, $L$ preserves finite limits and $iL$ preserves small $\kappa$-filtered colimits for some small infinite regular cardinal $\kappa$.

## Equivalent characterizations

**Giraud’s theorem.** How can we recognize an $\infty$-topos without first choosing a presheaf presentation? A category $\mathcal X$ is an $\infty$-topos if and only if it is presentable and satisfies the following three conditions.

1. **Universal colimits.** For every $f\colon A\to B$, pullback $f^*\colon\mathcal X_{/B}\to\mathcal X_{/A}$ preserves small colimits.

2. **Disjoint coproducts.** For a small family $(X_i)_{i\in I}$, write $X=\coprod_i X_i$. Each canonical map $X_i\to X$ is a monomorphism and $X_i\times_X X_j\simeq\varnothing$ for $i\ne j$.

3. **Effective groupoid objects.** For any groupoid object $U_\bullet\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathcal X$, write $|U_\bullet|$ for its [[geometric-realization-simplicial|geometric realization]]. The canonical map to the Čech nerve of $U_0\to |U_\bullet|$ is an equivalence, so in every degree
$$
U_n\xrightarrow{\sim}\underbrace{U_0\times_{|U_\bullet|}\cdots\times_{|U_\bullet|}U_0}_{n+1}.
$$

## Examples

**Animae and presheaves.** Taking $L$ to be the identity gives the presheaf $\infty$-topos $\mathcal P(\mathcal C)$. In particular, $\mathcal P(*)\simeq\mathsf{An}$.

**Sheaves on a topological space.** The [[sheaf|sheaves]] of animae on a space $X$ form an $\infty$-topos $\operatorname{Shv}(X;\mathsf{An})$. Here $\mathcal C$ is the poset of open subsets ordered by inclusion and $L$ is [[sheafification|sheafification]]. We can compute the product of two sheaves on each open set $U$.

$$
(\mathcal F\times\mathcal G)(U)
\simeq\mathcal F(U)\times\mathcal G(U).
$$

Now consider sections of a single sheaf $\mathcal F$ over two open sets $U,V$. A point of $\mathcal F(U)\times\mathcal F(V)$ gives a pair of sections $s_U,s_V$. To glue them, we must also give a path between their restrictions to $U\cap V$.

![A red path connects the two restrictions of local sections over the overlap](#fig-1)
*The red path lies in the anima of sections $\mathcal F(U\cap V)$. Once the path is fixed, the anima of choices of a gluing is contractible.*

A pair of sections together with such a path gives a point of a pullback. The sheaf condition identifies $\mathcal F(U\cup V)$ with this pullback via the restriction maps.

![The four restrictions from the union to the two open sets and then to the intersection form a pullback](#fig-glue)
*For a sheaf of sets, two sections that agree on the overlap have a unique gluing. This is the ordinary sheaf condition for the cover.*

If $X$ consists of two discrete points, cover it by the two singleton opens. Since $\mathcal F(\varnothing)\simeq *$, the two values are independent and $\operatorname{Shv}(X;\mathsf{An})\simeq\mathsf{An}\times\mathsf{An}$.

**The small Nisnevich $\infty$-topos.** For a quasi-compact quasi-separated scheme $X$, Volume II defines $X_{\mathrm{Nis}}=\operatorname{Shv}_{\mathrm{Nis}}(\mathsf{Et}^{\mathrm{fp}}_X;\mathsf{An})$. The objects of this [[site|site]] are finitely presented étale $X$-schemes, with [[nisnevich-cover|Nisnevich covers]].

## Properties

**Bilinearity of the product.** For $U\in\mathcal X$, take $f$ in the first condition of Giraud’s theorem to be the map from $U$ to the terminal object. Pulling $V\to *$ back along $f$ gives the following square.

![Pulling V back along the map from U to the terminal object gives the projection from the product to U](#fig-bilinear)
*The projection on the left is an object of the slice $\mathcal X_{/U}$. Forgetting the map to $U$ leaves $U\times V$.*

Universality of colimits says that $f^*$ preserves small colimits. The forgetful functor does too, since colimits in the slice are computed in $\mathcal X$. Their composite $U\times-$ therefore preserves small colimits, and the same holds in the other variable. The universal property of the Lurie tensor product gives the multiplication

$$
\mu\colon\mathcal X\otimes\mathcal X\to\mathcal X,\qquad
U\otimes V\longmapsto U\times V.
$$

The coherent associativity, symmetry and unit constraints for products make $\mathcal X$ a commutative algebra object in $\mathsf{Pr}^{\mathrm L}$. The unit functor $\mathsf{An}\to\mathcal X$ sends the point to the terminal object.

**Quotients by group actions.** Let a group object $G$ act on $X$ and write $[X/G]$ for the geometric realization of the action groupoid. Taking $n=1$ in the effectiveness condition gives the pullback square below.

![The projection and action maps form a pullback square with the two copies of q](#fig-2)
*The top and left maps send $(g,x)$ to $x$ and $g\cdot x$. Pulling $q$ back along itself recovers the arrow object $G\times X$ of the action groupoid.*

**Products and pullbacks.** Let a nontrivial discrete group $G$ act on a point. The quotient in animae is $BG$, with quotient map the basepoint $e\colon *\to BG$. Taking $w=p=e$ in the introduction gives the square on the left below.

The connected components functor $\pi_0\colon\mathsf{An}\to\mathsf{Set}$ is an accessible localization preserving finite products. Since $BG$ is connected, $\pi_0$ inverts $e$. Does it also invert the pullback of $e$ along itself?

![Taking components of the pullback of the basepoint of BG leaves G in the upper left but replaces BG by a point](#fig-loops)
*The homotopy on the left sends $g$ to the loop it represents. The two identity maps on the right have a singleton as their pullback.*

The top map on the right is still $G\to *$, which is not an equivalence. So a localization can preserve finite products and fail to be left exact.

We can also test effectiveness directly in $\mathsf{Set}$. The same action groupoid has a singleton as its quotient. Pulling the quotient map back along itself gives a singleton, so it cannot recover the set $G$ of arrows. Thus the ordinary topos $\mathsf{Set}$ fails the third condition of Giraud’s theorem for $\infty$-topoi.

**Loops and truncation.** A left exact localization preserves the pullback of a basepoint along itself. For a pointed presheaf $x\colon *\to F$ we obtain

$$
L(\Omega_x F)\simeq L(*\times_F *)\simeq *\times_{L(F)} *\simeq\Omega_{Lx}L(F).
$$

For $n\ge -2$, a left exact localization $L$ also commutes with $n$-truncation. Both $L$ and its right adjoint $i$ preserve finite limits, so they preserve $n$-truncated objects. For any $n$-truncated $Z\in\mathcal X$, adjunction gives

$$
\begin{aligned}
\operatorname{Map}(L(\tau_{\le n}F),Z)
&\simeq\operatorname{Map}(\tau_{\le n}F,iZ)\\
&\simeq\operatorname{Map}(F,iZ)\\
&\simeq\operatorname{Map}(L(F),Z).
\end{aligned}
$$

The middle step uses the fact that $iZ$ is $n$-truncated. Since $L(\tau_{\le n}F)$ is itself $n$-truncated, this proves $L(\tau_{\le n}F)\simeq\tau_{\le n}L(F)$.

**Geometric morphisms.** A continuous map $f\colon X\to Y$ induces functors in opposite directions. To push a sheaf on $X$ forward to $Y$, take sections over inverse images of open sets.

$$
(f_*\mathcal F)(V)=\mathcal F(f^{-1}V).
$$

The left adjoint $f^*$ of the direct image $f_*$ pulls sheaves back from $Y$ to $X$ and preserves finite limits. In general, a **geometric morphism** $f$ from an $\infty$-topos $\mathcal X$ to an $\infty$-topos $\mathcal Y$ is an adjunction $f^*\dashv f_*$ as below with $f^*$ left exact.

![The geometric morphism goes from X to Y, as does the right adjoint, whereas the left adjoint goes from Y to X](#fig-geom)
*In the adjunction $f^*\dashv f_*$, the geometric morphism has the direction of $f_*$. The multiplication-preserving functor $f^*$ goes the other way, just as a map of spaces induces a map of rings of functions in the opposite direction.*

## Connections

**Locales.** The subobjects of the terminal object of $\mathcal X$ form a [[frame|frame]] $\operatorname{Sub}_{\mathcal X}(*)$ and thus determine a [[locale|locale]]. In $\operatorname{Shv}(X;\mathsf{An})$, for instance, these subobjects correspond to the open subsets of $X$.

**Motivic spaces.** Over a field $k$, Volume II obtains $\mathsf H(k)$ by $\mathbb A^1$-localization of the Nisnevich $\infty$-topos on $\mathsf{Sm}_k$. The zero and one sections of the affine line are disjoint, but after localization both become the identity of the terminal object.

![The zero and one sections of the affine line are disjoint. After localization both map to a point. Their pullback would be a point, but the upper left corner is still empty.](#fig-3)
*The left square is a pullback of Nisnevich sheaves. Localizing each term gives the right square. Its lower right corner becomes terminal while the upper left remains initial, so it is no longer a pullback.*

This shows that $\mathbb A^1$-localization is not left exact. To rule out other left exact presentations of $\mathsf H(k)$, we can apply Giraud’s theorem. The open cover in the supplement gives a groupoid object that fails to be effective.

## Supplements

### From free modules to polynomial rings

Let $\mathcal C$ be a small category. The free presentable category on $\mathcal C$ is $\mathcal P(\mathcal C)$. If we require colimit-preserving functors out of it to preserve finite limits as well, can we still choose the images of the generators freely? Take $\mathcal C=*$. Its representable presheaf is the terminal object of $\mathsf{An}$, so a left exact functor must take it to a terminal object.

To allow arbitrary images, first freely adjoin finite limits to $\mathcal C$, then form presheaves. Write

$$
\mathsf{An}[\mathcal C]=\mathcal P(\mathcal C^{\mathrm{lex}}),
$$

where $\mathcal C^{\mathrm{lex}}$ is the free finite-limit completion of $\mathcal C$. For any $\infty$-topos $\mathcal X$, first extend a functor $\mathcal C\to\mathcal X$ by finite limits and then extend along Yoneda by small colimits. The second extension is still left exact.

![A functor on C extends first to the finite-limit completion and then to presheaves on that completion](#fig-polynomial)
*The first extension preserves finite limits. The second also preserves small colimits.*

Writing $\mathrm L,\mathrm{lex}$ for preservation of small colimits and finite limits, restriction to the generators gives an equivalence

$$
\operatorname{Fun}^{\mathrm L,\mathrm{lex}}(\mathsf{An}[\mathcal C],\mathcal X)
\simeq\operatorname{Fun}(\mathcal C,\mathcal X).
$$

This is analogous to choosing a homomorphism from a polynomial ring to a commutative ring by freely assigning values to the variables. To impose relations, the localization functor must again be left exact. Equivalently, the class of all maps it inverts must be closed under base change.

### A groupoid object in motivic spaces that fails to be effective

Let $k$ be a field and let $\mathsf{Sm}_k$ denote the category of smooth, finitely presented $k$-schemes. The category $\mathsf H(k)$ consists of $\mathbb A^1$-invariant Nisnevich sheaves of animae on $\mathsf{Sm}_k$. To decide whether $\mathsf H(k)$ is an $\infty$-topos, we test the third condition of Giraud’s theorem directly.

**An open cover of the affine line.** Following Marc Hoyois, take

$$
U=\mathbb A^1_k\setminus\{0\},\qquad V=\mathbb A^1_k\setminus\{1\}.
$$

Put $T=U\amalg V$ and let $p\colon T\to\mathbb A^1_k$ be the cover induced by the two open immersions. Its Čech nerve $R_\bullet$ in the Nisnevich $\infty$-topos is a groupoid object with geometric realization $\mathbb A^1_k$.

![The pullback of the cover T over the affine line along itself gives the arrow object R₁](#fig-cov)
*For a pair in $R_1$ with one point in $U$ and one in $V$, the two points must have the same image in the affine line.*

**Levelwise invariance.** Each $R_n$ is a disjoint union of copies of $U,V,U\cap V$. A map from a smooth $k$-scheme $Y$ to the affine line amounts to a regular function $f$ on $Y$. The map factors through $U$ precisely when $f$ is invertible and through $V$ precisely when $f-1$ is invertible. Thus it factors through $U\cap V$ if and only if both are invertible.

Now consider a map from $Y\times\mathbb A^1_k$ to one of these three opens. Over an affine open $\operatorname{Spec} A\subseteq Y$, its coordinate is a polynomial $g(t)\in A[t]$. Smoothness implies that $A$ is reduced, so $A[t]^\times=A^\times$. If either $g(t)$ or $g(t)-1$ is invertible, then $g(t)$ is constant. Checking this on an affine open cover shows that replacing $Y$ by $Y\times\mathbb A^1_k$ gives no new maps to $U,V$ or $U\cap V$.

A map into a disjoint union also requires a partition of $Y$ into clopen subsets. Since the fibers of $Y\times\mathbb A^1_k\to Y$ are connected, every clopen subset of the product is a union of whole fibers. Pulling back along the zero section recovers the corresponding clopen subset of $Y$. Hence each $R_n$ is $\mathbb A^1$-invariant.

**The quotient after localization.** Since local objects are closed under limits, $R_\bullet$ is still a groupoid object in $\mathsf H(k)$. To compute the realization in $\mathsf H(k)$, first form it in the Nisnevich $\infty$-topos and then localize the resulting affine line.
$$
|R_\bullet|_{\mathsf H(k)}\simeq L_{\mathbb A^1}(\mathbb A^1_k)\simeq *.
$$

**Testing effectiveness.** In degree one, effectiveness would identify $R_1$ with $R_0\times_{|R_\bullet|}R_0\simeq T\times_*T$ via the bottom map in the square.

![The comparison from R₁ to the square of T restricts on the U and V components to the diagonal](#fig-fail)
*On the left the two points must agree in the affine line. On the right they need only agree over the terminal object.*

Since $1\in U(k)$ and $0\in V(k)$, the upper right corner has a $k$-point $(1,0)$ outside the image of the diagonal. Both sides are $\mathbb A^1$-invariant sheaves of sets, so evaluation at $\operatorname{Spec} k$ detects the failure of the comparison map to be an equivalence. This groupoid object is not effective, and $\mathsf H(k)$ is therefore not an $\infty$-topos.

# 图源 / Figure sources

```tikz fig-relations
\begin{tikzcd}[column sep=2.8em,row sep=2.4em]
A\times T \arrow[r,"{w\times \mathrm{id}_T}"]\arrow[d,"\mathrm{pr}_1"']\arrow[dr,phantom,"\lrcorner",very near start] & B\times T\arrow[d,"\mathrm{pr}_1"] & A\times_B E\arrow[r,"p^*w"]\arrow[d,"\mathrm{pr}_1"']\arrow[dr,phantom,"\lrcorner",very near start] & E\arrow[d,"p"]\\
A\arrow[r,"w"']&B & A\arrow[r,"w"'] & B
\end{tikzcd}
```

```tikz fig-bilinear
\begin{tikzcd}[column sep=3em,row sep=2.3em]
U\times V\arrow[r,"\mathrm{pr}_2"]\arrow[d,"\mathrm{pr}_1"']\arrow[dr,phantom,"\lrcorner",very near start]&V\arrow[d,"!"]\\
U\arrow[r,"f"']&*
\end{tikzcd}
```

```tikz fig-glue
\begin{tikzcd}[row sep=2.4em,column sep=3em]
\mathcal F(U\cup V)\arrow[r,"\rho_U"]\arrow[d,"\rho_V"']\arrow[dr,phantom,"\lrcorner",very near start]&\mathcal F(U)\arrow[d,"\rho_{UV}"]\\
\mathcal F(V)\arrow[r,"\rho_{UV}"']&\mathcal F(U\cap V)
\end{tikzcd}
```

```tikz fig-loops
\begin{tikzcd}[column sep=2em,row sep=2.2em]
G\arrow[r,"!"]\arrow[d,"!"']\arrow[dr,phantom,"\lrcorner",very near start]&*\arrow[d,"e"] & G\arrow[r,"!"]\arrow[d,"!"'] & *\arrow[d,"\mathrm{id}"]\\
*\arrow[r,"e"']& BG&*\arrow[r,"\mathrm{id}"']&*
\end{tikzcd}
```

```tikz fig-geom
\begin{tikzcd}[column sep=5em]
\mathcal X\arrow[r,shift right=0.95ex,"f_*"']&\mathcal Y\arrow[l,shift right=0.95ex,"f^*"']
\end{tikzcd}
```

```tikz fig-polynomial
\begin{tikzcd}[column sep=2.9em,row sep=2.4em]
\mathcal C\arrow[r,hook,"\iota"]\arrow[dr,"F"'] & \mathcal C^{\mathrm{lex}}\arrow[r,hook,"j"]\arrow[d,dashed,"F'"] & \mathsf{An}[\mathcal C]\arrow[dl,dashed,"\bar F"]\\
&\mathcal X&
\end{tikzcd}
```

```tikz fig-cov
\begin{tikzcd}[row sep=2em,column sep=2.4em]
R_1=T\times_{\mathbb A^1_k}T\arrow[r,"\mathrm{pr}_2"]\arrow[d,"\mathrm{pr}_1"']\arrow[dr,phantom,"\lrcorner",very near start]&T\arrow[d,"p"]\\
T\arrow[r,"p"']&\mathbb A^1_k
\end{tikzcd}
```

```tikz fig-fail
\begin{tikzcd}[column sep=4em,row sep=2.2em]
U\cap V\arrow[d,hook]\arrow[r,"{t\mapsto(t,t)}"]&U\times_k V\arrow[d,hook]\\
R_1\arrow[r,"{(\mathrm{pr}_1,\mathrm{pr}_2)}"']&T\times_* T
\end{tikzcd}
```

```tikz fig-1
\begin{tikzpicture}[scale=1.0]
\fill[teal!8] (-1.26,0) circle (2.25);
\fill[teal!8] (1.26,0) circle (2.25);
\draw[thick, teal!65!black] (-1.26,0) circle (2.25);
\draw[thick, teal!65!black] (1.26,0) circle (2.25);
\node at (-2.14,1.16) {$U$};
\node at (2.14,1.16) {$V$};
\node at (0,1.16) {$U \cap V$};
\node at (-2.25,-0.15) {$s_U \in \mathcal{F}(U)$};
\node at (2.25,-0.15) {$s_V \in \mathcal{F}(V)$};
\fill[red!62!black] (0,0.35) circle (1.7pt);
\node[above, text=red!62!black] at (0,0.39) {$\scriptstyle s_U|_{U \cap V}$};
\fill[red!62!black] (0,-0.55) circle (1.7pt);
\node[below, text=red!62!black] at (0,-0.59) {$\scriptstyle s_V|_{U \cap V}$};
\draw[->, thick, red!62!black] (0,0.25) .. controls (0.24,-0.05) and (0.24,-0.22) .. (0,-0.45);
\node[right, text=red!62!black] at (0.12,-0.1) {$\scriptstyle \varphi_{UV}$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[row sep=2.6em, column sep=3.4em]
G \times X \arrow[r, "\mathrm{pr}_2"] \arrow[d, "\mathrm{act}"'] \arrow[dr, phantom, "\lrcorner", very near start] & X \arrow[d, two heads, "q"] \\
X \arrow[r, two heads, "q"'] & {[X/G]}
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=3em,row sep=2.5em]
\varnothing \arrow[r,"!"] \arrow[d,"!"'] \arrow[dr,phantom,"\lrcorner",very near start] & * \arrow[d,"0"] & \varnothing \arrow[r,"!"] \arrow[d,"!"'] & * \arrow[d,"\mathrm{id}"]\\
* \arrow[r,"1"'] & \mathbb A^1_k & * \arrow[r,"\mathrm{id}"'] & *
\end{tikzcd}
```

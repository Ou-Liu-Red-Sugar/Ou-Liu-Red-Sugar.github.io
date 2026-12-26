+++
order = 15
catalog_order = 171
related = ["presheaf", "grothendieck-topology", "equalizer", "sheafification", "cech-nerve", "distinguished-square"]
glossary = ["I:sheaf"]
keywords = ["层公理", "粘合", "sheaf condition", "gluing", "局部提升", "local lifting", "环绕数", "winding number"]
tags = ["GCWQ", "GE4P", "GB2H", "G2RX"]
use_order = { GB2H = 9 }

[[references]]
title = "Higher Topos Theory"
author = "Jacob Lurie"
url = "https://www.math.ias.edu/~lurie/papers/HTT.pdf"
lang = "en"
locators = [
  { locator = "Definition 6.2.2.6 · Proposition 6.2.2.7", page = 597 },
  { locator = "Proposition 6.2.3.4", page = 604 },
  { locator = "Lemma 6.2.3.18", page = 611 },
]

[[references]]
title = "The Stacks Project"
author = "The Stacks Project Authors"
url = "https://stacks.math.columbia.edu/tag/00AK"
lang = "en"
locators = [{ locator = "§ 6.33 · Glueing sheaves" }]

[[references]]
title = "The Stacks Project"
author = "The Stacks Project Authors"
url = "https://stacks.math.columbia.edu/tag/00VL"
lang = "en"
locators = [{ locator = "§ 7.7 · Sheaves" }]

[[references]]
title = "The Stacks Project"
author = "The Stacks Project Authors"
url = "https://stacks.math.columbia.edu/tag/00WL"
lang = "en"
locators = [{ locator = "§ 7.11 · Definition 7.11.1 and Lemmas 7.11.2–3" }]

[[references]]
title = "Introduction to Riemann Surfaces"
author = "Armin Rainer"
url = "https://www.mat.univie.ac.at/~armin/lect/Riemann_surfaces.pdf"
lang = "en"
locators = [
  { locator = "Example 11.3", page = 50 },
  { locator = "Example 11.6 (5) · § 11.4", page = 51 },
  { locator = "Theorem 11.7", page = 52 },
]

[[references]]
title = "The Stacks Project"
author = "The Stacks Project Authors"
url = "https://stacks.math.columbia.edu/tag/025X"
lang = "en"
locators = [{ locator = "Definition 65.6.3 · Morphisms of algebraic spaces" }]

[[references]]
title = "The Stacks Project"
author = "The Stacks Project Authors"
url = "https://stacks.math.columbia.edu/tag/03W8"
lang = "en"
locators = [{ locator = "Proposition 66.17.1 · Spaces and fpqc coverings" }]
+++

# 层

把[[presheaf|预层]]的整体截面限制到覆盖的各片上，就得到相容的局部数据。若对每个覆盖，这个限制映射都是等价，就称该预层为**层**。究竟要给出哪些数据，才算给出了一族相容的局部截面？

例如，在开集 $U,V$ 上分别给定连续实值函数 $f,g$。要把它们粘成 $U\cup V$ 上的连续函数，只需检验
$$
f|_{U\cap V}=g|_{U\cap V}.
$$
这样一来，在交集上无论用哪个函数取值，结果都一样。拼出的函数在每一点附近都与 $f$ 或 $g$ 一致，因而连续。

若各片上给的是线丛，只知道它们在交集上同构，还不能确定怎样粘合。我们得指定用哪个同构来识别交集上对应的纤维。

设开集 $U_i$ 覆盖 $U$，在各片上给定线丛 $L_i$，在两两交叠上给定过渡同构
$$
\varphi_{ij}\colon L_i|_{U_i\cap U_j}
\xrightarrow{\sim}L_j|_{U_i\cap U_j}.
$$
在三重交叠 $U_i\cap U_j\cap U_k$ 上，从 $L_i$ 到 $L_k$ 既可以直接用 $\varphi_{ik}$，也可以先用 $\varphi_{ij}$ 再用 $\varphi_{jk}$。两种办法应当给出同一个同构，也就是说，下图交换。

![三重交叠上的过渡同构](#fig-triple)
*图中各线丛都已限制在 $U_i\cap U_j\cap U_k$ 上。相容条件是 $\varphi_{jk}\circ\varphi_{ij}=\varphi_{ik}$。*

在每个开集上，线丛和它们之间的同构组成群胚。把这些群胚看作[[anima|生象]]，再配上线丛的限制函子，就得到生象值预层。这个预层的截面是线丛，连接两个截面的路径是它们之间的同构。

对一般的生象值预层，我们也要在两两交叠上指定路径，连接相应局部截面的限制。到了三重交叠，还要给出从图中两条边的复合路径到第三条边的同伦。在四重交叠上又要说明这些同伦怎样相容，如此继续。

## 定义

设 $(\mathcal C,\tau)$ 为小[[site|景]]，$\mathsf{An}$ 为生象范畴。记生象值预层范畴为
$$
\mathcal P(\mathcal C)=\operatorname{Fun}(\mathcal C^{\mathrm{op}},\mathsf{An}).
$$
对每个对象 $U\in\mathcal C$，记 $y(U)$ 为 $U$ 所代表的预层。[[grothendieck-topology|Grothendieck 拓扑]] $\tau$ 指定了 $U$ 上的哪些筛 $\iota\colon S\hookrightarrow y(U)$ 是覆盖筛。

设 $F\in\mathcal P(\mathcal C)$。若对每个对象 $U$ 和 $U$ 上的每个覆盖筛 $S$，限制映射
$$
F(U)\longrightarrow
\operatorname{Map}_{\mathcal P(\mathcal C)}(S,F)
$$
都是等价，就称 $F$ 为 **$\tau$-层**。

限制映射的目标是相容的局部数据所成的生象。以开覆盖 $U=\bigcup_i U_i$ 生成的筛 $S$ 为例。开集的包含映射 $W\hookrightarrow U$ 属于 $S$，当且仅当 $W$ 包含在某个 $U_i$ 中。若各片上给定线丛 $L_i$，两两交叠上给定过渡同构 $\varphi_{ij}$，那么只要 $W\subseteq U_i\cap U_j$，就能用 $\varphi_{ij}|_W$ 把 $L_i|_W$ 与 $L_j|_W$ 识别起来。

一般地，给出 $\sigma\colon S\to F$，要为筛中的每个态射 $u\colon W\to U$ 指定截面 $s_u\in F(W)$。对于 $v\colon W'\to W$，还要给出从 $v^*s_u$ 到 $s_{u\circ v}$ 的路径，以及相应的高阶相容数据。

由 Yoneda 引理，$U$ 上的截面对应于态射 $s\colon y(U)\to F$。把它与 $\iota$ 复合，就得到它在 $S$ 上的限制。反过来，给定 $\sigma\colon S\to F$，要把这些局部数据粘起来，就得补出下图中的虚线以及使图交换的同伦。

![从覆盖筛上的相容数据延拓到可表预层](#fig-extension)
*限制映射在 $\sigma$ 处的纤维由延拓 $s$ 连同同伦 $s|_S\simeq\sigma$ 组成。层公理要求这个纤维可缩。*

固定覆盖筛 $S$。若限制映射在每个 $\sigma$ 处的纤维都可缩，就说 $F$ 沿 $S$ 满足**下降**。全体 $\tau$-层组成的满子范畴记作 $\operatorname{Shv}_\tau(\mathcal C)$。

## 等价刻画

设覆盖筛 $S$ 由一族态射 $U_i\to U$ 生成。怎样只用这族态射及其各重交叠来描述 $S$ 上的相容数据？在预层范畴中，取态射
$$
A=\coprod_i y(U_i)\longrightarrow y(U)
$$
的 [[cech-nerve|Čech 脉]] $C_\bullet$。其中 $C_n$ 是 $A$ 在 $y(U)$ 上的 $n+1$ 重纤维积。

对每个 $T\in\mathcal C$，$C_\bullet(T)$ 的[[geometric-realization-simplicial|几何实现]]是 $y(U)(T)$ 中与 $A(T)$ 的像相交的所有连通分支之并，恰好是 $S(T)$。预层的几何实现可以逐对象计算，因而 $|C_\bullet|\simeq S$。

函子 $\operatorname{Map}_{\mathcal P(\mathcal C)}(-,F)$ 把余极限变为极限。因此 $F$ 沿 $S$ 满足下降，当且仅当自然映射
$$
F(U)\longrightarrow
\lim_{[n]\in\mathbb{\Delta}}
\operatorname{Map}_{\mathcal P(\mathcal C)}(C_n,F)
$$
是等价。若 $\mathcal C$ 中有相应的纤维积，右边图表的第 $n$ 项就是
$$
\prod_{i_0,\ldots,i_n}
F(U_{i_0}\times_U\cdots\times_U U_{i_n}).
$$
这个极限中的一点在第零层给出各片上的截面，在第一层给出两两交叠上的路径，在第二层给出三重交叠上的同伦，往后各层给出更高的相容数据。对线丛来说，第二层的条件恰好要求开头的三角形交换。

## 例子

**线丛.** 设 $X$ 是概形。对每个开集 $U\subseteq X$，记 $\mathcal L(U)$ 为 $U$ 上的线丛及其同构所成的群胚。给定 $U$ 的开覆盖和各片上的线丛，只要过渡同构对所有指标三元组（包括有重复指标的情形）都满足三角形条件，就能沿这些同构粘合线丛。线丛之间相容的局部同构也能唯一粘合。因此 $\mathcal L$ 是生象值层。

为什么要记住过渡同构？设 $k$ 是域。用两张标准仿射图覆盖[[projective-line|射影直线]] $\mathbb P^1_k$，两片及其交集为
$$
\begin{aligned}
U&=\operatorname{Spec} k[t],\\
V&=\operatorname{Spec} k[t^{-1}],\\
U\cap V&=\operatorname{Spec} k[t,t^{-1}].
\end{aligned}
$$
在两片上都取平凡线丛。如果在交集上用恒等同构粘合，就得到平凡线丛。若改用乘以 $t$ 的同构，所得的线丛就不再平凡。事实上，两片上的可逆正则函数都是非零常数，无论怎样改变两片上的平凡化，都不能把过渡函数 $t$ 变成 $1$。

这两个线丛在 $\mathbb P^1_k$ 上不同构，限制到每一片上却都同构。如果只记线丛的同构类，便得到两个不同的整体截面，而它们在每一片上的限制都相等。

**集合值层.** 把集合看作[[static-anima|静止生象]]。两点之间有路径，当且仅当这两点相等。此时路径的选择构成可缩生象，更高的相容条件也都自动满足。

设 $\mathcal C$ 是经典范畴，$F$ 是其上的集合值预层。此时定义中的映射生象就是自然变换集合。对每个对象 $U$ 和每个覆盖筛 $S$，层公理要求限制映射
$$
F(U)\longrightarrow\operatorname{Nat}(S,F),
\qquad s\longmapsto (u^*s)_{u\in S}
$$
是双射。具体地说，自然变换 $S\to F$ 给筛中的每个态射 $u\colon W\to U$ 指定截面 $s_u\in F(W)$，且对任意 $v\colon W'\to W$ 都有
$$
s_{u\circ v}=v^*s_u.
$$
若对每个 $U$ 和每个覆盖筛 $S$，限制映射都是单射，就称 $F$ 满足**分离性**。单射性保证粘合的唯一性，满射性则保证每一族相容的局部截面都能粘成整体截面。前例中只记线丛同构类的预层就不满足分离性。

怎样从覆盖族上的相容截面得到整个覆盖筛上的数据？对开覆盖，我们只需检验各片上的截面在交集上是否相等。两片的交集正是它们在底空间上的纤维积。

一般地，设覆盖筛 $S$ 由一族态射 $U_i\to U$ 生成，且对每对指标 $i,j$（包括 $i=j$），纤维积 $U_i\times_U U_j$ 都存在。记两个投影为 $p_1,p_2$。一族截面 $s_i\in F(U_i)$ 彼此相容，是指对所有 $i,j$ 都有
$$
p_1^*s_i=p_2^*s_j\in F(U_i\times_U U_j).
$$

现在固定这样一族截面。筛 $S$ 中的每个态射 $u\colon W\to U$ 都能经由某个 $U_i$ 分解。沿 $a\colon W\to U_i$ 拉回 $s_i$，就得到 $W$ 上的截面 $a^*s_i$。若另有经由 $b\colon W\to U_j$ 的分解，两种取法会不会给出不同的截面？

![同一态射的两种分解给出到纤维积的唯一态射](#fig-overlap)
*已知 $a,b$ 到 $U$ 的复合都是 $u$，虚线表示由它们确定的态射。*

沿虚线 $(a,b)$ 拉回交叠上的等式，就得到 $a^*s_i=b^*s_j$。因此 $s_u=a^*s_i$ 与所选的分解无关。再沿 $v\colon W'\to W$ 限制时，用 $a\circ v$ 来分解 $u\circ v$，就有 $s_{u\circ v}=v^*s_u$。这样便得到了自然变换 $S\to F$。

反过来，给定自然变换 $S\to F$，在各个 $U_i\to U$ 处取值，就得到截面 $s_i$。沿两个投影拉回 $s_i$ 和 $s_j$，得到的都是这个自然变换在 $U_i\times_U U_j\to U$ 处的取值，所以它们相容。

这两种构造互逆，因而 $\operatorname{Nat}(S,F)$ 可以看成 $\prod_i F(U_i)$ 中相容族所成的子集。下图右边的两条映射分别把 $(s_i)$ 送到 $(p_1^*s_i)_{i,j}$ 和 $(p_2^*s_j)_{i,j}$。沿 $S$ 的层公理正是说，限制映射 $\mathrm{res}$ 是它们的[[equalizer|等化子]]。

![相容的局部截面族经由限制映射唯一分解](#fig-1)
*若 $p_1^*\sigma=p_2^*\sigma$，就有唯一的 $s$ 使 $\mathrm{res}\circ s=\sigma$。*

图中的 $T$ 是任意集合。当 $T$ 是单点集时，$\sigma$ 选定一族局部截面 $(s_i)$。若这族截面在右边两条映射下的像相同，它们就彼此相容。此时虚线 $s$ 给出唯一的整体截面，它在各片上的限制恰好是 $s_i$。

**整数谱上的正则函数.** 因为 $3-2=1$，没有素理想同时含有 $2$ 和 $3$。因此[[principal-open|主开集]] $D(2)$ 和 $D(3)$ 覆盖 $\operatorname{Spec}\mathbb Z$，交集为 $D(6)$。

![整数谱上两个主开集及其交集的正则函数环](#fig-2)
*从 $D(2)$ 或 $D(3)$ 限制到 $D(6)$，就是把各自的正则函数环嵌入 $\mathbb Z[1/6]$。*

例如，$D(2)$ 上的 $1/2$ 和 $D(3)$ 上的 $1/3$ 在交集上相差 $1/6$，不能粘合。那么，哪些分数能粘起来呢？设 $a,b\in\mathbb Z$，$m,n\geq 0$ 为整数。相容条件是
$$
\frac{a}{2^m}=\frac{b}{3^n}
\quad\Longleftrightarrow\quad 3^n a=2^m b.
$$
由于 $2^m$ 与 $3^n$ 互素，$2^m$ 必整除 $a$。可见这两个分数都等于同一整数，它就是所求的整体截面。

**有界连续函数.** 回到开头的例子。若还要求连续函数有界，在有限开覆盖上依然可以粘合。取各片上函数绝对值的上界，这些上界中最大的一个就给出了整体的界。

现在改用无穷多个开区间覆盖实直线。取
$$
U_n=(-n,n),\qquad f_n(x)=x,\qquad n\geq 1.
$$
每个 $f_n$ 在 $U_n$ 上都有界。这些函数在交集上相等，却只能拼成无界函数 $x\mapsto x$。可见有界连续实值函数构成的预层不满足层公理。不过，函数在每一点的值仍由它的局部限制确定，所以这个预层满足分离性。

## 性质

**极限与余极限.** 生象值层的小极限可以逐对象计算。对层的图表 $(F_\alpha)$，有
$$
\bigl(\lim_\alpha F_\alpha\bigr)(U)
\simeq\lim_\alpha F_\alpha(U).
$$

对每个覆盖筛 $S$，$\operatorname{Map}(S,-)$ 都保持极限。因此逐对象取极限后，定义中的限制映射是各个 $F_\alpha$ 的限制映射的极限，仍是等价。

逐对象取余极限所得的预层未必是层。简记 $\mathcal P=\mathcal P(\mathcal C)$，$\mathcal S=\operatorname{Shv}_\tau(\mathcal C)$。由于[[sheafification|层化]] $L_\tau$ 是包含函子 $\mathcal S\hookrightarrow\mathcal P$ 的左伴随，我们有
$$
\operatorname*{colim}^{\mathcal S}_{\alpha} F_\alpha
\simeq L_\tau\bigl(\operatorname*{colim}^{\mathcal P}_{\alpha} F_\alpha\bigr).
$$
层化还保持有限极限，因而 $\mathcal S$ 是[[infinity-topos|意象]]。

**集合值层的局部提升.** 集合值层之间的态射 $\varphi\colon F\to G$ 是满态射，当且仅当 $G$ 的每个截面都能局部提升到 $F$。也就是说，给定 $s\in G(U)$，存在覆盖族 $(u_i\colon U_i\to U)$ 和截面 $t_i\in F(U_i)$，使得
$$
\varphi_{U_i}(t_i)=u_i^*s.
$$
集合值层范畴中的满态射都是有效满态射。不过，即使每一片上的提升都存在，也未必能选得彼此相容。

例如，在 $X=\mathbb C^\times$ 上取通常的复解析拓扑，记全纯函数层为 $\mathcal O_X$，处处非零的全纯函数所成的层为 $\mathcal O_X^\times$。$\mathcal O_X^\times$ 的每个截面在其定义域内的每一点附近都有全纯对数，故指数映射
$$
p\colon\mathcal O_X\longrightarrow\mathcal O_X^\times,
\qquad h\longmapsto e^{2\pi i h}
$$
是层的满态射。若坐标函数 $z$ 的局部提升能选得彼此相容，层公理就会把它们粘成 $X$ 上的全纯函数 $h$，满足 $e^{2\pi i h(z)}=z$。

沿正向单位圆 $\gamma(t)=e^{2\pi it}$（$0\leq t\leq 1$）考察这个等式。记 $q\colon\mathbb C\to\mathbb C^\times$ 为覆叠 $w\mapsto e^{2\pi iw}$，则 $p(h)=q\circ h$。若 $h$ 存在，$h\circ\gamma$ 就是 $\gamma$ 沿 $q$ 的提升，而且起点与终点相同。

然而，对 $\gamma$ 沿 $q$ 的任意连续提升 $a\colon[0,1]\to\mathbb C$，由 $q(a(t))=\gamma(t)$ 可知
$$
a(t)-t\in\mathbb Z.
$$
左边是连续的整数值函数，因而是常数。于是 $a(1)-a(0)=1$，这个差值正是 $\gamma$ 绕原点的**环绕数**。

![单位圆上的闭路提升为从零到一的路径](#fig-3)
*从 $0$ 出发的提升是 $a(t)=t$。它的两个端点在指数映射下都映到 $1$。*

因此 $\gamma$ 的提升不可能是闭路，坐标函数 $z$ 也就没有整体提升。

## 关联

**点函子.** 对交换环 $A$，仿射概形 $\operatorname{Spec}A$ 的[[functor-of-points-viewpoint|点函子]]
$$
R\longmapsto\operatorname{Hom}_{\mathsf{CAlg}}(A,R)
$$
是仿射概形范畴上的 [[fpqc-covering|fpqc]] 层，因而也是 fppf 层、平展层和 Zariski 层。一般概形或代数空间的点函子也满足 fpqc 下降。

仿射测试对象已经足以确定态射。设两个点函子之间的自然变换已在仿射测试对象上给定。对于任意测试概形，先取仿射开覆盖，把第一个点函子在这个测试概形上的点限制到各片上，再分别应用这个自然变换。所得的点在交叠上相容，这一点可以用交叠的仿射开覆盖来检验。把它们粘合起来，就把自然变换唯一地延拓到了所有测试概形。由 Yoneda 引理和代数空间态射的定义，取点函子分别给出概形范畴与代数空间范畴到 fpqc 层范畴的全忠实嵌入。

**Nisnevich 下降.** 设 $S$ 为拟紧拟分离概形，在有限表现的光滑 $S$-概形上考虑生象值 Nisnevich 层 $F$。在左边的 [[distinguished-square|Nisnevich 方块]]中，$j$ 是开浸入，$p$ 是平展态射，$W=U\times_X V$。将 $F$ 作用于左图，就得到右边的拉回方块。

![Nisnevich 方块和取层的截面后得到的拉回方块](#fig-nisnevich)
*左图中 $p$ 在 $X\setminus U$ 的既约闭子概形上诱导同构。右图中的态射都是限制映射。*

因此，给出 $X$ 上的截面，相当于分别给出 $U$ 和 $V$ 上的截面，并指定它们在 $W$ 上的限制之间的路径。

## 补充

### 指数映射与环绕数

在 $X=\mathbb C^\times$ 上，指数映射 $p(h)=e^{2\pi i h}$ 的核由局部常值的整数值函数组成，因而有短正合列
$$
0\longrightarrow\underline{\mathbb Z}\longrightarrow
\mathcal O_X\xrightarrow{p}\mathcal O_X^\times\longrightarrow 1.
$$
对 $u\in\mathcal O_X^\times(X)$，局部提升之差代表 $u$ 在连接同态下的像 $\delta(u)\in H^1(X,\underline{\mathbb Z})$。这个类为零，当且仅当 $u$ 有整体提升。

在正向单位圆 $\gamma(t)=e^{2\pi it}$ 的同调类上求值，就把 $H^1(X,\underline{\mathbb Z})$ 与 $\mathbb Z$ 等同起来。具体地说，取 $u\circ\gamma$ 沿 $q$ 的提升 $a$，约定 $\delta(u)$ 对应的整数为 $a(1)-a(0)$。于是 $\delta(z)=1$。

## 书中用法

### GB2H

设 $S$ 为拟紧拟分离概形。根据 Brown–Gersten 判准，有限表现的光滑 $S$-概形上的生象值预层是 Nisnevich 层，当且仅当它在空概形上取值为可缩生象，并将每个 Nisnevich 方块映为拉回方块。

### G2RX

这里只用到 Brown–Gersten 判准的一个方向。对交叠为 $W=U\times_X V$ 的 Nisnevich 方块，在预层范畴中沿 $y(W)$ 将 $y(U)$ 与 $y(V)$ 作推出，记作 $P$。由推出的泛性质，$\operatorname{Map}(P,F)$ 自然等价于 $F(U)\times_{F(W)}F(V)$。其中的一点由 $U$ 和 $V$ 上的截面以及它们在 $W$ 上的限制之间的路径给出。若 $F$ 是 Nisnevich 层，下降条件保证从 $F(X)$ 到 $\operatorname{Map}(P,F)$ 的限制映射是等价。因此 $P\to y(X)$ 是 Nisnevich 局部等价。

# sheaf

Restricting a global section of a [[presheaf]] to the members of a cover gives compatible local data. A presheaf is a **sheaf** if this restriction map is an equivalence for every cover. What does it take for local sections to be compatible?

Suppose $f$ and $g$ are continuous real-valued functions on open sets $U$ and $V$. To glue them to a continuous function on $U\cup V$, it suffices to check
$$
f|_{U\cap V}=g|_{U\cap V}.
$$
We can then use either function to assign a value at points in the overlap. The resulting function is continuous because it agrees locally with $f$ or $g$.

Now suppose we have a line bundle on each open set. Knowing that the bundles are isomorphic on the overlap does not tell us how to glue them. We must choose an isomorphism identifying the corresponding fibers.

Let the open sets $U_i$ cover $U$. Choose a line bundle $L_i$ on each $U_i$ and a transition isomorphism
$$
\varphi_{ij}\colon L_i|_{U_i\cap U_j}
\xrightarrow{\sim}L_j|_{U_i\cap U_j}
$$
on each overlap. On $U_i\cap U_j\cap U_k$ we can go from $L_i$ to $L_k$ either directly by $\varphi_{ik}$ or via $L_j$ by composing $\varphi_{ij}$ with $\varphi_{jk}$. The two isomorphisms must agree.

![Transition isomorphisms on a triple overlap](#fig-triple)
*All three bundles are restricted to $U_i\cap U_j\cap U_k$. Compatibility means $\varphi_{jk}\circ\varphi_{ij}=\varphi_{ik}$.*

On each open set, line bundles and their isomorphisms form a groupoid. With the usual restriction functors, these groupoids form a presheaf of [[anima|animae]]. Its sections are line bundles, and paths between sections are isomorphisms of bundles.

For a general presheaf of animae, we likewise specify a path on each double overlap between the restrictions of the two local sections. On a triple overlap we must also give a homotopy between the composite path and the direct path in the triangle. On quadruple overlaps we specify how these homotopies fit together, and so on.

## Definition

Let $(\mathcal C,\tau)$ be a small [[site]] and $\mathsf{An}$ the category of animae. Write
$$
\mathcal P(\mathcal C)=\operatorname{Fun}(\mathcal C^{\mathrm{op}},\mathsf{An})
$$
for the category of presheaves of animae. For each object $U\in\mathcal C$, let $y(U)$ denote the presheaf represented by $U$. The [[grothendieck-topology|Grothendieck topology]] $\tau$ specifies which sieves $\iota\colon S\hookrightarrow y(U)$ are covering sieves.

A presheaf $F\in\mathcal P(\mathcal C)$ is a **$\tau$-sheaf** if for every object $U$ and every covering sieve $S$ on $U$ the restriction map
$$
F(U)\longrightarrow
\operatorname{Map}_{\mathcal P(\mathcal C)}(S,F)
$$
is an equivalence.

The target of the restriction map is the anima of compatible local data. For example, the sieve $S$ generated by an open cover $U=\bigcup_i U_i$ consists of all inclusions $W\hookrightarrow U$ with $W$ open and contained in some $U_i$. Suppose we have line bundles $L_i$ on the members of the cover and transition isomorphisms $\varphi_{ij}$ on the overlaps. Whenever $W\subseteq U_i\cap U_j$, the restriction $\varphi_{ij}|_W$ identifies $L_i|_W$ with $L_j|_W$.

In general, to give a map $\sigma\colon S\to F$ we specify a section $s_u\in F(W)$ for each morphism $u\colon W\to U$ in the sieve. For every $v\colon W'\to W$ we also specify a path from $v^*s_u$ to $s_{u\circ v}$, together with all higher coherences.

By the Yoneda lemma, a section over $U$ amounts to a map $s\colon y(U)\to F$. Restriction to $S$ is precomposition with $\iota$. Conversely, given $\sigma\colon S\to F$, gluing these local data amounts to supplying the dashed map and a homotopy making the triangle commute.

![Extending compatible data from a covering sieve to a representable presheaf](#fig-extension)
*The fiber over $\sigma$ consists of extensions $s$ together with a homotopy $s|_S\simeq\sigma$. The sheaf condition requires this fiber to be contractible.*

For a fixed covering sieve $S$, we say that $F$ satisfies **descent** for $S$ if the fiber over every $\sigma$ is contractible. The $\tau$-sheaves form a full subcategory $\operatorname{Shv}_\tau(\mathcal C)$.

## Equivalent characterizations

Suppose a family of morphisms $U_i\to U$ generates a covering sieve $S$. How can we describe compatible data on $S$ using just the members of the family and their overlaps? In the category of presheaves, form the [[cech-nerve|Čech nerve]] $C_\bullet$ of the map
$$
A=\coprod_i y(U_i)\longrightarrow y(U).
$$
Its term $C_n$ is the $(n+1)$-fold fiber product of $A$ over $y(U)$.

For each $T\in\mathcal C$, the [[geometric-realization-simplicial|geometric realization]] of $C_\bullet(T)$ is the union of the connected components of $y(U)(T)$ that meet the image of $A(T)$. This is precisely $S(T)$. Since geometric realizations of presheaves are computed objectwise, $|C_\bullet|\simeq S$.

Mapping this colimit into $F$ gives a limit of mapping animae. Thus $F$ satisfies descent for $S$ if and only if the natural map
$$
F(U)\longrightarrow
\lim_{[n]\in\mathbb{\Delta}}
\operatorname{Map}_{\mathcal P(\mathcal C)}(C_n,F)
$$
is an equivalence. When the relevant fiber products exist in $\mathcal C$, the term in degree $n$ on the right is
$$
\prod_{i_0,\ldots,i_n}
F(U_{i_0}\times_U\cdots\times_U U_{i_n}).
$$
A point of this limit specifies local sections in degree zero, paths on double overlaps in degree one, homotopies on triple overlaps in degree two, and higher coherences in the remaining degrees. For line bundles the condition in degree two says precisely that the triangle above commutes.

## Examples

**Line bundles.** Let $X$ be a scheme. For each open set $U\subseteq X$, let $\mathcal L(U)$ be the groupoid of line bundles on $U$ and their isomorphisms. Given an open cover of $U$, we can glue line bundles on its members along transition isomorphisms satisfying the triangle condition for every triple of indices, including repeated indices. Compatible local isomorphisms of line bundles also glue uniquely. Thus $\mathcal L$ is a sheaf of animae.

Why keep track of the transition isomorphisms? Let $k$ be a field. The two standard affine charts of the [[projective-line|projective line]] $\mathbb P^1_k$ and their intersection are
$$
\begin{aligned}
U&=\operatorname{Spec} k[t],\\
V&=\operatorname{Spec} k[t^{-1}],\\
U\cap V&=\operatorname{Spec} k[t,t^{-1}].
\end{aligned}
$$
Take the trivial line bundle on each chart. Gluing by the identity gives the trivial line bundle on $\mathbb P^1_k$. Using multiplication by $t$ as the transition map instead gives a nontrivial bundle. Indeed, the only units on either chart are nonzero constants, so changing trivializations on the two charts can never turn the transition function $t$ into $1$.

The two line bundles are isomorphic on each chart but not on $\mathbb P^1_k$. If we keep only isomorphism classes, we get two distinct global sections with the same restrictions to both charts.

**Sheaves of sets.** Regard sets as [[static-anima|static animae]]. A path between two points exists exactly when the points are equal. In that case the anima of paths is contractible and all higher compatibilities are automatic.

Let $F$ be a presheaf of sets on a classical category $\mathcal C$. The mapping anima in the definition reduces to a set of natural transformations. For every object $U$ and every covering sieve $S$ on $U$, the sheaf condition requires the restriction map
$$
F(U)\longrightarrow\operatorname{Nat}(S,F),
\qquad s\longmapsto (u^*s)_{u\in S}
$$
to be a bijection. A natural transformation $S\to F$ assigns a section $s_u\in F(W)$ to each morphism $u\colon W\to U$ in the sieve. For every $v\colon W'\to W$, these sections satisfy
$$
s_{u\circ v}=v^*s_u.
$$
A presheaf is **separated** if the restriction map is injective for every $U$ and every covering sieve $S$. Injectivity ensures uniqueness of gluing, while surjectivity ensures that every compatible family glues. The presheaf of isomorphism classes of line bundles in the preceding example fails to be separated.

How can we recover the data on the entire covering sieve from sections on the members of a cover? For an open cover, we compare two sections by restricting them to the intersection, which is the fiber product of the two opens over the ambient space.

More generally, suppose the covering sieve $S$ is generated by a family $U_i\to U$ and that the fiber products $U_i\times_U U_j$ exist for all pairs of indices, including $i=j$. Write $p_1,p_2$ for the two projections. A family of sections $s_i\in F(U_i)$ is compatible if for every pair $i,j$,
$$
p_1^*s_i=p_2^*s_j\in F(U_i\times_U U_j).
$$

Fix a compatible family. Every morphism $u\colon W\to U$ in $S$ factors through some $U_i$. Pulling $s_i$ back along $a\colon W\to U_i$ gives a section $a^*s_i$ over $W$. Could another factorization through $b\colon W\to U_j$ give a different section?

![Two factorizations of a morphism determine a unique map to the fiber product](#fig-overlap)
*The composites of $a$ and $b$ with the maps to $U$ are both $u$. The dashed map is the unique map they determine.*

Pulling the equality on the overlap back along the dashed map $(a,b)$ gives $a^*s_i=b^*s_j$. Thus $s_u=a^*s_i$ is independent of the factorization. For $v\colon W'\to W$, using $a\circ v$ to factor $u\circ v$ gives $s_{u\circ v}=v^*s_u$. This defines a natural transformation $S\to F$.

Conversely, evaluating a natural transformation $S\to F$ on the maps $U_i\to U$ gives sections $s_i$. Pulling $s_i$ and $s_j$ back along the respective projections gives the same section, namely the value of the transformation on $U_i\times_U U_j\to U$.

These constructions are inverse, so $\operatorname{Nat}(S,F)$ identifies with the subset of $\prod_i F(U_i)$ consisting of compatible families. The two parallel maps below send $(s_i)$ to $(p_1^*s_i)_{i,j}$ and $(p_2^*s_j)_{i,j}$, respectively. The sheaf condition for $S$ says exactly that $\mathrm{res}$ is their [[equalizer]].

![A compatible family factors uniquely through the restriction map](#fig-1)
*If $p_1^*\sigma=p_2^*\sigma$, there is a unique $s$ with $\mathrm{res}\circ s=\sigma$.*

Here $T$ is any set. When $T$ is a one-point set, $\sigma$ picks out a family of local sections. If the two parallel maps agree on this family, the sections are compatible and the dashed map picks out the unique global section that restricts to them.

**Regular functions on the spectrum of the integers.** Since $3-2=1$, no prime ideal contains both $2$ and $3$. The [[principal-open|principal opens]] $D(2)$ and $D(3)$ therefore cover $\operatorname{Spec}\mathbb Z$. Their intersection is $D(6)$.

![Rings of regular functions on two principal opens and their intersection](#fig-2)
*Restriction to $D(6)$ embeds the rings of regular functions on $D(2)$ and $D(3)$ into $\mathbb Z[1/6]$.*

For example, $1/2$ on $D(2)$ and $1/3$ on $D(3)$ differ by $1/6$ on the overlap, so they cannot glue. Which pairs of fractions do glue? For integers $a,b$ and nonnegative integers $m,n$, compatibility means
$$
\frac{a}{2^m}=\frac{b}{3^n}
\quad\Longleftrightarrow\quad 3^n a=2^m b.
$$
Since $2^m$ and $3^n$ are coprime, $2^m$ divides $a$. Both fractions therefore equal the same integer, which is the desired global section.

**Bounded continuous functions.** Suppose we also require the continuous functions in the opening example to be bounded. Gluing still works for finite open covers, since the largest of the local bounds on the absolute value is a global bound.

Now consider an infinite open cover of the real line. Take
$$
U_n=(-n,n),\qquad f_n(x)=x,\qquad n\geq 1.
$$
Each $f_n$ is bounded on $U_n$. The functions agree on overlaps, but the only continuous function on the real line that restricts to all of them is the unbounded function $x\mapsto x$. Thus the presheaf of bounded continuous real-valued functions fails the sheaf condition. It is still separated, since the local restrictions determine the value of a function at every point.

## Properties

**Limits and colimits.** Small limits of sheaves of animae are computed objectwise. For a diagram of sheaves $(F_\alpha)$ we have
$$
\bigl(\lim_\alpha F_\alpha\bigr)(U)
\simeq\lim_\alpha F_\alpha(U).
$$

For every covering sieve $S$, the functor $\operatorname{Map}(S,-)$ preserves limits. The restriction map for the objectwise limit is therefore a limit of the restriction maps for the $F_\alpha$, so it is again an equivalence.

An objectwise colimit need not be a sheaf. Write $\mathcal P=\mathcal P(\mathcal C)$ and $\mathcal S=\operatorname{Shv}_\tau(\mathcal C)$. Since [[sheafification]] $L_\tau$ is left adjoint to the inclusion $\mathcal S\hookrightarrow\mathcal P$, we have
$$
\operatorname*{colim}^{\mathcal S}_{\alpha} F_\alpha
\simeq L_\tau\bigl(\operatorname*{colim}^{\mathcal P}_{\alpha} F_\alpha\bigr).
$$
Sheafification also preserves finite limits. Thus $\mathcal S$ is an [[infinity-topos|$\infty$-topos]].

**Local lifts for sheaves of sets.** A morphism $\varphi\colon F\to G$ of sheaves of sets is an epimorphism if and only if every section of $G$ lifts locally to $F$. In other words, for every $s\in G(U)$ there are a covering family $(u_i\colon U_i\to U)$ and sections $t_i\in F(U_i)$ such that
$$
\varphi_{U_i}(t_i)=u_i^*s.
$$
Every epimorphism of sheaves of sets is effective. Even when lifts exist on every member of a cover, there may be no way to choose them compatibly.

For example, take $X=\mathbb C^\times$ with its usual analytic topology. Let $\mathcal O_X$ be the sheaf of holomorphic functions and $\mathcal O_X^\times$ the sheaf of nowhere vanishing holomorphic functions. Every section of $\mathcal O_X^\times$ admits a holomorphic logarithm near each point of its domain. Hence the exponential map
$$
p\colon\mathcal O_X\longrightarrow\mathcal O_X^\times,
\qquad h\longmapsto e^{2\pi i h}
$$
is an epimorphism of sheaves. If we could choose compatible local lifts of the coordinate function $z$, they would glue to a holomorphic function $h$ on $X$ satisfying $e^{2\pi i h(z)}=z$.

Consider this equation along the positively oriented unit circle $\gamma(t)=e^{2\pi it}$ for $0\leq t\leq 1$. Write $q\colon\mathbb C\to\mathbb C^\times$ for the covering map $w\mapsto e^{2\pi iw}$, so $p(h)=q\circ h$. If $h$ existed, $h\circ\gamma$ would be a lift of $\gamma$ through $q$ with equal endpoints.

Yet every continuous lift $a\colon[0,1]\to\mathbb C$ satisfies $q(a(t))=\gamma(t)$, so
$$
a(t)-t\in\mathbb Z.
$$
The difference is continuous and integer-valued, hence constant. It follows that $a(1)-a(0)=1$, the **winding number** of $\gamma$ about the origin.

![A lift of the closed path on the circle runs from zero to one](#fig-3)
*The lift starting at $0$ is $a(t)=t$. Both endpoints map to $1$ under the exponential map.*

No lift of $\gamma$ can be a loop. Consequently the coordinate function $z$ has no global lift.

## Connections

**Functors of points.** For a commutative ring $A$, the [[functor-of-points-viewpoint|functor of points]] of the affine scheme $\operatorname{Spec}A$,
$$
R\longmapsto\operatorname{Hom}_{\mathsf{CAlg}}(A,R),
$$
is an [[fpqc-covering|fpqc]] sheaf on affine schemes, hence also a sheaf for the fppf, étale and Zariski topologies. The functors of points of arbitrary schemes and algebraic spaces also satisfy fpqc descent.

Affine test schemes suffice to determine morphisms. Suppose we have a natural transformation between two functors of points on affine test schemes. Given a point of the first functor over an arbitrary test scheme, restrict it to the members of an affine open cover and apply the transformation on each member. The resulting points agree on overlaps, as we can check by covering each overlap by affine opens. Gluing them gives a unique extension of the natural transformation to all test schemes. By the Yoneda lemma for schemes and the definition of morphisms of algebraic spaces, the functor of points embeds each category fully faithfully into the category of fpqc sheaves.

**Nisnevich descent.** Let $S$ be a quasi-compact, quasi-separated scheme and let $F$ be a Nisnevich sheaf of animae on smooth $S$-schemes of finite presentation. In the [[distinguished-square|Nisnevich square]] on the left, $j$ is an open immersion, $p$ is étale and $W=U\times_X V$. Applying $F$ gives the pullback square on the right.

![A Nisnevich square and the pullback square of sections](#fig-nisnevich)
*On the left, $p$ induces an isomorphism over the reduced closed complement of $U$ in $X$. On the right all maps are restrictions.*

A section over $X$ thus amounts to sections over $U$ and $V$ together with a path between their restrictions to $W$.

## Supplements

### The exponential map and the winding number

On $X=\mathbb C^\times$ the kernel of $p(h)=e^{2\pi i h}$ consists of locally constant integer-valued functions. This gives a short exact sequence
$$
0\longrightarrow\underline{\mathbb Z}\longrightarrow
\mathcal O_X\xrightarrow{p}\mathcal O_X^\times\longrightarrow 1.
$$
For $u\in\mathcal O_X^\times(X)$, the differences of local lifts represent the image $\delta(u)\in H^1(X,\underline{\mathbb Z})$ under the connecting homomorphism. This class vanishes exactly when $u$ has a global lift.

Evaluation on the homology class of the positively oriented unit circle $\gamma(t)=e^{2\pi it}$ identifies $H^1(X,\underline{\mathbb Z})$ with $\mathbb Z$. For a lift $a$ of $u\circ\gamma$ through $q$, our sign convention assigns the integer $a(1)-a(0)$ to $\delta(u)$. Thus $\delta(z)=1$.

## Uses in the book

### GB2H

Let $S$ be a quasi-compact, quasi-separated scheme. By the Brown–Gersten criterion, a presheaf of animae on smooth $S$-schemes of finite presentation is a Nisnevich sheaf if and only if its value on the empty scheme is contractible and it takes every Nisnevich distinguished square to a pullback.

### G2RX

Only one direction of the Brown–Gersten criterion is needed here. For a Nisnevich square with $W=U\times_X V$, let $P$ be the pushout of $y(U)$ and $y(V)$ over $y(W)$ in presheaves. The universal property of the pushout identifies $\operatorname{Map}(P,F)$ with $F(U)\times_{F(W)}F(V)$. A point consists of sections over $U$ and $V$ together with a path between their restrictions to $W$. If $F$ is a Nisnevich sheaf, descent makes the restriction map from $F(X)$ to $\operatorname{Map}(P,F)$ an equivalence. Hence $P\to y(X)$ is a Nisnevich local equivalence.

# 图源 / Figure sources

```tikz fig-triple
\begin{tikzcd}[column sep=2em,row sep=2em]
{} & L_j \arrow[dr,"\varphi_{jk}"] & {}\\
 L_i \arrow[ur,"\varphi_{ij}"] \arrow[rr,"\varphi_{ik}"'] && L_k
\end{tikzcd}
```

```tikz fig-extension
\begin{tikzcd}[column sep=3.5em,row sep=2em]
S \arrow[r,hook,"\iota"] \arrow[dr,"\sigma"'] & y(U) \arrow[d,dashed,"s",draw=teal!65!black,text=teal!65!black]\\
{} & F
\end{tikzcd}
```

```tikz fig-nisnevich
\begin{tikzcd}[column sep=2.3em, row sep=2.1em]
W \arrow[r,hook] \arrow[d] & V \arrow[d,"p"] & [1.5em] F(X) \arrow[r] \arrow[d] & F(U) \arrow[d]\\
U \arrow[r,hook,"j"'] & X & F(V) \arrow[r] & F(W)
\end{tikzcd}
```

```tikz fig-overlap
\begin{tikzcd}[column sep=2.5em,row sep=2.4em]
W \arrow[rrd,bend left=17,"a"] \arrow[rdd,bend right=17,"b"'] \arrow[dr,dashed,"{(a,b)}"',draw=teal!65!black,text=teal!65!black] &&\\
& U_i\times_U U_j \arrow[r,"p_1"'] \arrow[d,"p_2"] & U_i \arrow[d] \\
& U_j \arrow[r] & U
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[column sep=2.8em, row sep=2.2em]
T \arrow[dr, "\sigma"] \arrow[d, dashed, draw=teal!65!black, text=teal!65!black, "{\exists!\,s}"'] & & \\
F(U) \arrow[r, hook, "\mathrm{res}"'] & \prod_i F(U_i) \arrow[r, shift left=0.85ex, "p_1^*"] \arrow[r, shift right=0.85ex, "p_2^*"'] & \prod_{i,j} F(U_i \times_U U_j)
\end{tikzcd}
```

```tikz fig-2
\begin{tikzpicture}[>=Latex, font=\small]
  \fill[teal!7] (-1.28,0) ellipse (2.28 and 1.04);
  \fill[teal!7] (1.28,0) ellipse (2.28 and 1.04);
  \begin{scope}
    \clip (-1.28,0) ellipse (2.28 and 1.04);
    \fill[teal!18] (1.28,0) ellipse (2.28 and 1.04);
  \end{scope}
  \draw[teal!65!black, thick] (-1.28,0) ellipse (2.28 and 1.04);
  \draw[teal!65!black, thick] (1.28,0) ellipse (2.28 and 1.04);
  \node at (-2.13,0.47) {$D(2)$};
  \node at (-2.13,0.02) {$\mathbb Z[1/2]$};
  \node at (2.13,0.47) {$D(3)$};
  \node at (2.13,0.02) {$\mathbb Z[1/3]$};
  \node at (0,0.24) {$D(6)$};
  \node at (0,-0.20) {$\mathbb Z[1/6]$};
  \fill[red!62!black] (-2.37,-0.44) circle (2.0pt);
  \node[right,text=red!62!black] at (-2.32,-0.44) {$(3)$};
  \fill[red!62!black] (1.89,-0.44) circle (2.0pt);
  \node[right,text=red!62!black] at (1.94,-0.44) {$(2)$};
  \node[inner sep=3pt] (Z) at (0,1.82) {$\Gamma(\operatorname{Spec}\mathbb Z,\mathcal O)=\mathbb Z$};
  \draw[->, teal!65!black, thick] (Z.south west) to[out=-135, in=80] (-1.94,1.07);
  \draw[->, teal!65!black, thick] (Z.south east) to[out=-45, in=100] (1.94,1.07);
\end{tikzpicture}
```

```tikz fig-3
\begin{tikzpicture}[>=Latex, font=\small]
  \draw[gray!75] (-3.05,0)--(-0.95,0);
  \draw[teal!70!black, very thick, ->] (-3.05,0)--(-1.92,0);
  \draw[teal!70!black, very thick] (-1.92,0)--(-0.95,0);
  \fill[red!62!black] (-3.05,0) circle (2pt) node[below=2pt] {$0$};
  \fill[red!62!black] (-0.95,0) circle (2pt) node[below=2pt] {$1$};
  \node at (-2,0.43) {$a(t)=t$};
  \draw[->,thick] (-0.54,0)--(0.81,0) node[midway,above] {$q$};
  \draw[teal!70!black,very thick] (2.14,0) circle (0.93);
  \draw[teal!70!black,very thick,->] (3.07,0) arc (0:103:0.93);
  \fill (2.14,0) circle (1.3pt) node[below] {$0$};
  \fill[red!62!black] (3.07,0) circle (2pt) node[right=2pt] {$1$};
  \node at (2.14,-1.33) {$\gamma(t)=e^{2\pi it}$};
\end{tikzpicture}
```

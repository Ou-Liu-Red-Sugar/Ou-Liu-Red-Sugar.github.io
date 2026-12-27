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

**层**是满足粘合条件的[[presheaf|预层]]。在拓扑空间上，只要开覆盖各片上的截面彼此相容，就能把它们粘成整体截面。至于什么叫相容，要看我们打算粘合什么。

先看连续函数。设 $U,V$ 是同一拓扑空间中的两个开集。把 $U\cup V$ 上的连续实值函数 $h$ 分别限制到 $U$ 和 $V$ 上，得到函数 $f$ 和 $g$。任取 $x\in U\cap V$，限制并不改变 $h$ 在 $x$ 处的值，所以 $f(x)=h(x)=g(x)$。

![函数 h 分别限制到 U 和 V 后得到 f 和 g，二者再限制到交集，得到同一函数。](#fig-restrict)
*把 $f$ 和 $g$ 再限制到交集上，就有 $f|_{U\cap V}=h|_{U\cap V}=g|_{U\cap V}$。*

反过来，设 $f$ 和 $g$ 分别是 $U$ 和 $V$ 上的连续实值函数。只要它们在交集上一致，就能把它们粘成 $U\cup V$ 上的连续函数
$$
h(x)=
\begin{cases}
f(x),& x\in U,\\
g(x),& x\in V.
\end{cases}
$$
在交集上，两种取法给出的值相同，因而这个定义没有歧义。要使 $h$ 在 $U$ 和 $V$ 上的限制分别为 $f$ 和 $g$，每一点的值也只能这样取。又因为 $U$ 和 $V$ 都是开集，$h$ 在每一点附近都与 $f$ 或 $g$ 一致，因而连续。

以各开集上的连续实值函数为截面，配上通常的限制映射，就得到一个预层。对于任意开覆盖，局部截面相容是指各片上的函数在两两交叠处取值相等。用同样的办法，就能把这些相容的局部截面唯一地粘成整体截面。因此这个预层是层。

若要粘合概形上的线丛，交叠处的相容条件又是什么？在每个开集上，线丛及其同构组成群胚。线丛和同构都能限制到更小的开集，这就给出了一个群胚值预层。这里的局部截面就是各片上的线丛。把两条线丛限制到交叠处后，它们之间可能有不止一个同构。要粘合它们，就得指定用哪一个。

设开集 $U_i$ 覆盖 $U$，在每个 $U_i$ 上给定线丛 $L_i$。我们在各个交叠 $U_i\cap U_j$ 上选定过渡同构
$$
\varphi_{ij}\colon L_i|_{U_i\cap U_j}
\xrightarrow{\sim}L_j|_{U_i\cap U_j}.
$$
在三重交叠 $U_i\cap U_j\cap U_k$ 上，从 $L_i$ 到 $L_k$ 既可以直接用 $\varphi_{ik}$，也可以先用 $\varphi_{ij}$，再用 $\varphi_{jk}$。要让这两种认同方式一致，下图就得交换。

![三重交叠上的过渡同构](#fig-triple)
*图中各线丛都已限制在 $U_i\cap U_j\cap U_k$ 上。相容条件是 $\varphi_{jk}\circ\varphi_{ij}=\varphi_{ik}$。*

把线丛所成的群胚看作[[anima|生象]]，线丛就是其中的点，同构就是点之间的路径。这里两点之间的路径组成静止生象，因此两条路径在固定端点下同伦，当且仅当相应的同构相等。

对于一般的生象值预层，我们也要在两两交叠上指定路径，连接两个局部截面在交叠处的限制。再看上图，在三重交叠上，沿两条边拼出的路径与沿第三条边走的路径未必相等。我们还要指定这两条路径之间保持端点不变的同伦。到了四重交叠，还要给出这些同伦之间的同伦，如此继续。

给定这整套相容的局部数据，粘合就是要找出整体截面，并把它的限制与所给的局部数据认同起来。层的粘合条件要求，这样的粘合总是存在，且在同伦意义下唯一。怎样把各重交叠上的相容数据一起写下来？

## 定义

开覆盖生成的筛记录了各片、各重交叠和更小的开集。借助这个筛，我们可以用一个预层态射同时给出各片上的截面和各重交叠上的相容数据。

一般地，设 $(\mathcal C,\tau)$ 为小[[site|景]]，记生象值预层范畴为
$$
\mathcal P(\mathcal C)=\operatorname{Fun}(\mathcal C^{\mathrm{op}},\mathsf{An}).
$$

::: definition [覆盖筛] {#def-covering-sieve}
在景 $(\mathcal C,\tau)$ 中，对象 $U$ 上的**筛**是可表预层 $y(U)$ 的子预层 $\iota\colon S\hookrightarrow y(U)$。[[grothendieck-topology|Grothendieck 拓扑]] $\tau$ 指定哪些筛是**覆盖筛**。
:::

具体来说，$S(W)$ 是 $\operatorname{Map}_{\mathcal C}(W,U)$ 中若干连通分支的并。若 $u\colon W\to U$ 属于 $S$，则对任意 $v\colon W'\to W$，复合 $u\circ v$ 也属于 $S$。

例如，开覆盖 $U=\bigcup_i U_i$ 生成的筛由所有形如 $W\hookrightarrow U$ 的包含映射组成，其中 $W$ 是某个 $U_i$ 的开子集。

::: definition [相容的局部数据] {#def-local-data}
设 $F$ 为生象值预层，$S$ 为 $U$ 上的覆盖筛。给出 $F$ 在 $S$ 上**相容的局部数据**，就是给出预层之间的态射 $\sigma\colon S\to F$。
:::

对筛中的每个 $u\colon W\to U$，映射 $\sigma_W\colon S(W)\to F(W)$ 给出截面 $s_u=\sigma_W(u)$。由 $\sigma$ 的自然性，对任意 $v\colon W'\to W$，还有一条从 $v^*s_u$ 到 $s_{u\circ v}$ 的路径，以及与复合相容的高阶同伦。

回到开覆盖的例子。若开集 $W$ 包含在 $U_i\cap U_j$ 中，把 $U_i$ 和 $U_j$ 上的截面都限制到 $W$ 上，$\sigma$ 就给出两条路径，分别把这两个限制与同一截面 $s_{W\hookrightarrow U}$ 认同起来。

::: definition [层公理] {#def-sheaf-condition}
设 $F$ 是景 $(\mathcal C,\tau)$ 上的生象值预层。若对每个对象 $U$ 和 $U$ 上的每个覆盖筛 $\iota\colon S\hookrightarrow y(U)$，限制映射
$$
\iota^*\colon F(U)\longrightarrow \operatorname{Map}_{\mathcal P(\mathcal C)}(S,F)
$$
都是等价，就称 $F$ 为 **$\tau$-层**。对 $s\in F(U)$，$\iota^*s$ 给筛中的每个态射 $u\colon W\to U$ 配上截面 $u^*s\in F(W)$。
:::

由 Yoneda 引理，截面 $s\in F(U)$ 对应于态射 $\widetilde s\colon y(U)\to F$，所以 $\iota^*s=\widetilde s\circ\iota$。

对于给定的覆盖筛 $S$，若 $\iota^*$ 是等价，就说 $F$ 沿 $S$ 满足**下降**。所有 $\tau$-层组成的满子范畴记作 $\operatorname{Shv}_\tau(\mathcal C)$。

## 等价刻画

**粘合的存在与唯一性.** 给定覆盖筛 $\iota\colon S\hookrightarrow y(U)$ 和相容的局部数据 $\sigma\colon S\to F$，把这些数据粘成整体截面，就是要补出下图中的虚线和使图交换的同伦。

![把覆盖筛上的相容数据延拓到可表预层。](#fig-extension)
*虚线 $\widetilde s$ 对应于 $U$ 上的截面 $s$。使图交换的同伦是从 $\widetilde s\circ\iota$ 到 $\sigma$ 的路径。*

所有这样的截面连同所选的同伦组成 $\iota^*$ 在 $\sigma$ 处的纤维。生象之间的映射是等价，当且仅当它的每个纤维都可缩。因此 $F$ 是层，当且仅当对每个 $U$、每个覆盖筛 $S$ 和每组相容的局部数据 $\sigma$，这个纤维都可缩。换句话说，粘合总是存在，且在同伦意义下唯一。

**用覆盖族检验下降.** 设覆盖筛 $S$ 由一族态射 $U_i\to U$ 生成。怎样只用这族态射及其各重交叠来描述 $S$ 上的相容数据？在预层范畴中，取态射
$$
A=\coprod_i y(U_i)\longrightarrow y(U)
$$
的 [[cech-nerve|Čech 脉]] $C_\bullet$。其中 $C_n$ 是 $A$ 在 $y(U)$ 上的 $n+1$ 重纤维积。

![从覆盖到两两交叠和三重交叠](#fig-cech)
*从 $C_2$ 到 $C_1$ 有三个面映射，分别略去三个分量中的一个。图中省略了退化映射。*

覆盖筛 $S$ 就是这个 Čech 脉的[[geometric-realization-simplicial|几何实现]]。由于 $\operatorname{Map}_{\mathcal P(\mathcal C)}(-,F)$ 把余极限变为极限，$F$ 沿 $S$ 满足下降，当且仅当自然映射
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
当 $n=1$ 时，乘积中的一点只给出两两交叠上的截面。极限中的一点还包含不同项之间的相容数据。具体来说，给定各片上的截面后，要在两两交叠上指定连接两个限制的路径，在三重交叠上指定路径之间的同伦，依此类推。这些数据要与所有面映射和退化映射相容。对线丛来说，三重交叠上的条件恰好要求开头的三角形交换。

为什么 $|C_\bullet|\simeq S$？预层的几何实现可以逐对象计算。固定 $u\colon T\to U$，记 $B$ 为 $A(T)\to y(U)(T)$ 在 $u$ 处的纤维。$B$ 的一点给出 $u$ 经由某个 $U_i$ 的分解，包括复合态射与 $u$ 之间的同伦。在生象范畴中，拉回保持余极限，所以可以先对 $C_\bullet(T)$ 的每一层取纤维，再作几何实现。

所得单纯生象在第 $n$ 层是 $B^{n+1}$。若 $B$ 为空，实现也为空。若 $B$ 非空，选定其中一点，把它添在每串点的最前面，就给出了整个实现的收缩。可见 $|C_\bullet|(T)$ 是 $y(U)(T)$ 中某些连通分支的并。一个分支属于这个并，当且仅当其中的态射能经由某个 $U_i$ 分解。这正是生成的筛在 $T$ 上的取值 $S(T)$。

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

**集合值层.** 把集合看作[[static-anima|静止生象]]。两点之间有路径，当且仅当这两点相等。此时连接这两点的路径组成可缩生象，更高的相容条件也都自动满足。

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

对开覆盖，各片的交集就是它们在底空间上的纤维积。一般地，设覆盖筛 $S$ 由一族态射 $U_i\to U$ 生成，且对每对指标 $i,j$（包括 $i=j$），纤维积 $U_i\times_U U_j$ 都存在。记两个投影为 $p_1,p_2$。一族截面 $s_i\in F(U_i)$ 彼此相容，是指对所有 $i,j$ 都有
$$
p_1^*s_i=p_2^*s_j\in F(U_i\times_U U_j).
$$

相容族恰好对应于自然变换 $S\to F$，具体构造见补充。下图右边的两条映射分别把 $(s_i)$ 送到 $(p_1^*s_i)_{i,j}$ 和 $(p_2^*s_j)_{i,j}$。层公理在这里要求限制映射 $\mathrm{res}$ 是它们的[[equalizer|等化子]]。

![相容的局部截面族经由限制映射唯一分解](#fig-1)
*图中 $T$ 是任意集合。若 $p_1^*\sigma=p_2^*\sigma$，就有唯一的 $s$ 使 $\mathrm{res}\circ s=\sigma$。*

当 $T$ 是单点集时，$\sigma$ 选定一族局部截面 $(s_i)$。若这族截面在右边两条映射下的像相同，它们就彼此相容。此时虚线 $s$ 给出唯一的整体截面，它在各片上的限制恰好是 $s_i$。

**整数谱上的正则函数.** 因为 $3-2=1$，没有素理想同时含有 $2$ 和 $3$。因此[[principal-open|主开集]] $D(2)$ 和 $D(3)$ 覆盖 $\operatorname{Spec}\mathbb Z$，交集为 $D(6)$。

![整数谱上两个主开集及其交集的正则函数环](#fig-2)
*从 $D(2)$ 或 $D(3)$ 限制到 $D(6)$，就是把各自的正则函数环嵌入 $\mathbb Z[1/6]$。*

例如，$D(2)$ 上的 $1/2$ 和 $D(3)$ 上的 $1/3$ 在交集上相差 $1/6$，不能粘合。那么，哪些分数能粘起来呢？设 $a,b\in\mathbb Z$，$m,n\geq 0$ 为整数。相容条件是
$$
\frac{a}{2^m}=\frac{b}{3^n}
\quad\Longleftrightarrow\quad 3^n a=2^m b.
$$
由于 $2^m$ 与 $3^n$ 互素，$2^m$ 必整除 $a$。可见这两个分数都等于同一整数，它就是所求的整体截面。

**有界连续函数.** 回到开头的例子。若还要求连续函数有界，有限开覆盖上相容的局部函数依然能粘合。因为只有有限多个覆盖片，我们可以为各片上函数的绝对值取一个共同的上界。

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

余极限也能逐对象计算吗？在离散两点空间 $X=\{a,b\}$ 上，终层在每个开集上都只有一个截面。将两个终层逐开集取余积，所得预层 $P$ 在每个开集上的取值都是 $\{0,1\}$，限制映射都是恒等映射。

特别地，$P(\varnothing)$ 也有两个元素。空集的空覆盖只有一族局部数据，即空族。层公理要求空集上的截面组成可缩生象，$P$ 已经不满足这一要求。若在 $\{a\}$ 上选 $0$，在 $\{b\}$ 上选 $1$，这两个截面限制到空集后仍然不同，所以它们在 $P$ 中不相容。

对 $P$ 作[[sheafification|层化]]，记所得的层为 $L(P)$。在 $\{a\}$ 和 $\{b\}$ 上，层化后仍各有两个截面。现在空集上只有一个截面，两片上的截面限制到空集后一定相等，因而两点处的取值可以独立选定。这样，$P(X)$ 只有两个常值选择，$L(P)(X)$ 却有四个截面。对每个开集 $U$，$L(P)(U)$ 是从 $U$ 到 $\{0,1\}$ 的所有函数组成的集合。

下表中 $|P(U)|$ 和 $|L(P)(U)|$ 分别表示层化前后 $U$ 上的截面数。两个单点开集的截面数相同，表中只列 $\{a\}$。
$$
\begin{array}{c|ccc}
 U & \varnothing & \{a\} & X\\ \hline
 |P(U)| & 2 & 2 & 2\\
 |L(P)(U)| & 1 & 2 & 4
\end{array}
$$

一般地，简记 $\mathcal P=\mathcal P(\mathcal C)$，$\mathcal S=\operatorname{Shv}_\tau(\mathcal C)$。由于层化 $L_\tau$ 是包含函子 $\mathcal S\hookrightarrow\mathcal P$ 的左伴随，我们有
$$
\operatorname*{colim}^{\mathcal S}_{\alpha} F_\alpha
\simeq L_\tau\bigl(\operatorname*{colim}^{\mathcal P}_{\alpha} F_\alpha\bigr).
$$
层化还保持有限极限，因而 $\mathcal S$ 是[[infinity-topos|意象]]。

**集合值层的局部提升.** 集合值层之间的态射 $\varphi\colon F\to G$ 是满态射，当且仅当 $G$ 的每个截面都能局部提升到 $F$。也就是说，给定 $s\in G(U)$，存在覆盖族 $(u_i\colon U_i\to U)$ 和截面 $t_i\in F(U_i)$，使得
$$
\varphi_{U_i}(t_i)=u_i^*s.
$$
集合值层范畴中的满态射都是有效满态射。若要把局部提升粘成整体提升，还需要它们在交叠上相容。对于开覆盖，这要求
$$
t_i|_{U_i\cap U_j}=t_j|_{U_i\cap U_j}.
$$
局部提升总能选得彼此相容吗？

例如，在 $X=\mathbb C^\times$ 上取通常的复解析拓扑，记全纯函数层为 $\mathcal O_X$，处处非零的全纯函数所成的层为 $\mathcal O_X^\times$。$\mathcal O_X^\times$ 的每个截面在其定义域内的每一点附近都有全纯对数。把这个对数除以 $2\pi i$ 就得到局部提升，因而指数映射
$$
p\colon\mathcal O_X\longrightarrow\mathcal O_X^\times,
\qquad h\longmapsto e^{2\pi i h}
$$
是层的满态射。若坐标函数 $z$ 的局部提升能选得彼此相容，层公理就会把它们粘成 $X$ 上的全纯函数 $h$，满足 $e^{2\pi i h(z)}=z$。

沿正向单位圆 $\gamma(t)=e^{2\pi it}$（$0\leq t\leq 1$）考察这个等式。记 $q\colon\mathbb C\to\mathbb C^\times$ 为覆叠 $w\mapsto e^{2\pi iw}$，则 $p(h)=q\circ h$。若 $h$ 存在，下图就交换。

![若存在整体提升 h，将单位圆上的闭路与 h 复合就得到复平面中的闭路。](#fig-lift)
*由于 $\gamma(0)=\gamma(1)$，虚线 $h\circ\gamma$ 的起点和终点相同。*

再看 $\gamma$ 沿 $q$ 的任意连续提升 $a\colon[0,1]\to\mathbb C$。由 $q(a(t))=\gamma(t)$ 可知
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

为什么只用仿射概形作测试就足以确定概形间的态射？设 $X,Y$ 是概形，在仿射概形上给定点函子之间的自然变换 $\eta\colon X(-)\to Y(-)$。对任意测试概形 $T$ 及 $x\in X(T)$，取仿射开覆盖 $T=\bigcup_i T_i$，令
$$
y_i=\eta_{T_i}(x|_{T_i})\in Y(T_i).
$$
交集 $T_i\cap T_j$ 未必仿射。取其中任意仿射开集 $W$，由自然性有
$$
y_i|_W=\eta_W(x|_W)=y_j|_W.
$$
这样的 $W$ 覆盖交集，所以 $y_i$ 和 $y_j$ 在交集上相等。于是各个 $y_i$ 唯一粘成 $y\in Y(T)$。若另选仿射开覆盖，取两个覆盖的共同仿射开加细，就能看出所得的 $y$ 相同。对态射 $T'\to T$，在各片的原像上取仿射开覆盖，沿用同一等式，就得到所需的自然性。

这样便把 $\eta$ 唯一地延拓到了所有测试概形。由 Yoneda 引理，它来自唯一的态射 $X\to Y$。对代数空间也可以这样延拓，且代数空间之间的态射正是点函子之间的自然变换。因此，取点函子将概形范畴和代数空间范畴分别全忠实地嵌入仿射概形上的 fpqc 层范畴。

**Nisnevich 下降.** 设 $S$ 为拟紧拟分离概形，在有限表现的光滑 $S$-概形上考虑生象值 Nisnevich 层 $F$。在左边的 [[distinguished-square|Nisnevich 方块]]中，$j$ 是开浸入，$p$ 是平展态射，$W=U\times_X V$。将 $F$ 作用于左图，就得到右边的拉回方块。

![Nisnevich 方块和取层的截面后得到的拉回方块](#fig-nisnevich)
*左图中，给 $X\setminus U$ 赋予既约闭子概形结构，$p$ 在其上诱导同构。右图中的态射都是限制映射。*

因此，给出 $X$ 上的截面，相当于分别给出 $U$ 和 $V$ 上的截面，并指定它们在 $W$ 上的限制之间的路径。

## 补充

### 指数映射与环绕数

在 $X=\mathbb C^\times$ 上，记全纯函数层为 $\mathcal O_X$，处处非零的全纯函数所成的层为 $\mathcal O_X^\times$。取覆叠 $q\colon\mathbb C\to\mathbb C^\times$，$q(w)=e^{2\pi iw}$。相应的层态射 $p$ 把全纯函数 $h$ 送到 $q\circ h$。处处非零的全纯函数总能局部提升，$p$ 的核由局部常值的整数值函数组成，因而有短正合列
$$
0\longrightarrow\underline{\mathbb Z}\longrightarrow
\mathcal O_X\xrightarrow{p}\mathcal O_X^\times\longrightarrow 1.
$$
给定 $u\in\mathcal O_X^\times(X)$，任意两个局部提升在交叠上的差都是局部常值的整数值函数。这些差代表 $u$ 在连接同态下的像 $\delta(u)\in H^1(X,\underline{\mathbb Z})$。这个类为零，当且仅当 $u$ 有整体提升。

在正向单位圆 $\gamma(t)=e^{2\pi it}$（$0\leq t\leq 1$）的同调类上求值，就把 $H^1(X,\underline{\mathbb Z})$ 与 $\mathbb Z$ 等同起来。具体地说，取 $u\circ\gamma$ 沿 $q$ 的提升 $a$，约定 $\delta(u)$ 对应的整数为 $a(1)-a(0)$。这就是 $u\circ\gamma$ 绕原点的环绕数。对坐标函数 $z$，可取 $a(t)=t$，于是 $\delta(z)=1$。

### 集合值层为什么只需检验两两交叠上的等式？

设 $F$ 是经典范畴上的集合值预层，覆盖筛 $S$ 由一族态射 $u_i\colon U_i\to U$ 生成。假设所有纤维积 $U_i\times_U U_j$ 都存在，包括 $i=j$ 的情形。记两个投影为 $p_1,p_2$。给定截面 $s_i\in F(U_i)$，并假设对每对指标都有
$$
p_1^*s_i=p_2^*s_j.
$$
筛 $S$ 中的每个态射 $u\colon W\to U$ 都能写成 $u=u_i\circ a$，其中 $a\colon W\to U_i$。沿 $a$ 拉回 $s_i$，就得到 $W$ 上的截面 $a^*s_i$。若另有分解 $u=u_j\circ b$，其中 $b\colon W\to U_j$，两种取法会不会给出不同的截面？

![同一态射的两种分解给出到纤维积的唯一态射](#fig-overlap)
*已知 $u_i\circ a=u_j\circ b=u$，虚线表示由 $a$ 和 $b$ 确定的唯一态射。*

沿虚线 $(a,b)$ 拉回交叠上的等式，就得到 $a^*s_i=b^*s_j$。因此 $s_u=a^*s_i$ 与所选的分解无关。再沿 $v\colon W'\to W$ 限制时，用 $a\circ v$ 来分解 $u\circ v$，就有 $s_{u\circ v}=v^*s_u$。这样便得到了自然变换 $S\to F$。

反过来，给定自然变换 $S\to F$，在各个 $U_i\to U$ 处取值，就得到截面 $s_i$。沿两个投影拉回 $s_i$ 和 $s_j$，得到的都是这个自然变换在 $U_i\times_U U_j\to U$ 处的取值，所以它们相容。

两种构造互逆。因此在各片上指定相容的截面，和在整个筛上指定自然变换 $S\to F$ 是一回事。

## 书中用法

### GB2H

设 $S$ 为拟紧拟分离概形。根据 Brown–Gersten 判准，有限表现的光滑 $S$-概形上的生象值预层是 Nisnevich 层，当且仅当它在空概形上取值为可缩生象，并将每个 Nisnevich 方块映为拉回方块。

### G2RX

设 $S$ 为拟紧拟分离概形。在有限表现光滑 $S$-概形组成的范畴中，取 Nisnevich 方块，记其覆盖族为 $\{U\to X,V\to X\}$，交叠为 $W=U\times_X V$。记 $y$ 为 Yoneda 嵌入，在预层范畴中取推出
$$
P=y(U)\amalg_{y(W)}y(V).
$$
由 Brown–Gersten 判准和推出的泛性质，对每个生象值 Nisnevich 层 $F$ 都有
$$
F(X)\simeq F(U)\times_{F(W)}F(V)\simeq\operatorname{Map}(P,F).
$$
因此 $P\to y(X)$ 是 Nisnevich 局部等价。母题局部化保持推出，故原方块在母题空间中给出推出方块。

# sheaf

A **sheaf** is a [[presheaf]] with a gluing property. On a topological space, compatible sections on the members of an open cover glue to a global section. What compatibility means depends on what we are gluing.

Consider continuous functions first. Let $U$ and $V$ be open subsets of a topological space. Restrict a continuous real-valued function $h$ on $U\cup V$ to $U$ and $V$, and call the restrictions $f$ and $g$. Restriction leaves the value at each $x\in U\cap V$ unchanged, so $f(x)=h(x)=g(x)$.

![The restrictions of h to U and V are f and g. Both restrict to the same function on the intersection.](#fig-restrict)
*Restricting $f$ and $g$ to the intersection gives $f|_{U\cap V}=h|_{U\cap V}=g|_{U\cap V}$.*

Conversely, suppose we start with continuous real-valued functions $f$ on $U$ and $g$ on $V$. If they agree on the overlap, we can glue them to a continuous function on $U\cup V$ by setting
$$
h(x)=
\begin{cases}
f(x),& x\in U,\\
g(x),& x\in V.
\end{cases}
$$
The two rules agree on the overlap, so $h$ is well defined. Any function that restricts to $f$ and $g$ must take these same values everywhere. Since $U$ and $V$ are open, $h$ agrees with $f$ or $g$ in a neighborhood of every point and is therefore continuous.

Continuous real-valued functions on open sets are the sections of a presheaf with the usual restriction maps. For any open cover, compatibility means that the functions agree on pairwise overlaps. The same argument shows that every compatible family glues to a unique global section. Thus this presheaf is a sheaf.

What does compatibility mean for line bundles on a scheme? The line bundles on each open set and their isomorphisms form a groupoid. Restricting both bundles and isomorphisms to smaller open sets gives a presheaf of groupoids. Its local sections are the line bundles themselves. On an overlap there may be several isomorphisms between the two restricted bundles. To glue the bundles, we have to specify which isomorphism to use.

Let the open sets $U_i$ cover $U$. Choose a line bundle $L_i$ on each $U_i$ and a transition isomorphism
$$
\varphi_{ij}\colon L_i|_{U_i\cap U_j}
\xrightarrow{\sim}L_j|_{U_i\cap U_j}
$$
on each overlap. On $U_i\cap U_j\cap U_k$ we can go from $L_i$ to $L_k$ either directly by $\varphi_{ik}$ or via $L_j$ by composing $\varphi_{ij}$ with $\varphi_{jk}$. The two isomorphisms must agree.

![Transition isomorphisms on a triple overlap](#fig-triple)
*All three bundles are restricted to $U_i\cap U_j\cap U_k$. Compatibility means $\varphi_{jk}\circ\varphi_{ij}=\varphi_{ik}$.*

Viewed as an [[anima]], the groupoid has line bundles as its points and isomorphisms as paths between them. The anima of paths between two points is discrete, so two paths are homotopic relative to their endpoints exactly when the corresponding isomorphisms are equal.

For a general presheaf of animae, we again specify a path between the restrictions of the two sections on each pairwise overlap. Look once more at the triangle on a triple overlap. The composite path and the direct path need not be equal, so we specify a homotopy between them relative to the endpoints. On quadruple overlaps we specify how these homotopies fit together, and so on.

Once we fix all these compatibility data, gluing means finding a global section together with an identification of its restriction with the given local data. The sheaf condition requires such a gluing to exist and to be unique up to coherent homotopy. How can we describe all these data at once?

## Definition

The sieve generated by an open cover records its members, their intersections and all smaller open sets. Using this sieve, we can specify the local sections and the compatibility data on all overlaps by a single map of presheaves.

In general, let $(\mathcal C,\tau)$ be a small [[site]]. Write
$$
\mathcal P(\mathcal C)=\operatorname{Fun}(\mathcal C^{\mathrm{op}},\mathsf{An})
$$
for the category of presheaves of animae.

::: definition [Covering sieve] {#def-covering-sieve}
On a site $(\mathcal C,\tau)$, a **sieve** on $U$ is a subpresheaf $\iota\colon S\hookrightarrow y(U)$ of the presheaf represented by $U$. The [[grothendieck-topology|Grothendieck topology]] $\tau$ specifies which sieves are **covering sieves**.
:::

Thus $S(W)$ is a union of connected components of $\operatorname{Map}_{\mathcal C}(W,U)$. If $u\colon W\to U$ belongs to $S$, then so does $u\circ v$ for every $v\colon W'\to W$.

For example, in the category of open sets, an inclusion $W\hookrightarrow U$ belongs to the sieve generated by an open cover $U=\bigcup_i U_i$ precisely when $W$ lies in some $U_i$.

::: definition [Compatible local data] {#def-local-data}
Let $F$ be a presheaf of animae and $S$ a covering sieve on $U$. **Compatible local data** on $S$ with values in $F$ consist of a map of presheaves $\sigma\colon S\to F$.
:::

For each $u\colon W\to U$ in the sieve, the map $\sigma_W\colon S(W)\to F(W)$ gives a section $s_u=\sigma_W(u)$. For every $v\colon W'\to W$, naturality supplies a path from $v^*s_u$ to $s_{u\circ v}$, together with all higher coherences for composition.

For the open cover above, suppose $W$ is an open subset of $U_i\cap U_j$. Restrict the sections on $U_i$ and $U_j$ to $W$. The map $\sigma$ gives a path from each restriction to the same section $s_{W\hookrightarrow U}$.

::: definition [Sheaf condition] {#def-sheaf-condition}
A presheaf $F$ of animae on a site $(\mathcal C,\tau)$ is a **$\tau$-sheaf** if for every object $U$ and every covering sieve $\iota\colon S\hookrightarrow y(U)$, the restriction map
$$
\iota^*\colon F(U)\longrightarrow \operatorname{Map}_{\mathcal P(\mathcal C)}(S,F)
$$
is an equivalence. For $s\in F(U)$, the map $\iota^*s$ assigns the section $u^*s\in F(W)$ to each $u\colon W\to U$ in the sieve.
:::

By the Yoneda lemma, a section $s\in F(U)$ corresponds to a map $\widetilde s\colon y(U)\to F$. Under this identification, $\iota^*s=\widetilde s\circ\iota$.

For a given covering sieve $S$, we say that $F$ satisfies **descent** for $S$ if $\iota^*$ is an equivalence. The $\tau$-sheaves form a full subcategory $\operatorname{Shv}_\tau(\mathcal C)$.

## Equivalent characterizations

**Existence and uniqueness of gluing.** Fix a covering sieve $\iota\colon S\hookrightarrow y(U)$ and compatible local data $\sigma\colon S\to F$. Gluing these data amounts to supplying the dashed map below and a homotopy making the triangle commute.

![Extending compatible data from a covering sieve to a representable presheaf](#fig-extension)
*The dashed map $\widetilde s$ corresponds to a section $s$ over $U$. The homotopy is a path from $\widetilde s\circ\iota$ to $\sigma$.*

The sections together with their chosen homotopies form the fiber of $\iota^*$ over $\sigma$. A map of animae is an equivalence if and only if all its fibers are contractible. Thus $F$ is a sheaf if and only if this fiber is contractible for every $U$, every covering sieve $S$ on $U$ and every choice of compatible local data $\sigma$. In other words, a gluing always exists and is unique up to coherent homotopy.

**Descent for a covering family.** Suppose a family of morphisms $U_i\to U$ generates a covering sieve $S$. How can we describe compatible data on $S$ using just the members of the family and their overlaps? In the category of presheaves, form the [[cech-nerve|Čech nerve]] $C_\bullet$ of the map
$$
A=\coprod_i y(U_i)\longrightarrow y(U).
$$
Its term $C_n$ is the $(n+1)$-fold fiber product of $A$ over $y(U)$.

![The cover, its pairwise overlaps, and its triple overlaps](#fig-cech)
*The three face maps from $C_2$ to $C_1$ each omit one of the three factors. Degeneracy maps are not shown.*

The covering sieve $S$ is the [[geometric-realization-simplicial|geometric realization]] of this Čech nerve. Mapping this colimit into $F$ gives a limit of mapping animae. Thus $F$ satisfies descent for $S$ if and only if the natural map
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
For $n=1$, a point of this product specifies only sections on pairwise overlaps. A point of the limit also specifies how the data in different degrees fit together. It gives sections on the members of the cover, paths between their restrictions on pairwise overlaps, homotopies between paths on triple overlaps, and higher coherences. These choices must respect all face and degeneracy maps. For line bundles the condition on triple overlaps says precisely that the triangle above commutes.

Why is $|C_\bullet|\simeq S$? We can compute the geometric realization objectwise. Fix $u\colon T\to U$ and write $B$ for the fiber of $A(T)\to y(U)(T)$ over $u$. A point of $B$ is a factorization through some $U_i$, including a homotopy from the composite to $u$. Since pullbacks of animae preserve colimits, we can take the fiber of $C_\bullet(T)$ in each degree before passing to the realization.

This gives a simplicial anima with $B^{n+1}$ in degree $n$. If $B$ is empty, so is the realization. If $B$ is nonempty, choose a point of $B$. Inserting that point at the start of every tuple gives a contraction of the realization. Thus $|C_\bullet|(T)$ is the union of the components of $y(U)(T)$ consisting of maps that factor through some $U_i$. This is precisely $S(T)$.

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

For an open cover, the intersection of two open sets is their fiber product over the ambient space. More generally, suppose a family $U_i\to U$ generates the covering sieve $S$ and that the fiber products $U_i\times_U U_j$ exist for all pairs of indices, including $i=j$. Write $p_1,p_2$ for the two projections. A family of sections $s_i\in F(U_i)$ is compatible if for every pair $i,j$,
$$
p_1^*s_i=p_2^*s_j\in F(U_i\times_U U_j).
$$

Compatible families correspond bijectively to natural transformations $S\to F$, as shown in the supplement. The two parallel maps below send $(s_i)$ to $(p_1^*s_i)_{i,j}$ and $(p_2^*s_j)_{i,j}$, respectively. The sheaf condition for $S$ says exactly that $\mathrm{res}$ is their [[equalizer]].

![A compatible family factors uniquely through the restriction map](#fig-1)
*Here $T$ is any set. If $p_1^*\sigma=p_2^*\sigma$, there is a unique $s$ with $\mathrm{res}\circ s=\sigma$.*

When $T$ is a one-point set, $\sigma$ picks out a family of local sections. If the two parallel maps agree on this family, the sections are compatible and the dashed map picks out the unique global section that restricts to them.

**Regular functions on the spectrum of the integers.** Since $3-2=1$, no prime ideal contains both $2$ and $3$. The [[principal-open|principal opens]] $D(2)$ and $D(3)$ therefore cover $\operatorname{Spec}\mathbb Z$. Their intersection is $D(6)$.

![Rings of regular functions on two principal opens and their intersection](#fig-2)
*Restriction to $D(6)$ embeds the rings of regular functions on $D(2)$ and $D(3)$ into $\mathbb Z[1/6]$.*

For example, $1/2$ on $D(2)$ and $1/3$ on $D(3)$ differ by $1/6$ on the overlap, so they cannot glue. Which pairs of fractions do glue? For integers $a,b$ and nonnegative integers $m,n$, compatibility means
$$
\frac{a}{2^m}=\frac{b}{3^n}
\quad\Longleftrightarrow\quad 3^n a=2^m b.
$$
Since $2^m$ and $3^n$ are coprime, $2^m$ divides $a$. Both fractions therefore equal the same integer, which is the desired global section.

**Bounded continuous functions.** Suppose we also require the continuous functions in the opening example to be bounded. Compatible functions still glue over a finite open cover, since we can choose a single bound on their absolute values.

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

Can we compute colimits objectwise as well? On the discrete two-point space $X=\{a,b\}$, the terminal sheaf has one section on each open set. Forming the coproduct of two copies of this sheaf objectwise gives a presheaf $P$ with value $\{0,1\}$ on every open set and identity restriction maps.

In particular, $P(\varnothing)$ has two elements. The empty cover of the empty set admits just one family of local sections, the empty family. The sheaf condition therefore requires the anima of sections over the empty set to be contractible, so $P$ fails this condition. If we choose $0$ on $\{a\}$ and $1$ on $\{b\}$, the two sections still differ when restricted to the empty set. They are incompatible in $P$.

The [[sheafification]] $L(P)$ still has two sections on each of $\{a\}$ and $\{b\}$. Now there is only one section over the empty set, so any two choices agree on the overlap. We can choose the values at $a$ and $b$ independently. This gives four sections in $L(P)(X)$, whereas $P(X)$ has only the two constant choices. For every open set $U$, the sections in $L(P)(U)$ are all functions from $U$ to $\{0,1\}$.

In the table, $|P(U)|$ and $|L(P)(U)|$ count the sections over $U$ before and after sheafification, respectively. The counts are the same for the two singletons, so we show only $\{a\}$.
$$
\begin{array}{c|ccc}
 U & \varnothing & \{a\} & X\\ \hline
 |P(U)| & 2 & 2 & 2\\
 |L(P)(U)| & 1 & 2 & 4
\end{array}
$$

In general, write $\mathcal P=\mathcal P(\mathcal C)$ and $\mathcal S=\operatorname{Shv}_\tau(\mathcal C)$. Since sheafification $L_\tau$ is left adjoint to the inclusion $\mathcal S\hookrightarrow\mathcal P$, we have
$$
\operatorname*{colim}^{\mathcal S}_{\alpha} F_\alpha
\simeq L_\tau\bigl(\operatorname*{colim}^{\mathcal P}_{\alpha} F_\alpha\bigr).
$$
Sheafification also preserves finite limits. Thus $\mathcal S$ is an [[infinity-topos|$\infty$-topos]].

**Local lifts for sheaves of sets.** A morphism $\varphi\colon F\to G$ of sheaves of sets is an epimorphism if and only if every section of $G$ lifts locally to $F$. In other words, for every $s\in G(U)$ there are a covering family $(u_i\colon U_i\to U)$ and sections $t_i\in F(U_i)$ such that
$$
\varphi_{U_i}(t_i)=u_i^*s.
$$
Every epimorphism of sheaves of sets is effective. To glue the lifts, we still need them to agree on overlaps. For an open cover this means
$$
t_i|_{U_i\cap U_j}=t_j|_{U_i\cap U_j}.
$$
Can we always choose compatible lifts?

For example, take $X=\mathbb C^\times$ with its usual analytic topology. Let $\mathcal O_X$ be the sheaf of holomorphic functions and $\mathcal O_X^\times$ the sheaf of nowhere vanishing holomorphic functions. Every section of $\mathcal O_X^\times$ admits a holomorphic logarithm near each point of its domain. Dividing this logarithm by $2\pi i$ gives a local lift, so the exponential map
$$
p\colon\mathcal O_X\longrightarrow\mathcal O_X^\times,
\qquad h\longmapsto e^{2\pi i h}
$$
is an epimorphism of sheaves. If we could choose compatible local lifts of the coordinate function $z$, they would glue to a holomorphic function $h$ on $X$ satisfying $e^{2\pi i h(z)}=z$.

Consider this equation along the positively oriented unit circle $\gamma(t)=e^{2\pi it}$ for $0\leq t\leq 1$. Write $q\colon\mathbb C\to\mathbb C^\times$ for the covering map $w\mapsto e^{2\pi iw}$, so $p(h)=q\circ h$. If $h$ existed, the following diagram would commute.

![If a global lift h existed, the composite of h with the path around the unit circle would be a loop.](#fig-lift)
*Since $\gamma(0)=\gamma(1)$, the path $h\circ\gamma$ shown by the dashed map would have equal endpoints.*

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

Why do affine test schemes suffice to determine morphisms of schemes? Let $X$ and $Y$ be schemes and let $\eta\colon X(-)\to Y(-)$ be a natural transformation of their functors of points on affine schemes. Given a test scheme $T$ and a point $x\in X(T)$, choose an affine open cover $T=\bigcup_i T_i$ and set
$$
y_i=\eta_{T_i}(x|_{T_i})\in Y(T_i).
$$
The intersection $T_i\cap T_j$ need not be affine. For any affine open $W$ in this intersection, naturality gives
$$
y_i|_W=\eta_W(x|_W)=y_j|_W.
$$
Such $W$ cover the intersection, so $y_i$ and $y_j$ agree on it. The $y_i$ therefore glue uniquely to a point $y\in Y(T)$. Passing to a common affine open refinement shows that $y$ is independent of the cover. For a morphism $T'\to T$, use an affine open cover of each inverse image of $T_i$. The same calculation gives naturality.

This extends $\eta$ uniquely to all test schemes. By the Yoneda lemma, it comes from a unique morphism $X\to Y$. The same extension works for algebraic spaces, whose morphisms are natural transformations of their functors of points by definition. Thus the functor of points embeds each category fully faithfully into the category of fpqc sheaves on affine schemes.

**Nisnevich descent.** Let $S$ be a quasi-compact, quasi-separated scheme and let $F$ be a Nisnevich sheaf of animae on smooth $S$-schemes of finite presentation. In the [[distinguished-square|Nisnevich square]] on the left, $j$ is an open immersion, $p$ is étale and $W=U\times_X V$. Applying $F$ gives the pullback square on the right.

![A Nisnevich square and the pullback square of sections](#fig-nisnevich)
*On the left, $p$ induces an isomorphism over the reduced closed complement of $U$ in $X$. On the right all maps are restrictions.*

A section over $X$ thus amounts to sections over $U$ and $V$ together with a path between their restrictions to $W$.

## Supplements

### The exponential map and the winding number

On $X=\mathbb C^\times$, let $\mathcal O_X$ and $\mathcal O_X^\times$ denote the sheaves of holomorphic functions and nowhere vanishing holomorphic functions, respectively. The covering map $q\colon\mathbb C\to\mathbb C^\times$, $q(w)=e^{2\pi iw}$, induces the sheaf morphism $p(h)=q\circ h$. Nowhere vanishing holomorphic functions lift locally, and the kernel of $p$ consists of locally constant integer-valued functions. This gives a short exact sequence
$$
0\longrightarrow\underline{\mathbb Z}\longrightarrow
\mathcal O_X\xrightarrow{p}\mathcal O_X^\times\longrightarrow 1.
$$
For $u\in\mathcal O_X^\times(X)$, the difference of two local lifts on their overlap is a locally constant integer-valued function. These differences represent the image $\delta(u)\in H^1(X,\underline{\mathbb Z})$ under the connecting homomorphism. This class vanishes exactly when $u$ has a global lift.

Evaluation on the homology class of the positively oriented unit circle $\gamma(t)=e^{2\pi it}$, $0\leq t\leq 1$, identifies $H^1(X,\underline{\mathbb Z})$ with $\mathbb Z$. For a lift $a$ of $u\circ\gamma$ through $q$, our sign convention assigns the integer $a(1)-a(0)$ to $\delta(u)$. This is the winding number of $u\circ\gamma$ about the origin. For the coordinate function $z$ we can take $a(t)=t$, so $\delta(z)=1$.

### Why do equalities on pairwise overlaps suffice for sheaves of sets?

Let $F$ be a presheaf of sets on a classical category and let $u_i\colon U_i\to U$ generate a covering sieve $S$. Assume all fiber products $U_i\times_U U_j$ exist, including those for $i=j$. Write $p_1,p_2$ for their projections. Suppose the sections $s_i\in F(U_i)$ satisfy
$$
p_1^*s_i=p_2^*s_j
$$
for every pair of indices.

Each morphism $u\colon W\to U$ in $S$ admits a factorization $u=u_i\circ a$ with $a\colon W\to U_i$. Pulling $s_i$ back along $a$ gives a section $a^*s_i$ over $W$. Could another factorization $u=u_j\circ b$ with $b\colon W\to U_j$ give a different section?

![Two factorizations of a morphism determine a unique map to the fiber product](#fig-overlap)
*The maps $a$ and $b$ satisfy $u_i\circ a=u_j\circ b=u$. The dashed map is the unique map to the fiber product that they determine.*

Pulling the equality on the overlap back along the dashed map $(a,b)$ gives $a^*s_i=b^*s_j$. Thus $s_u=a^*s_i$ is independent of the factorization. For $v\colon W'\to W$, using $a\circ v$ to factor $u\circ v$ gives $s_{u\circ v}=v^*s_u$. This defines a natural transformation $S\to F$.

Conversely, evaluating a natural transformation $S\to F$ on the maps $U_i\to U$ gives sections $s_i$. Pulling $s_i$ and $s_j$ back along the respective projections gives the same section, namely the value of the transformation on $U_i\times_U U_j\to U$.

These constructions are inverse. Thus specifying compatible sections on the members of the cover is equivalent to giving a natural transformation $S\to F$ on the whole sieve.

## Uses in the book

### GB2H

Let $S$ be a quasi-compact, quasi-separated scheme. By the Brown–Gersten criterion, a presheaf of animae on smooth $S$-schemes of finite presentation is a Nisnevich sheaf if and only if its value on the empty scheme is contractible and it takes every Nisnevich distinguished square to a pullback.

### G2RX

Let $S$ be a quasi-compact, quasi-separated scheme. Consider a Nisnevich square of smooth $S$-schemes of finite presentation, with covering family $U\to X$, $V\to X$ and overlap $W=U\times_X V$. Write $y$ for the Yoneda embedding and form the pushout in presheaves
$$
P=y(U)\amalg_{y(W)}y(V).
$$
The Brown–Gersten criterion and the universal property of this pushout give, for every Nisnevich sheaf $F$ of animae,
$$
F(X)\simeq F(U)\times_{F(W)}F(V)\simeq\operatorname{Map}(P,F).
$$
Thus $P\to y(X)$ is a Nisnevich local equivalence. Since motivic localization preserves pushouts, the original square becomes a pushout in motivic spaces.

# 图源 / Figure sources

```tikz fig-restrict
\begin{tikzcd}[row sep=1.3em,column sep=1.45em]
& h \ar[dl,mapsto] \ar[dr,mapsto] & \\
f=h|_U \ar[dr,mapsto] & & g=h|_V \ar[dl,mapsto]\\
& h|_{U\cap V} &
\end{tikzcd}
```

```tikz fig-triple
\begin{tikzcd}[column sep=2em,row sep=2em]
{} & L_j \arrow[dr,"\varphi_{jk}"] & {}\\
 L_i \arrow[ur,"\varphi_{ij}"] \arrow[rr,"\varphi_{ik}"'] && L_k
\end{tikzcd}
```

```tikz fig-extension
\begin{tikzcd}[column sep=3.5em,row sep=2em]
S \arrow[r,hook,"\iota"] \arrow[dr,"\sigma"'] & y(U) \arrow[d,dashed,"{\widetilde s}",draw=teal!65!black,text=teal!65!black]\\
{} & F
\end{tikzcd}
```

```tikz fig-cech
\begin{tikzcd}[row sep=1.65em, column sep=1.7em]
 C_2\arrow[r,shift left=1.2ex]\arrow[r]\arrow[r,shift right=1.2ex]\arrow[d,equal] & C_1\arrow[r,shift left=0.65ex]\arrow[r,shift right=0.65ex]\arrow[d,equal] & C_0 \arrow[r]\arrow[d,equal] & y(U)\arrow[d,equal]\\
 A\times_{y(U)} A\times_{y(U)} A\arrow[r,shift left=1.2ex]\arrow[r]\arrow[r,shift right=1.2ex] & A\times_{y(U)} A\arrow[r,shift left=0.65ex]\arrow[r,shift right=0.65ex] & A \arrow[r] & y(U)
\end{tikzcd}
```

```tikz fig-lift
\begin{tikzcd}[row sep=1.8em,column sep=3.7em]
 & \mathbb C\arrow[d,"q"]\\
 {[0,1]}\arrow[r,"\gamma"']\arrow[ur,dashed,"{h\circ\gamma}",draw=teal!65!black,text=teal!65!black] & \mathbb C^\times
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

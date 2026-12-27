+++
order = 11
catalog_order = 349
related = ["colimit", "equalizer", "cokernel", "pushout"]
aliases = ["余等子"]
keywords = ["右等子", "homotopy coequalizer"]
tags = ["GZGM"]
use_order = { GZGM = 32 }

[[references]]
author = "The Stacks Project Authors"
title = "Limits and colimits"
url = "https://stacks.math.columbia.edu/tag/002P"
lang = "en"
locators = [{locator = "Lemma 4.14.12 (002P)"}]

[[references]]
author = "The Stacks Project Authors"
title = "Algebraic spaces and equivalence relations"
url = "https://stacks.math.columbia.edu/tag/02WW"
lang = "en"
locators = [{locator = "Theorem 65.10.5 (02WW)"}]

[[references]]
author = "The Stacks Project Authors"
title = "Algebraic spaces in the étale topology"
url = "https://stacks.math.columbia.edu/tag/076M"
lang = "en"
locators = [{locator = "Proof of Lemma 80.12.1 (076M)"}]
+++

# 余等化子

给定两个函数 $f,g\colon X\to Y$。要使它们在取商后相等，$Y$ 中哪些元素一定要认作同一个元素？

设 $X=\{a,b,c\}$，$Y=\{0,1,2,3\}$。考虑下面两个函数。
$$
\begin{array}{c|ccc}
x&a&b&c\\ \hline
f(x)&0&1&2\\
g(x)&0&2&3
\end{array}
$$
由 $b$ 这一列可知，取商时要把 $1$ 和 $2$ 认作同一个元素。由 $c$ 这一列还要把 $2$ 和 $3$ 认作同一个元素。这样，$1,2,3$ 就归入同一类。至于 $a$ 这一列，两个值都是 $0$，无需再作认同。

只作上述认同，得到两类 $\{0\}$ 和 $\{1,2,3\}$。一般地，取由所有 $f(x)\sim g(x)$ 生成的等价关系，所得的商集 $Y/{\sim}$ 就是 $f,g$ 在集合范畴中的**余等化子**。

表中 $a$ 这一列没有改变商集。如果把相等的要求换成给每个 $x$ 指定一条连接两个像的路径，$a$ 这一列还能省去吗？

## 定义

设 $f,g\colon X\rightrightarrows Y$ 是范畴 $\mathcal C$ 中的一对平行态射。若由这两个态射组成的图表有[[colimit|余极限]]，就称这个余极限为 $f,g$ 的**余等化子**，记作 $Q=\operatorname{coeq}(f,g)$。余极限余锥给出典范态射 $q\colon Y\to Q$ 和同伦 $\theta\colon qf\simeq qg$。

## 等价刻画

设 $Q$ 是范畴 $\mathcal C$ 的对象，给定 $q\colon Y\to Q$ 和同伦 $\theta\colon qf\simeq qg$。怎样判定它们给出了 $f,g$ 的余等化子？

![平行态射 f 和 g 从 X 到 Y，实线 q 从 Y 到 Q。虚线从 Q 到 T，和 q 复合给出 h。](#fig-1)
*给定 $h\colon Y\to T$ 和同伦 $\beta\colon hf\simeq hg$。要使分解 $h\simeq\bar hq$ 与 $\beta$ 相容，就得让 $\bar h\theta$ 在这个分解下对应于 $\beta$。*

记 $M_Z=\operatorname{Map}_{\mathcal C}(Z,T)$。$(Q,q,\theta)$ 给出余等化子，当且仅当对每个对象 $T$，由 $q,\theta$ 诱导的下列映射是等价。
$$
M_Q\xrightarrow{\sim}M_Y\times_{M_X\times M_X}M_X.
$$
这里沿 $(f^*,g^*)$ 和 $M_X$ 的对角线作拉回。右边在 $h\in M_Y$ 上方的纤维是从 $hf$ 到 $hg$ 的路径生象。因此，$Q$ 是余等化子，恰好是说对每个 $T$ 和每对 $(h,\beta)$，图中所有相容的分解组成可缩生象。

## 例子

**经典范畴.** 此时映射生象都是静止的。只有 $hf=hg$ 时才有从 $hf$ 到 $hg$ 的路径，且此时所有这样的路径组成可缩生象。于是每个满足 $hf=hg$ 的 $h$ 都有唯一的分解 $h=\bar hq$。若 $aq=bq$，则 $a,b$ 给出了同一态射的两种分解，故 $a=b$。所以 $q$ 是满态射。

回到开头的集合，$hf=hg$ 正是说 $h$ 在每个等价类上取同一个值，因而经由商集唯一地分解。

**生象中的余等化子.** 把开头的集合看成[[static-anima|静止生象]]。在余等化子里，每个 $x$ 都给出一条从 $qf(x)$ 到 $qg(x)$ 的路径。把 $Y$ 的元素画成顶点，把这些路径画成边，就得到下图。

![在顶点 0 处有一条标记为 a 的环路。另三个顶点由边 b 和 c 依次连接。](#fig-graph)
*三条边分别对应表中的三列。两个等价类在图中对应两个路径分支。*

从这张图映到生象 $T$，只需选定四个顶点的像，再为每条边指定连接相应两点的路径。这正是从余等化子映到 $T$ 所需的数据。

开头没有改变商集的 $a$ 这一列，现在给出了一个圆周。另一分支是两条首尾相接的线段，可以缩到一点。于是
$$
\operatorname{coeq}_{\mathsf{An}}(f,g)\simeq S^1\sqcup *.
$$

**仿射概形的商.** 设 $k$ 是域。[[multiplicative-group|乘法群]] $\mathbb G_m$ 在仿射直线 $\mathbb A^1_k$ 上作伸缩。对交换 $k$-代数 $R$，作用映射与投影在 $R$-点上分别为
$$
a(u,t)=ut,\qquad p_2(u,t)=t,\qquad u\in R^\times,\ t\in R.
$$
在 $k$ 上的[[affine-scheme|仿射概形]]范畴中求 $a,p_2$ 的余等化子，等价于在交换 $k$-代数中求反向的两个环同态的[[equalizer|等化子]]。

![上排是伸缩与投影，以及仿射直线到 Spec k 的结构态射。下排是方向相反的坐标环同态。](#fig-scaling)
*$a^*$ 把 $t$ 送到 $ut$，$p_2^*$ 把 $t$ 送到 $t$。*

因此，$p\in k[t]$ 属于等化子，当且仅当下式在 $k[u^{\pm1},t]$ 中成立。
$$
p(ut)=p(t).
$$
若 $p(t)=\sum c_dt^d$，比较两边 $u^d$ 的系数就得到 $c_dt^d=0$（$d>0$）。因此只有常数多项式满足这个条件，余等化子为 $\operatorname{Spec}k$。尽管伸缩不能把非零点变成原点，它们在仿射商中的像却相同。

只在 $k$-点上检验这个等式可能看不出限制。例如 $k=\mathbb F_2$ 时，$k^\times$ 只有 $1$，于是每个多项式在 $k$-点上都满足等式。

**经典范畴中的小余极限.** 设 $I$ 是经典小范畴，$\mathcal C$ 是有小余积和余等化子的经典范畴。给定图表 $D\colon I\to\mathcal C$。先取余积 $B=\coprod_iD_i$，记典范态射为 $\iota_i\colon D_i\to B$。对每条 $u\colon i\to j$，有两种从 $D_i$ 映到 $B$ 的办法。把它们分别合起来，得到
$$
\begin{aligned}
s,t&\colon\coprod_{u\colon i\to j} D_i\rightrightarrows B,\\
s_u&=\iota_i,\qquad t_u=\iota_jD(u).
\end{aligned}
$$
给定 $h\colon B\to T$，则
$$
hs=ht\quad\Longleftrightarrow\quad
h\iota_i=h\iota_jD(u)\quad(u\colon i\to j).
$$
右边正是各个 $h\iota_i$ 组成余锥的条件。因此图表 $D$ 的余极限就是 $\operatorname{coeq}(s,t)$。

## 性质

**沿折叠映射作推出.** 设 $X\sqcup X$ 存在。把两份 $X$ 分别沿 $f,g$ 映到 $Y$。若沿折叠映射 $\nabla_X=[\mathrm{id}_X,\mathrm{id}_X]$ 的[[pushout|推出]]存在，所得的 $Q$ 就是 $f,g$ 的余等化子。

![左上角是两份 X 的余积，向右经 f 和 g 到 Y，向下经折叠到 X，右下角为推出。](#fig-2)
*把方块中的同伦分别限制到两份 $X$ 上，就得到 $qf\simeq r$ 和 $qg\simeq r$。*

从这个推出映到 $T$，要给出 $h\colon Y\to T$、$k\colon X\to T$ 以及 $\operatorname{Map}_{\mathcal C}(X,T)$ 中的两条路径
$$
hf\longrightarrow k\longleftarrow hg.
$$
将第二条路径反向接在第一条之后，便得到从 $hf$ 到 $hg$ 的路径。固定 $h$ 后，$k$ 连同第一条路径的所有选择组成可缩生象。反过来，给定从 $hf$ 到 $hg$ 的路径，可以取 $k=hf$，第一条路径取常值路径，第二条取给定路径的逆。这两个构造在同伦意义下互逆，因而这个推出满足余等化子的泛性质。

**保持与基变换.** [[adjunction|左伴随]]保持余等化子。特别地，若拉回函子有右伴随，它就保持余等化子。

一般的拉回未必有这个性质。以域 $k$ 上的向量空间为例，设
$$
f(t)=(t,0),\quad g(t)=(t,t),\quad p(t,s)=t.
$$
由于 $\operatorname{im}(f-g)=\ker p$ 且 $p$ 为满射，$p$ 是 $f,g$ 的余等化子。把下图上排看作 $k$ 上方的图表，沿 $0\to k$ 拉回。

![上排从 k 经 f 和 g 到 k 的平方，再经 p 到 k。下排依次为零空间、k 和零空间，竖直箭头把零纤维嵌入上排。](#fig-base)
*中间的竖直箭头为 $j(s)=(0,s)$。左右两端的结构态射都是 $\mathrm{id}_k$，它们的零纤维都是零空间。*

下排从 $0$ 到 $k$ 的两个映射相同，余等化子是 $\mathrm{id}_k$。拉回 $p$ 得到的却是 $k\to 0$。

## 关联

在 [[abelian-category|Abel 范畴]]中，$hf=hg$ 等价于 $h(f-g)=0$，故 $\operatorname{coeq}(f,g)$ 是 $f-g$ 的[[cokernel|余核]]。对偶地，$f-g$ 的核就是 $f,g$ 的等化子。

**群胚的商.** 在生象中，即使两条平行态射相同，也要指定同伦。对单点的两个恒等映射取余等化子，得到的正是图中边 $a$ 围成的圆。由于与生象 $Y$ 作积保持余极限，
$$
\operatorname{coeq}_{\mathsf{An}}(\mathrm{id}_Y,\mathrm{id}_Y)
\simeq Y\times S^1.
$$
若把这两个恒等映射看作恒等群胚的两个面映射，取商时还要用到哪些数据？在群胚的脉中，退化映射指定了恒等态射。相应的边在几何实现中退化成点。这里整个脉都是常值单纯生象，因而它的[[geometric-realization-simplicial|几何实现]]是 $Y$。

**平展等价关系.** 设 $R\rightrightarrows U$ 是概形 $U$ 上的平展等价关系。在集合值平展层范畴中对这两个态射取余等化子，就得到代数空间 $U/R$。

等价关系要求对每个测试概形 $T$，从一个给定的 $T$-点到另一个给定的 $T$-点至多有一条箭头。仿射直线上的伸缩作用在原点的稳定子却是整个 $\mathbb G_m$。例如在 $k[u^{\pm1}]$ 上，$1$ 和 $u$ 就给出两条不同的从原点回到原点的箭头。因此这个作用群胚不满足上述要求。

## 书中用法

### GZGM

设 $X=\{a,b,c\}$，$Y=\{0,1,2,3\}$，函数 $f,g\colon X\to Y$ 在 $a,b,c$ 处的取值对依次为 $(0,0),(1,2),(2,3)$。书中先在 $X\sqcup Y$ 中把每个 $x$ 与 $f(x),g(x)$ 粘在一起，得到两类
$$
\{a,0\},\qquad\{b,c,1,2,3\}.
$$
每一类都含有 $Y$ 的元素。只看它们与 $Y$ 的交，就得到直接在 $Y$ 中逐对认同 $f(x)$ 与 $g(x)$ 所得的两类 $\{0\}$ 和 $\{1,2,3\}$。

# coequalizer

Given functions $f,g\colon X\to Y$, which elements of $Y$ must we identify to make $f$ and $g$ agree after passing to the quotient?

For example, take $X=\{a,b,c\}$ and $Y=\{0,1,2,3\}$ and define $f,g$ by the following table.
$$
\begin{array}{c|ccc}
x&a&b&c\\ \hline
f(x)&0&1&2\\
g(x)&0&2&3
\end{array}
$$
The column for $b$ identifies $1$ with $2$, and the column for $c$ identifies $2$ with $3$. By transitivity, $1,2,3$ belong to a single class. Both entries in the column for $a$ are $0$, so that column imposes no new condition.

Making just these identifications gives two classes, $\{0\}$ and $\{1,2,3\}$. In general, let $\sim$ be the equivalence relation generated by the pairs $(f(x),g(x))$. The quotient set $Y/{\sim}$ is the **coequalizer** of $f$ and $g$ in sets.

The column for $a$ makes no difference to the quotient set. Can we still ignore it if, for each $x$, we ask for a path joining the two images instead of requiring them to be equal?

## Definition

Let $f,g\colon X\rightrightarrows Y$ be parallel arrows in a category $\mathcal C$. The **coequalizer** $Q=\operatorname{coeq}(f,g)$ is the [[colimit|colimit]] of this parallel pair, when it exists. The colimit cocone gives a canonical map $q\colon Y\to Q$ and a homotopy $\theta\colon qf\simeq qg$.

## Equivalent characterizations

Given an object $Q$ of $\mathcal C$, a morphism $q\colon Y\to Q$ and a homotopy $\theta\colon qf\simeq qg$, how can we tell whether they exhibit $Q$ as the coequalizer of $f$ and $g$?

![The parallel arrows f and g go from X to Y. The solid arrow q goes from Y to Q. The dashed arrow from Q to T composes with q to give h.](#fig-1)
*Given $h\colon Y\to T$ and a homotopy $\beta\colon hf\simeq hg$, a compatible factorization $h\simeq\bar h q$ must identify $\bar h\theta$ with the specified $\beta$.*

Write $M_Z=\operatorname{Map}_{\mathcal C}(Z,T)$. The triple $(Q,q,\theta)$ is a coequalizer if and only if for every $T$ the following map induced by $q,\theta$ is an equivalence.
$$
M_Q\xrightarrow{\sim}M_Y\times_{M_X\times M_X}M_X.
$$
The pullback uses $(f^*,g^*)$ and the diagonal of $M_X$. Its fiber over $h\in M_Y$ is the anima of paths from $hf$ to $hg$. Thus $Q$ is a coequalizer precisely when, for every $T$ and every pair $(h,\beta)$, the anima of compatible factorizations is contractible.

## Examples

**Ordinary categories.** The mapping animae are static. A path from $hf$ to $hg$ exists precisely when $hf=hg$, and then the anima of paths is contractible. Each such $h$ factors uniquely as $h=\bar hq$. If $aq=bq$, then $a$ and $b$ factor the same map, so $a=b$. Thus $q$ is an epimorphism.

In the example of sets in the introduction, $hf=hg$ means that $h$ is constant on each equivalence class. It therefore factors uniquely through the quotient set.

**A coequalizer of animae.** View the sets in the table as [[static-anima|static animae]]. In the coequalizer each $x$ contributes a path from $qf(x)$ to $qg(x)$. Draw the elements of $Y$ as vertices and the paths as edges.

![There is a loop labeled a at vertex 0. Edges b and c link the other three vertices in succession.](#fig-graph)
*The three edges correspond to the three columns of the table. The two path components correspond to the two equivalence classes.*

To map this graph into an anima $T$, choose the images of the four vertices and a path between the corresponding images for each edge. This is exactly the data of a map from the coequalizer to $T$.

The column for $a$, which left the quotient set unchanged, now contributes a circle. The other component consists of two consecutive segments and contracts to a point. Thus
$$
\operatorname{coeq}_{\mathsf{An}}(f,g)\simeq S^1\sqcup *.
$$

**A quotient of affine schemes.** Let $k$ be a field. The [[multiplicative-group|multiplicative group]] $\mathbb G_m$ acts on the affine line $\mathbb A^1_k$ by scaling. On points with values in a commutative $k$-algebra $R$, the action and projection are
$$
a(u,t)=ut,\qquad p_2(u,t)=t,\qquad u\in R^\times,\ t\in R.
$$
Computing the coequalizer of $a,p_2$ in [[affine-scheme|affine schemes]] over $k$ amounts to taking the [[equalizer|equalizer]] of the induced maps of commutative $k$-algebras.

![The action and projection followed by the structure morphism of the affine line appear above the induced ring homomorphisms in the opposite direction.](#fig-scaling)
*The map $a^*$ sends $t$ to $ut$, while $p_2^*$ sends $t$ to $t$.*

Thus a polynomial $p\in k[t]$ lies in the equalizer if and only if the following identity holds in $k[u^{\pm1},t]$.
$$
p(ut)=p(t).
$$
Write $p(t)=\sum c_dt^d$. For each $d>0$, comparing coefficients of $u^d$ gives $c_dt^d=0$. Only constant polynomials remain, so the coequalizer is $\operatorname{Spec}k$. Scaling cannot take a nonzero point to the origin, yet they have the same image in the affine quotient.

Testing only on $k$-points can miss this restriction. For instance, if $k=\mathbb F_2$, then $1$ is the only unit, so every polynomial satisfies the identity on $k$-points.

**Small colimits in ordinary categories.** Suppose an ordinary category $\mathcal C$ has small coproducts and coequalizers. Given a diagram $D\colon I\to\mathcal C$ indexed by a small ordinary category $I$, form $B=\coprod_i D_i$ with its canonical maps $\iota_i\colon D_i\to B$. Each arrow $u\colon i\to j$ gives two ways to map $D_i$ into $B$. Together they define two parallel arrows
$$
\begin{aligned}
s,t&\colon\coprod_{u\colon i\to j} D_i\rightrightarrows B,\\
s_u&=\iota_i,\qquad t_u=\iota_jD(u).
\end{aligned}
$$
For $h\colon B\to T$, we have
$$
hs=ht\quad\Longleftrightarrow\quad
h\iota_i=h\iota_jD(u)\quad(u\colon i\to j).
$$
The equations on the right say exactly that the maps $h\iota_i$ form a cocone. Thus $\operatorname{coeq}(s,t)$ is the colimit of $D$.

## Properties

**Pushout along the fold map.** Suppose $X\sqcup X$ exists. Map the two copies of $X$ to $Y$ by $f$ and $g$. If the [[pushout|pushout]] along the fold map $\nabla_X=[\mathrm{id}_X,\mathrm{id}_X]$ exists, the resulting object $Q$ is the coequalizer of $f$ and $g$.

![The coproduct of two copies of X maps right to Y by f and g and down to X by the fold map. The pushout sits at the lower right.](#fig-2)
*Restricting the homotopy in the square to the two summands gives $qf\simeq r$ and $qg\simeq r$.*

A map from the pushout to $T$ amounts to maps $h\colon Y\to T$ and $k\colon X\to T$ together with two paths in $\operatorname{Map}_{\mathcal C}(X,T)$,
$$
hf\longrightarrow k\longleftarrow hg.
$$
Follow the first path and then the reverse of the second to get a path from $hf$ to $hg$. For fixed $h$, the choices of $k$ together with the first path form a contractible anima. Conversely, given a path from $hf$ to $hg$, take $k=hf$, use the constant path as the first path and the reverse of the given path as the second. The two constructions are inverse up to homotopy. This proves the universal property of the coequalizer.

**Preservation and base change.** [[adjunction|Left adjoints]] preserve coequalizers. In particular, any pullback functor that admits a right adjoint preserves coequalizers.

Pullback can fail to preserve coequalizers even in vector spaces over a field $k$. Take
$$
f(t)=(t,0),\quad g(t)=(t,t),\quad p(t,s)=t.
$$
Since $p$ is surjective and $\operatorname{im}(f-g)=\ker p$, the map $p$ is the coequalizer of $f$ and $g$. View the top row as a diagram over $k$ and pull it back along $0\to k$.

![The top row consists of f and g from k to the plane followed by p to k. The bottom row consists of the zero fibers and the vertical maps are the inclusions.](#fig-base)
*The middle inclusion is $j(s)=(0,s)$. Both end terms have structure map $\mathrm{id}_k$, with zero fiber $0$.*

The two maps $0\rightrightarrows k$ in the bottom row coincide. Their coequalizer is $\mathrm{id}_k$, whereas the pullback of $p$ is $k\to 0$.

## Connections

In an [[abelian-category|abelian category]], $hf=hg$ means $h(f-g)=0$, so $\operatorname{coeq}(f,g)$ is the [[cokernel|cokernel]] of $f-g$. Dually the kernel of $f-g$ is the equalizer of $f$ and $g$.

**Groupoid quotients.** Even when the two parallel arrows coincide, the choice of homotopy still matters in animae. For a point, the coequalizer of the two identity maps is precisely the circle formed by the edge $a$ in the graph. Since taking the product with an anima $Y$ preserves colimits,
$$
\operatorname{coeq}_{\mathsf{An}}(\mathrm{id}_Y,\mathrm{id}_Y)
\simeq Y\times S^1.
$$
What additional data enter the quotient when these identity maps are the two face maps of the identity groupoid on $Y$? In the nerve, the degeneracy map specifies the identity arrows. The corresponding edges collapse to points in the realization. Here the whole nerve is a constant simplicial anima, so its [[geometric-realization-simplicial|geometric realization]] is $Y$.

**Étale equivalence relations.** Let $R\rightrightarrows U$ be an étale equivalence relation on a scheme $U$. Its coequalizer in étale sheaves of sets is the algebraic space $U/R$.

An equivalence relation allows at most one arrow between any two given $T$-points for every test scheme $T$. Under scaling, the stabilizer of the origin is all of $\mathbb G_m$. For example, over $k[u^{\pm1}]$ the units $1$ and $u$ give distinct arrows from the origin to itself. Thus the action groupoid fails this condition.

## Uses in the book

### GZGM

Take $X=\{a,b,c\}$ and $Y=\{0,1,2,3\}$, with $f,g\colon X\to Y$ taking the pairs of values $(0,0),(1,2),(2,3)$ at $a,b,c$, respectively. The book first identifies each $x$ with both $f(x)$ and $g(x)$ in $X\sqcup Y$. This gives two classes
$$
\{a,0\},\qquad\{b,c,1,2,3\}.
$$
Each class meets $Y$. Intersecting the classes with $Y$ gives $\{0\}$ and $\{1,2,3\}$, exactly the classes obtained by identifying $f(x)$ with $g(x)$ directly in $Y$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=2.8em, row sep=2.3em]
X \arrow[r, shift left=0.75ex, "f"] \arrow[r, shift right=0.75ex, "g"'] & Y \arrow[r, "q"] \arrow[dr, "h"'] & Q \arrow[d, dashed, "\bar{h}"] \\
& & T
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.0em, row sep=2.3em]
X \sqcup X \arrow[r, "{[f,g]}"] \arrow[d, "\nabla_X"'] & Y \arrow[d, "q"] \\
X \arrow[r, "r"'] & Q \arrow[ul, phantom, "\ulcorner", very near start]
\end{tikzcd}
```

```tikz fig-graph
\begin{tikzpicture}[>=Latex,x=1cm,y=1cm,thick]
\draw[red!65!black] (0,0) circle[radius=.83];
\draw[->,red!65!black] (.83,0) arc[start angle=0,end angle=103,radius=.83];
\node[text=red!65!black] at (0,0) {$a$};
\fill[red!65!black] (0,-.83) circle (2pt) node[below=3pt] {$0$};
\draw[teal!65!black] (2,0) -- (6,0);
\draw[->,teal!65!black] (2,0) -- (3.18,0);
\draw[->,teal!65!black] (4,0) -- (5.18,0);
\foreach \i/\x in {1/2,2/4,3/6} \fill[teal!65!black] (\x,0) circle (2pt) node[below=4pt] {$\i$};
\node[above=3pt,text=teal!65!black] at (3,0) {$b$};
\node[above=3pt,text=teal!65!black] at (5,0) {$c$};
\end{tikzpicture}
```

```tikz fig-scaling
\begin{tikzcd}[column sep=3em, row sep=2.4em]
\mathbb G_m\times_k\mathbb A^1_k \arrow[r,shift left=.7ex,"a"] \arrow[r,shift right=.7ex,"p_2"'] & \mathbb A^1_k \arrow[r,"\pi"] & \operatorname{Spec}k \\
k[u^{\pm1},t] & k[t] \arrow[l,shift right=.7ex,"a^*"'] \arrow[l,shift left=.7ex,"p_2^*"] & k \arrow[l,"\pi^*"']
\end{tikzcd}
```

```tikz fig-base
\begin{tikzcd}[column sep=3em,row sep=2.6em]
k \arrow[r,shift left=.75ex,"f"] \arrow[r,shift right=.75ex,"g"'] & k^2 \arrow[r,"p"] & k \\
0 \arrow[u] \arrow[r,shift left=.75ex] \arrow[r,shift right=.75ex] & k \arrow[u,"j"'] \arrow[r] & 0 \arrow[u]
\end{tikzcd}
```

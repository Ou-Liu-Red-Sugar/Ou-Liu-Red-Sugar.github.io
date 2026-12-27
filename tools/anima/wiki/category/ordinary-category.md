+++
order = 45
catalog_order = 126
related = ["category", "enriched-category", "static-object", "nerve-category"]
glossary = ["I:ordinary category"]
aliases = ["1-范畴", "1-category"]
keywords = ["普通范畴", "classical category"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 33, locator = "Facts 2.3.5 and 2.3.6"}]
+++

# 经典范畴

从单点集 $*$ 到二元集 $S=\{0,1\}$ 有两个映射 $p,q$，分别取值 $0,1$。把这两个映射组成的集合看作生象，$p$ 和 $q$ 之间没有路径，$p$ 到自身的路径生象可缩，$q$ 也一样。

一般地，给定集合 $X,Y$，任意两个从 $X$ 到 $Y$ 的映射之间的路径生象或为空，或可缩。换句话说，映射生象的每个连通分支都可缩。在经典范畴里，任意两个对象之间的映射生象都具有这一性质。

## 定义

设 $\mathcal C$ 是[[category|范畴]]。若对任意 $X,Y\in\mathcal C$，映射生象 $\operatorname{Map}_{\mathcal C}(X,Y)$ 都是[[static-anima|静止生象]]，即典范映射

$$
\operatorname{Map}_{\mathcal C}(X,Y)\longrightarrow\pi_0\operatorname{Map}_{\mathcal C}(X,Y)
$$

是等价，则称 $\mathcal C$ 为**经典范畴**，也称 $1$-范畴。

## 等价刻画

在经典范畴中，把每个映射生象换成它的连通分支集，就得到通常的态射集。于是可以用下列资料给出一个经典范畴。

给定一类对象，对每对对象 $X,Y$ 给定集合 $\operatorname{Hom}(X,Y)$。再给定恒等态射 $\operatorname{id}_X\in\operatorname{Hom}(X,X)$ 和复合映射

$$
\begin{aligned}
\operatorname{Hom}(Y,Z)\times\operatorname{Hom}(X,Y)&\longrightarrow\operatorname{Hom}(X,Z),\\
(g,f)&\longmapsto g\circ f.
\end{aligned}
$$

复合须满足结合律和单位律，

$$
\begin{aligned}
(h\circ g)\circ f&=h\circ(g\circ f),\\
\operatorname{id}_Y\circ f&=f=f\circ\operatorname{id}_X.
\end{aligned}
$$

这也就是在乘积幺半范畴 $(\mathsf{Set},\times,*)$ 上给出一个[[enriched-category|充实范畴]]。

## 例子

**交换方块.** 设 $p,q\colon *\to S=\{0,1\}$ 分别选出 $0,1$，$\sigma$ 交换这两个元素。

![上边和下边分别是 p 和 q，右边是置换 σ，左边是恒等映射](#fig-square)
*方块交换，因为 $\sigma\circ p=q$。若把下边改成 $p$，两个复合就不同了。*

一般地，要使方块交换，需给出两个复合之间的同伦。在经典范畴中，两个复合不相等时不存在这样的同伦，相等时所有选择构成可缩生象。因此只需检验一个等式。

**偏序集.** 在 $(\mathbb Z,\le)$ 中，若 $m\le n$，从 $m$ 到 $n$ 恰有一个态射，否则没有。这里每个态射集至多有一个元素，因而任何方块都交换。

**自同构和群胚核.** 映射生象静止，对象还可以有非恒等的自同构吗？上面的 $\sigma$ 就是 $S$ 的一个自同构。它和恒等映射组成群 $G=\operatorname{Aut}(S)\cong\mathbb Z/2\mathbb Z$。

只保留对象 $S$ 和它的自同构，就得到单对象群胚 $\mathbf B G$。这是经典范畴，$\operatorname{Map}_{\mathbf B G}(S,S)$ 是二元集。把这个群胚看作生象 $BG$ 时，这两个自同构恰好代表以 $S$ 为基点的两类环路。

一般地，经典范畴 $\mathcal C$ 中的对象和同构组成它的[[core|群胚核]] $\mathcal C^\simeq$。这是 $1$-截断生象，且

$$
\Omega_X(\mathcal C^\simeq)\simeq\operatorname{Aut}_{\mathcal C}(X).
$$

**单点的商.** 让同一个群 $G$ 作用在单点上。它的作用群胚恰好有一个对象，自同构群是 $G$，因此在生象中取同伦商得到 $BG$。在集合中取商只记轨道，就得到单点。

![从单对象群胚到它的连通分支集，非恒等自同构映为恒等](#fig-1)
*在 $BG$ 中，$\sigma$ 给出非平凡的环路。取 $\pi_0$ 后只剩一个点。*

类似地，设 $k$ 是域，常值群概形 $G_k$ 平凡作用在 $\operatorname{Spec}k$ 上。在概形中取商仍得到 $\operatorname{Spec}k$。在商叠 $BG_k$ 的 $k$-点群胚中，平凡 $G_k$-挠子的自同构群是 $G$。

## 性质

**同伦范畴.** 对任意范畴 $\mathcal C$，保留对象，把同伦的态射认作同一条，就得到经典范畴 $\mathrm h\mathcal C$，称为 $\mathcal C$ 的同伦范畴。

$$
\operatorname{Hom}_{\mathrm h\mathcal C}(X,Y)=\pi_0\operatorname{Map}_{\mathcal C}(X,Y).
$$

注意这里对每个映射生象分别取 $\pi_0$。例如 $\mathrm h(BG)\simeq\mathbf B G$，而 $\pi_0(BG)=*$。

记小经典范畴组成的满子范畴为 $\mathsf{Cat}_{\mathsf{Set}}\subseteq\mathsf{Cat}$。从 $\mathcal C$ 到经典范畴 $\mathcal D$ 的函子把同伦的态射送到相等的态射，因而经由 $\mathrm h\mathcal C$ 分解。

![取同伦范畴从小范畴指向小经典范畴，包含函子方向相反](#fig-2)
*取同伦范畴是包含函子 $\iota$ 的左伴随。*

具体地，沿 $\mathcal C\to\mathrm h\mathcal C$ 预复合给出自然等价

$$
\operatorname{Fun}(\mathrm h\mathcal C,\mathcal D)\xrightarrow{\sim}\operatorname{Fun}(\mathcal C,\iota\mathcal D).
$$

**经典范畴之间的映射生象.** 在 $\mathsf{Cat}_{\mathsf{Set}}$ 中，两个经典范畴之间的映射生象保留函子之间的自然同构。例如从单点范畴到 $\mathbf B G$ 只有一个函子，但它的自然自同构可以取 $G$ 的任一元素作为唯一的分量。因此

$$
\operatorname{Map}_{\mathsf{Cat}_{\mathsf{Set}}}(*,\mathbf B G)\simeq BG.
$$

## 关联

**粘合.** 设 $\{U_i\}$ 是概形 $X$ 的开覆盖。正则函数 $s_i\in\mathcal O_X(U_i)$ 能粘合成 $X$ 上的正则函数，当且仅当

$$
s_i|_{U_i\cap U_j}=s_j|_{U_i\cap U_j}\qquad\text{对所有 }i,j.
$$

这里的取值是集合，交叠处的等式一旦成立，就无需再指定相容数据。对一般的生象值预层，给出下降数据时还要指定两两交叠处的路径，以及这些路径在多重交叠处的高阶相容同伦。

## 补充

### 全忠实嵌入会保持余极限吗？

上面单点的商已经给出了反例。同一个常值图表 $\mathbf B G\to\mathsf{Set}$ 取值为单点，在集合中求余极限得到单点，沿全忠实嵌入 $\mathsf{Set}\hookrightarrow\mathsf{An}$ 再求余极限却得到 $BG$。

再看一个代数的例子。把 Abel 群看作集中在第零次的复形，便得到从 Abel 群范畴到稳定导出范畴 $D(\mathbb Z)$ 的全忠实嵌入。令 $M=\mathbb Z/2\mathbb Z$。在 Abel 群范畴中，图中 $M\xleftarrow{2}M\to 0$ 的推出是乘以 $2$ 的余核，即 $M$。在 $D(\mathbb Z)$ 中，同一图表的推出是乘以 $2$ 的余纤维。

![横向从 M 到 M 乘二，左边从 M 到零，右下角为推出 P](#fig-cofiber)
*图中乘以 $2$ 的映射为零。在 Abel 群中求推出只得到它的余核。*

这个余纤维由复形 $[M\xrightarrow{0}M]$ 表示，两项分别在同调次数 $1,0$。用自由分解 $[\mathbb Z\xrightarrow{2}\mathbb Z]$ 计算[[derived-tensor-product|导出张量积]]，也得到这个复形，

$$
\begin{aligned}
P&\simeq M\otimes^{\mathbf L}_{\mathbb Z} M,\\
H_0(P)&\cong M\otimes_{\mathbb Z}M\cong M,\\
H_1(P)&\cong\operatorname{Tor}^{\mathbb Z}_1(M,M)\cong M.
\end{aligned}
$$

因此，导出范畴中的推出多出了非零的一次同调。

# ordinary category

There are two maps $p,q$ from a singleton $*$ to the set $S=\{0,1\}$, with values $0$ and $1$ respectively. Regard the set of these maps as an anima. There is no path from $p$ to $q$, and the anima of paths from either map to itself is contractible.

For any two maps between the same sets, the anima of paths between them is either empty or contractible. Equivalently, every component of the mapping anima is contractible. An ordinary category is one in which this holds for every pair of objects.

## Definition

A [[category|category]] $\mathcal C$ is an **ordinary category**, or a $1$-category, if each mapping anima $\operatorname{Map}_{\mathcal C}(X,Y)$ is [[static-anima|static]]. This means that for all $X,Y\in\mathcal C$ the canonical map

$$
\operatorname{Map}_{\mathcal C}(X,Y)\longrightarrow\pi_0\operatorname{Map}_{\mathcal C}(X,Y)
$$

is an equivalence.

## Equivalent characterizations

In an ordinary category the set of components of each mapping anima serves as the usual hom-set. This gives the familiar description of an ordinary category in terms of sets.

Specify a class of objects, a set $\operatorname{Hom}(X,Y)$ for each pair of objects, an identity $\operatorname{id}_X\in\operatorname{Hom}(X,X)$ for each object, and composition maps

$$
\begin{aligned}
\operatorname{Hom}(Y,Z)\times\operatorname{Hom}(X,Y)&\longrightarrow\operatorname{Hom}(X,Z),\\
(g,f)&\longmapsto g\circ f.
\end{aligned}
$$

Composition must satisfy the associative and unit laws whenever the indicated composites are defined.

$$
\begin{aligned}
(h\circ g)\circ f&=h\circ(g\circ f),\\
\operatorname{id}_Y\circ f&=f=f\circ\operatorname{id}_X.
\end{aligned}
$$

These are precisely the data and axioms of a [[enriched-category|category enriched]] over the Cartesian monoidal category $(\mathsf{Set},\times,*)$.

## Examples

**A commutative square.** Let $p,q\colon *\to S=\{0,1\}$ pick out $0$ and $1$ respectively, and let $\sigma$ interchange them.

![The maps p and q run across the top and bottom, with the identity on the left and the transposition on the right](#fig-square)
*The square commutes since $\sigma\circ p=q$. Replacing the bottom arrow by $p$ gives two different composites.*

In general, making a square commute requires a homotopy between the two composites. In an ordinary category there is no such homotopy if the composites differ. If they agree, the anima of choices is contractible. It therefore suffices to check equality.

**Posets.** In $(\mathbb Z,\le)$ there is exactly one morphism from $m$ to $n$ if $m\le n$ and none otherwise. Every square commutes because each hom-set has at most one element.

**Automorphisms and the core.** Can an object have nontrivial automorphisms if all mapping animae are static? The transposition $\sigma$ above is one such automorphism of $S$. Together with the identity it forms the group $G=\operatorname{Aut}(S)\cong\mathbb Z/2\mathbb Z$.

Keeping just the object $S$ and its automorphisms gives the one-object groupoid $\mathbf B G$. It is an ordinary category with a two-element hom-set $\operatorname{Map}_{\mathbf B G}(S,S)$. In the corresponding anima $BG$, the two automorphisms represent the two homotopy classes of loops based at $S$.

More generally, the objects and isomorphisms of an ordinary category $\mathcal C$ form its [[core|core]] $\mathcal C^\simeq$. This anima is $1$-truncated, with

$$
\Omega_X(\mathcal C^\simeq)\simeq\operatorname{Aut}_{\mathcal C}(X).
$$

**Quotient of a point.** Let the same group $G$ act on a point. Its action groupoid has one object with automorphism group $G$, so the homotopy quotient in animae is $BG$. The quotient in sets records only the single orbit.

![The nonidentity automorphism maps to the identity on passage to components](#fig-1)
*The loop corresponding to $\sigma$ in $BG$ is nontrivial. Taking $\pi_0$ leaves a single point.*

Likewise, let the constant group scheme $G_k$ over a field $k$ act trivially on $\operatorname{Spec}k$. The quotient in schemes is again $\operatorname{Spec}k$. In the groupoid of $k$-points of the quotient stack $BG_k$, the trivial $G_k$-torsor has automorphism group $G$.

## Properties

**Homotopy category.** For any category $\mathcal C$, keeping the objects and identifying homotopic morphisms gives an ordinary category $\mathrm h\mathcal C$, the homotopy category of $\mathcal C$.

$$
\operatorname{Hom}_{\mathrm h\mathcal C}(X,Y)=\pi_0\operatorname{Map}_{\mathcal C}(X,Y).
$$

Here $\pi_0$ is applied separately to each mapping anima. For instance, $\mathrm h(BG)\simeq\mathbf B G$, whereas $\pi_0(BG)=*$.

Let $\mathsf{Cat}_{\mathsf{Set}}\subseteq\mathsf{Cat}$ denote the full subcategory of small ordinary categories. A functor from $\mathcal C$ to an ordinary category $\mathcal D$ sends homotopic morphisms to equal morphisms and thus factors through $\mathrm h\mathcal C$.

![The homotopy category functor goes from small categories to small ordinary categories and the inclusion goes back](#fig-2)
*The homotopy category functor is left adjoint to the inclusion $\iota$.*

More precisely, precomposition with $\mathcal C\to\mathrm h\mathcal C$ gives a natural equivalence

$$
\operatorname{Fun}(\mathrm h\mathcal C,\mathcal D)\xrightarrow{\sim}\operatorname{Fun}(\mathcal C,\iota\mathcal D).
$$

**Mapping animae between ordinary categories.** The mapping anima in $\mathsf{Cat}_{\mathsf{Set}}$ retains natural isomorphisms between functors. For example, there is only one functor from the terminal category to $\mathbf B G$. Any element of $G$ can serve as the sole component of a natural automorphism of this functor. Hence

$$
\operatorname{Map}_{\mathsf{Cat}_{\mathsf{Set}}}(*,\mathbf B G)\simeq BG.
$$

## Connections

**Gluing.** Let $\{U_i\}$ be an open cover of a scheme $X$. Regular functions $s_i\in\mathcal O_X(U_i)$ glue to a regular function on $X$ if and only if

$$
s_i|_{U_i\cap U_j}=s_j|_{U_i\cap U_j}\qquad\text{for all }i,j.
$$

The structure sheaf takes values in sets, so once the equalities hold no further compatibility data are needed. For a general anima-valued presheaf, descent data include paths on pairwise intersections and higher coherences on multiple intersections.

## Supplements

### Does a fully faithful embedding preserve colimits?

The quotient of a point gives a counterexample. The constant diagram $\mathbf B G\to\mathsf{Set}$ at a singleton has a singleton as its colimit in sets. After the fully faithful inclusion $\mathsf{Set}\hookrightarrow\mathsf{An}$, its colimit is $BG$.

For another example, embed abelian groups fully faithfully in the stable derived category $D(\mathbb Z)$ as complexes concentrated in degree zero. Let $M=\mathbb Z/2\mathbb Z$. In abelian groups the pushout of $M\xleftarrow{2}M\to 0$ is the cokernel of multiplication by $2$, namely $M$. In $D(\mathbb Z)$ the same diagram has the cofiber of multiplication by $2$ as its pushout.

![Pushout P of multiplication by two on M along the map from M to zero](#fig-cofiber)
*Multiplication by $2$ here is zero. The pushout in abelian groups gives just its cokernel.*

In homological degrees $1$ and $0$, the cofiber is represented by $[M\xrightarrow{0}M]$. The free resolution $[\mathbb Z\xrightarrow{2}\mathbb Z]$ gives the same complex when we compute the [[derived-tensor-product|derived tensor product]].

$$
\begin{aligned}
P&\simeq M\otimes^{\mathbf L}_{\mathbb Z} M,\\
H_0(P)&\cong M\otimes_{\mathbb Z}M\cong M,\\
H_1(P)&\cong\operatorname{Tor}^{\mathbb Z}_1(M,M)\cong M.
\end{aligned}
$$

Thus the pushout in the derived category also has nonzero first homology.

# 图源 / Figure sources

```tikz fig-square
\begin{tikzcd}
 {*} \arrow[r,"p"] \arrow[d,"\mathrm{id}"'] & S \arrow[d,"\sigma"]\\
 {*} \arrow[r,"q"'] & S
\end{tikzcd}
```

```tikz fig-1
\begin{tikzpicture}[scale=1.0, >=Stealth]
\draw[rounded corners=6pt, fill=teal!8, draw=teal!65!black, thin] (-1.6,-1.05) rectangle (1.6,1.15);
\fill[teal!65!black] (-0.45,-0.15) circle (2pt) node[left, black, font=\small] {$*$};
\draw[->, thick, teal!65!black] (-0.38,-0.02) .. controls (0.95,0.85) and (0.95,-1.15) .. (-0.38,-0.28);
\node[font=\scriptsize, teal!65!black] at (0.88,-0.15) {$\sigma$};
\node[font=\scriptsize] at (0,0.82) {$B(\mathbb{Z}/2\mathbb{Z})\in\mathsf{An}$};
\draw[-{Stealth[length=4.5pt]Stealth[length=4.5pt]}, thick] (1.85,0) -- node[above, font=\small] {$\pi_0$} (3.15,0);
\draw[rounded corners=6pt, fill=white, draw=red!62!black, thin] (3.4,-1.05) rectangle (6.2,1.15);
\fill[red!62!black] (4.8,-0.15) circle (2pt) node[below=3pt, black, font=\scriptsize] {$\operatorname{Aut}(*)=\{1\}$};
\node[font=\scriptsize] at (4.8,0.82) {$*\in\mathsf{Set}$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=4.0em]
\mathsf{Cat} \arrow[r, shift left=0.9ex, "\mathrm{h}"] & \mathsf{Cat}_{\mathsf{Set}} \arrow[l, hook', shift left=0.9ex, "\iota"]
\end{tikzcd}
```

```tikz fig-cofiber
\begin{tikzcd}
M\arrow[r,"2"]\arrow[d] & M\arrow[d]\\
0\arrow[r] & P
\end{tikzcd}
```

+++
order = 34
catalog_order = 78
related = ["category", "natural-transformation", "orthogonality-and-lifting", "algebraic-functor", "diagram", "yoneda-lemma"]
glossary = ["I:functor"]
tags = ["GGWT", "GRJX"]
keywords = ["反变函子", "协变函子", "函子范畴", "保守函子", "contravariant functor", "covariant functor", "functor category", "conservative functor"]

[[references]]
title = "Yet another introduction to ∞-categories"
author = "Rune Haugseng"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [
  { page = 32, locator = "§2.3" },
  { page = 43, locator = "Corollary 2.7.6" },
]
+++

# 函子

交换环 $R$ 的可逆元组成单位群 $R^\times$。给定保幺环同态 $\varphi\colon R\to S$，它能否限制为群同态 $R^\times\to S^\times$？若 $u\in R^\times$，则
$$
\varphi(u)\varphi(u^{-1})=\varphi(1_R)=1_S.
$$
所以 $\varphi(u)$ 仍可逆。由于 $\varphi$ 保持乘法，限制后就得到群同态。先复合再限制，和先限制再复合，所得的群同态相同。恒等同态限制后仍是恒等同态。这样就得到了从交换环范畴到交换群范畴的函子。

## 定义

取足够大的宇宙，使所讨论的范畴都属于 $\mathsf{Cat}$。从[[category|范畴]] $\mathcal C$ 到 $\mathcal D$ 的**函子**是 $\mathsf{Cat}$ 中的态射 $F\colon\mathcal C\to\mathcal D$。它把对象 $X$ 送到 $F(X)$，对每对对象 $X,Y$ 给出映射
$$
F_{X,Y}\colon\operatorname{Map}_{\mathcal C}(X,Y)
\longrightarrow\operatorname{Map}_{\mathcal D}(F(X),F(Y)).
$$

这些映射保持恒等态射和复合，并带有相应的高阶相容数据。例如，给定交换三角形 $\sigma\colon[2]\to\mathcal C$，把它与 $F$ 复合，就得到右图。

![左边是以 f、g、h 为边的三角形，右边是以它们在 F 下的像为边的三角形。两边都有指定的填充。](#fig-1)
*左图中的 $\sigma$ 给出同伦 $h\simeq g\circ f$，右图中的 $F\circ\sigma$ 给出同伦 $F(h)\simeq F(g)\circ F(f)$。*

这里的 $F$ 也称为协变函子。从 $\mathcal C$ 到 $\mathcal D$ 的**反变函子**是函子 $\mathcal C^{\mathrm{op}}\to\mathcal D$，因而把 $X\to Y$ 送到 $F(Y)\to F(X)$。

## 例子

**经典范畴.** 当 $\mathcal C,\mathcal D$ 都是经典范畴时，映射生象是静止的。此时同伦存在就意味着两条态射相等，高阶相容性无需另作选择。对象和态射的指派只需满足下列等式。
$$
F(\operatorname{id}_X)=\operatorname{id}_{F(X)},\qquad F(g\circ f)=F(g)\circ F(f).
$$

**乘法群.** 开头的函子记作 $\mathbb G_m\colon\mathsf{CRing}\to\mathsf{Ab}$。取底层集合后，它由 Laurent 多项式环表出。环同态把 $t$ 映到可逆元，也就确定了 $t^{-1}$ 的像。
$$
\operatorname{Hom}_{\mathsf{CRing}}(\mathbb Z[t,t^{-1}],R)\cong R^\times.
$$

**非零的零因子.** 对每个交换环 $R$，记
$$
D(R)\coloneqq\{x\in R\setminus\{0\}\mid\exists\,y\in R\setminus\{0\},\;xy=0\}.
$$
这个指派无法给出协变函子，也无法给出反变函子。取域 $k$ 和商同态 $k[x,y]/(xy)\to k[x]$（$y\mapsto 0$）。左边的 $x$ 是非零的零因子，右边是整环，故 $D(k[x])=\varnothing$。协变函子必须把这个商同态送到一个从非空集到空集的函数，但这样的函数并不存在。若改为反变，考虑 $\mathbb Z\to\mathbb Z/4\mathbb Z$。由于 $\overline{2}\in D(\mathbb Z/4\mathbb Z)$ 而 $D(\mathbb Z)=\varnothing$，仍然得把非空集映到空集。

## 性质

**函子保持等价.** 若 $g$ 是 $f$ 的同伦逆，把 $F$ 作用在 $g\circ f\simeq\operatorname{id}_X$ 和 $f\circ g\simeq\operatorname{id}_Y$ 上，即得 $F(g)$ 是 $F(f)$ 的同伦逆。

**保守函子.** 反过来，若 $F(f)$ 是等价就能推出 $f$ 是等价，则称 $F$ 保守。例如常值函子 $[1]\to[0]$ 把不可逆的 $0\to1$ 送到恒等态射，因而不保守。

**全忠实函子是保守的.** 设 $F$ 全忠实，且 $F(f)\colon F(X)\to F(Y)$ 可逆。对映射生象的等价取 $\pi_0$，即得同伦范畴中态射集之间的双射。在这个双射下，$F(f)$ 的逆对应于 $\mathrm h\mathcal C$ 中的态射 $g\colon Y\to X$。由于 $gf$ 和 $fg$ 的像都是恒等态射，由双射的单射性可知这两条复合也都是恒等态射。所以 $f$ 在 $\mathcal C$ 中可逆。若 $F$ 同时本质满，它就是范畴等价。

**函子范畴.** 从 $\mathcal C$ 到 $\mathcal D$ 的函子及其[[natural-transformation|自然变换]]组成函子范畴。让函子随参数 $T$ 中的对象和态射变化，等价于给出定义在乘积范畴上的函子。
$$
\operatorname{Fun}(T,\operatorname{Fun}(\mathcal C,\mathcal D))
\simeq\operatorname{Fun}(T\times\mathcal C,\mathcal D).
$$
取 $T=[1]$，可见从 $F$ 到 $G$ 的自然变换由函子 $[1]\times\mathcal C\to\mathcal D$ 给出，两端分别指定为 $F,G$。在 $\mathsf{Cat}$ 的映射生象中，函子之间的路径只对应自然等价。也就是说，要对函子范畴取[[core|群胚核]]。
$$
\operatorname{Fun}(\mathcal C,\mathcal D)^\simeq\simeq\operatorname{Map}_{\mathsf{Cat}}(\mathcal C,\mathcal D).
$$

## 关联

**图表与点函子.** 取一个小范畴 $I$，函子 $I\to\mathcal C$ 就是 $\mathcal C$ 中形如 $I$ 的图表，可以讨论它的极限与余极限。对概形 $X$，点函子把交换环 $R$ 送到 $X(R)$。若 $X$ 是群概形，每个 $X(R)$ 还带有群结构，环同态诱导的映射都是群同态。

**生象值预层.** 生象值预层是函子 $\mathcal C^{\mathrm{op}}\to\mathsf{An}$。例如，设 $\mathcal C$ 是拓扑空间的开集范畴。若预层满足层条件，则对全空间的任一开覆盖，给出一个整体截面，等价于给出各个局部截面、它们在两两交叠处的同伦，以及这些同伦在更高重交叠处的相容资料。

# functor

The units of a commutative ring $R$ form a group $R^\times$. Does a unital ring map $\varphi\colon R\to S$ restrict to a group homomorphism $R^\times\to S^\times$? For $u\in R^\times$ we have
$$
\varphi(u)\varphi(u^{-1})=\varphi(1_R)=1_S.
$$
Thus $\varphi(u)$ is a unit. Since $\varphi$ preserves multiplication, its restriction is a group homomorphism. Restriction commutes with composition and sends identity maps to identity maps. This gives a functor from commutative rings to abelian groups.

## Definition

Choose a universe large enough for the categories under discussion to be objects of $\mathsf{Cat}$. A **functor** from a [[category|category]] $\mathcal C$ to $\mathcal D$ is a morphism $F\colon\mathcal C\to\mathcal D$ in $\mathsf{Cat}$. It sends each object $X$ to $F(X)$ and induces a map for each pair $X,Y$,
$$
F_{X,Y}\colon\operatorname{Map}_{\mathcal C}(X,Y)
\longrightarrow\operatorname{Map}_{\mathcal D}(F(X),F(Y)).
$$

These maps preserve identities and composition with all higher coherences. For instance, composing the commutative triangle $\sigma\colon[2]\to\mathcal C$ with $F$ gives the triangle on the right.

![The triangle with edges f, g, h and its image under F both carry specified fillings.](#fig-1)
*The filling $\sigma$ gives a homotopy $h\simeq g\circ f$. Its image $F\circ\sigma$ gives a homotopy $F(h)\simeq F(g)\circ F(f)$.*

Such an $F$ is also called covariant. A **contravariant functor** from $\mathcal C$ to $\mathcal D$ is a functor $\mathcal C^{\mathrm{op}}\to\mathcal D$, so it sends $X\to Y$ to $F(Y)\to F(X)$.

## Examples

**Ordinary categories.** If both categories are ordinary, mapping animae are discrete. A homotopy between parallel maps then amounts to equality, with no further choices of coherence data. The assignments on objects and morphisms need only satisfy
$$
F(\operatorname{id}_X)=\operatorname{id}_{F(X)},\qquad F(g\circ f)=F(g)\circ F(f).
$$

**The multiplicative group.** Write $\mathbb G_m\colon\mathsf{CRing}\to\mathsf{Ab}$ for the functor above. Its underlying set-valued functor is represented by the Laurent polynomial ring. The image of $t$ must be a unit and determines that of $t^{-1}$.
$$
\operatorname{Hom}_{\mathsf{CRing}}(\mathbb Z[t,t^{-1}],R)\cong R^\times.
$$

**Nonzero zero divisors.** For each commutative ring $R$ put
$$
D(R)\coloneqq\{x\in R\setminus\{0\}\mid\exists\,y\in R\setminus\{0\},\;xy=0\}.
$$
This assignment cannot be made into a functor of either variance. For a field $k$, consider the quotient $k[x,y]/(xy)\to k[x]$ with $y\mapsto 0$. The element $x$ on the left is a nonzero zero divisor, but $D(k[x])=\varnothing$ since $k[x]$ is a domain. A covariant functor would have to assign to this quotient map a function from a nonempty set to the empty set. No such function exists. For a contravariant functor, the quotient $\mathbb Z\to\mathbb Z/4\mathbb Z$ creates the same problem since $\overline{2}\in D(\mathbb Z/4\mathbb Z)$ but $D(\mathbb Z)=\varnothing$.

## Properties

**Functors preserve equivalences.** If $g$ is a homotopy inverse of $f$, applying $F$ to $g\circ f\simeq\operatorname{id}_X$ and $f\circ g\simeq\operatorname{id}_Y$ makes $F(g)$ a homotopy inverse of $F(f)$.

**Conservative functors.** A functor $F$ is conservative if $f$ is an equivalence whenever $F(f)$ is. For instance, the constant functor $[1]\to[0]$ sends the noninvertible $0\to1$ to an identity and is therefore not conservative.

**Fully faithful functors are conservative.** Suppose $F$ is fully faithful and $F(f)\colon F(X)\to F(Y)$ is invertible. Applying $\pi_0$ to the equivalences of mapping animae gives bijections on morphism sets in the homotopy categories. Fullness lifts the inverse of $F(f)$ to a morphism $g\colon Y\to X$ in $\mathrm h\mathcal C$. Since the two composites map to identities, faithfulness of $\mathrm h F$ implies that $gf$ and $fg$ are identities in $\mathrm h\mathcal C$. Thus $f$ is invertible. If $F$ is also essentially surjective, it is an equivalence of categories.

**Functor categories.** Functors from $\mathcal C$ to $\mathcal D$ and their [[natural-transformation|natural transformations]] form a functor category. A family of functors parametrized by a category $T$ amounts to a single functor on a product category.
$$
\operatorname{Fun}(T,\operatorname{Fun}(\mathcal C,\mathcal D))
\simeq\operatorname{Fun}(T\times\mathcal C,\mathcal D).
$$
Taking $T=[1]$ describes a natural transformation from $F$ to $G$ as a functor $[1]\times\mathcal C\to\mathcal D$ with endpoints identified with $F$ and $G$. Paths between functors in the mapping anima of $\mathsf{Cat}$ correspond to natural equivalences. Thus the mapping anima is the [[core|core]] of the functor category.
$$
\operatorname{Fun}(\mathcal C,\mathcal D)^\simeq\simeq\operatorname{Map}_{\mathsf{Cat}}(\mathcal C,\mathcal D).
$$

## Connections

**Diagrams and functors of points.** For a small category $I$, a functor $I\to\mathcal C$ is a diagram of shape $I$ in $\mathcal C$, for which we can ask about limits and colimits. The functor of points of a scheme $X$ sends a commutative ring $R$ to $X(R)$. For a group scheme, each $X(R)$ is a group and the induced maps are group homomorphisms.

**Anima-valued presheaves.** An anima-valued presheaf is a functor $\mathcal C^{\mathrm{op}}\to\mathsf{An}$. For example, take $\mathcal C$ to be the category of opens of a topological space. For a sheaf and an open cover of the whole space, giving a global section amounts to giving local sections, homotopies on pairwise overlaps, and coherent higher homotopies on multiple overlaps.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[>=Latex, every node/.style={font=\small}]
  \draw[rounded corners=6pt, fill=teal!8, draw=teal!65!black, line width=0.6pt] (-0.5,-0.55) rectangle (3.1,2.25);
  \node[teal!65!black] at (0.05,1.9) {$\mathcal C$};
  \fill[teal!65!black, opacity=0.14] (0.2,0.1) -- (1.3,1.55) -- (2.4,0.1) -- cycle;
  \node (X) at (0.2,0.05) {$X$};
  \node (Y) at (1.3,1.65) {$Y$};
  \node (Z) at (2.4,0.05) {$Z$};
  \draw[->, line width=0.55pt] (X) -- node[above left, inner sep=1.5pt] {$f$} (Y);
  \draw[->, line width=0.55pt] (Y) -- node[above right, inner sep=1.5pt] {$g$} (Z);
  \draw[->, line width=0.55pt] (X) -- node[below, inner sep=2pt] {$h$} (Z);
  \node[teal!65!black] at (1.3,0.62) {$\sigma$};

  \draw[->, teal!65!black, line width=0.9pt] (3.35,0.85) -- node[above, inner sep=2.5pt] {$F$} (4.45,0.85);

  \draw[rounded corners=6pt, fill=teal!8, draw=teal!65!black, line width=0.6pt] (4.7,-0.55) rectangle (9.1,2.25);
  \node[teal!65!black] at (5.25,1.9) {$\mathcal D$};
  \fill[teal!65!black, opacity=0.14] (5.5,0.1) -- (6.9,1.55) -- (8.3,0.1) -- cycle;
  \node (FX) at (5.5,0.05) {$F(X)$};
  \node (FY) at (6.9,1.65) {$F(Y)$};
  \node (FZ) at (8.3,0.05) {$F(Z)$};
  \draw[->, line width=0.55pt] (FX) -- node[above left, inner sep=1.5pt] {$F(f)$} (FY);
  \draw[->, line width=0.55pt] (FY) -- node[above right, inner sep=1.5pt] {$F(g)$} (FZ);
  \draw[->, line width=0.55pt] (FX) -- node[below, inner sep=2pt] {$F(h)$} (FZ);
  \node[teal!65!black] at (6.9,0.62) {$F\circ\sigma$};
\end{tikzpicture}
```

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
  { page = 32, locator = "Facts 2.3.1, 2.3.2 and 2.3.4" },
  { page = 41, locator = "Theorem 2.7.1" },
  { page = 43, locator = "Corollary 2.7.6" },
]
+++

# 函子

交换环 $R$ 的可逆元组成单位群 $R^\times$。若把每个交换环换成它的单位群，保幺环同态 $\varphi\colon R\to S$ 也能相应地给出群同态吗？对 $u\in R^\times$，有
$$
\varphi(u)\varphi(u^{-1})=\varphi(1_R)=1_S.
$$
所以 $\varphi(u)$ 仍可逆。由于 $\varphi$ 保持乘法，它限制为群同态 $\varphi^\times\colon R^\times\to S^\times$。再给定一个环同态 $\psi\colon S\to T$。无论是先复合再限制，还是先限制再复合，结果都相同。恒等同态也保留下来。
$$
\begin{aligned}
(\psi\circ\varphi)^\times&=\psi^\times\circ\varphi^\times,\\
(\operatorname{id}_R)^\times&=\operatorname{id}_{R^\times}.
\end{aligned}
$$
这样，把 $R$ 送到 $R^\times$，把 $\varphi$ 送到 $\varphi^\times$，就得到了从交换环范畴到交换群范畴的函子。

## 定义

从[[category|范畴]] $\mathcal C$ 到 $\mathcal D$ 的**函子**是范畴 $\mathsf{Cat}$ 中的态射 $F\colon\mathcal C\to\mathcal D$。这里取足够大的宇宙，使 $\mathcal C,\mathcal D$ 都是 $\mathsf{Cat}$ 的对象。函子 $F$ 把对象 $X$ 送到 $F(X)$，对任意两个对象 $X,Y$ 诱导映射
$$
F_{X,Y}\colon\operatorname{Map}_{\mathcal C}(X,Y)
\longrightarrow\operatorname{Map}_{\mathcal D}(F(X),F(Y)).
$$

函子保持恒等态射和复合。在一般范畴中，函子还要保留指定复合时给出的同伦。例如，给定交换三角形 $\sigma\colon[2]\to\mathcal C$，把它与 $F$ 复合，就得到右图中的三角形。

![左边是以 f、g、h 为边的三角形，右边是以它们在 F 下的像为边的三角形。两边都有指定的填充。](#fig-1)
*左图中的 $\sigma$ 给出同伦 $h\simeq g\circ f$，右图中的 $F\circ\sigma$ 给出同伦 $F(h)\simeq F(g)\circ F(f)$。*

同样，$F$ 还把多次复合所涉及的高阶相容同伦一起送到 $\mathcal D$ 中。

上面的 $F$ 也称为**协变函子**。从 $\mathcal C$ 到 $\mathcal D$ 的**反变函子**是函子 $F\colon\mathcal C^{\mathrm{op}}\to\mathcal D$，它把 $\mathcal C$ 中的态射 $X\to Y$ 送到 $F(Y)\to F(X)$。

## 例子

**经典范畴.** 当 $\mathcal C,\mathcal D$ 都是经典范畴时，映射生象是静止的。此时同伦存在就意味着两条态射相等，高阶相容性无需另作选择。对象和态射的指派只需满足下列等式。
$$
F(\operatorname{id}_X)=\operatorname{id}_{F(X)},\qquad F(g\circ f)=F(g)\circ F(f).
$$

**乘法群.** 开头的函子记作 $\mathbb G_m\colon\mathsf{CRing}\to\mathsf{Ab}$。取各个单位群的底层集合，所得函子由 Laurent 多项式环表出。事实上，给定可逆元 $u\in R^\times$，令 $t\mapsto u$，$t^{-1}\mapsto u^{-1}$，就唯一确定了一个环同态。因此有自然双射
$$
\begin{aligned}
\operatorname{Hom}_{\mathsf{CRing}}(\mathbb Z[t,t^{-1}],R)
&\xrightarrow{\sim} R^\times,\\
x&\longmapsto x(t).
\end{aligned}
$$
这个双射之所以自然，是因为对每个环同态 $\varphi\colon R\to S$ 都有 $(\varphi\circ x)(t)=\varphi^\times(x(t))$。

**非零的零因子.** 把可逆元换成非零的零因子，所得的集合能否也组成函子？记
$$
D(R)\coloneqq\{x\in R\setminus\{0\}\mid\exists\,y\in R\setminus\{0\},\;xy=0\}.
$$
考虑两个商同态
$$
\mathbb Z\xrightarrow{p}\mathbb Z/4\mathbb Z
\xrightarrow{q}\mathbb Z/2\mathbb Z.
$$
两端都是整环，中间的环中却有 $\overline 2\ne0$ 且 $\overline 2^2=0$。因此
$$
\begin{aligned}
D(\mathbb Z)&=D(\mathbb Z/2\mathbb Z)=\varnothing,\\
D(\mathbb Z/4\mathbb Z)&=\{\overline 2\}.
\end{aligned}
$$
若 $D$ 是协变函子，$D(q)$ 就要把非空集映到空集。若 $D$ 是反变函子，$D(p)$ 也得如此。这样的函数不存在，所以这两种方向都行不通。

## 性质

**函子保持等价.** 若 $g\colon Y\to X$ 是 $f\colon X\to Y$ 的同伦逆，$F$ 将两条逆律的同伦送到
$$
\begin{aligned}
F(g)\circ F(f)&\simeq\operatorname{id}_{F(X)},\\
F(f)\circ F(g)&\simeq\operatorname{id}_{F(Y)}.
\end{aligned}
$$
因此 $F(g)$ 是 $F(f)$ 的同伦逆。

**保守函子.** 反过来，若对每条态射 $f$，由 $F(f)$ 是等价就能推出 $f$ 是等价，则称 $F$ 为**保守函子**。例如，常值函子 $[1]\to[0]$ 把不可逆的态射 $0\to1$ 送到恒等态射，因而不保守。

**全忠实函子是保守的.** 若 $F$ 全忠实，即每个 $F_{X,Y}$ 都是等价，则取 $\pi_0$ 得到双射
$$
\operatorname{Hom}_{\mathrm h\mathcal C}(X,Y)
\longrightarrow
\operatorname{Hom}_{\mathrm h\mathcal D}(F(X),F(Y)).
$$
设 $f\colon X\to Y$，且 $F(f)$ 可逆。由对象对 $(Y,X)$ 处的满射性，可以在同伦范畴 $\mathrm h\mathcal C$ 中找到态射 $g\colon Y\to X$，其像是 $[F(f)]$ 的逆。于是 $g[f]$ 和 $[f]g$ 的像都是恒等态射。由 $(X,X)$ 和 $(Y,Y)$ 处的单射性，这两条复合本身也都是恒等态射。故 $[f]$ 在 $\mathrm h\mathcal C$ 中可逆，也就是说，$f$ 在 $\mathcal C$ 中是等价。

**范畴等价.** 函子是范畴等价，当且仅当它既全忠实又本质满。这里，本质满是指 $\mathcal D$ 的每个对象都等价于某个 $F(X)$。

**函子范畴.** 以从 $\mathcal C$ 到 $\mathcal D$ 的函子为对象，以[[natural-transformation|自然变换]]为态射，得到函子范畴 $\operatorname{Fun}(\mathcal C,\mathcal D)$。以范畴 $T$ 为参数给出一族这样的函子，相当于给出定义在乘积范畴上的函子。
$$
\operatorname{Fun}(T,\operatorname{Fun}(\mathcal C,\mathcal D))
\simeq\operatorname{Fun}(T\times\mathcal C,\mathcal D).
$$
取 $T=[1]$。给出自然变换 $\eta\colon F\Rightarrow G$，就相当于给出函子 $[1]\times\mathcal C\to\mathcal D$，并把它在两端的限制分别与 $F,G$ 等同。

把态射 $f\colon X\to Y$ 看作函子 $[1]\to\mathcal C$，沿 $\operatorname{id}_{[1]}\times f$ 限制上述函子，就得到下图。

![方块上边是 F(f)，下边是 G(f)，两侧由自然变换在 X 和 Y 处的分量给出。](#fig-natural)
*方块中的同伦 $\eta_f$ 比较 $G(f)\circ\eta_X$ 和 $\eta_Y\circ F(f)$。各个方块来自同一个函子，因而这些同伦也与复合相容。*

自然变换未必可逆。例如，从一点范畴 $[0]$ 到 $[1]$ 的两个函子分别选出 $0$ 和 $1$。态射 $0\to1$ 给出了二者之间的自然变换，但它们之间没有自然等价。

在 $\mathsf{Cat}$ 的映射生象中，函子之间的路径只对应自然等价。因此，从函子范畴得到映射生象要取[[core|群胚核]]。
$$
\operatorname{Fun}(\mathcal C,\mathcal D)^\simeq\simeq\operatorname{Map}_{\mathsf{Cat}}(\mathcal C,\mathcal D).
$$

## 关联

**图表.** 给定小范畴 $I$，函子 $I\to\mathcal C$ 就是 $\mathcal C$ 中形如 $I$ 的[[diagram|图表]]，可以讨论它的极限和余极限。定义中的交换三角形就是 $I=[2]$ 的例子。

**点函子.** 概形 $X$ 的点函子把交换环 $R$ 送到 $X(R)=\operatorname{Hom}(\operatorname{Spec}R,X)$。环同态 $\varphi\colon R\to S$ 通过预复合给出映射
$$
\begin{aligned}
X(R)&\longrightarrow X(S),\\
x&\longmapsto x\circ\operatorname{Spec}\varphi.
\end{aligned}
$$
若 $X$ 是 $\operatorname{Spec}\mathbb Z$ 上的群概形，这些映射就是群同态。开头的乘法群 $\mathbb G_m$ 满足 $\mathbb G_m(R)=R^\times$。

**生象值预层.** 从 $\mathcal C$ 到 $\mathsf{An}$ 的反变函子 $P$ 称为生象值预层。设 $\mathcal C$ 是拓扑空间 $X$ 的开集范畴，则每个包含 $V\subseteq U$ 都给出限制映射 $P(U)\to P(V)$。

若预层 $P$ 还是层，且 $X=U\cup V$，下面的方块就是[[cartesian-square|拉回方块]]，其中 $\rho_W$ 表示限制到 $W$。

![整体截面分别限制到 U 和 V，再限制到交集。](#fig-sheaf)
*给出一个整体截面，相当于在 $U,V$ 上各给一个截面，并在 $U\cap V$ 上给出两个限制之间的同伦。*

对一般的开覆盖，还要给出这些同伦在三重交叠处的相容同伦，以及更高重交叠处的相容数据。

# functor

The units of a commutative ring $R$ form a group $R^\times$. If we replace each ring by its group of units, does a unital ring map $\varphi\colon R\to S$ also give us a group homomorphism? For $u\in R^\times$ we have
$$
\varphi(u)\varphi(u^{-1})=\varphi(1_R)=1_S.
$$
Thus $\varphi(u)$ is a unit. Since $\varphi$ preserves multiplication, it restricts to a group homomorphism $\varphi^\times\colon R^\times\to S^\times$. Given another ring map $\psi\colon S\to T$, we can compose before or after restricting to units. Restriction also preserves identities.
$$
\begin{aligned}
(\psi\circ\varphi)^\times&=\psi^\times\circ\varphi^\times,\\
(\operatorname{id}_R)^\times&=\operatorname{id}_{R^\times}.
\end{aligned}
$$
Sending $R$ to $R^\times$ and $\varphi$ to $\varphi^\times$ therefore defines a functor from commutative rings to abelian groups.

## Definition

A **functor** from a [[category|category]] $\mathcal C$ to $\mathcal D$ is a morphism $F\colon\mathcal C\to\mathcal D$ in $\mathsf{Cat}$. Here we choose a universe large enough for both categories to be objects of $\mathsf{Cat}$. The functor $F$ sends each object $X$ to $F(X)$ and induces a map for each pair of objects $X,Y$,
$$
F_{X,Y}\colon\operatorname{Map}_{\mathcal C}(X,Y)
\longrightarrow\operatorname{Map}_{\mathcal D}(F(X),F(Y)).
$$

A functor preserves identities and composition. In a general category it also preserves the specified homotopies witnessing composition. For instance, composing the commutative triangle $\sigma\colon[2]\to\mathcal C$ with $F$ gives the triangle on the right.

![The triangle with edges f, g, h and its image under F both carry specified fillings.](#fig-1)
*The filling $\sigma$ gives a homotopy $h\simeq g\circ f$. Its image $F\circ\sigma$ gives a homotopy $F(h)\simeq F(g)\circ F(f)$.*

Similarly, $F$ carries the higher coherences for iterated composition to $\mathcal D$.

Such a functor $F$ is also called **covariant**. A **contravariant functor** from $\mathcal C$ to $\mathcal D$ is a functor $F\colon\mathcal C^{\mathrm{op}}\to\mathcal D$. It sends a morphism $X\to Y$ in $\mathcal C$ to $F(Y)\to F(X)$.

## Examples

**Ordinary categories.** If both categories are ordinary, mapping animae are static. A homotopy between parallel maps then amounts to equality, with no further choices of coherence data. The assignments on objects and morphisms need only satisfy
$$
F(\operatorname{id}_X)=\operatorname{id}_{F(X)},\qquad F(g\circ f)=F(g)\circ F(f).
$$

**The multiplicative group.** Write $\mathbb G_m\colon\mathsf{CRing}\to\mathsf{Ab}$ for the functor in the introduction. Its underlying set-valued functor is represented by the Laurent polynomial ring. Indeed, for each unit $u\in R^\times$, sending $t$ to $u$ and $t^{-1}$ to $u^{-1}$ determines a unique ring map. We obtain a natural bijection
$$
\begin{aligned}
\operatorname{Hom}_{\mathsf{CRing}}(\mathbb Z[t,t^{-1}],R)
&\xrightarrow{\sim} R^\times,\\
x&\longmapsto x(t).
\end{aligned}
$$
Naturality follows from $(\varphi\circ x)(t)=\varphi^\times(x(t))$ for every ring map $\varphi\colon R\to S$.

**Nonzero zero divisors.** If we replace units by nonzero zero divisors, can the resulting sets also form a functor? Write
$$
D(R)\coloneqq\{x\in R\setminus\{0\}\mid\exists\,y\in R\setminus\{0\},\;xy=0\}.
$$
Consider the quotient maps
$$
\mathbb Z\xrightarrow{p}\mathbb Z/4\mathbb Z
\xrightarrow{q}\mathbb Z/2\mathbb Z.
$$
The rings at both ends are domains. In the middle ring, $\overline 2\ne0$ but $\overline 2^2=0$. Thus
$$
\begin{aligned}
D(\mathbb Z)&=D(\mathbb Z/2\mathbb Z)=\varnothing,\\
D(\mathbb Z/4\mathbb Z)&=\{\overline 2\}.
\end{aligned}
$$
If $D$ were covariant, $D(q)$ would have to be a function from a nonempty set to the empty set. If $D$ were contravariant, $D(p)$ would have to be such a function. No such function exists, so neither choice of variance works.

## Properties

**Functors preserve equivalences.** If $g\colon Y\to X$ is a homotopy inverse of $f\colon X\to Y$, applying $F$ to the homotopies witnessing the two inverse laws gives
$$
\begin{aligned}
F(g)\circ F(f)&\simeq\operatorname{id}_{F(X)},\\
F(f)\circ F(g)&\simeq\operatorname{id}_{F(Y)}.
\end{aligned}
$$
Thus $F(g)$ is a homotopy inverse of $F(f)$.

**Conservative functors.** A functor $F$ is **conservative** if $f$ is an equivalence whenever $F(f)$ is. For instance, the constant functor $[1]\to[0]$ sends the noninvertible $0\to1$ to an identity and is therefore not conservative.

**Fully faithful functors are conservative.** If $F$ is fully faithful, each $F_{X,Y}$ is an equivalence. Applying $\pi_0$ gives a bijection
$$
\operatorname{Hom}_{\mathrm h\mathcal C}(X,Y)
\longrightarrow
\operatorname{Hom}_{\mathrm h\mathcal D}(F(X),F(Y)).
$$
Let $f\colon X\to Y$ and suppose $F(f)$ is invertible. By surjectivity for $(Y,X)$, we can lift the inverse of $[F(f)]$ to a morphism $g\colon Y\to X$ in the homotopy category $\mathrm h\mathcal C$. Both $g[f]$ and $[f]g$ map to identities. By injectivity for $(X,X)$ and $(Y,Y)$, both composites are themselves identities. Thus $[f]$ is invertible in $\mathrm h\mathcal C$, so $f$ is an equivalence in $\mathcal C$.

**Equivalences of categories.** A functor is an equivalence if and only if it is fully faithful and essentially surjective. Here essential surjectivity means that every object of $\mathcal D$ is equivalent to some $F(X)$.

**Functor categories.** The category $\operatorname{Fun}(\mathcal C,\mathcal D)$ has functors from $\mathcal C$ to $\mathcal D$ as objects and [[natural-transformation|natural transformations]] as morphisms. A family of such functors parametrized by a category $T$ amounts to a single functor on a product category.
$$
\operatorname{Fun}(T,\operatorname{Fun}(\mathcal C,\mathcal D))
\simeq\operatorname{Fun}(T\times\mathcal C,\mathcal D).
$$
Take $T=[1]$. Giving a natural transformation $\eta\colon F\Rightarrow G$ amounts to giving a functor $[1]\times\mathcal C\to\mathcal D$ together with identifications of its restrictions at the two endpoints with $F$ and $G$.

View $f\colon X\to Y$ as a functor $[1]\to\mathcal C$. Restricting along $\operatorname{id}_{[1]}\times f$ gives the square below.

![The horizontal arrows are F(f) and G(f). The vertical arrows are the components of the natural transformation at X and Y.](#fig-natural)
*The homotopy $\eta_f$ compares $G(f)\circ\eta_X$ and $\eta_Y\circ F(f)$. Since the squares come from one functor, these homotopies are compatible with composition.*

A natural transformation need not be invertible. For example, the two functors from the terminal category $[0]$ to $[1]$ pick out $0$ and $1$. The arrow $0\to1$ defines a natural transformation between them, but there is no natural equivalence between them.

Paths between functors in the mapping anima of $\mathsf{Cat}$ correspond to natural equivalences. Thus the mapping anima is the [[core|core]] of the functor category.
$$
\operatorname{Fun}(\mathcal C,\mathcal D)^\simeq\simeq\operatorname{Map}_{\mathsf{Cat}}(\mathcal C,\mathcal D).
$$

## Connections

**Diagrams.** For a small category $I$, a functor $I\to\mathcal C$ is a [[diagram|diagram]] of shape $I$ in $\mathcal C$, for which we can ask about limits and colimits. The commutative triangle in the definition is an example with $I=[2]$.

**Functors of points.** The functor of points of a scheme $X$ sends a commutative ring $R$ to $X(R)=\operatorname{Hom}(\operatorname{Spec}R,X)$. A ring map $\varphi\colon R\to S$ induces the following map by precomposition.
$$
\begin{aligned}
X(R)&\longrightarrow X(S),\\
x&\longmapsto x\circ\operatorname{Spec}\varphi.
\end{aligned}
$$
If $X$ is a group scheme over $\operatorname{Spec}\mathbb Z$, these maps are group homomorphisms. For the multiplicative group in the introduction, $\mathbb G_m(R)=R^\times$.

**Anima-valued presheaves.** An anima-valued presheaf is a contravariant functor $P$ from $\mathcal C$ to $\mathsf{An}$. When $\mathcal C$ is the category of open subsets of a topological space $X$, each inclusion $V\subseteq U$ induces a restriction map $P(U)\to P(V)$.

If $P$ is a sheaf and $X=U\cup V$, the following square is a [[cartesian-square|pullback]]. Here $\rho_W$ denotes restriction to $W$.

![Global sections restrict to U and V and then to their intersection.](#fig-sheaf)
*Giving a global section amounts to giving sections over $U$ and $V$ and a homotopy between their restrictions to $U\cap V$.*

For a general open cover, we also need homotopies witnessing compatibility on triple overlaps and higher coherences on multiple overlaps.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[>=Latex, every node/.style={font=\large,inner sep=1.8pt}]
  \draw[rounded corners=6pt, fill=teal!8, draw=teal!65!black, line width=0.6pt] (-0.5,-0.64) rectangle (3.1,2.32);
  \node[teal!65!black] at (0.05,1.9) {$\mathcal C$};
  \fill[teal!65!black, opacity=0.14] (0.2,0.1) -- (1.3,1.55) -- (2.4,0.1) -- cycle;
  \node (X) at (0.2,0.05) {$X$};
  \node (Y) at (1.3,1.65) {$Y$};
  \node (Z) at (2.4,0.05) {$Z$};
  \draw[->, line width=0.72pt] (X) -- node[above left, inner sep=1.5pt] {$f$} (Y);
  \draw[->, line width=0.72pt] (Y) -- node[above right, inner sep=1.5pt] {$g$} (Z);
  \draw[->, line width=0.72pt] (X) -- node[below, inner sep=2pt] {$h$} (Z);
  \node[teal!65!black] at (1.3,0.62) {$\sigma$};

  \draw[->, teal!65!black, line width=0.9pt] (3.35,0.85) -- node[above, inner sep=2.5pt] {$F$} (4.45,0.85);

  \draw[rounded corners=6pt, fill=teal!8, draw=teal!65!black, line width=0.6pt] (4.7,-0.64) rectangle (9.1,2.32);
  \node[teal!65!black] at (5.25,1.9) {$\mathcal D$};
  \fill[teal!65!black, opacity=0.14] (5.5,0.1) -- (6.9,1.55) -- (8.3,0.1) -- cycle;
  \node (FX) at (5.5,0.05) {$F(X)$};
  \node (FY) at (6.9,1.65) {$F(Y)$};
  \node (FZ) at (8.3,0.05) {$F(Z)$};
  \draw[->, line width=0.72pt] (FX) -- node[above left, inner sep=1.5pt] {$F(f)$} (FY);
  \draw[->, line width=0.72pt] (FY) -- node[above right, inner sep=1.5pt] {$F(g)$} (FZ);
  \draw[->, line width=0.72pt] (FX) -- node[below, inner sep=2pt] {$F(h)$} (FZ);
  \node[teal!65!black] at (6.9,0.62) {$F\circ\sigma$};
\end{tikzpicture}
```

```tikz fig-natural
\begin{tikzcd}[column sep=3.5em,row sep=2.4em]
F(X)\arrow[r,"{F(f)}"]\arrow[d,"\eta_X"']\arrow[dr,phantom,"\eta_f" description]&F(Y)\arrow[d,"\eta_Y"]\\
G(X)\arrow[r,"{G(f)}"'] &G(Y)
\end{tikzcd}
```

```tikz fig-sheaf
\begin{tikzcd}[column sep=3.5em,row sep=2.3em]
P(X)\arrow[r,"\rho_U"]\arrow[d,"\rho_V"']\arrow[dr,phantom,"\lrcorner",very near start]\arrow[dr,phantom,"\simeq" description]&P(U)\arrow[d,"{\rho_{U\cap V}}"]\\
P(V)\arrow[r,"{\rho_{U\cap V}}"'] &P(U\cap V)
\end{tikzcd}
```

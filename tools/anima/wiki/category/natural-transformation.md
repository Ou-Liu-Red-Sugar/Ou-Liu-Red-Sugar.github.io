+++
order = 43
catalog_order = 116
related = ["functor", "homotopy-coherent", "yoneda-lemma", "presheaf", "ordinary-category"]
glossary = ["I:natural transformation"]
keywords = ["自然等价", "自然同构", "natural equivalence", "natural isomorphism", "双对偶", "double dual"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 32, locator = "Fact 2.3.4"}, {page = 33, locator = "Facts 2.3.5 and 2.3.6"}, {page = 100, locator = "Corollary 5.5.10"}]
+++

# 自然变换

设 $V$ 是域 $k$ 上的向量空间。给定 $v\in V$，把每个线性泛函 $\lambda\colon V\to k$ 送到它在 $v$ 处的值，得到的线性映射定义在哪个空间上？

现在变化的是 $\lambda$，所以这个映射定义在对偶空间 $V^\vee$ 上，因而是双对偶 $V^{\vee\vee}$ 中的元素。让 $v$ 也变化，就得到求值映射

$$
\begin{aligned}
\eta_V\colon V&\longrightarrow V^{\vee\vee},\\
v&\longmapsto(\lambda\mapsto\lambda(v)).
\end{aligned}
$$

给定线性映射 $f\colon V\to W$，可以先将 $v$ 送到双对偶，也可以先把它映到 $W$。两种次序在 $W^{\vee\vee}$ 中给出同一个元素吗？

![求值映射把 V、W 分别送到各自的双对偶，竖箭头是 f 及其双对偶。](#fig-dual)
*要比较右下角的两个线性泛函，可以让它们作用在同一个 $\mu\in W^\vee$ 上。*

由于 $f^\vee(\mu)=\mu\circ f$，有

$$
\begin{aligned}
f^{\vee\vee}(\eta_V(v))(\mu)
&=\eta_V(v)(\mu\circ f)\\
&=\mu(f(v))=\eta_W(f(v))(\mu).
\end{aligned}
$$

这个方块对每个 $f$ 都交换。我们称这一族求值映射为从恒等函子到双对偶函子的**自然变换**。在一般范畴里，还要给出使每个方块交换的同伦，并说明它们怎样与复合相容。

## 定义

设 $F,G\colon\mathcal C\to\mathcal D$ 是两个[[functor|函子]]，记 $[1]=\{0\to1\}$。从 $F$ 到 $G$ 的**自然变换** $\eta\colon F\Rightarrow G$ 是函子

$$
H\colon[1]\times\mathcal C\longrightarrow\mathcal D
$$

连同两端的等同 $H(0,-)\simeq F$ 和 $H(1,-)\simeq G$。

## 等价刻画

固定 $X\in\mathcal C$，函子 $H(-,X)$ 就给出自然变换在 $X$ 处的**分量** $\eta_X\colon F(X)\to G(X)$。把态射 $f\colon X\to Y$ 看作函子 $[1]\to\mathcal C$，沿 $\mathrm{id}_{[1]}\times f$ 限制 $H$，就得到自然性方块。

![η 在 X 和 Y 处的分量与 F(f)、G(f) 组成带指定同伦的方块。](#fig-1)
*方块包含同伦 $\eta_f\colon G(f)\eta_X\simeq\eta_Y F(f)$。所有方块来自同一个 $H$，因而也给出了同伦与各次复合的相容性。*

若先固定第一个变量，就得到 $F$ 和 $G$。由函子范畴的泛性质，

$$
\begin{aligned}
&\operatorname{Fun}([1]\times\mathcal C,\mathcal D)\\
&\qquad\simeq\operatorname{Fun}([1],\operatorname{Fun}(\mathcal C,\mathcal D)).
\end{aligned}
$$

因此，给出 $\eta$ 也就是在 $\operatorname{Fun}(\mathcal C,\mathcal D)$ 中给出一条从 $F$ 到 $G$ 的态射。

## 例子

**经典范畴.** 若 $\mathcal D$ 是经典范畴，映射生象是静止的。只需给出各个分量，并对每个 $f\colon X\to Y$ 验证等式

$$
G(f)\eta_X=\eta_Y F(f).
$$

**双对偶.** 开头的求值映射总是自然的。它是否总是同构？任取 $v\ne0$，把 $v$ 扩充成一组基，就能找到 $\lambda$ 使 $\lambda(v)=1$，所以 $\eta_V$ 总是单射。若 $V$ 有有限基 $(e_i)$，记对偶基为 $(e_i^\vee)$，则逆映射为

$$
\Phi\longmapsto\sum_i\Phi(e_i^\vee)e_i.
$$

再取 $V=\bigoplus_{n\ge0}k$，于是 $V^\vee=\prod_{n\ge0}k$。在 $V^\vee$ 上取线性泛函 $\Phi$，使它在所有只有有限项非零的序列上取零，在常值序列 $(1,1,\ldots)$ 上取 $1$。这条常值序列不在前面的子空间中，所以可以扩充一组基来定义 $\Phi$。

每个坐标泛函对应的序列只有一项非零，故 $\Phi$ 在它上面取零。若 $\Phi=\eta_V(v)$，就会得到 $v$ 的每个坐标都是零。这与 $\Phi\ne0$ 矛盾。因此在这个例子里，$\eta_V$ 不是满射。

**选基得到的同构.** 给有限维空间 $V$ 选一组基，把基向量送到相应的对偶基向量，就得到同构 $V\to V^\vee$。检验自然性时，先要注意对偶改变了箭头的方向。每个 $f\colon V\to W$ 诱导 $f^\vee\colon W^\vee\to V^\vee$。如果只考虑有限维向量空间之间的线性同构，就能在群胚 $\mathsf{FinVect}_k^\simeq$ 上用 $f\mapsto(f^\vee)^{-1}$ 定义协变函子。

若 $\tau_V\colon V\to V^\vee$ 自然，代入数乘 $f=c\cdot\operatorname{id}_V$（$c\in k^\times$）得到
$$
c^{-1}\tau_V=c\tau_V,\qquad (c^2-1)\tau_V=0.
$$
当 $\lvert k\rvert>3$ 时，可以选到满足 $c^2\neq 1$ 的非零标量，于是 $\tau_V=0$，因而不存在这样的自然同构。

**群作用.** 把函子 $F\colon BG\to\mathsf{An}$ 看作群 $G$ 在生象 $X$ 上的作用。自然变换 $F\Rightarrow F$ 给出映射 $u\colon X\to X$。对每个 $g\in G$，还要指定一个同伦。

![横向为 u，纵向为 g 的作用，方块中指定同伦。](#fig-action)
*对 $g,h\in G$，先后拼接 $h$ 和 $g$ 的方块，得到一个同伦。在它与为 $gh$ 选定的同伦之间，还须指定高一阶的同伦。*

更长的乘积还要有更高的相容同伦。只知道 $gu$ 和 $ug$ 的同伦类相等，不能恢复这些数据。对自然变换取余极限，就得到同伦轨道 $\operatorname{colim}_{BG}F$ 上的自映射。

## 性质

**自然等价.** 函子范畴中的等价称为自然等价，经典情形下也称自然同构。自然变换 $\eta$ 是等价，当且仅当每个 $\eta_X$ 都是等价。

一个方向只需在 $X$ 处求值。反过来，把 $H$ 写成函子 $\mathcal C\to\operatorname{Fun}([1],\mathcal D)$。若每个分量都是等价，这个函子就取值于由等价组成的满子范畴。把 $[1]$ 中的箭头逆掉，得到群胚 $J$。由局部化的泛性质，上述满子范畴等价于 $\operatorname{Fun}(J,\mathcal D)$。

![给 H 的参数箭头添加逆，在下方延拓到 J 与 C 的积。](#fig-2)
*延拓连同它在上方的限制与 $H$ 的等同，组成可缩生象。沿 $J$ 中的逆箭头限制 $\widetilde H$，就得到逆变换。*

**复合.** 同一函子范畴中的自然变换逐点作纵向复合。再给定函子 $P,Q\colon\mathcal D\to\mathcal E$ 和自然变换 $\theta\colon P\Rightarrow Q$，怎样从 $PF$ 得到 $QG$？对 $\eta_X$ 写出 $\theta$ 的自然性方块。

![从 PF(X) 到 QG(X) 的两条复合由 θ 的自然性比较。](#fig-horizontal)
*先用 $P(\eta_X)$ 或先用 $\theta_{F(X)}$，都给出横向复合 $\theta*\eta$ 在 $X$ 处的分量，方块中的同伦把它们等同起来。*

横向复合与纵向复合满足互换律，因为函子的复合本身就是函子。

**逐点求极限和余极限.** 设 $\mathcal C$ 和 $I$ 为小范畴。若 $\mathcal D$ 有以 $I$ 为指标的极限，$\operatorname{Fun}(\mathcal C,\mathcal D)$ 也有，且求值函子 $\operatorname{ev}_X\colon\operatorname{Fun}(\mathcal C,\mathcal D)\to\mathcal D$ 保持这些极限。反过来，若一个锥在每个 $X$ 处求值后都是极限锥，它就是极限锥。余极限同理。

**在有限维空间上检验等价.** 每个向量空间 $V$ 都是其有限维子空间 $U$ 的滤过余极限。设 $\eta\colon F\Rightarrow G$ 是函子 $F,G\colon\mathsf{Vect}_k\to\mathcal D$ 之间的自然变换。若二者都保持这种余极限，在箭头范畴中分别对起点和终点取余极限，就得到

$$
\eta_V\simeq\operatorname{colim}_{U\subseteq V,\,\dim U<\infty}\eta_U.
$$

所以各个 $\eta_U$ 都是等价时，$\eta_V$ 也是等价。双对偶求值在有限维空间上都是同构，在前面的无穷维例子中却不是满射。这说明双对偶函子不保持这个滤过余极限。

## 关联

**点函子.** 设 $A$ 是交换环，$Y$ 是概形。态射 $\operatorname{Spec}A\to Y$ 在每个交换环 $R$ 上给出映射 $\eta_R\colon\operatorname{Hom}(A,R)\to Y(R)$。沿环同态 $f\colon A\to R$ 写出自然性方块。

![从左上角的恒等同态沿左边到 f，沿上边到一个 A 值点。](#fig-point)
*若 $\eta_A(\mathrm{id}_A)=y$，从 $\mathrm{id}_A$ 出发就得到 $\eta_R(f)=Y(f)(y)$。*

因此，一个 $A$ 值点就决定了整个自然变换。这正是 [[yoneda-lemma|Yoneda 引理]]在这里的用法。

**生象值预层.** 设 $F,G$ 是光滑 $S$-概形上的生象值[[presheaf|预层]]。给出自然变换 $F\Rightarrow G$，就要对每个 $U$ 给出映射 $F(U)\to G(U)$，并给出它们与限制映射相容的同伦及全部高阶相容性。逐点检验等价的判据仍然适用。

# natural transformation

Let $V$ be a vector space over a field $k$. Fix $v\in V$ and send each linear functional $\lambda\colon V\to k$ to its value at $v$. What is the domain of the resulting linear map?

It is $\lambda$ that varies, so the domain is the dual space $V^\vee$. The map is therefore an element of the double dual $V^{\vee\vee}$. Varying $v$ gives the evaluation map

$$
\begin{aligned}
\eta_V\colon V&\longrightarrow V^{\vee\vee},\\
v&\longmapsto(\lambda\mapsto\lambda(v)).
\end{aligned}
$$

Given a linear map $f\colon V\to W$, we can first send $v$ to the double dual or first map it into $W$. Do the two routes give the same element of $W^{\vee\vee}$?

![The horizontal arrows are the evaluation maps for V and W. The vertical arrows are f and its double dual.](#fig-dual)
*To compare the two functionals at the lower right, evaluate them on the same $\mu\in W^\vee$.*

Since $f^\vee(\mu)=\mu\circ f$, we have

$$
\begin{aligned}
f^{\vee\vee}(\eta_V(v))(\mu)
&=\eta_V(v)(\mu\circ f)\\
&=\mu(f(v))=\eta_W(f(v))(\mu).
\end{aligned}
$$

The square commutes for every $f$. The family of evaluation maps is a **natural transformation** from the identity functor to the double dual functor. In a general category we also specify homotopies making the squares commute and how they fit together under composition.

## Definition

Let $F,G\colon\mathcal C\to\mathcal D$ be [[functor|functors]] and write $[1]=\{0\to1\}$. A **natural transformation** $\eta\colon F\Rightarrow G$ is a functor

$$
H\colon[1]\times\mathcal C\longrightarrow\mathcal D
$$

together with identifications $H(0,-)\simeq F$ and $H(1,-)\simeq G$.

## Equivalent characterizations

For a fixed $X\in\mathcal C$, the functor $H(-,X)$ gives the **component** $\eta_X\colon F(X)\to G(X)$. View an arrow $f\colon X\to Y$ as a functor $[1]\to\mathcal C$. Restricting $H$ along $\mathrm{id}_{[1]}\times f$ gives the naturality square.

![The components at X and Y form a square with F(f) and G(f) and a specified homotopy.](#fig-1)
*The square includes a homotopy $\eta_f\colon G(f)\eta_X\simeq\eta_Y F(f)$. The same functor $H$ supplies the coherences for all strings of composable arrows.*

Fixing the first variable instead gives $F$ and $G$. By the universal property of the functor category,

$$
\begin{aligned}
&\operatorname{Fun}([1]\times\mathcal C,\mathcal D)\\
&\qquad\simeq\operatorname{Fun}([1],\operatorname{Fun}(\mathcal C,\mathcal D)).
\end{aligned}
$$

Thus giving $\eta$ amounts to giving a morphism from $F$ to $G$ in $\operatorname{Fun}(\mathcal C,\mathcal D)$.

## Examples

**Ordinary categories.** If $\mathcal D$ is an ordinary category, its mapping animae are static. It suffices to give the components and check the following equality for every $f\colon X\to Y$.

$$
G(f)\eta_X=\eta_Y F(f).
$$

**Double duals.** The evaluation map is natural. Is it always an isomorphism? Given $v\ne0$, extend it to a basis to find a functional $\lambda$ with $\lambda(v)=1$. Thus $\eta_V$ is always injective. For a finite basis $(e_i)$ of $V$ with dual basis $(e_i^\vee)$, the inverse is

$$
\Phi\longmapsto\sum_i\Phi(e_i^\vee)e_i.
$$

Now let $V=\bigoplus_{n\ge0}k$, so $V^\vee=\prod_{n\ge0}k$. Choose a linear functional $\Phi$ on $V^\vee$ that vanishes on finitely supported sequences and takes the value $1$ on $(1,1,\ldots)$. The constant sequence lies outside the subspace of finitely supported sequences, so we can extend a basis to define $\Phi$.

Each coordinate functional corresponds to a sequence supported at a single index, so $\Phi$ vanishes on it. If $\Phi=\eta_V(v)$, evaluating on the coordinate functionals would force every coordinate of $v$ to vanish, contradicting $\Phi\ne0$. Thus $\eta_V$ is not surjective in this example.

**Isomorphisms from bases.** Sending a basis of a finite-dimensional space $V$ to the dual basis gives an isomorphism $V\to V^\vee$. To test naturality, first consider variance. A map $f\colon V\to W$ induces $f^\vee\colon W^\vee\to V^\vee$. On the groupoid $\mathsf{FinVect}_k^\simeq$ of finite-dimensional vector spaces and linear isomorphisms, $f\mapsto(f^\vee)^{-1}$ defines a covariant functor.

Naturality of $\tau_V\colon V\to V^\vee$ for scalar multiplication $f=c\cdot\operatorname{id}_V$ with $c\in k^\times$ gives
$$
c^{-1}\tau_V=c\tau_V,\qquad (c^2-1)\tau_V=0.
$$
If $\lvert k\rvert>3$, we can choose $c\in k^\times$ with $c^2\neq 1$. This forces $\tau_V=0$ and rules out a natural isomorphism.

**Group actions.** View a functor $F\colon BG\to\mathsf{An}$ as an action of $G$ on an anima $X$. A natural transformation $F\Rightarrow F$ gives a map $u\colon X\to X$ and, for each $g\in G$, a specified homotopy.

![The horizontal maps are u, the vertical ones the action of g. The square carries a specified homotopy.](#fig-action)
*For $g,h\in G$, the homotopy for $gh$ must agree up to a specified higher homotopy with the one obtained by pasting the squares for $h$ and $g$.*

Longer products require further coherences. Equality of the homotopy classes of $gu$ and $ug$ alone does not supply these data. Taking the colimit of the transformation gives a self-map of the homotopy orbits $\operatorname{colim}_{BG}F$.

## Properties

**Natural equivalences.** An equivalence in the functor category is a natural equivalence, also called a natural isomorphism in the ordinary case. A transformation $\eta$ is an equivalence if and only if each $\eta_X$ is an equivalence.

One direction follows by evaluation at $X$. Conversely, view $H$ as a functor $\mathcal C\to\operatorname{Fun}([1],\mathcal D)$. If each component is an equivalence, this functor lands in the full subcategory of equivalences. Let $J$ be the groupoid obtained by inverting the arrow of $[1]$. By the universal property of localization the full subcategory above is equivalent to $\operatorname{Fun}(J,\mathcal D)$.

![The dashed functor extends H after the parameter arrow is inverted.](#fig-2)
*Extensions together with an identification of their restriction with $H$ form a contractible anima. Restricting $\widetilde H$ along the inverse arrow of $J$ gives the inverse transformation.*

**Composition.** Vertical composition of natural transformations in a functor category is pointwise. Given $P,Q\colon\mathcal D\to\mathcal E$ and $\theta\colon P\Rightarrow Q$, how do we get from $PF$ to $QG$? Apply naturality of $\theta$ to $\eta_X$.

![Naturality of θ compares the two composites from PF(X) to QG(X).](#fig-horizontal)
*Starting with either $P(\eta_X)$ or $\theta_{F(X)}$ gives the component of the horizontal composite $\theta*\eta$ at $X$. The homotopy in the square identifies the two.*

The interchange law for horizontal and vertical composition follows from functoriality of composition.

**Pointwise limits and colimits.** Let $\mathcal C$ and $I$ be small. If $\mathcal D$ admits $I$-indexed limits, so does $\operatorname{Fun}(\mathcal C,\mathcal D)$, and evaluation at each $X$ preserves them. Conversely, a cone is limiting if it becomes a limit cone upon evaluation at every $X$. The same holds for colimits.

**Testing equivalences on finite-dimensional spaces.** Every vector space $V$ is the filtered colimit of its finite-dimensional subspaces $U$. Let $\eta\colon F\Rightarrow G$ be a transformation between functors $F,G\colon\mathsf{Vect}_k\to\mathcal D$. If both preserve such colimits, computing the colimit in the arrow category at each endpoint gives

$$
\eta_V\simeq\operatorname{colim}_{U\subseteq V,\,\dim U<\infty}\eta_U.
$$

Thus if every $\eta_U$ is an equivalence, so is $\eta_V$. Evaluation into the double dual is an isomorphism in finite dimensions but fails to be surjective in our infinite-dimensional example. Hence the double dual functor does not preserve this filtered colimit.

## Connections

**Functors of points.** For a commutative ring $A$ and a scheme $Y$, a morphism $\operatorname{Spec}A\to Y$ induces a map $\eta_R\colon\operatorname{Hom}(A,R)\to Y(R)$ for each commutative ring $R$. Consider the naturality square for $f\colon A\to R$.

![The identity of A maps to f on the left and to an A-point across the top.](#fig-point)
*Starting at $\mathrm{id}_A$ gives $\eta_R(f)=Y(f)(y)$, where $y=\eta_A(\mathrm{id}_A)$.*

Thus a single $A$-point determines the whole natural transformation. This is the [[yoneda-lemma|Yoneda lemma]] in this setting.

**Anima-valued presheaves.** A natural transformation between two anima-valued [[presheaf|presheaves]] on smooth $S$-schemes gives maps $F(U)\to G(U)$ on all smooth $S$-schemes $U$, with homotopies expressing compatibility with restriction maps and all higher coherences. Equivalences can still be tested pointwise.

# 图源 / Figure sources

```tikz fig-dual
\begin{tikzcd}
V \arrow[r,"\eta_V"]\arrow[d,"f"']& V^{\vee\vee}\arrow[d,"f^{\vee\vee}"]\\
W \arrow[r,"\eta_W"'] & W^{\vee\vee}
\end{tikzcd}
```

```tikz fig-action
\begin{tikzcd}
X \arrow[r,"u"]\arrow[d,"g"']\arrow[dr,phantom,"\simeq"] &X\arrow[d,"g"]\\
X \arrow[r,"u"'] &X
\end{tikzcd}
```

```tikz fig-horizontal
\begin{tikzcd}[column sep=3.5em,row sep=2.7em]
PF(X)\arrow[d,"P(\eta_X)"']\arrow[r,"\theta_{F(X)}"]\arrow[dr,phantom,"\simeq"] & QF(X)\arrow[d,"Q(\eta_X)"]\\
PG(X)\arrow[r,"\theta_{G(X)}"'] & QG(X)
\end{tikzcd}
```

```tikz fig-point
\begin{tikzcd}
\operatorname{Hom}(A,A)\arrow[r,"\eta_A"]\arrow[d,"f\circ(-)"'] & Y(A)\arrow[d,"Y(f)"]\\
\operatorname{Hom}(A,R)\arrow[r,"\eta_R"'] & Y(R)
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[column sep=3.5em, row sep=2.7em]
F(X) \arrow[r, "\eta_X"] \arrow[d, "F(f)"'] & G(X) \arrow[d, "G(f)"] \arrow[dl, Rightarrow, "{\eta_f}"', shorten <=0.65em, shorten >=0.65em] \\
F(Y) \arrow[r, "\eta_Y"'] & G(Y)
\end{tikzcd}
```

```tikz fig-2 zh
\begin{tikzcd}[column sep=3.4em, row sep=2.4em]
{[1]} \times \mathcal C \arrow[r, "H"] \arrow[d, "{\text{局部化}\times\operatorname{id}}"'] & \mathcal D \\
J \times \mathcal C \arrow[ur, dashed, "{\,\widetilde{H}}"'] &
\end{tikzcd}
```

```tikz fig-2 en
\begin{tikzcd}[column sep=3.4em, row sep=2.4em]
{[1]} \times \mathcal C \arrow[r, "H"] \arrow[d, "{\text{loc}\times\operatorname{id}}"'] & \mathcal D \\
J \times \mathcal C \arrow[ur, dashed, "{\,\widetilde{H}}"'] &
\end{tikzcd}
```

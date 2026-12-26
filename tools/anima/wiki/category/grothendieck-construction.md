+++
order = 35
catalog_order = 87
related = ["category-of-elements", "left-fibration", "static-left-fibration", "straightening", "unstraightening", "functor"]
glossary = ["I:Grothendieck construction"]
tags = ["G486","G4YW","GZ32","GURB"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 62, locator = "Theorem 3.4.3"}, {page = 67, locator = "Corollary 3.5.11"}]

[[references]]
author = "The Stacks Project Authors"
title = "The Stacks Project"
url = "https://stacks.math.columbia.edu/tag/026O"
lang = "en"
locators = [{locator = "Definition 94.12.1"}]
+++

# Grothendieck 构造

把 $\{a,b\}$ 和 $\{c\}$ 看作离散范畴，分别放在 $[1]$ 的 $0$ 和 $1$ 上方。把唯一的非恒等态射 $u\colon0\to1$ 送到函数 $\{a,b\}\to\{c\}$，就得到函子 $F$。Grothendieck 构造把这三个对象放进同一个范畴，并为每个 $x\in\{a,b\}$ 添一条从 $(0,x)$ 到 $(1,c)$ 的态射。

![上方的 a 和 b 各有一条箭头到 c。投影把 a 和 b 送到 0，把 c 送到 1，把两条箭头都送到 u。](#fig-pairs)
*在全范畴中，两条箭头的起点不同，投影却都是 $u$。*

## 定义

设 $\mathcal D$ 是小范畴。函子 $F\colon\mathcal D\to\mathsf{Cat}$ 的 **Grothendieck 构造**是由 $F$ 分类的[[cocartesian-fibration|推出纤维化]]，也称为 $F$ 的[[unstraightening|反直化]]。记其投影为
$$
p\colon\mathcal E=\int_{\mathcal D}F\longrightarrow\mathcal D.
$$
$d$ 上的纤维是 $F(d)$，沿 $u\colon d\to e$ 的运输是 $F(u)$。把全范畴的对象写作 $(d,x)$，其中 $x\in F(d)$。固定 $u$，从 $(d,x)$ 到 $(e,y)$ 且投影为 $u$ 的态射组成下列生象。下标 $u$ 表示取映射生象之间的投影在 $u$ 处的同伦纤维。
$$
\operatorname{Map}_{\mathcal E}((d,x),(e,y))_u
\simeq\operatorname{Map}_{F(e)}(F(u)(x),y).
$$

![先从 d 上的 x 沿 u 作推出提升，再在 e 上接一条态射到 y。虚线是复合。](#fig-1)
*与推出提升 $\tilde u$ 预复合，把纤维中的 $\alpha$ 送到左式中的态射。*

若 $F\colon\mathcal D^{\mathrm{op}}\to\mathsf{Cat}$ 是反变函子，就用[[cartesian-fibration|拉回纤维化]]。此时把 $y$ 拉回到 $d$ 上比较。
$$
\operatorname{Map}_{\mathcal E}((d,x),(e,y))_u
\simeq\operatorname{Map}_{F(d)}(x,F(u)(y)).
$$

## 例子

**生象值函子.** 若协变函子 $F$ 取值于生象，就得到[[left-fibration|左纤维化]]。图中的 $\alpha$ 是 $F(e)$ 中从 $F(u)(x)$ 到 $y$ 的路径。固定两端时，路径生象可能为空，也可能有非平凡的同伦群。只固定起点和 $u$，让终点变化，则所有提升组成的生象可缩。

**集合值函子.** 若 $\mathcal D$ 是经典范畴，$F$ 取值于集合，路径条件就化为等式 $F(u)(x)=y$。这时全范畴就是[[category-of-elements|元素范畴]]。在开头的例子中，固定 $(0,a)$ 就只有一条提升，若只固定 $(1,c)$ 则有两条。

**线丛的拉回.** 记概形 $S$ 上线丛及其同构组成的群胚为 $\mathcal{P}ic(S)$。它的同构类构成 Picard 群 $\operatorname{Pic}(S)$。给定 $u\colon S'\to S$ 和 $S$ 上的线丛 $\mathcal L$，一条拉回提升由 $S'$ 上的线丛 $\mathcal M$ 和同构 $\mathcal M\xrightarrow{\sim}u^*\mathcal L$ 给出。这样的选择可以有多个，但任意两个选择之间都有唯一的相容同构，因此所有选择组成的群胚可缩。

## 性质

**直化.** 从纤维和运输恢复函子的过程称为[[straightening|直化]]。直化与反直化给出等价
$$
\begin{aligned}
\operatorname{Fun}(\mathcal D,\mathsf{An})&\simeq\mathsf{LFib}(\mathcal D),\\
\operatorname{Fun}(\mathcal D,\mathsf{Cat})&\simeq\mathsf{CoCart}(\mathcal D),\\
\operatorname{Fun}(\mathcal D^{\mathrm{op}},\mathsf{Cat})&\simeq\mathsf{Cart}(\mathcal D).
\end{aligned}
$$
右边从 $p$ 到 $p'$ 的态射是函子 $H$ 连同指定的自然等价 $p'H\simeq p$。后两行还分别要求保持推出态射和拉回态射。

**从静止左纤维化恢复函子.** 若左纤维化 $p\colon\mathcal E\to\mathcal D$ 的纤维都静止，就称它为静止左纤维化。有自然等价
$$
\operatorname{Fun}(\mathcal D,\mathsf{Set})\xrightarrow{\;\sim\;}\mathsf{LFib}^{\mathrm{disc}}(\mathcal D).
$$
给定 $p$，令 $F_p(d)=\pi_0(\mathcal E_d)$。从 $x$ 出发沿 $u\colon d\to e$ 提升，记终点为 $u_!x$，则 $F_p(u)([x])=[u_!x]$。所有提升组成的生象可缩，因而这个定义与选择无关，复合的相容同伦在 $\pi_0$ 上给出等式。

**用全范畴计算余极限.** 对 $F\colon\mathcal D\to\mathsf{An}$，取全范畴的[[geometric-realization-simplicial|几何实现]]就得到 $F$ 的余极限。若 $F$ 取值于集合，再取连通分支就得到它在集合范畴中的余极限。
$$
\operatorname{colim}_{\mathcal D}F\simeq\left|\int_{\mathcal D}F\right|\in\mathsf{An},\qquad \operatorname{colim}_{\mathcal D}^{\mathsf{Set}}F\cong\pi_0\!\left|\int_{\mathcal D}F\right|.
$$

**可表性与始对象判准.** 协变函子 $F\colon\mathcal D\to\mathsf{An}$ 可由某对象 $d_0\in\mathcal D$ 表出（即 $F\simeq\operatorname{Map}_{\mathcal D}(d_0,-)$），当且仅当全范畴 $\int_{\mathcal D}F$ 具有始对象 $(d_0,x_0)$，此时 $x_0\in F(d_0)$ 即为万有元。

## 关联

**拉回与下降.** 对拟凝聚层，拉回纤维化把复合拉回的同构 $f^*g^*\mathcal M\cong(g\circ f)^*\mathcal M$ 及其相容性记录在全范畴的复合中。对概形上的群胚值预层，Grothendieck 构造给出群胚纤维化。要得到叠，同构须满足层条件，对象的下降数据须有效。按 fppf 拓扑考虑群胚叠时，要成为代数叠，还要求对角态射可由代数空间表出，且存在从概形到它的光滑满射。

## 补充

### 全范畴的几何实现与余极限

记 $\mathcal E=\int_{\mathcal D}F$，其中 $F$ 是协变生象值函子。给定生象 $Z$，常值函子 $\operatorname{const}_Z$ 的反直化就是第一投影。

![虚线函子投影到第一分量是 p，投影到第二分量给出到生象 Z 的函子。](#fig-2)
*在 $\mathcal D$ 上给出虚线函子 $\mathcal E\to\mathcal D\times Z$，只须指定第二个分量 $\mathcal E\to Z$，因为第一个分量已经指定为 $p$。*

依次用余极限的泛性质、反直化、乘积的泛性质和几何实现的伴随性，得到
$$
\begin{aligned}
\operatorname{Map}_{\mathsf{An}}\!\left(\operatorname*{colim}_{\mathcal D}F,Z\right)
&\simeq\operatorname{Map}(F,\operatorname{const}_Z)\\
&\simeq\operatorname{Map}_{/\mathcal D}(\mathcal E,\mathcal D\times Z)\\
&\simeq\operatorname{Map}_{\mathsf{Cat}}(\mathcal E,Z)\\
&\simeq\operatorname{Map}_{\mathsf{An}}(|\mathcal E|,Z).
\end{aligned}
$$
由 Yoneda 引理，$\operatorname{colim}_{\mathcal D}F\simeq|\mathcal E|$。

**以生象为底的左纤维化.** 当底范畴本身是生象 $A\in\mathsf{An}$ 时，$A$ 中态射全部可逆。左纤维化中的每条箭头都是推出态射，且可逆态射的推出提升仍可逆。所以全范畴 $\mathcal E$ 也是生象，且有 $\mathcal E\simeq|\mathcal E|\simeq\operatorname{colim}_A F$。反直化给出等价
$$
\operatorname{Fun}(A,\mathsf{An})\xrightarrow{\;\sim\;}\mathsf{An}_{/A}.
$$
在[[infinity-topos|意象]] $\mathcal T$ 中，记终对象为 $1$。对常值图表 $A\to\mathcal T$、$a\mapsto1$ 应用余极限的下降性质，得到
$$
\mathcal T_{/\operatorname{colim}_A 1}\simeq\lim_{A^{\mathrm{op}}}\mathcal T_{/1}\simeq\operatorname{Fun}(A,\mathcal T).
$$
最后一步用了 $A$ 中每条态射都可逆，故 $A^{\mathrm{op}}\simeq A$。

**群作用的同伦轨道与集合轨道.** 将群 $G$ 视为单对象范畴 $\mathbf{B}G$，对 $G$-集合 $X$ 作元素范畴得作用群胚 $\mathcal E=X//G$（对象为 $x\in X$，态射为满足 $g\cdot x=y$ 的 $g\in G$）。分别在 $\mathsf{Set}$ 与 $\mathsf{An}$ 中取余极限。
$$
\begin{aligned}
\operatorname*{colim}_{\mathbf{B}G}^{\mathsf{Set}}X&\cong\pi_0(X//G)=X/G,\\
\operatorname*{colim}_{\mathbf{B}G}^{\mathsf{An}}X&\simeq|X//G|\simeq X_{hG}.
\end{aligned}
$$
前者只记录轨道，后者在每个 $x$ 处还保留稳定子群 $G_x$ 作为自同构群。例如取 $X=*$ 时，轨道集只有一个元素，而同伦轨道生象是 $\mathrm{B}G$。

# Grothendieck construction

Regard $\{a,b\}$ and $\{c\}$ as discrete categories and place them over $0$ and $1$ in $[1]$. Sending the nonidentity arrow $u\colon0\to1$ to the function $\{a,b\}\to\{c\}$ defines a functor $F$. The Grothendieck construction puts all three objects in one category, with an arrow from $(0,x)$ to $(1,c)$ for each $x\in\{a,b\}$.

![The arrows from a and b to c both project to the same arrow u from 0 to 1.](#fig-pairs)
*The two arrows in the total category have different starting points but both project to $u$.*

## Definition

Let $\mathcal D$ be a small category. The **Grothendieck construction** of a functor $F\colon\mathcal D\to\mathsf{Cat}$ is the [[cocartesian-fibration|cocartesian fibration]] classified by $F$, also called its [[unstraightening]]. Write its projection as
$$
p\colon\mathcal E=\int_{\mathcal D}F\longrightarrow\mathcal D.
$$
The fiber over $d$ is $F(d)$, and transport along $u\colon d\to e$ is $F(u)$. Write the objects of the total category as $(d,x)$, with $x\in F(d)$. The anima of maps from $(d,x)$ to $(e,y)$ over $u$ is the homotopy fiber over $u$ of the induced map of mapping animae, denoted by the subscript below.
$$
\operatorname{Map}_{\mathcal E}((d,x),(e,y))_u
\simeq\operatorname{Map}_{F(e)}(F(u)(x),y).
$$

![A cocartesian lift over u followed by a map in the fiber over e gives the dashed composite.](#fig-1)
*Precomposition with the cocartesian lift $\tilde u$ sends $\alpha$ in the fiber to a map on the left.*

For a contravariant functor $F\colon\mathcal D^{\mathrm{op}}\to\mathsf{Cat}$ one uses a [[cartesian-fibration|cartesian fibration]]. The comparison now takes place over $d$ after pulling back $y$.
$$
\operatorname{Map}_{\mathcal E}((d,x),(e,y))_u
\simeq\operatorname{Map}_{F(d)}(x,F(u)(y)).
$$

## Examples

**Anima-valued functors.** A covariant functor with values in animae gives a [[left-fibration|left fibration]]. Here $\alpha$ is a path in $F(e)$ from $F(u)(x)$ to $y$. With both endpoints fixed, the path anima may be empty or have nontrivial homotopy groups. With just the starting point and $u$ fixed, the anima of lifts is contractible.

**Set-valued functors.** For a set-valued functor on an ordinary category, the path condition reduces to $F(u)(x)=y$. The total category is the [[category-of-elements|category of elements]]. In the opening example only one lift starts at $(0,a)$, but two end at $(1,c)$.

**Pulling back line bundles.** Write $\mathcal{P}ic(S)$ for the groupoid of line bundles and isomorphisms on a scheme $S$. Its isomorphism classes form the Picard group $\operatorname{Pic}(S)$. For $u\colon S'\to S$ and a line bundle $\mathcal L$ on $S$, a cartesian lift consists of a line bundle $\mathcal M$ on $S'$ and an isomorphism $\mathcal M\xrightarrow{\sim}u^*\mathcal L$. There may be several choices, but there is a unique compatible isomorphism between any two, so the groupoid of choices is contractible.

## Properties

**Straightening.** Recovering the functor from the fibers and transport is called [[straightening]]. Straightening and unstraightening give equivalences
$$
\begin{aligned}
\operatorname{Fun}(\mathcal D,\mathsf{An})&\simeq\mathsf{LFib}(\mathcal D),\\
\operatorname{Fun}(\mathcal D,\mathsf{Cat})&\simeq\mathsf{CoCart}(\mathcal D),\\
\operatorname{Fun}(\mathcal D^{\mathrm{op}},\mathsf{Cat})&\simeq\mathsf{Cart}(\mathcal D).
\end{aligned}
$$
On the right, a morphism from $p$ to $p'$ is a functor $H$ with a specified natural equivalence $p'H\simeq p$. In the last two lines $H$ must also preserve cocartesian and cartesian arrows, respectively.

**Recovering a functor from a static left fibration.** A left fibration $p\colon\mathcal E\to\mathcal D$ is static if each fiber is static. There is a natural equivalence
$$
\operatorname{Fun}(\mathcal D,\mathsf{Set})\xrightarrow{\;\sim\;}\mathsf{LFib}^{\mathrm{disc}}(\mathcal D).
$$
Given $p$, set $F_p(d)=\pi_0(\mathcal E_d)$. Lift $u\colon d\to e$ starting at $x$, and call the endpoint $u_!x$. Then $F_p(u)([x])=[u_!x]$. The anima of lifts is contractible, so this is independent of the choice, and coherent composition gives equality on $\pi_0$.

**Colimits via the total category.** For $F\colon\mathcal D\to\mathsf{An}$, the [[geometric-realization-simplicial|geometric realization]] of the total category computes the colimit. When $F$ takes values in sets, taking connected components then gives its colimit in sets.
$$
\operatorname{colim}_{\mathcal D}F\simeq\left|\int_{\mathcal D}F\right|\in\mathsf{An},\qquad \operatorname{colim}_{\mathcal D}^{\mathsf{Set}}F\cong\pi_0\!\left|\int_{\mathcal D}F\right|.
$$

**Representability and initial-object criterion.** A covariant functor $F\colon\mathcal D\to\mathsf{An}$ is representable by $d_0\in\mathcal D$ ($F\simeq\operatorname{Map}_{\mathcal D}(d_0,-)$) if and only if $\int_{\mathcal D}F$ has an initial object $(d_0,x_0)$, where $x_0\in F(d_0)$ is the universal element.

## Connections

**Pullback and descent.** For quasi-coherent sheaves the cartesian fibration encodes the isomorphisms $f^*g^*\mathcal M\cong(g\circ f)^*\mathcal M$ and their coherences in composition in the total category. A presheaf of groupoids on schemes gives a category fibered in groupoids. For a stack, isomorphisms must form sheaves and descent data for objects must be effective. For the fppf topology, an algebraic stack must also have a diagonal representable by algebraic spaces and admit a smooth surjection from a scheme.

## Supplements

### Geometric realization of the total category and colimits

Let $\mathcal E=\int_{\mathcal D}F$ for a covariant anima-valued functor $F$. Given an anima $Z$, unstraightening the constant functor $\operatorname{const}_Z$ gives the first projection below.

![The dashed map projects to p and to a functor from the total category to Z.](#fig-2)
*The dashed functor $\mathcal E\to\mathcal D\times Z$ over $\mathcal D$ amounts to its second component $\mathcal E\to Z$, since the first component is prescribed by $p$.*

Apply the universal property of the colimit, unstraightening, the product property and the adjunction for geometric realization in turn.
$$
\begin{aligned}
\operatorname{Map}_{\mathsf{An}}\!\left(\operatorname*{colim}_{\mathcal D}F,Z\right)
&\simeq\operatorname{Map}(F,\operatorname{const}_Z)\\
&\simeq\operatorname{Map}_{/\mathcal D}(\mathcal E,\mathcal D\times Z)\\
&\simeq\operatorname{Map}_{\mathsf{Cat}}(\mathcal E,Z)\\
&\simeq\operatorname{Map}_{\mathsf{An}}(|\mathcal E|,Z).
\end{aligned}
$$
The Yoneda lemma gives $\operatorname{colim}_{\mathcal D}F\simeq|\mathcal E|$.

**Left fibrations over an anima.** When the base is an anima $A\in\mathsf{An}$, all arrows in $A$ are invertible. Every arrow in a left fibration is cocartesian, and cocartesian lifts of equivalences under a left fibration remain invertible, so $\mathcal E$ is automatically an anima satisfying $\mathcal E\simeq|\mathcal E|\simeq\operatorname{colim}_A F$. Unstraightening reduces to the slice equivalence
$$
\operatorname{Fun}(A,\mathsf{An})\xrightarrow{\;\sim\;}\mathsf{An}_{/A}.
$$
In an [[infinity-topos|∞-topos]] $\mathcal T$ with terminal object $1$, apply descent for colimits to the constant diagram $A\to\mathcal T$ at $1$. This gives
$$
\mathcal T_{/\operatorname{colim}_A 1}\simeq\lim_{A^{\mathrm{op}}}\mathcal T_{/1}\simeq\operatorname{Fun}(A,\mathcal T).
$$
The last step uses the equivalence $A^{\mathrm{op}}\simeq A$ given by inversion.

**Homotopy orbits versus set quotients for group actions.** Viewing a group $G$ as a one-object category $\mathbf{B}G$, the category of elements of a $G$-set $X$ is the action groupoid $\mathcal E=X//G$ (objects $x\in X$, arrows $g\in G$ with $g\cdot x=y$). Comparing colimits in $\mathsf{Set}$ and $\mathsf{An}$ gives
$$
\begin{aligned}
\operatorname*{colim}_{\mathbf{B}G}^{\mathsf{Set}}X&\cong\pi_0(X//G)=X/G,\\
\operatorname*{colim}_{\mathbf{B}G}^{\mathsf{An}}X&\simeq|X//G|\simeq X_{hG}.
\end{aligned}
$$
The set records only orbits and the anima retains each stabilizer $G_x$ as the automorphism group at $x$. For $X=*$ the orbit set is a singleton, while the homotopy orbit anima is $\mathrm{B}G$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[>=Latex, every node/.style={font=\small}]
  \draw[rounded corners=7pt, fill=teal!8, draw=teal!65!black, line width=0.6pt] (-0.6,1.35) rectangle (5.6,4.25);
  \node[teal!65!black, anchor=west] at (-0.4,3.92) {$\mathcal E = \int_{\mathcal D} F$};

  \draw[rounded corners=5pt, dashed, draw=teal!65!black, fill=white, fill opacity=0.65] (0.2,1.65) rectangle (1.6,3.55);
  \node[teal!65!black] at (0.9,3.3) {$F(d)$};
  \node (dx) at (0.9,2.45) {$(d,x)$};

  \draw[rounded corners=5pt, dashed, draw=teal!65!black, fill=white, fill opacity=0.65] (3.1,1.65) rectangle (5.15,3.55);
  \node[teal!65!black] at (4.12,3.3) {$F(e)$};
  \node (eux) at (4.12,2.85) {$(e,F(u)(x))$};
  \node (ey) at (4.12,1.95) {$(e,y)$};

  \draw[->, teal!65!black, line width=0.75pt] (dx) -- node[above, sloped, inner sep=1.5pt] {$\tilde u$} (eux);
  \draw[->, red!62!black, line width=0.65pt] (eux) -- node[right, inner sep=2pt] {$\alpha$} (ey);
  \draw[->, dashed, line width=0.55pt] (dx) -- (ey);

  \draw[->, line width=0.75pt] (2.5,1.2) -- node[right, inner sep=2.5pt] {$p$} (2.5,0.55);

  \draw[rounded corners=5pt, draw=black!65, line width=0.55pt] (-0.6,-0.3) rectangle (5.6,0.45);
  \node[anchor=west] at (-0.4,0.08) {$\mathcal D$};
  \node (d) at (0.9,0.08) {$d$};
  \node (e) at (4.12,0.08) {$e$};
  \draw[->, line width=0.65pt] (d) -- node[above, inner sep=1.5pt] {$u$} (e);
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.1em, row sep=2.2em]
\mathcal E = \int_{\mathcal D} F \arrow[r, dashed] \arrow[dr, "p"'] & \mathcal D \times Z \arrow[d, "\mathrm{pr}_1"] \arrow[r, "\mathrm{pr}_2"] & Z \\
& \mathcal D &
\end{tikzcd}
```

```tikz fig-pairs
\begin{tikzcd}[row sep=2.3em,column sep=2.8em]
(0,a)\arrow[r,"\tilde u_a"] \arrow[d,dashed] & (1,c)\arrow[d,dashed] & (0,b)\arrow[l,"\tilde u_b"']\arrow[d,dashed]\\
0\arrow[r,"u"'] & 1 & 0\arrow[l,"u"]
\end{tikzcd}
```

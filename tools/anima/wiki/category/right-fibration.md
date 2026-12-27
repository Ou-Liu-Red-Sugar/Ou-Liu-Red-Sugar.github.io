+++
order = 52
catalog_order = 162
related = ["left-fibration", "orthogonality-and-lifting", "static-right-fibration", "presheaf", "straightening", "unstraightening", "cartesian-fibration", "cartesian-arrow", "overcategory", "geometric-realization-simplicial"]
glossary = ["I:right fibration"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 53, locator = "Definition 3.2.1"}, {page = 54, locator = "Proposition 3.2.4"}, {page = 62, locator = "Theorem 3.4.3 and Observation 3.4.4"}, {page = 67, locator = "Corollaries 3.5.10 and 3.5.11"}]
+++

# 右纤维化

给集合 $Y$ 中的每个元素选一种颜色。给定映射 $u\colon X\to Y$，怎样给 $X$ 着色才能让 $u$ 保持颜色？每个 $x$ 都得和 $u(x)$ 同色，所以只有一种涂法。

![同一个映射把两点送到一点。左图从红点拉回得到两个红点，右图一红一蓝要求同一个点有两种颜色。](#fig-color)
*仍取同一个 $u$。若先给 $X$ 中映到同一点的两个元素涂上不同颜色，就无法给 $Y$ 着色使 $u$ 保持颜色。*

忘掉颜色，保色映射就变成了集合间的映射。反过来，要把 $u$ 提升成保色映射，给定提升的终点，也就是着好色的 $Y$，就能恢复整条箭头。

**右纤维化**把这种提升性质推广到一般范畴。除了恢复每条箭头，还要看两条箭头之间的交换方块由哪些数据决定。把箭头当作对象、交换方块当作态射，便得到定义里用到的箭头范畴。

## 定义

设 $p\colon E\to B$ 是函子。记 $\operatorname{Ar}(E)=\operatorname{Fun}([1],E)$，其中 $[1]=\{0\to 1\}$。用 $s,t$ 分别表示取起点、终点的函子，对 $B$ 也用同样的记号。记 $p_*$ 为将箭头送到它在 $B$ 中的像的函子。若下图是拉回方块，就称 $p$ 为**右纤维化**。

![上边将 E 中的箭头映到 B 中的箭头，两条竖箭头都取终点，下边为 p](#fig-1)
*左上角的箭头 $\alpha$ 对应于它的终点 $t(\alpha)$ 和它在 $B$ 中的像 $p(\alpha)$。*

## 等价刻画

**提升.** 给定 $e\in E$、$u\colon b'\to b$ 以及等价 $p(e)\simeq b$，就有下图中的实线方块。

![左边是终点包含，右边是 p，虚线从单箭头范畴指向 E](#fig-lift)
*虚线选出 $u$ 在 $E$ 中以 $e$ 为终点的提升。填法还包括使两个三角形交换、并与外框相容的自然等价。*

$p$ 是右纤维化，当且仅当对每个这样的方块，所有填法组成可缩生象。也就是说，$p$ [[orthogonality-and-lifting|右正交]]于终点包含 $\{1\}\hookrightarrow[1]$。

从定义推出这一点，只需对拉回方块取群胚核。反过来，取反范畴后，$u$ 变为 $u^{\mathrm{op}}\colon b\to b'$，指定的终点 $e$ 变为提升的起点。取反范畴给出两个填法生象之间的等价，因而 $p^{\mathrm{op}}$ 满足[[left-fibration|左纤维化]]的提升判据。又有自然等价

$$
\operatorname{Ar}(E)^{\mathrm{op}}\simeq\operatorname{Ar}(E^{\mathrm{op}}).
$$

它把左边的终点求值对应到右边的起点求值。因此将 $p^{\mathrm{op}}$ 的箭头范畴拉回方块再取一次反范畴，就得到定义中的方块。

**拉回纤维化.** 右纤维化恰好是每个纤维 $E_b=E\times_B\{b\}$ 都是生象的[[cartesian-fibration|拉回纤维化]]。此时 $E$ 中的每个态射都是[[cartesian-arrow|$p$-拉回态射]]。

## 例子

**俯范畴.** 记颜色的集合为 $A$。给 $Y$ 着色就是给出映射 $h\colon Y\to A$。于是开头的遗忘函子就是 $\mathsf{Set}_{/A}\to\mathsf{Set}$。给定 $h$，要提升 $u$，只需作复合。

![从 X 经 Y 到 A 的两条实线箭头分别是 u、h，虚线为它们的复合](#fig-over)
*提升的起点是 $(X,hu)$。在集合范畴里，这个三角形的补法严格唯一。*

把 $A$ 换成任意范畴 $B$ 的对象 $a$，同样的三角形给出[[overcategory|俯范畴]]的投影 $B_{/a}\to B$ 的提升。现在，复合连同使三角形交换的同伦组成可缩生象，故这个投影是右纤维化。它在 $b$ 处的纤维为 $\operatorname{Map}_B(b,a)$。

**两种提升.** 设群胚 $J$ 有两个对象 $0,1$，任意两对象之间恰有一条态射。投影 $J\to *$ 是[[static-right-fibration|静止右纤维化]]，因为 $J\simeq *$。提升单点上的恒等态射时，若要求终点恰为 $1$，有 $0\to 1$ 和 $\mathrm{id}_1$ 两种选法。两者之间有唯一一个在终点为恒等的同构，所以提升生象仍然可缩。

若将 $J$ 换成 $[1]$，这两条提升之间虽仍有态射，却没有同构，所以在提升生象中属于不同的连通分支。于是 $[1]\to *$ 不是右纤维化。

## 性质

**纤维与运输.** 设 $p\colon E\to B$ 是右纤维化。由定义，比较函子 $(t,p_*)\colon\operatorname{Ar}(E)\to E\times_{B,t}\operatorname{Ar}(B)$ 是等价。给定 $e\in E_b$，它在 $(e,\mathrm{id}_b)$ 处的纤维就是 $(E_b)_{/e}$，故 $(E_b)_{/e}\simeq *$。因此 $E_b$ 中每个以 $e$ 为终点的态射都等价于 $\mathrm{id}_e$，从而可逆。这就说明了为什么 $E_b$ 是生象。

现在把恒等态射换成 $u\colon b'\to b$。固定提升的终点 $e$，取提升的起点 $e'$，就把 $E_b$ 中的点送到了 $E_{b'}$ 中。

![底箭头 u 从 b′ 指向 b。上方给定右侧终点 e，虚线和虚线圈内的起点 e′ 是待求的。](#fig-2)
*提升 $\tilde u$ 与 $u$ 同向。由 $e$ 求 $e'$ 时，运输的方向却与 $u$ 相反。*

具体地，记 $\operatorname{Ar}(E)_u$ 为 $p_*$ 在 $u$ 处的纤维。由定义中的拉回方块，下面的 $t$ 是等价。

$$
E_{b'}\xleftarrow{s}\operatorname{Ar}(E)_u
\xrightarrow[\sim]{t} E_b.
$$

因此 $u^*=s\circ t^{-1}$ 给出拉回映射 $E_b\to E_{b'}$。在俯范畴的例子里，它把 $h$ 送到 $hu$。

**基变换与直化.** 由于 $\operatorname{Fun}([1],-)$ 保持拉回，沿任意函子 $B'\to B$ 拉回 $p$，仍得到右纤维化。

当 $B$ 为小范畴时，把 $b$ 送到小纤维 $E_b$，把 $u$ 送到 $u^*$，就得到生象值[[presheaf|预层]] $F$。以 $B$ 上的函子为态射，纤维小的右纤维化组成范畴 $\mathsf{RFib}(B)$。[[straightening|直化]]与[[unstraightening|反直化]]给出等价

$$
\mathsf{RFib}(B)\simeq\operatorname{Fun}(B^{\mathrm{op}},\mathsf{An}).
$$

沿 $B'\to B$ 拉回右纤维化，对应于沿 $(B')^{\mathrm{op}}\to B^{\mathrm{op}}$ 预复合。

## 关联

俯范畴的投影 $B_{/a}\to B$ 对应可表预层 $\operatorname{Map}_B(-,a)$。开头着色的例子就是取 $B=\mathsf{Set}$、$a=A$ 的情形，此时在更大的宇宙中作直化。

若把静止生象换成 $1$-截断生象，纤维中就可以有非平凡的自同构。例如，对每个概形 $T$，取 $T$ 上的向量丛及其同构组成的群胚，沿概形态射拉回，得到群胚值预层。向量丛及其同构都能沿开覆盖粘合，因而这个预层还是 Zariski 叠。

## 补充

### 预层的极限与余极限

设 $p\colon E\to B$ 对应预层 $F$。从常值单点预层到 $F$ 的自然变换组成 $F$ 的极限。由于常值单点预层对应 $\mathrm{id}_B$，这些自然变换恰好对应 $p$ 的截面。

![从 B 到 E 的虚线截面与 p 复合，自然等价于恒等函子](#fig-section)
*截面包括函子 $\sigma$ 及自然等价 $p\sigma\simeq\mathrm{id}_B$。*

$$
\lim_{B^{\mathrm{op}}} F\simeq\operatorname{Map}_{\mathsf{Cat}_{/B}}(\mathrm{id}_B,p).
$$

反过来，给定生象 $K$，从 $F$ 到常值预层 $\operatorname{const}_K$ 的自然变换对应于 $B$ 上的函子 $E\to B\times K$。第一个分量已经指定为 $p$，第二个分量可以是任意函子 $E\to K$。它把所有态射都送到等价，因而经由 $E$ 的[[geometric-realization-simplicial|几何实现]]分解。

$$
\begin{aligned}
\operatorname{Map}_{\mathsf{An}}(\operatorname{colim}_{B^{\mathrm{op}}}F,K)
&\simeq\operatorname{Map}_{\mathsf{Cat}}(E,K)\\
&\simeq\operatorname{Map}_{\mathsf{An}}(|E|,K).
\end{aligned}
$$

由于等价对 $K$ 自然，得到 $\operatorname{colim}_{B^{\mathrm{op}}}F\simeq |E|$。

# right fibration

Color the elements of a set $Y$. Given a map $u\colon X\to Y$, how can we color $X$ so that $u$ preserves colors? Each $x$ must have the color of $u(x)$, so there is exactly one choice.

![One map sends two points to one. On the left a red target forces two red points. On the right a red and a blue point demand conflicting colors.](#fig-color)
*Keep the same map $u$. If we start by giving two elements in the same fiber different colors, no coloring of $Y$ makes $u$ preserve colors.*

Forgetting the colors turns a color-preserving map into a map of sets. To lift $u$ back to a color-preserving map, it suffices to prescribe the target of the lift, namely $Y$ with its coloring.

A **right fibration** generalizes this lifting property to categories. We want to recover both the arrows and the commutative squares between them. These are the objects and morphisms of the arrow category.

## Definition

Let $p\colon E\to B$ be a functor. Write $\operatorname{Ar}(E)=\operatorname{Fun}([1],E)$ for the arrow category, where $[1]=\{0\to 1\}$. Denote evaluation at $0$ and $1$ by $s$ and $t$, respectively, and use the same notation for $B$. Let $p_*$ denote postcomposition with $p$. We call $p$ a **right fibration** if the following square is a pullback.

![The horizontal functors are induced by p and the vertical functors evaluate at the target](#fig-1)
*An arrow $\alpha$ in the upper left gives its target $t(\alpha)$ and its image $p(\alpha)$ in $B$.*

## Equivalent characterizations

**Lifts.** An object $e\in E$, an arrow $u\colon b'\to b$ and an equivalence $p(e)\simeq b$ specify the solid square below.

![The inclusion on the left selects the target. A dashed lift goes from the walking arrow to E.](#fig-lift)
*The dashed functor selects a lift of $u$ ending at $e$. A filler also includes natural equivalences making the two triangles commute compatibly with the outer square.*

The functor $p$ is a right fibration if and only if the anima of fillers is contractible for every such square. Equivalently, $p$ is [[orthogonality-and-lifting|right orthogonal]] to the target inclusion $\{1\}\hookrightarrow[1]$.

Taking groupoid cores of the defining pullback gives this condition. Conversely, on passing to opposites, $u$ becomes $u^{\mathrm{op}}\colon b\to b'$ and the prescribed target $e$ becomes the source of the lift. This identifies the two animae of fillers, so $p^{\mathrm{op}}$ satisfies the lifting criterion for a [[left-fibration|left fibration]]. The natural equivalence

$$
\operatorname{Ar}(E)^{\mathrm{op}}\simeq\operatorname{Ar}(E^{\mathrm{op}})
$$

identifies target evaluation on the left with source evaluation on the right. Taking opposites of the arrow-category pullback for $p^{\mathrm{op}}$ therefore gives the defining square for $p$.

**Cartesian fibrations.** A functor is a right fibration if and only if it is a [[cartesian-fibration|cartesian fibration]] and each fiber $E_b=E\times_B\{b\}$ is an anima. In this case every morphism in $E$ is [[cartesian-arrow|$p$-cartesian]].

## Examples

**Overcategories.** Let $A$ be the set of colors. A coloring of $Y$ is a map $h\colon Y\to A$, so the forgetful functor in the introduction is $\mathsf{Set}_{/A}\to\mathsf{Set}$. Given $h$, we lift $u$ by composing it with $h$.

![The maps u from X to Y and h from Y to A determine a dashed composite from X to A](#fig-over)
*The lift starts at $(X,hu)$. In sets there is exactly one way to complete the triangle.*

Replace $A$ by an object $a$ of any category $B$. The same triangle describes a lift for the projection from the [[overcategory|overcategory]] $B_{/a}\to B$. The choices of a composite together with a homotopy making the triangle commute form a contractible anima, so the projection is a right fibration. Its fiber at $b$ is $\operatorname{Map}_B(b,a)$.

**Two lifts.** Let $J$ be the groupoid on two objects $0,1$ with exactly one morphism between any two objects. Since $J\simeq *$, the projection $J\to *$ is a [[static-right-fibration|static right fibration]]. The identity of the point has two lifts with target strictly equal to $1$, namely $0\to 1$ and $\mathrm{id}_1$. A unique isomorphism fixing the target relates them, so the anima of lifts is contractible.

In $[1]$ there is still a morphism between these lifts, but it is not invertible. The two lifts therefore lie in distinct connected components of the anima of lifts, so $[1]\to *$ is not a right fibration.

## Properties

**Fibers and transport.** Suppose $p\colon E\to B$ is a right fibration. By definition the comparison functor $(t,p_*)\colon\operatorname{Ar}(E)\to E\times_{B,t}\operatorname{Ar}(B)$ is an equivalence. For $e\in E_b$, its fiber at $(e,\mathrm{id}_b)$ is $(E_b)_{/e}$, so $(E_b)_{/e}\simeq *$. Every arrow in $E_b$ ending at $e$ is therefore equivalent to $\mathrm{id}_e$ and hence invertible. This explains why $E_b$ is an anima.

Now replace the identity by $u\colon b'\to b$. Fix the target $e$ of a lift and take its source $e'$. This takes a point of $E_b$ to one of $E_{b'}$.

![Above u from b′ to b, the target e is given. The dashed arrow and its source e′ are to be found.](#fig-2)
*The lift $\tilde u$ points in the same direction as $u$. Transport from $e$ to $e'$ runs in the opposite direction.*

More explicitly, let $\operatorname{Ar}(E)_u$ be the fiber of $p_*$ at $u$. By the defining pullback, the map $t$ below is an equivalence.

$$
E_{b'}\xleftarrow{s}\operatorname{Ar}(E)_u
\xrightarrow[\sim]{t} E_b.
$$

Thus $u^*=s\circ t^{-1}$ defines a pullback map $E_b\to E_{b'}$. In the overcategory example it sends $h$ to $hu$.

**Base change and straightening.** Since $\operatorname{Fun}([1],-)$ preserves pullbacks, pulling $p$ back along any functor $B'\to B$ gives another right fibration.

For a small category $B$, write $\mathsf{RFib}(B)$ for the category of right fibrations with small fibers, with functors over $B$ as morphisms. Sending $b$ to $E_b$ and $u$ to $u^*$ gives an anima-valued [[presheaf|presheaf]] $F$. The resulting [[straightening|straightening]] functor and its inverse, [[unstraightening|unstraightening]], give an equivalence

$$
\mathsf{RFib}(B)\simeq\operatorname{Fun}(B^{\mathrm{op}},\mathsf{An}).
$$

Pulling back a right fibration along $B'\to B$ corresponds to precomposition with $(B')^{\mathrm{op}}\to B^{\mathrm{op}}$.

## Connections

The projection $B_{/a}\to B$ corresponds to the representable presheaf $\operatorname{Map}_B(-,a)$. The coloring example takes $B=\mathsf{Set}$ and $a=A$, working in a larger universe for straightening.

Allowing $1$-truncated animae in place of discrete ones lets the fibers have nontrivial automorphisms. For example, vector bundles on each scheme $T$ and their isomorphisms form a groupoid. Pullback along maps of schemes gives a groupoid-valued presheaf. Since vector bundles and their isomorphisms glue over open covers, this presheaf is a Zariski stack.

## Supplements

### Limits and colimits of a presheaf

Let $p\colon E\to B$ correspond to the presheaf $F$. Its limit is the anima of natural transformations from the constant point to $F$. Since the constant point corresponds to $\mathrm{id}_B$, these transformations correspond to sections of $p$.

![The dashed section of p composes with p to give the identity up to natural equivalence](#fig-section)
*A section consists of $\sigma$ together with a natural equivalence $p\sigma\simeq\mathrm{id}_B$.*

$$
\lim_{B^{\mathrm{op}}} F\simeq\operatorname{Map}_{\mathsf{Cat}_{/B}}(\mathrm{id}_B,p).
$$

In the other direction, for an anima $K$, a natural transformation from $F$ to the constant presheaf $\operatorname{const}_K$ corresponds to a functor $E\to B\times K$ over $B$. Its first component is prescribed by $p$, and its second is any functor $E\to K$. Such a functor inverts all morphisms, so it factors through the [[geometric-realization-simplicial|geometric realization]] of $E$.

$$
\begin{aligned}
\operatorname{Map}_{\mathsf{An}}(\operatorname{colim}_{B^{\mathrm{op}}}F,K)
&\simeq\operatorname{Map}_{\mathsf{Cat}}(E,K)\\
&\simeq\operatorname{Map}_{\mathsf{An}}(|E|,K).
\end{aligned}
$$

Naturality in $K$ gives $\operatorname{colim}_{B^{\mathrm{op}}}F\simeq |E|$.

# 图源 / Figure sources

```tikz fig-color
\begin{tikzpicture}[>=stealth,line cap=round]
\foreach \x in {0,4.5}{
 \begin{scope}[shift={(\x,0)}]
 \node at (0,1.13) {$X$};
 \node at (2.5,1.13) {$Y$};
 \node at (1.15,1.13) {$u$};
 \draw[->] (.18,.6)--(2.28,.05);
 \draw[->] (.18,-.6)--(2.28,-.05);
 \fill[red!70!black] (0,.65) circle (3.1pt);
 \end{scope}
}
\fill[red!70!black] (0,-.65) circle (3.1pt) (2.5,0) circle (3.1pt);
\fill[blue!70!black] (4.5,-.65) circle (3.1pt);
\node at (7,0) {$?$};
\draw[gray!50] (3.55,-.9)--(3.55,1.33);
\end{tikzpicture}
```

```tikz fig-1
\begin{tikzcd}[row sep=2.4em,column sep=3.6em]
\operatorname{Ar}(E)\arrow[r,"p_*"]\arrow[d,"t"']\arrow[dr,phantom,"\lrcorner",very near start]&\operatorname{Ar}(B)\arrow[d,"t"]\\
E\arrow[r,"p"']&B
\end{tikzcd}
```

```tikz fig-lift
\begin{tikzcd}[column sep=3.5em,row sep=2.4em]
\{1\}\arrow[r,"e"]\arrow[d,hook]&E\arrow[d,"p"]\\
{[1]}\arrow[r,"u"']\arrow[ur,dashed,"\tilde u" description]&B
\end{tikzcd}
```

```tikz fig-over
\begin{tikzcd}[column sep=3.1em]
X\arrow[r,"u"]\arrow[dr,dashed,"hu"']&Y\arrow[d,"h"]\\
&A
\end{tikzcd}
```

```tikz fig-section
\begin{tikzcd}[column sep=3em]
B\arrow[r,dashed,"\sigma"]\arrow[dr,"\operatorname{id}_B"']&E\arrow[d,"p"]\\
&B
\end{tikzcd}
```

```tikz fig-2
\begin{tikzpicture}[scale=0.95, >=stealth]
  \fill[teal!8, rounded corners=14pt] (-0.72,1.25) rectangle (0.72,3.25);
  \draw[teal!65!black, thick, rounded corners=14pt] (-0.72,1.25) rectangle (0.72,3.25);
  \node[teal!65!black, anchor=south] at (0,3.3) {$E_{b'}\in\mathsf{An}$};
  \fill[teal!8, rounded corners=14pt] (2.48,1.25) rectangle (3.72,3.25);
  \draw[teal!65!black, thick, rounded corners=14pt] (2.48,1.25) rectangle (3.72,3.25);
  \node[teal!65!black, anchor=south] at (3.1,3.3) {$E_b\in\mathsf{An}$};
  \draw[red!62!black, densely dotted, thick] (0,2.25) circle (0.46);
  \fill[red!62!black] (0,2.32) circle (1.9pt);
  \node[red!62!black] at (0,2.02) {$e'$};
  \fill[red!62!black] (3.1,2.32) circle (2.2pt);
  \node[red!62!black] at (3.1,2.02) {$e$};
  \draw[->, very thick, red!62!black, dashed] (0.16,2.32) -- (2.94,2.32) node[midway, above=2pt] {$\tilde u$};
  \draw[->, teal!65!black, thick] (-1.1,2.32) -- (-1.1,0.25) node[midway, right=2pt] {$p$};
  \draw[thick] (-0.8,0) -- (3.85,0);
  \fill (0,0) circle (1.8pt) node[below=2pt] {$b'$};
  \fill (3.1,0) circle (1.8pt) node[below=2pt] {$b$};
  \draw[->, thick, teal!65!black] (0.2,0) -- (2.9,0) node[midway, above=1.5pt] {$u$};
  \node[anchor=west] at (3.95,0) {$B$};
\end{tikzpicture}
```

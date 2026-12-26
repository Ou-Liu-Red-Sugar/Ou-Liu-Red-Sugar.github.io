+++
order = 28
catalog_order = 36
related = ["simplicial-object", "totalization", "cech-nerve", "sheaf", "homotopy-coherent", "pro-constant-cosimplicial-object"]
glossary = ["I:cosimplicial object"]
keywords = ["余面映射", "余退化映射", "coface", "codegeneracy", "Amitsur", "余单纯恒等式"]
tags = ["GMMW", "GN4L"]

[[references]]
author = "The Stacks Project Authors"
title = "Dold-Kan for cosimplicial objects"
url = "https://stacks.math.columbia.edu/tag/019H"
lang = "en"
locators = [{locator = "§14.25"}]

[[references]]
author = "The Stacks Project Authors"
title = "Descent for modules"
url = "https://stacks.math.columbia.edu/tag/023M"
lang = "en"
locators = [{locator = "Lemma 35.3.6"}]
+++

# 余单纯对象

设 $U\to X$ 是覆盖，$\mathcal F$ 是预层。要比较 $U$ 上的截面在二重交叠 $U\times_X U$ 上的两次限制，先看两个投影 $p_0,p_1$ 和对角映射 $\delta$。

![两个投影从二重交叠指向 U，对角映射反向。对预层取值，三条箭头都反向。](#fig-restrictions)
*沿对角线再限制，两次都回到原截面，因为 $p_0\delta=p_1\delta=\operatorname{id}_U$。*

在三重交叠上，每次略去一个因子，就有三种方法投到二重交叠上。把所有重数的交叠放在一起，得到覆盖的 [[cech-nerve|Čech 脉]]。逐层取 $\mathcal F$ 的值，箭头反向，便得到**余单纯对象**。

## 定义

单形范畴 $\mathbb{\Delta}$ 的对象是有限非空全序集 $[n]=\{0<\cdots<n\}$，态射是保序映射。范畴 $\mathcal D$ 中的**余单纯对象**是函子
$$
Q^\bullet\colon\mathbb{\Delta}\longrightarrow\mathcal D,\qquad [n]\longmapsto Q^n.
$$

略去 $i$ 的单射 $\delta^i$ 诱导**余面映射**，把 $j,j+1$ 合并为 $j$ 的满射 $\sigma^j$ 诱导**余退化映射**。
$$
\begin{aligned}
d^i=Q(\delta^i)&\colon Q^{n-1}\to Q^n &&(n\ge1,\ 0\le i\le n),\\
s^j=Q(\sigma^j)&\colon Q^{n+1}\to Q^n &&(0\le j\le n).
\end{aligned}
$$

## 例子

**Amitsur 余单纯环.** 在经典交换环范畴中，给定环同态 $A\to B$，取 $Q^n=B^{\otimes_A(n+1)}$。余面映射在相应位置插入 $1$，余退化映射将相邻两项相乘。例如
$$
\begin{aligned}
d^0(b)&=1\otimes b,&d^1(b)&=b\otimes1,\\
s^0(b_0\otimes b_1)&=b_0b_1,\\
d^2d^0(b)&=1\otimes b\otimes1=d^0d^1(b).
\end{aligned}
$$

## 性质

**整体化.** 从对象 $T$ 到各层的态射要怎样相容，才能构成一个锥？若 $Q^\bullet$ 的极限存在，称它为 $Q^\bullet$ 的[[totalization|整体化]]。从 $T$ 到整体化的映射生象，自然等价于以 $T$ 为顶点的锥所成的生象。记 $\operatorname{const} T$ 为常值图表，则
$$
\begin{aligned}
\operatorname{Tot}(Q^\bullet)&=\lim_{\mathbb{\Delta}}Q^\bullet,\\
\operatorname{Map}_{\mathcal D}(T,\operatorname{Tot}(Q^\bullet))
&\simeq\operatorname{Map}_{\operatorname{Fun}(\mathbb{\Delta},\mathcal D)}
(\operatorname{const}T,Q^\bullet).
\end{aligned}
$$

![整体化向第零层投影。第零层到第一层有两条余面映射，反向有公共左逆。由第一层到第二层只画出三条余面映射。](#fig-1)
*第零层的投影与 $d^0,d^1$ 复合，都同伦于第一层的投影。*

**三重交叠.** 在开头的例子中，令 $\mathcal F$ 取值于 $\mathsf{An}$，取 $Q^n=\mathcal F(U^{\times_X(n+1)})$。此时 $d^0=p_1^*$，$d^1=p_0^*$，$s^0=\delta^*$。要给出整体化中的一点，除了 $x\in Q^0=\mathcal F(U)$，还要指定一条路径
$$
h\colon d^1(x)\simeq d^0(x).
$$
沿对角线限制时，要给出 $s^0(h)$ 到常值路径的同伦。在三重交叠上，$h$ 有三次限制。

![第一份截面到第二份的路径为 d²h，第二份到第三份为 d⁰h，第一份直接到第三份为 d¹h。](#fig-2)
*顶点处用余单纯恒等式认同同一截面的不同写法。*

三角形内部给出的同伦就是三重交叠上的[[cocycle-condition|上闭链条件]]。更高各层还要指定与这些同伦相容的高阶同伦。若 $\mathcal F$ 取值于 $\mathsf{Cat}$，逐层取[[core|核]]保持极限，所以上面的路径对应于对象间的等价。

**经典范畴.** 当 $\mathcal D$ 是经典范畴时，映射生象是静止的，同伦相容条件便化为等式。给出一个锥只需给出 $x\colon T\to Q^0$，使得 $d^0x=d^1x$。事实上，任取两个相邻顶点，它们都是同一条边的端点。沿对应的 $[1]\to[n]$ 应用这个等式，可见从 $x$ 沿任一顶点 $[0]\to[n]$ 得到的态射都相同。保序映射仍把顶点送到顶点，故这些态射构成锥。于是只要右边的等化子存在，就有
$$
\operatorname{Tot}(Q^\bullet)\cong\operatorname{Eq}(Q^0\overset{d^0}{\underset{d^1}{\rightrightarrows}}Q^1).
$$

**Amitsur 图表的下降.** 回到上例的环同态。当 $A\to B$ 忠实平坦时，$\operatorname{Spec} B\to\operatorname{Spec} A$ 是 fpqc 覆盖。这时 $Q^n$ 就是 $n+1$ 重交叠上的函数环。由忠实平坦下降，
$$
A\xrightarrow{\sim}\operatorname{Tot}(Q^\bullet)
\cong\{b\in B\mid1\otimes b=b\otimes1\}.
$$
局部化 $\mathbb Z\to B=\mathbb Z[1/2]$ 虽然平坦，在素谱上却漏掉了闭点 $(2)$。由于乘法给出 $B\otimes_{\mathbb Z}B\cong B$，两次限制相同。于是整体化中还含有 $1/2$，它并不来自整数。

## 关联

对 $Q^\bullet$ 取反函子，便得到 $\mathcal D^{\mathrm{op}}$ 中的[[simplicial-object|单纯对象]]。对于开头的覆盖，记 Čech 脉为 $U_\bullet$。预层 $\mathcal F$ 对这个覆盖满足下降，恰好是说下列典范映射是等价。
$$
\mathcal F(X)\longrightarrow\operatorname{Tot}\bigl(\mathcal F(U_\bullet)\bigr).
$$

若各阶所需的极限存在，把图表限制到 $[0],\ldots,[n]$ 组成的满子范畴后取极限，得到第 $n$ 阶部分整体化。若部分整体化塔在 $\operatorname{Pro}(\mathcal D)$ 中等价于常值对象，就称 $Q^\bullet$ 为[[pro-constant-cosimplicial-object|pro-常值余单纯对象]]。

## 补充

### 余单纯恒等式与上链复形

单形范畴中同一保序映射的不同分解，经过 $Q^\bullet$ 给出下列同伦。更长复合所需的相容数据也由函子给出。
$$
\begin{aligned}
d^j d^i&\simeq d^i d^{j-1} &&(i<j),\\
s^j s^i&\simeq s^i s^{j+1} &&(i\le j),\\
s^j d^i&\simeq
\begin{cases}
d^i s^{j-1} & i<j,\\
\operatorname{id} & i=j,j+1,\\
d^{i-1}s^j & i>j+1.
\end{cases}
\end{aligned}
$$

---

在 [[abelian-category|Abel 范畴]] $\mathcal A$ 中，这些同伦化为等式。令
$$
\partial^n=\sum_{i=0}^{n+1}(-1)^i d^i\colon Q^n\longrightarrow Q^{n+1}.
$$
第一组等式把 $\partial^{n+1}\partial^n$ 的各项配成符号相反的对，故复合为零。由最后一组等式，$s^j\partial^n$ 中指标为 $j$ 和 $j+1$ 的两项相消，其余项都经过余退化映射。因此下列各项组成子复形。
$$
N^nQ=\bigcap_{j=0}^{n-1}\ker(s^j\colon Q^n\to Q^{n-1}),\qquad N^0Q=Q^0.
$$

---

对偶 Dold–Kan 定理给出等价
$$
N\colon\operatorname{Fun}(\mathbb{\Delta},\mathcal A)
\xrightarrow{\sim}\mathrm{Ch}^{\ge0}(\mathcal A).
$$
Stacks Project 在 §14.25 中对 $Q^n$ 取商，除去 $d^0,\ldots,d^{n-1}$ 的像之和。要和这里的写法对照，依次对 $j=n-1,\ldots,0$ 施行 $1-d^j s^j$。第 $j$ 步的像落在 $\ker s^j$ 中，且仍满足此前各步施加的条件。这个复合在 $N^nQ$ 上是恒等，且消去上述各个 $d^i$ 的像，因而取商映射限制在 $N^nQ$ 上是同构。在第 $n+1$ 层取商后，交错和只剩 $(-1)^{n+1}d^{n+1}$，正是商复形的微分。

# cosimplicial object

Let $U\to X$ be a cover and $\mathcal F$ a presheaf. A section over $U$ has two restrictions to the double overlap $U\times_X U$. To compare them, consider the projections $p_0,p_1$ and the diagonal $\delta$.

![The two projections go to U and the diagonal goes back to the overlap. Applying the presheaf reverses all three arrows.](#fig-restrictions)
*Restricting along the diagonal recovers the original section in either case, since $p_0\delta=p_1\delta=\operatorname{id}_U$.*

Omitting one factor at a time gives three projections from the triple overlap to the double overlap. The overlaps in all degrees form the [[cech-nerve|Čech nerve]] of the cover. Applying $\mathcal F$ in each degree reverses the arrows and gives a **cosimplicial object**.

## Definition

The simplex category $\mathbb{\Delta}$ has objects the finite nonempty ordinals $[n]=\{0<\cdots<n\}$ and morphisms the order-preserving maps. A **cosimplicial object** in a category $\mathcal D$ is a functor
$$
Q^\bullet\colon\mathbb{\Delta}\longrightarrow\mathcal D,\qquad [n]\longmapsto Q^n.
$$

The injection $\delta^i$ skipping $i$ induces a **coface map**. The surjection $\sigma^j$ merging $j,j+1$ into $j$ induces a **codegeneracy map**.
$$
\begin{aligned}
d^i=Q(\delta^i)&\colon Q^{n-1}\to Q^n &&(n\ge1,\ 0\le i\le n),\\
s^j=Q(\sigma^j)&\colon Q^{n+1}\to Q^n &&(0\le j\le n).
\end{aligned}
$$

## Examples

**The Amitsur cosimplicial ring.** Given a homomorphism $A\to B$ of ordinary commutative rings, take $Q^n=B^{\otimes_A(n+1)}$. Cofaces insert $1$ and codegeneracies multiply adjacent factors. For instance,
$$
\begin{aligned}
d^0(b)&=1\otimes b,&d^1(b)&=b\otimes1,\\
s^0(b_0\otimes b_1)&=b_0b_1,\\
d^2d^0(b)&=1\otimes b\otimes1=d^0d^1(b).
\end{aligned}
$$

## Properties

**Totalization.** What makes a family of maps from $T$ to the terms of $Q^\bullet$ into a cone? The limit of $Q^\bullet$, when it exists, is called the [[totalization|totalization]]. Maps from $T$ to the totalization correspond naturally to cones with vertex $T$. Writing $\operatorname{const} T$ for the constant diagram, we have
$$
\begin{aligned}
\operatorname{Tot}(Q^\bullet)&=\lim_{\mathbb{\Delta}}Q^\bullet,\\
\operatorname{Map}_{\mathcal D}(T,\operatorname{Tot}(Q^\bullet))
&\simeq\operatorname{Map}_{\operatorname{Fun}(\mathbb{\Delta},\mathcal D)}
(\operatorname{const}T,Q^\bullet).
\end{aligned}
$$

![Totalization projects to degree zero. The two cofaces to degree one share a left inverse. Only cofaces are shown from degree one to degree two.](#fig-1)
*Composing the projection in degree zero with either coface gives a map homotopic to the projection in degree one.*

**Triple overlaps.** Take the presheaf in the opening example to be $\mathsf{An}$-valued and set $Q^n=\mathcal F(U^{\times_X(n+1)})$. Then $d^0=p_1^*$, $d^1=p_0^*$ and $s^0=\delta^*$. A point of the totalization specifies a section $x\in Q^0=\mathcal F(U)$ together with a path
$$
h\colon d^1(x)\simeq d^0(x).
$$
On the diagonal, the data include a homotopy from $s^0(h)$ to the constant path. On the triple overlap, $h$ has three restrictions.

![The paths from the first copy to the second and from the second to the third are d²h and d⁰h. The direct path is d¹h.](#fig-2)
*The cosimplicial identities identify the different descriptions of each vertex.*

The homotopy filling the triangle witnesses the [[cocycle-condition|cocycle condition]]. Higher degrees require coherent higher homotopies. When $\mathcal F$ takes values in $\mathsf{Cat}$, taking [[core|cores]] degreewise preserves the limit, so the paths above correspond to equivalences of objects.

**Ordinary categories.** In an ordinary category the mapping animae are discrete, so coherent homotopies reduce to equalities. A cone amounts to a map $x\colon T\to Q^0$ with $d^0x=d^1x$. Indeed, consecutive vertices are endpoints of an edge. Applying the map induced by that edge $[1]\to[n]$ to this equality shows that every vertex $[0]\to[n]$ gives the same composite with $x$. These composites form a cone since order-preserving maps take vertices to vertices. Thus whenever the equalizer exists,
$$
\operatorname{Tot}(Q^\bullet)\cong\operatorname{Eq}(Q^0\overset{d^0}{\underset{d^1}{\rightrightarrows}}Q^1).
$$

**Descent for the Amitsur diagram.** Return to the ring map above. If $A\to B$ is faithfully flat, then $\operatorname{Spec} B\to\operatorname{Spec} A$ is an fpqc cover. Now $Q^n$ is the ring of functions on the $(n+1)$-fold overlap. Faithfully flat descent gives
$$
A\xrightarrow{\sim}\operatorname{Tot}(Q^\bullet)
\cong\{b\in B\mid1\otimes b=b\otimes1\}.
$$
The localization $\mathbb Z\to B=\mathbb Z[1/2]$ is flat but misses the closed point $(2)$ on spectra. Multiplication identifies $B\otimes_{\mathbb Z}B$ with $B$, so the two restrictions agree. The totalization therefore contains $1/2$, which does not come from an integer.

## Connections

Reversing the arrows gives a [[simplicial-object|simplicial object]] in $\mathcal D^{\mathrm{op}}$. Write $U_\bullet$ for the Čech nerve in the opening example. Descent for this cover means that the canonical map below is an equivalence.
$$
\mathcal F(X)\longrightarrow\operatorname{Tot}\bigl(\mathcal F(U_\bullet)\bigr).
$$

Assume the following limits exist. Restricting to the full subcategory on $[0],\ldots,[n]$ before taking the limit gives the $n$th partial totalization. We call $Q^\bullet$ a [[pro-constant-cosimplicial-object|pro-constant cosimplicial object]] if this tower of partial totalizations is equivalent to a constant object in $\operatorname{Pro}(\mathcal D)$.

## Supplements

### Cosimplicial identities and cochain complexes

Different factorizations of the same order-preserving map give the following homotopies under $Q^\bullet$. The functor also supplies all higher coherences for longer composites.
$$
\begin{aligned}
d^j d^i&\simeq d^i d^{j-1} &&(i<j),\\
s^j s^i&\simeq s^i s^{j+1} &&(i\le j),\\
s^j d^i&\simeq
\begin{cases}
d^i s^{j-1} & i<j,\\
\operatorname{id} & i=j,j+1,\\
d^{i-1}s^j & i>j+1.
\end{cases}
\end{aligned}
$$

---

In an [[abelian-category|abelian category]] $\mathcal A$ these homotopies reduce to equalities. Put
$$
\partial^n=\sum_{i=0}^{n+1}(-1)^i d^i\colon Q^n\longrightarrow Q^{n+1}.
$$
The first identity pairs the terms in $\partial^{n+1}\partial^n$ with opposite signs, giving zero. By the last identity, two consecutive terms in $s^j\partial^n$ cancel and every other term factors through a codegeneracy. Hence the following terms form a subcomplex.
$$
N^nQ=\bigcap_{j=0}^{n-1}\ker(s^j\colon Q^n\to Q^{n-1}),\qquad N^0Q=Q^0.
$$

---

The dual Dold–Kan theorem gives an equivalence
$$
N\colon\operatorname{Fun}(\mathbb{\Delta},\mathcal A)
\xrightarrow{\sim}\mathrm{Ch}^{\ge0}(\mathcal A).
$$
Section 14.25 of the Stacks Project instead takes the quotient of $Q^n$ by the sum of the images of $d^0,\ldots,d^{n-1}$. To compare the constructions, apply $1-d^j s^j$ successively for $j=n-1,\ldots,0$. Each step lands in $\ker s^j$ while preserving the conditions already imposed. The composite fixes $N^nQ$ and kills the indicated coface images, so the quotient map restricts to an isomorphism on $N^nQ$. In the quotient in degree $n+1$, the alternating sum reduces to $(-1)^{n+1}d^{n+1}$, the differential of the quotient complex.

# 图源 / Figure sources

```tikz fig-restrictions
\begin{tikzcd}[row sep=4.4em,column sep=4.5em]
U \arrow[r,"\delta" description] & U\times_X U\arrow[l,shift left=2.5ex,"p_1"]\arrow[l,shift right=2.5ex,"p_0"']\\
\mathcal F(U) \arrow[r,shift left=2.5ex,"p_0^*"] \arrow[r,shift right=2.5ex,"p_1^*"'] &\mathcal F(U\times_X U)\arrow[l,"\delta^*" description]
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[column sep=3.8em, row sep=2.2em]
\operatorname{Tot}(Q^\bullet) \arrow[r, "\mathrm{ev}_0"] & Q^0 \arrow[r, shift left=2.3ex, "d^0"] \arrow[r, shift right=2.3ex, "d^1"'] & Q^1 \arrow[l, "s^0" description] \arrow[r, shift left=2.6ex, "d^0"] \arrow[r, "d^1" description] \arrow[r, shift right=2.6ex, "d^2"'] & Q^2
\end{tikzcd}
```

```tikz fig-2 zh
\begin{tikzpicture}[scale=1.05, >=stealth]
\coordinate (A) at (0,0);
\coordinate (B) at (1.9,1.35);
\coordinate (C) at (3.8,0);
\fill[teal!8] (A) -- (B) -- (C) -- cycle;
\draw[->, thick, teal!65!black] (A) -- (B) node[midway, above left=-1pt, font=\small] {$d^2(h)$};
\draw[->, thick, teal!65!black] (B) -- (C) node[midway, above right=-1pt, font=\small] {$d^0(h)$};
\draw[->, thick, red!62!black] (A) -- (C) node[midway, below=3pt, font=\small] {$d^1(h) \simeq d^0(h)\circ d^2(h)$};
\fill[black] (A) circle (1.8pt) node[left=3pt, font=\small] {$d^1 d^1(x)$};
\fill[black] (B) circle (1.8pt) node[above=3pt, font=\small] {$d^2 d^0(x)\simeq d^0 d^1(x)$};
\fill[black] (C) circle (1.8pt) node[right=3pt, font=\small] {$d^0 d^0(x)$};
\node[font=\scriptsize, teal!65!black] at (1.9,0.52) {$\text{二单形填充}$};
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[scale=1.05, >=stealth]
\coordinate (A) at (0,0);
\coordinate (B) at (1.9,1.35);
\coordinate (C) at (3.8,0);
\fill[teal!8] (A) -- (B) -- (C) -- cycle;
\draw[->, thick, teal!65!black] (A) -- (B) node[midway, above left=-1pt, font=\small] {$d^2(h)$};
\draw[->, thick, teal!65!black] (B) -- (C) node[midway, above right=-1pt, font=\small] {$d^0(h)$};
\draw[->, thick, red!62!black] (A) -- (C) node[midway, below=3pt, font=\small] {$d^1(h) \simeq d^0(h)\circ d^2(h)$};
\fill[black] (A) circle (1.8pt) node[left=3pt, font=\small] {$d^1 d^1(x)$};
\fill[black] (B) circle (1.8pt) node[above=3pt, font=\small] {$d^2 d^0(x)\simeq d^0 d^1(x)$};
\fill[black] (C) circle (1.8pt) node[right=3pt, font=\small] {$d^0 d^0(x)$};
\node[font=\scriptsize, teal!65!black] at (1.9,0.52) {$\text{2-simplex filler}$};
\end{tikzpicture}
```

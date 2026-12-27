+++
order = 53
catalog_order = 168
related = ["nerve-category", "simplicial-anima", "complete-segal-anima", "homotopy-coherent", "category", "span", "algebraic-pattern", "simplicial-object"]
glossary = ["I:Segal condition"]
passages = [
  { url = "/notes/basic-concepts-on-higher-algebra/#segal-object", order = 30 },
]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/complete-segal-animae/segal-animae-and-univalence/index.html"
lang = "en"
locators = [{locator = "Definitions 25.1.1–2, 25.1.5 and Example 25.1.6"}]

+++

# Segal 条件

从经典范畴的交换三角形里擦去一条边，剩下的两条边还能决定原来的三角形吗？这要看擦去哪一条。

![实线箭头 f、g 首尾相接，从第一个顶点到第三个顶点的复合用虚线表示](#fig-triangle)
*擦去虚线边，剩下的 $f,g$ 就能确定它。若擦去 $g$，只知道 $f$ 和 $gf$，一般就不能恢复 $g$。*

在单纯生象中，要使 $f,g$ 首尾相接，还要指定从 $f$ 的终点到 $g$ 的起点的路径。给定这些数据后，二维的 **Segal 条件**要求把它们补成三角形的所有方法组成可缩生象。

把三角形换成 $n$ 维单形，只保留连接相邻顶点的 $n$ 条边及其相接的方式，能否同样补回整个单形？Segal 条件要求在每一维都能这样做。

## 定义

设 $\mathcal C$ 是有拉回的范畴，$X\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathcal C$ 是[[simplicial-object|单纯对象]]。对 $1\le i\le n$，记 $\rho_i\colon[1]\hookrightarrow[n]$ 为选出顶点 $i-1,i$ 的保序单射。沿这些单射限制，得到 **Segal 映射**

$$
\sigma_n=(\rho_1^*,\ldots,\rho_n^*)\colon
X_n\longrightarrow
\underbrace{X_1\times_{X_0}\cdots\times_{X_0}X_1}_{n}.
$$

每次拉回用前一条边的终点 $d_0$ 和后一条边的起点 $d_1$。若对每个 $n\ge 2$，$\sigma_n$ 都是等价，就称 $X$ 满足 **Segal 条件**。当 $\mathcal C=\mathsf{An}$ 时，称这样的[[simplicial-anima|单纯生象]]为 **Segal 生象**。

## 例子

**范畴的脉.** 经典范畴 $C$ 的集合值脉 $N^{\mathrm{set}}(C)$ 满足 Segal 条件。对相邻边作复合，就得到其余各边。结合律保证无论怎样加括号都得到同一条边，所以每个 $\sigma_n$ 都是双射。

一般地，范畴 $C$ 的生象值[[nerve-category|脉]]为

$$
N(C)_n=\operatorname{Fun}([n],C)^\simeq.
$$

在 $\mathsf{Cat}$ 中，$[n]$ 可由 $n$ 个 $[1]$ 首尾相接，逐次作推出得到。函子 $\operatorname{Map}_{\mathsf{Cat}}(-,C)$ 把这些推出变成拉回，正好给出 Segal 等价。

**伸展.** 设 $\mathcal C$ 有拉回。在[[span|伸展]]范畴中，若要复合下图中的两个伸展，就要补出中间的拉回方块。

![两个伸展的共同端点是 x₁，虚线从待选的 P 分别指向 Y 和 Z](#fig-span)
*取 $P=Y\times_{x_1}Z$，沿图的两侧作复合，就得到伸展 $x_0\leftarrow P\to x_2$。*

这里要选的是整个拉回锥，包括两个投影和交换同伦。由拉回的泛性质，所有这样的选择组成可缩生象。对更长的伸展串逐次作拉回，拉回方块的粘贴律保证所得的大方块也都是拉回方块。

## 性质

**复合与单位.** 设 $X$ 为 Segal 生象。对二单形取 $d_2,d_0$，分别得到开头三角形里的 $f,g$。取 $d_1$ 就留下长边。

![右下方的拉回记录两条边怎样相接，左上方经由 X₂ 取长边得到复合](#fig-1)
*虚线表示复合。先取 $\sigma_2=(d_2,d_0)$ 的逆，再取 $d_1$。*

重复顶点 $x$ 得到恒等态射 $s_0(x)$。对 $f\colon x\to y$ 重复起点或终点，分别得到二单形 $s_0(f)$ 和 $s_1(f)$。它们的长边都是 $f$，故

$$
f\circ s_0(x)\simeq f\simeq s_0(y)\circ f.
$$

**结合律.** 把第三条箭头 $h$ 接在 $g$ 后面，指定从 $g$ 的终点到 $h$ 的起点的路径。三维的 Segal 条件说，给定这三条箭头和用来匹配端点的两条路径后，把它们补成三单形的所有方法组成可缩生象。

![三条相邻边标 f、g、h，两条虚线分别是前两步和后两步的复合，两种括号的结果共用红边](#fig-2)
*面 $012$ 和 $123$ 给出两条虚线边。面 $023$ 给出 $h\circ(g\circ f)$ 到红边 $03$ 的同伦，面 $013$ 给出 $(h\circ g)\circ f$ 到同一条边的同伦。*

这就给出了结合同伦。再接上一条箭头时，四单形的各个三维面给出的结合同伦也要彼此相容。所有更高维的 Segal 条件一起保证了复合的[[homotopy-coherent|高阶相容性]]。

## 关联

**完备性.** Segal 条件决定怎样复合，等价态射能否由 $X_0$ 中的路径给出，还要另外检验。设 $J$ 是有两个对象、任意两对象之间恰有一条态射的群胚。把它的集合值脉逐层看成静止生象，便得到 Segal 生象。两个对象之间有同构，$X_0$ 中的两个点之间却没有路径。

记 $X_1^{\mathrm{eq}}$ 为等价态射组成的子生象。若 $s_0\colon X_0\to X_1^{\mathrm{eq}}$ 是等价，就得到[[complete-segal-anima|完备 Segal 生象]]。

**单个对象.** 若 $X_0\simeq *$，相邻边的端点自动匹配，Segal 等价就化为 $X_n\simeq X_1^n$。这正是[[algebraic-pattern|代数模式]] $\mathsf{Assoc}$ 中给出乘法的情形。

## 补充

### 二维条件的限度

在集合 $M=\{1,a,b\}$ 上定义有单位元 $1$ 的运算，规定

$$
aa=b,\qquad ab=a,\qquad ba=b,\qquad bb=a.
$$

给 $[n]$ 的每条边 $i\to j$ 标上 $m_{ij}\in M$，要求

$$
m_{ii}=1,\qquad m_{ik}=m_{ij}m_{jk}\quad(i\le j\le k).
$$

所有这样的标法组成静止生象 $X_n$。沿保序映射 $\theta\colon[r]\to[n]$ 把标号拉回为 $m_{\theta(i),\theta(j)}$，就得到单纯生象 $X$。任意两条相邻边的标号都唯一决定三角形的第三条边，所以 $\sigma_2$ 是双射。

现在给 $01,12,23$ 都标上 $a$。面 $012,123$ 迫使 $02,13$ 都标上 $b$。再看另外两个面，它们对同一条边 $03$ 的要求互相矛盾。

$$
\begin{aligned}
023\colon\quad m_{03}&=(aa)a=ba=b,\\
013\colon\quad m_{03}&=a(aa)=ab=a.
\end{aligned}
$$

因此 $\sigma_3$ 在 $(a,a,a)$ 处的纤维为空。

# Segal condition

If we erase an edge of a commutative triangle in an ordinary category, do the other two determine the triangle? That depends on which edge we erase.

![Solid arrows f and g meet at the middle vertex. A dashed arrow runs from the first vertex to the last.](#fig-triangle)
*The solid edges $f,g$ determine the dashed one. If we erase $g$ instead, knowing $f$ and $gf$ need not determine $g$.*

In a simplicial anima, to match $f$ and $g$ we also specify a path from the target of $f$ to the source of $g$. The **Segal condition** in degree two says that the anima of ways to complete these data to a triangle is contractible.

For an $n$-simplex, can we recover the entire simplex in the same way from the $n$ consecutive edges and the paths matching their endpoints? The Segal condition requires this in every degree.

## Definition

Let $\mathcal C$ be a category with pullbacks and $X\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathcal C$ a [[simplicial-object|simplicial object]]. For $1\le i\le n$, let $\rho_i\colon[1]\hookrightarrow[n]$ select vertices $i-1,i$. Restriction along these maps gives the **Segal map**

$$
\sigma_n=(\rho_1^*,\ldots,\rho_n^*)\colon
X_n\longrightarrow
\underbrace{X_1\times_{X_0}\cdots\times_{X_0}X_1}_{n}.
$$

Each pullback matches the target $d_0$ of the preceding edge with the source $d_1$ of the next. The object $X$ satisfies the **Segal condition** if $\sigma_n$ is an equivalence for every $n\ge 2$. For $\mathcal C=\mathsf{An}$, such a [[simplicial-anima|simplicial anima]] is called a **Segal anima**.

## Examples

**Nerves.** The set-valued nerve $N^{\mathrm{set}}(C)$ of an ordinary category $C$ satisfies the Segal condition. Composing consecutive edges recovers every other edge. Associativity makes the result independent of the parenthesization, so each $\sigma_n$ is a bijection.

More generally, the anima-valued [[nerve-category|nerve]] of a category $C$ is given by

$$
N(C)_n=\operatorname{Fun}([n],C)^\simeq.
$$

In $\mathsf{Cat}$ the category $[n]$ is an iterated pushout of $n$ copies of $[1]$ joined end to end. Applying $\operatorname{Map}_{\mathsf{Cat}}(-,C)$ turns these pushouts into pullbacks, giving precisely the Segal equivalences.

**Spans.** Suppose $\mathcal C$ has pullbacks. In its category of [[span|spans]], composing the two spans below amounts to completing the central pullback square.

![Two spans meet at x₁. Dashed arrows run from the new vertex P to Y and Z.](#fig-span)
*Take $P=Y\times_{x_1}Z$. Composing along the two outer sides gives the span $x_0\leftarrow P\to x_2$.*

We choose an entire pullback cone, including its two projections and the homotopy making the square commute. By the universal property of the pullback these choices form a contractible anima. For a longer string of spans we take successive pullbacks. The pasting law ensures that the larger squares are pullbacks too.

## Properties

**Composition and units.** Let $X$ be a Segal anima. On a $2$-simplex the faces $d_2,d_0$ give $f,g$ in the opening triangle, while $d_1$ gives the long edge.

![The lower right pullback records how the edges meet. The upper left triangle recovers the long edge via X₂.](#fig-1)
*The dashed map is composition. It applies an inverse of $\sigma_2=(d_2,d_0)$ followed by $d_1$.*

Repeating a vertex $x$ gives the identity $s_0(x)$. Repeating the source or target of $f\colon x\to y$ gives the $2$-simplices $s_0(f)$ and $s_1(f)$, respectively. Both have long edge $f$, so

$$
f\circ s_0(x)\simeq f\simeq s_0(y)\circ f.
$$

**Associativity.** Append a third arrow $h$ and specify a path from the target of $g$ to the source of $h$. With the three arrows and the two matching paths fixed, the Segal condition in degree three says that the anima of completions to a $3$-simplex is contractible.

![The three consecutive edges are f, g and h. The two dashed composites enter two triangles with the same red edge.](#fig-2)
*Faces $012$ and $123$ give the dashed edges. Faces $023$ and $013$ give homotopies from $h\circ(g\circ f)$ and $(h\circ g)\circ f$, respectively, to the same red edge $03$.*

This gives an associativity homotopy. With a fourth arrow, the $3$-faces of a $4$-simplex supply compatible associativity homotopies. The Segal conditions in all degrees provide the [[homotopy-coherent|higher coherences]] for composition.

## Connections

**Completeness.** The Segal condition determines how to compose arrows. Whether every equivalence comes from a path in $X_0$ is a separate question. Let $J$ be the groupoid with two objects and exactly one morphism between any two objects. Viewing its set-valued nerve levelwise as a static anima gives a Segal anima. The two objects are isomorphic, yet no path connects their vertices in $X_0$.

Write $X_1^{\mathrm{eq}}$ for the subanima of equivalences. If $s_0\colon X_0\to X_1^{\mathrm{eq}}$ is an equivalence, $X$ is a [[complete-segal-anima|complete Segal anima]].

**One object.** If $X_0\simeq *$, the endpoints match automatically and the Segal equivalences reduce to $X_n\simeq X_1^n$. This is the Segal condition for multiplication in the [[algebraic-pattern|algebraic pattern]] $\mathsf{Assoc}$.

## Supplements

### Why degree two does not suffice

On the set $M=\{1,a,b\}$, take a binary operation with unit $1$ and put

$$
aa=b,\qquad ab=a,\qquad ba=b,\qquad bb=a.
$$

Label each edge $i\to j$ of $[n]$ by $m_{ij}\in M$, subject to

$$
m_{ii}=1,\qquad m_{ik}=m_{ij}m_{jk}\quad(i\le j\le k).
$$

Let $X_n$ be the static anima of all such labelings. Pulling the labels back along $\theta\colon[r]\to[n]$ by the rule $m_{\theta(i),\theta(j)}$ defines a simplicial anima $X$. Any two consecutive edge labels determine the third label of a triangle uniquely, so $\sigma_2$ is a bijection.

Now label $01,12,23$ by $a$. Faces $012,123$ force the labels of $02,13$ to be $b$. The other two faces impose incompatible requirements on the same edge $03$.

$$
\begin{aligned}
023\colon\quad m_{03}&=(aa)a=ba=b,\\
013\colon\quad m_{03}&=a(aa)=ab=a.
\end{aligned}
$$

Thus the fiber of $\sigma_3$ over $(a,a,a)$ is empty.

# 图源 / Figure sources

```tikz fig-triangle
\begin{tikzcd}[column sep=2.3em,row sep=1.7em]
&x_1\arrow[dr,"g"]&\\
x_0\arrow[ur,"f"]\arrow[rr,dashed,"g\circ f"']&&x_2
\end{tikzcd}
```

```tikz fig-span
\begin{tikzcd}[column sep=1.35em,row sep=1.85em]
&&P\arrow[dl,dashed]\arrow[dr,dashed]&&\\
&Y\arrow[dl]\arrow[dr]&&Z\arrow[dl]\arrow[dr]&\\
x_0&&x_1&&x_2
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[column sep=2.9em, row sep=2.3em]
X_1 & X_2 \arrow[l, "d_1"'] \arrow[d, "{(d_2,d_0)}", "\simeq"'] & \\
& X_1 \times_{X_0} X_1 \arrow[ul, dashed, "\circ"'] \arrow[r, "\mathrm{pr}_2"] \arrow[d, "\mathrm{pr}_1"'] \arrow[dr, phantom, "\lrcorner", very near start] & X_1 \arrow[d, "d_1"] \\
& X_1 \arrow[r, "d_0"'] & X_0
\end{tikzcd}
```

```tikz fig-2
\begin{tikzpicture}[scale=1.05, >=Latex]
\coordinate (x0) at (0,0);
\coordinate (x1) at (1.28,2.50);
\coordinate (x2) at (4.12,2.50);
\coordinate (x3) at (5.4,0);
\fill[teal!8] (x0) -- (x1) -- (x2) -- (x3) -- cycle;
\draw[dashed, gray!56!black, ->, shorten >=4pt, shorten <=4pt] (x0) -- node[pos=0.30, above, sloped, font=\footnotesize] {$g\circ f$} (x2);
\draw[dashed, gray!56!black, ->, shorten >=4pt, shorten <=4pt] (x1) -- node[pos=0.70, above, sloped, font=\footnotesize] {$h\circ g$} (x3);
\draw[teal!65!black, line width=1.0pt, ->, shorten >=4pt, shorten <=4pt] (x0) -- node[above left, font=\small] {$f$} (x1);
\draw[teal!65!black, line width=1.0pt, ->, shorten >=4pt, shorten <=4pt] (x1) -- node[above, font=\small] {$g$} (x2);
\draw[teal!65!black, line width=1.0pt, ->, shorten >=4pt, shorten <=4pt] (x2) -- node[above right, font=\small] {$h$} (x3);
\draw[red!62!black, line width=1.05pt, ->, shorten >=4pt, shorten <=4pt] (x0) -- node[below, font=\footnotesize] {$(h\circ g)\circ f \simeq h\circ(g\circ f)$} (x3);
\foreach \p/\pos/\lbl in {x0/below left/x_0, x1/above/x_1, x2/above right/x_2, x3/below right/x_3} {
  \fill[black] (\p) circle (1.5pt);
  \node[\pos, font=\small] at (\p) {$\lbl$};
}
\end{tikzpicture}
```

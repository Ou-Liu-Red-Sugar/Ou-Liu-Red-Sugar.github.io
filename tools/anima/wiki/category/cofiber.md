+++
order = 1
catalog_order = 329
related = ["pushout", "wedge", "suspension", "thom-space", "stable-category", "zero-object", "fiber", "disjoint-basepoint"]
tags = ["GQ59", "G7TH", "GN2K"]
use_order = { G7TH = 27 }
passages = [
  { url = "/notes/introduction-to-algebraic-k-theory/#waldhausen-s-dot", order = 25 },
]

[[references]]
author = "The Stacks Project Authors"
title = "Cones and termwise split sequences"
url = "https://stacks.math.columbia.edu/tag/014E"
lang = "en"
locators = [{ locator = "Definition 13.9.1 (014E)" }]
+++

# 余纤维

给定模同态 $f\colon A\to X$，哪些同态 $g\colon X\to Y$ 满足 $g\circ f=0$？这个条件等价于 $g$ 在 $\operatorname{im}f$ 上取零。因而每个这样的 $g$ 都唯一地经由商映射 $q$ 分解。
$$
X\xrightarrow{q}X/\operatorname{im}f\xrightarrow{\bar g}Y,\qquad g=\bar g\circ q.
$$
这里的商模就是 $f$ 的[[cokernel|余核]]。

如果把模换成带基点生象，除了要求 $g\circ f$ 同伦于零态射，还可以指定从 $g\circ f$ 到零态射的同伦。即使复合已经是零态射，这项选择也可能有许多种。

例如，取带基点的两点集 $S^0=\{*,a\}$ 和带基点的圆周 $S^1$，考虑
$$
S^0\xrightarrow{f}*\xrightarrow{g}S^1.
$$
在从 $g\circ f$ 到自身的带基点同伦中，基点始终不动，$a$ 的像却可以绕圆周任意多圈。环绕数不同的同伦无法在固定两端的条件下彼此形变。

我们想把这些同伦也记下来。为此，要找一个对象，使得从它映到 $Y$ 就相当于给出 $g$ 和一条把 $g\circ f$ 同伦到零的路径。这个对象就是 $f$ 的**余纤维**。

## 定义

设 $\mathcal C$ 是带基点范畴，$*$ 是它的[[zero-object|零对象]]。给定态射 $f\colon A\to X$，若下图的[[pushout|推出]]存在，就称所得的对象 $Q$ 为 $f$ 的**余纤维**。

![沿 f 和从 A 到零对象的态射作推出，得到 Q。从 X 到 Q 的典范态射为 q。](#fig-1)

$$
Q=\operatorname{cofib}(f)= X\sqcup_A *.
$$
图中的 $q$ 是从 $X$ 到余纤维的典范态射。方块还给出了零同伦 $q\circ f\simeq 0$。

## 等价刻画

从推出方块的各个对象映到 $Y$，就得到映射生象的[[pullback-category|拉回]]方块。为简洁起见，记 $M(B)=\operatorname{Map}_{\mathcal C}(B,Y)$。

![沿 f 预复合把 M(X) 映到 M(A)，在零态射处取纤维就得到 M(Q)。](#fig-2)

因为 $*$ 是始对象，$M(*)$ 可缩。沿 $A\to *$ 预复合，就在 $M(A)$ 中选出了零态射。因此
$$
M(Q)\simeq\operatorname{fib}_0\bigl(f^*\colon M(X)\to M(A)\bigr).
$$
右边的点由态射 $g\colon X\to Y$ 和 $M(A)$ 中从 $g\circ f$ 到零态射的路径组成。这个等价对 $Y$ 自然，因而刻画了余纤维的泛性质。

## 例子

**余核.** 在带基点的经典范畴中，映射生象都是静止的。只有当 $g\circ f=0$ 时，才有从 $g\circ f$ 到零态射的路径，此时所有这样的路径组成可缩生象。因此从 $Q$ 到 $Y$ 的态射恰好对应于满足 $g\circ f=0$ 的态射 $g\colon X\to Y$。这就是余核的泛性质。

**纬悬.** 在带基点生象范畴 $\mathsf{An}_*$ 中取 $f\colon A\to *$。对任意带基点生象 $Y$，从 $*$ 到 $Y$ 的映射组成可缩生象。取基点映射后，指定零同伦就相当于在 $\operatorname{Map}_*(A,Y)$ 中指定一条以零态射为基点的环路。这也正是从[[suspension|纬悬]]映到 $Y$ 所需的数据。事实上，按定义有
$$
\operatorname{cofib}(A\to *)=*\sqcup_A *=\Sigma A.
$$
取 $A=S^0$，便得到圆周。引言中环路的环绕数也就是相应映射 $S^1\to S^1$ 的度数。如果改在带基点集合范畴中作同一个推出，结果只有一个点。

**圆盘的边界.** 在圆周上选一点作为 $S^1$ 和闭圆盘 $D^2$ 的共同基点。圆盘能沿直线收缩到这一点，所以在 $\mathsf{An}_*$ 中，边界包含 $i$ 的余纤维满足
$$
\begin{aligned}\operatorname{cofib}(i)&=D^2\sqcup_{S^1}*\\&\simeq *\sqcup_{S^1}*\simeq S^2.\end{aligned}
$$

要在图中看出零同伦，可以从圆周上每一点向同一个顶点连一条线段。各点沿线段移到顶点，这些线段合起来就组成了圆周上的锥。

![左图是沿红色圆周贴了锥的圆盘，蓝线段从基点 b 连到锥顶 v。右图把锥压成球面的北极。](#fig-3)
*左图画出沿边界接锥的构造。右图把整个锥压成一点，得到 $D^2/S^1$。*

图中先画出未约化的锥。若要同伦始终固定基点，只需把图中从基点 $b$ 连到锥顶 $v$ 的蓝色线段压成一点。这条线段是可缩子复形，因此这一步不改变同伦型。

沿边界接上的锥本身也是圆盘。两个圆盘沿边界粘合，正好构成球面的两个半球。这个锥是球面的可缩子复形，把它压成一点给出同伦等价。这样一来，原来圆盘的整个边界就成了基点。

**楔和.** 设 $A,B$ 是带基点生象。[[wedge|楔和]]是沿基点的推出，所以再把 $A$ 压成一点就有
$$
\operatorname{cofib}(A\to A\vee B)\simeq *\sqcup_* B\simeq B.
$$

**映射锥.** 把 Abel 群看成集中在上同调次数 $0$ 的复形。对同态 $f\colon A\to X$，[[derived-category|导出范畴]] $\mathcal D(\mathbb Z)$ 中的余纤维可用下面的两项复形表示。
$$
\operatorname{Cone}(f)=\bigl[\,\underset{-1}{A}\xrightarrow{f}\underset{0}{X}\,\bigr].
$$
它的 $H^0$ 是余核，$H^{-1}$ 是核。例如取零同态 $\mathbb Z\to\mathbb Z$，便得到
$$
\operatorname{cofib}(0)\simeq \mathbb Z\oplus\mathbb Z[1].
$$

## 性质

**余纤维序列.** 假设 $\mathcal C$ 有推出。对 $f\colon A\to X$ 取余纤维，得到典范态射 $q$。再对 $q$ 取余纤维，就得到右边的推出方块。

![左方块给出 f 的余纤维，右方块给出 q 的余纤维。最外面的方块给出 A 的纬悬。](#fig-4)
*右边的方块把 $q$ 的余纤维写在右下角。沿底边从 $\operatorname{cofib}(f)$ 出发的态射 $\delta$ 称为连接态射。*

两个推出方块拼起来仍是推出方块。外框给出 $\operatorname{cofib}(q)\simeq *\sqcup_A *=\Sigma A$，于是余纤维序列可以延长为
$$
A\xrightarrow{f}X\xrightarrow{q}\operatorname{cofib}(f)\xrightarrow{\delta}\Sigma A.
$$

**左伴随.** 带基点范畴之间的左伴随 $L$ 保持推出和始对象，因而也保持零对象。对定义中的方块施加 $L$ 就得到
$$
L\operatorname{cofib}(f)\simeq\operatorname{cofib}(Lf).
$$

**纤维与余纤维.** 沿 $q$ 取[[fiber|纤维]]，能找回 $A$ 吗？在 $\mathsf{An}_*$ 中取 $f\colon S^1\to *$。此时 $q\colon *\to S^2$ 选出球面的基点，因而 $\operatorname{fib}(q)\simeq\Omega S^2$。比较二阶同伦群就能看出，$\Omega S^2$ 与 $S^1$ 不等价。
$$
\pi_2(\Omega S^2)\cong\pi_3(S^2)\cong\mathbb Z,\qquad\pi_2(S^1)=0.
$$
在[[stable-category|稳定范畴]]中，推出方块也是拉回方块，所以定义中的方块直接给出 $A\simeq\operatorname{fib}(q)$。

## 关联

**上同调.** 对复形之间的映射 $f\colon A\to X$，映射锥仍给出余纤维。对相应的余纤维序列取上同调，得到长正合列中的一段
$$
H^i(A)\to H^i(X)\to H^i(\operatorname{Cone}(f))\to H^{i+1}(A).
$$

**Thom 空间.** 设 $S$ 是拟紧拟分离概形，$Z$ 是有限表现光滑 $S$-概形。给定有限秩向量丛 $V\to Z$，记 $V^\times$ 为零截面的开补集。添上[[disjoint-basepoint|不交基点]]后，在[[pointed-motivic-space|带基点母题空间]]范畴 $\mathsf H_*(S)$ 中取余纤维，得到 [[thom-space|Thom 空间]]
$$
\operatorname{Th}_Z(V)=\operatorname{cofib}((V^\times)_+\to V_+).
$$

## 书中用法

### G7TH.1

设 $n\geq 1$，考虑开浸入 $j\colon W=\mathbb A^n\setminus\{0\}\hookrightarrow\mathbb A^n$，两边都以 $(1,\ldots,1)$ 为基点。另添不交基点后，先把原基点与新基点认作一点，就又得到原来的带基点映射。取余纤维时，整个 $W$ 都会缩到新基点，所以这一步不改变余纤维。由于 $\mathbb A^n$ 可以收缩到原基点，所得余纤维就是纬悬 $\Sigma W$。

# cofiber

Given a module homomorphism $f\colon A\to X$, which homomorphisms $g\colon X\to Y$ satisfy $g\circ f=0$? These are precisely the maps vanishing on $\operatorname{im}f$. Thus each such $g$ factors uniquely through the quotient map $q$.
$$
X\xrightarrow{q}X/\operatorname{im}f\xrightarrow{\bar g}Y,\qquad g=\bar g\circ q.
$$
The quotient module is the [[cokernel|cokernel]] of $f$.

For pointed animae we can ask that $g\circ f$ be homotopic to the zero map and specify a homotopy witnessing this. Even if the composite is already zero, there can be many choices.

For instance, take the pointed two-element set $S^0=\{*,a\}$ and the pointed circle $S^1$. Consider the maps
$$
S^0\xrightarrow{f}*\xrightarrow{g}S^1.
$$
During a pointed homotopy from $g\circ f$ to itself, the basepoint stays fixed while the image of $a$ can wind around the circle any number of times. Homotopies with different winding numbers cannot be deformed into one another relative to their endpoints.

To retain this information, we seek an object from which a map to $Y$ amounts to a map $g$ together with a nullhomotopy of $g\circ f$. This object is the **cofiber** of $f$.

## Definition

Let $\mathcal C$ be a pointed category with [[zero-object|zero object]] $*$. For a morphism $f\colon A\to X$, the **cofiber** of $f$ is the object $Q$ given by the following [[pushout|pushout]], when it exists.

![The pushout of f and the map from A to the zero object is Q. The canonical map from X to Q is q.](#fig-1)

$$
Q=\operatorname{cofib}(f)= X\sqcup_A *.
$$
The map $q$ is the canonical map from $X$ to the cofiber. The square also supplies a nullhomotopy $q\circ f\simeq 0$.

## Equivalent characterizations

Mapping the pushout into $Y$ gives a [[pullback-category|pullback]] of mapping animae. Abbreviate $\operatorname{Map}_{\mathcal C}(B,Y)$ to $M(B)$.

![The fiber of precomposition by f over the zero map is M(Q).](#fig-2)

Since $*$ is initial, $M(*)$ is contractible. Precomposition with $A\to *$ picks out the zero map in $M(A)$. Thus
$$
M(Q)\simeq\operatorname{fib}_0\bigl(f^*\colon M(X)\to M(A)\bigr).
$$
A point on the right consists of a map $g\colon X\to Y$ and a path in $M(A)$ from $g\circ f$ to zero. This equivalence is natural in $Y$ and expresses the universal property of the cofiber.

## Examples

**Cokernels.** All mapping animae in a pointed ordinary category are static. A path from $g\circ f$ to zero exists precisely when $g\circ f=0$, and then the anima of such paths is contractible. Thus maps from $Q$ to $Y$ correspond to maps $g\colon X\to Y$ satisfying $g\circ f=0$. This is the universal property of the cokernel.

**Suspension.** Take $f\colon A\to *$ in pointed animae $\mathsf{An}_*$. For any pointed anima $Y$, the maps from $*$ to $Y$ form a contractible anima. Once we choose the basepoint map, a nullhomotopy amounts to a loop based at zero in $\operatorname{Map}_*(A,Y)$. This is exactly the datum of a map from the [[suspension|suspension]] to $Y$. Indeed, by definition
$$
\operatorname{cofib}(A\to *)=*\sqcup_A *=\Sigma A.
$$
For $A=S^0$ we obtain the circle. The winding number of a loop in the introduction is the degree of the corresponding map $S^1\to S^1$. Taking the same pushout in pointed sets gives a single point.

**Boundary of a disk.** Choose a point on the boundary as the common basepoint of $S^1$ and the closed disk $D^2$. Straight lines contract the disk to this point. In $\mathsf{An}_*$ the boundary inclusion $i$ therefore has cofiber
$$
\begin{aligned}\operatorname{cofib}(i)&=D^2\sqcup_{S^1}*\\&\simeq *\sqcup_{S^1}*\simeq S^2.\end{aligned}
$$

The cone records the nullhomotopy. Each point of the circle travels along a segment to the cone vertex.

![A cone is attached to the red boundary of a disk. A blue segment joins the basepoint b to the cone vertex v. Collapsing the cone sends it to the north pole of the sphere.](#fig-3)
*The left picture attaches a cone along the boundary. Collapsing the entire cone gives the quotient $D^2/S^1$ on the right.*

The figure shows the unreduced cone. For a homotopy fixing the basepoint, collapse the blue segment from the basepoint $b$ of the circle to the cone vertex $v$. This segment is a contractible subcomplex, so the collapse preserves the homotopy type.

The cone attached along the boundary is itself a disk. The two disks glued along their boundaries form the two hemispheres of a sphere. The cone is a contractible subcomplex of the sphere, so collapsing it to a point is a homotopy equivalence. The entire boundary of the original disk then becomes the basepoint.

**Wedge sum.** For pointed animae $A$ and $B$, the [[wedge|wedge sum]] is a pushout over the basepoint. Collapsing $A$ then gives
$$
\operatorname{cofib}(A\to A\vee B)\simeq *\sqcup_* B\simeq B.
$$

**Mapping cone.** Regard abelian groups as complexes concentrated in cohomological degree $0$. The cofiber of a homomorphism $f\colon A\to X$ in the [[derived-category|derived category]] $\mathcal D(\mathbb Z)$ is represented by the two-term complex
$$
\operatorname{Cone}(f)=\bigl[\,\underset{-1}{A}\xrightarrow{f}\underset{0}{X}\,\bigr].
$$
Its $H^0$ is the cokernel and its $H^{-1}$ is the kernel. For the zero map $\mathbb Z\to\mathbb Z$ this gives
$$
\operatorname{cofib}(0)\simeq \mathbb Z\oplus\mathbb Z[1].
$$

## Properties

**Cofiber sequences.** Suppose $\mathcal C$ admits pushouts. Taking the cofiber of $f\colon A\to X$ gives the map $q$. Taking the cofiber of $q$ in turn gives the pushout square on the right.

![The two squares give the cofibers of f and q. The outer rectangle gives the suspension of A.](#fig-4)
*The right square gives the cofiber of $q$ in its lower right corner. The map $\delta$ along the bottom is the connecting morphism.*

The two pushout squares paste to a pushout square. Its outer edges give $\operatorname{cofib}(q)\simeq *\sqcup_A *=\Sigma A$, extending the cofiber sequence to
$$
A\xrightarrow{f}X\xrightarrow{q}\operatorname{cofib}(f)\xrightarrow{\delta}\Sigma A.
$$

**Left adjoints.** A left adjoint $L$ between pointed categories preserves pushouts and initial objects, hence also zero objects. Applying $L$ to the defining square gives
$$
L\operatorname{cofib}(f)\simeq\operatorname{cofib}(Lf).
$$

**Fibers and cofibers.** Does taking the [[fiber|fiber]] of $q$ recover $A$? Take $f\colon S^1\to *$ in $\mathsf{An}_*$. Then $q$ picks out the basepoint of the sphere and $\operatorname{fib}(q)\simeq\Omega S^2$. This loop anima and the circle have different second homotopy groups,
$$
\pi_2(\Omega S^2)\cong\pi_3(S^2)\cong\mathbb Z,\qquad\pi_2(S^1)=0.
$$
In a [[stable-category|stable category]], every pushout square is a pullback, so the defining square gives $A\simeq\operatorname{fib}(q)$.

## Connections

**Cohomology.** For a map $f\colon A\to X$ of complexes, the mapping cone still represents the cofiber. Applying cohomology to the cofiber sequence gives part of the long exact sequence
$$
H^i(A)\to H^i(X)\to H^i(\operatorname{Cone}(f))\to H^{i+1}(A).
$$

**Thom spaces.** Let $S$ be a quasi-compact, quasi-separated scheme and $Z$ a smooth $S$-scheme of finite presentation. Let $V\to Z$ be a vector bundle of finite rank, and let $V^\times$ be the complement of its zero section. Adjoining [[disjoint-basepoint|disjoint basepoints]] and taking the cofiber in the category $\mathsf H_*(S)$ of [[pointed-motivic-space|pointed motivic spaces]] gives the [[thom-space|Thom space]]
$$
\operatorname{Th}_Z(V)=\operatorname{cofib}((V^\times)_+\to V_+).
$$

## Uses in the book

### G7TH.1

For $n\geq 1$, let $W=\mathbb A^n\setminus\{0\}$. Consider the open immersion $j\colon W\hookrightarrow\mathbb A^n$ with both spaces pointed at $(1,\ldots,1)$. After adjoining disjoint basepoints, we recover the original pointed map by identifying the old basepoint with the new one. This leaves the cofiber unchanged since the cofiber construction already collapses all of $W$ to the new basepoint. As $\mathbb A^n$ contracts to the original basepoint, the cofiber is the suspension $\Sigma W$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=3.1em,row sep=2.3em]
A\arrow[r,"f"]\arrow[d]\arrow[dr,phantom,"\ulcorner",very near end] & X\arrow[d,"q"]\\
*\arrow[r] & Q
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.1em,row sep=2.3em]
M(Q)\arrow[r,"q^*"]\arrow[d]\arrow[dr,phantom,"\lrcorner",very near start] & M(X)\arrow[d,"f^*"]\\
M(*)\arrow[r] & M(A)
\end{tikzcd}
```

```tikz fig-3 zh
\begin{tikzpicture}[scale=0.95, >=Latex]
  % Left: Disk D^2 with boundary S^1 and contraction cone to *
  \fill[teal!8] (0,0) ellipse (1.35 and 0.42);
  \foreach \ang in {20, 75, 145, 295} {
    \draw[teal!65!black, dashed, line width=0.7pt] ({1.35*cos(\ang)}, {0.42*sin(\ang)}) .. controls ({0.75*cos(\ang)}, {0.75 + 0.18*sin(\ang)}) .. (0,1.62);
  }
  \draw[red!62!black, very thick] (0,0) ellipse (1.35 and 0.42);
  \fill[red!62!black] (0,1.62) circle (2.1pt);
  \node[above, font=\small, text=red!62!black] at (0,1.66) {$v\ \text{（锥顶）}$};
  \node[font=\small, text=teal!65!black] at (0,-0.02) {$D^2$};
  \node[below, font=\small, text=red!62!black] at (0,-0.46) {$S^1 \hookrightarrow D^2$};
  \draw[blue!70!black, line width=0.9pt] (-1.35,0) node[below left, font=\small] {$b$} -- (0,1.62);
  \fill[blue!70!black] (-1.35,0) circle (2.1pt);
  % Middle quotient arrow
  \draw[->, thick, teal!65!black] (1.85,0.68) -- node[above, font=\small] {$\simeq$} (3.15,0.68);
  % Right: Sphere S^2 with collapsed basepoint at north pole
  \begin{scope}[shift={(4.85,0.68)}]
    \fill[teal!8] (0,0) circle (1.12);
    \draw[teal!65!black!60, dashed, line width=0.7pt] (1.12,0) arc (0:180:1.12 and 0.34);
    \draw[teal!65!black, line width=0.75pt] (-1.12,0) arc (180:360:1.12 and 0.34);
    \draw[teal!65!black, thick] (0,0) circle (1.12);
    \fill[red!62!black] (0,1.12) circle (2.3pt);
    \node[above, font=\small, text=red!62!black] at (0,1.16) {$*\ \text{（基点）}$};
    \node[below, font=\small] at (0,-1.16) {$\operatorname{cofib}(i) \simeq S^2$};
  \end{scope}
\end{tikzpicture}
```

```tikz fig-3 en
\begin{tikzpicture}[scale=0.95, >=Latex]
  % Left: Disk D^2 with boundary S^1 and contraction cone to *
  \fill[teal!8] (0,0) ellipse (1.35 and 0.42);
  \foreach \ang in {20, 75, 145, 295} {
    \draw[teal!65!black, dashed, line width=0.7pt] ({1.35*cos(\ang)}, {0.42*sin(\ang)}) .. controls ({0.75*cos(\ang)}, {0.75 + 0.18*sin(\ang)}) .. (0,1.62);
  }
  \draw[red!62!black, very thick] (0,0) ellipse (1.35 and 0.42);
  \fill[red!62!black] (0,1.62) circle (2.1pt);
  \node[above, font=\small, text=red!62!black] at (0,1.66) {$v\ \text{(cone vertex)}$};
  \node[font=\small, text=teal!65!black] at (0,-0.02) {$D^2$};
  \node[below, font=\small, text=red!62!black] at (0,-0.46) {$S^1 \hookrightarrow D^2$};
  \draw[blue!70!black, line width=0.9pt] (-1.35,0) node[below left, font=\small] {$b$} -- (0,1.62);
  \fill[blue!70!black] (-1.35,0) circle (2.1pt);
  % Middle quotient arrow
  \draw[->, thick, teal!65!black] (1.85,0.68) -- node[above, font=\small] {$\simeq$} (3.15,0.68);
  % Right: Sphere S^2 with collapsed basepoint at north pole
  \begin{scope}[shift={(4.85,0.68)}]
    \fill[teal!8] (0,0) circle (1.12);
    \draw[teal!65!black!60, dashed, line width=0.7pt] (1.12,0) arc (0:180:1.12 and 0.34);
    \draw[teal!65!black, line width=0.75pt] (-1.12,0) arc (180:360:1.12 and 0.34);
    \draw[teal!65!black, thick] (0,0) circle (1.12);
    \fill[red!62!black] (0,1.12) circle (2.3pt);
    \node[above, font=\small, text=red!62!black] at (0,1.16) {$*\ \text{(basepoint)}$};
    \node[below, font=\small] at (0,-1.16) {$\operatorname{cofib}(i) \simeq S^2$};
  \end{scope}
\end{tikzpicture}
```

```tikz fig-4
\begin{tikzcd}[column sep=3.2em, row sep=2.4em]
A \arrow[r, "f"] \arrow[d] \arrow[dr, phantom, "\ulcorner", very near end] & X \arrow[r] \arrow[d, "q"] \arrow[dr, phantom, "\ulcorner", very near end] & * \arrow[d] \\
* \arrow[r] & \operatorname{cofib}(f) \arrow[r, "\delta"'] & \Sigma A
\end{tikzcd}
```

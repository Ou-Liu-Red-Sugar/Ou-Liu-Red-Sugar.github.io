+++
order = 1
catalog_order = 329
related = ["pushout", "wedge", "suspension", "thom-space", "stable-category", "zero-object", "fiber", "disjoint-basepoint"]
aliases = ["同伦余纤维"]
keywords = ["homotopy cofiber", "homotopy cofibre", "cofibre"]
tags = ["GQ59", "G7TH", "GN2K"]
use_order = { G7TH = 27 }
passages = [
  { url = "/notes/introduction-to-algebraic-k-theory/#waldhausen-s-dot", order = 25 },
]

[[references]]
author = "Allen Hatcher"
title = "Algebraic Topology"
url = "https://pi.math.cornell.edu/~hatcher/AT/ATch0.pdf#page=15"
lang = "en"
locators = [{ locator = "Chapter 0, Propositions 0.16 and 0.17" }]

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

把模换成带基点生象，可以把等式 $g\circ f=0$ 换成一条从 $g\circ f$ 到零态射的同伦，称为**零同伦**。即使复合已经是零态射，指定这样的同伦还会多给出什么信息？

例如，取带基点的两点集 $S^0=\{*,a\}$ 和带基点的圆周 $S^1$，考虑
$$
S^0\xrightarrow{f}*\xrightarrow{g}S^1.
$$
复合映射已经是零态射。取一条从它到自身的带基点同伦，基点始终不动，另一个点 $a$ 的像却可以沿圆周走出一条环路。环绕数不同的环路无法在固定两端的条件下彼此形变。

我们想把这个选择也记下来。为此，要找一个对象，使得从它映到 $Y$ 就相当于给出 $g\colon X\to Y$ 和 $g\circ f$ 的一条零同伦。这个对象就是 $f$ 的**余纤维**。

## 定义

设 $\mathcal C$ 是带基点范畴，$*$ 是它的[[zero-object|零对象]]。给定态射 $f\colon A\to X$，若下图的[[pushout|推出]]存在，就称所得的对象 $Q$ 为 $f$ 的**余纤维**。

![沿 f 和从 A 到零对象的态射作推出，得到 Q。从 X 到 Q 的典范态射为 q。](#fig-1)

$$
Q=\operatorname{cofib}(f)= X\sqcup_A *.
$$
图中的 $q$ 是从 $X$ 到余纤维的典范态射。方块还给出了零同伦 $q\circ f\simeq 0$。

## 等价刻画

固定对象 $Y$，记 $M(B)=\operatorname{Map}_{\mathcal C}(B,Y)$。从推出方块中的各个对象映到 $Y$，就得到映射生象的[[pullback-category|拉回]]方块。

![沿 f 预复合把 M(X) 映到 M(A)，在零态射处取纤维就得到 M(Q)。](#fig-2)

因为 $*$ 是始对象，$M(*)$ 可缩。沿 $A\to *$ 预复合，就在 $M(A)$ 中选出了零态射。因此
$$
M(Q)\simeq\operatorname{fib}_0\bigl(f^*\colon M(X)\to M(A)\bigr).
$$
右边的点由态射 $g\colon X\to Y$ 和 $M(A)$ 中从 $g\circ f$ 到零态射的路径组成。这个等价对 $Y$ 自然，因而刻画了余纤维的泛性质。

## 例子

**余核.** 在带基点的经典范畴中，映射生象都是静止的。只有当 $g\circ f=0$ 时，才有从 $g\circ f$ 到零态射的路径，此时所有这样的路径组成可缩生象。因此从 $Q$ 到 $Y$ 的态射恰好对应于满足 $g\circ f=0$ 的态射 $g\colon X\to Y$。这就是余核的泛性质。

**纬悬.** 在带基点生象范畴 $\mathsf{An}_*$ 中取 $f\colon A\to *$。此时 $g\colon *\to Y$ 的所有选择组成可缩生象。取 $g$ 为零态射，$g\circ f$ 就是零态射，指定零同伦也就相当于在 $\operatorname{Map}_*(A,Y)$ 中指定一条以零态射为基点的环路。从 $A$ 的[[suspension|纬悬]]映到 $Y$ 恰好需要给出这样一条环路。事实上，按定义有
$$
\operatorname{cofib}(A\to *)=*\sqcup_A *=\Sigma A.
$$
取 $A=S^0$，便得到圆周。引言中环路的环绕数也就是相应映射 $S^1\to S^1$ 的度数。如果改在带基点集合范畴中作同一个推出，结果只有一个点。

**圆盘的边界.** 取闭圆盘 $D^2$ 的边界上一点 $b$ 为圆盘和圆周 $S^1$ 的共同基点。圆盘能沿直线收缩到 $b$，所以在 $\mathsf{An}_*$ 中，边界包含 $i\colon S^1\hookrightarrow D^2$ 的余纤维满足
$$
\begin{aligned}\operatorname{cofib}(i)&=D^2\sqcup_{S^1}*\\&\simeq *\sqcup_{S^1}*\simeq S^2.\end{aligned}
$$

怎样在图中看出 $q\circ i$ 的零同伦？沿圆盘的边界接一个锥，让圆周上每一点沿线段向锥顶移动。在接上锥的空间中，这个同伦把边界圆周收缩到锥顶 $v$，可是基点 $b$ 也跟着移动了。

![左图是沿红色圆周贴了锥的圆盘，蓝线段从基点 b 连到锥顶 v。右图把锥压成球面的北极。](#fig-3)
*左图中，基点 $b$ 沿蓝色线段移向锥顶 $v$。右图把整个锥压成一点，得到 $D^2/S^1$。*

要让同伦始终固定基点，只需把蓝色线段压成一点。锥就变成了约化锥。把原来的圆盘映入接上约化锥的空间，所得的映射就是 $q$。

还可以把整个锥压成一点。锥本身也是圆盘，沿边界与原来的圆盘粘合后，两个圆盘正好构成球面的两个半球。蓝色线段和整个锥都是这个球面的可缩子复形，所以无论压掉哪一个，商映射都是同伦等价。压掉整个锥时，原来圆盘的边界就成了一个点。

**楔和.** 设 $A,B$ 是带基点生象。先沿基点作推出得到[[wedge|楔和]] $A\vee B$，再对典范态射 $\iota_A$ 取余纤维。

![左方块沿基点作 A 与 B 的楔和，右方块把 A 压成一点。外框上边是单点的恒等映射。](#fig-wedge)
*两个推出方块拼成的外框仍是推出方块。它的上边是恒等映射，因而下边的复合 $B\to Q$ 是等价。*

$$
\operatorname{cofib}(\iota_A)\simeq *\sqcup_* B\simeq B.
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

**余纤维序列.** 设 $\mathcal C$ 是有推出的带基点范畴。给定 $f\colon A\to X$，把 $f$、典范态射 $q\colon X\to\operatorname{cofib}(f)$ 连同推出方块给出的零同伦称为**余纤维序列**。再对 $q$ 取余纤维，就得到右边的推出方块。

![左方块给出 f 的余纤维，右方块给出 q 的余纤维。最外面的方块给出 A 的纬悬。](#fig-4)
*右下角是 $q$ 的余纤维。外框把它认作 $A$ 的纬悬，此时底边的 $\delta$ 称为连接态射。*

两个推出方块拼起来仍是推出方块，所以 $\operatorname{cofib}(q)\simeq *\sqcup_A *=\Sigma A$。于是余纤维序列可以延长为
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

**上同调.** 设 $f\colon A\to X$ 是 Abel 群复形之间的映射。在导出范畴中，$f$ 的余纤维仍由映射锥表示。由于纬悬对应于平移 $A[1]$，对连接态射 $\delta\colon \operatorname{Cone}(f)\to A[1]$ 取第 $i$ 次上同调，就得到下面这段长正合列的最后一个箭头。
$$
H^i(A)\to H^i(X)\to H^i(\operatorname{Cone}(f))
\xrightarrow{H^i(\delta)} H^{i+1}(A).
$$

**Thom 空间.** 设 $S$ 是拟紧拟分离概形，$Z$ 是有限表现光滑 $S$-概形。给定有限秩向量丛 $V\to Z$，记 $V^\times$ 为零截面的开补集。添上[[disjoint-basepoint|不交基点]]后，在[[pointed-motivic-space|带基点母题空间]]范畴 $\mathsf H_*(S)$ 中取余纤维，得到 [[thom-space|Thom 空间]]
$$
\operatorname{Th}_Z(V)=\operatorname{cofib}((V^\times)_+\to V_+).
$$

以 $S$ 上秩 $n\geq 1$ 的平凡丛为例，记 $X=\mathbb A^n_S$，$W=X\setminus\{0\}$，$j\colon W\hookrightarrow X$。$W$ 和 $X$ 已有共同基点 $b=(1,\ldots,1)$。若直接用这个基点，所得余纤维与另添不交基点后算出的等价吗？

![左上方由添上不交基点的映射 b 构造 W。右上方比较 j 加不交基点与 j。右下方是 j 的余纤维方块。](#fig-basepoints)
*左上方的推出把 $W_+$ 中的 $b$ 与新基点认作一点。上半部的外框对 $X_+$ 作同样的认同。*

忘掉基点后，$*_+$ 在母题空间范畴 $\mathsf H(S)$ 中是两份终对象的余积。$b_+$ 把原来的一份映到 $b$，把新添的一份映到 $W_+$ 的新基点。因此
$$
W\simeq W_+\sqcup_{*_+}*,\qquad
X\simeq X_+\sqcup_{*_+}*.
$$
左上方的方块和上半部的外框都是推出方块，由推出的拼接律，右上方也是推出方块。再把右边两个方块拼起来，所得的外框与右下方的方块分别给出 $j_+$ 和 $j$ 的余纤维。两者都是 $Q$，即
$$
\operatorname{cofib}(j_+)\simeq\operatorname{cofib}(j).
$$

## 书中用法

### G7TH.1

在拟紧拟分离概形 $S$ 上，设 $n\geq 1$，$X=\mathbb A_S^n$，$W=X\setminus\{0\}$，$j\colon W\hookrightarrow X$。以 $b=(1,\ldots,1)$ 为共同基点。在 $\mathsf H_*(S)$ 中，若在 $W_+$ 中把 $b$ 与新基点认作一点，再沿 $j_+$ 作推出，恰好得到 $X$。由推出的拼接律，$j_+$ 和 $j$ 有等价的余纤维。直线同伦 $H(x,t)=(1-t)x+tb$ 把 $X$ 收缩到 $b$，故
$$
\begin{aligned}
\operatorname{cofib}(j_+)&\simeq X\sqcup_W *\\
&\simeq *\sqcup_W * =\Sigma W.
\end{aligned}
$$

# cofiber

Given a module homomorphism $f\colon A\to X$, which homomorphisms $g\colon X\to Y$ satisfy $g\circ f=0$? These are precisely the maps vanishing on $\operatorname{im}f$. Thus each such $g$ factors uniquely through the quotient map $q$.
$$
X\xrightarrow{q}X/\operatorname{im}f\xrightarrow{\bar g}Y,\qquad g=\bar g\circ q.
$$
The quotient module is the [[cokernel|cokernel]] of $f$.

For pointed animae, we can replace the equation $g\circ f=0$ by a homotopy from $g\circ f$ to zero, called a **nullhomotopy**. What information does the choice of a nullhomotopy carry if the composite is already zero?

For instance, take the pointed two-element set $S^0=\{*,a\}$ and the pointed circle $S^1$. Consider the maps
$$
S^0\xrightarrow{f}*\xrightarrow{g}S^1.
$$
The composite is already the zero map. During a pointed homotopy from this map to itself, the basepoint stays fixed while the image of $a$ traces out a loop in the circle. Loops with different winding numbers cannot be deformed into one another relative to their endpoints.

To retain this information, we seek an object from which a map to $Y$ amounts to a map $g$ together with a nullhomotopy of $g\circ f$. This object is the **cofiber** of $f$.

## Definition

Let $\mathcal C$ be a pointed category with [[zero-object|zero object]] $*$. For a morphism $f\colon A\to X$, the **cofiber** of $f$ is the object $Q$ given by the following [[pushout|pushout]], when it exists.

![The pushout of f and the map from A to the zero object is Q. The canonical map from X to Q is q.](#fig-1)

$$
Q=\operatorname{cofib}(f)= X\sqcup_A *.
$$
The map $q$ is the canonical map from $X$ to the cofiber. The square also supplies a nullhomotopy $q\circ f\simeq 0$.

## Equivalent characterizations

Fix an object $Y$ and write $M(B)=\operatorname{Map}_{\mathcal C}(B,Y)$. Mapping the pushout into $Y$ gives a [[pullback-category|pullback]] of mapping animae.

![The fiber of precomposition by f over the zero map is M(Q).](#fig-2)

Since $*$ is initial, $M(*)$ is contractible. Precomposition with $A\to *$ picks out the zero map in $M(A)$. Thus
$$
M(Q)\simeq\operatorname{fib}_0\bigl(f^*\colon M(X)\to M(A)\bigr).
$$
A point on the right consists of a map $g\colon X\to Y$ and a path in $M(A)$ from $g\circ f$ to zero. This equivalence is natural in $Y$ and expresses the universal property of the cofiber.

## Examples

**Cokernels.** All mapping animae in a pointed ordinary category are static. A path from $g\circ f$ to zero exists precisely when $g\circ f=0$, and then the anima of such paths is contractible. Thus maps from $Q$ to $Y$ correspond to maps $g\colon X\to Y$ satisfying $g\circ f=0$. This is the universal property of the cokernel.

**Suspension.** Take $f\colon A\to *$ in the category $\mathsf{An}_*$ of pointed animae. The choices of $g\colon *\to Y$ form a contractible anima. Take $g$ to be the zero map. Then $g\circ f$ is zero, so a nullhomotopy amounts to a loop based at zero in $\operatorname{Map}_*(A,Y)$. Such a loop specifies a map from the [[suspension|suspension]] of $A$ to $Y$. Indeed, by definition
$$
\operatorname{cofib}(A\to *)=*\sqcup_A *=\Sigma A.
$$
For $A=S^0$ we obtain the circle. The winding number of a loop in the introduction is the degree of the corresponding map $S^1\to S^1$. Taking the same pushout in pointed sets gives a single point.

**Boundary of a disk.** Choose a point $b$ on the boundary as the common basepoint of the closed disk $D^2$ and its boundary circle $S^1$. Straight lines contract the disk to $b$. In $\mathsf{An}_*$ the boundary inclusion $i\colon S^1\hookrightarrow D^2$ therefore has cofiber
$$
\begin{aligned}\operatorname{cofib}(i)&=D^2\sqcup_{S^1}*\\&\simeq *\sqcup_{S^1}*\simeq S^2.\end{aligned}
$$

Where can we see the nullhomotopy of $q\circ i$? Attach a cone along the boundary and move each point of the circle along a segment toward the vertex. In the resulting space, this homotopy contracts the boundary circle to $v$, but the basepoint $b$ moves too.

![A cone is attached to the red boundary of a disk. A blue segment joins the basepoint b to the cone vertex v. Collapsing the cone sends it to the north pole of the sphere.](#fig-3)
*On the left, $b$ travels along the blue segment to the cone vertex $v$. Collapsing the entire cone gives the quotient $D^2/S^1$ on the right.*

To keep the basepoint fixed throughout the homotopy, collapse the blue segment to a point. This turns the cone into the reduced cone. The canonical map $q$ includes the original disk in the space obtained by attaching the reduced cone.

We can also collapse the entire cone. The cone is itself a disk, and the two disks glued along their boundaries form the two hemispheres of a sphere. The blue segment and the whole cone are both contractible subcomplexes of this sphere, so either collapse is a homotopy equivalence. Collapsing the whole cone identifies the entire boundary of the original disk to a point.

**Wedge sum.** For pointed animae $A$ and $B$, first form the [[wedge|wedge sum]] $A\vee B$ as a pushout over the basepoint. Then take the cofiber of the canonical map $\iota_A$.

![The left square forms the wedge of A and B, and the right square collapses A to a point. The top edge of the outer rectangle is the identity of a point.](#fig-wedge)
*The two pushouts paste to a pushout. The top edge of the rectangle is an identity, so the composite $B\to Q$ along the bottom is an equivalence.*

$$
\operatorname{cofib}(\iota_A)\simeq *\sqcup_* B\simeq B.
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

**Cofiber sequences.** Let $\mathcal C$ be a pointed category with pushouts. A morphism $f\colon A\to X$ and the canonical map $q\colon X\to\operatorname{cofib}(f)$, together with the nullhomotopy supplied by the pushout square, form a **cofiber sequence**. Taking the cofiber of $q$ gives the pushout square on the right.

![The two squares give the cofibers of f and q. The outer rectangle gives the suspension of A.](#fig-4)
*The outer rectangle identifies the cofiber of $q$ in the lower right corner with the suspension of $A$. The map $\delta$ is the connecting morphism.*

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

**Cohomology.** Let $f\colon A\to X$ be a map of complexes of abelian groups. The mapping cone still represents the cofiber in the derived category. Suspension is the shift by $[1]$, so applying $H^i$ to the connecting map $\delta\colon\operatorname{Cone}(f)\to A[1]$ gives the last arrow in this part of the long exact sequence.
$$
H^i(A)\to H^i(X)\to H^i(\operatorname{Cone}(f))
\xrightarrow{H^i(\delta)} H^{i+1}(A).
$$

**Thom spaces.** Let $S$ be a quasi-compact, quasi-separated scheme and $Z$ a smooth $S$-scheme of finite presentation. Let $V\to Z$ be a vector bundle of finite rank, and let $V^\times$ be the complement of its zero section. Adjoining [[disjoint-basepoint|disjoint basepoints]] and taking the cofiber in the category $\mathsf H_*(S)$ of [[pointed-motivic-space|pointed motivic spaces]] gives the [[thom-space|Thom space]]
$$
\operatorname{Th}_Z(V)=\operatorname{cofib}((V^\times)_+\to V_+).
$$

For example, take the trivial bundle of rank $n\geq 1$ over $S$ and write $X=\mathbb A^n_S$, $W=X\setminus\{0\}$ and $j\colon W\hookrightarrow X$. The spaces $W$ and $X$ already have a common basepoint $b=(1,\ldots,1)$. Does using $b$ give the same cofiber as adjoining disjoint basepoints?

![The upper left square uses the map induced by b to recover W. The upper right square compares j with the map obtained by adjoining disjoint basepoints. The lower square computes the cofiber of j.](#fig-basepoints)
*The upper left pushout identifies $b$ with the new basepoint in $W_+$. The rectangle across the top makes the same identification in $X_+$.*

The underlying motivic space of $*_+$ is the coproduct of two copies of the terminal object. The map $b_+$ sends the original copy to $b$ and the added copy to the new basepoint of $W_+$. Thus
$$
W\simeq W_+\sqcup_{*_+}*,\qquad
X\simeq X_+\sqcup_{*_+}*.
$$
Both the upper left square and the rectangle across the top are pushouts. By the pasting law, the upper right square is a pushout as well. Pasting the two squares on the right gives a pushout computing the cofiber of $j_+$. The lower square alone computes the cofiber of $j$. Both give $Q$, so
$$
\operatorname{cofib}(j_+)\simeq\operatorname{cofib}(j).
$$

## Uses in the book

### G7TH.1

Over a quasi-compact, quasi-separated scheme $S$, let $n\geq 1$, $X=\mathbb A_S^n$, $W=X\setminus\{0\}$ and $j\colon W\hookrightarrow X$. Use $b=(1,\ldots,1)$ as the common basepoint. In $\mathsf H_*(S)$, pushing the identification of the two basepoints in $W_+$ along $j_+$ identifies the two basepoints in $X_+$. By pasting pushouts, $j_+$ and $j$ have equivalent cofibers. The straight-line homotopy $H(x,t)=(1-t)x+tb$ contracts $X$ to $b$, so
$$
\begin{aligned}
\operatorname{cofib}(j_+)&\simeq X\sqcup_W *\\
&\simeq *\sqcup_W * =\Sigma W.
\end{aligned}
$$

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

```tikz fig-wedge
\begin{tikzcd}[column sep=3em,row sep=2.6em]
* \arrow[r] \arrow[d] & A \arrow[r] \arrow[d,"\iota_A"] & * \arrow[d] \\
B \arrow[r,"\iota_B"'] & A\vee B \arrow[r,"q"'] \arrow[ul, phantom, "\ulcorner", very near start] & Q \arrow[ul, phantom, "\ulcorner", very near start]
\end{tikzcd}
```

```tikz fig-basepoints
\begin{tikzcd}[column sep=3.3em,row sep=2em]
*_+ \arrow[r,"b_+"] \arrow[d] & W_+ \arrow[r,"j_+"] \arrow[d] & X_+ \arrow[d] \\
* \arrow[r,"b"'] & W \arrow[ul, phantom, "\ulcorner", very near start] \arrow[r,"j"'] \arrow[d] & X \arrow[ul, phantom, "\ulcorner", very near start] \arrow[d,"q"] \\
& * \arrow[r] & Q \arrow[ul, phantom, "\ulcorner", very near start]
\end{tikzcd}
```

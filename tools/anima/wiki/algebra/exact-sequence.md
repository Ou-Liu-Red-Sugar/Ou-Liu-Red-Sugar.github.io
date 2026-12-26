+++
order = 9
catalog_order = 364
keywords = ["短正合列", "short exact sequence", "长正合列", "long exact sequence", "蛇引理", "snake lemma"]
related = ["kernel", "cokernel", "flatness", "abelian-category", "exact-triangle"]
tags = ["GGVL", "GBUH"]

[[references]]
author = "The Stacks Project Authors"
title = "Snake lemma"
url = "https://stacks.math.columbia.edu/tag/07JV"
lang = "en"
locators = [{ locator = "§10.4 (Tag 07JV)" }]

[[references]]
author = "Clark Barwick"
title = "On exact ∞-categories and the Theorem of the Heart"
url = "https://webhomes.maths.ed.ac.uk/~cbarwick/papers/k2-1-rev1.pdf"
lang = "en"
locators = [{ locator = "Definition 3.1.3, Example 3.3 (pp. 6–7)" }]
+++

# 正合列

把整数除以 $2$ 取余数，哪些数的余数是零？恰好是偶数，也就是能写成 $2n$ 的整数。先乘以 $2$，再模 $2$，得到一列映射
$$
\mathbb Z\xrightarrow{\cdot2}\mathbb Z\xrightarrow{g}\mathbb Z/2\mathbb Z.
$$
这里 $g$ 是模 $2$ 的商映射。第一步的像恰好是 $g$ 的核，我们就说这列映射在中间一项**正合**。

乘以 $2$ 还把第一项 $\mathbb Z$ 同构地映到 $g$ 的核。反过来，把中间的 $\mathbb Z$ 模掉这个像，得到的商映射恰好是 $g$。也就是说，乘以 $2$ 给出 $g$ 的核，而 $g$ 给出乘以 $2$ 的余核。由于先乘以 $2$ 再模 $2$ 的复合为零，可以把这两个映射和零映射放在同一个交换方块里。

## 定义

设 $\mathcal C$ 是[[stable-category|稳定范畴]]或 [[abelian-category|Abel 范畴]]。给定态射 $f\colon X\to Y$、$g\colon Y\to Z$ 和零同伦 $H\colon g\circ f\simeq0$。若下图既是[[pullback-category|拉回]]方块又是[[pushout|推出]]方块，就称这组数据为**短正合列**。

![X 经由 Y 和零对象到 Z 的两条路径由指定的零同伦联系。](#fig-1)
*$H$ 使方块交换。开头的例子中，$X=Y=\mathbb Z$，$f$ 是乘以 $2$，$Z=\mathbb Z/2\mathbb Z$。*

## 例子

**稳定范畴.** 拉回方块恰好是推出方块。因而只要 $H$ 把 $X$ 确定为 $g$ 的[[fiber|纤维]]，它就同时把 $Z$ 确定为 $f$ 的[[cofiber|余纤维]]。这样的短正合列也称纤维序列或余纤维序列。

**Abel 范畴.** 映射生象是静止的，指定 $H$ 就是要求 $g\circ f=0$。拉回条件说 $f$ 是 $g$ 的[[kernel|核]]，推出条件说 $g$ 是 $f$ 的[[cokernel|余核]]。换成像和核的语言，这等价于三项条件同时成立。
$$
\ker f=0,\qquad\operatorname{im} f=\ker g,\qquad \operatorname{im}g=Z.
$$
因此常在两端补零，写成
$$
0\to X\xrightarrow{f}Y\xrightarrow{g}Z\to0.
$$
这样一来，三项条件就有了统一的说法。在 Abel 范畴的一列态射中，若某项处前一个态射的像等于后一个态射的核，就称这列态射在该项**正合**。在每个中间项都正合的序列叫作**正合列**。

**乘以 $2$.** 在开头的序列两端补零，得到短正合列
$$
0\to\mathbb Z\xrightarrow{\cdot2}\mathbb Z\xrightarrow{g}\mathbb Z/2\mathbb Z\to0.
$$
左边的 $\mathbb Z$ 处正合，是因为乘以 $2$ 是单射。右边的商群处正合，是因为 $g$ 是满射。

**乘以 $4$.** 现在取 $f(n)=4n$，保持 $g$ 不变。此时 $2$ 属于 $\ker g$，却不属于 $\operatorname{im}f$。

![整数中的子群 4Z 真包含于 2Z，整数 2 属于后者而不属于前者。](#fig-2)
*由于 $g\circ f=0$，绿色的像包含在红色虚线圈出的核里。红点给出一个不在像中的元素。*

在 Abel 范畴中，给定 $L\xrightarrow{f}M\xrightarrow{g}N$，若 $g\circ f=0$，就可以取商 $\ker g/\operatorname{im}f$，称为这列态射在 $M$ 处的**同调对象**。它为零当且仅当序列在 $M$ 处正合。在乘以 $4$ 的例子里，
$$
\ker g/\operatorname{im}f=2\mathbb Z/4\mathbb Z\cong\mathbb Z/2\mathbb Z.
$$
图中的 $2$ 代表唯一的非零类。

## 性质

**从纤维序列到长正合列.** 在稳定范畴中，连接态射 $\partial\colon Z\to X[1]$ 将纤维序列延长为同伦范畴中的[[exact-triangle|正合三角]]。固定对象 $W$，取映射谱 $\operatorname{map}(W,-)$ 仍得纤维序列。记 $H_i(T)=\pi_i\operatorname{map}(W,T)$，取同伦群就得到交换群的长正合列
$$
\cdots\to H_i(X)\to H_i(Y)\to H_i(Z)\xrightarrow{\partial_*}H_{i-1}(X)\to\cdots.
$$
例如，把短正合列中的模看成集中在零次的复形，就在[[derived-category|导出范畴]]中得到纤维序列。

**分裂判据.** 回到 Abel 范畴 $\mathcal A$，考虑短正合列
$$
0\to L\xrightarrow{f}M\xrightarrow{g}N\to0.
$$
这时 $M$ 是以 $L$ 为子对象、以 $N$ 为商的扩张。

若有同构 $M\cong L\oplus N$ 使 $f$ 和 $g$ 分别成为第一项的包含与第二项的投影，就说短正合列**分裂**。这等价于 $g$ 有右逆，也等价于 $f$ 有左逆。乘以 $2$ 的例子不分裂，因为 $\mathbb Z$ 中没有非零的 $2$-挠元，$g$ 不可能有右逆。

**长正合列的分解.** 在长正合列中，把 $d_i\colon M_i\to M_{i+1}$ 的像记作 $K_i$。由 $K_{i-1}=\ker d_i$，每个中间项给出一条短正合列
$$
0\to K_{i-1}\hookrightarrow M_i\twoheadrightarrow K_i\to0.
$$
把这些短正合列沿公共的 $K_i$ 接起来，就能恢复原列的中间部分。若原列有首项或末项，还要保留首项到第一个像的满态射或最后一个像到末项的单态射。给首尾的满态射和单态射分别补上核与余核，也都能组成短正合列。因此，Abel 范畴之间保持短正合列的加法函子也保持任意正合列。

若 $\mathcal A$ 本质小，且原列有限、两端为零，在 [[grothendieck-group|Grothendieck 群]] $K_0(\mathcal A)$ 中将各式 $[M_i]=[K_{i-1}]+[K_i]$ 交错相加，每个中间的 $[K_i]$ 都抵消，得到
$$
\sum_i(-1)^i[M_i]=0.
$$

**蛇引理.** 设下面中间两行短正合，竖直态射 $a,b,c$ 使两个方块交换。蛇引理给出从 $\ker c$ 到 $\operatorname{coker}a$ 的连接态射 $\delta$。

![蛇引理图。沿最上行从左至右取核，连接态射从 c 的核到 a 的余核，再沿底行取余核。](#fig-3)
*从最上行的左端出发，沿绿色箭头接到底行，得到正合列。*

对模而言，取 $z\in\ker c$。由 $g$ 的满射性，可选 $m\in M$ 使 $g(m)=z$。由右方块的交换性，
$$
g'b(m)=cg(m)=c(z)=0.
$$
由下方短正合列，存在唯一的 $\ell'\in L'$ 使 $f'(\ell')=b(m)$。另一个提升与 $m$ 相差某个 $f(\ell)$。左方块说明，此时 $\ell'$ 相应地改变了 $a(\ell)$，所以
$$
\delta(z)=[\ell']\in\operatorname{coker}a
$$
与提升的选择无关。

## 关联

**微分模的正合列.** 对交换环同态 $R\to A\to B$，有右正合列
$$
B\otimes_A\Omega_{A/R}\longrightarrow\Omega_{B/R}\longrightarrow\Omega_{B/A}\longrightarrow0.
$$
也就是说，要把 $R$ 换成 $A$ 作为基环，只需在 $\Omega_{B/R}$ 中令来自 $A$ 的元素的微分为零。

**群与带滤链的模.** 对一般群，若 $\operatorname{im}f=\ker g$，则 $\operatorname{im}f$ 自动正规，故像不正规的单射不能作为短正合列的第一条非平凡映射。

对带[[filtration|滤链]]的模，通常还要求各映射严格。例如 $f\colon L\to M$ 的严格性要求像上的两种滤链一致，即对每个 $i$ 都有
$$
f(F_iL)=f(L)\cap F_iM.
$$

# exact sequence

Which integers have remainder zero on division by $2$? Exactly the even integers, those of the form $2n$. Thus in the sequence
$$
\mathbb Z\xrightarrow{\cdot2}\mathbb Z\xrightarrow{g}\mathbb Z/2\mathbb Z
$$
where $g$ is reduction modulo $2$, the image of the first map is exactly the kernel of the second. We say the sequence is **exact** at the middle term.

In fact, multiplication by $2$ identifies the first copy of $\mathbb Z$ with the kernel of $g$. Conversely, quotienting the middle copy of $\mathbb Z$ by this image gives exactly $g$. Thus multiplication by $2$ is the kernel of $g$, and $g$ is its cokernel. Since their composite is zero, they fit into a commutative square with zero maps along the other two sides.

## Definition

Let $\mathcal C$ be a [[stable-category|stable category]] or an [[abelian-category|abelian category]]. A **short exact sequence** consists of morphisms $f\colon X\to Y$, $g\colon Y\to Z$ and a nullhomotopy $H\colon g\circ f\simeq0$ such that the following square is both a [[pullback-category|pullback]] and a [[pushout|pushout]].

![The chosen nullhomotopy identifies the composite through Y with the zero map through the zero object.](#fig-1)
*The homotopy $H$ makes the square commute. In the opening example, $X=Y=\mathbb Z$, $f$ is multiplication by $2$, and $Z=\mathbb Z/2\mathbb Z$.*

## Examples

**Stable categories.** A square is a pullback if and only if it is a pushout. When $H$ exhibits $X$ as the [[fiber|fiber]] of $g$, it also exhibits $Z$ as the [[cofiber|cofiber]] of $f$. Such a short exact sequence is also called a fiber sequence or a cofiber sequence.

**Abelian categories.** Mapping anima are discrete, so specifying $H$ amounts to requiring $g\circ f=0$. The pullback condition says that $f$ is the [[kernel|kernel]] of $g$, and the pushout condition says that $g$ is the [[cokernel|cokernel]] of $f$. Together these conditions are equivalent to the following three identities.
$$
\ker f=0,\qquad\operatorname{im} f=\ker g,\qquad \operatorname{im}g=Z.
$$
It is customary to include zeros at the two ends and write
$$
0\to X\xrightarrow{f}Y\xrightarrow{g}Z\to0.
$$
Now the three identities take the same form at $X$, $Y$ and $Z$. A sequence in an abelian category is **exact** at a term if the image of the incoming map equals the kernel of the outgoing map. An **exact sequence** is exact at every interior term.

**Multiplication by $2$.** Adding zeros at both ends of the opening sequence gives a short exact sequence
$$
0\to\mathbb Z\xrightarrow{\cdot2}\mathbb Z\xrightarrow{g}\mathbb Z/2\mathbb Z\to0.
$$
Exactness at the first copy of $\mathbb Z$ means multiplication by $2$ is injective. Exactness at the quotient means $g$ is surjective.

**Multiplication by $4$.** Now take $f(n)=4n$ and leave $g$ unchanged. Then $2$ belongs to $\ker g$ but not to $\operatorname{im}f$.

![The subgroup 4Z lies strictly inside 2Z. The integer 2 belongs to the latter only.](#fig-2)
*Since $g\circ f=0$, the image in green lies inside the kernel outlined in red. The red point represents an element outside the image.*

Given $L\xrightarrow{f}M\xrightarrow{g}N$ in an abelian category with $g\circ f=0$, we can form the quotient $\ker g/\operatorname{im}f$, called the **homology** at $M$. It vanishes precisely when the sequence is exact there. In this example,
$$
\ker g/\operatorname{im}f=2\mathbb Z/4\mathbb Z\cong\mathbb Z/2\mathbb Z.
$$
The point marked $2$ represents the unique nonzero class.

## Properties

**The long exact sequence of a fiber sequence.** In a stable category, the connecting morphism $\partial\colon Z\to X[1]$ completes the fiber sequence to an [[exact-triangle|exact triangle]] in the homotopy category. Fix an object $W$. Taking mapping spectra $\operatorname{map}(W,-)$ preserves fiber sequences. Writing $H_i(T)=\pi_i\operatorname{map}(W,T)$, we obtain a long exact sequence of abelian groups
$$
\cdots\to H_i(X)\to H_i(Y)\to H_i(Z)\xrightarrow{\partial_*}H_{i-1}(X)\to\cdots.
$$
For instance, viewing the modules in a short exact sequence as complexes in degree zero gives a fiber sequence in the [[derived-category|derived category]].

**Splitting criterion.** In an abelian category $\mathcal A$, consider a short exact sequence
$$
0\to L\xrightarrow{f}M\xrightarrow{g}N\to0.
$$
Here $M$ is an extension of $N$ by $L$.

The sequence **splits** if some isomorphism $M\cong L\oplus N$ identifies $f$ with the inclusion of the first summand and $g$ with projection onto the second. Equivalently, $g$ has a right inverse, or $f$ has a left inverse. In the example of multiplication by $2$, the group $\mathbb Z$ has no nonzero $2$-torsion, so $g$ has no right inverse and the sequence does not split.

**Decomposing a long exact sequence.** Let $K_i$ denote the image of $d_i\colon M_i\to M_{i+1}$ in a long exact sequence. Since $K_{i-1}=\ker d_i$, each interior term gives a short exact sequence
$$
0\to K_{i-1}\hookrightarrow M_i\twoheadrightarrow K_i\to0.
$$
Splicing these short exact sequences along their common terms $K_i$ recovers the interior of the sequence. At a left endpoint we also keep the epimorphism onto the first image, and at a right endpoint the monomorphism from the last image. The epimorphism extends to a short exact sequence by adjoining its kernel, and the monomorphism by adjoining its cokernel. Thus an additive functor between abelian categories that preserves short exact sequences preserves all exact sequences.

If $\mathcal A$ is essentially small and the sequence is finite with zero terms at both ends, take the alternating sum of the identities $[M_i]=[K_{i-1}]+[K_i]$ in the [[grothendieck-group|Grothendieck group]] $K_0(\mathcal A)$. The contributions of the intermediate $[K_i]$ cancel, giving
$$
\sum_i(-1)^i[M_i]=0.
$$

**The snake lemma.** Suppose the two middle rows below are short exact sequences and the vertical maps $a,b,c$ make the two squares commute. The snake lemma gives a connecting morphism $\delta$ from $\ker c$ to $\operatorname{coker}a$.

![The top row consists of kernels. The connecting map runs from the kernel of c to the cokernel of a in the bottom row of cokernels.](#fig-3)
*Follow the top row, the green arrow and then the bottom row to read off the exact sequence.*

For modules, take $z\in\ker c$. Surjectivity of $g$ gives an $m\in M$ with $g(m)=z$. The right square gives
$$
g'b(m)=cg(m)=c(z)=0.
$$
Exactness of the lower short exact sequence gives a unique $\ell'\in L'$ with $f'(\ell')=b(m)$. Any other lift differs from $m$ by some $f(\ell)$. By the left square, this changes $\ell'$ by $a(\ell)$, so
$$
\delta(z)=[\ell']\in\operatorname{coker}a
$$
is independent of the lift.

## Connections

**An exact sequence of differentials.** For maps of commutative rings $R\to A\to B$, there is a right exact sequence
$$
B\otimes_A\Omega_{A/R}\longrightarrow\Omega_{B/R}\longrightarrow\Omega_{B/A}\longrightarrow0.
$$
Thus to pass from differentials over $R$ to differentials over $A$, we quotient $\Omega_{B/R}$ by the submodule generated by differentials of elements from $A$.

**Groups and filtered modules.** For groups, $\operatorname{im}f=\ker g$ forces $\operatorname{im}f$ to be normal. An injection with nonnormal image cannot be the first nontrivial map in a short exact sequence.

For filtered modules one usually also requires strictness. For instance, $f\colon L\to M$ is strict if the two induced [[filtration|filtrations]] on its image agree, that is, for every $i$,
$$
f(F_iL)=f(L)\cap F_iM.
$$

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[row sep=2.3em,column sep=3.3em]
X\arrow[r,"f"]\arrow[d,"0"'] & Y\arrow[d,"g"]\\
0\arrow[r,"0"'] & Z
\end{tikzcd}
```

```tikz fig-2
\begin{tikzpicture}[scale=0.94]
\draw[black!60] (0,0) ellipse (3cm and 1.53cm);
\node at (0,1.22) {$\mathbb Z$};
\filldraw[draw=red!64!black,fill=red!6,dashed,thick] (0,-0.15) ellipse (2.47cm and 1.01cm);
\filldraw[draw=teal!70!black,fill=teal!6,thick] (-0.94,-0.15) ellipse (1.22cm and 0.59cm);
\node[teal!70!black] at (-0.94,-0.15) {$\operatorname{im}f=4\mathbb Z$};
\node[red!64!black] at (1.08,0.17) {$\ker g=2\mathbb Z$};
\fill[red!70!black] (1,-0.51) circle(2pt) node[right] {$2$};
\end{tikzpicture}
```

```tikz fig-3
\begin{tikzpicture}[scale=0.92]
  \node (kA) at (-2.1, 1.95) {$\ker a$};
  \node (kB) at (0, 1.95) {$\ker b$};
  \node (kC) at (2.1, 1.95) {$\ker c$};
  \node (z2L) at (-3.6, 0.75) {$0$};
  \node (L) at (-2.1, 0.75) {$L$};
  \node (M) at (0, 0.75) {$M$};
  \node (N) at (2.1, 0.75) {$N$};
  \node (z2R) at (3.6, 0.75) {$0$};
  \node (z3L) at (-3.6, -0.75) {$0$};
  \node (Lp) at (-2.1, -0.75) {$L'$};
  \node (Mp) at (0, -0.75) {$M'$};
  \node (Np) at (2.1, -0.75) {$N'$};
  \node (z3R) at (3.6, -0.75) {$0$};
  \node (cA) at (-2.1, -1.95) {$\operatorname{coker} a$};
  \node (cB) at (0, -1.95) {$\operatorname{coker} b$};
  \node (cC) at (2.1, -1.95) {$\operatorname{coker} c$};
  \node (z0) at (-3.6,1.95) {$0$};
  \node (z1) at (3.6,-1.95) {$0$};
  \draw[-stealth] (z0) -- (kA);
  \draw[-stealth] (cC) -- (z1);
  \draw[-stealth] (kA) -- (kB);
  \draw[-stealth] (kB) -- (kC);
  \draw[-stealth] (z2L) -- (L);
  \draw[-stealth] (L) -- node[above] {$f$} (M);
  \draw[-stealth] (M) -- node[above] {$g$} (N);
  \draw[-stealth] (N) -- (z2R);
  \draw[-stealth] (z3L) -- (Lp);
  \draw[-stealth] (Lp) -- node[below] {$f'$} (Mp);
  \draw[-stealth] (Mp) -- node[below] {$g'$} (Np);
  \draw[-stealth] (Np) -- (z3R);
  \draw[-stealth] (cA) -- (cB);
  \draw[-stealth] (cB) -- (cC);
  \draw[-stealth] (kA) -- (L);
  \draw[-stealth] (kB) -- (M);
  \draw[-stealth] (kC) -- (N);
  \draw[-stealth] (L) -- (Lp);
  \node at (-2.30, 0.32) {$a$};
  \draw[-stealth] (M) -- (Mp);
  \node at (-0.20, 0.32) {$b$};
  \draw[-stealth] (N) -- (Np);
  \node at (1.90, 0.32) {$c$};
  \draw[-stealth] (Lp) -- (cA);
  \draw[-stealth] (Mp) -- (cB);
  \draw[-stealth] (Np) -- (cC);
  \draw[white, line width=3.8pt, rounded corners=7pt] (kC.east) -- (4.25, 1.95) -- (4.25, 0) -- (-4.25, 0) -- (-4.25, -1.95) -- (cA.west);
  \draw[-stealth, teal!65!black, thick, rounded corners=7pt] (kC.east) -- (4.25, 1.95) -- (4.25, 0) -- (-4.25, 0) -- (-4.25, -1.95) -- (cA.west);
  \node[teal!65!black] at (3.45, 2.24) {$\delta$};
\end{tikzpicture}
```

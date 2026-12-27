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
author = "The Stacks Project Authors"
title = "Abelian categories"
url = "https://stacks.math.columbia.edu/tag/00ZX"
lang = "en"
locators = [{ locator = "§12.5 (Tag 00ZX)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Filtrations"
url = "https://stacks.math.columbia.edu/tag/0120"
lang = "en"
locators = [{ locator = "Definition 12.19.3, Lemma 12.19.7 (Tag 0120)" }]

[[references]]
author = "Clark Barwick"
title = "On exact ∞-categories and the Theorem of the Heart"
url = "https://webhomes.maths.ed.ac.uk/~cbarwick/papers/k2-1-rev1.pdf"
lang = "en"
locators = [{ locator = "Definition 3.1.3, Example 3.3 (pp. 6–7)" }]
+++

# 正合列

设 $g\colon\mathbb Z\to\mathbb Z/2\mathbb Z$ 是模 $2$ 的商映射。在 $g$ 前分别接上乘以 $2$ 和乘以 $4$ 的同态，得到下面两列同态。
$$
\begin{aligned}
\mathbb Z&\xrightarrow{\cdot 2}\mathbb Z\xrightarrow{g}\mathbb Z/2\mathbb Z,\\
\mathbb Z&\xrightarrow{\cdot 4}\mathbb Z\xrightarrow{g}\mathbb Z/2\mathbb Z.
\end{aligned}
$$

两行中相邻同态的复合都为零。换句话说，左边同态的像都包含在 $\ker g$ 中。反过来，$\ker g$ 中的整数都能从左边得到吗？

先看中间的整数 $2$。两行中的 $g$ 都把它送到零，但只有第一行能从左边得到它。事实上，$\ker g$ 由全体偶数组成，恰好是第一行左边同态的像。我们就说第一行在中间一项**正合**。

第一行中，左边的同态还是单射，右边的 $g$ 是满射。因此，乘以 $2$ 把第一个整数群同构地映到 $\ker g$，而中间的整数群模去这个像，所得的商映射就是 $g$。这两件事可以用同一个交换方块来表述。

## 定义

::: definition [短正合列] {#def-short-exact}
设 $\mathcal C$ 是[[stable-category|稳定范畴]]或 [[abelian-category|Abel 范畴]]。给定态射 $f\colon X\to Y$、$g\colon Y\to Z$ 和零同伦 $H\colon g\circ f\simeq0$。若下图既是[[pullback-category|拉回]]方块，又是[[pushout|推出]]方块，就称这组数据为**短正合列**。

![从 X 经 Y 到 Z 的复合是 gf。零同伦 H 将它与经零对象的复合联系起来。方块既是拉回又是推出。](#fig-1)
*左上角的记号表示拉回，右下角的记号表示推出。$H$ 是从 $g\circ f$ 到零态射的同伦。*
:::

**稳定范畴.** 拉回方块恰好是推出方块，所以两个条件只需验证一个。若 $f$ 和 $H$ 给出 $g$ 的[[fiber|纤维]]，那么 $g$ 和 $H$ 也给出 $f$ 的[[cofiber|余纤维]]。这样的短正合列也称为纤维序列或余纤维序列。

**Abel 范畴.** 此时映射生象都是静止的，给出 $H$ 就是要求 $g\circ f=0$。拉回条件说 $f$ 是 $g$ 的[[kernel|核]]，推出条件说 $g$ 是 $f$ 的[[cokernel|余核]]。开头第一行的两个同态恰好满足这两个条件。把短正合列写成
$$
0\to X\xrightarrow{f}Y\xrightarrow{g}Z\to0,
$$
就会看到，在 $X,Y,Z$ 三处，前一态射的像都恰好是后一态射的核。
$$
\begin{aligned}
X\colon\quad &0=\ker f,\\
Y\colon\quad &\operatorname{im} f=\ker g,\\
Z\colon\quad &\operatorname{im}g=Z.
\end{aligned}
$$
反过来，这三个等式也保证 $f$ 是 $g$ 的核，$g$ 是 $f$ 的余核。对于更长的序列，也可以这样逐项比较像和核。

::: definition [正合列] {#def-exact}
在 Abel 范畴中的一列态射里，考虑相邻三项
$$
L\xrightarrow{f}M\xrightarrow{g}N.
$$
若 $\operatorname{im} f$ 与 $\ker g$ 是 $M$ 的同一子对象，就称这列态射在 $M$ 处**正合**。在每个中间项都正合的序列称为**正合列**。
:::

## 例子

**同调对象.** 在 Abel 范畴中，若 $L\xrightarrow f M\xrightarrow g N$ 的复合为零，就有 $\operatorname{im}f\subseteq\ker g$。把 $\ker g$ 模去 $\operatorname{im}f$，得到序列在 $M$ 处的**同调对象**
$$
H=\ker g/\operatorname{im}f.
$$
序列在 $M$ 处正合当且仅当 $H=0$。

在开头第一行的两端补零，就得到短正合列
$$
0\to\mathbb Z\xrightarrow{\cdot2}\mathbb Z\xrightarrow{g}\mathbb Z/2\mathbb Z\to0.
$$
若像第二行那样，把乘以 $2$ 改为 $f(n)=4n$，左边的同态仍是单射，$g$ 仍是满射，但中间一项不再正合。

![在整数群中，4Z 是 2Z 的真子群。整数 2 属于 2Z，却不属于 4Z。](#fig-2)
*红点标出的 $2$ 属于 $\ker g=2\mathbb Z$，却不在绿色圈出的 $\operatorname{im}f=4\mathbb Z$ 中。*

两个偶数代表同一个同调类，当且仅当它们的差是 $4$ 的倍数。因此
$$
H=2\mathbb Z/4\mathbb Z\cong\mathbb Z/2\mathbb Z.
$$
图中的 $2$ 代表唯一的非零类，$6$ 也代表这个类。

## 性质

**从纤维序列到长正合列.** 在稳定范畴中，给纤维序列 $X\xrightarrow f Y\xrightarrow g Z$ 添上连接态射 $\partial\colon Z\to X[1]$，就得到同伦范畴中的[[exact-triangle|正合三角]]。固定对象 $W$，取映射谱 $\operatorname{map}(W,-)$，仍得到纤维序列。记
$$
H_i(T)=\pi_i\operatorname{map}(W,T).
$$
映射谱函子保持纬悬，故 $H_i(X[1])\cong H_{i-1}(X)$。因此在同伦群的长正合列中，经过连接同态 $\partial_*$ 时，次数就从 $i$ 降到 $i-1$。

![上行从 H_i(X) 经 H_i(Y) 到 H_i(Z)。连接同态向下到 H_{i-1}(X)，随后依次映到 H_{i-1}(Y) 和 H_{i-1}(Z)。](#fig-4)
*从上行右端沿 $\partial_*$ 向下，再沿 $f_*$ 和 $g_*$ 向右，后两步的次数都保持在 $i-1$。*

例如，给定模的短正合列 $0\to X\xrightarrow f Y\xrightarrow g Z\to0$，把各项看作集中在零次的复形。$f$ 的映射锥在 $-1$ 次的上同调是 $\ker f=0$，在零次的上同调是 $\operatorname{coker}f\cong Z$，其余各次的上同调都为零。取映射 $\operatorname{Cone}(f)\to Z[0]$，令它在零次为 $g$。由上面的计算可知这是拟同构。因此 $X[0]\to Y[0]\to Z[0]$ 是[[derived-category|导出范畴]]中的余纤维序列，也是纤维序列。

**分裂判据.** 回到 Abel 范畴 $\mathcal A$，考虑短正合列
$$
0\to L\xrightarrow{f}M\xrightarrow{g}N\to0.
$$
若有同构 $M\cong L\oplus N$ 使下图交换，就说这条短正合列**分裂**。

![中间的竖箭头给出从 M 到直和 L⊕N 的同构。两端的竖直态射为恒等态射。](#fig-5)
*在中间的同构下，$f$ 对应于第一项的包含映射 $\iota_1$，$g$ 对应于第二项的投影 $\pi_2$。*

投影 $\pi_2$ 有右逆，包含映射 $\iota_1$ 有左逆。因此短正合列分裂时，$g$ 有右逆，$f$ 有左逆。反过来，若已知 $s\colon N\to M$ 满足 $gs=\mathrm{id}_N$，怎样构造另一个投影 $r\colon M\to L$？

从 $\mathrm{id}_M$ 中减去 $sg$，所得的态射满足 $g(\mathrm{id}_M-sg)=0$。由于 $f$ 是 $g$ 的核，存在唯一的 $r\colon M\to L$ 使
$$
fr=\mathrm{id}_M-sg.
$$
将等式两边分别与 $f$ 和 $s$ 复合，得到 $frf=f$ 和 $frs=0$。由于 $f$ 是单态射，便有 $rf=\mathrm{id}_L$ 和 $rs=0$。连同 $gf=0$、$gs=\mathrm{id}_N$ 和 $fr+sg=\mathrm{id}_M$，这就说明
$$
(r,g)\colon M\to L\oplus N
$$
与由 $f,s$ 诱导的态射 $L\oplus N\to M$ 互逆。因此短正合列分裂当且仅当 $g$ 有右逆。

同样，若先有 $f$ 的左逆 $r$，则 $(\mathrm{id}_M-fr)f=0$。由于 $g$ 是 $f$ 的余核，存在唯一的 $s\colon N\to M$ 使 $\mathrm{id}_M-fr=sg$。于是 $g=gsg$，由 $g$ 是满态射可得 $gs=\mathrm{id}_N$。所以分裂也等价于 $f$ 有左逆。

开头乘以 $2$ 的短正合列就不分裂。若 $g$ 有右逆，这个右逆就要把 $\overline{1}$ 送到 $\mathbb Z$ 中阶为 $2$ 的元素，而这样的整数并不存在。

**长正合列的分解.** 在 Abel 范畴 $\mathcal A$ 的长正合列中，记 $d_i\colon M_i\to M_{i+1}$ 的像为 $K_i$。将 $d_i$ 分解为满态射 $p_i\colon M_i\to K_i$ 与单态射 $j_i\colon K_i\to M_{i+1}$ 的复合 $j_ip_i$。原列在 $M_i$ 处正合，故 $K_{i-1}=\ker d_i$。又因为 $j_i$ 是单态射，$\ker d_i=\ker p_i$。这样，每个中间项都给出短正合列
$$
0\to K_{i-1}\xrightarrow{j_{i-1}}M_i
\xrightarrow{p_i}K_i\to0.
$$
相邻两条短正合列有公共项 $K_i$。

![相邻的两条短正合列经过共同的像 K_i 衔接。经过 K_i 的两个态射复合为 d_i。](#fig-6)
*图中略去了两条短正合列两端的零。沿折线先走 $p_i$ 再走 $j_i$，就得到原列中的 $d_i$。*

若原列有首项，还要保留首项到第一个像的满态射。若有末项，还要保留最后一个像到末项的单态射。给前者补上核，给后者补上余核，就能分别得到短正合列。因此，Abel 范畴之间保持短正合列的加法函子也保持上述分解，从而保持任意正合列。

若 $\mathcal A$ 本质小，且原列有限、两端为零，则在 [[grothendieck-group|Grothendieck 群]] $K_0(\mathcal A)$ 中有 $[M_i]=[K_{i-1}]+[K_i]$。把这些等式交错相加，中间各项 $[K_i]$ 两两抵消，两端的像又都是零，故
$$
\sum_i(-1)^i[M_i]=0.
$$

**蛇引理.** 在 Abel 范畴中，设下图中间两行都是短正合列，竖直态射 $a,b,c$ 使两个方块交换。蛇引理给出连接态射 $\delta\colon\ker c\to\operatorname{coker}a$，把最上面一行的核与最下面一行的余核接成正合列。

![顶行从零依次到 a、b、c 的核。连接态射从 c 的核到 a 的余核，再沿底行经过 b 和 c 的余核到零。](#fig-3)
*从顶行左端的 $0$ 向右，到 $\ker c$ 后沿绿色的 $\delta$ 转到 $\operatorname{coker}a$，再沿底行读到右端的 $0$。*

对于模，怎样由 $z\in\ker c$ 求出 $\delta(z)$？由于 $g$ 是满射，可以选取 $m\in M$ 使 $g(m)=z$。由右方块交换，得到
$$
g'b(m)=cg(m)=c(z)=0.
$$
所以 $b(m)\in\ker g'$。下方的短正合列在 $M'$ 处正合，且 $f'$ 是单射，故存在唯一的 $\ell'\in L'$ 使 $f'(\ell')=b(m)$。

![从右上角的 z 选取它在 g 下的原像 m，向下映到 b(m)。再取 b(m) 在 f′ 下唯一的原像 ℓ′，最后取其在余核中的类。](#fig-7)
*从右上角的 $z$ 出发，先逆着 $g$ 选一个原像 $m$，再沿 $b$ 向下。逆着 $f'$ 找到 $\ell'$ 后，取它在 $\operatorname{coker}a$ 中的类 $[\ell']$。*

换一个 $m$ 会改变这个类吗？上方的短正合列在 $M$ 处正合，所以 $z$ 的其他原像都可以写成 $m+f(\ell)$，其中 $\ell\in L$。由左方块的交换性可得
$$
b(m+f(\ell))=f'(\ell'+a(\ell)).
$$
由于 $f'$ 是单射，新得到的代表元就是 $\ell'+a(\ell)$。它与 $\ell'$ 在 $\operatorname{coker}a$ 中给出同一个类。因此 $\delta(z)=[\ell']$ 与原像 $m$ 的选择无关。

## 关联

**微分模的正合列.** 给定交换环同态 $R\to A\xrightarrow u B$，有右正合列
$$
B\otimes_A\Omega_{A/R}\xrightarrow{\alpha}\Omega_{B/R}\xrightarrow{\beta}\Omega_{B/A}\longrightarrow0.
$$
其中
$$
\begin{aligned}
\alpha(b\otimes d_{A/R}a)&=b\,d_{B/R}(u(a)),\\
\beta(d_{B/R}b)&=d_{B/A}b.
\end{aligned}
$$
因此，把基环从 $R$ 改为 $A$ 时，只需将 $\Omega_{B/R}$ 模去所有 $d_{B/R}(u(a))$ 生成的 $B$-子模。

**群.** 对群同态 $L\xrightarrow f M\xrightarrow g N$，若 $\operatorname{im}f=\ker g$，则 $\operatorname{im}f$ 是 $M$ 的正规子群。因此像不正规的单射不能作为短正合列的第一条非平凡映射。

**带滤链的模.** 设 $L,M,N$ 各带一条由子模组成的[[filtration|滤链]]，且模的短正合列 $0\to L\xrightarrow f M\xrightarrow g N\to0$ 中的 $f,g$ 都保持滤链。逐层取出的序列
$$
0\to F_iL\xrightarrow f F_iM\xrightarrow g F_iN\to0
$$
何时也都短正合？$f$ 限制到 $F_iL$ 上仍是单射。由于 $\ker g=f(L)$ 且 $g(M)=N$，在 $F_iM$ 和 $F_iN$ 处正合分别要求
$$
\begin{aligned}
f(F_iL)&=f(L)\cap F_iM,\\
g(F_iM)&=g(M)\cap F_iN.
\end{aligned}
$$
这两个等式对每个 $i$ 都成立，恰好是说 $f$ 和 $g$ 都是严格的。也就是说，在每个同态的像上，由定义域和陪域给出的两条滤链相同。

# exact sequence

Let $g\colon\mathbb Z\to\mathbb Z/2\mathbb Z$ be reduction modulo $2$. In the first row we precede $g$ by multiplication by $2$, and in the second by multiplication by $4$.
$$
\begin{aligned}
\mathbb Z&\xrightarrow{\cdot 2}\mathbb Z\xrightarrow{g}\mathbb Z/2\mathbb Z,\\
\mathbb Z&\xrightarrow{\cdot 4}\mathbb Z\xrightarrow{g}\mathbb Z/2\mathbb Z.
\end{aligned}
$$
Both composites vanish, so the image of each map on the left lies in $\ker g$. Does every element of $\ker g$ come from the left?

Consider the integer $2$ in the middle. It maps to zero in both rows, but only in the first does it come from the left. In fact, $\ker g$ consists of all even integers, exactly the image of multiplication by $2$. We say that the first row is **exact** at the middle term.

In the first row the map on the left is also injective and $g$ is surjective. Multiplication by $2$ identifies the first copy of $\mathbb Z$ with $\ker g$, and $g$ is the quotient map by this image. A single commutative square expresses both facts.

## Definition

::: definition [Short exact sequence] {#def-short-exact}
Let $\mathcal C$ be a [[stable-category|stable category]] or an [[abelian-category|abelian category]]. A **short exact sequence** consists of morphisms $f\colon X\to Y$, $g\colon Y\to Z$ and a nullhomotopy $H\colon g\circ f\simeq0$ such that the following square is both a [[pullback-category|pullback]] and a [[pushout|pushout]].

![The chosen nullhomotopy H connects the composite through Y to the zero map through the zero object. The square is both a pullback and a pushout.](#fig-1)
*The upper left corner marks a pullback and the lower right corner a pushout. The homotopy $H$ runs from $g\circ f$ to the zero map.*
:::

**Stable categories.** A square is a pullback if and only if it is a pushout, so it suffices to check either condition. If $f$ and $H$ exhibit $X$ as the [[fiber|fiber]] of $g$, then $g$ and $H$ exhibit $Z$ as the [[cofiber|cofiber]] of $f$. Such a short exact sequence is also called a fiber sequence or a cofiber sequence.

**Abelian categories.** Mapping animae are discrete, so specifying $H$ amounts to requiring $g\circ f=0$. The pullback condition says that $f$ is the [[kernel|kernel]] of $g$, and the pushout condition says that $g$ is the [[cokernel|cokernel]] of $f$. Multiplication by $2$ and reduction modulo $2$ in our first row satisfy exactly these two conditions. We usually write a short exact sequence with zeros at both ends.
$$
0\to X\xrightarrow{f}Y\xrightarrow{g}Z\to0.
$$
At each of $X,Y,Z$, the image of the incoming map is the kernel of the outgoing map.
$$
\begin{aligned}
X\colon\quad &0=\ker f,\\
Y\colon\quad &\operatorname{im} f=\ker g,\\
Z\colon\quad &\operatorname{im}g=Z.
\end{aligned}
$$

Conversely, these three identities ensure that $f$ is a kernel of $g$ and $g$ is a cokernel of $f$. We can compare images and kernels in the same way in longer sequences.

::: definition [Exact sequence] {#def-exact}
Consider three consecutive terms
$$
L\xrightarrow{f}M\xrightarrow{g}N
$$
of a sequence in an abelian category. The sequence is **exact** at $M$ if $\operatorname{im} f$ and $\ker g$ are the same subobject of $M$. We call it an **exact sequence** if it is exact at every interior term.
:::

## Examples

**Homology.** In an abelian category, if the composite of $L\xrightarrow f M\xrightarrow g N$ vanishes, then $\operatorname{im} f\subseteq\ker g$. The quotient
$$
H=\ker g/\operatorname{im}f
$$
is the **homology** at $M$. It vanishes precisely when the sequence is exact there.

Adding zeros at both ends of the first row in our opening example gives a short exact sequence
$$
0\to\mathbb Z\xrightarrow{\cdot2}\mathbb Z\xrightarrow{g}\mathbb Z/2\mathbb Z\to0.
$$
Replacing multiplication by $2$ with $f(n)=4n$ leaves the left map injective and the right map surjective, but the sequence is no longer exact in the middle.

![The subgroup 4Z lies strictly inside 2Z. The integer 2 belongs to the latter only.](#fig-2)
*The point marked $2$ belongs to $\ker g=2\mathbb Z$ but lies outside the green region representing $\operatorname{im}f=4\mathbb Z$.*

Two even integers represent the same homology class if and only if they differ by a multiple of $4$. Thus
$$
H=2\mathbb Z/4\mathbb Z\cong\mathbb Z/2\mathbb Z.
$$
The marked integer $2$ represents the unique nonzero class, as does $6$.

## Properties

**From a fiber sequence to a long exact sequence.** In a stable category, the connecting morphism $\partial\colon Z\to X[1]$ completes a fiber sequence $X\xrightarrow f Y\xrightarrow g Z$ to an [[exact-triangle|exact triangle]] in the homotopy category. For a fixed object $W$, taking mapping spectra $\operatorname{map}(W,-)$ preserves fiber sequences. Write
$$
H_i(T)=\pi_i\operatorname{map}(W,T).
$$
The mapping spectrum functor preserves suspension, so $H_i(X[1])\cong H_{i-1}(X)$. In the long exact sequence of homotopy groups, the connecting map $\partial_*$ therefore lowers the degree from $i$ to $i-1$.

![The connecting map goes down from H_i(Z) to H_{i-1}(X). The next two maps go to H_{i-1}(Y) and H_{i-1}(Z).](#fig-4)
*From the right end of the top row, follow $\partial_*$ down and then $f_*$ and $g_*$ to the right. The latter two maps preserve the degree $i-1$.*

For example, take a short exact sequence of modules $0\to X\xrightarrow f Y\xrightarrow g Z\to0$ and regard its terms as complexes concentrated in degree zero. The mapping cone of $f$ has cohomology $\ker f=0$ in degree $-1$, $\operatorname{coker}f\cong Z$ in degree zero and zero elsewhere. The map $\operatorname{Cone}(f)\to Z[0]$ given by $g$ in degree zero is therefore a quasi-isomorphism. Thus $X[0]\to Y[0]\to Z[0]$ is a cofiber sequence, hence also a fiber sequence, in the [[derived-category|derived category]].

**Splitting criterion.** In an abelian category $\mathcal A$, consider a short exact sequence
$$
0\to L\xrightarrow{f}M\xrightarrow{g}N\to0.
$$
The sequence **splits** if there is an isomorphism $M\cong L\oplus N$ making the following diagram commute.

![The middle isomorphism identifies M with the direct sum of L and N. Both outer vertical maps are identities.](#fig-5)
*Under the middle isomorphism, $f$ corresponds to the first inclusion $\iota_1$ and $g$ to the second projection $\pi_2$.*

The projection $\pi_2$ has a right inverse, and the inclusion $\iota_1$ has a left inverse. Thus if the sequence splits, $g$ has a right inverse and $f$ has a left inverse. Conversely, suppose $s\colon N\to M$ satisfies $gs=\mathrm{id}_N$. How can we construct the other projection $r\colon M\to L$?

Since $g(\mathrm{id}_M-sg)=0$ and $f$ is the kernel of $g$, there is a unique $r\colon M\to L$ such that
$$
fr=\mathrm{id}_M-sg.
$$
Precomposing with $f$ and $s$ in turn gives $frf=f$ and $frs=0$. Since $f$ is a monomorphism, we obtain $rf=\mathrm{id}_L$ and $rs=0$. Together with $gf=0$, $gs=\mathrm{id}_N$ and $fr+sg=\mathrm{id}_M$, these identities show that $(r,g)\colon M\to L\oplus N$ and the map $L\oplus N\to M$ induced by $f$ and $s$ are inverses. Thus the sequence splits if and only if $g$ has a right inverse.

Suppose instead that we are given a left inverse $r$ to $f$. Then $(\mathrm{id}_M-fr)f=0$. Since $g$ is a cokernel of $f$, there is a unique $s\colon N\to M$ with $\mathrm{id}_M-fr=sg$. Hence $g=gsg$. As $g$ is an epimorphism, $gs=\mathrm{id}_N$. The sequence therefore splits if and only if $f$ has a left inverse.

The short exact sequence with multiplication by $2$ does not split. A right inverse to $g$ would have to send $\overline{1}$ to an element of order $2$ in $\mathbb Z$, but there is no such integer.

**Decomposing a long exact sequence.** In a long exact sequence in an abelian category $\mathcal A$, let $K_i$ be the image of $d_i\colon M_i\to M_{i+1}$. Write $d_i=j_ip_i$ with $p_i\colon M_i\to K_i$ an epimorphism and $j_i\colon K_i\to M_{i+1}$ a monomorphism. Exactness at $M_i$ gives $K_{i-1}=\ker d_i$, and since $j_i$ is a monomorphism, $\ker d_i=\ker p_i$. Each interior term thus gives a short exact sequence
$$
0\to K_{i-1}\xrightarrow{j_{i-1}}M_i
\xrightarrow{p_i}K_i\to0.
$$
Consecutive short exact sequences share a term $K_i$.

![Two short exact sequences meet at the common image K_i. The two maps through K_i compose to d_i.](#fig-6)
*The zeros at the ends of both short exact sequences are omitted. Following $p_i$ and then $j_i$ along the zigzag recovers $d_i$.*

At a left endpoint we also keep the epimorphism onto the first image, and at a right endpoint the monomorphism from the last image. Adjoining the kernel of the former or the cokernel of the latter gives a short exact sequence in each case. An additive functor between abelian categories that preserves short exact sequences therefore preserves these factorizations and hence all exact sequences.

If $\mathcal A$ is essentially small and the sequence is finite with zero terms at both ends, take the alternating sum of the identities $[M_i]=[K_{i-1}]+[K_i]$ in the [[grothendieck-group|Grothendieck group]] $K_0(\mathcal A)$. The intermediate terms $[K_i]$ cancel in pairs, and the two outermost images vanish. Thus
$$
\sum_i(-1)^i[M_i]=0.
$$

**The snake lemma.** Suppose the two middle rows below are short exact sequences in an abelian category and the vertical maps $a,b,c$ make the two squares commute. The snake lemma gives a connecting morphism $\delta\colon\ker c\to\operatorname{coker}a$ that joins the top row of kernels to the bottom row of cokernels in a single exact sequence.

![The sequence starts at zero, runs through the kernels of a, b and c, then through the cokernels of a, b and c, and ends at zero.](#fig-3)
*Start at the zero on the top left. Follow the top row to $\ker c$, then the green arrow $\delta$ to $\operatorname{coker}a$ and the bottom row to zero.*

For modules, how do we compute $\delta(z)$ for $z\in\ker c$? Since $g$ is surjective, we can choose $m\in M$ with $g(m)=z$. The right square commutes, so
$$
g'b(m)=cg(m)=c(z)=0.
$$
Thus $b(m)\in\ker g'$. Exactness of the lower short exact sequence at $M'$ and injectivity of $f'$ give a unique $\ell'\in L'$ with $f'(\ell')=b(m)$.

![Choose a lift m of z under g, apply b, take the unique preimage ℓ′ of b(m) under f′ and pass to its class in the cokernel of a.](#fig-7)
*Starting at $z$ on the top right, follow $g$ backwards to choose a lift $m$, then follow $b$ down. Trace $f'$ backwards to find $\ell'$ and take its class $[\ell']$ in $\operatorname{coker}a$.*

Does this class depend on the lift? By exactness of the upper short exact sequence at $M$, every other lift has the form $m+f(\ell)$ for some $\ell\in L$. Commutativity of the left square gives
$$
b(m+f(\ell))=f'(\ell'+a(\ell)).
$$
Since $f'$ is injective, the new representative is $\ell'+a(\ell)$. It has the same class as $\ell'$ in $\operatorname{coker}a$. Thus $\delta(z)=[\ell']$ is independent of the choice of $m$.

## Connections

**An exact sequence of differentials.** For maps of commutative rings $R\to A\xrightarrow u B$, there is a right exact sequence
$$
B\otimes_A\Omega_{A/R}\xrightarrow{\alpha}\Omega_{B/R}\xrightarrow{\beta}\Omega_{B/A}\longrightarrow0,
$$
where
$$
\begin{aligned}
\alpha(b\otimes d_{A/R}a)&=b\,d_{B/R}(u(a)),\\
\beta(d_{B/R}b)&=d_{B/A}b.
\end{aligned}
$$
Thus to pass from differentials over $R$ to differentials over $A$, we quotient $\Omega_{B/R}$ by the $B$-submodule generated by the elements $d_{B/R}(u(a))$ for $a\in A$.

**Groups.** For group homomorphisms $L\xrightarrow f M\xrightarrow g N$, the equality $\operatorname{im}f=\ker g$ forces $\operatorname{im}f$ to be a normal subgroup of $M$. An injection with nonnormal image cannot be the first nontrivial map in a short exact sequence.

**Filtered modules.** Suppose $L,M,N$ carry [[filtration|filtrations]] by submodules and the maps $f,g$ in a short exact sequence $0\to L\xrightarrow f M\xrightarrow g N\to0$ preserve the filtrations. When is the sequence
$$
0\to F_iL\xrightarrow f F_iM\xrightarrow g F_iN\to0
$$
short exact for every $i$? The restriction of $f$ to $F_iL$ is still injective. Since $\ker g=f(L)$ and $g(M)=N$, exactness at $F_iM$ and $F_iN$ amounts to the respective identities
$$
\begin{aligned}
f(F_iL)&=f(L)\cap F_iM,\\
g(F_iM)&=g(M)\cap F_iN.
\end{aligned}
$$
These hold for every $i$ precisely when both maps are strict. For each map, the filtrations on its image induced by the domain and codomain then agree.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[row sep=2.3em,column sep=3.3em]
X\arrow[r,"f"]\arrow[d,"0"']\arrow[dr,phantom,very near start,"\lrcorner"]\arrow[dr,phantom,very near end,"\ulcorner"] & Y\arrow[d,"g"]\\
0\arrow[r,"0"'] & Z
\end{tikzcd}
```

```tikz fig-2
\begin{tikzpicture}[scale=0.94]
\draw[black!60] (0,0) ellipse (3cm and 1.53cm);
\node at (0,1.22) {$\mathbb Z$};
\filldraw[draw=red!64!black,fill=red!6,dashed,thick] (0,-0.15) ellipse (2.65cm and 1.04cm);
\filldraw[draw=teal!70!black,fill=teal!6,thick] (-0.94,-0.15) ellipse (1.22cm and 0.59cm);
\node[teal!70!black] at (-0.94,-0.15) {$\operatorname{im}f=4\mathbb Z$};
\node[red!64!black] at (1.19,0.17) {$\ker g=2\mathbb Z$};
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

```tikz fig-4
\begin{tikzcd}[row sep=2.1em,column sep=1.3em]
H_i(X)\arrow[r,"f_*"] & H_i(Y)\arrow[r,"g_*"] & H_i(Z)\arrow[d,teal!70!black,"\partial_*"] & & \\
& & H_{i-1}(X)\arrow[r,"f_*"'] & H_{i-1}(Y)\arrow[r,"g_*"'] & H_{i-1}(Z)
\end{tikzcd}
```

```tikz fig-5
\begin{tikzcd}[row sep=2em,column sep=2.6em]
L\arrow[r,"f"]\arrow[d,equal] & M\arrow[r,"g"]\arrow[d,dashed,teal!70!black,"\sim"'] & N\arrow[d,equal]\\
L\arrow[r,hook,"\iota_1"'] & L\oplus N\arrow[r,two heads,"\pi_2"'] &N
\end{tikzcd}
```

```tikz fig-6
\begin{tikzcd}[row sep=2.6em,column sep=0.95em]
& M_i\arrow[rr,"d_i"]\arrow[dr,two heads,"p_i"',teal!70!black] && M_{i+1}\arrow[dr,two heads,"p_{i+1}"] & \\
K_{i-1}\arrow[ur,hook,"j_{i-1}"]&& K_i\arrow[ur,hook,"j_i"',teal!70!black] && K_{i+1}
\end{tikzcd}
```

```tikz fig-7
\begin{tikzcd}[row sep=1.9em,column sep=2.5em]
& m\arrow[r,mapsto,teal!70!black,"g"]\arrow[d,mapsto,teal!70!black,"b"'] & z\arrow[d,mapsto,"c"]\\
\ell'\arrow[r,mapsto,teal!70!black,"f'"']\arrow[d,mapsto,teal!70!black] & b(m)\arrow[r,mapsto,"g'"']& 0\\
{[\ell']} & &
\end{tikzcd}
```

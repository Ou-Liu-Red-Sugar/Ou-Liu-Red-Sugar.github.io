+++
order = 7
catalog_order = 482
related = ["sifted-colimit", "algebraic-pattern", "adjunction", "geometric-realization-simplicial", "descent-datum", "operad", "category-localization", "presentable-category"]
aliases = ["单子", "余单子", "Barr–Beck 定理", "Barr–Beck–Lurie 定理", "Lurie–Barr–Beck 定理", "单子性判据", "monad", "comonad", "monadicity theorem"]
keywords = ["monadicity", "comonadicity", "单子性", "余单子性", "单子的代数", "Eilenberg–Moore"]
passages = [
  { url = "/notes/stable-doldkan-and-descent/#the-main-result-descendable-barrbeck", order = 65 },
  { url = "/papers/notes/Monad.pdf#page=32", order = 141 },
  { url = "/papers/notes/Monad.pdf#page=4", example = true },
]

[[sources]]
collection = "notes"
url = "/papers/notes/Monad.pdf"
zh = "单子与高阶代数导引 PDF"
en = "Introduction to Monads and Higher Algebra PDF"

[[references]]
author = "Jacob Lurie"
title = "Higher Algebra"
url = "https://people.math.harvard.edu/~lurie/papers/HA.pdf"
lang = "en"
locators = [{ locator = "§§4.7.2–4.7.3, Theorem 4.7.3.5, Example 4.7.3.11 and Theorem 7.1.2.1" }]

[[references]]
author = "Akhil Mathew"
title = "The Galois group of a stable homotopy theory"
url = "https://arxiv.org/pdf/1404.2156"
lang = "en"
locators = [{ locator = "Proposition 3.22" }]

[[references]]
author = "Jacob Lurie"
title = "Derived Algebraic Geometry VII"
url = "https://people.math.harvard.edu/~lurie/papers/DAG-VII.pdf"
lang = "en"
locators = [{ locator = "Theorem 6.1" }]
+++

# 单子与 Barr–Beck 定理

给定群 $G$，我们可以把它的元素当作字母，写出 $[x][y]^{-1}[z]$ 这样的字。要算出这个字在 $G$ 中的值，只须按群的运算求出 $xy^{-1}z$。反过来，若只给定集合 $X$，怎样的求值法能使 $X$ 成为群？

记 $F$ 为自由群函子，$U$ 为取底集合的遗忘函子。它们构成一对[[adjunction|伴随]]，$F\dashv U$。给定集合 $X$，用 $X$ 中的元素和它们的形式逆元作字母，写出所有约化字。这些字组成的集合就是

$$
TX=UFX.
$$

求值就是给出映射 $\alpha\colon TX\to X$。单个字母 $[x]$ 的值应当是 $x$。若字母本身又是字，求值的次序也不应影响结果。

例如，在 $X$ 中取三个不同的字母 $x,y,z$，令

$$
u=[x][y]^{-1},\qquad v=[y][z].
$$

现在把 $u,v$ 当作字母，写成 $T^2X$ 中的字 $[u][v]$。要给它求值，可以先把两个字代进去，也可以先分别算出它们的值。

![从同一个字出发，左边代入后消去相邻的 y 的逆和 y，右边先算出 a 和 b。两边最后都要再求一次值。](#fig-words)
*左边的代入和约化只用到自由群的构造。右边要先用 $\alpha$ 求出 $a,b$，再把它们当作字母。*

对任意 $u,v\in TX$，两种算法都应给出同一个值，即

$$
\alpha(uv)=\alpha\bigl([\alpha(u)][\alpha(v)]\bigr).
$$

把一个元素写成单字母的字，以及把字代入另一个字，都只用到了自由群的构造。这两种操作给出**单子** $T$ 的单位和乘法。选定一种与它们相容的求值法，就在 $X$ 上给出了 $T$-代数结构。

## 定义

设 $\mathcal C$ 为范畴。自函子范畴 $\operatorname{End}(\mathcal C)=\operatorname{Fun}(\mathcal C,\mathcal C)$ 以复合为张量积，以恒等函子为单位对象。$\mathcal C$ 上的**单子**是这个幺半范畴中的含幺结合代数对象 $T$。记它的单位和乘法为

$$
\eta\colon\operatorname{id}_{\mathcal C}\longrightarrow T,
\qquad
\mu\colon T^2\longrightarrow T.
$$

$\operatorname{End}(\mathcal C)$ 通过求值作用在 $\mathcal C$ 上。这个作用下的左 $T$-模称为 **$T$-代数**。记代数范畴为 $\mathsf{LMod}_T(\mathcal C)$。在对象 $X$ 上，作用映射 $\alpha\colon TX\to X$ 带有使下图交换的同伦及全部高阶相容数据。

![左图给出作用的单位律，右图比较先代入与先作用。](#fig-eval)
*在自由群的例子中，$\mu_X$ 把字代进去，$T\alpha$ 逐个给里面的字求值。*

## 例子

**自由群单子.** 在集合范畴中，图中的同伦简化为等式。给定 $T$-代数 $(X,\alpha)$，用三个字定义乘法、单位元和逆元，其中 $\varnothing$ 表示空字。

$$
x\cdot y=\alpha([x][y]),\qquad
e=\alpha(\varnothing),\qquad
x^{-1}=\alpha([x]^{-1}).
$$

对任意 $u,v\in TX$，右图给出 $\alpha(uv)=\alpha(u)\cdot\alpha(v)$，左图给出 $\alpha([x])=x$。因此两种括号下的乘积都是同一个字的值。

$$
(x\cdot y)\cdot z=\alpha([x][y][z])=x\cdot(y\cdot z).
$$

拼上空字不改变原来的字，而 $[x][x]^{-1}$ 与 $[x]^{-1}[x]$ 都约化为空字。由此得到单位律和逆元律。于是 $X$ 是群，$\alpha$ 正是这个群的求值映射。

群同态保持每个字的值。反过来，保持求值的映射当然也保持上述三个运算。因此群及其同态恰好给出了全部 $T$-代数及其态射。

**自由幺半群单子.** 若只用 $X$ 中的字母写有限长的字，允许空字，但不添形式逆元，就得到自由幺半群的底集合。此时单子的乘法只是把一列字依次拼接起来。沿用上面的论证，代数结构给出的恰好是幺半群结构。

## 性质

**伴随给出的单子.** 一般地，设 $F$ 左伴随于 $U$，单位为 $\eta$，余单位为 $\varepsilon$。

![从 C 到 D 的 F 左伴随于从 D 到 C 的 U。](#fig-adj)
*先沿 $F$ 再沿 $U$，得到 $\mathcal C$ 上的自函子 $T=UF$。*

伴随赋予 $T$ 单子结构。单位仍是 $\eta$。在 $T^2=UFUF$ 中，对中间的 $FU$ 用余单位，就得到了单子的乘法。同一个余单位还使每个 $Y\in\mathcal D$ 给出一个 $T$-代数。

$$
\begin{aligned}
\mu&=U\varepsilon F\colon UFUF\longrightarrow UF,\\
\alpha_Y&=U\varepsilon_Y\colon UFUY\longrightarrow UY.
\end{aligned}
$$

在自由群的例子里，$\varepsilon_G$ 把字送到它在群 $G$ 中的值。取 $G=FX$ 时，字母本身就是字，此时 $\varepsilon_{FX}$ 做的恰好是代入和约化。

将 $Y$ 送到 $(UY,\alpha_Y)$，就得到**比较函子** $\Phi$。若 $\Phi$ 是等价，就称 $U$ 具有**单子性**。

![比较函子把 U 分解为取代数和忘掉代数结构两步。](#fig-comparison)
*$U_T$ 忘掉代数结构。三角形总是交换，问题在于上方的 $\Phi$ 何时是等价。*

**遗忘拓扑.** 在拓扑空间和连续映射所成的经典范畴中，取底集合的函子 $U$ 有左伴随，给集合赋予离散拓扑即可。这时单子 $UF$ 是恒等单子。每个集合只有一种代数结构，因而无法从中找回原来的拓扑。

例如，从离散实直线到通常的实直线，恒等映射是连续双射，却不是同胚。因此 $U$ 不能反映同构。一般地，$U_T$ 总能反映等价，所以要使 $\Phi$ 成为等价，$U$ 也得能反映等价。这样的函子称为**保守函子**。

**从代数构造对象.** 给定 $T$-代数 $(X,\alpha)$，怎样在 $\mathcal D$ 中构造出对应的对象？在群的例子中，可以先取自由群 $FX$，再令每个字 $w$ 等于代表它的值的生成元 $[\alpha(w)]$。

这两种写法给出从 $FTX$ 到 $FX$ 的两个同态。它们分别把生成元 $[w]$ 送到 $w$ 和 $[\alpha(w)]$。

![从 FTX 到 FX 的一对态射在 U 下成为从 T²X 到 TX 的一对态射。](#fig-bar)
*施以 $U$ 后，沿下方的两条箭头再作 $\alpha$，就得到定义中作用方块的两条复合。*

在经典群范畴中，取上面两个同态的[[coequalizer|余等化子]]就加上了所需的全部关系。在一般范畴中，还要记录反复代入时的相容同伦。将这两项继续向高次延伸，就得到杠构造

$$
B_\bullet=\operatorname{Bar}_\bullet(F,T,X),\qquad B_n=FT^nX.
$$

对它施以 $U$ 后，得到的单纯对象以 $\alpha\colon TX\to X$ 为增广。单子的单位又给出一族额外的退化映射

$$
\eta_{T^{n+1}X}\colon T^{n+1}X\longrightarrow T^{n+2}X,\qquad n\geq -1.
$$

这些映射使增广分裂，因而 $|UB_\bullet|\simeq X$。若 $B_\bullet$ 在 $\mathcal D$ 中有[[geometric-realization-simplicial|几何实现]]，且 $U$ 保持这个几何实现，便有

$$
U|B_\bullet|\simeq |UB_\bullet|\simeq X.
$$

这还只找回了底对象 $X$。要找回原来的代数，还得检验这个等价与作用 $\alpha$ 相容。

**Barr–Beck 定理.** 称 $\mathcal D$ 中的单纯对象 $V_\bullet$ 为 **$U$-分裂的**，如果 $UV_\bullet$ 可以延拓成分裂增广单纯对象。这里的分裂指存在一族额外的退化映射及其相容数据，精确定义见下方补充。

设 $U\colon\mathcal D\to\mathcal C$ 有左伴随 $F$。则 $U$ 具有单子性，当且仅当下列两个条件都成立。

1. $U$ 是保守函子。
2. $\mathcal D$ 中每个 $U$-分裂的单纯对象都有几何实现，且 $U$ 保持这些几何实现。

在这两个条件下，$(X,\alpha)\mapsto |B_\bullet|$ 给出 $\Phi$ 的逆。事实上，$\Phi(B_\bullet)$ 是 $(X,\alpha)$ 的自由代数消解，忘掉代数结构后增广分裂。对这样的消解，遗忘函子 $U_T$ 创建几何实现，因而只须在底对象上检验余锥是否给出几何实现。

消解的增广给出一个以 $(X,\alpha)$ 为顶点的余锥。另一方面，在 $\mathcal D$ 中取 $B_\bullet$ 的几何实现，再对所得余锥施以 $\Phi$，就得到另一个余锥，顶点为 $\Phi(|B_\bullet|)$。

![从消解的第 n 项分别映到两个顶点。忘掉作用后，两个余锥分别从几何实现诱导出 λ 和 ρ。](#fig-cocones)
*上排画出两个余锥在第 $n$ 项的态射。施以 $U_T$ 后，左右两族态射各自与单纯结构相容，因而分别诱导出 $\lambda$ 和 $\rho$。*

由于忘掉代数结构后增广分裂，$\lambda$ 是等价。右边的 $\rho$ 是比较映射 $|UB_\bullet|\to U|B_\bullet|$。由第二个条件，$U$ 保持这次几何实现，所以 $\rho$ 也是等价。因此两个余锥都给出了 $\Phi(B_\bullet)$ 的几何实现，从而

$$
\Phi(|B_\bullet|)\simeq (X,\alpha).
$$

反过来，从 $Y\in\mathcal D$ 出发，对 $\Phi(Y)$ 作上述构造。余单位给出增广 $B_\bullet\to Y$，从而诱导映射 $|B_\bullet|\to Y$。施以 $U$ 后，增广分裂，故 $|UB_\bullet|\to UY$ 是等价。由第二个条件，$U$ 保持这次几何实现，所以 $U|B_\bullet|\to UY$ 也是等价。再由保守性可知 $|B_\bullet|\to Y$ 是等价。

## 关联

**算畴的代数.** 若 $\mathcal D$ 有所有几何实现且 $U$ 保持它们，定理的第二个条件就自动成立。由于几何实现是[[sifted-colimit|筛过余极限]]，在可以逐点计算筛过余极限的例子里，这一点尤其方便。

例如，设 $\mathcal O$ 是单色[[operad|算畴]]，$\mathcal V$ 是有几何实现的对称幺半范畴，张量积对每个变元都保持几何实现。则遗忘函子 $\operatorname{Alg}_{\mathcal O}(\mathcal V)\to\mathcal V$ 保守且保持几何实现。若它有左伴随，就可以把这些代数等价地描述为相应单子的代数。用[[algebraic-pattern|代数模式]]描述它们时，则从各个运算的输入以及运算间的复合出发。

**稳定 Morita 理论.** 设 $\mathcal D$ 是由一个[[compact-object|紧对象]] $P$ 生成的[[presentable-category|可表现]]稳定范畴。取从 $P$ 出发的映射谱，得到伴随

$$
-\otimes P\colon\mathsf{Sp}\rightleftarrows\mathcal D
\colon\operatorname{map}_{\mathcal D}(P,-).
$$

$P$ 生成 $\mathcal D$，所以右伴随保守。它正合，又因 $P$ 紧而保持滤过余极限，故保持所有小余极限。令 $R=\operatorname{map}_{\mathcal D}(P,P)$，以复合为乘法。对应的单子是 $E\mapsto E\otimes R$，因为自然映射

$$
E\otimes R\longrightarrow \operatorname{map}_{\mathcal D}(P,E\otimes P)
$$

在球谱上是等价，且两边都保持小余极限。球谱生成 $\mathsf{Sp}$，故它对所有谱都是等价。单子的乘法用到的正是 $R$ 中的复合 $(r,s)\mapsto r\circ s$。预复合 $f\cdot r=f\circ r$ 给出右作用，因此

$$
\mathcal D\simeq \mathsf{RMod}_R(\mathsf{Sp}).
$$

**余单子与下降.** $\mathcal D$ 上的**余单子**就是 $\mathcal D^{\mathrm{op}}$ 上的单子。若 $L\dashv R$，则 $LR$ 是 $L$ 取值的范畴上的余单子。在反范畴中使用 Barr–Beck 定理，就得到左伴随 $L$ 的余单子性判据。此时要求 $L$ 保守，且每个经 $L$ 后分裂的余单纯对象都有[[totalization|整体化]]，并由 $L$ 保持。

设 $A\to B$ 是交换环谱的态射，$L=B\otimes_A-$。若 $B$ 是[[descendable-algebra|可下降的]] $A$-代数，$L$ 就具有余单子性。将余单子的余模写作[[descent-datum|下降数据]]，得到

$$
\mathsf{Mod}_A\simeq
\operatorname{Tot}\bigl(\mathsf{Mod}_{B^{\otimes_A(\bullet+1)}}\bigr).
$$

对忠实平坦的态射，平坦下降定理也给出这个等价。相反，沿 $\mathbb Z\to\mathbb Q$ 扩张纯量把 $\mathbb Z/p$ 送到零，连保守性都不成立。

## 补充

### 分裂增广单纯对象

给[[simplicial-object|单纯对象]]添上增广项，相当于在单形范畴 $\mathbb{\Delta}$ 中添入空序集 $[-1]$，得到 $\mathbb{\Delta}_+$，再把函子延拓到 $\mathbb{\Delta}_+^{\mathrm{op}}$。

给每个 $[n]$（包括 $[-1]$）添上最小元 $-\infty$，所得序集记为 $[n]_{-\infty}$。以这些序集为对象，以保持最小元的保序映射为态射，得到范畴 $\mathbb{\Delta}_{-\infty}$。把 $\mathbb{\Delta}_+$ 中的映射延拓到新添的最小元，就给出函子

$$
\mathbb{\Delta}_+\longrightarrow\mathbb{\Delta}_{-\infty}.
$$

若增广单纯对象 $X$ 能延拓到 $\mathbb{\Delta}_{-\infty}^{\mathrm{op}}$，就称它是分裂的。选定这样的延拓，仍记为 $X$。

在 $\mathbb{\Delta}_{-\infty}$ 中，原序集里的元素也可以映到 $-\infty$。例如，下图左边的映射把 $[2]_{-\infty}$ 中的 $0$ 也送到 $-\infty$。

![左图把负无穷和零都送到负无穷，把一和二依次送到零和一。右图的箭头反向。](#fig-extra)
*由于单纯对象是反变的，左图的保序映射给出右图中从 $X_1$ 到 $X_2$ 的额外退化映射。*

一般地，对 $n\geq 0$，定义保序映射 $h_n\colon [n]_{-\infty}\to[n-1]_{-\infty}$ 如下。

$$
h_n(i)=
\begin{cases}
-\infty & i=-\infty,0,\\
i-1 & i>0.
\end{cases}
$$

由反变性，$h_n$ 诱导出 $s_{-1}\colon X_{n-1}\to X_n$。特别地，$n=0$ 时得到增广映射 $X_0\to X_{-1}$ 的截面。

对分裂增广单纯对象 $X$，增广项 $X_{-1}$ 就是 $X_\bullet$ 的几何实现，且每个函子都保持这个几何实现。

### 保守性为何还不够

取素数 $p$，令 $A=\mathbb Z_p$，$B=\mathbb F_p\times\mathbb Q_p$。在导出范畴中考虑纯量扩张 $L=B\otimes_A^{\mathbb L}-$。以下张量积都取导出张量积。

若 $LM\simeq 0$，则 $M/p\simeq 0$ 且 $M[1/p]\simeq 0$。前者是说乘 $p$ 的余纤维为零，所以 $M\simeq M[1/p]$，由后者得到 $M\simeq 0$。把这个论证用于态射的余纤维，就知道 $L$ 保守。

考虑增广余单纯对象 $A\to C^\bullet$，其中 $C^n=B^{\otimes_A(n+1)}$。余面映射插入单位，余退化映射把相邻两项相乘。施以 $L$ 后，最左边多出一个 $B$ 因子。将它与原来的第一个因子相乘，就得到使增广分裂的额外余退化映射。记 $C^{-1}=A$，则对 $n\geq 0$ 有

$$
\begin{aligned}
LC^n&\simeq B\otimes_A B\otimes_A B^{\otimes_A n}\\
&\xrightarrow{\ \mu_B\otimes\mathrm{id}\ } B\otimes_A B^{\otimes_A n}
\simeq LC^{n-1}.
\end{aligned}
$$

这里 $\mu_B$ 是 $B$ 的乘法。特别地，$n=0$ 时，额外余退化映射就是 $\mu_B\colon B\otimes_A B\to B$。

然而，$\mathbb F_p\otimes_A\mathbb Q_p\simeq 0$，而 $\mathbb Q_p\otimes_A\mathbb Q_p\simeq\mathbb Q_p$，所以各次的混合项都消失了。因而 $C^\bullet$ 分解为

$$
C^\bullet\simeq
\mathbb F_p^{\otimes_A(\bullet+1)}\times\operatorname{const}(\mathbb Q_p).
$$

在 $A$-模的导出范畴中，从整体化投到第二个因子的映射 $\pi$ 有截面 $s=(0,\operatorname{id})$。记增广诱导的映射为 $q$。

![从 A 到整体化再到 p 进数域的复合是包含映射。](#fig-aug)
*$j$ 是包含映射，$\pi s=\operatorname{id}$。若 $q$ 是等价，$q^{-1}s$ 就是 $j$ 的截面。*

这不可能，因为在零次同调上，$j$ 不是满射。因此 $q$ 不是等价。若 $L$ 保持这次整体化，分裂性就会使 $Lq$ 成为等价，再由保守性推出 $q$ 是等价。故 $L$ 没有保持这次整体化。

# monad and Barr–Beck theorem

Given a group $G$, we can use its elements as letters to form words such as $[x][y]^{-1}[z]$. Its value in the group is $xy^{-1}z$. Conversely, given just a set $X$, what rules for evaluating words would make $X$ a group?

Let $F$ be the free group functor and $U$ the forgetful functor to sets. They form an [[adjunction|adjunction]] $F\dashv U$. Applying $F$ and then $U$ to a set $X$ gives the set of reduced words in the letters of $X$ and their formal inverses,

$$
TX=UFX.
$$

An evaluation is a map $\alpha\colon TX\to X$. A single letter $[x]$ should evaluate to $x$. When the letters are themselves words, the order of evaluation should make no difference.

For example, choose three distinct letters $x,y,z$ in $X$ and put

$$
u=[x][y]^{-1},\qquad v=[y][z].
$$

Now use $u$ and $v$ as letters to form the word $[u][v]$ in $T^2X$. We can substitute the two words before evaluating, or we can evaluate each of them first.

![On the left, substitution cancels the adjacent inverse pair. On the right, the two inner words evaluate to a and b. Both routes end with evaluation.](#fig-words)
*Substitution and reduction on the left use only the free group construction. On the right we need $\alpha$ to obtain the new letters $a,b$.*

For all $u,v\in TX$, the two evaluations should agree, so we require

$$
\alpha(uv)=\alpha\bigl([\alpha(u)][\alpha(v)]\bigr).
$$

Making a letter into a word and substituting words into a word use only the free group construction. These operations give the unit and multiplication of the **monad** $T$. A compatible evaluation equips $X$ with a $T$-algebra structure.

## Definition

Let $\mathcal C$ be a category. The category $\operatorname{End}(\mathcal C)=\operatorname{Fun}(\mathcal C,\mathcal C)$ of endofunctors is monoidal under composition, with unit the identity functor. A **monad** on $\mathcal C$ is a unital associative algebra object $T$ in this monoidal category. Write its unit and multiplication as

$$
\eta\colon\operatorname{id}_{\mathcal C}\longrightarrow T,
\qquad
\mu\colon T^2\longrightarrow T.
$$

The monoidal category $\operatorname{End}(\mathcal C)$ acts on $\mathcal C$ by evaluation. A **$T$-algebra** is a left $T$-module for this action. We write $\mathsf{LMod}_T(\mathcal C)$ for the category of algebras. The action map $\alpha\colon TX\to X$ comes with homotopies making the following diagrams commute and all higher coherences.

![The triangle gives the unit law and the square compares substitution with the action.](#fig-eval)
*For the free group monad, $\mu_X$ substitutes words and $T\alpha$ evaluates each inner word.*

## Examples

**The free group monad.** In the category of sets the homotopies above reduce to equalities. Given a $T$-algebra $(X,\alpha)$, use three words to define multiplication, the identity and inverses. Here $\varnothing$ denotes the empty word.

$$
x\cdot y=\alpha([x][y]),\qquad
e=\alpha(\varnothing),\qquad
x^{-1}=\alpha([x]^{-1}).
$$

For $u,v\in TX$, the square gives $\alpha(uv)=\alpha(u)\cdot\alpha(v)$ and the triangle gives $\alpha([x])=x$. Thus the two ways of multiplying three elements evaluate the same word.

$$
(x\cdot y)\cdot z=\alpha([x][y][z])=x\cdot(y\cdot z).
$$

Concatenating with the empty word leaves a word unchanged, and both $[x][x]^{-1}$ and $[x]^{-1}[x]$ reduce to the empty word. This proves the identity and inverse laws. Thus $X$ is a group and $\alpha$ is its evaluation map.

Group homomorphisms preserve the value of every word. Conversely, a map preserving evaluation preserves the three operations above. Thus groups and their homomorphisms recover the entire category of $T$-algebras.

**The free monoid monad.** Finite words in the letters of $X$, including the empty word and with no formal inverses, form the underlying set of the free monoid. Monad multiplication simply concatenates a list of words. The same argument now identifies algebra structures with monoid structures.

## Properties

**The monad of an adjunction.** In general, let $F$ be left adjoint to $U$, with unit $\eta$ and counit $\varepsilon$.

![The functor F from C to D is left adjoint to U from D to C.](#fig-adj)
*Following $F$ and then $U$ gives an endofunctor $T=UF$ of $\mathcal C$.*

The adjunction gives $T$ a monad structure with unit $\eta$. Applying the counit to the middle $FU$ in $T^2=UFUF$ gives the multiplication. The same counit makes $UY$ a $T$-algebra for each $Y\in\mathcal D$.

$$
\begin{aligned}
\mu&=U\varepsilon F\colon UFUF\longrightarrow UF,\\
\alpha_Y&=U\varepsilon_Y\colon UFUY\longrightarrow UY.
\end{aligned}
$$

For free groups, $\varepsilon_G$ evaluates a word in $G$. When $G=FX$, each letter is itself a word, so $\varepsilon_{FX}$ performs substitution followed by reduction.

Sending $Y$ to $(UY,\alpha_Y)$ gives the **comparison functor** $\Phi$. The functor $U$ is **monadic** if $\Phi$ is an equivalence.

![The comparison functor factors U through the forgetful functor on T-algebras.](#fig-comparison)
*The functor $U_T$ forgets the algebra structure. The triangle always commutes. When is $\Phi$ an equivalence?*

**Forgetting a topology.** In the ordinary category of topological spaces and continuous maps, the underlying set functor $U$ has a left adjoint that gives a set the discrete topology. Here $UF$ is the identity monad. Each set has a unique algebra structure, which cannot recover the original topology.

For example, the identity from the discrete real line to the usual real line is a continuous bijection with no continuous inverse. Thus $U$ fails to reflect isomorphisms. In general $U_T$ reflects equivalences, so for $\Phi$ to be an equivalence, $U$ must reflect equivalences too. Such a functor is called **conservative**.

**Constructing an object from an algebra.** Given a $T$-algebra $(X,\alpha)$, how can we recover an object of $\mathcal D$? For groups, start with the free group $FX$ and identify each word $w$ with the generator $[\alpha(w)]$ representing its value.

These expressions define two homomorphisms from $FTX$ to $FX$. They send the generator $[w]$ to $w$ and $[\alpha(w)]$, respectively.

![Applying U to the two maps from FTX to FX gives two maps from T squared X to TX.](#fig-bar)
*Following the two lower arrows by $\alpha$ gives the two composites in the action square.*

In the ordinary category of groups the [[coequalizer|coequalizer]] of the two upper maps imposes precisely these relations. In a general category we also need the coherent homotopies for iterated substitutions. The two terms extend to the bar construction

$$
B_\bullet=\operatorname{Bar}_\bullet(F,T,X),\qquad B_n=FT^nX.
$$

After applying $U$, the map $\alpha\colon TX\to X$ augments this simplicial object to $X$. The unit of the monad gives extra degeneracies

$$
\eta_{T^{n+1}X}\colon T^{n+1}X\longrightarrow T^{n+2}X,\qquad n\geq -1.
$$

These maps split the augmentation, so $|UB_\bullet|\simeq X$. If $B_\bullet$ admits a [[geometric-realization-simplicial|geometric realization]] in $\mathcal D$ and $U$ preserves it, then

$$
U|B_\bullet|\simeq |UB_\bullet|\simeq X.
$$

So far we have recovered the underlying object $X$. To recover the algebra, we must also check compatibility with the action $\alpha$.

**The Barr–Beck theorem.** A simplicial object $V_\bullet$ of $\mathcal D$ is **$U$-split** if $UV_\bullet$ extends to a split augmented simplicial object. A splitting consists of extra degeneracies with their coherences, as made precise in the supplement.

Let $U\colon\mathcal D\to\mathcal C$ admit a left adjoint $F$. Then $U$ is monadic if and only if both of the following conditions hold.

1. The functor $U$ is conservative.
2. Every $U$-split simplicial object of $\mathcal D$ admits a geometric realization, and $U$ preserves these realizations.

Under these hypotheses, $(X,\alpha)\mapsto |B_\bullet|$ is inverse to $\Phi$. Indeed, $\Phi(B_\bullet)$ is the free algebra resolution of $(X,\alpha)$, and its augmentation splits after forgetting the algebra structure. The forgetful functor $U_T$ creates realizations of such resolutions. Thus we can test a colimit cocone on the underlying objects.

The augmentation of the resolution gives a cocone with vertex $(X,\alpha)$. Realizing $B_\bullet$ in $\mathcal D$ and applying $\Phi$ to the resulting cocone gives a second cocone, with vertex $\Phi(|B_\bullet|)$.

![The two maps out of the nth term belong to two cocones. Forgetting the action gives maps λ and ρ out of the realization.](#fig-cocones)
*The top row shows the two cocones in degree $n$. After applying $U_T$, both families of maps remain compatible with the simplicial structure, inducing $\lambda$ and $\rho$.*

The map $\lambda$ is an equivalence because the augmentation splits after we forget the algebra structure. By the second condition, $U$ preserves this realization, so the comparison map $\rho\colon |UB_\bullet|\to U|B_\bullet|$ is also an equivalence. Thus both cocones exhibit geometric realizations of $\Phi(B_\bullet)$, giving

$$
\Phi(|B_\bullet|)\simeq (X,\alpha).
$$

In the other direction, start with $Y\in\mathcal D$ and apply the construction to $\Phi(Y)$. The counit augments $B_\bullet$ to $Y$, inducing a map $|B_\bullet|\to Y$. After applying $U$, the augmentation splits, so $|UB_\bullet|\to UY$ is an equivalence. By the second condition $U$ preserves this realization, so $U|B_\bullet|\to UY$ is also an equivalence. Conservativity now implies that $|B_\bullet|\to Y$ is an equivalence.

## Connections

**Algebras over an operad.** If $\mathcal D$ admits all geometric realizations and $U$ preserves them, the second condition is automatic. Since geometric realizations are [[sifted-colimit|sifted colimits]], this is useful when sifted colimits can be computed pointwise.

For example, let $\mathcal O$ be a single-colored [[operad|operad]] and $\mathcal V$ a symmetric monoidal category admitting geometric realizations. Suppose tensor products preserve geometric realizations separately in each variable. Then the forgetful functor $\operatorname{Alg}_{\mathcal O}(\mathcal V)\to\mathcal V$ is conservative and preserves geometric realizations. If it has a left adjoint, its monad recovers the algebras. The description by an [[algebraic-pattern|algebraic pattern]] starts instead with the inputs of operations and the ways operations compose.

**Stable Morita theory.** Let $\mathcal D$ be a [[presentable-category|presentable]] stable category generated by a single [[compact-object|compact object]] $P$. Mapping spectra out of $P$ give the right adjoint in

$$
-\otimes P\colon\mathsf{Sp}\rightleftarrows\mathcal D
\colon\operatorname{map}_{\mathcal D}(P,-).
$$

The right adjoint is conservative since $P$ generates $\mathcal D$. It is exact and preserves filtered colimits by compactness of $P$, so it preserves all small colimits. Let $R=\operatorname{map}_{\mathcal D}(P,P)$ with multiplication given by composition. The monad sends $E$ to $E\otimes R$. Indeed, the natural map

$$
E\otimes R\longrightarrow \operatorname{map}_{\mathcal D}(P,E\otimes P)
$$

is an equivalence on the sphere spectrum, and both sides preserve small colimits. Since the sphere generates $\mathsf{Sp}$ as a stable category under colimits, the map is an equivalence for all spectra. The monad multiplication uses composition $(r,s)\mapsto r\circ s$ in $R$. Precomposition $f\cdot r=f\circ r$ acts on the right, so

$$
\mathcal D\simeq \mathsf{RMod}_R(\mathsf{Sp}).
$$

**Comonads and descent.** A **comonad** on $\mathcal D$ is a monad on $\mathcal D^{\mathrm{op}}$. An adjunction $L\dashv R$ gives a comonad $LR$ on the codomain of $L$. Applying the Barr–Beck theorem to the opposite categories gives the criterion for a left adjoint $L$ to be comonadic. It must be conservative, and every cosimplicial object that splits after applying $L$ must admit a [[totalization|totalization]] preserved by $L$.

Let $A\to B$ be a map of commutative ring spectra and let $L=B\otimes_A-$. If $B$ is [[descendable-algebra|descendable]] over $A$, then $L$ is comonadic. Expressing comodules over the comonad as [[descent-datum|descent data]] yields

$$
\mathsf{Mod}_A\simeq
\operatorname{Tot}\bigl(\mathsf{Mod}_{B^{\otimes_A(\bullet+1)}}\bigr).
$$

For faithfully flat maps the same equivalence follows from flat descent. In contrast, extension of scalars along $\mathbb Z\to\mathbb Q$ kills $\mathbb Z/p$, so it fails even to be conservative.

## Supplements

### Split augmented simplicial objects

An augmentation of a [[simplicial-object|simplicial object]] extends the functor to $\mathbb{\Delta}_+^{\mathrm{op}}$, where $\mathbb{\Delta}_+$ is obtained from $\mathbb{\Delta}$ by adjoining the empty ordered set $[-1]$.

Write $[n]_{-\infty}$ for the ordered set obtained by adjoining a new least element $-\infty$ to $[n]$, including the case $n=-1$. These ordered sets and order-preserving maps that preserve the least element form a category $\mathbb{\Delta}_{-\infty}$. Extending each map by fixing the new least element gives a functor

$$
\mathbb{\Delta}_+\longrightarrow\mathbb{\Delta}_{-\infty}.
$$

An augmented simplicial object $X$ is split if it extends to $\mathbb{\Delta}_{-\infty}^{\mathrm{op}}$. Fix such an extension and continue to denote it by $X$.

In $\mathbb{\Delta}_{-\infty}$ an element of the original ordered set can also map to $-\infty$. For instance, the map on the left below sends $0\in [2]_{-\infty}$ to $-\infty$.

![The map on the left takes both minus infinity and zero to minus infinity, and takes one and two to zero and one. The arrow on the right goes in the opposite direction.](#fig-extra)
*By contravariance the map on the left gives the extra degeneracy from $X_1$ to $X_2$ on the right.*

For $n\geq 0$, define the order-preserving map $h_n\colon [n]_{-\infty}\to[n-1]_{-\infty}$ by

$$
h_n(i)=
\begin{cases}
-\infty & i=-\infty,0,\\
i-1 & i>0.
\end{cases}
$$

By contravariance, $h_n$ induces $s_{-1}\colon X_{n-1}\to X_n$. In particular, for $n=0$ we get a section of the augmentation $X_0\to X_{-1}$.

For a split augmented simplicial object $X$, the augmentation exhibits $X_{-1}$ as the geometric realization of $X_\bullet$, and every functor preserves this realization.

### Why conservativity alone does not suffice

Fix a prime $p$ and set $A=\mathbb Z_p$ and $B=\mathbb F_p\times\mathbb Q_p$. Consider extension of scalars $L=B\otimes_A^{\mathbb L}-$ on derived categories. All tensor products below are derived.

If $LM\simeq 0$, then $M/p\simeq 0$ and $M[1/p]\simeq 0$. The first says that multiplication by $p$ has zero cofiber, so $M\simeq M[1/p]$. The second then gives $M\simeq 0$. Applying this argument to cofibers of maps proves that $L$ is conservative.

Consider the augmented cosimplicial object $A\to C^\bullet$ with $C^n=B^{\otimes_A(n+1)}$. Cofaces insert a unit and codegeneracies multiply adjacent factors. Applying $L$ adds a new factor of $B$ on the left. Multiplying it with the first original factor gives an extra codegeneracy splitting the augmentation. With $C^{-1}=A$, the map in degree $n\geq 0$ is

$$
\begin{aligned}
LC^n&\simeq B\otimes_A B\otimes_A B^{\otimes_A n}\\
&\xrightarrow{\ \mu_B\otimes\mathrm{id}\ } B\otimes_A B^{\otimes_A n}
\simeq LC^{n-1}.
\end{aligned}
$$

Here $\mu_B$ denotes multiplication in $B$. In degree zero the extra codegeneracy is $\mu_B\colon B\otimes_A B\to B$.

But $\mathbb F_p\otimes_A\mathbb Q_p\simeq 0$ and $\mathbb Q_p\otimes_A\mathbb Q_p\simeq\mathbb Q_p$. The mixed terms vanish in every degree, so the cosimplicial object splits as

$$
C^\bullet\simeq
\mathbb F_p^{\otimes_A(\bullet+1)}\times\operatorname{const}(\mathbb Q_p).
$$

In the derived category of $A$-modules, the projection $\pi$ from the totalization to the second factor has a section $s=(0,\operatorname{id})$. Write $q$ for the map induced by the augmentation.

![The composite from A through the totalization to the p-adic field is the inclusion.](#fig-aug)
*Here $j$ is the inclusion and $\pi s=\operatorname{id}$. If $q$ were an equivalence, $q^{-1}s$ would split $j$.*

This is impossible since $j$ is not surjective on degree-zero homology. Hence $q$ is not an equivalence. If $L$ preserved this totalization, the splitting would make $Lq$ an equivalence and conservativity would force $q$ to be an equivalence. Thus $L$ does not preserve this totalization.

# 图源 / Figure sources

```tikz fig-words
\begin{tikzpicture}[>={Stealth[length=4.4pt,width=3.7pt,inset=.9pt]},line cap=round,line join=round,font=\large]
\definecolor{ink}{HTML}{073768}
\definecolor{slate}{HTML}{4F6577}
\definecolor{jade}{HTML}{067565}
\definecolor{rust}{HTML}{B34C20}
\definecolor{rule}{HTML}{C5D3DC}
\tikzset{word/.style={ink,inner sep=2.7pt},
         calc/.style={ink,line width=.95pt,->,shorten <=1.4pt,shorten >=1.75pt},
         act/.style={jade,line width=.95pt,->,shorten <=1.4pt,shorten >=1.75pt}}
\node[word] (A) at (0,0)
 {$\underbrace{\bigl[[x][y]^{-1}\bigr]\,\bigl[[y][z]\bigr]}_{\displaystyle[u][v]}$};
\node[word] (B) at (-1.98,-1.99) {$[x]{\color{rust}[y]^{-1}[y]}[z]$};
\draw[rust,line width=1.15pt] (-2.72,-2.22)--(-1.24,-1.77);
\node[jade,inner sep=2.7pt] (C) at (1.98,-1.99) {$a=\alpha(u),\ b=\alpha(v)$};
\node[word] (E) at (1.98,-3.18) {$[a][b]$};
\draw[calc] (C)--(E);
\draw[calc] (-.075,-.845) -- (B.north);
\draw[act] (.075,-.845)-- (C.north);
\node[word] (D) at (-1.98,-3.18) {$[x][z]$};
\draw[calc] (B) -- (D);
\node[word] (P) at (-1.98,-4.49) {$\alpha([x][z])$};
\node[word] (Q) at (1.98,-4.49) {$\alpha([a][b])$};
\draw[act] (E) -- node[right=3pt] {$\alpha$}(Q);
\draw[act] (D) -- node[left=3pt] {$\alpha$}(P);
\node[slate] at (0,-4.36) {$\overset{?}{=}$};
\end{tikzpicture}
```

```tikz fig-cocones
\begin{tikzpicture}[>={Stealth[length=4.4pt,width=3.7pt,inset=.9pt]},line cap=round,line join=round,font=\large]
\definecolor{ink}{HTML}{073768}
\definecolor{slate}{HTML}{4F6577}
\definecolor{jade}{HTML}{067565}
\definecolor{rust}{HTML}{B34C20}
\definecolor{rule}{HTML}{C5D3DC}
\tikzset{cone/.style={ink,line width=.92pt,->,shorten <=1.5pt,shorten >=1.6pt},
 proj/.style={slate,line width=.84pt,|->,shorten <=1.5pt,shorten >=1.7pt},
 induce/.style={jade,line width=.92pt,->,shorten <=1.5pt,shorten >=1.8pt}}
\node[ink] (A) at (-3.33,0) {$(X,\alpha)$};
\node[ink] (B) at (0,0) {$\Phi(B_n)$};
\node[ink] (C) at (3.33,0) {$\Phi(|B_\bullet|)$};
\draw[cone] (B)--(A);
\draw[cone] (B)--(C);
\node[ink] (D) at (-3.33,-1.6) {$\vphantom{|B|}X$};
\node[ink] (E) at (0,-1.6) {$UB_n$};
\node[ink] (F) at (3.33,-1.6) {$U|B_\bullet|$};
\foreach \a/\b in {A/D,B/E,C/F}{\draw[proj] (\a)--node[right=2pt] {$U_T$}(\b);}
\draw[cone] (E)--(D);
\draw[cone] (E)--(F);
\node[jade] (G) at (0,-3.14) {$|UB_\bullet|$};
\draw[cone] (E)--(G);
\draw[induce] (G)--node[below left=1pt,pos=.49] {$\lambda$}(D);
\draw[induce] (G)--node[below right=1pt,pos=.49] {$\rho$}(F);
\end{tikzpicture}
```

```tikz fig-extra
\begin{tikzpicture}[>={Stealth[length=4.4pt,width=3.7pt,inset=.9pt]},line cap=round,line join=round,font=\large]
\definecolor{ink}{HTML}{073768}
\definecolor{slate}{HTML}{4F6577}
\definecolor{jade}{HTML}{067565}
\definecolor{rust}{HTML}{B34C20}
\definecolor{rule}{HTML}{C5D3DC}
\tikzset{pt/.style={circle,draw=ink,fill=white,inner sep=2.35pt,line width=1pt},
 inf/.style={circle,draw=jade,fill=jade,inner sep=2.5pt,line width=.9pt},
 copy/.style={slate,line width=.85pt,->,shorten <=1.7pt,shorten >=1.85pt},
 glue/.style={jade,line width=1.1pt,->,shorten <=1.7pt,shorten >=1.85pt}}
\draw[rule,thick] (0,0)--(4.2,0);
\draw[rule,thick] (0,-1.82)--(4.2,-1.82);
\node[inf] (P) at (0,0) {};
\node[jade,above=2pt] at (P.north) {$-\infty$};
\node[inf] (Q) at (0,-1.82) {};
\node[jade,below=2pt] at (Q.south) {$-\infty$};
\foreach \x/\n in {1.4/0,2.8/1,4.2/2}{
  \node[pt] (a\n) at (\x,0) {};
  \node[ink,above=2pt] at (a\n.north) {$\n$};}
\foreach \x/\n in {2.1/0,4.2/1}{
  \node[pt] (b\n) at (\x,-1.82) {};
  \node[ink,below=2pt] at (b\n.south) {$\n$};}
\draw[glue] (P)--(Q);
\draw[glue] (a0)--(Q);
\draw[copy] (a1)--(b0);
\draw[copy] (a2)--(b1);
\draw[rule] (5,.42)--(5,-2.24);
\node[ink] (X) at (6.15,0) {$X_2$};
\node[ink] (Y) at (6.15,-1.82) {$X_1$};
\draw[glue] (Y)--node[right=3pt] {$s_{-1}$}(X);
\end{tikzpicture}
```

```tikz fig-eval
\begin{tikzcd}[column sep=3em, row sep=3em]
X \arrow[r,"\eta_X"]\arrow[dr,equal] & TX\arrow[d,"\alpha"] & T^2X\arrow[r,"\mu_X"]\arrow[d,"T\alpha"'] & TX\arrow[d,"\alpha"]\\
& X & TX\arrow[r,"\alpha"'] & X
\end{tikzcd}
```
```tikz fig-adj
\begin{tikzcd}[column sep=3.5em]
\mathcal C \arrow[r,shift left=1.2ex,"F"]\arrow[r,phantom,"\bot" description] & \mathcal D \arrow[l,shift left=1.2ex,"U"]
\end{tikzcd}
```
```tikz fig-comparison
\begin{tikzcd}[column sep=2.9em, row sep=3em]
\mathcal D\arrow[rr,"\Phi"]\arrow[dr,"U"'] & & \mathsf{LMod}_T(\mathcal C)\arrow[dl,"U_T"]\\
& \mathcal C &
\end{tikzcd}
```
```tikz fig-bar
\begin{tikzcd}[column sep=3.8em,row sep=4em]
FTX \arrow[r,shift left=1.7ex,"\varepsilon_{FX}"]\arrow[r,shift right=1.7ex,"F\alpha"']\arrow[d,mapsto,"U"'] & FX\arrow[d,mapsto,"U"]\\
T^2X \arrow[r,shift left=1.7ex,"\mu_X"]\arrow[r,shift right=1.7ex,"T\alpha"'] & TX\arrow[r,"\alpha"] & X
\end{tikzcd}
```
```tikz fig-aug
\begin{tikzcd}[column sep=3.1em,row sep=3em]
A\arrow[r,"q"]\arrow[dr,hook,"j"'] & \operatorname{Tot}(C^\bullet)\arrow[d,"\pi"]\\
& \mathbb Q_p\arrow[u,bend right=38,"s"']
\end{tikzcd}
```

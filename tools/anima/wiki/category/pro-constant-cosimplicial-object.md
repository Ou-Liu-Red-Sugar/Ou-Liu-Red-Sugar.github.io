+++
order = 48
catalog_order = 136
related = ["cosimplicial-object", "totalization", "limit", "filtered-colimit", "descendable-algebra"]
glossary = ["I:pro-constant cosimplicial object"]

[[references]]
author = "Jacob Lurie"
title = "Higher Algebra"
url = "https://www.math.ias.edu/~lurie/papers/HA.pdf"
lang = "en"
locators = [{page = 75, locator = "Lemma 1.2.4.17"}]

[[references]]
author = "Akhil Mathew"
title = "The Galois group of a stable homotopy theory"
url = "https://arxiv.org/pdf/1404.2156"
lang = "en"
locators = [{page = 17, locator = "Proposition 3.10"}, {page = 18, locator = "Example 3.11"}, {page = 19, locator = "Proposition 3.20"}]

[[references]]
author = "Ivan Zelich"
title = "Faithfully flat ring maps are not descendable"
url = "https://arxiv.org/pdf/2405.08124v2"
lang = "en"
locators = [{page = 9, locator = "Corollary 2.20"}]
+++

# pro-常值余单纯对象

在 $R$-模的经典范畴中，考虑一座塔 $X_n=Q\oplus E_n$，其中的过渡映射保留 $Q$ 分量，抹去另一分量。

$$
\tau_{n+1,n}\colon Q\oplus E_{n+1}\longrightarrow Q\oplus E_n,\qquad(q,e)\longmapsto(q,0).
$$

记 $i_n$ 和 $r_n$ 为 $Q$ 的包含和投影。若 $E_n\ne 0$，它们在第 $n$ 层并不互逆。不过，只要多取一层，就有

$$
r_n i_n=\operatorname{id}_Q,\qquad i_n r_{n+1}=\tau_{n+1,n}.
$$

因此，各层未必同构于 $Q$，整座塔却在 pro-范畴中等价于常值塔 $\{Q\}$。对于[[cosimplicial-object|余单纯对象]]，我们考察的是各阶部分[[totalization|整体化]]组成的塔。这座塔等价于常值塔时，就称原来的余单纯对象为 pro-常值的。

## 定义

设 $\mathcal C$ 有有限极限，$Q^\bullet\colon\mathbb{\Delta}\to\mathcal C$ 是余单纯对象。将它限制到 $[0],\ldots,[n]$ 组成的满子范畴 $\mathbb{\Delta}_{\le n}\subset\mathbb{\Delta}$，记
$$
T_n=\operatorname{Tot}_{\le n}(Q^\bullet)=\lim_{[q]\in\mathbb{\Delta}_{\le n}}Q^q.
$$
限制映射 $\tau_{n,m}\colon T_n\to T_m$（$n\ge m$）给出一座塔，其中 $T_0\simeq Q^0$。

若这座塔在 $\operatorname{Pro}(\mathcal C)$ 中等价于常值塔 $\{Q\}$，就称 $Q^\bullet$ 是以 $Q$ 为值的 **pro-常值余单纯对象**。若已给出增广 $Q\to Q^\bullet$，就要求它诱导的 $\{Q\}\to\{T_n\}_n$ 是等价。

**塔之间的态射.** 两座塔 $X_\bullet=\{X_n\}$ 和 $Y_\bullet=\{Y_m\}$ 之间的映射生象为
$$
\operatorname{Map}_{\operatorname{Pro}(\mathcal C)}(X_\bullet,Y_\bullet)\coloneqq\lim_m\operatorname{colim}_n\operatorname{Map}_{\mathcal C}(X_n,Y_m).
$$
固定 $m$ 后，一条到 $Y_m$ 的映射可以由某一层的 $X_n\to Y_m$ 代表。外面的极限还要求对不同的 $m$ 相容。

## 等价刻画

**Mathew 的判据.** 设 $i\colon\{Q\}\to\{T_n\}$ 来自给定的增广。它是 pro-等价，当且仅当 $i$ 把 $Q$ 表成这座塔的极限，并且任意保持有限极限的函子都保持这个极限。目标范畴可以是任意有有限极限的范畴。

## 例子

**分裂的 Amitsur 图表.** 设交换环同态 $f\colon A\to B$ 有环同态左逆 $s\colon B\to A$。在增广图表 $A\to B^{\otimes_A(\bullet+1)}$ 中，令 $e_0=s$，对 $n\ge 1$ 令

$$
e_n(b_0\otimes\cdots\otimes b_n)
=s(b_0)(b_1\otimes\cdots\otimes b_n).
$$

由于 $s$ 保持乘法且 $sf=\operatorname{id}_A$，这族额外余退化使增广图表分裂。分裂增广把 $A$ 表为这个余单纯图表的整体化，且任意函子都保持这个整体化。整体化是各阶部分整体化的逆极限，而保持有限极限的函子还保持各阶部分整体化。由上述判据，部分整体化塔以 $A$ 为值 pro-常值。

**逆极限为零的塔.** 对一般的塔，只知道逆极限还不能判定 pro-常值性。在 Abel 群范畴中考虑由包含 $2^{n+1}\mathbb Z\hookrightarrow 2^n\mathbb Z$ 组成的塔。它的逆极限是 $\bigcap_{n\ge 0}2^n\mathbb Z=0$。任意有限步包含的复合仍非零，所以这座塔在 pro-范畴中不等价于零。对每一层作纯量扩张 $-\otimes_{\mathbb Z}\mathbb Q$，由包含 $2^n\mathbb Z\subset\mathbb Q$ 可将各层等同于 $\mathbb Q$，过渡映射都变为恒等映射。于是
$$
\Bigl(\lim_n 2^n\mathbb Z\Bigr)\otimes_{\mathbb Z}\mathbb Q = 0 \;\neq\; \mathbb Q = \lim_n\bigl(2^n\mathbb Z\otimes_{\mathbb Z}\mathbb Q\bigr).
$$

## 性质

设 $i\colon\{Q\}\to\{T_n\}$ 是等价，记其分量为 $i_m\colon Q\to T_m$。由于

$$
\operatorname{Map}_{\operatorname{Pro}(\mathcal C)}(\{T_n\},\{Q\})
\simeq\operatorname{colim}_n\operatorname{Map}_{\mathcal C}(T_n,Q),
$$

逆映射可由某个有限阶段的 $r\colon T_N\to Q$ 代表。

![从 Tₙ 向 Tₘ 的过渡可以经 T_N 到 Q 的虚线 r 及 Q 到 Tₘ 的 iₘ 分解](#fig-1)
*先固定 $N$ 和 $r$。每给定一个 $m$，就可以选到足够大的 $n$，使下方的弧线与经过 $Q$ 的复合同伦。*

在 pro-范畴中，$i$ 与 $r$ 所代表的逆映射按两种次序复合，都同伦于相应的恒等态射。因此

$$
ri_N\simeq\operatorname{id}_Q,\qquad
i_m r\tau_{n,N}\simeq\tau_{n,m}.
$$

确切地说，对每个 $m$，存在 $n\ge\max\{m,N\}$ 使第二式成立。在开头的模塔中，取 $N=0$ 和 $n=m+1$ 就够了。

**整体化.** 仍假设部分整体化塔以 $Q$ 为值 pro-常值。取任意 $Z\in\mathcal C$，从常值塔 $\{Z\}$ 映到上述两座塔，就有
$$
\operatorname{Map}_{\mathcal C}(Z,Q)\simeq\lim_n\operatorname{Map}_{\mathcal C}(Z,T_n).
$$
因此逆极限存在，且 $Q\simeq\lim_n T_n\simeq\operatorname{Tot}(Q^\bullet)$。

**部分整体化为何只需有限极限.** $\mathbb{\Delta}_{\le n}$ 中的态射可以组成任意长的链。要计算 $T_n$，可以改用 $[n]$ 的非空子集按包含组成的偏序集 $\mathcal P_n$。把子集 $S$ 看作带诱导次序的全序集，得到共首函子 $\mathcal P_n\to\mathbb{\Delta}_{\le n}$，因而

$$
T_n\simeq\lim_{S\in\mathcal P_n} Q^{|S|-1}.
$$

例如 $n=1$ 时，两个单点子集都包含在 $\{0,1\}$ 中，给出的两条态射就是两个余面映射。

![两份零次对象经两个余面映射指向一次对象，左上角为第一阶部分整体化](#fig-low)
*第一阶部分整体化是这两个余面映射的拉回。*

$\mathcal P_n$ 只有有限条严格递增链，所以这个极限是有限极限。设 $\mathcal D$ 有有限极限，$F\colon\mathcal C\to\mathcal D$ 保持有限极限。若原塔 pro-常值，逐层施 $F$ 后，它仍与常值塔等价。

![逐层施 F 后的塔和 FQ 的部分整体化塔等价，取极限后得到 FQ 的整体化](#fig-2)
*上排是 pro-范畴中的等价。下排取各塔的逆极限，得到 $F(Q)\simeq\operatorname{Tot}(FQ^\bullet)$。*

因此，即使 $F$ 不保持一般的可数逆极限，也有

$$
F(\operatorname{Tot}Q^\bullet)\simeq F(Q)\simeq\operatorname{Tot}(FQ^\bullet).
$$

例如，$A$ 是交换环时，稳定范畴 $\mathsf D(A)$ 中的导出张量函子 $M\otimes_A^{\mathbf L}-$ 是正合的，故保持有限极限。在 $A$-模的经典范畴中，$M\otimes_A-$ 保持有限极限恰好要求 $M$ 平坦。

**同伦群塔.** 设 $\{T_n\}$ 是以 $Q$ 为值的 pro-常值谱塔。对固定的 $k,m$ 和充分大的 $n$，经 $Q$ 的分解给出

$$
\operatorname{im}(\pi_k\tau_{n,m})=\operatorname{im}(\pi_k i_m).
$$

从左到右的包含来自分解，反向包含来自 $i_m\simeq\tau_{n,m}i_n$。像最终稳定，故满足 Mittag-Leffler 条件，$\lim_n^1\pi_kT_n=0$。

## 关联

**可下降判据.** 设 $A\to B$ 是交换环同态，在 $\mathsf D(A)$ 中记 $C^n=B^{\otimes_A^{\mathbf L}(n+1)}$。Mathew 的判据说，$B$ 是[[descendable-algebra|可下降的]] $A$-代数，当且仅当增广 Amitsur 图表 $A\to C^\bullet$ 以 $A$ 为值 pro-常值。

若增广诱导 pro-等价，取代表逆映射的 $r\colon T_N\to A$，便知 $A$ 是 $T_N$ 的[[retract|收缩核]]。每个 $T_N$ 都由 $B$ 的导出张量幂取有限极限得到。因此 $B$ 生成的厚张量理想包含 $A$，这正是可下降性。

反过来，考虑使下列增广以 $M$ 为值 pro-常值的所有 $M\in\mathsf D(A)$，

$$
M\longrightarrow M\otimes_A^{\mathbf L}C^\bullet.
$$

部分整体化正合，pro-等价对收缩核封闭，与任一对象作导出张量积又保持有限极限，故这些 $M$ 构成厚张量理想。取 $M=B$ 时，把新添的因子与相邻因子相乘就得到额外余退化，因而此理想包含 $B$。若 $B$ 可下降，它就包含 $A$，这给出所需的 pro-等价。

卷一还区分了忠实平坦下降与可下降性。Zelich 给出了忠实平坦而不可下降的环同态。

# pro-constant cosimplicial object

In the ordinary category of $R$-modules consider a tower $X_n=Q\oplus E_n$ whose transition maps keep the $Q$-component and kill the other summand.

$$
\tau_{n+1,n}\colon Q\oplus E_{n+1}\longrightarrow Q\oplus E_n,\qquad(q,e)\longmapsto(q,0).
$$

Let $i_n$ and $r_n$ denote the inclusion and projection of $Q$. They are not inverse at a stage with $E_n\ne 0$. Yet allowing just one transition gives

$$
r_n i_n=\operatorname{id}_Q,\qquad i_n r_{n+1}=\tau_{n+1,n}.
$$

Thus the stages need not be isomorphic to $Q$, yet the tower is equivalent in the pro-category to the constant tower $\{Q\}$. For a [[cosimplicial-object|cosimplicial object]], the tower of interest is the tower of partial [[totalization|totalizations]]. The cosimplicial object is pro-constant if this tower is equivalent to a constant one.

## Definition

Let $\mathcal C$ admit finite limits and let $Q^\bullet\colon\mathbb{\Delta}\to\mathcal C$ be cosimplicial. Restrict to the full subcategory $\mathbb{\Delta}_{\le n}\subset\mathbb{\Delta}$ spanned by $[0],\ldots,[n]$ and write
$$
T_n=\operatorname{Tot}_{\le n}(Q^\bullet)=\lim_{[q]\in\mathbb{\Delta}_{\le n}}Q^q.
$$
Restriction gives a tower with maps $\tau_{n,m}\colon T_n\to T_m$ for $n\ge m$ and $T_0\simeq Q^0$.

We call $Q^\bullet$ **pro-constant** with value $Q$ if this tower is equivalent to the constant tower $\{Q\}$ in $\operatorname{Pro}(\mathcal C)$. If an augmentation $Q\to Q^\bullet$ is specified, we require the induced map $\{Q\}\to\{T_n\}_n$ to be an equivalence.

**Maps of towers.** The mapping anima between towers $X_\bullet=\{X_n\}$ and $Y_\bullet=\{Y_m\}$ is
$$
\operatorname{Map}_{\operatorname{Pro}(\mathcal C)}(X_\bullet,Y_\bullet)\coloneqq\lim_m\operatorname{colim}_n\operatorname{Map}_{\mathcal C}(X_n,Y_m).
$$
For fixed $m$, a map to $Y_m$ can be represented by a map $X_n\to Y_m$ from some stage. The outer limit imposes coherence as $m$ varies.

## Equivalent characterizations

**Mathew's criterion.** Let $i\colon\{Q\}\to\{T_n\}$ be induced by an augmentation. Then $i$ is a pro-equivalence if and only if it exhibits $Q$ as the limit of this tower and every finite-limit-preserving functor preserves this limit. The target may be any category admitting finite limits.

## Examples

**A split Amitsur diagram.** Suppose the map of commutative rings $f\colon A\to B$ has a left inverse $s\colon B\to A$. In the augmented diagram $A\to B^{\otimes_A(\bullet+1)}$, put $e_0=s$ and, for $n\ge 1$, set

$$
e_n(b_0\otimes\cdots\otimes b_n)
=s(b_0)(b_1\otimes\cdots\otimes b_n).
$$

Since $s$ is multiplicative and $sf=\operatorname{id}_A$, these extra codegeneracies split the augmentation. The split augmentation exhibits $A$ as the totalization, and every functor preserves this totalization. The totalization is the inverse limit of the partial totalizations, each of which is preserved by any functor that preserves finite limits. By the criterion above, the tower of partial totalizations is pro-constant with value $A$.

**A tower with zero inverse limit.** For a general tower, its limit alone does not determine pro-constancy. In abelian groups consider the tower of inclusions $2^{n+1}\mathbb Z\hookrightarrow 2^n\mathbb Z$. Its inverse limit is $\bigcap_{n\ge 0}2^n\mathbb Z=0$. No finite composite is zero, so the tower is nonzero in the pro-category. After extension of scalars to $\mathbb Q$ the inclusions $2^n\mathbb Z\subset\mathbb Q$ identify each term with $\mathbb Q$ and each transition with the identity. Thus
$$
\Bigl(\lim_n 2^n\mathbb Z\Bigr)\otimes_{\mathbb Z}\mathbb Q = 0 \;\neq\; \mathbb Q = \lim_n\bigl(2^n\mathbb Z\otimes_{\mathbb Z}\mathbb Q\bigr).
$$

## Properties

Suppose $i\colon\{Q\}\to\{T_n\}$ is an equivalence with components $i_m\colon Q\to T_m$. Since

$$
\operatorname{Map}_{\operatorname{Pro}(\mathcal C)}(\{T_n\},\{Q\})
\simeq\operatorname{colim}_n\operatorname{Map}_{\mathcal C}(T_n,Q),
$$

we can represent its inverse by a map $r\colon T_N\to Q$ at some finite stage.

![The transition from Tₙ to Tₘ factors up to homotopy through the dashed map r from T_N to Q](#fig-1)
*Fix $N$ and $r$. For each $m$ one can take $n$ large enough for the curved arrow to be homotopic to the composite through $Q$.*

In the pro-category, composing $i$ with the inverse represented by $r$ in either order gives a map homotopic to the corresponding identity. It follows that

$$
ri_N\simeq\operatorname{id}_Q,\qquad
i_m r\tau_{n,N}\simeq\tau_{n,m}.
$$

More precisely, for each $m$ there exists $n\ge\max\{m,N\}$ for which the second relation holds. For the tower of modules above, $N=0$ and $n=m+1$ suffice.

**Totalization.** Continue to assume that the tower of partial totalizations is pro-constant with value $Q$. Mapping the constant tower $\{Z\}$ into both towers for any $Z\in\mathcal C$ gives
$$
\operatorname{Map}_{\mathcal C}(Z,Q)\simeq\lim_n\operatorname{Map}_{\mathcal C}(Z,T_n).
$$
Thus the inverse limit exists and $Q\simeq\lim_n T_n\simeq\operatorname{Tot}(Q^\bullet)$.

**Finite limits suffice for partial totalizations.** Morphisms in $\mathbb{\Delta}_{\le n}$ can form arbitrarily long chains. Instead we can compute $T_n$ using the poset $\mathcal P_n$ of nonempty subsets of $[n]$ ordered by inclusion. Giving each subset $S$ its induced order defines a coinitial functor $\mathcal P_n\to\mathbb{\Delta}_{\le n}$. Hence

$$
T_n\simeq\lim_{S\in\mathcal P_n} Q^{|S|-1}.
$$

For $n=1$, the inclusions of the two singletons into $\{0,1\}$ give the two coface maps.

![The two coface maps from degree zero to degree one have the first partial totalization as their pullback](#fig-low)
*The first partial totalization is the pullback of these two coface maps.*

There are only finitely many strictly increasing chains in $\mathcal P_n$, so this is a finite limit. Suppose $\mathcal D$ admits finite limits and $F\colon\mathcal C\to\mathcal D$ preserves them. If the original tower is pro-constant, it remains so after applying $F$ levelwise.

![Applying F to the tower and taking the tower of FQ give equivalent pro-objects, with their limits below](#fig-2)
*The top row consists of equivalences in the pro-category. Taking inverse limits gives $F(Q)\simeq\operatorname{Tot}(FQ^\bullet)$ in the bottom row.*

Thus even if $F$ does not preserve countable inverse limits in general, we have

$$
F(\operatorname{Tot}Q^\bullet)\simeq F(Q)\simeq\operatorname{Tot}(FQ^\bullet).
$$

For a commutative ring $A$, the derived tensor functor $M\otimes_A^{\mathbf L}-$ on the stable category $\mathsf D(A)$ is exact and hence preserves finite limits. In the ordinary category of $A$-modules, $M\otimes_A-$ preserves finite limits precisely when $M$ is flat.

**Homotopy groups.** Suppose $\{T_n\}$ is a pro-constant tower of spectra with value $Q$. For fixed $k,m$ and sufficiently large $n$, the factorization through $Q$ gives

$$
\operatorname{im}(\pi_k\tau_{n,m})=\operatorname{im}(\pi_k i_m).
$$

The factorization gives one inclusion, and $i_m\simeq\tau_{n,m}i_n$ gives the other. The images stabilize, so the Mittag-Leffler condition holds and $\lim_n^1\pi_kT_n=0$.

## Connections

**Descendability.** For a map of commutative rings $A\to B$, write $C^n=B^{\otimes_A^{\mathbf L}(n+1)}$ in $\mathsf D(A)$. By Mathew's criterion, $B$ is [[descendable-algebra|descendable]] over $A$ if and only if the augmented Amitsur diagram $A\to C^\bullet$ is pro-constant with value $A$.

If the augmentation induces a pro-equivalence, a representative $r\colon T_N\to A$ of its inverse exhibits $A$ as a [[retract|retract]] of $T_N$. Each $T_N$ is a finite limit of derived tensor powers of $B$. Thus the thick tensor ideal generated by $B$ contains $A$, which is precisely descendability.

Conversely, consider the objects $M\in\mathsf D(A)$ for which the following augmentation is pro-constant with value $M$.

$$
M\longrightarrow M\otimes_A^{\mathbf L}C^\bullet.
$$

These objects form a thick tensor ideal. Partial totalizations are exact, pro-equivalences are closed under retracts, and derived tensoring with any object preserves finite limits. For $M=B$, multiplication of the new factor with its neighbor supplies extra codegeneracies, so the ideal contains $B$. If $B$ is descendable, it also contains $A$, giving the required pro-equivalence.

Volume I distinguishes faithfully flat descent from descendability. Zelich constructed faithfully flat ring maps that are not descendable.

# 图源 / Figure sources

```tikz fig-low
\begin{tikzcd}
T_1\arrow[r]\arrow[d]\arrow[dr,phantom,"\lrcorner",very near start] & Q^0 \arrow[d,"d^0"]\\
Q^0\arrow[r,"d^1"'] & Q^1
\end{tikzcd}
```

```tikz fig-1
\begin{tikzcd}[column sep=3.3em, row sep=2.5em]
Q \arrow[d, "i_m"'] & Q \arrow[l, "\operatorname{id}_Q"'] \arrow[d, "i_N"] & \\
T_m & T_N \arrow[ul, dashed, "r" description] & T_n \arrow[l, "\tau_{n,N}"'] \arrow[ll, bend left=24, "\tau_{n,m}"]
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.0em, row sep=2.3em]
\{F(Q)\} \arrow[r, "\sim"] \arrow[d, "\lim"'] & \{F(T_n)\}_n \arrow[r, "\sim"] & \{\operatorname{Tot}_{\le n}(FQ^\bullet)\}_n \arrow[d, "\lim"] \\
F(Q) \arrow[rr, "\sim"] & & \operatorname{Tot}(F(Q^\bullet))
\end{tikzcd}
```

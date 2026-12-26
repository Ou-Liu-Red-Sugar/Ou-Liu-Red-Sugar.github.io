+++
order = 8
catalog_order = 4
related = ["natural-transformation", "bifibration", "extension-of-scalars", "restriction-of-scalars", "suspension", "loop-space", "colimit", "limit"]
glossary = ["I:adjunction"]
tags = ["GWXV"]
aliases = ["伴随函子", "伴随对", "adjoint pair"]
keywords = ["左伴随", "右伴随", "单位", "余单位", "left adjoint", "right adjoint", "unit", "counit"]

[[references]]
author = "Animarium"
title = "Stable Homotopy Theory and Higher Algebra"
url = "https://animarium.org/stable-homotopy-higher-algebra/section/adjunctions/definition-and-characterizations/index.html"
lang = "en"
locators = [{locator = "§22.1, Definition and characterizations"}]
+++

# 伴随

设 $X$ 是集合，$A$ 是 Abel 群。要从以 $X$ 为基的自由 Abel 群 $\mathbb Z[X]$ 映到 $A$，只需指定每个基元素 $[x]$ 的像。把这些像记为 $a(x)$，同态的取值就由下式确定。
$$
\sum_x n_x[x]\longmapsto\sum_x n_x a(x).
$$
两边的和都只有有限项非零。

忘掉 $A$ 的群结构，记所得集合为 $U(A)$。刚才的选择就是一个集合映射 $a\colon X\to U(A)$，于是有双射
$$
\operatorname{Hom}_{\mathsf{Ab}}(\mathbb Z[X],A)
\cong \operatorname{Hom}_{\mathsf{Set}}(X,U(A)).
$$
无论沿集合映射替换生成元，还是把它们的像再送到另一个群，这个对应都相容。我们称取自由 Abel 群的函子为忘却函子 $U$ 的**左伴随**。

## 定义

设 $\mathcal C,\mathcal D$ 是局部小范畴，$F\colon\mathcal C\to\mathcal D$ 和 $G\colon\mathcal D\to\mathcal C$ 是函子。$F$ 与 $G$ 之间的**伴随**是对 $X\in\mathcal C$ 和 $Y\in\mathcal D$ 都自然的等价
$$
\Phi_{X,Y}\colon\operatorname{Map}_{\mathcal D}(FX,Y)
\xrightarrow{\ \sim\ }\operatorname{Map}_{\mathcal C}(X,GY).
$$
此时称 $F$ 为 $G$ 的**左伴随**，$G$ 为 $F$ 的**右伴随**，记作 $F\dashv G$。

这里的自然性是指 $\Phi$ 是函子范畴 $\operatorname{Fun}(\mathcal C^{\mathrm{op}}\times\mathcal D,\mathsf{An})$ 中的等价。

## 等价刻画

**单位.** 把左边的恒等态射 $\mathrm{id}_{FX}$ 送到右边，得到
$$
\eta_X=\Phi_{X,FX}(\mathrm{id}_{FX})\colon X\to GFX.
$$
它们组成[[natural-transformation|自然变换]] $\eta\colon\mathrm{id}_{\mathcal C}\to GF$，称为伴随的**单位**。

给定 $u\colon FX\to Y$，把它写成 $u\circ\mathrm{id}_{FX}$。由 $\Phi$ 对第二个变量的自然性，$u$ 所对应的态射就是下图中的虚线。

![右图的 u 从 FX 到 Y。左图虚线 v 从 X 到 GY，同伦于先沿单位到 GFX，再沿 G(u) 到 GY 的复合。](#fig-1)
*$v=\Phi_{X,Y}(u)\simeq G(u)\circ\eta_X$。*

因此，只要给定自然变换 $\eta\colon\mathrm{id}_{\mathcal C}\to GF$，使 $u\mapsto G(u)\circ\eta_X$ 对每对 $X,Y$ 都给出映射生象的等价，就得到了伴随。这些等价对 $X$ 的自然性由 $\eta$ 的自然性保证。

**余单位.** 把右边的恒等态射 $\mathrm{id}_{GY}$ 送回左边，得到**余单位** $\varepsilon\colon FG\to\mathrm{id}_{\mathcal D}$ 的分量
$$
\varepsilon_Y=\Phi^{-1}_{GY,Y}(\mathrm{id}_{GY})\colon FGY\to Y.
$$
同样，利用 $\Phi^{-1}$ 对第一个变量的自然性，有
$$
\Phi^{-1}_{X,Y}(v)\simeq\varepsilon_Y\circ F(v).
$$
把两个恒等态射各自送到另一边再送回来，就得到两条三角关系。

![左图从 FX 经 FGF X 回到 FX，右图从 GY 经 GFG Y 回到 GY。两条斜边都是恒等态射。](#fig-tri)
*两条复合分别自然同伦于 $\mathrm{id}_{FX}$ 和 $\mathrm{id}_{GY}$。*

**左伴随的存在性.** 若只给定 $G$，对每个 $X$ 考虑函子
$$
Y\longmapsto\operatorname{Map}_{\mathcal C}(X,GY).
$$
$G$ 有左伴随，当且仅当每个这样的函子都能由某个 $FX$ 协变地表出。由 Yoneda 嵌入的全忠实性，这些表出对象组成函子 $F$。

也可以从单位所在的三角形反过来看。逗号范畴 $(X\downarrow G)$ 的对象是配有态射 $v\colon X\to GY$ 的 $Y$。若 $(X\downarrow G)$ 有[[initial-object|始对象]]，记为 $(FX,\eta_X)$。现在给定 $v$，要求出 $u\colon FX\to Y$。由始对象的定义，所有这样的 $u$ 连同同伦
$$
G(u)\circ\eta_X\simeq v
$$
构成可缩生象。这正是说 $u\mapsto G(u)\circ\eta_X$ 在每个 $v$ 处的纤维都可缩，因而是等价。所以，$G$ 有左伴随当且仅当每个 $(X\downarrow G)$ 都有始对象。

## 例子

**经典范畴.** 此时映射生象都是静止的，因而 $\Phi_{X,Y}$ 是态射集之间的双射。自然性所需的相容同伦由等式确定，所以只需给出对两个变量都自然的双射。上图中的两条关系也就成为三角恒等式。

例如在引言的自由 Abel 群与忘却函子的伴随中，单位把 $x$ 送到基元素 $[x]$。余单位则把形式和送到它在 $A$ 中的值，
$$
\varepsilon_A\colon\mathbb Z[U(A)]\to A,
\qquad \sum_a n_a[a]\longmapsto\sum_a n_a a.
$$
这里的右伴随 $U$ 不保持始对象，它把零群送到单点集，集合的始对象却是空集。

**纯量扩张与纯量限制.** 设 $R\to S$ 是交换环同态，$M$ 是 $R$-模，$N$ 是 $S$-模。沿环同态把 $N$ 看作 $R$-模，记为 $N_R$。张量积的泛性质给出双射
$$
\operatorname{Hom}_S(M\otimes_R S,N)\cong\operatorname{Hom}_R(M,N_R).
$$
给定左边的 $u$，取 $v(m)=u(m\otimes 1)$。反过来，由右边的 $v$ 定义 $u(m\otimes s)=s\,v(m)$。因此[[extension-of-scalars|纯量扩张]]左伴随于[[restriction-of-scalars|纯量限制]]。单位和余单位分别是
$$
\eta_M(m)=m\otimes 1,\qquad\varepsilon_N(n\otimes s)=s\,n.
$$

这个左伴随未必保持核。例如，沿 $\mathbb Z\to\mathbb F_2$ 作纯量扩张，整数上的乘二映射变为零映射。
$$
\bigl(\mathbb Z\xrightarrow{\cdot\,2}\mathbb Z\bigr)
\quad\longmapsto\quad
\bigl(\mathbb F_2\xrightarrow{0}\mathbb F_2\bigr).
$$
原来的核是零，作纯量扩张后仍是零，而新映射的核是 $\mathbb F_2$。一般地，沿 $R\to S$ 的纯量扩张保持有限极限，当且仅当 $S$ 作为 $R$-模是平坦的。

**纬悬与环路.** 在带基点生象范畴里，[[suspension|纬悬]] $\Sigma X=*\sqcup_X *$ 是推出，[[loop-space|环路生象]] $\Omega Y=*\times_Y *$ 是拉回。从推出映出和映入拉回都给出同一个映射生象
$$
\begin{aligned}
\operatorname{Map}_*(\Sigma X,Y)
&\simeq *\times_{\operatorname{Map}_*(X,Y)}*\\
&\simeq\operatorname{Map}_*(X,\Omega Y).
\end{aligned}
$$
这里两次都在零态射处取环路，所以 $\Sigma\dashv\Omega$。在稳定范畴中，这对伴随还是互逆等价。

## 性质

**唯一性.** 固定 $G$，若左伴随存在，所有左伴随 $F$ 连同伴随等价 $\Phi$ 组成的生象可缩。固定 $F$ 时，右伴随也有同样的唯一性。

**极限与余极限.** 设 $X\colon I\to\mathcal C$ 是小图表，$L$ 是它的[[colimit|余极限]]。对任意 $Y\in\mathcal D$ 有
$$
\begin{aligned}
\operatorname{Map}_{\mathcal D}(FL,Y)
&\simeq\operatorname{Map}_{\mathcal C}(L,GY)\\
&\simeq\lim_{i\in I^{\mathrm{op}}}\operatorname{Map}_{\mathcal C}(X_i,GY)\\
&\simeq\lim_{i\in I^{\mathrm{op}}}\operatorname{Map}_{\mathcal D}(FX_i,Y).
\end{aligned}
$$
中间一步用到了 $L$ 的泛性质，前后两步用到了伴随。因而 $FL$ 就是图表 $F\circ X$ 的余极限。对偶地，右伴随保持已有的[[limit|极限]]。

**复合与单子.** 若还有 $F'\colon\mathcal D\to\mathcal E$ 和 $F'\dashv G'$，两次使用伴随等价就有 $F'F\dashv GG'$。伴随 $F\dashv G$ 在 $\mathcal C$ 上诱导[[monad-and-barr-beck|单子]]，其自函子为 $T=GF$，单位为 $\eta$，乘法由余单位给出
$$
\mu=G\varepsilon F\colon GFGF\to GF.
$$

## 关联

**整体截面.** 把整体截面看成取值于 $\mathsf{CAlg}^{\mathrm{op}}$ 的函子，它左伴随于 $\operatorname{Spec}$。对概形 $X$ 和交换环 $R$，对应的自然双射是
$$
\operatorname{Hom}_{\mathsf{Sch}}(X,\operatorname{Spec} R)
\cong\operatorname{Hom}_{\mathsf{CAlg}}(R,\Gamma(X,\mathcal O_X)).
$$

**层化.** 在景上，层化左伴随于从层到预层的包含。

**六函子.** 在[[six-functor-formalism|六函子理论]]中，给定几何框架 $(\mathcal C,E)$，对 $f\colon X\to Y$ 有 $f^*\dashv f_*$。当 $f\in E$ 时，还有[[exceptional-pushforward|反常前推]]与[[exceptional-pullback|反常拉回]]的伴随 $f_!\dashv f^!$。在每个系数范畴中固定 $M$，则有
$$
-\otimes M\dashv\underline{\operatorname{Hom}}(M,-).
$$

## 补充

### 怎样用单位和余单位判断全忠实性？

设 $F\dashv G$。对 $a\colon X\to X'$，由单位的自然性有
$$
\Phi_{X,FX'}(F(a))\simeq GF(a)\eta_X\simeq\eta_{X'}a.
$$

![上边由 F 诱导，右边是伴随等价，斜边是与 X′ 处的单位后复合。](#fig-3)
*右边是等价，所以只需检验斜边是否为等价。*

由 Yoneda 引理，对每个 $X$，与 $\eta_{X'}$ 后复合都给出等价，当且仅当 $\eta_{X'}$ 是等价。所以 $F$ 全忠实当且仅当单位是等价。对偶地，$G$ 全忠实当且仅当余单位是等价。

---

沿 $\mathbb Z\hookrightarrow\mathbb Q$ 作纯量扩张时，取 $M=\mathbb Z/2\mathbb Z$，就有 $M\otimes_{\mathbb Z}\mathbb Q=0$。单位不是同构，所以纯量扩张不全忠实。

对任意 $\mathbb Q$-模 $N$，余单位 $N\otimes_{\mathbb Z}\mathbb Q\to N$ 却是同构。逆映射为 $n\mapsto n\otimes 1$。事实上，对 $b\ne0$ 有
$$
n\otimes\frac ab=\frac nb\otimes a=\frac{an}b\otimes 1.
$$
因此纯量限制把 $\mathbb Q$-模范畴全忠实地嵌入 Abel 群范畴。

### 逗号范畴怎样记下伴随？

记 $\operatorname{Ar}(\mathcal C)=\operatorname{Fun}([1],\mathcal C)$。分别取箭头的起点和终点，得到函子 $e_0,e_1$。在下图中沿底边拉回。

![两个方块的左下角都是同一个积范畴，左上角都是拉回所得的逗号范畴。左图的底边对第一个变量作 F，右图的底边对第二个变量作 G。](#fig-2)
*在 $(X,Y)$ 处，两条投影 $p,q$ 的纤维分别为 $\operatorname{Map}_{\mathcal D}(FX,Y)$ 和 $\operatorname{Map}_{\mathcal C}(X,GY)$。*

这两个[[bifibration|双纤维化]]分别记录了定义中等价两侧的函子。因此，给出伴随就相当于给出它们在 $\mathcal C\times\mathcal D$ 上的等价。

# adjunction

Let $X$ be a set and $A$ an abelian group. To specify a homomorphism from the free abelian group $\mathbb Z[X]$ to $A$, choose the image $a(x)$ of each basis element $[x]$. The homomorphism is then given by
$$
\sum_x n_x[x]\longmapsto\sum_x n_x a(x),
$$
where only finitely many coefficients are nonzero.

Write $U(A)$ for the underlying set of $A$. The choice of images is just a function $a\colon X\to U(A)$, giving a bijection
$$
\operatorname{Hom}_{\mathsf{Ab}}(\mathbb Z[X],A)
\cong\operatorname{Hom}_{\mathsf{Set}}(X,U(A)).
$$
The correspondence is natural both in the set of generators and in the group receiving their images. We call the free abelian group functor a **left adjoint** to the forgetful functor $U$.

## Definition

Let $\mathcal C,\mathcal D$ be locally small categories and let $F\colon\mathcal C\to\mathcal D$ and $G\colon\mathcal D\to\mathcal C$ be functors. An **adjunction** $F\dashv G$ is an equivalence
$$
\Phi_{X,Y}\colon\operatorname{Map}_{\mathcal D}(FX,Y)
\xrightarrow{\ \sim\ }\operatorname{Map}_{\mathcal C}(X,GY)
$$
natural in $X\in\mathcal C$ and $Y\in\mathcal D$. We call $F$ a **left adjoint** to $G$ and $G$ a **right adjoint** to $F$.

Naturality means that $\Phi$ is an equivalence in $\operatorname{Fun}(\mathcal C^{\mathrm{op}}\times\mathcal D,\mathsf{An})$.

## Equivalent characterizations

**Unit.** The identity of $FX$ on the left corresponds to
$$
\eta_X=\Phi_{X,FX}(\mathrm{id}_{FX})\colon X\to GFX.
$$
These maps form a [[natural-transformation|natural transformation]] $\eta\colon\mathrm{id}_{\mathcal C}\to GF$, called the **unit**.

Write a map $u\colon FX\to Y$ as $u\circ\mathrm{id}_{FX}$. Naturality in the second variable identifies its image under $\Phi$ with the dashed arrow below.

![The arrow u goes from FX to Y. The dashed arrow v from X to GY factors through the unit and G(u).](#fig-1)
*$v=\Phi_{X,Y}(u)\simeq G(u)\circ\eta_X$.*

Thus a natural transformation $\eta\colon\mathrm{id}_{\mathcal C}\to GF$ defines an adjunction if $u\mapsto G(u)\circ\eta_X$ gives an equivalence of mapping animae for each pair $X,Y$. Naturality in $X$ follows from that of $\eta$.

**Counit.** Taking the identity of $GY$ on the right back to the left gives the components of the **counit** $\varepsilon\colon FG\to\mathrm{id}_{\mathcal D}$,
$$
\varepsilon_Y=\Phi^{-1}_{GY,Y}(\mathrm{id}_{GY})\colon FGY\to Y.
$$
Likewise, naturality of $\Phi^{-1}$ in the first variable gives
$$
\Phi^{-1}_{X,Y}(v)\simeq\varepsilon_Y\circ F(v).
$$
Taking each identity across and back gives the triangle identities.

![The left triangle goes from FX back to FX via FGFX. The right goes from GY back to GY via GFGY. Both diagonals are identities.](#fig-tri)
*The composites are naturally homotopic to $\mathrm{id}_{FX}$ and $\mathrm{id}_{GY}$, respectively.*

**Existence of a left adjoint.** Given $G$, consider for each $X$ the functor
$$
Y\longmapsto\operatorname{Map}_{\mathcal C}(X,GY).
$$
A left adjoint exists if and only if each of these functors is corepresentable by some $FX$. By full faithfulness of the Yoneda embedding, the corepresenting objects assemble into a functor $F$.

We can also read the triangle for the unit in reverse. An object of the comma category $(X\downarrow G)$ is a $Y$ equipped with a map $v\colon X\to GY$. Suppose $(X\downarrow G)$ has an [[initial-object|initial object]], which we denote by $(FX,\eta_X)$. Given $v$, we now seek a map $u\colon FX\to Y$. By initiality, the choices of $u$ together with a homotopy
$$
G(u)\circ\eta_X\simeq v
$$
form a contractible anima. These are precisely the fibers of $u\mapsto G(u)\circ\eta_X$, so this map is an equivalence. Thus $G$ admits a left adjoint if and only if each $(X\downarrow G)$ has an initial object.

## Examples

**Ordinary categories.** The mapping animae are static, so $\Phi_{X,Y}$ is a bijection between hom-sets. Equalities determine the coherences for naturality. A bijection natural in both variables therefore suffices, and the two homotopies in the triangles above become the triangle identities.

For the free abelian group and forgetful functors in the introduction, the unit sends $x$ to the basis element $[x]$. The counit evaluates a formal sum in $A$,
$$
\varepsilon_A\colon\mathbb Z[U(A)]\to A,
\qquad \sum_a n_a[a]\longmapsto\sum_a n_a a.
$$
This right adjoint $U$ does not preserve initial objects. It takes the zero group to a singleton, while the initial set is empty.

**Extension and restriction of scalars.** Let $R\to S$ be a map of commutative rings, $M$ an $R$-module and $N$ an $S$-module. Write $N_R$ for $N$ regarded as an $R$-module. The universal property of tensor products gives a bijection
$$
\operatorname{Hom}_S(M\otimes_R S,N)\cong\operatorname{Hom}_R(M,N_R).
$$
Given $u$ on the left, put $v(m)=u(m\otimes 1)$. Conversely, given $v$ on the right, set $u(m\otimes s)=s\,v(m)$. Thus [[extension-of-scalars|extension of scalars]] is left adjoint to [[restriction-of-scalars|restriction of scalars]]. The unit and counit are
$$
\eta_M(m)=m\otimes 1,\qquad\varepsilon_N(n\otimes s)=s\,n.
$$

This left adjoint need not preserve kernels. For example, extending scalars along $\mathbb Z\to\mathbb F_2$ turns multiplication by two on the integers into the zero map.
$$
\bigl(\mathbb Z\xrightarrow{\cdot\,2}\mathbb Z\bigr)
\quad\longmapsto\quad
\bigl(\mathbb F_2\xrightarrow{0}\mathbb F_2\bigr).
$$
The original kernel stays zero after extension of scalars, whereas the new map has kernel $\mathbb F_2$. In general, extension of scalars along $R\to S$ preserves finite limits precisely when $S$ is flat over $R$.

**Suspension and loops.** In pointed animae, the [[suspension|suspension]] $\Sigma X=*\sqcup_X *$ is a pushout and the [[loop-space|loop anima]] $\Omega Y=*\times_Y *$ is a pullback. Mapping out of the pushout and into the pullback gives the same mapping anima
$$
\begin{aligned}
\operatorname{Map}_*(\Sigma X,Y)
&\simeq *\times_{\operatorname{Map}_*(X,Y)}*\\
&\simeq\operatorname{Map}_*(X,\Omega Y).
\end{aligned}
$$
Both constructions give loops based at the zero map, so $\Sigma\dashv\Omega$. In a stable category these adjoints are inverse equivalences.

## Properties

**Uniqueness.** Fix $G$. If a left adjoint exists, the anima of pairs consisting of a left adjoint $F$ and an adjunction equivalence $\Phi$ is contractible. The dual assertion holds for right adjoints with $F$ fixed.

**Limits and colimits.** Let $L$ be a [[colimit|colimit]] of a small diagram $X\colon I\to\mathcal C$. For any $Y\in\mathcal D$ we have
$$
\begin{aligned}
\operatorname{Map}_{\mathcal D}(FL,Y)
&\simeq\operatorname{Map}_{\mathcal C}(L,GY)\\
&\simeq\lim_{i\in I^{\mathrm{op}}}\operatorname{Map}_{\mathcal C}(X_i,GY)\\
&\simeq\lim_{i\in I^{\mathrm{op}}}\operatorname{Map}_{\mathcal D}(FX_i,Y).
\end{aligned}
$$
The middle step uses the universal property of $L$. The other two use the adjunction. Thus $FL$ is a colimit of $F\circ X$. Dually, right adjoints preserve existing [[limit|limits]].

**Composition and monads.** Given another adjunction $F'\dashv G'$ with $F'\colon\mathcal D\to\mathcal E$, applying the two adjunctions in turn gives $F'F\dashv GG'$. The adjunction $F\dashv G$ induces a [[monad-and-barr-beck|monad]] on $\mathcal C$ with endofunctor $T=GF$, unit $\eta$ and multiplication
$$
\mu=G\varepsilon F\colon GFGF\to GF.
$$

## Connections

**Global sections.** The global sections functor with values in $\mathsf{CAlg}^{\mathrm{op}}$ is left adjoint to $\operatorname{Spec}$. For a scheme $X$ and a commutative ring $R$ the corresponding natural bijection is
$$
\operatorname{Hom}_{\mathsf{Sch}}(X,\operatorname{Spec} R)
\cong\operatorname{Hom}_{\mathsf{CAlg}}(R,\Gamma(X,\mathcal O_X)).
$$

**Sheafification.** On a site, sheafification is left adjoint to the inclusion of sheaves into presheaves.

**Six operations.** In a [[six-functor-formalism|six-functor formalism]] on a geometric setup $(\mathcal C,E)$, we have $f^*\dashv f_*$ for $f\colon X\to Y$. For $f\in E$, [[exceptional-pushforward|exceptional pushforward]] is also left adjoint to [[exceptional-pullback|exceptional pullback]], $f_!\dashv f^!$. For fixed $M$ in a coefficient category,
$$
-\otimes M\dashv\underline{\operatorname{Hom}}(M,-).
$$

## Supplements

### How do the unit and counit detect full faithfulness?

Let $F\dashv G$. For $a\colon X\to X'$, naturality of the unit gives
$$
\Phi_{X,FX'}(F(a))\simeq GF(a)\eta_X\simeq\eta_{X'}a.
$$

![The upper edge is induced by F. The right edge is the adjunction equivalence. The diagonal is postcomposition with the unit at X′.](#fig-3)
*Since the right edge is an equivalence, it suffices to test the diagonal.*

By the Yoneda lemma, postcomposition with $\eta_{X'}$ induces an equivalence for every $X$ if and only if $\eta_{X'}$ is an equivalence. Thus $F$ is fully faithful if and only if the unit is an equivalence. Dually, $G$ is fully faithful if and only if the counit is an equivalence.

---

For extension of scalars along $\mathbb Z\hookrightarrow\mathbb Q$, take $M=\mathbb Z/2\mathbb Z$. Then $M\otimes_{\mathbb Z}\mathbb Q=0$, so the unit fails to be an isomorphism and extension of scalars is not fully faithful.

For a $\mathbb Q$-module $N$, the counit $N\otimes_{\mathbb Z}\mathbb Q\to N$ is an isomorphism with inverse $n\mapsto n\otimes 1$. Indeed, for $b\ne 0$ we have
$$
n\otimes\frac ab=\frac nb\otimes a=\frac{an}b\otimes 1.
$$
Thus restriction of scalars embeds $\mathbb Q$-modules fully faithfully into abelian groups.

### How do comma categories encode adjunctions?

Write $\operatorname{Ar}(\mathcal C)=\operatorname{Fun}([1],\mathcal C)$. Let $e_0,e_1$ evaluate an arrow at its starting and ending objects. Pull back along the bottom maps in the two squares.

![Both squares pull back arrow categories to the product category at bottom left. The left square uses F on the first variable, the right square G on the second.](#fig-2)
*Over $(X,Y)$ the fibers of $p,q$ are $\operatorname{Map}_{\mathcal D}(FX,Y)$ and $\operatorname{Map}_{\mathcal C}(X,GY)$, respectively.*

These [[bifibration|bifibrations]] encode the two functors in the definition. An adjunction therefore amounts to an equivalence between them over $\mathcal C\times\mathcal D$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[>=Latex, font=\small]
  \draw[rounded corners=6pt, fill=teal!8, draw=teal!65!black, line width=0.6pt] (-0.65,-1.55) rectangle (3.3,1.25);
  \node[text=teal!65!black, font=\bfseries] at (1.32,0.95) {$\mathcal{C}$};
  \node (X) at (0.1,0.2) {$X$};
  \node (GFX) at (2.15,0.2) {$GFX$};
  \node (GY) at (2.15,-1.1) {$GY$};
  \draw[->, line width=0.7pt, teal!65!black] (X) -- node[above] {$\eta_X$} (GFX);
  \draw[->, line width=0.7pt] (GFX) -- node[right] {$G(u)$} (GY);
  \draw[->, dashed, line width=0.8pt, red!62!black] (X) -- node[below left, text=red!62!black] {$v$} (GY);
  \draw[rounded corners=6pt, fill=teal!8, draw=teal!65!black, line width=0.6pt] (5.5,-1.55) rectangle (8.5,1.25);
  \node[text=teal!65!black, font=\bfseries] at (7.0,0.95) {$\mathcal{D}$};
  \node (FX) at (7.0,0.2) {$FX$};
  \node (Y) at (7.0,-1.1) {$Y$};
  \draw[->, line width=0.8pt, red!62!black] (FX) -- node[right, text=red!62!black] {$u$} (Y);
  \draw[->, line width=0.7pt] (3.5,0.5) to[bend left=18] node[above] {$F$} (5.3,0.5);
  \draw[->, line width=0.7pt] (5.3,-0.45) to[bend left=18] node[below] {$G$} (3.5,-0.45);
  \node at (4.4,0.03) {$\bot$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=2.8em,row sep=2.7em]
(F\downarrow\mathcal D) \arrow[r,"\pi"] \arrow[d,"p"'] \arrow[dr,phantom,"\lrcorner",very near start] & \operatorname{Ar}(\mathcal D) \arrow[d,"{(e_0,e_1)}"] & (\mathcal C\downarrow G) \arrow[r,"\pi'"] \arrow[d,"q"'] \arrow[dr,phantom,"\lrcorner",very near start] & \operatorname{Ar}(\mathcal C) \arrow[d,"{(e_0,e_1)}"]\\
\mathcal C\times\mathcal D \arrow[r,"F\times\mathrm{id}"'] & \mathcal D\times\mathcal D & \mathcal C\times\mathcal D \arrow[r,"\mathrm{id}\times G"'] & \mathcal C\times\mathcal C
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=3.4em, row sep=2.5em]
\operatorname{Map}_{\mathcal{C}}(X,X') \arrow[r, "F"] \arrow[dr, "{(\eta_{X'})_*}"'] & \operatorname{Map}_{\mathcal{D}}(FX,FX') \arrow[d, draw=teal!65!black, text=teal!65!black, "{\Phi_{X,FX'}}", "\sim"'] \\
& \operatorname{Map}_{\mathcal{C}}(X,GFX')
\end{tikzcd}
```

```tikz fig-tri
\begin{tikzcd}[column sep=3.1em,row sep=2.5em]
FX\arrow[r,"F(\eta_X)"]\arrow[dr,"\mathrm{id}"'] & FGFX\arrow[d,"\varepsilon_{FX}"] & GY\arrow[r,"\eta_{GY}"]\arrow[dr,"\mathrm{id}"'] & GFGY\arrow[d,"G(\varepsilon_Y)"]\\
& FX && GY
\end{tikzcd}
```

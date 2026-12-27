+++
order = 33
catalog_order = 118
related = ["noetherian-scheme", "exact-sequence", "perfect-complex", "dual-numbers", "compact-object", "finite-presentation", "ring-localization", "filtration"]
keywords = ["Noether", "Noether 环", "Noether 模", "升链条件", "ACC", "Noetherian ring", "Noetherian module", "ascending chain condition", "诺特环"]
tags = ["GEGL", "GPSA"]
glossary = ["I:Noetherian"]

[[references]]
author = "The Stacks Project Authors"
title = "Completion for Noetherian rings"
url = "https://stacks.math.columbia.edu/tag/05GH"
lang = "en"
locators = [{ locator = "Lemma 10.97.5 (Tag 05GH)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Characterizing perfect complexes"
url = "https://stacks.math.columbia.edu/tag/07LQ"
lang = "en"
locators = [{ locator = "Proposition 15.81.3 (Tag 07LQ)" }]

[[references]]
author = "Jacob Lurie"
title = "Higher Algebra"
url = "https://www.math.ias.edu/~lurie/papers/HA.pdf#page=1273"
lang = "en"
locators = [{ locator = "Definition 7.2.4.30" }]
+++

# Noether 性

把交换环 $R$ 看作自身上的模，只用 $1$ 就能生成它。它的子模，也就是 $R$ 的理想，是否也都有一组有限生成元？

设 $k$ 是域。在 $R=k[x_1,x_2,\ldots]$ 中考虑理想
$$
I=(x_1,x_2,\ldots).
$$
从 $I$ 中任取有限多个多项式，只会用到有限多个变元。把这些变元都置零，所选的多项式就全变成了零，其余无穷多个变元却原封不动。因此这几个多项式生成不了 $I$。可见，有限生成模的子模未必有限生成。

## 定义

设 $R$ 是交换环。若 $R$-模 $M$ 的每个子模都有限生成，就称 $M$ 具有 **Noether 性**，也称 $M$ 为 **Noether 模**。若 $R$ 作为自身上的模具有 Noether 性，就称 $R$ 为 **Noether 环**。

## 等价刻画

开头的理想 $I$ 是下面这条升链的并。每添一个变元，理想就严格增大。
$$
(x_1)\subsetneq(x_1,x_2)\subsetneq(x_1,x_2,x_3)\subsetneq\cdots.
$$
如果 $I$ 有一组有限生成元，它们会一起出现在某一项里，从那一项起，理想就不会再变了。

**升链条件（ACC）.** 一般地，$M$ 是 Noether 模当且仅当它的每条子模升链都最终稳定。具体说，给定
$$
M_1\subseteq M_2\subseteq\cdots\subseteq M,
$$
要有某个 $N$ 使得对所有 $n\ge N$ 都有 $M_n=M_N$。

事实上，设 $M$ 是 Noether 模。并集 $U=\bigcup_n M_n$ 也是子模，因而有一组有限生成元 $x_1,\ldots,x_k$。每个 $x_i$ 都在某个 $M_{n_i}$ 中。取 $N=\max_i n_i$，就有 $U=M_N$。若 $U=0$，取 $N=1$ 即可。

![子模升链的两种情形，实线在第 N 项后保持水平，虚线逐项上升。](#fig-1)
*实线从第 $N$ 项起就不再上升。开头的理想升链则像虚线一样，每一步都严格增大。*

**极大元条件.** 要证反方向，先看升链条件的一个推论。$M$ 的每个非空子模族按包含关系都有极大元。否则从任意一个成员出发，总能再选出严格包含它的成员，得到一条无限严格升链。

现在给定子模 $L\subseteq M$。它的有限生成子模构成非空族，因为零模就在其中。取其中的极大元 $L_0$。对任意 $x\in L$，$L_0+Rx$ 仍有限生成，只能等于 $L_0$。故 $L=L_0$，也就证明了 $M$ 是 Noether 模。

这样，子模都有限生成、每条升链最终稳定、每个非空子模族都有极大元，这三个条件彼此等价。

## 例子

**主理想与有限生成理想.** 在域 $k$ 上的一元多项式环 $k[x]$ 中，取非零理想 $I$ 中次数最小的非零多项式 $f$。用 $f$ 除 $I$ 的任意元素，余式仍在 $I$ 中。若余式非零，它的次数就比 $f$ 更小，所以余式只能为零。于是 $I=(f)$。

换成 $\mathbb Z[x]$，理想 $(2,x)$ 就不是主理想。若它由一个多项式生成，这个多项式就要同时整除 $2$ 和 $x$，只能是单位。可是 $\mathbb Z[x]/(2,x)\cong\mathbb F_2$，所以 $(2,x)$ 是真理想。尽管如此，Hilbert 基定理仍保证 $\mathbb Z[x]$ 的每个理想都有限生成。

**子环.** 同一定理说明 $k[x,y]$ 是 Noether 环。它的子环是否也都是 Noether 环？取
$$
A=k+xk[x,y]\subseteq k[x,y].
$$
看 $A$ 中的理想升链
$$
(xy)_A\subsetneq(xy,xy^2)_A\subsetneq\cdots.
$$
要看 $xy^{m+1}$ 能否由前 $m$ 个单项式生成，可以在 $k[x,y]$ 中模掉 $x^2$。任何 $a\in A$ 都能写成 $c+xg$，其中 $c\in k$，$g\in k[x,y]$。于是
$$
a\cdot xy^j\equiv cxy^j\pmod{x^2}.
$$
模掉 $x^2$ 后，$xy^{m+1}$ 仍不在 $xy,\ldots,xy^m$ 张成的 $k$-线性空间里。因此这条升链每一步都严格增大，$A$ 不是 Noether 环。

## 性质

**短正合列.** 考虑 $R$-模的[[exact-sequence|短正合列]]
$$
0\longrightarrow M'\longrightarrow M\xrightarrow{p}M''\longrightarrow 0.
$$
$M$ 是 Noether 模当且仅当 $M'$ 和 $M''$ 都是 Noether 模。把 $M'$ 看作 $M$ 的子模。若 $M$ 是 Noether 模，$M'$ 中的升链也是 $M$ 中的升链，因而最终稳定。至于 $M''$ 中的升链，沿满射 $p$ 取原像便得到 $M$ 中的升链。原像稳定后，再取像就知道原来的升链也稳定。

反过来，设 $M'$ 和 $M''$ 都是 Noether 模。给定 $M$ 中的升链 $(M_n)$，交 $M_n\cap M'$ 在 $M'$ 中组成升链，像 $p(M_n)$ 在 $M''$ 中也组成升链。取 $N$ 足够大，使这两条升链从第 $N$ 项起都稳定。对 $n\ge N$，比较下面两行。

![两行短正合列以交为左端、以像为右端。中间是从第 N 项到第 n 项的包含映射。](#fig-2)
*右端的等式让我们在 $M_N$ 中找到同像的元素，左端的等式说明两者之差也在 $M_N$ 中。*

给定 $x\in M_n$，取 $y\in M_N$ 使 $p(y)=p(x)$，则
$$
x-y\in M_n\cap M'=M_N\cap M'.
$$
所以 $x\in M_N$，这就证明了 $M_n=M_N$。

**有限表现.** 设 $R$ 是 Noether 环。对有限直和 $R^m=R^{m-1}\oplus R$ 应用短正合列的结论，归纳可知 $R^m$ 是 Noether 模。它的商模也都是 Noether 模。

于是，若 $M$ 由 $m$ 个元素生成，满射 $R^m\to M$ 的核也有限生成。这个核记录了生成元之间的全部关系。给它选 $n$ 个生成元，就得到一个有限表现
$$
R^n\longrightarrow R^m\longrightarrow M\longrightarrow 0.
$$
同样的论证适用于 $M$ 的每个子模，故 $M$ 是凝聚模。

反过来，若每个有限生成 $R$-模都有有限表现，$R$ 就是 Noether 环。为此，任取理想 $I$。商模 $R/I$ 只需一个生成元 $\bar 1$，所以它有有限表现。但这份表现可能用了好几个生成元。换回生成元 $\bar 1$ 后，怎样从这份有限表现找出关系模 $I$ 的一组有限生成元？

记有限表现中的满射为 $h\colon R^s\to R/I$，商映射为 $q\colon R\to R/I$。给每个基向量的像选一个代表元，就得到线性映射 $\ell$，使下图交换。

![从有限秩自由模到商模的满射 h 经由线性映射 ℓ 和商映射 q 分解。](#fig-rel)
*对 $u\in\ker h$，沿另一条路得到 $q(\ell(u))=0$。因此 $\ell(u)\in I$。*

取 $v\in R^s$ 使 $h(v)=\bar 1$。由图可知 $1-\ell(v)\in I$，故下式右边包含在 $I$ 中。
$$
I=\ell(\ker h)+R\bigl(1-\ell(v)\bigr).
$$
要证另一包含，取 $a\in I$。这时 $av\in\ker h$，而
$$
a=\ell(av)+a\bigl(1-\ell(v)\bigr).
$$
这就证明了等式。$\ker h$ 是有限表现中前一个映射的像，因而有一组有限生成元。对这些生成元取 $\ell$ 下的像，再添上 $1-\ell(v)$，就得到 $I$ 的一组有限生成元。

**Hilbert 基定理.** 若 $R$ 是 Noether 环，则 $R[x]$ 也是 Noether 环。反复添加变元再取商，就知道每个有限生成 $R$-代数都是 Noether 环。特别地，有限生成交换环的每个理想都有限生成，因为这样的环是某个 $\mathbb Z[x_1,\ldots,x_r]$ 的商。

**局部化与完备化.** Noether 环的[[ring-localization|局部化]]仍是 Noether 环。事实上，局部化环的每个理想都由它在原环中的原像生成。沿任意理想 $I$ 作 $I$-进完备化，所得的环也仍是 Noether 环。

## 关联

**Noether 概形.** 若概形有有限仿射开覆盖，且各片的坐标环都是 Noether 环，就称它为 [[noetherian-scheme|Noether 概形]]。这样的概形上，每个开集都拟紧。

给定开集 $U$，把它与每张仿射坐标卡的交写成一族[[principal-open|主开集]] $D(f_\alpha)$ 的并。由于坐标环是 Noether 环，从这些 $f_\alpha$ 中选出有限个就能生成同一个理想。因此只保留相应的主开集，仍能盖住这个交集。每个主开集都是仿射的，因而拟紧。坐标卡只有有限张，所以给定的开集是有限个拟紧开集的并。

**Noether 逼近.** 即使交换环 $R$ 本身不是 Noether 环，它的每个有限生成 $\mathbb Z$-子代数也都是 Noether 环。任取两个这样的子代数，合并它们的有限生成集，就得到一个同时包含二者的有限生成 $\mathbb Z$-子代数。因此 $R$ 是这些子代数的[[filtered-colimit|滤过余极限]]。

现在给[[finite-presentation|有限表现的 $R$-代数]] $B$ 选定一组有限的生成元和定义方程。方程的系数只有有限多个，故可取一个包含全部系数的有限生成 $\mathbb Z$-子代数 $R_\alpha$。在这个 Noether 环上写出同一组方程，得到 $B_\alpha$。沿 $R_\alpha\to R$ 作[[extension-of-scalars|纯量扩张]]便得到
$$
B_\alpha\otimes_{R_\alpha}R\simeq B.
$$

## 补充

### 非 Noether 环上的关系模

设 $p$ 是素数，令 $A=\bigcup_{n\ge0}\mathbb F_p[t^{1/p^n}]$。考察理想升链
$$
(t)\subsetneq(t^{1/p})\subsetneq(t^{1/p^2})\subsetneq\cdots.
$$
每一步都严格增大，因为 $t^{1/p^{n+1}}$ 的指数比 $t^{1/p^n}$ 的小，而 $A$ 中没有负指数。这些理想的并 $\mathfrak m$ 不能有限生成，否则这条链就会稳定。因此 $A/\mathfrak m$ 虽然由 $\bar 1$ 生成，却没有有限表现。

在第 $n$ 层令 $u_n=t^{1/p^n}$。对 $a\in\mathbb F_p(u_n)^\times$，令
$$
v(a)=\frac{1}{p^n}\operatorname{ord}_{u_n=0}(a).
$$
由于 $u_n=u_{n+1}^p$，升到下一层时，分子和分母都乘以 $p$。所以各层的赋值相容，且 $v(t)=1$。每层中赋值非负的元素连同零构成原点处的局部环，这些局部环的并就是 $A_{\mathfrak m}$。因此 $A_{\mathfrak m}$ 是值群为 $\mathbb Z[1/p]$ 的非离散[[valuation-ring|赋值环]]。

### 有限表现与完美复形

在经典 $R$-模范畴中，$M$ 有限表现当且仅当 $\operatorname{Hom}_R(M,-)$ 保持滤过余极限。在[[derived-category|导出范畴]] $\mathcal D(R)$ 中，[[compact-object|紧对象]]恰好是[[perfect-complex|完美复形]]。

设 $M$ 是 Noether 环上的有限生成模。要给 $M$ 作自由消解，先取一个有限秩自由模满射到 $M$。核仍有限生成，故可反复这样做。如果允许用有限生成投射模，能否在有限步内完成消解？

取域 $k$ 上的[[dual-numbers|对偶数环]] $R=k[\varepsilon]/(\varepsilon^2)$。乘以 $\varepsilon$ 的核与像都是 $(\varepsilon)$，故 $k=R/(\varepsilon)$ 有自由消解
$$
\cdots\xrightarrow{\varepsilon}R\xrightarrow{\varepsilon}R\to k\to0.
$$
去掉增广映射 $R\to k$，再将余下的自由模复形逐项与 $k$ 作张量积。所得复形的微分都为零，故
$$
\operatorname{Tor}_i^R(k,k)\simeq k\qquad(i\ge0).
$$
若 $k$ 有有限长投射消解，高次的 $\operatorname{Tor}$ 就会消失。所以 $k$ 虽有限表现，在 $\mathcal D(R)$ 中却不紧。

### 连合环谱

称连合 $\mathbb E_\infty$-环谱 $A$ 为 **Noether 环谱**，若 $\pi_0(A)$ 是 Noether 环，且每个 $\pi_i(A)$（$i>0$）都是有限生成的 $\pi_0(A)$-模。在这个条件下，每个 $\pi_i(A)$ 也都有有限表现。

# Noetherian

A commutative ring $R$ is generated by $1$ as a module over itself. Are all its submodules, that is, all its ideals, finitely generated?

For a field $k$, consider the following ideal in $R=k[x_1,x_2,\ldots]$.
$$
I=(x_1,x_2,\ldots).
$$
Any finite list of polynomials in $I$ involves only finitely many variables. Setting those variables to zero kills every polynomial on the list but leaves infinitely many other variables unchanged. So the list cannot generate $I$. Even a cyclic module can have a submodule that needs infinitely many generators.

## Definition

Let $R$ be a commutative ring. An $R$-module $M$ is **Noetherian** if every submodule of $M$ is finitely generated. The ring $R$ is **Noetherian** if it is Noetherian as a module over itself.

## Equivalent characterizations

The ideal $I$ in the opening example is the union of the following chain. Adjoining each new variable strictly enlarges the ideal.
$$
(x_1)\subsetneq(x_1,x_2)\subsetneq(x_1,x_2,x_3)\subsetneq\cdots.
$$
If $I$ had a finite set of generators, some term would contain them all. From that point on, the chain would be constant.

**Ascending chain condition (ACC).** In general, a module $M$ is Noetherian if and only if every ascending chain of submodules stabilizes. Given a chain
$$
M_1\subseteq M_2\subseteq\cdots\subseteq M,
$$
there must be an index $N$ such that $M_n=M_N$ for all $n\ge N$.

Suppose $M$ is Noetherian. The union $U=\bigcup_n M_n$ is a submodule and hence has a finite set of generators $x_1,\ldots,x_k$. Each $x_i$ lies in some $M_{n_i}$. Taking $N=\max_i n_i$ gives $U=M_N$. If $U=0$, take $N=1$.

![The solid staircase levels off at N. The dashed one increases at every step.](#fig-1)
*The solid staircase levels off at $N$. The chain of ideals in the opening example follows the dashed staircase, increasing strictly at every step.*

**Maximal condition.** For the converse, first observe that the ACC implies that every nonempty family of submodules of $M$ has a maximal member under inclusion. Otherwise, starting with any member of such a family, we could repeatedly choose a strictly larger one, obtaining an infinite strictly increasing chain.

Now fix a submodule $L\subseteq M$. The family of finitely generated submodules of $L$ contains zero. Choose a maximal member $L_0$. For any $x\in L$, the submodule $L_0+Rx$ is still finitely generated, so it equals $L_0$. Thus $L=L_0$, proving that $M$ is Noetherian.

It follows that finite generation of all submodules, the ascending chain condition and the maximal condition are equivalent.

## Examples

**Principal and finitely generated ideals.** In $k[x]$ over a field $k$, choose a nonzero polynomial $f$ of least degree in a nonzero ideal $I$. Dividing any element of $I$ by $f$ leaves a remainder in $I$. A nonzero remainder would have smaller degree than $f$, so the remainder must be zero. Thus $I=(f)$.

In $\mathbb Z[x]$, the ideal $(2,x)$ is not principal. A generator would have to divide both $2$ and $x$ and hence be a unit. But $\mathbb Z[x]/(2,x)\cong\mathbb F_2$, so the ideal is proper. The Hilbert basis theorem still ensures that every ideal in $\mathbb Z[x]$ is finitely generated.

**Subrings.** By the same theorem $k[x,y]$ is Noetherian. Is every subring Noetherian? Consider
$$
A=k+xk[x,y]\subseteq k[x,y].
$$
The following chain of ideals in $A$ is strictly increasing.
$$
(xy)_A\subsetneq(xy,xy^2)_A\subsetneq\cdots.
$$
Can the first $m$ monomials generate $xy^{m+1}$? Work modulo $x^2$ in $k[x,y]$. Every $a\in A$ has the form $c+xg$ with $c\in k$ and $g\in k[x,y]$, so
$$
a\cdot xy^j\equiv cxy^j\pmod{x^2}.
$$
Even modulo $x^2$, the monomial $xy^{m+1}$ lies outside the $k$-span of $xy,\ldots,xy^m$. Every inclusion is therefore strict, and $A$ is not Noetherian.

## Properties

**Short exact sequences.** Consider a [[exact-sequence|short exact sequence]] of $R$-modules
$$
0\longrightarrow M'\longrightarrow M\xrightarrow{p}M''\longrightarrow 0.
$$
Identify $M'$ with its image in $M$. Then $M$ is Noetherian if and only if $M'$ and $M''$ are. Indeed, if $M$ is Noetherian, a chain in $M'$ stabilizes because it is also a chain in $M$. For a chain in $M''$, take inverse images under $p$. Once these stabilize, applying the surjection $p$ shows that the original chain stabilizes as well.

Conversely, suppose $M'$ and $M''$ are Noetherian. An ascending chain $(M_n)$ in $M$ gives two ascending chains, the intersections $M_n\cap M'$ in $M'$ and the images $p(M_n)$ in $M''$. Choose $N$ large enough that both stabilize at $N$. For $n\ge N$, compare the two rows below.

![The inclusion of the Nth term into the nth term induces equalities on intersections and images.](#fig-2)
*Equality on the right gives an element of $M_N$ with the same image. Equality on the left puts the difference in $M_N$ as well.*

Indeed, given $x\in M_n$, choose $y\in M_N$ with $p(y)=p(x)$. Then
$$
x-y\in M_n\cap M'=M_N\cap M'.
$$
Hence $x\in M_N$, proving $M_n=M_N$.

**Finite presentations.** Suppose $R$ is Noetherian. Apply the result on short exact sequences to $R^m=R^{m-1}\oplus R$. By induction, $R^m$ is Noetherian, as are all its quotients.

Given $m$ generators of $M$, the kernel of the surjection $R^m\to M$ is therefore finitely generated. It records all relations among the generators. Choosing $n$ generators of the kernel gives a finite presentation
$$
R^n\longrightarrow R^m\longrightarrow M\longrightarrow 0.
$$
The same argument applies to every submodule of $M$, so $M$ is coherent.

Conversely, suppose every finitely generated $R$-module is finitely presented. To see that $R$ is Noetherian, take any ideal $I$. The quotient $R/I$ is generated by $\bar 1$, so it has a finite presentation. This presentation may use several generators. How can we recover $I$, the module of relations on the single generator $\bar 1$?

Let $h\colon R^s\to R/I$ be the surjection in the presentation and $q\colon R\to R/I$ the quotient map. Lifting the image of each basis vector to $R$ gives a linear map $\ell$ making the triangle commute.

![The surjection h from a finite free module to the quotient factors through the lift ℓ and the quotient map q.](#fig-rel)
*For $u\in\ker h$, the other path gives $q(\ell(u))=0$, so $\ell(u)\in I$.*

Choose $v\in R^s$ with $h(v)=\bar 1$. The diagram gives $1-\ell(v)\in I$, so the right side of the following equality is contained in $I$.
$$
I=\ell(\ker h)+R\bigl(1-\ell(v)\bigr).
$$
For the reverse inclusion, let $a\in I$. Then $av\in\ker h$ and
$$
a=\ell(av)+a\bigl(1-\ell(v)\bigr).
$$
The kernel of $h$ is the image of the preceding map in the finite presentation, so it has a finite set of generators. Their images under $\ell$, together with $1-\ell(v)$, generate $I$.

**Hilbert basis theorem.** If $R$ is Noetherian, so is $R[x]$. Adjoining finitely many variables and taking a quotient gives the result for every finitely generated $R$-algebra. In particular, every ideal in a finitely generated commutative ring is finitely generated, since the ring is a quotient of some $\mathbb Z[x_1,\ldots,x_r]$.

**Localization and completion.** A [[ring-localization|localization]] of a Noetherian ring is Noetherian because each ideal of the localization is generated by its contraction. Completion with respect to any ideal $I$ also preserves the Noetherian property.

## Connections

**Noetherian schemes.** A [[noetherian-scheme|Noetherian scheme]] is a scheme admitting a finite affine open cover with Noetherian coordinate rings. Every open subset is then quasi-compact.

Indeed, its intersection with each chart is a union of [[principal-open|principal opens]]. The ideal generated by their defining functions is already generated by finitely many of these functions, so the corresponding principal opens cover the intersection. Each principal open is affine and hence quasi-compact. Since there are only finitely many charts, the given open is a finite union of quasi-compact opens.

**Noetherian approximation.** Even if a commutative ring $R$ is not Noetherian, each of its finitely generated $\mathbb Z$-subalgebras is. Any two such subalgebras lie in a third, obtained by taking both sets of generators together. Thus $R$ is the [[filtered-colimit|filtered colimit]] of these subalgebras.

Choose finitely many generators and defining equations for a [[finite-presentation|finitely presented $R$-algebra]] $B$. The equations have only finitely many coefficients, so some finitely generated $\mathbb Z$-subalgebra $R_\alpha$ contains them all. Writing the same equations over this Noetherian ring gives an algebra $B_\alpha$. By [[extension-of-scalars|extension of scalars]] along $R_\alpha\to R$ we recover $B$.
$$
B_\alpha\otimes_{R_\alpha}R\simeq B.
$$

## Supplements

### Relations over a non-Noetherian ring

For a prime $p$, let $A=\bigcup_{n\ge0}\mathbb F_p[t^{1/p^n}]$. Consider the chain
$$
(t)\subsetneq(t^{1/p})\subsetneq(t^{1/p^2})\subsetneq\cdots.
$$
Each inclusion is strict because the exponent of $t^{1/p^{n+1}}$ is smaller than that of $t^{1/p^n}$ and $A$ has no negative exponents. The union $\mathfrak m$ cannot be finitely generated, or the chain would stabilize. Thus $A/\mathfrak m$ is cyclic but not finitely presented.

At stage $n$, write $u_n=t^{1/p^n}$. For $a\in\mathbb F_p(u_n)^\times$ define
$$
v(a)=\frac{1}{p^n}\operatorname{ord}_{u_n=0}(a).
$$
Since $u_n=u_{n+1}^p$, both the order of vanishing and the denominator are multiplied by $p$ at the next stage. The valuations agree and satisfy $v(t)=1$. At each stage the elements of nonnegative valuation together with zero form the local ring at the origin. The union of these local rings is $A_{\mathfrak m}$, a nondiscrete [[valuation-ring|valuation ring]] with value group $\mathbb Z[1/p]$.

### Finite presentations and perfect complexes

In the classical category of $R$-modules, $M$ is finitely presented precisely when $\operatorname{Hom}_R(M,-)$ preserves filtered colimits. In the [[derived-category|derived category]] $\mathcal D(R)$ the [[compact-object|compact objects]] are exactly the [[perfect-complex|perfect complexes]].

Over a Noetherian ring, a free resolution of a finitely generated module can be built one step at a time using finite free modules, since each successive kernel is finitely generated. If we allow finitely generated projective modules, can we finish in finitely many steps?

Take the [[dual-numbers|dual numbers]] $R=k[\varepsilon]/(\varepsilon^2)$ over a field $k$. Multiplication by $\varepsilon$ has kernel and image both equal to $(\varepsilon)$, giving a free resolution of $k=R/(\varepsilon)$.
$$
\cdots\xrightarrow{\varepsilon}R\xrightarrow{\varepsilon}R\to k\to0.
$$
Remove the augmentation $R\to k$ and tensor the remaining complex of free modules with $k$. Every differential becomes zero. Hence
$$
\operatorname{Tor}_i^R(k,k)\simeq k\qquad(i\ge0).
$$
A finite projective resolution would force these groups to vanish in high degrees. Thus $k$ is finitely presented but is not compact in $\mathcal D(R)$.

### Connective ring spectra

A connective $\mathbb E_\infty$-ring $A$ is **Noetherian** if $\pi_0(A)$ is Noetherian and each $\pi_i(A)$ for $i>0$ is a finitely generated $\pi_0(A)$-module. These modules are then also finitely presented.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[scale=0.95, >=Latex]
  % Axes
  \draw[->, thick] (0,0) -- (6.65,0) node[right, font=\small] {$n$};
  \draw[->, thick] (0,0) -- (0,3.65) node[above, font=\small] {$\operatorname{Sub}_R(M)$};
  % Stabilization plateau shading
  \fill[teal!8] (3.15,0.02) rectangle (6.35,1.72);
  \draw[teal!65!black!45, dashed, line width=0.75pt] (3.15,0) -- (3.15,1.72);
  % Non-Noetherian diverging dashed staircase kept well above plateau label
  \draw[red!62!black!70, dashed, thick] (0.6,0.58) -- (1.45,0.58) -- (1.45,1.22) -- (2.3,1.22) -- (2.3,1.92) -- (3.15,1.92) -- (3.15,2.55) -- (4.15,2.55) -- (4.15,3.02) -- (5.15,3.02) -- (5.15,3.42) -- (6.05,3.42);
  \node[above left, font=\footnotesize, text=red!62!black] at (6.05,3.44) {$\text{无限严格升链}$};
  % Noetherian stabilizing solid staircase
  \draw[teal!65!black, very thick] (0.6,0.40) -- (1.45,0.40) -- (1.45,0.86) -- (2.3,0.86) -- (2.3,1.30) -- (3.15,1.30) -- (3.15,1.72) -- (6.35,1.72);
  \fill[teal!65!black] (0.6,0.40) circle (1.9pt) node[below right, font=\footnotesize] {$M_1$};
  \fill[teal!65!black] (1.45,0.86) circle (1.9pt) node[below right, font=\footnotesize] {$M_2$};
  \fill[teal!65!black] (2.3,1.30) circle (1.9pt);
  \fill[red!62!black] (3.15,1.72) circle (2.4pt);
  \fill[teal!65!black] (4.35,1.72) circle (1.9pt);
  \fill[teal!65!black] (5.55,1.72) circle (1.9pt);
  \node[below, font=\small, text=red!62!black] at (3.15,-0.04) {$N$};
  \node[below, font=\footnotesize] at (0.6,-0.04) {$1$};
  \node[below, font=\footnotesize] at (1.45,-0.04) {$2$};
  \node[below, font=\footnotesize] at (4.35,-0.04) {$N{+}1$};
  \node[below, font=\footnotesize] at (5.55,-0.04) {$N{+}2$};
  \node[below right, font=\footnotesize, text=teal!65!black] at (3.25,1.62) {$M_N = M_{N+1} = \cdots = \sum_{i=1}^k R x_i$};
  \node[above right, font=\footnotesize, text=red!62!black] at (3.22,1.76) {$\text{从此稳定}$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[scale=0.95, >=Latex]
  % Axes
  \draw[->, thick] (0,0) -- (6.65,0) node[right, font=\small] {$n$};
  \draw[->, thick] (0,0) -- (0,3.65) node[above, font=\small] {$\operatorname{Sub}_R(M)$};
  % Stabilization plateau shading
  \fill[teal!8] (3.15,0.02) rectangle (6.35,1.72);
  \draw[teal!65!black!45, dashed, line width=0.75pt] (3.15,0) -- (3.15,1.72);
  % Non-Noetherian diverging dashed staircase kept well above plateau label
  \draw[red!62!black!70, dashed, thick] (0.6,0.58) -- (1.45,0.58) -- (1.45,1.22) -- (2.3,1.22) -- (2.3,1.92) -- (3.15,1.92) -- (3.15,2.55) -- (4.15,2.55) -- (4.15,3.02) -- (5.15,3.02) -- (5.15,3.42) -- (6.05,3.42);
  \node[above left, font=\footnotesize, text=red!62!black] at (6.05,3.44) {$\text{strictly increasing chain}$};
  % Noetherian stabilizing solid staircase
  \draw[teal!65!black, very thick] (0.6,0.40) -- (1.45,0.40) -- (1.45,0.86) -- (2.3,0.86) -- (2.3,1.30) -- (3.15,1.30) -- (3.15,1.72) -- (6.35,1.72);
  \fill[teal!65!black] (0.6,0.40) circle (1.9pt) node[below right, font=\footnotesize] {$M_1$};
  \fill[teal!65!black] (1.45,0.86) circle (1.9pt) node[below right, font=\footnotesize] {$M_2$};
  \fill[teal!65!black] (2.3,1.30) circle (1.9pt);
  \fill[red!62!black] (3.15,1.72) circle (2.4pt);
  \fill[teal!65!black] (4.35,1.72) circle (1.9pt);
  \fill[teal!65!black] (5.55,1.72) circle (1.9pt);
  \node[below, font=\small, text=red!62!black] at (3.15,-0.04) {$N$};
  \node[below, font=\footnotesize] at (0.6,-0.04) {$1$};
  \node[below, font=\footnotesize] at (1.45,-0.04) {$2$};
  \node[below, font=\footnotesize] at (4.35,-0.04) {$N{+}1$};
  \node[below, font=\footnotesize] at (5.55,-0.04) {$N{+}2$};
  \node[below right, font=\footnotesize, text=teal!65!black] at (3.25,1.62) {$M_N = M_{N+1} = \cdots = \sum_{i=1}^k R x_i$};
  \node[above right, font=\footnotesize, text=red!62!black] at (3.22,1.76) {$\text{stable from here on}$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=small,row sep=large]
0\arrow[r]&M_N\cap M'\arrow[r,hook]\arrow[d,equal]&M_N\arrow[r,two heads,"p"]\arrow[d,hook]&p(M_N)\arrow[r]\arrow[d,equal]&0\\
0\arrow[r]&M_n\cap M'\arrow[r,hook]&M_n\arrow[r,two heads,"p"]&p(M_n)\arrow[r]&0
\end{tikzcd}
```

```tikz fig-rel
\begin{tikzcd}[column sep=huge,row sep=large]
R^s\arrow[r,two heads,"h"]\arrow[dr,dashed,"\ell"']&R/I\\
&R\arrow[u,two heads,"q"']
\end{tikzcd}
```

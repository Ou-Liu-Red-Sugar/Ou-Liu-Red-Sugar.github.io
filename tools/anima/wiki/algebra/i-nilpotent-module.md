+++
order = 30
catalog_order = 94
related = ["i-local-module", "nilpotent", "ring-localization", "principal-open", "saturation"]
glossary = ["I:I-nilpotent module"]
tags = ["G32X", "GAJN"]

[[references]]
author = "The Stacks Project Authors"
title = "Local cohomology for Noetherian rings"
url = "https://stacks.math.columbia.edu/tag/0BJD"
lang = "en"
locators = [{ locator = "Lemma 47.10.1 (Tag 0BJD)" }]
+++

# I-幂零模

在 $\mathbb Z/2^r\mathbb Z$ 中，乘 $2^r$ 就把所有元素都送到零。让 $r$ 遍历正整数，取直和
$$
M=\bigoplus_{r\ge1}\mathbb Z/2^r\mathbb Z.
$$
每个非零元 $m$ 只有有限个非零分量。若最大的下标是 $r_0$，就有 $2^{r_0}m=0$。可是无论取多大的 $N$，乘 $2^N$ 都不能把第 $N+1$ 项中的 $\bar1$ 送到零。称这个模为 $\{2\}$-幂零模时，允许对不同的 $m$ 选用不同的指数。

## 定义

设 $R$ 是交换环，$I\subseteq R$ 是任意子集，$M$ 是 $R$-模。若 $m\in M$ 满足
$$
\forall f\in I\quad\exists n\ge1\quad f^n m=0,
$$
就称 $m$ 为 **$I$-幂零元**。这里的正整数 $n$ 可随 $f$ 和 $m$ 而变。若 $M$ 的每个元素都满足这个条件，就称 $M$ 为 **$I$-幂零模**。

## 例子

**直积.** 把开头的直和换成直积，就能选出在每个分量上都非零的元素。取
$$
P=\prod_{r\ge1}\mathbb Z/2^r\mathbb Z,\qquad m=(\bar1,\bar1,\ldots).
$$
$2^nm$ 的第 $n+1$ 个分量始终非零。因此各因子虽然都是 $\{2\}$-幂零模，它们的直积却不满足这个条件。

**无限多个生成元.** 现在固定 $m$，能否为所有 $f\in I$ 选同一个指数？设 $k$ 为域，取
$$
R=k[x_1,x_2,\ldots]/(x_1,x_2^2,x_3^3,\ldots),\qquad I=\{x_1,x_2,\ldots\}.
$$
每个 $x_i$ 都是环中的[[nilpotent|幂零元]]，所以 $R$ 作为自身的模是 $I$-幂零模。但对 $m=1$，$x_{N+1}^Nm$ 总不为零。事实上，任给 $0\ne g\in R$，把 $g$ 写成各变量的指数都小于相应下标的单项式的线性组合。取 $j>N$ 使 $x_j$ 不在其中出现，乘以 $x_j^N$ 后这些单项式仍然非零且彼此不同，故 $x_j^Ng\ne0$。

**混合乘积.** 即便同一个指数适用于所有 $f$，理想 $\mathfrak a=(I)$ 的幂还含有不同元素的乘积。例如取
$$
R=\mathbb F_2[x_1,x_2,\ldots]/(x_i^2\mid i\ge1),\qquad I=(x_i\mid i\ge1).
$$
在特征 $2$ 下，和的平方等于各项平方之和，所以每个 $f\in I$ 都满足 $f^2=0$。然而 $x_1\cdots x_N$ 是非零的无平方因子单项式，故对每个 $N$ 都有 $I^N\ne0$。

## 性质

**有限生成的理想.** 若 $\mathfrak a=(I)$ 有限生成，就能从 $I$ 中选出有限个生成元 $f_1,\ldots,f_r$。对固定的 $m$，设 $f_i^{n_i}m=0$。取
$$
N=1+\sum_{i=1}^r(n_i-1).
$$
任取 $N$ 个生成元相乘，总有某个 $f_i$ 至少出现 $n_i$ 次，故 $\mathfrak a^Nm=0$。反过来，若 $\mathfrak a^Nm=0$，则每个 $f\in I$ 都满足 $f^Nm=0$。若 $M$ 还是有限生成的 $I$-幂零模，取各生成元所需指数的最大值 $N$，便有 $\mathfrak a^NM=0$。

**局部化判据.** 对任意 $I$，分式 $m/1$ 在 $M_f$ 中为零，恰好意味着 $f$ 的某次幂消掉了 $m$。因此
$$
M\text{ 是 }I\text{-幂零模}\quad\Longleftrightarrow\quad M_f=0\quad(f\in I).
$$
也可以说，每个 $f\in I$ 在每个循环子模 $Rm$ 上的乘法作用都是幂零的。由于[[ring-localization|局部化]]正合且保持任意直和，$I$-幂零模对取子模、商模、扩张和任意直和封闭，构成模范畴的局部化 Serre 子范畴。

**最大 $I$-幂零子模.** 把 $m$ 送到各个 $M_f$ 中的 $m/1$，所得映射 $\rho_M$ 的核就是全体 $I$-幂零元组成的子模 $\Gamma_I(M)$。

$$
\Gamma_I(M)=\bigcap_{f\in I}\bigcup_{n\ge1}\ker(f^n\colon M\to M).
$$
对每个 $f$ 先取并，再对所有 $f$ 取交，因而指数可以随 $f$ 而变。

![把 M 映到各局部化的积，除去核以后得到单射。](#fig-1)
*商模嵌入右边的积，其中任意非零元都在某个分量上非零，而相应的 $f$ 在该分量上可逆。*

每个从 $I$-幂零模到 $M$ 的映射都唯一地经由 $\Gamma_I(M)$ 分解。因此 $\Gamma_I$ 是包含函子的右伴随，特别地，它是左正合的。

**与局部模的区别.** 由图可见，$M/\Gamma_I(M)$ 中没有非零的 $I$-幂零元。这个商模还未必是 [[i-local-module|$I$-局部模]]。取 $R=k[x,y]$，$I=\{x,y\}$，$J=(x,y)$，其中 $k$ 为域。由于乘 $x$ 是单射，$\Gamma_I(J)=0$。但 $R/J$ 是 $I$-幂零模，若 $J$ 是 $I$-局部模，下图的虚线就应当存在。

![若 J 是局部模，则包含映射有左逆，短正合列分裂。](#fig-2)
*虚线会把 $J$ 的恒等映射延拓到 $R$。*

这会使上面的正合列分裂，从而给出 $R/J\hookrightarrow R$。可是乘 $x$ 在 $R/J$ 上为零，在 $R$ 上却是单射，故这样的嵌入不存在。

## 关联

**[[saturation|饱和化]].** 设 $H$ 是 $\mathbb N$-分次环 $A$ 的齐次理想。按饱和的定义，$a\in H^{\mathrm{sat}}$ 恰好意味着对每个正次数齐次元 $f$，$a$ 的像在 $(A/H)_f$ 中为零。由于这些 $f$ 生成[[irrelevant-ideal|无关理想]] $A_+$，而它的每个元素都只涉及有限个生成元，上面的乘积论证给出
$$
H^{\mathrm{sat}}/H=\Gamma_{A_+}(A/H).
$$
若 $A_+$ 有限生成，还可写成
$$
H^{\mathrm{sat}}=\bigcup_{N\ge1}(H:A_+^N).
$$
回到混合乘积的例子，给每个 $x_i$ 赋予次数 $1$，取 $A=R$，$H=0$。每个正次数齐次元的平方都为零，故 $1\in H^{\mathrm{sat}}$。但 $x_1\cdots x_N\ne0$，所以对每个 $N$ 都有 $1\notin(H:A_+^N)$。

**局部上同调.** 设 $X=\operatorname{Spec}R$，$Z=V(I)$，$U=X\setminus Z$。由于 $U$ 是各[[principal-open|主开集]] $D(f)$（$f\in I$）的并，截面 $m$ 限制到 $U$ 上为零，恰好意味着 $m\in\Gamma_I(M)$。在导出范畴里，限制映射的纤维给出以 $Z$ 为支集的局部上同调。

![以 Z 为支集的导出截面是沿零映射拉回限制映射所得的纤维。](#fig-3)
*若 $M$ 是 $I$-幂零模，$\widetilde M$ 在 $U$ 上为零，故上方的箭头是等价。*

左上角的零次上同调就是 $\Gamma_I(M)$。若 $R$ 为 Noether 环，$\Gamma_I$ 的右导出函子还算出整个左上角的对象。

# I-nilpotent module

Multiplication by $2^r$ kills every element of $\mathbb Z/2^r\mathbb Z$. Now let $r$ range over all positive integers and form the direct sum
$$
M=\bigoplus_{r\ge1}\mathbb Z/2^r\mathbb Z.
$$
Each nonzero $m$ has only finitely many nonzero components. If $r_0$ is their largest index, then $2^{r_0}m=0$. Yet for every $N$, multiplication by $2^N$ leaves $\bar1$ in the $(N+1)$st summand nonzero. Calling this module $\{2\}$-nilpotent allows the exponent to depend on $m$.

## Definition

Let $I$ be any subset of a commutative ring $R$ and let $M$ be an $R$-module. An element $m\in M$ is **$I$-nilpotent** if
$$
\forall f\in I\quad\exists n\ge1\quad f^n m=0,
$$
where the integer $n$ may depend on both $f$ and $m$. If every element satisfies this condition, $M$ is an **$I$-nilpotent module**.

## Examples

**Products.** Replacing the direct sum by a product allows a single element to have a nonzero component in every position. Consider
$$
P=\prod_{r\ge1}\mathbb Z/2^r\mathbb Z,\qquad m=(\bar1,\bar1,\ldots).
$$
For every $n$ the component of $2^nm$ at index $n+1$ is nonzero. Thus each factor is $\{2\}$-nilpotent but the product is not.

**Infinitely many generators.** With $m$ fixed, can we choose one exponent for all $f\in I$? Over a field $k$ take
$$
R=k[x_1,x_2,\ldots]/(x_1,x_2^2,x_3^3,\ldots),\qquad I=\{x_1,x_2,\ldots\}.
$$
All the $x_i$ are [[nilpotent|nilpotent elements]] of the ring, so $R$ is $I$-nilpotent as a module over itself. But for $m=1$ we always have $x_{N+1}^Nm\ne0$. In fact, write any $0\ne g\in R$ in the monomial basis in which the exponent of each variable is smaller than its index. Choose $j>N$ so that $x_j$ does not occur in this expansion. Multiplication by $x_j^N$ leaves the monomials nonzero and distinct, so $x_j^Ng\ne0$.

**Mixed products.** Even if the same exponent works for all $f$, powers of the ideal $\mathfrak a=(I)$ also involve products of distinct elements. For instance, take
$$
R=\mathbb F_2[x_1,x_2,\ldots]/(x_i^2\mid i\ge1),\qquad I=(x_i\mid i\ge1).
$$
In characteristic $2$ the square of a sum is the sum of the squares. Thus $f^2=0$ for every $f\in I$. Yet the squarefree monomial $x_1\cdots x_N$ is nonzero, so $I^N\ne0$ for every $N$.

## Properties

**Finitely generated ideals.** If $\mathfrak a=(I)$ is finitely generated, choose generators $f_1,\ldots,f_r$ from $I$. Fix $m$ and suppose $f_i^{n_i}m=0$. Set
$$
N=1+\sum_{i=1}^r(n_i-1).
$$
Every product of $N$ generators contains some $f_i$ at least $n_i$ times, so $\mathfrak a^Nm=0$. Conversely, $\mathfrak a^Nm=0$ implies $f^Nm=0$ for every $f\in I$. If $M$ is a finitely generated $I$-nilpotent module, taking the maximum $N$ of the exponents needed for its generators gives $\mathfrak a^NM=0$.

**Localization criterion.** For arbitrary $I$, the fraction $m/1$ vanishes in $M_f$ precisely when some power of $f$ kills $m$. Thus
$$
M\text{ is }I\text{-nilpotent}\quad\Longleftrightarrow\quad M_f=0\quad(f\in I).
$$
Equivalently, multiplication by each $f\in I$ is nilpotent on every cyclic submodule $Rm$. Since [[ring-localization|localization]] is exact and commutes with arbitrary direct sums, $I$-nilpotent modules form a localizing Serre subcategory, closed under submodules, quotients, extensions and arbitrary direct sums.

**The largest $I$-nilpotent submodule.** Let $\rho_M$ send $m$ to its images $m/1$ in all the $M_f$. Its kernel is the submodule $\Gamma_I(M)$ of all $I$-nilpotent elements.

$$
\Gamma_I(M)=\bigcap_{f\in I}\bigcup_{n\ge1}\ker(f^n\colon M\to M).
$$
Taking the union separately for each $f$ allows the exponent to depend on $f$.

![The map to the product of the localizations induces an injection on the quotient by its kernel.](#fig-1)
*The quotient embeds in the product. Each nonzero element has a nonzero component on which the corresponding $f$ acts invertibly.*

Every map from an $I$-nilpotent module to $M$ factors uniquely through $\Gamma_I(M)$. Thus $\Gamma_I$ is right adjoint to the inclusion and in particular is left exact.

**Comparison with local modules.** As the diagram shows, $M/\Gamma_I(M)$ has no nonzero $I$-nilpotent elements. It need not be an [[i-local-module|$I$-local module]]. Take $R=k[x,y]$ over a field $k$, with $I=\{x,y\}$ and $J=(x,y)$. Multiplication by $x$ is injective, so $\Gamma_I(J)=0$. But $R/J$ is $I$-nilpotent. If $J$ were $I$-local the dashed arrow would exist.

![If J were local, the inclusion would have a retraction and the short exact sequence would split.](#fig-2)
*The dashed arrow would extend the identity of $J$ to $R$.*

The sequence would then split, giving an inclusion $R/J\hookrightarrow R$. This is impossible since multiplication by $x$ is zero on $R/J$ and injective on $R$.

## Connections

**[[saturation|Saturation]].** Let $H$ be a homogeneous ideal in an $\mathbb N$-graded ring $A$. By definition, $a\in H^{\mathrm{sat}}$ means that its image in $(A/H)_f$ vanishes for every homogeneous $f$ of positive degree. These $f$ generate the [[irrelevant-ideal|irrelevant ideal]] $A_+$. Each element of this ideal involves only finitely many generators, so the product argument above gives
$$
H^{\mathrm{sat}}/H=\Gamma_{A_+}(A/H).
$$
If $A_+$ is finitely generated we can also write
$$
H^{\mathrm{sat}}=\bigcup_{N\ge1}(H:A_+^N).
$$
In the mixed products example give each $x_i$ degree one and take $A=R$, $H=0$. Every homogeneous element of positive degree has square zero, so $1\in H^{\mathrm{sat}}$. But $x_1\cdots x_N\ne0$, so $1\notin(H:A_+^N)$ for every $N$.

**Local cohomology.** Put $X=\operatorname{Spec}R$, $Z=V(I)$ and $U=X\setminus Z$. The [[principal-open|principal opens]] $D(f)$ for $f\in I$ cover $U$, so a section $m$ restricts to zero on $U$ exactly when $m\in\Gamma_I(M)$. In the derived category the fiber of restriction computes local cohomology with support in $Z$.

![Derived sections supported on Z are the pullback of the restriction map along the zero map.](#fig-3)
*If $M$ is $I$-nilpotent, then $\widetilde M$ vanishes on $U$ and the top arrow is an equivalence.*

The zeroth cohomology of the upper left corner is $\Gamma_I(M)$. When $R$ is Noetherian the right derived functor of $\Gamma_I$ computes the entire object in that corner.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=3.2em, row sep=2.2em]
0 \arrow[r] & \Gamma_I(M) \arrow[r, hook] & M \arrow[r, "\rho_M"] \arrow[d, two heads, "q"'] & \prod_{f \in I} M_f \\
& & M / \Gamma_I(M) \arrow[ur, hook, "{\bar\rho_M}"', draw=teal!65!black, text=teal!65!black] &
\end{tikzcd}
```


```tikz fig-2
\begin{tikzcd}[column sep=1.8em]
0\arrow[r]&J\arrow[r,hook,"i"]\arrow[dr,"{\mathrm{id}_J}"']&R\arrow[r,two heads,"q"]\arrow[d,dashed,"v",teal!65!black]&R/J\arrow[r]&0\\
&&J
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}
R\Gamma_Z(X,\widetilde M)\arrow[r]\arrow[d]\arrow[dr,phantom,"\lrcorner",very near start]&M\arrow[d,"\mathrm{res}"]\\
0\arrow[r]&R\Gamma(U,\widetilde M)
\end{tikzcd}
```

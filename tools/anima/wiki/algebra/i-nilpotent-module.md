+++
order = 30
catalog_order = 94
related = ["i-local-module", "nilpotent", "ring-localization", "principal-open", "saturation"]
glossary = ["I:I-nilpotent module"]
tags = ["GGRQ", "G32X", "GAJN", "GWRG", "G4BP"]

[[references]]
author = "The Stacks Project Authors"
title = "Cohomology with support in a closed subset"
url = "https://stacks.math.columbia.edu/tag/0A39"
lang = "en"
locators = [{ locator = "§20.21 (Tag 0A39)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Local Cohomology, §51.2 Generalities"
url = "https://stacks.math.columbia.edu/tag/0A6T"
lang = "en"
locators = [{ locator = "Lemma 51.2.1 (Tag 0A6T)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Local cohomology for Noetherian rings"
url = "https://stacks.math.columbia.edu/tag/0955"
lang = "en"
locators = [{ locator = "Lemma 47.10.1 (3) (Tag 0955)" }]
+++

# I-幂零模

在 $\mathbb Z/2^r\mathbb Z$ 中，乘 $2^r$ 就把所有元素都送到零。让 $r$ 遍历正整数，取直和
$$
M=\bigoplus_{r\ge1}\mathbb Z/2^r\mathbb Z.
$$
有没有一个 $N$，使 $2^N$ 把整个直和送到零？无论取多大的 $N$，第 $N+1$ 项中的 $\bar 1$ 乘 $2^N$ 后仍非零。

若先给定一个非零元 $m\in M$，情形就不同了。它只有有限个非零分量。取这些分量的最大下标 $r_0$，就有 $2^{r_0}m=0$。若 $M$ 中每个元素都能被 $2$ 的某次幂消去，就称 $M$ 为 **$\{2\}$-幂零模**。把 $2$ 换成一族环元时，还允许对不同的环元选用不同的指数。

## 定义

设 $R$ 是交换环，$I\subseteq R$ 是任意子集，$M$ 是经典 $R$-模。若 $m\in M$ 满足
$$
\forall f\in I\quad\exists n\ge1\quad f^n m=0,
$$
就称 $m$ 为 **$I$-幂零元**。这里的正整数 $n$ 可随 $f$ 和 $m$ 而变。若 $M$ 的每个元素都满足这个条件，就称 $M$ 为 **$I$-幂零模**。

## 例子

**直积.** 开头的论证用到了直和中每个元素只有有限个非零分量。把直和换成直积，就能在每个分量上都取 $\bar1$。令
$$
P=\prod_{r\ge1}\mathbb Z/2^r\mathbb Z,\qquad m=(\bar1,\bar1,\ldots).
$$
$2^nm$ 的第 $n+1$ 个分量始终非零。因此各因子虽然都是 $\{2\}$-幂零模，它们的直积却不满足这个条件。

**无限多个生成元.** 现在固定一个 $I$-幂零元 $m$，能否为所有 $f\in I$ 选同一个指数？设 $k$ 为域，取
$$
R=k[x_1,x_2,\ldots]/(x_1,x_2^2,x_3^3,\ldots),\qquad I=\{x_1,x_2,\ldots\}.
$$
这里仍用 $x_i$ 表示各变元的像。每个 $x_i$ 都是环中的[[nilpotent|幂零元]]，所以 $R$ 作为自身的模是 $I$-幂零模。但对 $m=1$，任给 $N$ 都有 $x_{N+1}^Nm\ne0$。

事实上，对任意非零的 $m$ 都找不到统一的指数。商环中各变元指数都小于相应下标的单项式构成 $k$-基。任给 $N$，将 $m$ 按这组基展开，再取 $j>N$ 使 $x_j$ 不出现在展开式中。乘以 $x_j^N$ 后，各项仍是互不相同的基向量的非零倍数，故 $x_j^Nm\ne0$。

**混合乘积.** 若同一个指数适用于所有 $f\in I$，理想 $\mathfrak a=(I)$ 的某次幂就能消去 $m$ 吗？理想的幂还包含不同元素的乘积。取
$$
R=\mathbb F_2[x_1,x_2,\ldots]/(x_i^2\mid i\ge1),\qquad I=(x_i\mid i\ge1).
$$
这里 $I$ 本身就是理想。每个 $f\in I$ 都是有限个 $a_i x_i$ 的和。在特征 $2$ 下，
$$
f^2=\left(\sum_i a_i x_i\right)^2=\sum_i a_i^2 x_i^2=0.
$$
然而 $x_1\cdots x_N$ 不含任何 $x_i$ 的平方，在商环中非零。因此即使取 $m=1$，也没有一个 $N$ 使 $I^Nm=0$。

## 性质

**有限生成的理想.** 上一例中可以一直选用新的变元。若 $\mathfrak a=(I)$ 有限生成，就能从 $I$ 中选出有限个生成元 $f_1,\ldots,f_r$。事实上，先任取一组有限的生成元，将它们写成 $I$ 中元素的线性组合，所用到的元素合起来仍只有有限个。

固定一个 $I$-幂零元 $m$。选 $n_i$ 使 $f_i^{n_i}m=0$。若每个 $f_i$ 至多出现 $n_i-1$ 次，乘积中就至多有 $\sum_i(n_i-1)$ 个因子。令
$$
N=1+\sum_{i=1}^r(n_i-1).
$$
任取 $N$ 个生成元相乘，总有某个 $f_i$ 至少出现 $n_i$ 次，因而乘积消去 $m$。这些乘积生成 $\mathfrak a^N$。反过来，若 $\mathfrak a^Nm=0$，则每个 $f\in I$ 都满足 $f^Nm=0$。于是
$$
m\text{ 是 }I\text{-幂零元}
\iff \exists N\ge1,\quad \mathfrak a^Nm=0.
$$
若 $M$ 还是有限生成的 $I$-幂零模，逐个求出一组有限的生成元所需的指数，再取它们的最大值 $N$，便有 $\mathfrak a^NM=0$。

**局部化判据.** 对任意 $I$，分式 $m/1$ 在 $M_f$ 中为零，恰好意味着 $f$ 的某次幂消掉了 $m$。因此
$$
M\text{ 是 }I\text{-幂零模}\quad\Longleftrightarrow\quad M_f=0\quad(f\in I).
$$
也可以说，每个 $f\in I$ 在每个循环子模 $Rm$ 上的乘法作用都是幂零的。由于[[ring-localization|局部化]]正合且保持任意直和，$I$-幂零模对取子模、商模、扩张和任意直和封闭，构成模范畴的局部化 Serre 子范畴。

**最大 $I$-幂零子模.** 把 $m$ 送到各个 $M_f$ 中的 $m/1$，所得映射 $\rho_M$ 的核就是全体 $I$-幂零元组成的子模 $\Gamma_I(M)$。

$$
\Gamma_I(M)=\bigcap_{f\in I}\bigcup_{n\ge1}\ker(f^n\colon M\to M).
$$
先对固定的 $f$ 取并，再对所有 $f$ 取交，正好允许指数随 $f$ 而变。

![把 M 映到各局部化的积，除去核以后得到单射。](#fig-1)
*商模嵌入右边的积，其中任意非零元都在某个分量上非零，而相应的 $f$ 在该分量上可逆。*

若 $T$ 是 $I$-幂零模，同态 $T\to M$ 把每个元素都送到 $I$-幂零元，因而唯一地经由 $\Gamma_I(M)$ 分解。这说明 $\Gamma_I(M)$ 是 $M$ 中最大的 $I$-幂零子模，$\Gamma_I$ 是包含函子的右伴随。特别地，$\Gamma_I$ 左正合。

**与局部模的区别.** 由图可见，$M/\Gamma_I(M)$ 中没有非零的 $I$-幂零元。这个商模就一定是 [[i-local-module|$I$-局部模]]吗？

取域 $k$，令 $R=k[x,y]$，$I=\{x,y\}$，$J=(x,y)$。乘 $x$ 在 $J$ 上是单射，所以 $\Gamma_I(J)=0$。然而 $R/J$ 是 $I$-幂零模，故包含映射 $i$ 在 $x,y$ 处分别局部化后都是同构。若 $J$ 是 $I$-局部模，下图的虚线就应当存在。

![若 J 是局部模，则包含映射有左逆，短正合列分裂。](#fig-2)
*虚线会把 $J$ 的恒等映射延拓到 $R$。*

这会使上面的正合列分裂，从而给出 $R/J\hookrightarrow R$。可是乘 $x$ 在 $R/J$ 上为零，在 $R$ 上却是单射，故这样的嵌入不存在。

## 关联

**[[saturation|饱和化]].** 设 $A$ 是 $\mathbb N$-分次环，$H$ 是齐次理想。按定义，$a\in H^{\mathrm{sat}}$ 当且仅当对[[irrelevant-ideal|无关理想]] $A_+$ 中每个 $f$，都有某个 $n$ 使 $f^na\in H$。也就是说，$a$ 在 $A/H$ 中的像是 $A_+$-幂零元。因此
$$
H^{\mathrm{sat}}/H=\Gamma_{A_+}(A/H).
$$
单检验正次数齐次元就够了。任取 $f\in A_+$，把它写成有限个齐次分量的和。若每个分量的某次幂都把 $a$ 送进 $H$，由上面的乘积论证，$f$ 的某次幂也把 $a$ 送进 $H$。

若 $A_+$ 有限生成，则对每个 $a\in H^{\mathrm{sat}}$，都存在 $N$ 使 $A_+^Na\subseteq H$。于是
$$
H^{\mathrm{sat}}=\bigcup_{N\ge1}(H:A_+^N).
$$
回到混合乘积的例子，给每个 $x_i$ 赋予次数 $1$，取 $A=R$，$H=0$。每个正次数齐次元的平方都为零，故 $1\in H^{\mathrm{sat}}$。但 $x_1\cdots x_N\ne0$，所以对每个 $N$ 都有 $1\notin(H:A_+^N)$。

**局部上同调.** 令 $X=\operatorname{Spec}R$，$Z=V(I)$，$U=X\setminus Z$。将 $m\in M$ 看成 $X$ 上 $\widetilde M$ 的整体截面。各[[principal-open|主开集]] $D(f)$（$f\in I$）覆盖 $U$，所以 $m$ 在 $U$ 上为零当且仅当每个 $m/1\in M_f$ 都为零。这就得到
$$
\Gamma_I(M)=\ker\bigl(M\to\Gamma(U,\widetilde M)\bigr).
$$
在导出范畴中，以 $Z$ 为支集的局部上同调由限制映射的纤维给出。由于 $X$ 仿射，$R\Gamma(X,\widetilde M)\simeq M$。

![以 Z 为支集的导出截面是沿零映射拉回限制映射所得的纤维。](#fig-3)
*若 $M$ 是 $I$-幂零模，$\widetilde M$ 在 $U$ 上为零，故上方的箭头是等价。*

右下角没有负次上同调，所以取纤维序列的上同调，左上角的零次上同调就是刚才的核。

若 $R$ 是 [[noetherian|Noether 环]]，理想 $(I)$ 有限生成。此时 $\Gamma_I$ 取出能被 $(I)$ 的某次幂消去的元素，它的右导出函子计算以 $Z$ 为支集的局部上同调。
$$
R\Gamma_I(M)\simeq R\Gamma_Z(X,\widetilde M).
$$

# I-nilpotent module

Multiplication by $2^r$ kills every element of $\mathbb Z/2^r\mathbb Z$. Now let $r$ range over all positive integers and form the direct sum
$$
M=\bigoplus_{r\ge1}\mathbb Z/2^r\mathbb Z.
$$
Does some $2^N$ kill the entire direct sum? For any $N$, the class of $1$ in the $(N+1)$st summand remains nonzero after multiplication by $2^N$.

Now fix a nonzero $m\in M$. It has only finitely many nonzero components. If $r_0$ is their largest index, then $2^{r_0}m=0$. A module $M$ is **$\{2\}$-nilpotent** if each of its elements is killed by some power of $2$. When we replace $2$ by a family of ring elements, the exponent may also depend on which ring element we choose.

## Definition

Let $I$ be any subset of a commutative ring $R$ and let $M$ be a classical $R$-module. An element $m\in M$ is **$I$-nilpotent** if
$$
\forall f\in I\quad\exists n\ge1\quad f^n m=0,
$$
where the integer $n$ may depend on both $f$ and $m$. If every element satisfies this condition, $M$ is an **$I$-nilpotent module**.

## Examples

**Products.** The argument for the direct sum used the fact that each element has only finitely many nonzero components. In a direct product we can take $\bar 1$ in every component. Let
$$
P=\prod_{r\ge1}\mathbb Z/2^r\mathbb Z,\qquad m=(\bar1,\bar1,\ldots).
$$
For every $n$ the component of $2^nm$ at index $n+1$ is nonzero. Thus each factor is $\{2\}$-nilpotent but the product is not.

**Infinitely many generators.** For a fixed $I$-nilpotent element $m$, can we choose one exponent for all $f\in I$? Over a field $k$ take
$$
R=k[x_1,x_2,\ldots]/(x_1,x_2^2,x_3^3,\ldots),\qquad I=\{x_1,x_2,\ldots\}.
$$
We also write $x_i$ for the images of the variables. The $x_i$ are [[nilpotent|nilpotent elements]], so $R$ is $I$-nilpotent as a module over itself. But for $m=1$ we have $x_{N+1}^Nm\ne0$ for every $N$.

In fact, no uniform exponent exists for any nonzero $m$. The monomials in which the exponent of each variable is less than its index form a $k$-basis of the quotient. Given $N$, expand $m$ in this basis and choose $j>N$ such that $x_j$ does not occur in the expansion. Multiplication by $x_j^N$ takes the monomials in the expansion to distinct basis elements, so $x_j^Nm\ne0$.

**Mixed products.** Suppose a single exponent works for all $f\in I$. Must some power of the ideal $\mathfrak a=(I)$ kill $m$? Powers of an ideal also contain products of distinct elements. Take
$$
R=\mathbb F_2[x_1,x_2,\ldots]/(x_i^2\mid i\ge1),\qquad I=(x_i\mid i\ge1).
$$
Here $I$ is itself an ideal. Each $f\in I$ is a finite sum of terms $a_i x_i$. In characteristic $2$,
$$
f^2=\left(\sum_i a_i x_i\right)^2=\sum_i a_i^2 x_i^2=0.
$$
Yet the monomial $x_1\cdots x_N$ is divisible by none of the $x_i^2$, so it is nonzero in the quotient. Thus even for $m=1$ there is no $N$ with $I^Nm=0$.

## Properties

**Finitely generated ideals.** In the last example we could always choose a new variable. If $\mathfrak a=(I)$ is finitely generated, we can choose finitely many generators $f_1,\ldots,f_r$ from $I$. Indeed, expressing the members of a finite generating set in terms of $I$ involves only finitely many elements of $I$.

Fix an $I$-nilpotent element $m$ and choose $n_i$ with $f_i^{n_i}m=0$. A product in which each $f_i$ appears at most $n_i-1$ times has at most $\sum_i(n_i-1)$ factors. Set
$$
N=1+\sum_{i=1}^r(n_i-1).
$$
Every product of $N$ generators contains some $f_i$ at least $n_i$ times and hence kills $m$. These products generate $\mathfrak a^N$. Conversely, $\mathfrak a^Nm=0$ implies $f^Nm=0$ for every $f\in I$. Thus
$$
m\text{ is }I\text{-nilpotent}
\iff \exists N\ge1,\quad \mathfrak a^Nm=0.
$$
If $M$ is also finitely generated and $I$-nilpotent, taking the largest exponent needed for a finite generating set gives $\mathfrak a^NM=0$ for some $N$.

**Localization criterion.** For arbitrary $I$, the fraction $m/1$ vanishes in $M_f$ precisely when some power of $f$ kills $m$. Thus
$$
M\text{ is }I\text{-nilpotent}\quad\Longleftrightarrow\quad M_f=0\quad(f\in I).
$$
Equivalently, multiplication by each $f\in I$ is nilpotent on every cyclic submodule $Rm$. Since [[ring-localization|localization]] is exact and commutes with arbitrary direct sums, $I$-nilpotent modules form a localizing Serre subcategory, closed under submodules, quotients, extensions and arbitrary direct sums.

**The largest $I$-nilpotent submodule.** Let $\rho_M$ send $m$ to its images $m/1$ in all the $M_f$. Its kernel is the submodule $\Gamma_I(M)$ of all $I$-nilpotent elements.

$$
\Gamma_I(M)=\bigcap_{f\in I}\bigcup_{n\ge1}\ker(f^n\colon M\to M).
$$
Taking the union for each $f$ before taking the intersection allows the exponent to depend on $f$.

![The map to the product of the localizations induces an injection on the quotient by its kernel.](#fig-1)
*The quotient embeds in the product. Each nonzero element has a nonzero component on which the corresponding $f$ acts invertibly.*

If $T$ is $I$-nilpotent, every map $T\to M$ sends each element to an $I$-nilpotent element and so factors uniquely through $\Gamma_I(M)$. Thus $\Gamma_I(M)$ is the largest $I$-nilpotent submodule of $M$ and $\Gamma_I$ is right adjoint to the inclusion. In particular, $\Gamma_I$ is left exact.

**Comparison with local modules.** The diagram shows that $M/\Gamma_I(M)$ has no nonzero $I$-nilpotent elements. Must this quotient be an [[i-local-module|$I$-local module]]?

Let $k$ be a field, $R=k[x,y]$, $I=\{x,y\}$ and $J=(x,y)$. Multiplication by $x$ is injective on $J$, so $\Gamma_I(J)=0$. Since $R/J$ is $I$-nilpotent, the inclusion $i$ becomes an isomorphism after localizing at either $x$ or $y$. If $J$ were $I$-local, the dashed arrow would exist.

![If J were local, the inclusion would have a retraction and the short exact sequence would split.](#fig-2)
*The dashed arrow would extend the identity of $J$ to $R$.*

The sequence would then split, giving an inclusion $R/J\hookrightarrow R$. This is impossible since multiplication by $x$ is zero on $R/J$ and injective on $R$.

## Connections

**[[saturation|Saturation]].** Let $H$ be a homogeneous ideal in an $\mathbb N$-graded ring $A$. By definition, $a\in H^{\mathrm{sat}}$ if and only if for every $f$ in the [[irrelevant-ideal|irrelevant ideal]] $A_+$ there is an $n$ such that $f^na\in H$. This says precisely that the image of $a$ in $A/H$ is $A_+$-nilpotent. Hence
$$
H^{\mathrm{sat}}/H=\Gamma_{A_+}(A/H).
$$
It suffices to test homogeneous elements of positive degree. Write any $f\in A_+$ as a sum of finitely many homogeneous components. If some power of each component sends $a$ into $H$, the product argument above shows that some power of $f$ does so too.

If $A_+$ is finitely generated, each $a\in H^{\mathrm{sat}}$ satisfies $A_+^Na\subseteq H$ for some $N$. It follows that
$$
H^{\mathrm{sat}}=\bigcup_{N\ge1}(H:A_+^N).
$$
In the mixed products example give each $x_i$ degree one and take $A=R$, $H=0$. Every homogeneous element of positive degree has square zero, so $1\in H^{\mathrm{sat}}$. But $x_1\cdots x_N\ne0$, so $1\notin(H:A_+^N)$ for every $N$.

**Local cohomology.** Put $X=\operatorname{Spec}R$, $Z=V(I)$ and $U=X\setminus Z$. Regard $m\in M$ as a global section of $\widetilde M$ on $X$. The [[principal-open|principal opens]] $D(f)$ for $f\in I$ cover $U$, so $m$ restricts to zero on $U$ exactly when $m/1=0$ in every $M_f$. This gives
$$
\Gamma_I(M)=\ker\bigl(M\to\Gamma(U,\widetilde M)\bigr).
$$
In the derived category, the fiber of restriction computes local cohomology with support in $Z$. Since $X$ is affine, $R\Gamma(X,\widetilde M)\simeq M$.

![Derived sections supported on Z are the pullback of the restriction map along the zero map.](#fig-3)
*If $M$ is $I$-nilpotent, then $\widetilde M$ vanishes on $U$ and the top arrow is an equivalence.*

The lower right corner has no negative cohomology. The long exact sequence of the fiber therefore identifies the zeroth cohomology of the upper left corner with the kernel above.

When $R$ is [[noetherian|Noetherian]], the ideal $(I)$ is finitely generated. In this case $\Gamma_I$ picks out the elements killed by some power of $(I)$, and its right derived functor computes local cohomology with support in $Z$.
$$
R\Gamma_I(M)\simeq R\Gamma_Z(X,\widetilde M).
$$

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

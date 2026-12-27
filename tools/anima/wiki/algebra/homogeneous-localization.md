+++
order = 27
catalog_order = 90
related = ["ring-localization", "irrelevant-ideal", "graded-ring", "serre-twist", "projective-line"]
tags = ["GKJY", "G4XH", "GDGK", "GM2D"]
glossary = ["I:homogeneous localization"]

[[references]]
author = "The Stacks Project Authors"
title = "Proj of a graded ring"
url = "https://stacks.math.columbia.edu/tag/00JM"
lang = "en"
locators = [{ locator = "Lemma 10.57.3 (6) (Tag 00JM)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Proj of a graded ring"
url = "https://stacks.math.columbia.edu/tag/01M3"
lang = "en"
locators = [{ locator = "Lemma 27.8.1 and the construction of the associated sheaf (Tag 01M3)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Invertible sheaves on Proj"
url = "https://stacks.math.columbia.edu/tag/01MM"
lang = "en"
locators = [{ locator = "Definition 27.10.1, Lemmas 27.10.2 and 27.10.3 (Tag 01MM)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Equivariant quasi-coherent sheaves"
url = "https://stacks.math.columbia.edu/tag/03LE"
lang = "en"
locators = [{ locator = "Example 39.12.3, Lemma 39.12.5 (Tag 03LE)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Quasi-coherent sheaves and presentations"
url = "https://stacks.math.columbia.edu/tag/06WS"
lang = "en"
locators = [{ locator = "Proposition 96.14.3 (Tag 06WS)" }]
+++

# 齐次局部化

[[projective-line|射影直线]]上的点常写成 $[x:y]$。什么时候能用比值 $x/y$ 作坐标？

设 $k$ 是域，$R$ 是 $k$-代数。$\mathbb P^1_k$ 的一个 $R$-点由[[quotient-line|商线]] $R^2\twoheadrightarrow L$ 给出。记两个标准基向量在 $L$ 中的像为 $x,y$。若 $y$ 生成 $L$，则在任一局部基下，它的系数都是单位，故 $y$ 本身就是 $L$ 的一组基。因此有唯一的 $u\in R$ 使 $x=uy$，这个 $u$ 就是比值 $x/y$。

若改用 $e$ 作基，写 $x=ae,\ y=be$，那么 $b$ 可逆，且 $u=a/b$。换基时两个系数同乘一个单位，比值不变。

用一次变元 $X,Y$ 表示两个齐次坐标。点 $[x:y]$ 落在坐标卡 $D_+(Y)$ 上，恰好是说 $y$ 生成 $L$。刚才求得的 $u$ 正是零次分式 $X/Y$ 在这个点的值。要得到这张卡上的函数环，可以先让 $Y$ 可逆，再取零次部分。这两步合起来就是**齐次局部化**。

## 定义

设 $A$ 是带 $\mathbb Z$-分次的交换环，$f\in A_e$ 是齐次元。若原来只有非负分次，就把负次分量置为零。[[ring-localization|局部化]] $A_f$ 的分次由下式给出。
$$
\frac{a}{f^m}\in(A_f)_{j-me}\qquad(a\in A_j,\ m\ge0).
$$
称 $A_f$ 的零次子环为 $A$ 在 $f$ 处的**齐次局部化**，记作
$$
A_{(f)}=(A_f)_0
=\{a/f^m\mid m\ge0,\ a\in A_{me}\}.
$$
对分次 $A$-模 $M$，同样给 $M_f$ 分次。它的**齐次局部化**是 $A_{(f)}$-模 $M_{(f)}=(M_f)_0$。

## 例子

**射影直线的两张坐标卡.** 在 $A=k[X,Y]$ 中取 $\deg X=\deg Y=1$。在 $A_Y$ 中，单项式 $X^iY^j$ 的次数为零当且仅当 $j=-i$。由于 $i\ge0$，这样的单项式正是 $u=X/Y$ 的非负次幂。交换两个变元，得到另一张卡的坐标 $v$。
$$
\begin{aligned}
A_{(Y)}&=k[u],&u&=X/Y,\\
A_{(X)}&=k[v],&v&=Y/X.
\end{aligned}
$$
在交集上，$x$ 和 $y$ 各自都生成 $L$，所以 $u$ 是单位，且 $v=u^{-1}$。

![交集的两条开浸入分别用坐标 u 及其逆元描述，两张仿射卡都映入射影直线。](#fig-1)
*若 $XY$ 可逆，则 $X,Y$ 都可逆。交集的坐标环是 $A_{(XY)}=k[u,u^{-1}]$。*

**二次分母.** 若唯一的变元次数为 $2$，取零次部分时会漏掉什么？设 $B=k[z]$，$\deg z=2$。局部化 $B_z=k[z,z^{-1}]$ 仍只有偶数次分量，且 $B_{(z)}=k$。在 $\mathbb Z$-分次模中作平移 $B(n)_j=B_{n+j}$，负次分量也保留。于是
$$
B(1)_{(z)}=(B_z)_1=0,\qquad
B(2)_{(z)}=(B_z)_2=kz.
$$
虽然 $B(1)_z$ 的零次分量为零，它的 $-1$ 次分量还含有 $1$。把两个 $B(1)$ 作[[tensor-product|张量积]]，得到 $B(2)$。若先作齐次局部化，结果就不同了。
$$
\begin{aligned}
 B(1)_{(z)}\otimes_k B(1)_{(z)}&=0,\\
 (B(1)\otimes_B B(1))_{(z)}&\cong kz.
\end{aligned}
$$

## 性质

**正合性与张量积.** 局部化保持正合列，分次模的正合性又能逐次检验，所以齐次局部化是正合函子。上例说明它未必保持张量积。

如果 $A_f$ 中有一次齐次单位 $w$，情形就不同了。对任意分次 $A_f$-模 $N$，乘以 $w^j$ 把 $N_0$ 同构地映到 $N_j$。把各次合起来，得到乘法同构
$$
A_f\otimes_{A_{(f)}}N_0\xrightarrow{\sim}N,\qquad
b\otimes v\longmapsto bv.
$$
在第 $j$ 次上，逆映射把 $v\in N_j$ 送到 $w^j\otimes w^{-j}v$。因此每个这样的模都由零次部分经纯量扩张得到。纯量扩张保持张量积，故此时对任意分次 $A$-模 $M,N$ 都有
$$
M_{(f)}\otimes_{A_{(f)}}N_{(f)}
\xrightarrow{\sim}(M\otimes_A N)_{(f)}.
$$

**分母的次数.** 若 $\deg f=0$，则 $A_{(f)}=(A_0)_f$。若 $\deg f=1$，则 $f$ 本身就是 $A_f$ 中的一次单位。对于 $a\in A_j$，局部化映射把 $a$ 送到第 $j$ 次的 $a/1$。要把它移到零次，可以乘以 $f^{-j}$。按加法延拓，就得到去齐次化同态
$$
A\longrightarrow A_{(f)},\qquad a\longmapsto af^{-j}\quad(a\in A_j).
$$

**标准开集.** 设 $A$ 非负分次，$f\in A_e$，$e>0$。在[[graded-ring|齐次谱]] $\operatorname{Proj}A$ 上，标准开集 $D_+(f)$ 由 $A_{(f)}$ 表示。也就是说，对每个 $A_0$-代数 $R$，都有自然双射
$$
D_+(f)(R)\cong\operatorname{Hom}_{A_0\text{-alg}}(A_{(f)},R).
$$
开头用 $y$ 作基来读出 $x$ 的系数。一般情形下，分子 $a\in A_{me}$ 和分母 $f^m$ 同次，因而可以用 $f^m$ 的值作基，读出 $a$ 的系数。

在底空间上，每个不含 $f$ 的齐次素理想 $\mathfrak p$ 对应于 $A_{(f)}$ 的一个素理想 $\mathfrak r$。
$$
\begin{aligned}
\mathfrak r&=\mathfrak p A_f\cap A_{(f)},\\
a\in\mathfrak p&\iff a^e/f^j\in\mathfrak r\qquad(a\in A_j).
\end{aligned}
$$
事实上，$a^e/f^j$ 的次数为零。它属于 $\mathfrak p A_f$ 当且仅当 $a^e\in\mathfrak p$，因为 $f\notin\mathfrak p$。再用素性就能逐次恢复 $\mathfrak p$。对任意 $m>0$，使 $f^m$ 可逆等价于使 $f$ 可逆，所以 $A_{(f^m)}=A_{(f)}$。

**坐标卡的交集.** 再取 $g\in A_d$，$d>0$。例如在多项式环 $k[f,g]$ 中取 $\deg f=2,\ \deg g=3$。此时 $g/f$ 的次数是 $1$，不能作为 $D_+(f)$ 上的函数。改用 $g^2/f^3$，分子与分母就都是六次了。

一般地，令 $h=g^e/f^d$。在 $A_f$ 中使 $g$ 可逆，等价于使 $g^e$ 可逆，因而也等价于使这个零次元 $h$ 可逆。这就给出了交集 $D_+(f)\cap D_+(g)=D_+(fg)$ 的坐标环。

![两张卡的坐标环分别经一次局部化映到交集的坐标环。](#fig-2)
*上、下两条横箭头都是使所标分式可逆的局部化映射。两个分式在交集 $D_+(fg)$ 上互为逆元。*

于是 $(A_f)_h\cong A_{fg}$。由于 $h$ 的次数是零，取零次分量与在 $h$ 处局部化可以交换。因此
$$
(A_{(f)})_h\cong ((A_f)_h)_0\cong A_{(fg)}.
$$
交换 $f,g$ 便得到图中另一边的同构。

## 关联

**缩放.** 开头的比值在两个坐标同乘一个单位时保持不变。一般地，分次给出[[multiplicative-group|乘法群]] $\mathbb G_m$ 在 $\operatorname{Spec}A$ 上的作用。若 $b=a/f^m$，$a\in A_j$，对任意测试环 $R$、点 $x\in D(f)(R)$ 和单位 $\lambda\in R^\times$，有
$$
b(\lambda\cdot x)=\lambda^{j-me}b(x).
$$
因此零次元都是不变函数。反过来，将 $A_f$ 中的元素写成齐次分量之和，在 $A_f[T,T^{-1}]$ 中取 $\lambda=T$，让 $x$ 由自然包含给出。比较各次 Laurent 系数，可知不变函数只有零次分量，故
$$
(A_f)^{\mathbb G_m}=A_{(f)}.
$$

若分母不齐次，分次未必能延拓到局部化。一旦能延拓，缩放就应保持相应的主开集。以 $\mathbb Q[X]$ 为例，$D(1+X)$ 含有 $1$ 却不含 $-1$，故缩放 $X\mapsto-X$ 不保持这个开集。

**其他次数的截面.** 设 $A$ 非负分次，$\deg f>0$，记 $\mathcal O(n)=\widetilde{A(n)}$。将 $A(n)$ 在 $f$ 处局部化后取零次部分，就得到这张卡上的截面。
$$
\Gamma(D_+(f),\mathcal O(n))=(A(n)_f)_0=(A_f)_n.
$$
当 $A$ 由 $A_1$ 在 $A_0$ 上生成时，[[serre-twist|Serre 扭曲]] $\mathcal O(n)$ 是线丛。一般情形下，这个层未必可逆。例如上面的 $\operatorname{Proj}B=D_+(z)$ 是一点，而 $\widetilde{B(1)}$ 是零层。

**商叠.** 商叠 $[D(f)/\mathbb G_m]$ 上的经典[[quasi-coherent-sheaf|拟凝聚层]]对应于 $D(f)$ 上的等变拟凝聚层，因而对应于分次 $A_f$-模。这里保留了所有次数，所以 $B(1)_z$ 对应的层仍然非零。

## 补充

### 如何在商线上求零次分式的值？

设 $A$ 非负分次，$f\in A_e$，$e>0$。用 $A^{(e)}$ 表示把 $A_{me}$ 当作第 $m$ 次分量得到的分次环。对 $A_0$-代数 $R$，$D_+(f)$ 上的一个 $R$-点可由一条 $R$-线 $L$ 与保次数的 $R$-代数同态
$$
\phi\colon A^{(e)}\otimes_{A_0}R\to\bigoplus_{m\ge0}L^{\otimes m}
$$
给出，其中 $s=\phi(f)$ 生成 $L$。这样的一对数据取到同构为止，记 $\phi(a)=\phi(a\otimes1)$。

对 $a\in A_{me}$，有唯一的 $c\in R$ 使
$$
\phi(a)=c\,s^{\otimes m}.
$$
把 $a/f^m$ 送到 $c$。分子分母同乘 $f$ 时，两边都再张量一个 $s$，系数不变。相等的分式在通分后再同乘 $f$ 的某次幂就有相同的分子，故取值相同。通分和相乘分别给出系数的加法和乘法，于是得到 $A_0$-代数同态 $\psi\colon A_{(f)}\to R$。

反过来，给定 $\psi$，取 $L=R$，将右边的分次代数写成 $R[T]$。按下式定义 $\phi$，再作 $R$-线性延拓。
$$
a\longmapsto\psi(a/f^m)T^m\qquad(a\in A_{me}).
$$
分式的乘法保证 $\phi$ 保持乘法，且 $\phi(f)=T$。若从原来的点出发，沿 $1\mapsto s$ 把 $R$ 与 $L$ 等同，就恢复了原来的 $\phi$。若从 $\psi$ 出发，取 $T^m$ 的系数就恢复了 $\psi$。

最后看 $A_0$-代数同态 $u\colon R\to R'$ 如何作用于这两种数据。

![左边将商线沿 u 作基变换，右边将环同态与 u 复合，横向双射将商线上的点对应到分式的取值。](#fig-base)
*在新基 $s\otimes1$ 下，分式 $a/f^m$ 的值为 $u(c)$。沿两条路径得到的同态就都等于 $u\circ\psi$。*

# homogeneous localization

When can we use the ratio $x/y$ as a coordinate for a point $[x:y]$ of the [[projective-line|projective line]]?

Let $k$ be a field and $R$ a $k$-algebra. An $R$-point of $\mathbb P^1_k$ is represented by a [[quotient-line|quotient line]] $R^2\twoheadrightarrow L$. Write $x,y$ for the images of the standard basis vectors in $L$. If $y$ generates $L$, its coefficient in any local basis is a unit, so $y$ itself is a basis of $L$. There is then a unique $u\in R$ with $x=uy$. This is what we mean by $x/y$.

In another basis $e$, write $x=ae$ and $y=be$. Then $b$ is a unit and $u=a/b$. A change of basis multiplies both coefficients by the same unit, leaving the ratio unchanged.

Give the homogeneous coordinates $X,Y$ degree one. The point $[x:y]$ lies in the chart $D_+(Y)$ precisely when $y$ generates $L$. The coordinate $u$ we found is the value of the degree-zero fraction $X/Y$ at this point. To obtain the ring of functions on the chart, first invert $Y$ and then take the degree-zero part. Together these operations give **homogeneous localization**.

## Definition

Let $A$ be a $\mathbb Z$-graded commutative ring and $f\in A_e$ a homogeneous element. For a nonnegatively graded ring take the negative components to be zero. The grading on the [[ring-localization|localization]] $A_f$ is given by
$$
\frac{a}{f^m}\in(A_f)_{j-me}\qquad(a\in A_j,\ m\ge0).
$$
The **homogeneous localization** of $A$ at $f$ is the degree-zero subring
$$
A_{(f)}=(A_f)_0
=\{a/f^m\mid m\ge0,\ a\in A_{me}\}.
$$
For a graded $A$-module $M$, grade $M_f$ by the same rule. Its **homogeneous localization** is the $A_{(f)}$-module $M_{(f)}=(M_f)_0$.

## Examples

**Two charts of the projective line.** Take $A=k[X,Y]$ with $\deg X=\deg Y=1$. A monomial $X^iY^j$ in $A_Y$ has degree zero precisely when $j=-i$. Since $i\ge0$, these monomials are the nonnegative powers of $u=X/Y$. Interchanging the variables gives the coordinate $v$ on the other chart.
$$
\begin{aligned}
A_{(Y)}&=k[u],&u&=X/Y,\\
A_{(X)}&=k[v],&v&=Y/X.
\end{aligned}
$$
On the overlap both $x$ and $y$ generate $L$, so $u$ is a unit and $v=u^{-1}$.

![The two open immersions of the overlap use the coordinates u and its inverse. Both charts map into the projective line.](#fig-1)
*Inverting $XY$ makes both $X$ and $Y$ units. The overlap has coordinate ring $A_{(XY)}=k[u,u^{-1}]$.*

**A denominator of degree two.** What can we lose by taking degree zero if the only variable has degree $2$? Let $B=k[z]$ with $\deg z=2$. The localization $B_z=k[z,z^{-1}]$ is still concentrated in even degrees, and $B_{(z)}=k$. Use the shift $B(n)_j=B_{n+j}$ in $\mathbb Z$-graded modules, retaining the negative degrees. Then
$$
B(1)_{(z)}=(B_z)_1=0,\qquad
B(2)_{(z)}=(B_z)_2=kz.
$$
The degree-zero part of $B(1)_z$ vanishes, but its degree $-1$ part still contains $1$. The [[tensor-product|tensor product]] of two copies of $B(1)$ is $B(2)$. Homogeneous localization before and after tensoring gives different results.
$$
\begin{aligned}
 B(1)_{(z)}\otimes_k B(1)_{(z)}&=0,\\
 (B(1)\otimes_B B(1))_{(z)}&\cong kz.
\end{aligned}
$$

## Properties

**Exactness and tensor products.** Localization is exact, and exactness of graded modules can be checked degree by degree. Thus homogeneous localization is exact. The example above shows that it need not preserve tensor products.

Now suppose $A_f$ contains a homogeneous unit $w$ of degree one. For any graded $A_f$-module $N$, multiplication by $w^j$ identifies $N_0$ with $N_j$. Putting the degrees together gives an isomorphism
$$
A_f\otimes_{A_{(f)}}N_0\xrightarrow{\sim}N,\qquad
b\otimes v\longmapsto bv.
$$
In degree $j$ the inverse sends $v\in N_j$ to $w^j\otimes w^{-j}v$. Thus each such module is obtained by extending scalars from its degree-zero part. Since extension of scalars preserves tensor products, we obtain an isomorphism for any graded $A$-modules $M,N$.
$$
M_{(f)}\otimes_{A_{(f)}}N_{(f)}
\xrightarrow{\sim}(M\otimes_A N)_{(f)}.
$$

**Degree of the denominator.** If $\deg f=0$, then $A_{(f)}=(A_0)_f$. If $\deg f=1$, then $f$ itself is a unit of degree one in $A_f$. For $a\in A_j$, the localization map sends $a$ to $a/1$ in degree $j$. Multiplication by $f^{-j}$ brings it to degree zero. Extending additively gives the dehomogenization map
$$
A\longrightarrow A_{(f)},\qquad a\longmapsto af^{-j}\quad(a\in A_j).
$$

**Standard opens.** Suppose $A$ is nonnegatively graded and $f\in A_e$ with $e>0$. The standard open $D_+(f)$ of the [[graded-ring|homogeneous spectrum]] $\operatorname{Proj} A$ is represented by $A_{(f)}$. In other words, for each $A_0$-algebra $R$ there is a natural bijection
$$
D_+(f)(R)\cong\operatorname{Hom}_{A_0\text{-alg}}(A_{(f)},R).
$$
In the introduction we took $y$ as a basis and read off the coefficient of $x$. In general, the numerator $a\in A_{me}$ and denominator $f^m$ have the same degree, so we can use the value of $f^m$ as a basis and read off the coefficient of $a$.

On the underlying spaces, each homogeneous prime $\mathfrak p$ avoiding $f$ corresponds to a prime $\mathfrak r$ of $A_{(f)}$ as follows.
$$
\begin{aligned}
\mathfrak r&=\mathfrak p A_f\cap A_{(f)},\\
a\in\mathfrak p&\iff a^e/f^j\in\mathfrak r\qquad(a\in A_j).
\end{aligned}
$$
Indeed, $a^e/f^j$ has degree zero. It belongs to $\mathfrak p A_f$ if and only if $a^e\in\mathfrak p$, since $f\notin\mathfrak p$. Primality then recovers $\mathfrak p$ degree by degree. Inverting $f^m$ for any $m>0$ inverts $f$ and conversely, so $A_{(f^m)}=A_{(f)}$.

**Intersections of charts.** Take $g\in A_d$ with $d>0$. For example, in the polynomial ring $k[f,g]$ with $\deg f=2$ and $\deg g=3$, the fraction $g/f$ has degree one and does not define a function on $D_+(f)$. In $g^2/f^3$ the numerator and denominator both have degree six.

In general, put $h=g^e/f^d$. In $A_f$, inverting $g$ is equivalent to inverting $g^e$, hence to inverting the degree-zero element $h$. This gives the coordinate ring of the overlap $D_+(f)\cap D_+(g)=D_+(fg)$.

![Each chart restricts to the intersection by localizing its coordinate ring at a degree-zero fraction.](#fig-2)
*The top and bottom arrows invert the indicated fractions. These become inverses on the overlap $D_+(fg)$.*

It follows that $(A_f)_h\cong A_{fg}$. Since $h$ has degree zero, taking degree zero commutes with inverting $h$. Thus
$$
(A_{(f)})_h\cong ((A_f)_h)_0\cong A_{(fg)}.
$$
Interchanging $f$ and $g$ gives the other isomorphism in the diagram.

## Connections

**Scaling.** The ratio in the introduction is unchanged when both coordinates are multiplied by the same unit. In general, a grading defines an action of the [[multiplicative-group|multiplicative group]] $\mathbb G_m$ on $\operatorname{Spec}A$. For $b=a/f^m$ with $a\in A_j$, any test ring $R$, any point $x\in D(f)(R)$ and any unit $\lambda\in R^\times$, we have
$$
b(\lambda\cdot x)=\lambda^{j-me}b(x).
$$
Thus degree-zero elements are invariant. Conversely, write an element of $A_f$ as a sum of homogeneous components. Take $\lambda=T$ in $A_f[T,T^{-1}]$ and let $x$ be the natural inclusion of $A_f$ into this ring. Comparing Laurent coefficients shows that an invariant function has only a degree-zero component. Hence
$$
(A_f)^{\mathbb G_m}=A_{(f)}.
$$

For an inhomogeneous denominator, the grading need not extend to the localization. If it did, scaling would preserve the corresponding principal open. For instance, $D(1+X)$ in the affine line over $\mathbb Q$ contains $1$ but not $-1$, so the scaling $X\mapsto-X$ does not preserve this open.

**Sections in other degrees.** Suppose $A$ is nonnegatively graded and $\deg f>0$. Write $\mathcal O(n)=\widetilde{A(n)}$. Localizing $A(n)$ at $f$ and taking degree zero gives the module of sections on this chart.
$$
\Gamma(D_+(f),\mathcal O(n))=(A(n)_f)_0=(A_f)_n.
$$
When $A$ is generated by $A_1$ over $A_0$, the [[serre-twist|Serre twist]] $\mathcal O(n)$ is a line bundle. In general this sheaf need not be invertible. For example, $\operatorname{Proj}B=D_+(z)$ above is a point, but $\widetilde{B(1)}$ is the zero sheaf.

**Quotient stack.** Classical [[quasi-coherent-sheaf|quasi-coherent sheaves]] on $[D(f)/\mathbb G_m]$ correspond to equivariant quasi-coherent sheaves on $D(f)$ and thus to graded $A_f$-modules. All degrees are retained, so the sheaf corresponding to $B(1)_z$ is still nonzero.

## Supplements

### How do we evaluate a degree-zero fraction on a quotient line?

Suppose $A$ is nonnegatively graded and $f\in A_e$ with $e>0$. Give $A^{(e)}$ the grading with $A_{me}$ in degree $m$. For an $A_0$-algebra $R$, an $R$-point of $D_+(f)$ can be given by an $R$-line $L$ and a graded $R$-algebra map
$$
\phi\colon A^{(e)}\otimes_{A_0}R\to\bigoplus_{m\ge0}L^{\otimes m}
$$
such that $s=\phi(f)$ generates $L$. We take these pairs up to isomorphism and write $\phi(a)$ for $\phi(a\otimes1)$.

For $a\in A_{me}$ there is a unique $c\in R$ such that
$$
\phi(a)=c\,s^{\otimes m}.
$$
Send $a/f^m$ to $c$. Multiplying numerator and denominator by $f$ tensors both sides with $s$, leaving $c$ unchanged. Equal fractions have equal numerators after passing to a common denominator and multiplying by a further power of $f$, so they give the same coefficient. Addition and multiplication of fractions respect addition and multiplication of coefficients. We obtain an $A_0$-algebra map $\psi\colon A_{(f)}\to R$.

Conversely, given $\psi$, take $L=R$ and write the target graded algebra as $R[T]$. Define $\phi$ by the following rule and extend $R$-linearly.
$$
a\longmapsto\psi(a/f^m)T^m\qquad(a\in A_{me}).
$$
Multiplication of fractions makes $\phi$ multiplicative, and $\phi(f)=T$. If we start with the original point, the identification $R\cong L$ sending $1$ to $s$ recovers $\phi$. Starting with $\psi$, we recover it by taking the coefficient of $T^m$.

Finally, consider the effect of an $A_0$-algebra map $u\colon R\to R'$ on these two descriptions.

![The left map extends scalars along u. The right map composes with u. The horizontal bijections evaluate fractions on the quotient line.](#fig-base)
*In the new basis $s\otimes1$, the value of $a/f^m$ is $u(c)$. Both paths therefore give the map $u\circ\psi$.*

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[row sep=2.5em,column sep=3em]
\operatorname{Spec} k[u,u^{-1}]\ar[r,hook,"{v=u^{-1}}"]\ar[d,hook,"{u}"']\ar[dr,phantom,very near start,"\lrcorner"] & \operatorname{Spec}k[v]\ar[d,hook,"{[1:v]}"] \\
\operatorname{Spec} k[u] \ar[r,hook,"{[u:1]}"']&\mathbb P^1_k
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[row sep=2.4em,column sep=2.3em]
A_{(f)}\ar[d,"{\iota_f}"']\ar[r,"{g^e/f^d}"] & (A_{(f)})_{g^e/f^d}\ar[d,"\sim"]\\
A_{(fg)}\ar[r,equal] & A_{(fg)}\\
A_{(g)}\ar[u,"{\iota_g}"]\ar[r,"{f^d/g^e}"'] & (A_{(g)})_{f^d/g^e}\ar[u,"\sim"']
\end{tikzcd}
```

```tikz fig-base
\begin{tikzcd}[row sep=2.8em,column sep=3em]
 D_+(f)(R)\ar[r,"{\sim}"]\ar[d,"{-\otimes_R R'}"']&
 \operatorname{Hom}_{A_0\text{-alg}}(A_{(f)},R)\ar[d,"{u\circ -}"]\\
 D_+(f)(R')\ar[r,"{\sim}"']&
 \operatorname{Hom}_{A_0\text{-alg}}(A_{(f)},R')
\end{tikzcd}
```

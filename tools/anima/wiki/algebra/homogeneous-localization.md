+++
order = 27
catalog_order = 90
related = ["ring-localization", "irrelevant-ideal", "projective-scheme", "serre-twist", "projective-line"]
glossary = ["I:homogeneous localization"]

[[references]]
author = "The Stacks Project Authors"
title = "Proj of a graded ring"
url = "https://stacks.math.columbia.edu/tag/00JM"
lang = "en"
locators = [{ locator = "Lemma 10.57.3 (6) (Tag 00JM)" }]
+++

# 齐次局部化

设 $k$ 是域，$R$ 是 $k$-代数。[[projective-line|射影直线]] $\mathbb P^1_k$ 的一个 $R$-点由商线 $R^2\twoheadrightarrow L$ 给出。记两个标准基向量的像为 $x,y$。如果 $y$ 生成 $L$，就有唯一的 $u\in R$ 使 $x=uy$。

这时选取 $L$ 的任一组基，设 $x,y$ 的坐标为 $a,b$。由于 $b$ 可逆，$u=a/b$。换基时两个坐标同乘一个单位，这个比值不变。

把坐标写作一次变元 $X,Y$。$y$ 生成 $L$ 正是这个点落在坐标卡 $D_+(Y)$ 上的条件。函数 $X/Y$ 的次数为零。要得到这张坐标卡上的函数，先让 $Y$ 可逆，再只取零次部分。这两步合起来就是**齐次局部化**。

## 定义

设 $A$ 是 $\mathbb Z$-分次交换环，$f\in A_e$ 为齐次元。把非负分次环的负次分量置为零，也可按此处理。在[[ring-localization|局部化]] $A_f$ 中，对齐次分子按下式分次。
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
A_{(Y)}=k[u],\quad u=X/Y,\qquad
A_{(X)}=k[v],\quad v=Y/X.
$$
在交集上，$x$ 和 $y$ 各自都生成 $L$，所以 $u$ 是单位，且 $v=u^{-1}$。

![交集的两条开浸入分别用坐标 u 及其逆元描述，两张仿射卡都映入射影直线。](#fig-1)
*若 $XY$ 可逆，则 $X,Y$ 都可逆。交集的坐标环是 $A_{(XY)}=k[u,u^{-1}]$。*

**二次分母.** 给 $B=k[z]$ 的变元 $z$ 赋予次数 $2$。局部化 $B_z=k[z,z^{-1}]$ 仍只有偶数次分量，且 $B_{(z)}=k$。在 $\mathbb Z$-分次模中按 $B(n)_j=B_{n+j}$ 平移，保留负次分量，得到
$$
B(1)_{(z)}=(B_z)_1=0,\qquad
B(2)_{(z)}=(B_z)_2=kz.
$$
两个 $B(1)$ 的[[tensor-product|张量积]]是 $B(2)$。因此先取零次再作张量积得到零，先作张量积再取零次却得到一维空间。

## 性质

**正合性与张量积.** 局部化保持正合列，分次模的正合性又可以逐次检验，所以齐次局部化是正合函子。要使它还保持张量积，一个充分条件是 $A_f$ 中有一次齐次单位 $w$。这时每个分次 $A_f$-模 $N$ 都满足
$$
N_j=w^jN_0,\qquad
A_f\otimes_{A_{(f)}}N_0\xrightarrow{\sim}N.
$$
因而两个这样的模作张量积后，零次分量就是它们的零次分量在 $A_{(f)}$ 上的张量积。

**分母的次数.** 若 $\deg f=0$，则 $A_{(f)}=(A_0)_f$。若 $\deg f=1$，则对 $a\in A_j$，局部化映射给出 $a/1$，仍在第 $j$ 次分量中。要得到零次元，可以改取 $af^{-j}$。把这个公式按加法延拓，就得到去齐次化同态 $A\to A_{(f)}$。

分母若不齐次，原分次未必能延拓。例如 $\mathbb Q[X]$ 中的主开集 $D(1+X)$ 包含 $1$ 却不包含 $-1$，因而连缩放 $X\mapsto-X$ 都不能限制到这个开集上。

**标准开集.** 设 $A$ 非负分次，$\deg f=e>0$。在[[projective-scheme|射影概形]] $\operatorname{Proj}A$ 中，$D_+(f)$ 是由 $A_{(f)}$ 表示的仿射开子概形。在底空间上，不含 $f$ 的齐次素理想 $\mathfrak p$ 对应于 $A_{(f)}$ 的素理想 $\mathfrak r$，对应关系为
$$
\mathfrak r=\mathfrak p A_f\cap A_{(f)},\qquad
a\in\mathfrak p\ \Longleftrightarrow\
a^e/f^j\in\mathfrak r\quad(a\in A_j).
$$
右式用到了 $f\notin\mathfrak p$ 和素性，因而从 $\mathfrak r$ 能逐次恢复 $\mathfrak p$。对任意 $m>0$，使 $f^m$ 可逆等价于使 $f$ 可逆，所以 $A_{(f^m)}=A_{(f)}$。

**坐标卡的交集.** 再取 $g\in A_d$，其中 $d>0$。在 $A_f$ 中还要使 $g$ 可逆，只需使 $g^e$ 可逆。除以单位 $f^d$，就得到零次元 $h=g^e/f^d$。

![两张卡的坐标环分别经一次局部化映到交集的坐标环。](#fig-2)
*上、下两条横箭头都是使所标分式可逆的局部化映射。两个分式在交集 $D_+(fg)$ 上互为逆元。*

于是 $(A_f)_h\cong A_{fg}$。由于 $h$ 的次数是零，取零次分量与在 $h$ 处局部化可以交换。因此
$$
(A_{(f)})_h\cong ((A_f)_h)_0\cong A_{(fg)}.
$$
交换 $f,g$ 便得到图中另一边的同构。

## 关联

**缩放与截面.** 分次给出乘法群 $\mathbb G_m$ 在 $\operatorname{Spec}A$ 上的作用。在 $D(f)$ 上，齐次分式 $a/f^m$ 按权 $j-me$ 缩放，其中 $a\in A_j$。因此群概形作用下的不变函数恰好是零次元。若 $A$ 非负分次且 $\deg f>0$，将平移后的分次模 $A(n)$ 在 $f$ 处局部化，再取零次分量，就得到 [[serre-twist|Serre 扭曲]] $\mathcal O(n)$ 在 $D_+(f)$ 上的截面模。
$$
(A_f)^{\mathbb G_m}=A_{(f)},\qquad
\Gamma(D_+(f),\mathcal O(n))=(A_f)_n.
$$

**商叠.** 商叠 $[D(f)/\mathbb G_m]$ 上的[[quasi-coherent-sheaf|拟凝聚层]]对应于 $D(f)$ 上的等变拟凝聚层，因而对应于分次 $A_f$-模。只取零次分量会丢失信息。例如上面的 $B(1)_z$ 非零，它的零次分量却为零。

# homogeneous localization

Let $k$ be a field and $R$ a $k$-algebra. An $R$-point of the [[projective-line|projective line]] $\mathbb P^1_k$ is given by a quotient line $R^2\twoheadrightarrow L$. Write $x,y$ for the images of the standard basis vectors. If $y$ generates $L$, there is a unique $u\in R$ with $x=uy$.

Choose any basis of $L$ and let $a,b$ be the coordinates of $x,y$ in that basis. Since $b$ is a unit, $u=a/b$. A change of basis multiplies both coordinates by the same unit, leaving the ratio unchanged.

Give the coordinate variables $X,Y$ degree one. The point lies in the chart $D_+(Y)$ exactly when $y$ generates $L$. The ratio $X/Y$ has degree zero. To obtain the functions on the chart, first invert $Y$ and then take the degree-zero part. Together these operations give **homogeneous localization**.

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
A_{(Y)}=k[u],\quad u=X/Y,\qquad
A_{(X)}=k[v],\quad v=Y/X.
$$
On the overlap both $x$ and $y$ generate $L$, so $u$ is a unit and $v=u^{-1}$.

![The two open immersions of the overlap use the coordinates u and its inverse. Both charts map into the projective line.](#fig-1)
*Inverting $XY$ makes both $X$ and $Y$ units. The overlap has coordinate ring $A_{(XY)}=k[u,u^{-1}]$.*

**A denominator of degree two.** Give $z$ degree $2$ in $B=k[z]$. The localization $B_z=k[z,z^{-1}]$ is still concentrated in even degrees, and $B_{(z)}=k$. Shifting by $B(n)_j=B_{n+j}$ in $\mathbb Z$-graded modules, retaining negative degrees, gives
$$
B(1)_{(z)}=(B_z)_1=0,\qquad
B(2)_{(z)}=(B_z)_2=kz.
$$
The [[tensor-product|tensor product]] of two copies of $B(1)$ is $B(2)$. After localization, taking degree zero before tensoring gives zero, while tensoring first gives a one-dimensional degree-zero component.

## Properties

**Exactness and tensor products.** Localization is exact and exactness of graded modules is checked degree by degree, so homogeneous localization is exact. A sufficient condition for it to preserve tensor products as well is a homogeneous unit $w$ of degree one in $A_f$. Indeed, every graded $A_f$-module $N$ then satisfies
$$
N_j=w^jN_0,\qquad
A_f\otimes_{A_{(f)}}N_0\xrightarrow{\sim}N.
$$
It follows that the degree-zero part of the tensor product over $A_f$ is the tensor product of the two degree-zero parts over $A_{(f)}$.

**Degree of the denominator.** If $\deg f=0$, then $A_{(f)}=(A_0)_f$. If $\deg f=1$ and $a\in A_j$, the localization map gives $a/1$ in degree $j$. To obtain a degree-zero element take $af^{-j}$ instead. Extending additively gives the dehomogenization map $A\to A_{(f)}$.

For an inhomogeneous denominator the grading need not extend. For example, the principal open $D(1+X)$ in the affine line over $\mathbb Q$ contains $1$ but not $-1$, so even the scaling $X\mapsto-X$ does not restrict to this open.

**Standard opens.** Suppose $A$ is nonnegatively graded and $\deg f=e>0$. The chart $D_+(f)$ in the [[projective-scheme|projective scheme]] $\operatorname{Proj} A$ is represented by $A_{(f)}$. On underlying spaces, homogeneous primes $\mathfrak p$ avoiding $f$ correspond to primes $\mathfrak r$ of $A_{(f)}$ by
$$
\mathfrak r=\mathfrak p A_f\cap A_{(f)},\qquad
a\in\mathfrak p\ \Longleftrightarrow\
a^e/f^j\in\mathfrak r\quad(a\in A_j).
$$
The test on the right uses primality and $f\notin\mathfrak p$. It recovers $\mathfrak p$ degree by degree. Inverting $f^m$ for any $m>0$ inverts $f$ and conversely, so $A_{(f^m)}=A_{(f)}$.

**Intersections of charts.** Take $g\in A_d$ with $d>0$. To invert $g$ in $A_f$ it suffices to invert $g^e$. Dividing by the unit $f^d$ gives a degree-zero element $h=g^e/f^d$.

![Each chart restricts to the intersection by localizing its coordinate ring at a degree-zero fraction.](#fig-2)
*The top and bottom arrows invert the indicated fractions. These become inverses on the overlap $D_+(fg)$.*

It follows that $(A_f)_h\cong A_{fg}$. Since $h$ has degree zero, taking degree zero commutes with inverting $h$. Thus
$$
(A_{(f)})_h\cong ((A_f)_h)_0\cong A_{(fg)}.
$$
Interchanging $f$ and $g$ gives the other isomorphism in the diagram.

## Connections

**Scaling and sections.** The grading gives an action of $\mathbb G_m$ on $\operatorname{Spec}A$. On $D(f)$ a homogeneous fraction $a/f^m$ with $a\in A_j$ has weight $j-me$. The invariant functions for this group scheme action are precisely the elements of degree zero. If $A$ is nonnegatively graded and $\deg f>0$, localizing the shifted module $A(n)$ at $f$ and then taking the degree-zero part gives the module of sections of the [[serre-twist|Serre twist]] $\mathcal O(n)$ over $D_+(f)$.
$$
(A_f)^{\mathbb G_m}=A_{(f)},\qquad
\Gamma(D_+(f),\mathcal O(n))=(A_f)_n.
$$

**Quotient stack.** [[quasi-coherent-sheaf|Quasi-coherent sheaves]] on $[D(f)/\mathbb G_m]$ correspond to equivariant quasi-coherent sheaves on $D(f)$ and thus to graded $A_f$-modules. Taking only degree zero can lose information. For instance, $B(1)_z$ above is nonzero but its degree-zero component vanishes.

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

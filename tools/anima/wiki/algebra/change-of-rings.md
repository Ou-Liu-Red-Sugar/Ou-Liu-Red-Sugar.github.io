+++
order = 16
catalog_order = 22
related = ["algebraic-functor", "r-point", "natural-transformation", "extension-of-scalars", "base-change-schemes"]
glossary = ["I:change of rings"]
tags = ["GSCD", "GBEK"]

[[references]]
author = "The Stacks Project Authors"
title = "Yoneda lemma"
url = "https://stacks.math.columbia.edu/tag/001P"
lang = "en"
locators = [{ locator = "Lemma 4.3.5 (Tag 001P)" }]
+++

# 环变换

设 $\varphi\colon R\to S$ 是交换环同态。对于整系数多项式方程，把解的每个坐标 $r$ 换成 $\varphi(r)$，就从 $R$ 中的解得到了 $S$ 中的解。解集之间的这个映射就是沿 $\varphi$ 的**环变换**。

例如，固定方程 $T^2=1$，让 $T$ 在不同的环 $R$ 中取值，记相应的解集为 $X(R)$。把整数解 $r$ 模 $8$ 约化，所得的剩余类 $\bar r$ 仍是解，因为先平方再约化和先约化再平方的结果相同。
$$
\bar r^2=\overline{r^2}=\bar1.
$$
这样就得到了映射 $X(\mathbb Z)\to X(\mathbb Z/8)$。反过来，模 $8$ 的解都能这样得到吗？$\bar3$ 就不能。虽然 $3^2=9\equiv1\pmod8$，但整数解只有 $1$ 和 $-1$。

## 定义

固定交换环 $k$。这里的环都含幺，环同态都保持单位元。设 $X\colon\mathsf{CAlg}_k\to\mathsf{Set}$ 是[[algebraic-functor|代数 $k$-函子]]，即从交换 $k$-代数范畴到集合范畴的协变函子。对每个 $k$-代数 $R$，称 $X(R)$ 的元素为 $X$ 的 [[r-point|$R$-点]]。沿 $k$-代数同态 $\varphi\colon R\to S$ 作**环变换**，就是用映射
$$
X(\varphi)\colon X(R)\longrightarrow X(S)
$$
把 $R$-点送到 $S$-点。

例如，固定多项式 $f_1,\ldots,f_m\in k[T_1,\ldots,T_n]$，令 $X$ 为方程组 $f_1=\cdots=f_m=0$ 的[[solution-functor|解函子]]。此时 $X$ 的 $R$-点就是方程组在 $R$ 中的解。记逐坐标应用 $\varphi$ 所得的映射为 $\varphi^{\times n}\colon R^n\to S^n$。将它限制到解集上，就得到
$$
X(\varphi)(r_1,\ldots,r_n)
=(\varphi(r_1),\ldots,\varphi(r_n)).
$$

系数取自 $k$ 时，为什么要用 $k$-代数同态？设 $\alpha\colon k\to R$ 和 $\beta\colon k\to S$ 是结构同态。环同态 $\varphi$ 是 $k$-代数同态，恰好意味着下图的三角形交换，即 $\varphi\circ\alpha=\beta$。这样，每个系数无论直接送到 $S$，还是先送到 $R$ 再沿 $\varphi$ 送到 $S$，所得的像都相同。

分别沿 $\alpha$ 和 $\beta$ 把 $f_j$ 的系数送到 $R$ 和 $S$，记相应的求值映射为 $f_{j,R}\colon R^n\to R$ 和 $f_{j,S}\colon S^n\to S$。由于 $\varphi$ 还保持加法和乘法，三角形上方的方块也交换。

![下方三角形说明每个系数沿两条路径在 S 中的像相同。上方方块说明先在 R 中求值再应用 φ，与先逐坐标应用 φ 再在 S 中求值，结果相同。](#fig-5)
*上方的方块是集合的交换图，两条竖箭头表示多项式求值。若 $r\in X(R)$，则对每个 $j$ 都有 $f_{j,S}(\varphi^{\times n}(r))=\varphi(f_{j,R}(r))=0$，所以 $\varphi^{\times n}(r)$ 仍是解。*

若只要求 $\varphi$ 是环同态，方程的系数就可能改变。例如，取 $k=R=S=\mathbb C$，两个结构同态都取恒等。复共轭把方程 $T=\mathrm i$ 的解 $\mathrm i$ 送到 $-\mathrm i$，同时也改变了等号右边的系数。所得的点满足 $T=-\mathrm i$，不再满足原方程。

## 例子

**整数解的约化.** 再看方程 $T^2=1$ 的解函子 $X$。模 $8$ 的四个解中，只有 $\bar1$ 和 $\bar7$ 来自整数解。若改为模 $2$ 约化，两个整数解的像就相同了。

![中间的整数解 1 和负 1 模二约化后都得到 1。模八约化后分别得到 1 和 7，另外两个解 3 和 5 都没有整数解作原像。](#fig-6)
*在解集之间，向左的映射不是单射，向右的映射不是满射。*

**对偶数环上的解.** 方程 $T=0$ 和 $T^2=0$ 在任何域 $K$ 上都只有零解。把测试环改成[[dual-numbers|对偶数环]] $D=K[\varepsilon]/(\varepsilon^2)$，就能看出两个方程的解集有什么不同。对 $a,b\in K$ 有
$$
(a+b\varepsilon)^2=a^2+2ab\varepsilon.
$$
这个平方恰在 $a=0$ 时为零，所以 $T^2=0$ 在 $D$ 中的解是所有形如 $b\varepsilon$ 的元素。记 $T=0$ 和 $T^2=0$ 的解函子分别为 $L$ 和 $Q$。考虑常数嵌入 $i\colon K\hookrightarrow D$ 和约化 $\rho\colon D\to K$，其中 $\rho(a+b\varepsilon)=a$。

![上行的一次方程在两个环中都只有零解。下行的二次方程在域中只有零解，在对偶数环中所有 bε 都是解。](#fig-1)
*$Q(i)$ 的像只有零，$Q(\rho)$ 把每个 $b\varepsilon$ 都送到零。*

从 $K$ 中的解出发，先作常数嵌入再约化，便回到原来的解，因为 $\rho\circ i=\mathrm{id}_K$。反过来，从 $T^2=0$ 在 $D$ 中的解 $b\varepsilon$ 出发，先约化再作常数嵌入，得到的总是零。

## 性质

**复合.** 上例中连续作两次环变换，等于沿复合环同态作一次环变换。一般地，给定代数 $k$-函子 $X$ 和 $k$-代数同态 $R\xrightarrow{\varphi}S\xrightarrow{\psi}T$，由函子性有
$$
\begin{aligned}
X(\mathrm{id}_R)&=\mathrm{id}_{X(R)},\\
X(\psi\circ\varphi)&=X(\psi)\circ X(\varphi).
\end{aligned}
$$

**坐标环.** 再看方程组 $f_1=\cdots=f_m=0$ 的解函子 $X$。把这些方程写成环中的关系，就得到坐标环
$$
A=k[T_1,\ldots,T_n]/(f_1,\ldots,f_m).
$$
给每个 $T_i$ 指定像 $r_i\in R$，就确定了从多项式环到 $R$ 的 $k$-代数同态。它经过商环 $A$ 分解，当且仅当每个 $f_j$ 的像都为零。因此，给出解 $r=(r_1,\ldots,r_n)\in X(R)$ 就等于给出 $k$-代数同态 $u_r\colon A\to R$。记 $\operatorname{Hom}_k(A,R)$ 为所有这类同态组成的集合。

![竖箭头把解送到相应的代数同态。下边把从 A 到 R 的同态与从 R 到 S 的同态 φ 复合，得到从 A 到 S 的同态。](#fig-2)
*两条竖箭头都是双射。从 $r\in X(R)$ 出发，沿两条路径得到的同态 $u_{X(\varphi)(r)}$ 和 $\varphi\circ u_r$ 都把 $T_i$ 的类送到 $\varphi(r_i)$，因而相等。*

可见，沿 $\varphi$ 作环变换，就是把 $u_r$ 换成 $\varphi\circ u_r$。这也说明坐标环 $A$ 表示解函子 $X$。

**自然性.** 仍取上述解函子 $X$，另取任意代数 $k$-函子 $Y$。对每个 $k$-代数 $R$ 给出映射 $F_R\colon X(R)\to Y(R)$。这族映射构成[[natural-transformation|自然变换]]，当且仅当对每个 $k$-代数同态 $\varphi\colon R\to S$，下图都交换。

![横向沿 φ 作环变换，纵向把 X 的点送到 Y 的点。](#fig-3)
*从同一个 $R$-点出发，先用 $F_R$ 再作环变换，与先作环变换再用 $F_S$，得到的是 $Y$ 的同一个 $S$-点。*

设 $F$ 是这样的自然变换。记 $T_i$ 在 $A$ 中的类为 $\bar T_i$，则恒等同态 $\mathrm{id}_A$ 对应的 $A$-点是
$$
\xi=(\bar T_1,\ldots,\bar T_n).
$$
称 $\xi$ 为**泛解**，因为任给 $r\in X(R)$，沿 $u_r\colon A\to R$ 作环变换就把 $\xi$ 送到 $r$。把上图中的 $R\to S$ 换成 $u_r\colon A\to R$，从 $\xi$ 出发，沿两条路径都能求得 $F_R(r)$。

![从泛解 ξ 出发，沿上边送到 r，再沿右边得到 F_R(r)。沿左边先得到 F_A(ξ)，再沿下边作环变换，得到同一个点。](#fig-7)
*由 $F_R(r)=Y(u_r)(F_A(\xi))$ 可见，知道泛解的像 $F_A(\xi)$ 就能确定整个自然变换。*

反过来，任取 $y\in Y(A)$，令 $F_R(r)=Y(u_r)(y)$。由 $u_{X(\varphi)(r)}=\varphi\circ u_r$ 可知这族映射构成自然变换。又因 $u_\xi=\mathrm{id}_A$，有 $F_A(\xi)=y$。把 $F$ 送到 $F_A(\xi)$，就得到了 [[yoneda-lemma|Yoneda 引理]]中的双射
$$
\operatorname{Nat}(X,Y)\cong Y(A).
$$
若 $Y$ 由 $B$ 表示，$y$ 就对应于同态 $h\colon B\to A$，而 $F_R(r)$ 对应于复合 $u_r\circ h$。这时上式化为
$$
\operatorname{Nat}(X,Y)\cong\operatorname{Hom}_k(B,A).
$$

**测试环的极限.** 解函子 $X$ 由 $A$ 表示，因而保持极限。特别地，测试环的直积和纤维积分别给出解集的直积和纤维积。例如，取 $k=\mathbb Z$。若正整数 $m,n$ 互素，中国剩余定理给出
$$
X(\mathbb Z/mn)\cong X(\mathbb Z/m)\times X(\mathbb Z/n).
$$

## 关联

**环变换与基变换.** 沿 $k$-代数同态 $R\to S$ 作环变换时，基环 $k$ 和函子 $X$ 都不变，变的是测试环。若沿 $\lambda\colon k\to k'$ 作[[base-change-schemes|基变换]]，则从代数 $k$-函子 $X$ 得到代数 $k'$-函子 $X_{k'}$。给定 $k'$-代数 $(S,\gamma)$，沿 $k\xrightarrow{\lambda} k'\xrightarrow{\gamma} S$ 把 $S$ 看作 $k$-代数，便有
$$
X_{k'}(S,\gamma)=X(S,\gamma\circ\lambda).
$$
若 $X=\operatorname{Spec} A$，基变换由下图给出。

![基环同态在谱上诱导反向的态射。沿这条态射拉回 X，所得仿射概形的坐标环为张量积。](#fig-4)
*这是拉回方块。左上角是 $X_{k'}$，其坐标环 $A\otimes_k k'$ 由 $A$ 沿 $k\to k'$ 作纯量扩张得到。*

回到引言中的方程 $T^2=1$，令 $X$ 为它的解函子。沿 $\lambda\colon\mathbb Z\to\mathbb Z/8$ 作基变换后，$X_{\mathbb Z/8}(\mathbb Z/8)$ 包含模 $8$ 的全部四个解。沿同一个 $\lambda$ 作环变换，映射 $X(\lambda)$ 的像却只有 $\bar1$ 和 $\bar7$。

**生象交换环.** 设 $A$ 是生象交换 $k$-代数，$X=\operatorname{Spec}A$ 是相应的仿射导出概形。$X$ 的 $R$-点组成映射生象。沿生象交换 $k$-代数同态 $\varphi\colon R\to S$ 作环变换，仍然是把 $A\to R$ 与 $\varphi$ 复合。
$$
\operatorname{Map}_{\mathsf{CAlg}^{\mathrm{an}}_k}(A,R)
\xrightarrow{\ \varphi\circ(-)\ }
\operatorname{Map}_{\mathsf{CAlg}^{\mathrm{an}}_k}(A,S).
$$
这也给出点之间的路径及更高同伦在环变换下的像。

# change of rings

Let $\varphi\colon R\to S$ be a map of commutative rings. For a polynomial equation with integer coefficients, applying $\varphi$ to each coordinate of a solution over $R$ gives a solution over $S$. The resulting map between solution sets is called **change of rings** along $\varphi$.

For example, fix the equation $T^2=1$ and let $X(R)$ denote its set of solutions as the ring $R$ varies. If an integer $r$ solves the equation, its residue class $\bar r$ modulo $8$ does too, since squaring commutes with reduction.
$$
\bar r^2=\overline{r^2}=\bar1.
$$
This gives a map $X(\mathbb Z)\to X(\mathbb Z/8)$. Does every solution modulo $8$ arise this way? The class $\bar3$ does not. We have $3^2=9\equiv1\pmod8$, but the only integer solutions are $1$ and $-1$.

## Definition

Fix a commutative ring $k$. All rings here have an identity, and ring maps preserve it. An [[algebraic-functor|algebraic $k$-functor]] $X\colon\mathsf{CAlg}_k\to\mathsf{Set}$ is a covariant functor from commutative $k$-algebras to sets. For a $k$-algebra $R$, the elements of $X(R)$ are the [[r-point|$R$-points]] of $X$. Given a $k$-algebra map $\varphi\colon R\to S$, **change of rings** along $\varphi$ is the map
$$
X(\varphi)\colon X(R)\longrightarrow X(S)
$$
from $R$-points to $S$-points.

For example, fix polynomials $f_1,\ldots,f_m\in k[T_1,\ldots,T_n]$ and let $X$ be the [[solution-functor|solution functor]] of $f_1=\cdots=f_m=0$. The $R$-points of $X$ are the solutions over $R$. Applying $\varphi$ to each coordinate gives a map $\varphi^{\times n}\colon R^n\to S^n$. Restricting it to solutions gives
$$
X(\varphi)(r_1,\ldots,r_n)
=(\varphi(r_1),\ldots,\varphi(r_n)).
$$

Why require a $k$-algebra map when the coefficients lie in $k$? Let $\alpha\colon k\to R$ and $\beta\colon k\to S$ be the structure maps. A ring map $\varphi$ is a $k$-algebra map precisely when the triangle below commutes, i.e. when $\varphi\circ\alpha=\beta$. Each coefficient has the same image in $S$ whether we send it there via $R$ or directly.

Using $\alpha$ and $\beta$ to interpret the coefficients of $f_j$ in $R$ and $S$ gives evaluation maps $f_{j,R}\colon R^n\to R$ and $f_{j,S}\colon S^n\to S$. Since $\varphi$ also preserves addition and multiplication, the square above the triangle commutes as well.

![The triangle compares the two ways to send a coefficient to S. In the square, evaluating in R and then applying φ agrees with applying φ coordinate by coordinate and then evaluating in S.](#fig-5)
*The square is a diagram of sets, with evaluation maps on the vertical sides. If $r\in X(R)$, then $f_{j,S}(\varphi^{\times n}(r))=\varphi(f_{j,R}(r))=0$ for every $j$, so $\varphi^{\times n}(r)$ is again a solution.*

An arbitrary ring map can change the coefficients. Take $k=R=S=\mathbb C$ with both structure maps the identity. Complex conjugation sends the solution $\mathrm i$ of $T=\mathrm i$ to $-\mathrm i$ and changes the coefficient on the right as well. The resulting point solves $T=-\mathrm i$ and no longer solves the original equation.

## Examples

**Reducing integer solutions.** Return to the solution functor $X$ of $T^2=1$. Of the four solutions modulo $8$, only $\bar1$ and $\bar7$ come from integer solutions. Modulo $2$, the two integer solutions have the same image.

![The two integer solutions in the middle agree modulo two. Modulo eight they yield 1 and 7. Neither 3 nor 5 comes from an integer solution.](#fig-6)
*The map on solutions induced by reduction modulo $2$ is not injective. The one induced by reduction modulo $8$ is not surjective.*

**Solutions over the dual numbers.** Over any field $K$, the equations $T=0$ and $T^2=0$ have only the zero solution. Their solution sets differ over the ring of [[dual-numbers|dual numbers]] $D=K[\varepsilon]/(\varepsilon^2)$. For $a,b\in K$ we have
$$
(a+b\varepsilon)^2=a^2+2ab\varepsilon.
$$
This vanishes precisely when $a=0$, so the solutions of $T^2=0$ over $D$ are the elements $b\varepsilon$. Write $L$ and $Q$ for the solution functors of $T=0$ and $T^2=0$, respectively. Consider the inclusion of constants $i\colon K\hookrightarrow D$ and the reduction map $\rho\colon D\to K$ given by $\rho(a+b\varepsilon)=a$.

![In the top row the linear equation has only the zero solution in either ring. In the bottom row the quadratic equation has only the zero solution over K, while every bε is a solution over D.](#fig-1)
*The image of $Q(i)$ consists only of zero, while $Q(\rho)$ sends every $b\varepsilon$ to zero.*

If we start with a solution over $K$, include it in $D$ and reduce it back to $K$, we recover the original solution because $\rho\circ i=\mathrm{id}_K$. If we start with a solution $b\varepsilon$ of $T^2=0$ over $D$, reduction followed by inclusion always gives zero.

## Properties

**Composition.** In each case, changing rings twice amounts to changing rings once along the composite. For any algebraic $k$-functor $X$ and $k$-algebra maps $R\xrightarrow{\varphi}S\xrightarrow{\psi}T$, functoriality gives
$$
\begin{aligned}
X(\mathrm{id}_R)&=\mathrm{id}_{X(R)},\\
X(\psi\circ\varphi)&=X(\psi)\circ X(\varphi).
\end{aligned}
$$

**The coordinate ring.** Return to the solution functor $X$ of $f_1=\cdots=f_m=0$. Imposing these equations as relations gives the coordinate ring
$$
A=k[T_1,\ldots,T_n]/(f_1,\ldots,f_m).
$$
Choosing an image $r_i\in R$ for each $T_i$ determines a $k$-algebra map from the polynomial ring to $R$. It factors through $A$ if and only if each $f_j$ maps to zero. Thus giving a solution $r=(r_1,\ldots,r_n)\in X(R)$ is equivalent to giving a $k$-algebra map $u_r\colon A\to R$. Write $\operatorname{Hom}_k(A,R)$ for the set of these maps.

![The vertical maps identify solutions with algebra maps. The bottom arrow composes a map from A to R with the map from R to S.](#fig-2)
*Both vertical maps are bijections. Starting at $r\in X(R)$, the two paths give $u_{X(\varphi)(r)}$ and $\varphi\circ u_r$. These maps agree because both send the class of each $T_i$ to $\varphi(r_i)$.*

Thus change of rings acts by postcomposition with $\varphi$, and the ring $A$ represents the solution functor.

**Naturality.** Keep the solution functor $X$ above and let $Y$ be any algebraic $k$-functor. Suppose we have a map $F_R\colon X(R)\to Y(R)$ for each $k$-algebra $R$. These maps form a [[natural-transformation|natural transformation]] if and only if the following square commutes for every $k$-algebra map $\varphi\colon R\to S$.

![The horizontal maps change the test ring. The vertical maps take points of X to points of Y.](#fig-3)
*Starting at an $R$-point of $X$, we obtain the same $S$-point of $Y$ whether we apply $F_R$ before changing rings or $F_S$ afterwards.*

Let $F$ be such a natural transformation. Write $\bar T_i$ for the class of $T_i$ in $A$. The $A$-point of $X$ corresponding to $\mathrm{id}_A$ is
$$
\xi=(\bar T_1,\ldots,\bar T_n).
$$
We call $\xi$ the **universal solution** because for every $r\in X(R)$, change of rings along $u_r\colon A\to R$ takes $\xi$ to $r$. In the preceding square, replace $R\to S$ by $u_r\colon A\to R$ and follow the two paths from $\xi$.

![The top and right sides take ξ to r and then to F_R(r). The left and bottom sides take ξ to F_A(ξ) and then to the same point by change of rings along u_r.](#fig-7)
*Since $F_R(r)=Y(u_r)(F_A(\xi))$, the image of the universal solution determines the entire natural transformation.*

Conversely, given any $y\in Y(A)$, set $F_R(r)=Y(u_r)(y)$. The identity $u_{X(\varphi)(r)}=\varphi\circ u_r$ makes this family natural, and $u_\xi=\mathrm{id}_A$ gives $F_A(\xi)=y$. Sending $F$ to $F_A(\xi)$ thus gives the bijection in the [[yoneda-lemma|Yoneda lemma]]
$$
\operatorname{Nat}(X,Y)\cong Y(A).
$$
If $B$ represents $Y$, the point $y$ corresponds to a map $h\colon B\to A$, and $F_R(r)$ corresponds to $u_r\circ h$. In this case the bijection reads
$$
\operatorname{Nat}(X,Y)\cong\operatorname{Hom}_k(B,A).
$$

**Limits of test rings.** Since $X$ is represented by $A$, it preserves limits. Thus products and fiber products of test rings give products and fiber products of solution sets. For instance, take $k=\mathbb Z$. For coprime positive integers $m,n$, the Chinese remainder theorem gives
$$
X(\mathbb Z/mn)\cong X(\mathbb Z/m)\times X(\mathbb Z/n).
$$

## Connections

**Change of rings and base change.** Changing rings along a $k$-algebra map $R\to S$ keeps $k$ and $X$ fixed and changes the test ring. [[base-change-schemes|Base change]] along $\lambda\colon k\to k'$ takes an algebraic $k$-functor $X$ to an algebraic $k'$-functor $X_{k'}$. Given a $k'$-algebra $(S,\gamma)$, view $S$ as a $k$-algebra via $k\xrightarrow{\lambda}k'\xrightarrow{\gamma}S$. Then
$$
X_{k'}(S,\gamma)=X(S,\gamma\circ\lambda).
$$
For $X=\operatorname{Spec} A$, the following square gives the base change.

![Pulling back X along the map on spectra induced by the change of base gives the spectrum of the tensor product.](#fig-4)
*The square is a pullback. The coordinate ring of $X_{k'}$ at the top left is $A\otimes_k k'$, obtained from $A$ by extension of scalars along $k\to k'$.*

Return to the solution functor $X$ of $T^2=1$ and take $\lambda\colon\mathbb Z\to\mathbb Z/8$. After base change, $X_{\mathbb Z/8}(\mathbb Z/8)$ contains all four solutions modulo $8$. Changing rings along the same map $\lambda$ gives a map $X(\lambda)$ whose image consists only of $\bar1$ and $\bar7$.

**Animated commutative rings.** Let $A$ be an animated commutative $k$-algebra and $X=\operatorname{Spec}A$ the corresponding derived affine scheme. The $R$-points of $X$ form a mapping anima. Change of rings along a map $\varphi\colon R\to S$ of animated commutative $k$-algebras still acts by postcomposition.
$$
\operatorname{Map}_{\mathsf{CAlg}^{\mathrm{an}}_k}(A,R)
\xrightarrow{\ \varphi\circ(-)\ }
\operatorname{Map}_{\mathsf{CAlg}^{\mathrm{an}}_k}(A,S).
$$
The map also transports paths between points and all higher homotopies.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=4.2em,row sep=3.5em]
L(K)=\{0\}\arrow[r,bend left=14,"L(i)"] & L(D)=\{0\}\arrow[l,bend left=14,"L(\rho)"]\\
Q(K)=\{0\}\arrow[r,bend left=14,"Q(i)"] & Q(D)=K\varepsilon\arrow[l,bend left=14,"Q(\rho)"]
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.5em,row sep=2.8em]
X(R)\arrow[r,"X(\varphi)"]\arrow[d,"{r\mapsto u_r}"',teal!65!black] & X(S)\arrow[d,"{s\mapsto u_s}",teal!65!black]\\
\operatorname{Hom}_k(A,R)\arrow[r,"{\varphi\circ(-)}"'] & \operatorname{Hom}_k(A,S)
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=4em,row sep=2.5em]
X(R)\arrow[r,"X(\varphi)"] \arrow[d,"F_R"',teal!65!black] & X(S)\arrow[d,"F_S",teal!65!black]\\
Y(R)\arrow[r,"Y(\varphi)"'] & Y(S)
\end{tikzcd}
```

```tikz fig-4
\begin{tikzcd}[row sep=2.4em,column sep=2.6em]
\operatorname{Spec}(A\otimes_k k')\arrow[r,"\mathrm{pr}_1"] \arrow[d,"\mathrm{pr}_2"']\arrow[dr,phantom,"\lrcorner",very near start] & X\arrow[d]\\
\operatorname{Spec} k'\arrow[r] & \operatorname{Spec} k
\end{tikzcd}
```

```tikz fig-5
\begin{tikzcd}[column sep=2.45em,row sep=2.25em]
R^n\arrow[rr,"{\varphi^{\times n}}"]\arrow[d,"{f_{j,R}}"'] && S^n\arrow[d,"{f_{j,S}}"] \\
R\arrow[rr,"\varphi",teal!70!black]&& S\\
& k\arrow[ul,"\alpha"]\arrow[ur,"\beta"']&
\end{tikzcd}
```

```tikz fig-6
\begin{tikzpicture}[scale=0.95]
\node at (-2.35,1.65) {$X(\mathbb F_2)$};
\node at (0,1.65) {$X(\mathbb Z)$};
\node at (2.35,1.65) {$X(\mathbb Z/8)$};
\node (l) at (-2.35,0) {$\bar 1$};
\node (u) at (0,1) {$1$};
\node (v) at (0,-1) {$-1$};
\node (a) at (2.35,1) {$\bar 1$};
\node[red!67!black] at (2.35,0.34) {$\bar 3$};
\node[red!67!black] at (2.35,-0.34) {$\bar 5$};
\node (b) at (2.35,-1) {$\bar 7$};
\draw[-stealth,teal!70!black] (u)--(l);
\draw[-stealth,teal!70!black] (v)--(l);
\draw[-stealth,teal!70!black] (u)--(a);
\draw[-stealth,teal!70!black] (v)--(b);
\end{tikzpicture}
```

```tikz fig-7
\begin{tikzcd}[column sep=4.2em,row sep=2.8em]
\xi \arrow[r,mapsto,"X(u_r)"]\arrow[d,mapsto,"F_A"',teal!70!black] & r\arrow[d,mapsto,"F_R",teal!70!black]\\
F_A(\xi)\arrow[r,mapsto,"Y(u_r)"']& F_R(r)
\end{tikzcd}
```

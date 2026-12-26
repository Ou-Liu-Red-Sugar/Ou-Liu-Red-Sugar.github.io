+++
order = 16
catalog_order = 22
related = ["algebraic-functor", "r-point", "natural-transformation", "extension-of-scalars", "base-change-schemes"]
glossary = ["I:change of rings"]

[[references]]
author = "The Stacks Project Authors"
title = "Yoneda lemma"
url = "https://stacks.math.columbia.edu/tag/001P"
lang = "en"
locators = [{ locator = "Lemma 4.3.5 (Tag 001P)" }]
+++

# 环变换

若整数 $r$ 满足 $r^2=1$，把 $r$ 模 $8$ 约化，就得到同一方程在 $\mathbb Z/8$ 中的解。因为取余与乘法相容，$\bar r^2=\overline{r^2}=\bar1$。

这里取余用的是环同态 $\mathbb Z\to\mathbb Z/8$。一般地，沿环同态 $\varphi\colon R\to S$ 作**环变换**，就是把 $r\in R$ 送到 $\varphi(r)\in S$。要把这个办法用到多项式方程组的解上，还得说明系数如何从 $R$ 映到 $S$。

## 定义

固定交换环 $k$ 和多项式 $f_1,\ldots,f_m\in k[T_1,\ldots,T_n]$。对每个交换 $k$-代数 $R$，记方程组在 $R$ 中的解集为
$$
X(R)=\{r\in R^n\mid f_j(r)=0\ \ (1\le j\le m)\}.
$$
给定 $k$-代数同态 $\varphi\colon R\to S$，沿 $\varphi$ 作**环变换**，是指解集之间的映射
$$
\begin{aligned}
X(\varphi)\colon X(R)&\longrightarrow X(S),\\
(r_1,\ldots,r_n)&\longmapsto
(\varphi(r_1),\ldots,\varphi(r_n)).
\end{aligned}
$$

## 例子

**整数解的约化.** 取 $k=\mathbb Z$。方程 $T^2=1$ 有两个整数解 $1,-1$。不同的整数解会不会给出同一个余数？模 $2$ 时，两者都变成 $\bar1$，所以 $X(\mathbb Z)\to X(\mathbb F_2)$ 不是单射。

反过来，每个模 $8$ 的解都来自整数解吗？逐一平方可得
$$
X(\mathbb Z/8)=\{\bar1,\bar3,\bar5,\bar7\}.
$$
整数解只给出 $\bar1$ 和 $\bar7$，所以这次映射不是满射。

**对偶数环上的解.** 方程 $T=0$ 和 $T^2=0$ 在任何域 $K$ 上都只有零解。把测试环改成[[dual-numbers|对偶数环]] $D=K[\varepsilon]/(\varepsilon^2)$，便能区分这两个方程。事实上，对 $a,b\in K$ 有
$$
(a+b\varepsilon)^2=a^2+2ab\varepsilon.
$$
这恰在 $a=0$ 时为零。记两个方程的解函子分别为 $L$ 和 $Q$，考察常数嵌入 $i\colon K\hookrightarrow D$ 和约化 $\rho\colon D\to K$，其中 $\rho(\varepsilon)=0$。

![上排的一次方程在两个环中都只有零解。下排的二次方程在对偶数环中还多出所有非零的平方零元。](#fig-1)
*$Q(i)$ 的像只有零，$Q(\rho)$ 把每个 $b\varepsilon$ 都送到零。*

两个环同态的复合 $\rho\circ i$ 是恒等映射，反方向的复合 $i\circ\rho$ 却让 $Q(D)$ 中的所有解都变成了零。

## 性质

**多项式求值.** 为什么逐坐标应用 $\varphi$ 后仍然得到解？因为 $\varphi$ 保持加法、乘法，又将每个系数在 $R$ 中的像送到它在 $S$ 中的像，所以
$$
f_j(\varphi(r_1),\ldots,\varphi(r_n))
=\varphi(f_j(r_1,\ldots,r_n)).
$$
若 $r$ 是解，右边就是零。

若只要求 $\varphi$ 是环同态，系数可能改变。例如取 $k=\mathbb F_{p^2}$，$a\in k\setminus\mathbb F_p$。Frobenius 同态 $k\to k$ 把 $T-a=0$ 的解 $a$ 送到 $a^p\ne a$。此时得到的是 $T-a^p=0$ 的解。

**解函子.** 对可复合的 $k$-代数同态 $\varphi\colon R\to S$ 和 $\psi\colon S\to T$，逐坐标计算可得
$$
\begin{aligned}
X(\mathrm{id}_R)&=\mathrm{id}_{X(R)},\\
X(\psi\circ\varphi)&=X(\psi)\circ X(\varphi).
\end{aligned}
$$
这样得到从交换 $k$-代数到集合的共变函子，称为这组方程的[[solution-functor|解函子]]。解 $r\in X(R)$ 也称为 $X$ 的 [[r-point|$R$-点]]。

**坐标环.** 令
$$
A=k[T_1,\ldots,T_n]/(f_1,\ldots,f_m).
$$
把 $T_i$ 的类送到 $r_i$，就得到 $k$-代数同态 $u_r\colon A\to R$。反过来，从这样的同态可以读出解的每个坐标。记 $\operatorname{Hom}_k$ 为 $k$-代数同态集。

![两条竖箭头把解送到相应的代数同态。下方箭头把从 A 到 R 的同态与从 R 到 S 的同态复合。](#fig-2)
*两个竖箭头都是双射。给定 $r\in X(R)$，沿两条路径得到的同态 $u_{X(\varphi)(r)}$ 和 $\varphi\circ u_r$ 都把 $T_i$ 的类送到 $\varphi(r_i)$，所以它们相等。*

可见，沿 $\varphi$ 作环变换只需把 $u_r$ 与 $\varphi$ 复合。这也说明解函子由 $A$ 表示。

**自然性.** 设另一组方程的解函子为 $Y$，坐标环为 $B$。对每个 $R$ 给出映射 $F_R\colon X(R)\to Y(R)$。这族映射是[[natural-transformation|自然变换]]，当且仅当对每个 $k$-代数同态 $\varphi\colon R\to S$，下图交换。

![横向改变测试环，纵向把第一组方程的解送到第二组方程的解。](#fig-3)
*先用 $F_R$ 再作环变换，应与先作环变换再用 $F_S$ 得到同一个 $S$-点。*

有了这个条件，只需知道一个点的像，就能确定所有 $F_R$。取 $X(A)$ 中对应于 $\mathrm{id}_A$ 的点 $\xi$，则 $F_A(\xi)\in Y(A)$ 对应于同态 $h\colon B\to A$。由于 $X(u_r)(\xi)=r$，对 $u_r\colon A\to R$ 用上图便得到
$$
F_R(r)=Y(u_r)(F_A(\xi))
\quad\longleftrightarrow\quad
u_r\circ h.
$$
反过来，任给 $h$，复合的结合律保证这样定义的 $F_R$ 满足自然性。这就是 [[yoneda-lemma|Yoneda 引理]]在这里给出的对应。
$$
\operatorname{Nat}(X,Y)\cong\operatorname{Hom}_k(B,A).
$$

**测试环的极限.** 由于可表函子保持极限，环的直积和纤维积分别给出解集的直积和纤维积。例如取 $k=\mathbb Z$。若正整数 $m,n$ 互素，中国剩余定理给出
$$
X(\mathbb Z/mn)\cong X(\mathbb Z/m)\times X(\mathbb Z/n).
$$

## 关联

**环变换与基变换.** 沿 $R\to S$ 作环变换时，底环 $k$ 和函子 $X$ 都不变。沿 $k\to k'$ 作[[base-change-schemes|基变换]]，则得到 $k'$ 上的函子 $X_{k'}$。当 $X=\operatorname{Spec} A$ 时，基变换由下图给出。

![底环同态在谱上诱导反向的态射。沿这条态射拉回 X，所得仿射概形的坐标环为张量积。](#fig-4)
*这是拉回方块。左上角是 $X_{k'}$。它的坐标环由 $A$ 沿 $k\to k'$ 作纯量扩张得到。*

对 $k'$-代数 $S$，只要在右边沿 $k\to k'$ 把 $S$ 看作 $k$-代数，就有
$$
X_{k'}(S)\cong X(S).
$$
例如取 $k=\mathbb Z$，$k'=\mathbb Z/8$。方程 $T^2=1$ 经基变换后在 $k'$ 中有四个解，而开头从整数解出发的映射只给出了其中两个。

**生象交换环.** 对生象交换 $k$-代数 $A$，仿射导出概形的 $R$-点组成映射生象。沿生象 $k$-代数同态 $\varphi\colon R\to S$ 作环变换，仍然用复合给出。
$$
\operatorname{Map}_{\mathsf{CAlg}^{\mathrm{an}}_k}(A,R)
\xrightarrow{\ \varphi\circ(-)\ }
\operatorname{Map}_{\mathsf{CAlg}^{\mathrm{an}}_k}(A,S).
$$
这也给出点之间的路径及更高同伦在环变换下的像。

# change of rings

An integer solution $r$ of $r^2=1$ gives a solution of the same equation in $\mathbb Z/8$. Indeed, reduction modulo $8$ preserves multiplication, so $\bar r^2=\overline{r^2}=\bar1$.

Reduction here is the ring map $\mathbb Z\to\mathbb Z/8$. More generally, **change of rings** along a ring map $\varphi\colon R\to S$ sends $r\in R$ to $\varphi(r)\in S$. To apply this operation to solutions of polynomial equations we must also account for the coefficients.

## Definition

Fix a commutative ring $k$ and polynomials $f_1,\ldots,f_m\in k[T_1,\ldots,T_n]$. For each commutative $k$-algebra $R$ write
$$
X(R)=\{r\in R^n\mid f_j(r)=0\ \ (1\le j\le m)\}.
$$
Given a $k$-algebra map $\varphi\colon R\to S$, **change of rings** along $\varphi$ is the map of solution sets
$$
\begin{aligned}
X(\varphi)\colon X(R)&\longrightarrow X(S),\\
(r_1,\ldots,r_n)&\longmapsto
(\varphi(r_1),\ldots,\varphi(r_n)).
\end{aligned}
$$

## Examples

**Reducing integer solutions.** Take $k=\mathbb Z$. The equation $T^2=1$ has two integer solutions, $1$ and $-1$. Can different solutions give the same residue? Both reduce to $\bar1$ modulo $2$, so $X(\mathbb Z)\to X(\mathbb F_2)$ is not injective.

Conversely, does every solution modulo $8$ come from an integer solution? Squaring the residue classes gives
$$
X(\mathbb Z/8)=\{\bar1,\bar3,\bar5,\bar7\}.
$$
Only $\bar1$ and $\bar7$ come from integer solutions, so this map is not surjective.

**Solutions over the dual numbers.** The equations $T=0$ and $T^2=0$ have only the zero solution over any field $K$. The [[dual-numbers|dual numbers]] $D=K[\varepsilon]/(\varepsilon^2)$ distinguish them. For $a,b\in K$ we have
$$
(a+b\varepsilon)^2=a^2+2ab\varepsilon.
$$
This vanishes exactly when $a=0$. Write $L$ and $Q$ for the respective solution functors. Consider the inclusion of constants $i\colon K\hookrightarrow D$ and reduction $\rho\colon D\to K$ with $\rho(\varepsilon)=0$.

![In the top row the linear equation has only zero as a solution in both rings. In the bottom row the quadratic equation also admits nonzero square-zero elements in the dual numbers.](#fig-1)
*The image of $Q(i)$ consists only of zero, while $Q(\rho)$ sends every $b\varepsilon$ to zero.*

The composite $\rho\circ i$ is the identity, whereas the opposite composite $i\circ\rho$ sends every solution in $Q(D)$ to zero.

## Properties

**Polynomial evaluation.** Why does applying $\varphi$ to the coordinates preserve solutions? The map preserves addition and multiplication and sends the image of each coefficient in $R$ to its image in $S$. Thus
$$
f_j(\varphi(r_1),\ldots,\varphi(r_n))
=\varphi(f_j(r_1,\ldots,r_n)).
$$
If $r$ is a solution, the right side vanishes.

An arbitrary ring map may change the coefficients. Take $k=\mathbb F_{p^2}$ and $a\in k\setminus\mathbb F_p$. The Frobenius map $k\to k$ sends the solution $a$ of $T-a=0$ to $a^p\ne a$, a solution of $T-a^p=0$.

**The solution functor.** For composable $k$-algebra maps $\varphi\colon R\to S$ and $\psi\colon S\to T$, the coordinatewise rule gives
$$
\begin{aligned}
X(\mathrm{id}_R)&=\mathrm{id}_{X(R)},\\
X(\psi\circ\varphi)&=X(\psi)\circ X(\varphi).
\end{aligned}
$$
This defines a covariant functor from commutative $k$-algebras to sets, the [[solution-functor|solution functor]] of the equations. A solution $r\in X(R)$ is also called an [[r-point|$R$-point]] of $X$.

**The coordinate ring.** Put
$$
A=k[T_1,\ldots,T_n]/(f_1,\ldots,f_m).
$$
Sending the class of $T_i$ to $r_i$ defines a $k$-algebra map $u_r\colon A\to R$. Conversely, the images of these classes recover all the coordinates of a solution. Write $\operatorname{Hom}_k$ for the set of $k$-algebra maps.

![The vertical maps identify solutions with algebra maps. The bottom arrow composes a map from A to R with the map from R to S.](#fig-2)
*The vertical maps are bijections. For $r\in X(R)$, the two resulting algebra maps agree because both send the class of each $T_i$ to $\varphi(r_i)$.*

Thus change of rings acts by postcomposition with $\varphi$, and the ring $A$ represents the solution functor.

**Naturality.** Let $Y$ be another solution functor with coordinate ring $B$. Suppose we have maps $F_R\colon X(R)\to Y(R)$ for all $R$. They form a [[natural-transformation|natural transformation]] if and only if the following square commutes for every $k$-algebra map $\varphi\colon R\to S$.

![The horizontal maps change the test ring. The vertical maps take solutions of the first system to solutions of the second.](#fig-3)
*Applying $F_R$ before changing rings must give the same $S$-point as applying $F_S$ afterwards.*

A single value now determines all the maps $F_R$. Let $\xi\in X(A)$ correspond to $\mathrm{id}_A$. Its image $F_A(\xi)\in Y(A)$ corresponds to a map $h\colon B\to A$. Since $X(u_r)(\xi)=r$, applying the square to $u_r\colon A\to R$ gives
$$
F_R(r)=Y(u_r)(F_A(\xi))
\quad\longleftrightarrow\quad
u_r\circ h.
$$
Conversely, for any $h$, associativity of composition makes this rule natural. This is the [[yoneda-lemma|Yoneda lemma]] in this setting.
$$
\operatorname{Nat}(X,Y)\cong\operatorname{Hom}_k(B,A).
$$

**Limits of test rings.** A representable functor preserves limits, so products and fiber products of test rings give products and fiber products of solution sets. For instance, take $k=\mathbb Z$. For coprime positive integers $m,n$, the Chinese remainder theorem gives
$$
X(\mathbb Z/mn)\cong X(\mathbb Z/m)\times X(\mathbb Z/n).
$$

## Connections

**Change of rings and base change.** Changing the test ring along $R\to S$ keeps $k$ and $X$ fixed. [[base-change-schemes|Base change]] along $k\to k'$ gives a functor $X_{k'}$ over $k'$. For $X=\operatorname{Spec} A$ the square is as follows.

![Pulling back X along the map on spectra induced by the change of base gives the spectrum of the tensor product.](#fig-4)
*This square is cartesian. At the top left is $X_{k'}$. Its coordinate ring is obtained by extension of scalars from $k$ to $k'$.*

For a $k'$-algebra $S$, we have the following identification, where on the right $S$ is viewed as a $k$-algebra via $k\to k'$.
$$
X_{k'}(S)\cong X(S).
$$
For $k=\mathbb Z$ and $k'=\mathbb Z/8$, the base change of $T^2=1$ has four $k'$-points. The map from integer solutions at the beginning gives only two of them.

**Animated commutative rings.** For an animated commutative $k$-algebra $A$, the $R$-points of the derived affine scheme form a mapping anima. Change of rings along a map $\varphi\colon R\to S$ of animated $k$-algebras still acts by postcomposition.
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

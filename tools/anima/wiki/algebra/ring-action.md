+++
order = 35
catalog_order = 163
related = ["restriction-of-scalars", "extension-of-scalars", "tensor-product", "change-of-rings"]
glossary = ["I:ring action"]

[[references]]
author = "Jacob Lurie"
title = "Higher Algebra"
url = "https://www.math.ias.edu/~lurie/papers/HA.pdf#page=676"
lang = "en"
locators = [{ locator = "Corollary 4.7.1.40" }]
+++

# 环作用

设 $V$ 是域 $k$ 上的向量空间。要让多项式环 $k[t]$ 作用在 $V$ 上，同时保留原来的数乘，只需选定一个线性算子 $T$ 来表示 $t$ 的作用。为什么知道了 $t$ 的作用，任意多项式的作用就随之确定了？

多项式相加，对应算子相加。多项式相乘，对应算子复合。因此 $t^j$ 的作用是 $T^j$，多项式 $p$ 的作用就是 $p(T)$。反过来，任取 $T$ 都能这样定义作用。把每个多项式送到相应的算子，就得到 $k$-代数同态
$$
k[t]\longrightarrow\operatorname{End}_k(V),
\qquad p\longmapsto p(T).
$$

## 定义

设 $R$ 是[[symmetric-monoidal-category|对称幺半范畴]] $\mathcal C$ 中的含幺结合代数，$M\in\mathcal C$。假定 $M$ 的自同态对象 $E$ 存在，即对 $X\in\mathcal C$ 有自然等价
$$
\operatorname{Map}_{\mathcal C}(X,E)\simeq
\operatorname{Map}_{\mathcal C}(X\otimes M,M).
$$
取 $X=E$，恒等态射 $\mathrm{id}_E$ 对应于求值映射 $\mathrm{ev}\colon E\otimes M\to M$。复合使 $E$ 成为含幺结合代数。$R$ 在 $M$ 上的**左作用**是含幺结合代数态射
$$
\rho\colon R\longrightarrow E.
$$
于是 $\rho$ 给出的作用映射为
$$
R\otimes M\xrightarrow{\rho\otimes 1_M}
E\otimes M\xrightarrow{\mathrm{ev}} M.
$$
这样的作用赋予 $M$ 左 $R$-模结构，其中包括乘法和单位所需的同伦及其高阶相容数据。

## 例子

**经典环.** 取 Abel 群的经典范畴，幺半积取[[tensor-product|张量积]]。这时 $R$ 就是含幺环，$E=\operatorname{End}_{\mathbb Z}(M)$ 是自同态环。映射生象是静止的，作用的相容条件化为等式。记 $rm=\rho(r)(m)$，则对 $r,s\in R$ 和 $m,n\in M$ 有
$$
\begin{aligned}
r(m+n)&=rm+rn,\\
(r+s)m&=rm+sm,\\
(rs)m&=r(sm),\\
1_Rm&=m.
\end{aligned}
$$
第一式保证每个 $\rho(r)$ 都是群同态，后三式说明 $\rho$ 保持加法、乘法和幺元。因此这四条等式也足以给出左作用。若 $M\ne0$，让所有 $r$ 都按零映射作用，就能满足前三式，却不满足最后一式。

**对偶数环.** 回到开头的多项式环。取 $V=k^2$，令 $T(x,y)=(y,0)$。因为 $T^2=0$，对 $p(t)=a+bt+ct^2+\cdots$ 有
$$
p(T)(x,y)=(ax+by,ay).
$$
这个算子为零当且仅当 $a=b=0$。所以作用的核恰为 $(t^2)$，[[dual-numbers|对偶数环]] $k[t]/(t^2)$ 在 $V$ 上的作用是忠实的。另一方面，$T$ 把 $(1,0)$ 送到零，因而不可逆。这个作用就不能延拓到 $k[t,t^{-1}]$。

**环谱.** 在[[spectrum|谱]]范畴中，$E$ 是 $M$ 的自同态环谱，$\rho$ 是 $\mathbb E_1$-环谱态射。即使 $R$ 交换，$E$ 也未必交换。例如，取 $R$ 为[[sphere-spectrum|球谱]]，$M=R\oplus R$。令 $P$ 保留第一个分量并把第二个分量置零，令 $J$ 交换两个分量。对第一个分量，$JP$ 把它送到第二个分量，$PJ$ 却把它送到零。

## 性质

**交换的算子.** 对经典多项式环，如果有几个变元，就不能任意指定它们的作用了。设 $V$ 是 $k$-向量空间，令
$$
P=k[x_1,\dots,x_n],\qquad
R=P/(g_1,\dots,g_m).
$$
要让 $x_i$ 作用为 $T_i\in\operatorname{End}_k(V)$，首先要使 $x_ix_j$ 与 $x_jx_i$ 作用相同。因此须有 $T_iT_j=T_jT_i$。这时把各 $x_i$ 代换为 $T_i$，就得到图中的 $\rho$。

![多项式环经商映射到 R，虚线为待求的 R 作用。](#fig-1)
*虚线存在当且仅当每个 $g_j(T_1,\ldots,T_n)$ 都是零算子。由于商映射 $q$ 是满射，这时虚线唯一。*

**模同态.** 设 $M,N$ 是经典左 $R$-模。加法映射 $f\colon M\to N$ 是 $R$-线性的，当且仅当对每个 $r\in R$ 下图都交换。

![从 M 到 N 的两条横箭头都是 f，纵箭头分别是 r 在两个模上的作用。](#fig-2)
*从 $m$ 出发，两条路径分别得到 $f(rm)$ 和 $rf(m)$。*

满足这个条件的 $r$ 对加法、取负和乘法封闭，又包含 $1$，所以构成 $R$ 的含幺子环。对于上面的商代数，若 $f$ 已是 $k$-线性的，只需对每个 $x_i$ 的剩余类检验此图。经典左 $R$-模及其同态组成 [[abelian-category|Abel 范畴]]。

**零化子.** 对经典环 $R$，作用的核是双边理想
$$
\operatorname{Ann}_R(M)=\{r\in R\mid rM=0\}.
$$
称它为 $M$ 的零化子。作用忠实当且仅当这个理想为零。

## 关联

**右作用.** 右作用相当于反环 $R^{\mathrm{op}}$ 的左作用。对经典环，记 $\rho_r(m)=mr$，则
$$
\rho_s(\rho_r(m))=(mr)s=m(rs)=\rho_{rs}(m).
$$
这里复合的次序与左作用相反。

**纯量限制.** 设 $\varphi\colon R\to S$ 是交换环同态。将 $S$ 在 $M$ 上的作用 $\rho$ 与 $\varphi$ 复合，便得到[[restriction-of-scalars|纯量限制]]。在仿射概形上，这个操作对应于沿 $\operatorname{Spec}S\to\operatorname{Spec}R$ 对拟凝聚层作前推。

# ring action

Let $V$ be a vector space over a field $k$. To make $k[t]$ act on $V$ while retaining its scalar multiplication, we only need to choose a linear operator $T$ for the action of $t$. Why does this determine the action of every polynomial?

Addition of polynomials corresponds to addition of operators, and multiplication corresponds to composition. Thus $t^j$ acts by $T^j$ and $p$ acts by $p(T)$. Conversely, any $T$ defines such an action. Sending each polynomial to its operator gives a $k$-algebra map
$$
k[t]\longrightarrow\operatorname{End}_k(V),
\qquad p\longmapsto p(T).
$$

## Definition

Let $R$ be a unital associative algebra in a [[symmetric-monoidal-category|symmetric monoidal category]] $\mathcal C$ and let $M\in\mathcal C$. Assume that $M$ has an endomorphism object $E$, characterized by a natural equivalence for $X\in\mathcal C$,
$$
\operatorname{Map}_{\mathcal C}(X,E)\simeq
\operatorname{Map}_{\mathcal C}(X\otimes M,M).
$$
For $X=E$, the identity of $E$ corresponds to the evaluation map $\mathrm{ev}\colon E\otimes M\to M$. Composition makes $E$ a unital associative algebra. A **left action** of $R$ on $M$ is a map of unital associative algebras
$$
\rho\colon R\longrightarrow E.
$$
The action map associated to $\rho$ is the composite
$$
R\otimes M\xrightarrow{\rho\otimes 1_M}
E\otimes M\xrightarrow{\mathrm{ev}} M.
$$
The action gives $M$ a left $R$-module structure, including the homotopies for multiplication and the unit and all their higher coherences.

## Examples

**Classical rings.** In the classical category of abelian groups with its [[tensor-product|tensor product]], $R$ is a unital ring and $E=\operatorname{End}_{\mathbb Z}(M)$ is the endomorphism ring. Mapping animae are discrete, so the coherence conditions reduce to equalities. Writing $rm=\rho(r)(m)$, we have for $r,s\in R$ and $m,n\in M$
$$
\begin{aligned}
r(m+n)&=rm+rn,\\
(r+s)m&=rm+sm,\\
(rs)m&=r(sm),\\
1_Rm&=m.
\end{aligned}
$$
The first identity makes each $\rho(r)$ a group homomorphism. The remaining three say that $\rho$ preserves addition, multiplication and the unit. Thus the four identities also suffice to define an action. If $M\ne0$, letting every $r$ act by zero satisfies the first three but violates the last.

**Dual numbers.** Return to the polynomial ring, now with $V=k^2$ and $T(x,y)=(y,0)$. Since $T^2=0$, for $p(t)=a+bt+ct^2+\cdots$ we have
$$
p(T)(x,y)=(ax+by,ay).
$$
This operator vanishes precisely when $a=b=0$. Hence the kernel is $(t^2)$ and the [[dual-numbers|dual numbers]] $k[t]/(t^2)$ act faithfully on $V$. On the other hand, $T$ kills $(1,0)$ and cannot be invertible. Thus the $k[t]$-action does not extend to $k[t,t^{-1}]$.

**Ring spectra.** In the category of [[spectrum|spectra]], $E$ is the endomorphism ring spectrum of $M$, and $\rho$ is a map of $\mathbb E_1$-rings. Even if $R$ is commutative, $E$ need not be. For example, take the [[sphere-spectrum|sphere spectrum]] $R$ and put $M=R\oplus R$. Let $P$ retain the first summand and kill the second, and let $J$ interchange the summands. On the first summand $JP$ gives the inclusion into the second, whereas $PJ$ is zero.

## Properties

**Commuting operators.** For a classical polynomial ring in several variables we can no longer choose the operators independently. Let $V$ be a $k$-vector space and put
$$
P=k[x_1,\dots,x_n],\qquad
R=P/(g_1,\dots,g_m).
$$
For $x_i$ to act by $T_i\in\operatorname{End}_k(V)$, the products $x_ix_j$ and $x_jx_i$ must act alike. Thus $T_iT_j=T_jT_i$. With this condition, evaluating polynomials at the $T_i$ gives the map $\rho$ in the diagram.

![The polynomial ring maps onto R. The dashed arrow is the desired action of R.](#fig-1)
*The dashed map exists exactly when each $g_j(T_1,\ldots,T_n)$ vanishes. The surjection $q$ makes the factorization unique.*

**Module maps.** For classical left $R$-modules $M,N$, an additive map $f\colon M\to N$ is $R$-linear if and only if the following square commutes for every $r\in R$.

![Both horizontal arrows are f. The vertical arrows are the actions of r on the two modules.](#fig-2)
*Starting at $m$, the two paths give $f(rm)$ and $rf(m)$.*

The elements $r$ for which the square commutes are closed under addition, negation and multiplication and include $1$. They form a unital subring of $R$. For the quotient algebra above, if $f$ is already $k$-linear, it suffices to check the square on the classes of the $x_i$. Classical left $R$-modules and their maps form an [[abelian-category|abelian category]].

**Annihilator.** For a classical ring $R$ the kernel of the action is the two-sided ideal
$$
\operatorname{Ann}_R(M)=\{r\in R\mid rM=0\}.
$$
This is the annihilator of $M$. The action is faithful precisely when this ideal is zero.

## Connections

**Right actions.** A right action is a left action of the opposite ring $R^{\mathrm{op}}$. For a classical ring, write $\rho_r(m)=mr$. Then
$$
\rho_s(\rho_r(m))=(mr)s=m(rs)=\rho_{rs}(m).
$$
Composition occurs in the opposite order from that for a left action.

**Restriction of scalars.** For a map $\varphi\colon R\to S$ of commutative rings, composing an $S$-action $\rho$ on $M$ with $\varphi$ gives [[restriction-of-scalars|restriction of scalars]]. On affine schemes this corresponds to pushing quasi-coherent sheaves forward along $\operatorname{Spec}S\to\operatorname{Spec}R$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=4em, row sep=large]
P \arrow[r,"\rho"] \arrow[d,"q"',two heads] & \operatorname{End}_k(V)\\
R \arrow[ur,dashed,"\bar\rho"'] &
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=large,row sep=large]
M\arrow[r,"f"]\arrow[d,"\rho_M(r)"']&N\arrow[d,"\rho_N(r)"]\\
M\arrow[r,"f"']&N
\end{tikzcd}
```

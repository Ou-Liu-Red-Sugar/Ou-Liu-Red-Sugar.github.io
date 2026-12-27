+++
order = 35
catalog_order = 163
related = ["restriction-of-scalars", "extension-of-scalars", "tensor-product", "change-of-rings"]
glossary = ["I:ring action"]
keywords = ["环的作用", "左作用", "右作用", "左模结构", "零化子", "left module structure", "annihilator"]
passages = [
  { url = "/notes/basic-concepts-on-higher-algebra/#def-left-modules", order = 33 },
]

[[sources]]
collection = "notes"
url = "/zh/notes/basic-concepts-on-higher-algebra/#def-left-modules"
url_en = "/en/notes/basic-concepts-on-higher-algebra/#def-left-modules"
zh = "高阶代数的基本概念 · 左模"
en = "Basic Concepts in Higher Algebra · Left modules"

[[references]]
author = "Jacob Lurie"
title = "Higher Algebra"
url = "https://www.math.ias.edu/~lurie/papers/HA.pdf"
lang = "en"
locators = [{ page = 507, locator = "Definition 4.2.1.13 and Example 4.2.1.16" }, { page = 676, locator = "Corollaries 4.7.1.40–41" }]
+++

# 环作用

向量空间里的数乘就是**环作用**的例子。设 $V$ 是域 $k$ 上的向量空间。若要让多项式环 $k[t]$ 也作用在 $V$ 上，同时保留原来的数乘，还须指定什么？

假设已有这样的作用，记 $T(v)=t\cdot v$。和其他环元素一样，$t$ 按可加映射作用。又因为 $t$ 与任意常数 $a\in k$ 交换，$T(av)=aT(v)$，所以 $T$ 必是 $k$-线性算子。

环中的乘法对应于算子的复合，因而 $t^2$ 按 $T\circ T$ 作用。环中的加法则对应于算子的相加。例如，
$$
(t^2+3t+1)\cdot v=T(T(v))+3T(v)+v.
$$
一般地，多项式 $p$ 只能按 $p(T)$ 作用。

反过来，任取 $k$-线性算子 $T$，令 $p$ 按 $p(T)$ 作用。常数多项式 $1$ 给出恒等算子，且对任意 $p,q\in k[t]$ 有
$$
\begin{aligned}
(p+q)(T)&=p(T)+q(T),\\
(pq)(T)&=p(T)\circ q(T).
\end{aligned}
$$

因此，要给出这样的作用，只需指定 $T$。同一作用有两种写法。若关心 $p$ 把向量 $v$ 送到哪里，就写
$$
k[t]\times V\longrightarrow V,\qquad (p,v)\longmapsto p(T)v.
$$
若关心 $p$ 给出哪个算子，就写成 $k$-代数同态
$$
k[t]\longrightarrow\operatorname{End}_k(V),
\qquad p\longmapsto p(T).
$$

第一种写法中的映射对 $p$ 和 $v$ 分别是 $k$-线性的，因而可以写成线性映射 $k[t]\otimes_k V\to V$。这种写法也适用于一般的幺半范畴。

## 定义

设 $R$ 是幺半范畴 $\mathcal C$ 中的含幺结合代数，乘法和单位分别记为 $\mu\colon R\otimes R\to R$ 和 $\eta\colon\mathbf 1\to R$。给定 $R$ 在对象 $M\in\mathcal C$ 上的**左作用**，就是给 $M$ 赋予左 $R$-模结构。把作用映射记为
$$
\alpha\colon R\otimes M\longrightarrow M.
$$

作用与乘法相容，因而下图交换。图中略去了张量积的结合等价。

![在 R、R、M 的张量积中，可以先将两个 R 因子相乘再作用于 M，也可以让右边的因子先作用，再让左边的因子作用。](#fig-3)
*以多项式为例，沿左边先算乘积，得到 $(pq)(T)v$。沿上边先让 $q$ 作用，再让 $p$ 作用，得到 $p(T)(q(T)v)$。*

单位按恒等态射作用，也就是说，下图交换。

![从单位对象与 M 的张量积出发，先插入代数的单位再作用于 M，或直接取左单位等价。](#fig-4)
*沿上边再向下，得到 $\alpha\circ(\eta\otimes 1_M)$。斜边 $\lambda_M$ 是左单位等价 $\mathbf 1\otimes M\simeq M$。*

在高阶范畴中，给出左作用还须指定使这两幅图交换的同伦，以及所有高阶相容数据。具体地说，要给 $(R,M)$ 赋予左模模式 $\mathsf{LM}$ 的代数结构。对每个 $n\geq 0$，有两类运算
$$
\begin{aligned}
R^{\otimes n}&\longrightarrow R,\\
R^{\otimes n}\otimes M&\longrightarrow M.
\end{aligned}
$$
当 $n=0$ 时，第一行给出单位 $\eta$，第二行给出左单位等价 $\lambda_M$。把 $\mathbf 1\otimes M$ 与 $M$ 等同后，$\lambda_M$ 就是 $\mathrm{id}_M$。当 $n=1$ 时，两行分别给出 $\mathrm{id}_R$ 和 $\alpha$。

一般地，第一行按原次序将 $n$ 个因子相乘，第二行让它们依次作用在 $M$ 上，最靠近 $M$ 的因子先作用。无论是先将相邻因子相乘、插入单位，还是先让末尾几个因子作用在 $M$ 上，所得的复合都要与相应的运算相容。

## 等价刻画

在多项式的例子里，我们还可以把作用写成代数同态 $p\mapsto p(T)$。一般的左作用在什么条件下也有这种写法？

设 $R$ 是幺半范畴 $\mathcal C$ 中的含幺结合代数，$M\in\mathcal C$ 有自同态对象 $E=\operatorname{End}_{\mathcal C}(M)$。这就是说，对所有 $X\in\mathcal C$ 都有自然等价
$$
\operatorname{Map}_{\mathcal C}(X,E)\simeq
\operatorname{Map}_{\mathcal C}(X\otimes M,M).
$$
取 $X=E$，恒等态射 $\mathrm{id}_E$ 对应于求值映射 $\mathrm{ev}\colon E\otimes M\to M$。复合使 $E$ 成为含幺结合代数。它的单位对应于 $M$ 上的恒等态射，乘法则对应于先后两次求值
$$
\begin{aligned}
E\otimes E\otimes M
&\xrightarrow{1_E\otimes\mathrm{ev}} E\otimes M\\
&\xrightarrow{\mathrm{ev}} M.
\end{aligned}
$$

取 $X=R$，便得到态射 $\alpha\colon R\otimes M\to M$ 与态射 $\rho\colon R\to E$ 之间的对应。

![从 R 与 M 的张量积出发，先用 ρ 取自同态再求值，得到原来的作用映射。](#fig-5)
*沿上边再向下求值，就取回了作用映射 $\alpha$。在多项式的例子里，$\rho(p)=p(T)$，特别地，$\rho(t)=T$。*

在这个对应下，$\alpha$ 与乘法和单位相容，恰好意味着 $\rho$ 保持乘法和单位。固定 $R$ 和 $M$，把所有高阶相容数据也考虑在内，$R$ 在 $M$ 上的左作用所成的生象就等价于
$$
\operatorname{Map}_{\mathsf{Alg}(\mathcal C)}(R,E),
$$
其中 $\mathsf{Alg}(\mathcal C)$ 表示 $\mathcal C$ 中含幺结合代数组成的范畴。

## 例子

**经典环.** 在 Abel 群的经典范畴中，取[[tensor-product|张量积]]为幺半积。这时 $R$ 是含幺环，$E=\operatorname{End}_{\mathbb Z}(M)$ 是自同态环。由张量积的泛性质，给出群同态 $\alpha\colon R\otimes_{\mathbb Z} M\to M$ 就是给出对两个变元分别可加的映射 $R\times M\to M$。映射生象是静止的，所以只须再要求定义中的乘法方块和单位三角形交换。记 $rm=\rho(r)(m)$，则对 $r,s\in R$ 和 $m,n\in M$ 有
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
代入 $(0,1)$ 就得到 $(b,a)$，所以 $p(T)$ 在整个平面上为零当且仅当 $a=b=0$。于是作用同态 $k[t]\to\operatorname{End}_k(V)$ 的核恰为 $(t^2)$，[[dual-numbers|对偶数环]] $k[t]/(t^2)$ 在 $V$ 上的作用是忠实的。

若想把原来的 $k[t]$-作用延拓到 $k[t,t^{-1}]$，$t^{-1}$ 就得按 $T$ 的逆算子作用。但 $T$ 把 $(1,0)$ 送到零，因而不可逆。

**环谱.** 在[[spectrum|谱]]范畴中，$E$ 是 $M$ 的自同态环谱，$\rho$ 是 $\mathbb E_1$-环谱态射。即使 $R$ 交换，$E$ 也未必交换。例如，取 $R$ 为[[sphere-spectrum|球谱]]，$M=R\oplus R$。令 $P$ 保留第一个分量并把第二个分量置零，令 $J$ 交换两个分量。记两个分量的包含为 $i_1,i_2$。在同伦范畴中，
$$
JPi_1=i_2,\qquad PJi_1=0.
$$
这两者在 $\pi_0$ 上诱导的同态已经不同，故 $J$ 与 $P$ 不交换。

## 性质

**零化子.** 在对偶数环的例子里，能把所有向量都映到零的多项式恰好组成理想 $(t^2)$。一般地，设 $M$ 是经典环 $R$ 上的左模。作用同态 $\rho\colon R\to\operatorname{End}_{\mathbb Z}(M)$ 的核是双边理想
$$
\operatorname{Ann}_R(M)=\{r\in R\mid rM=0\}.
$$
称它为 $M$ 的零化子。作用忠实当且仅当这个理想为零。

**几个交换的算子.** 在一元多项式环的例子里，$t$ 可以按任意线性算子作用。若有几个变元，选择就受到了限制。设 $V$ 是 $k$-向量空间，令
$$
P=k[x_1,\dots,x_n],\qquad
R=P/(g_1,\dots,g_m).
$$
若让 $x_i$ 按 $T_i\in\operatorname{End}_k(V)$ 作用，由 $x_ix_j=x_jx_i$ 可知 $T_iT_j=T_jT_i$。反过来，只要这些算子两两交换，把 $T_i$ 代入单项式时就可以按任意次序复合。这样就得到 $P$ 的作用同态 $\rho$。这个作用在什么条件下来自商环 $R$ 的作用？

两个多项式代表同一个剩余类，当且仅当它们的差属于理想 $(g_1,\ldots,g_m)$。要让这样的多项式给出相同的算子，就得让这个理想包含在 $\ker\rho$ 中。为此只需检验理想的各个生成元。

![多项式环 P 经 q 映到商环 R。待求的虚线从 R 指向 V 的自同态代数，与 q 复合后应当得到 ρ。](#fig-1)
*虚线所示的 $\bar\rho$ 存在当且仅当每个 $g_j(T_1,\ldots,T_n)$ 都是零算子。由于商映射 $q$ 是满射，这时 $\bar\rho$ 唯一。*

**模同态.** 设 $M,N$ 是经典左 $R$-模。可加映射 $f\colon M\to N$ 是 $R$-线性的，当且仅当对每个 $r\in R$，下图在 Abel 群范畴中都交换。

![从 M 到 N 的两条横箭头都是 f，纵箭头分别是 r 在两个模上的作用。](#fig-2)
*从 $m\in M$ 出发，先向下走得到 $f(rm)$，先向右走得到 $rf(m)$。*

使这个方块交换的元素 $r$ 构成 $R$ 的含幺子环。事实上，$1$ 满足这个条件，满足条件的元素对加法、取负和乘法封闭。对于上面的商代数，若 $f$ 已是 $k$-线性的，这个子环就包含所有常数，因而只需再对每个 $x_i$ 的剩余类检验此图。经典左 $R$-模及其同态组成 [[abelian-category|Abel 范畴]]。

## 关联

**右作用.** 在幺半范畴中，把张量积的次序反过来，右作用便可写成左作用。对于经典环 $R$，这相当于让反环 $R^{\mathrm{op}}$ 从左边作用。记 $\rho_r(m)=mr$，则
$$
\rho_s(\rho_r(m))=(mr)s=m(rs)=\rho_{rs}(m).
$$
这里复合的次序与左作用相反。

**纯量限制.** 设 $\varphi\colon R\to S$ 是交换环同态，$\rho$ 是 $S$ 在 $M$ 上的作用同态。复合 $\rho\circ\varphi$ 给出 $R$ 在 $M$ 上的作用，这称为[[restriction-of-scalars|纯量限制]]。在仿射概形上，这个操作对应于沿 $\operatorname{Spec}S\to\operatorname{Spec}R$ 对拟凝聚层作前推。

回到开头，沿常数多项式的包含映射 $k\hookrightarrow k[t]$ 作纯量限制，就取回了 $V$ 上原来的数乘。

# ring action

Scalar multiplication on a vector space $V$ over a field $k$ is an example of a **ring action**. Suppose we want the polynomial ring $k[t]$ to act on $V$, with constants acting by the original scalar multiplication. What else must we specify?

Given such an action, write $T(v)=t\cdot v$. Like every element of the ring, $t$ acts by an additive map. Since $t$ commutes with every constant $a\in k$, we also have $T(av)=aT(v)$. Thus $T$ must be $k$-linear.

Multiplication in the ring corresponds to composition of operators, so $t^2$ acts by $T\circ T$. Addition corresponds to addition of operators. For instance,
$$
(t^2+3t+1)\cdot v=T(T(v))+3T(v)+v.
$$
In general, a polynomial $p$ must act by $p(T)$.

Conversely, take any $k$-linear operator $T$ and let $p$ act by $p(T)$. The constant polynomial $1$ acts by the identity, and for any $p,q\in k[t]$ we have
$$
\begin{aligned}
(p+q)(T)&=p(T)+q(T),\\
(pq)(T)&=p(T)\circ q(T).
\end{aligned}
$$
Thus specifying $T$ suffices. We can describe the action either by giving the image of a vector $v$ under $p$,
$$
k[t]\times V\longrightarrow V,\qquad (p,v)\longmapsto p(T)v,
$$
or by assigning an operator to $p$ via the $k$-algebra map
$$
k[t]\longrightarrow\operatorname{End}_k(V),
\qquad p\longmapsto p(T).
$$

The first map is $k$-linear in each variable, so it gives a linear map $k[t]\otimes_k V\to V$. This formulation extends to any monoidal category.

## Definition

Let $R$ be a unital associative algebra in a monoidal category $\mathcal C$, with multiplication $\mu\colon R\otimes R\to R$ and unit $\eta\colon\mathbf 1\to R$. A **left action** of $R$ on an object $M\in\mathcal C$ is a left $R$-module structure on $M$. Write its action map as
$$
\alpha\colon R\otimes M\longrightarrow M.
$$

Compatibility with multiplication gives the following commutative square. We suppress the associativity equivalence for the tensor product.

![Multiply the two algebra factors before acting, or let them act in succession from right to left.](#fig-3)
*For polynomials, going down first gives $(pq)(T)v$. Going right first lets $q$ act before $p$, giving $p(T)(q(T)v)$.*

The unit acts by the identity, so the following triangle commutes.

![Inserting the unit before applying the action gives the left unit equivalence.](#fig-4)
*Following the top and right sides gives $\alpha\circ(\eta\otimes 1_M)$. The diagonal is the left unit equivalence $\lambda_M\colon\mathbf 1\otimes M\simeq M$.*

In a higher category, a left action includes homotopies making these diagrams commute and all higher coherences. More precisely, we equip $(R,M)$ with the structure of an algebra for the left module pattern $\mathsf{LM}$. For each $n\geq 0$ there are two kinds of operations
$$
\begin{aligned}
R^{\otimes n}&\longrightarrow R,\\
R^{\otimes n}\otimes M&\longrightarrow M.
\end{aligned}
$$
For $n=0$, the first map is the unit $\eta$ and the second is the left unit equivalence $\lambda_M$, which becomes $\mathrm{id}_M$ when we identify $\mathbf 1\otimes M$ with $M$. For $n=1$, the two maps are $\mathrm{id}_R$ and $\alpha$, respectively.

In general, the first map multiplies the $n$ factors in order. The second lets them act successively on $M$, starting with the factor closest to $M$. These operations must be coherently compatible with multiplying adjacent factors, inserting units and letting the last few factors act on $M$ first.

## Equivalent characterizations

For polynomials, the algebra map $p\mapsto p(T)$ also describes the action. When can we describe a general left action in this way?

Let $R$ be a unital associative algebra in a monoidal category $\mathcal C$. Suppose $M\in\mathcal C$ has an endomorphism object $E=\operatorname{End}_{\mathcal C}(M)$. This means that we have an equivalence, natural in $X\in\mathcal C$,
$$
\operatorname{Map}_{\mathcal C}(X,E)\simeq
\operatorname{Map}_{\mathcal C}(X\otimes M,M).
$$
For $X=E$, the identity $\mathrm{id}_E$ corresponds to the evaluation map $\mathrm{ev}\colon E\otimes M\to M$. Composition makes $E$ a unital associative algebra. Its unit corresponds to the identity of $M$, and its multiplication corresponds to evaluating twice,
$$
\begin{aligned}
E\otimes E\otimes M
&\xrightarrow{1_E\otimes\mathrm{ev}} E\otimes M\\
&\xrightarrow{\mathrm{ev}} M.
\end{aligned}
$$

Taking $X=R$ now gives a correspondence between maps $\alpha\colon R\otimes M\to M$ and maps $\rho\colon R\to E$.

![Applying ρ to the algebra factor and then evaluating recovers the action.](#fig-5)
*Following the top edge and then evaluating recovers the action map $\alpha$. For polynomials, $\rho(p)=p(T)$. In particular, $\rho(t)=T$.*

Under this correspondence, $\alpha$ is compatible with multiplication and the unit precisely when $\rho$ preserves both. For fixed $R$ and $M$, the anima of left actions of $R$ on $M$, including all higher coherences, is equivalent to
$$
\operatorname{Map}_{\mathsf{Alg}(\mathcal C)}(R,E),
$$
where $\mathsf{Alg}(\mathcal C)$ denotes the category of unital associative algebras in $\mathcal C$.

## Examples

**Classical rings.** In the classical category of abelian groups with its [[tensor-product|tensor product]], $R$ is a unital ring and $E=\operatorname{End}_{\mathbb Z}(M)$ is the endomorphism ring. By the universal property of the tensor product, giving a homomorphism $\alpha\colon R\otimes_{\mathbb Z} M\to M$ amounts to giving a biadditive map $R\times M\to M$. Since mapping animae are discrete, it remains only to require that the multiplication square and the unit triangle in the definition commute. Writing $rm=\rho(r)(m)$, we have for $r,s\in R$ and $m,n\in M$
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
Setting $(x,y)=(0,1)$ gives $(b,a)$, so $p(T)$ vanishes on the whole plane precisely when $a=b=0$. The map $k[t]\to\operatorname{End}_k(V)$ therefore has kernel $(t^2)$ and the [[dual-numbers|dual numbers]] $k[t]/(t^2)$ act faithfully on $V$.

Extending the original $k[t]$-action to $k[t,t^{-1}]$ would require $t^{-1}$ to act by the inverse of $T$. But $T$ kills $(1,0)$, so it has no inverse.

**Ring spectra.** In the category of [[spectrum|spectra]], $E$ is the endomorphism ring spectrum of $M$, and $\rho$ is a map of $\mathbb E_1$-rings. Even if $R$ is commutative, $E$ need not be. For example, take the [[sphere-spectrum|sphere spectrum]] $R$ and put $M=R\oplus R$. Let $P$ retain the first summand and kill the second, and let $J$ interchange the summands. Write $i_1,i_2$ for the two summand inclusions. In the homotopy category,
$$
JPi_1=i_2,\qquad PJi_1=0.
$$
The induced maps on $\pi_0$ differ, so $J$ and $P$ do not commute.

## Properties

**Annihilator.** In the example of the dual numbers, the polynomials that kill every vector form the ideal $(t^2)$. More generally, let $M$ be a left module over a classical ring $R$. The kernel of the ring homomorphism $\rho\colon R\to\operatorname{End}_{\mathbb Z}(M)$ is the two-sided ideal
$$
\operatorname{Ann}_R(M)=\{r\in R\mid rM=0\}.
$$
This is the annihilator of $M$. The action is faithful precisely when this ideal is zero.

**Commuting operators.** In one variable, $t$ can act by any linear operator. With several variables, we can no longer choose the operators independently. Let $V$ be a $k$-vector space and put
$$
P=k[x_1,\dots,x_n],\qquad
R=P/(g_1,\dots,g_m).
$$
If each $x_i$ acts by $T_i\in\operatorname{End}_k(V)$, then $x_ix_j=x_jx_i$ implies $T_iT_j=T_jT_i$. Conversely, if the $T_i$ commute pairwise, the order of composition does not matter when we substitute them into a monomial. Substitution then gives an action $\rho$ of $P$. When does this action descend to $R$?

Two polynomials represent the same residue class if and only if their difference belongs to the ideal $(g_1,\ldots,g_m)$. For such polynomials to act by the same operator, we need this ideal to lie in $\ker\rho$. It suffices to check the generators of the ideal.

![The quotient map q takes P onto R. The dashed map from R to the endomorphism algebra of V must compose with q to give ρ.](#fig-1)
*The dashed map $\bar\rho$ exists exactly when each $g_j(T_1,\ldots,T_n)$ is the zero operator. It is then unique because $q$ is surjective.*

**Module maps.** For classical left $R$-modules $M,N$, an additive map $f\colon M\to N$ is $R$-linear if and only if the following square of abelian groups commutes for every $r\in R$.

![Both horizontal arrows are f. The vertical arrows are the actions of r on the two modules.](#fig-2)
*Starting at $m\in M$, going down first gives $f(rm)$ and going right first gives $rf(m)$.*

The elements $r$ for which the square commutes form a unital subring of $R$. They include $1$ and are closed under addition, negation and multiplication. For the quotient algebra above, if $f$ is already $k$-linear, this subring contains all constants. It then suffices to check the square on the classes of the $x_i$. Classical left $R$-modules and their maps form an [[abelian-category|abelian category]].

## Connections

**Right actions.** Reversing the order of the tensor product in a monoidal category turns a right action into a left action. For a classical ring $R$, this amounts to a left action of the opposite ring $R^{\mathrm{op}}$. Write $\rho_r(m)=mr$. Then
$$
\rho_s(\rho_r(m))=(mr)s=m(rs)=\rho_{rs}(m).
$$
Composition occurs in the opposite order from that for a left action.

**Restriction of scalars.** Let $\varphi\colon R\to S$ be a homomorphism of commutative rings. If $\rho$ describes an action of $S$ on $M$, the composite $\rho\circ\varphi$ gives an action of $R$ on $M$. This is [[restriction-of-scalars|restriction of scalars]]. On affine schemes it corresponds to pushing quasi-coherent sheaves forward along $\operatorname{Spec}S\to\operatorname{Spec}R$.

In the opening example, restricting the action along the inclusion $k\hookrightarrow k[t]$ of the constant polynomials recovers the original scalar multiplication on $V$.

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

```tikz fig-3
\begin{tikzcd}[column sep=large,row sep=large]
 R\otimes R\otimes M \arrow[r,"1_R\otimes\alpha"] \arrow[d,"\mu\otimes 1_M"'] & R\otimes M\arrow[d,"\alpha"]\\
 R\otimes M\arrow[r,"\alpha"'] & M
\end{tikzcd}
```

```tikz fig-4
\begin{tikzcd}[column sep=large,row sep=large]
 \mathbf 1\otimes M \arrow[r,"\eta\otimes 1_M"]\arrow[dr,"\lambda_M"']& R\otimes M\arrow[d,"\alpha"]\\
 &M
\end{tikzcd}
```

```tikz fig-5
\begin{tikzcd}[column sep=large,row sep=large]
 R\otimes M\arrow[r,"\rho\otimes 1_M"]\arrow[dr,"\alpha"',teal] & E\otimes M\arrow[d,"\mathrm{ev}"]\\
 &M
\end{tikzcd}
```

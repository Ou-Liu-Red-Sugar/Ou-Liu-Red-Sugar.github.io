+++
order = 3
keywords = ["幂零根", "nilradical", "幂零指数", "nilpotency index", "幂零理想", "nilpotent ideal"]
catalog_order = 345
related = ["dual-numbers", "reduced-scheme", "reduction", "square-zero-thickening", "affine-scheme", "tangent-space"]
tags = ["G6UH", "G9JJ"]
use_order = { GP44 = 42, G9JJ = 45 }
+++

# 幂零元

在域 $k$ 中，方程 $y^2=0$ 只有零解。要让它有一个非零解，可以在多项式环 $k[t]$ 中模去 $t^2$ 生成的理想，得到[[dual-numbers|对偶数环]]
$$
D=k[t]/(t^2),\qquad \varepsilon=t\bmod (t^2).
$$
由于 $t\notin(t^2)$，$\varepsilon$ 本身非零，平方却等于零。像 $\varepsilon$ 这样，某个正整数次幂等于零的元素称为**幂零元**。

再添一个不受方程约束的坐标 $x$，$y^2=0$ 就在平面上定义了二重直线 $X$。对任意交换 $k$-代数 $R$，有
$$
X(R)=\{(a,b)\in R^2\mid b^2=0\}.
$$
单看域值点，分不出二重直线和直线 $y=0$，因为在任何域中，$b^2=0$ 都蕴含 $b=0$。但取 $R=D$ 时，$(0,\varepsilon)$ 是二重直线上的点，却不在直线 $y=0$ 上。令 $\varepsilon=0$，这个点就回到原点。

![同一条水平线上标出域值点和原点。原点处画出竖直的红色切向量，标作 (0, ε)。](#fig-1)
*在 $D$-点 $(0,\varepsilon)$ 的两个坐标中，只有 $y$ 坐标含有非零的 $\varepsilon$ 项。红箭头表示这个点在原点给出的切向量。*

## 定义

设 $A$ 是交换环，$a\in A$。若存在正整数 $n$ 使 $a^n=0$，则称 $a$ 为**幂零元**。满足这个等式的最小正整数称为 $a$ 的**幂零指数**。全体幂零元构成 $A$ 的**幂零根**
$$
\operatorname{Nil}(A)=\sqrt{(0)}=\{a\in A\mid \exists n\ge 1,\ a^n=0\}.
$$
若 $\operatorname{Nil}(A)=0$，则称 $A$ 为**既约环**。

对理想 $I\subseteq A$，若存在正整数 $m$ 使 $I^m=0$，即任取 $I$ 中 $m$ 个元素相乘都得零，则称 $I$ 为**幂零理想**。

## 例子

**平方为零的元素.** 设 $k$ 是域。在 $R=k[t]/(t^3)$ 中，$t$ 的幂零指数是 $3$，$t^2$ 的幂零指数是 $2$。从对偶数环 $D=k[\varepsilon]/(\varepsilon^2)$ 到 $R$ 的 $k$-代数同态可以把 $\varepsilon$ 映到哪些元素？唯一的限制是像的平方为零。设像为 $a+bt+ct^2$，其中 $a,b,c\in k$，则
$$
0=(a+bt+ct^2)^2=a^2+2abt+(b^2+2ac)t^2.
$$
比较常数项得 $a^2=0$，故 $a=0$。再看二次项就有 $b^2=0$，故 $b=0$。反过来，每个 $ct^2$ 的平方都为零。因此
$$
\begin{aligned}\operatorname{Hom}_{\mathsf{CAlg}_k}(D,R)&\simeq k,\\ (\varepsilon\mapsto ct^2)&\longleftrightarrow c.\end{aligned}
$$

**元素的幂与理想的幂.** 若理想 $I$ 的每个元素都幂零，能否找到一个 $m$ 使 $I^m=0$？考虑
$$
\begin{aligned}B&=k[x_1,x_2,\ldots]/(x_1^2,x_2^3,\ldots),\\ I&=(x_1,x_2,\ldots)\subset B.\end{aligned}
$$
每个 $f\in I$ 只涉及有限个变元，且常数项为零，因而属于这几个变元生成的理想。由下面的有限生成情形可知，这个理想幂零，故 $f$ 也幂零。然而对每个 $m\ge1$，$x_1^2,x_2^3,\ldots$ 中没有一项整除 $x_m^m$，所以 $0\ne x_m^m\in I^m$。

## 性质

**有限生成的情形.** 设 $a_1,\ldots,a_r$ 满足 $a_i^{n_i}=0$，令 $I=(a_1,\ldots,a_r)$。则
$$
I^N=0,\qquad N=1+\sum_{i=1}^r(n_i-1).
$$
事实上，$I^N$ 由 $N$ 个生成元的乘积生成。若每个 $a_i$ 至多出现 $n_i-1$ 次，乘积中就至多有 $N-1$ 个因子。所以在 $N$ 个因子中，总有某个 $a_i$ 至少出现 $n_i$ 次，乘积便为零。特别地，幂零元的任意有限线性组合仍是幂零元，故幂零根是理想。

**幂零根与素理想的交.** 模去[[prime-ideal|素理想]]得到整环，其中只有零元幂零，故每个素理想都包含幂零根。反过来，若 $b$ 不幂零，则[[ring-localization|局部化]] $A[1/b]$ 非零，可以取其中的一个极大理想。由于 $b/1$ 可逆，这个极大理想在 $A$ 中的原像是一个不含 $b$ 的素理想。因此
$$
\operatorname{Nil}(A)=\bigcap_{\mathfrak p\in\operatorname{Prim}(A)}\mathfrak p.
$$

**既约化与幂等元.** 商环 $A_{\mathrm{red}}=A/\operatorname{Nil}(A)$ 是既约环。由上式，$A$ 的每个素理想都含有 $\operatorname{Nil}(A)$，故闭浸入 $\operatorname{Spec}A_{\mathrm{red}}\hookrightarrow\operatorname{Spec}A$ 在底空间上是同胚。

若 $I$ 是幂零理想，则 $I\subseteq\operatorname{Nil}(A)$，所以模去 $I$ 也不改变素谱。幂等元 $e$ 与素谱的开闭子集 $D(e)$ 一一对应，因而 $A/I$ 中的每个幂等元都能唯一地提升为 $A$ 中的幂等元。

**可逆元.** 若 $a^n=0$，则
$$
(1-a)^{-1}=1+a+\cdots+a^{n-1}.
$$
若 $u$ 可逆，$-u^{-1}a$ 也幂零，所以上式表明 $u+a=u(1+u^{-1}a)$ 可逆。

**可逆多项式.** 多项式 $\sum_{i=0}^d c_it^i$ 在 $A[t]$ 中可逆，当且仅当 $c_0\in A^\times$ 且 $c_1,\ldots,c_d$ 都幂零。

设多项式可逆。令 $t=0$ 可知常数项可逆。再模去 $A$ 的任一素理想，所得多项式仍可逆，而整环上的可逆多项式只能是常数。因此其余系数都属于幂零根。

反过来，若这些系数都幂零，它们在 $A[t]$ 中生成的理想也幂零，因而属于这个理想的 $\sum_{i=1}^d c_it^i$ 幂零。加上可逆的常数项，所得多项式就可逆。

**连接两个可逆元的多项式路径.** 设 $u,v\in A^\times$。若有 $H(t)\in A[t]^\times$ 满足 $H(0)=u$ 和 $H(1)=v$，则 $v-u$ 是 $H$ 的所有正次项系数之和，因而幂零。反过来，若 $v-u$ 幂零，取 $H(t)=u+t(v-u)$ 即可。

**非交换环中的反例.** 给单位加上幂零元时，用到了 $u^{-1}a$ 仍然幂零。在 $M_2(k)$ 中取
$$
u=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad a=\begin{pmatrix}0&-1\\0&0\end{pmatrix}.
$$
此时 $u^2=1$，$a^2=0$，但 $u+a$ 的第一行全为零，因而不可逆。

## 关联

**既约化与切空间.** 在概形 $X$ 的各个仿射开集上模去幂零根，就得到[[reduction|既约化]] $i\colon X_{\mathrm{red}}\hookrightarrow X$。设 $\mathcal N$ 为 $X$ 的幂零根理想层。若 $X$ 是 Noether 概形，可取有限仿射开覆盖。在覆盖中的每个仿射开集上，幂零根都是有限生成的，因而幂零。取这些指数的最大值 $m$，就有 $\mathcal N^m=0$。

记 $X_j=V(\mathcal N^j)$，则 $X_1=X_{\mathrm{red}}$，$X_m=X$。对 $1\le j<m$，商映射
$$
\mathcal O_X/\mathcal N^{j+1}\longrightarrow\mathcal O_X/\mathcal N^j
$$
的核为 $\mathcal N^j/\mathcal N^{j+1}$。由于 $2j\ge j+1$，核的平方为零。因此从 $X_{\mathrm{red}}$ 到 $X$ 的每一步 $X_j\hookrightarrow X_{j+1}$ 都是[[square-zero-thickening|平方为零加厚]]。

这些加厚会改变哪些点？设 $X$ 是域 $k$ 上的概形。由于域中没有非零幂零元，每个 $x\in X(k)$ 都唯一地写成 $i\circ x_0$。再取对偶数环 $D=k[\varepsilon]/(\varepsilon^2)$。固定 $x$，考察模去 $\varepsilon$ 后得到 $x$ 的那些 $D$-点 $v$。

![从 k 的谱到 X 的点 x 经由既约化分解，又是对偶数环的谱上的点 v 沿 η₀ 的限制。](#fig-2)
*图中 $\eta_0$ 由 $\varepsilon\mapsto0$ 诱导。方块交换只要求 $v\circ\eta_0=i\circ x_0=x$，并不要求 $v$ 本身经由 $X_{\mathrm{red}}$ 分解。*

这样的 $v$ 构成 $X$ 在 $x$ 处的[[tangent-space|切空间]]。回到二重直线 $X=V(y^2)$，原点处的切向量形如 $(a\varepsilon,b\varepsilon)$，其中 $a,b\in k$。要使 $v$ 经由 $X_{\mathrm{red}}=V(y)$ 分解，还须 $b=0$。因此
$$
\begin{aligned} T_0X_{\mathrm{red}}&\longrightarrow T_0X\\ k&\hookrightarrow k^2\\ a&\longmapsto(a,0).\end{aligned}
$$

**稳定母题同伦论.** 对拟紧拟分离概形 $X$，既约化虽可能改变切空间，但 $i$ 的开补集为空，故闭开局部化定理给出等价
$$
i^*\colon\mathsf{SH}(X)\xrightarrow{\sim}\mathsf{SH}(X_{\mathrm{red}}).
$$

## 书中用法

### GP44

设 $U\hookrightarrow X$ 和 $V\to X$ 是 Nisnevich 区分方块中的开浸入与平展态射，$x\in X\setminus U$。在 $x$ 的仿射开邻域 $\operatorname{Spec}A$ 上，设闭补集由理想 $I$ 定义。环同态 $A\to\kappa(x)$ 的核是包含 $I$ 的素理想，因而也包含 $\sqrt I$。所以 $\operatorname{Spec}\kappa(x)\to X$ 唯一地经由既约闭补集分解。区分方块在这个闭补集上给出的同构便将 $x$ 提升到 $V$，且剩余域不变。

### G9JJ

在对偶数环 $D=k[\varepsilon]/(\varepsilon^2)$ 上，$1+t\varepsilon$ 是非常数的可逆多项式，因为
$$
(1+t\varepsilon)(1-t\varepsilon)=1.
$$
它在 $t=0$ 和 $t=1$ 处的值分别为 $1$ 和 $1+\varepsilon$，因而给出连接这两个单位的多项式路径。

# nilpotent element

Over a field $k$, the only solution of $y^2=0$ is zero. To obtain a nonzero solution, take the quotient of $k[t]$ by the ideal generated by $t^2$. This gives the [[dual-numbers|ring of dual numbers]]
$$
D=k[t]/(t^2),\qquad \varepsilon=t\bmod(t^2).
$$
Since $t\notin(t^2)$, the class $\varepsilon$ is nonzero but its square vanishes. An element is **nilpotent** if some positive power of it vanishes.

With a second, unrestricted coordinate $x$, the equation $y^2=0$ defines the double line $X$ in the plane. For any commutative $k$-algebra $R$,
$$
X(R)=\{(a,b)\in R^2\mid b^2=0\}.
$$
Over any field extension of $k$, the equations $y^2=0$ and $y=0$ have the same solutions. Thus field-valued points cannot distinguish the double line from the line $y=0$. Over $D$, the point $(0,\varepsilon)$ satisfies only the first equation. Setting $\varepsilon=0$ gives the origin.

![A horizontal line carries a field-valued point and the origin. A red tangent vector at the origin points vertically and is labelled (0, epsilon).](#fig-1)
*Only the $y$-coordinate of $(0,\varepsilon)$ has a nonzero $\varepsilon$-term. The red arrow shows the tangent vector at the origin determined by this $D$-point.*

## Definition

An element $a$ of a commutative ring $A$ is **nilpotent** if $a^n=0$ for some positive integer $n$. The least such $n$ is the **nilpotency index** of $a$. The set of nilpotent elements is the **nilradical**
$$
\operatorname{Nil}(A)=\sqrt{(0)}=\{a\in A\mid \exists n\ge 1,\ a^n=0\}.
$$
The ring $A$ is **reduced** if $\operatorname{Nil}(A)=0$.

An ideal $I\subseteq A$ is **nilpotent** if $I^m=0$ for some positive integer $m$, meaning that every product of $m$ elements of $I$ vanishes.

## Examples

**Square-zero elements.** Let $k$ be a field. In $R=k[t]/(t^3)$ the elements $t$ and $t^2$ have nilpotency indices $3$ and $2$, respectively. Where can a $k$-algebra map from the dual numbers $D=k[\varepsilon]/(\varepsilon^2)$ to $R$ send $\varepsilon$? Its image need only square to zero. Writing the image as $a+bt+ct^2$ with $a,b,c\in k$ gives
$$
0=(a+bt+ct^2)^2=a^2+2abt+(b^2+2ac)t^2.
$$
The constant term gives $a^2=0$, so $a=0$. The quadratic term then gives $b^2=0$, so $b=0$. Conversely, every $ct^2$ squares to zero. Thus
$$
\begin{aligned}\operatorname{Hom}_{\mathsf{CAlg}_k}(D,R)&\simeq k,\\ (\varepsilon\mapsto ct^2)&\longleftrightarrow c.\end{aligned}
$$

**A nil ideal need not be nilpotent.** If every element of an ideal $I$ is nilpotent, must $I^m$ vanish for some $m$? Consider
$$
\begin{aligned}B&=k[x_1,x_2,\ldots]/(x_1^2,x_2^3,\ldots),\\ I&=(x_1,x_2,\ldots)\subset B.\end{aligned}
$$
Each $f\in I$ involves finitely many variables and has zero constant term, so it belongs to the ideal generated by those variables. As we show below, this ideal is nilpotent, hence so is $f$. Yet for every $m\ge1$, none of the monomials defining $B$ divides $x_m^m$. Thus $0\ne x_m^m\in I^m$.

## Properties

**Finitely generated ideals.** If $a_i^{n_i}=0$ for $1\le i\le r$ and $I=(a_1,\ldots,a_r)$, then
$$
I^N=0,\qquad N=1+\sum_{i=1}^r(n_i-1).
$$
The ideal $I^N$ is generated by products of $N$ generators of $I$. If each $a_i$ occurred at most $n_i-1$ times, there would be at most $N-1$ factors. In a product of $N$ generators some $a_i$ must therefore occur at least $n_i$ times, making the product zero. In particular, every finite linear combination of nilpotent elements is nilpotent, so the nilradical is an ideal.

**Intersection of the prime ideals.** The quotient by a [[prime-ideal|prime ideal]] is a domain, so every nilpotent element maps to zero. Conversely, if $b$ is not nilpotent, the [[ring-localization|localization]] $A[1/b]$ is nonzero and has a maximal ideal. Since $b/1$ is a unit, the preimage of this ideal in $A$ is a prime ideal that does not contain $b$. Thus
$$
\operatorname{Nil}(A)=\bigcap_{\mathfrak p\in\operatorname{Prim}(A)}\mathfrak p.
$$

**Reduction and idempotents.** The quotient $A_{\mathrm{red}}=A/\operatorname{Nil}(A)$ is reduced. By the intersection formula every prime ideal contains $\operatorname{Nil}(A)$, so the closed immersion $\operatorname{Spec}A_{\mathrm{red}}\hookrightarrow\operatorname{Spec}A$ induces a homeomorphism on underlying spaces.

If $I$ is a nilpotent ideal, then $I\subseteq\operatorname{Nil}(A)$, so passing to $A/I$ also leaves the prime spectrum unchanged. Idempotents $e$ correspond bijectively to clopen subsets $D(e)$ of the prime spectrum. Thus each idempotent of $A/I$ lifts uniquely to an idempotent of $A$.

**Units.** If $a^n=0$, then
$$
(1-a)^{-1}=1+a+\cdots+a^{n-1}.
$$
If $u$ is a unit, then $-u^{-1}a$ is nilpotent. The formula therefore shows that $u+a=u(1+u^{-1}a)$ is a unit.

**Units in a polynomial ring.** A polynomial $\sum_{i=0}^d c_it^i$ is a unit in $A[t]$ precisely when $c_0\in A^\times$ and $c_1,\ldots,c_d$ are nilpotent.

Suppose the polynomial is a unit. Evaluating at $t=0$ gives a unit. Reducing modulo any prime ideal of $A$ gives a unit over a domain, hence a constant polynomial. All higher coefficients therefore lie in the nilradical.

Conversely, if the higher coefficients are nilpotent, they generate a nilpotent ideal in $A[t]$. The sum $\sum_{i=1}^d c_it^i$ lies in this ideal and is therefore nilpotent. Adding it to the invertible constant term gives a unit.

**Polynomial paths between units.** Suppose $u,v\in A^\times$ and $H(t)\in A[t]^\times$ satisfy $H(0)=u$ and $H(1)=v$. Then $v-u$ is the sum of the coefficients of the positive powers of $t$, hence nilpotent. Conversely, if $v-u$ is nilpotent, take $H(t)=u+t(v-u)$.

**A noncommutative counterexample.** The argument for adding a nilpotent element to a unit used the nilpotence of $u^{-1}a$. In $M_2(k)$ let
$$
u=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad a=\begin{pmatrix}0&-1\\0&0\end{pmatrix}.
$$
Then $u^2=1$ and $a^2=0$, but $u+a$ has zero first row and is singular.

## Connections

**Reduction and tangent spaces.** Dividing out the nilradical on each affine open of a scheme $X$ gives its [[reduction|reduction]] $i\colon X_{\mathrm{red}}\hookrightarrow X$. Write $\mathcal N$ for the nilradical sheaf of $X$. If $X$ is Noetherian, choose a finite affine open cover. On each affine open in the cover the nilradical is finitely generated, hence nilpotent. Taking the largest of the resulting exponents gives $\mathcal N^m=0$ for some $m$.

Put $X_j=V(\mathcal N^j)$, so that $X_1=X_{\mathrm{red}}$ and $X_m=X$. For $1\le j<m$, the quotient map
$$
\mathcal O_X/\mathcal N^{j+1}\longrightarrow\mathcal O_X/\mathcal N^j
$$
has kernel $\mathcal N^j/\mathcal N^{j+1}$. Since $2j\ge j+1$, the kernel has square zero. Thus each step $X_j\hookrightarrow X_{j+1}$ from $X_{\mathrm{red}}$ to $X$ is a [[square-zero-thickening|square-zero thickening]].

Which points can a thickening add? Let $X$ be a scheme over a field $k$. Since $k$ has no nonzero nilpotents, each $x\in X(k)$ factors uniquely as $i\circ x_0$. Fix $x$ and consider the points $v$ over the dual numbers $D=k[\varepsilon]/(\varepsilon^2)$ that reduce to $x$ modulo $\varepsilon$.

![The point x factors through the reduction of X and is the restriction of the dual-number point v along eta zero.](#fig-2)
*The map $\eta_0$ is induced by $\varepsilon\mapsto0$. Commutativity only requires $v\circ\eta_0=i\circ x_0=x$. The map $v$ itself need not factor through $X_{\mathrm{red}}$.*

These $v$ form the [[tangent-space|tangent space]] of $X$ at $x$. On the double line $X=V(y^2)$, a tangent vector at the origin has the form $(a\varepsilon,b\varepsilon)$ with $a,b\in k$. Factoring through $X_{\mathrm{red}}=V(y)$ imposes the further condition $b=0$. Thus
$$
\begin{aligned} T_0X_{\mathrm{red}}&\longrightarrow T_0X\\ k&\hookrightarrow k^2\\ a&\longmapsto(a,0).\end{aligned}
$$

**Stable motivic homotopy theory.** For a quasi-compact quasi-separated scheme $X$, reduction can change the tangent space. Yet the open complement of $i$ is empty, so the localization theorem gives an equivalence
$$
i^*\colon\mathsf{SH}(X)\xrightarrow{\sim}\mathsf{SH}(X_{\mathrm{red}}).
$$

## Uses in the book

### GP44

Let $U\hookrightarrow X$ and $V\to X$ be the open immersion and the étale map in a Nisnevich distinguished square, and take $x\in X\setminus U$. On an affine neighborhood $\operatorname{Spec}A$ of $x$, let $I$ define the closed complement. The kernel of $A\to\kappa(x)$ is a prime containing $I$, hence also $\sqrt I$. Thus $\operatorname{Spec}\kappa(x)\to X$ factors uniquely through the reduced closed complement. The isomorphism over this complement gives a lift of $x$ to $V$ with the same residue field.

### G9JJ

Over the dual numbers $D=k[\varepsilon]/(\varepsilon^2)$, the nonconstant polynomial $1+t\varepsilon$ is a unit since
$$
(1+t\varepsilon)(1-t\varepsilon)=1.
$$
It gives a polynomial path from its value $1$ at $t=0$ to $1+\varepsilon$ at $t=1$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[>=Latex]
\fill[teal!8] (-3,-.48) rectangle (3,.48);
\draw[teal!60!black!60,dashed] (-3,.48)--(3,.48) (-3,-.48)--(3,-.48);
\draw[teal!65!black,very thick] (-3,0)--(3,0) node[below left,yshift=-12pt] {$y=0$};
\fill[teal!65!black] (1.38,0) circle (2pt) node[above=15pt] { $(1,0)\in X(k)$};
\draw[red!65!black,very thick,->] (-1.55,0)--(-1.55,.86) node[above] {$(0,\varepsilon)\in X(D)$};
\fill[red!65!black] (-1.55,0) circle (2pt) node[below=15pt] {$(0,0)$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.6em, row sep=2.5em]
\operatorname{Spec} k \arrow[r, hook, "\eta_0"] \arrow[d, "x_0"'] \arrow[dr, "x" description] & \operatorname{Spec} D \arrow[d, dashed, draw=red!62!black, text=red!62!black, "v"] \\
X_{\mathrm{red}} \arrow[r, hook, "i"'] & X
\end{tikzcd}
```

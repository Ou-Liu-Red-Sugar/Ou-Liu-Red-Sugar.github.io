+++
order = 19
catalog_order = 41
related = ["associated-prime-ideal", "codimension", "noetherian", "regular-scheme", "regular-closed-immersion", "regular-sequence"]
glossary = ["I:depth"]

[[references]]
author = "The Stacks Project Authors"
title = "Depth"
url = "https://stacks.math.columbia.edu/tag/00LE"
lang = "en"
locators = [{ locator = "§10.72 (Tag 00LE)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Depth and local cohomology"
url = "https://stacks.math.columbia.edu/tag/0AVY"
lang = "en"
locators = [{ locator = "§47.11 (Tag 0AVY)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Auslander–Buchsbaum"
url = "https://stacks.math.columbia.edu/tag/090U"
lang = "en"
locators = [{ locator = "§10.111 (Tag 090U)" }]
+++

# 深度

在平面原点的局部环 $A=k[x,y]_{(x,y)}$ 中，乘以 $x$ 是单射。模去 $x$ 以后，所得的环是 $k[y]_{(y)}$，在这个环中乘以 $y$ 仍是单射。再模去 $y$ 就得到了域 $k$。这时原来极大理想中的元素都变成了零，再选哪一个，乘法都不可能是单射。

一般地，每次从极大理想里选一个元素，要求它在上一步所得的商环中是非零因子。最多能这样做几次？这个次数就是局部环的**深度**。对模也能问同样的问题，只要每一步都在相应的商模上检验乘法是否为单射。

## 定义

设 $(R,\mathfrak m)$ 是 [[noetherian|Noether 局部环]]，$M$ 是非零有限生成 $R$-模。对 $f_1,\ldots,f_r\in\mathfrak m$，记 $M_0=M$，$M_j=M/(f_1,\ldots,f_j)M$。若对每个 $1\le j\le r$，乘法
$$
M_{j-1}\xrightarrow{\ \cdot f_j\ }M_{j-1}
$$
都是单射，就称 $(f_1,\ldots,f_r)$ 为 [[regular-sequence|$M$-正则序列]]。空序列也算。

$M$ 的**深度**是 $\mathfrak m$ 中所有 $M$-正则序列的长度的上确界，记作 $\operatorname{depth}_R(M)$。
环 $R$ 的深度是 $\operatorname{depth}(R)=\operatorname{depth}_R(R)$。

## 等价刻画

在 $\mathfrak m$ 中不能再接上一项的 $M$-正则序列称为极大 $M$-正则序列。这样的序列都一样长。记 $k=R/\mathfrak m$，它们的共同长度为
$$
\operatorname{depth}_R(M)=\min\{j\ge0\mid \operatorname{Ext}_R^j(k,M)\ne0\}.
$$

**证明.** 由 [[nakayama-lemma|Nakayama 引理]]，每一步的商模都非零。新选的 $f_j$ 若在前面各项生成的理想里，就会在 $M_{j-1}$ 上作用为零。因此每添一项，这个理想都严格增大。由于 $R$ 是 Noether 环，这样的理想链必在有限步后终止。

什么时候连第一项都选不出？$M$ 上的零因子构成有限多个[[associated-prime-ideal|相伴素理想]]的并。由素理想回避引理，$\mathfrak m$ 完全落在这个并里，当且仅当它本身是相伴素理想。这又等价于存在非零的 $u\in M$ 使 $\mathfrak m u=0$。把 $1\in k$ 送到 $u$，就得到非零同态 $k\to M$。此时第零项 $\operatorname{Hom}_R(k,M)$ 已经非零。

若选出了第一项 $f$，令 $N=M/fM$，简记 $E^j(V)=\operatorname{Ext}^j_R(k,V)$。由短正合列
$$
0\longrightarrow M\xrightarrow{\cdot f}M\longrightarrow N\longrightarrow0
$$
得到下面这段长正合列。

![由乘以 f 和取商诱导的 Ext 长正合列，两端的乘法都为零。](#fig-1)
*在 $\operatorname{Ext}$ 的任一变量上乘以 $f$ 都诱导同一个映射。由于 $fk=0$，两端的映射都为零。*

若 $E^d(N)$ 是 $N$ 的首个非零项，对 $0\le j<d$ 应用图中的正合性，就有 $E^j(M)=E^{j+1}(M)=0$。而 $E^0(M)=0$ 也直接来自 $f$ 在 $M$ 上的单射性，所以 $d=0$ 时同样有 $E^d(M)=0$。取 $j=d$，连接同态给出
$$
E^d(N)\xrightarrow[\sim]{\delta}E^{d+1}(M).
$$
从最后一个商模往回推，每退一步，首次非零的次数就增加 $1$。因此任一极大序列的长度都等于这个只由 $M$ 决定的次数。

## 例子

**两条一维曲线.** 开头的 $(x,y)$ 已经不能延长，所以平面原点的局部环深度为 $2$。若在同一平面上取曲线，深度还等于维数吗？比较原点处的两个一维局部环
$$
R=k[x,y]_{(x,y)}/(x^2,xy),\qquad S=k[x,y]_{(x,y)}/(xy).
$$

在 $R$ 中，极大理想零化非零元 $x$，所以 $\operatorname{depth}(R)=0$。在 $S$ 中，函数由它在两条坐标轴上的限制决定。$x+y$ 限制到两轴上分别为 $x$ 和 $y$，在各自的局部环中都是非零因子，因而在 $S$ 中也是非零因子。模去 $x+y$ 后得到 $k[x]_{(x)}/(x^2)$，其中极大理想零化非零元 $x$。这次可以走一步，故 $\operatorname{depth}(S)=1$。

**只交于原点的两个平面.** 上例中 $R$ 有非零幂零元。若环是既约的，深度仍可能小于维数。取四维仿射空间中两个平面 $V(x,y)$ 和 $V(z,w)$ 的并。记 $\mathfrak n=(x,y,z,w)$，这个并在原点的局部环为
$$
T=k[x,y,z,w]_{\mathfrak n}/(xz,xw,yz,yw).
$$
仍用限制到各分支的办法可知 $x+z$ 是非零因子。代入 $z=-x$ 得
$$
T/(x+z)\cong k[x,y,w]_{(x,y,w)}/(x^2,xy,xw,yw).
$$

![左侧两平面的并取超平面截面，右侧两条直线交于带嵌入点的原点。](#fig-2)
*横箭头表示局部环的商映射。截面的既约化由 $x=yw=0$ 给出，右图的红点标出嵌入点。*

截面看上去仍是两条相交的直线，但商环中还有非零的 $[x]$。极大理想 $\mathfrak m=(x,y,w)$ 中的每个元素都零化它。因此 $x+z$ 后面不能再添一项，$\operatorname{depth}(T)=1<\dim(T)=2$。

## 性质

**深度的上界.** 记 $\dim M$ 为 $M$ 的支撑的维数。若 $f\in\mathfrak m$ 是 $M$ 上的非零因子，则 $M/fM$ 的深度和维数都比 $M$ 的小 $1$。更精确地，对每个 $\mathfrak p\in\operatorname{Ass}_R(M)$，在 $\mathfrak p+(f)$ 上极小的素理想都属于 $\operatorname{Ass}_R(M/fM)$，且严格包含 $\mathfrak p$。沿正则序列逐项选取这样的素理想，就得到一条从 $\mathfrak p$ 开始的严格递增链。因此
$$
\operatorname{depth}_R(M)\le\min_{\mathfrak p\in\operatorname{Ass}_R(M)}\dim(R/\mathfrak p)\le\dim M.
$$

**深度与维数相等的情形.** 若 $\operatorname{depth}(R)=\dim R$，称 $R$ 为 [[cohen-macaulay-ring|Cohen–Macaulay 环]]。正则局部环的一组正则参数构成长度为 $\dim R$ 的正则序列，因而正则局部环是 Cohen–Macaulay 环。

**Auslander–Buchsbaum 公式.** 若 $M$ 的投射维数有限，则
$$
\operatorname{pd}_R(M) + \operatorname{depth}_R(M) = \operatorname{depth}(R).
$$
例如，设 $R$ 是正则局部环，理想 $I$ 由长度为 $c$ 的正则序列生成。取商后，维数与深度都降为 $\dim R-c$。Koszul 复形给出 $R/I$ 的有限自由消解，故可用上式得 $\operatorname{pd}_R(R/I)=c$。这正是[[regular-closed-immersion|正则闭浸入]] $\operatorname{Spec}(R/I)\hookrightarrow\operatorname{Spec}R$ 的[[codimension|余维数]]。

**项的次序.** 在本条的局部条件下，$\mathfrak m$ 中的 $M$-正则序列经任意置换仍然正则。去掉局部性就不一定了。例如在 $k[x,y,z]$ 中考虑
$$
(x(y-1),y,z(y-1)).
$$
$y$ 与 $x(y-1)$ 没有非常数公因子，模去前两项后得到 $k[z]$，第三项变为 $-z$。所以原序列正则。若交换后两项，则在 $k[x,y,z]/(x(y-1))$ 中，乘以 $z(y-1)$ 会把非零元 $x$ 送到零。

## 关联

**局部上同调.** 把支撑限制在闭点，也能从局部上同调读出深度。
$$
\operatorname{depth}_R(M)=\min\{j\ge 0\mid H^j_{\mathfrak m}(M)\ne 0\}.
$$
例如，Noether 正规整环 $A$ 满足 [[serre-normality-criterion|Serre 条件]] $(S_2)$，即对每个素理想 $\mathfrak p$ 都有
$$
\operatorname{depth}(A_{\mathfrak p})\ge\min(2,\dim A_{\mathfrak p}).
$$
因此若 $Z\subseteq X=\operatorname{Spec}A$ 是余维数至少为 $2$ 的闭集，则以 $Z$ 为支撑的局部上同调在第 $0$、$1$ 次都消失。由局部上同调长正合列，限制映射 $A\to\Gamma(X\setminus Z,\mathcal O_X)$ 是同构，即开补上的正则函数都能唯一延拓到 $X$。

**纯性变换.** 考虑正则闭浸入 $i\colon Z\hookrightarrow X$ 对[[exceptional-pullback|反常拉回]]的影响。设 $X,Z$ 拟紧拟分离，$\mathbb L_i$ 是相对余切复形。对稳定母题同伦范畴中的对象 $E\in\mathsf{SH}(X)$，$i$ 的基本类给出[[purity-transformation|纯性变换]]
$$
\Sigma^{\mathbb L_i}i^*E\longrightarrow i^!E.
$$
局部环的深度不足以判定这个映射是否为等价。若 $X,Z$ 都在同一基概形上光滑，$i$ 为基概形上的态射，且 $E$ 从基概形拉回，则由稳定化的[[homotopy-purity|同伦纯性]]和伴随可知它是等价。

# depth

In the local ring $A=k[x,y]_{(x,y)}$ of the plane at the origin, multiplication by $x$ is injective. Modulo $x$ we get $k[y]_{(y)}$, in which multiplication by $y$ is still injective. Taking the quotient by $y$ leaves the field $k$. Every element of the original maximal ideal now acts by zero, so none can act injectively.

In general, how many times can we choose an element of the maximal ideal that is a nonzerodivisor on the current quotient and then divide it out? The largest possible number of steps is the **depth** of the local ring. We can ask the same question about a module by testing injectivity on successive quotient modules.

## Definition

Let $(R,\mathfrak m)$ be a [[noetherian|Noetherian local ring]] and $M$ a nonzero finitely generated $R$-module. Given $f_1,\ldots,f_r\in\mathfrak m$, set $M_0=M$ and $M_j=M/(f_1,\ldots,f_j)M$. The sequence is [[regular-sequence|$M$-regular]] if for every $1\le j\le r$ the map
$$
M_{j-1}\xrightarrow{\ \cdot f_j\ }M_{j-1}
$$
is injective. This includes the empty sequence.

The **depth** $\operatorname{depth}_R(M)$ of $M$ is the supremum of the lengths of all $M$-regular sequences in $\mathfrak m$.
The depth of the ring is $\operatorname{depth}(R)=\operatorname{depth}_R(R)$.

## Equivalent characterizations

An $M$-regular sequence in $\mathfrak m$ is maximal if no further element of $\mathfrak m$ can be appended. Every such maximal sequence has the same length. With $k=R/\mathfrak m$, this length is
$$
\operatorname{depth}_R(M)=\min\{j\ge0\mid \operatorname{Ext}_R^j(k,M)\ne0\}.
$$

**Proof.** Each quotient module is nonzero by [[nakayama-lemma|Nakayama’s lemma]]. An element in the ideal generated by the preceding terms would act by zero on $M_{j-1}$. Thus the ideal grows strictly with each new term, and the process must stop since $R$ is Noetherian.

When is there no possible first term? The zero divisors on $M$ form the union of its finitely many [[associated-prime-ideal|associated primes]]. By prime avoidance, $\mathfrak m$ lies in this union precisely when it is itself associated. This means there is a nonzero $u\in M$ with $\mathfrak m u=0$, or equivalently a nonzero map $k\to M$ sending $1$ to $u$. Thus the first nonzero group already occurs in degree zero.

Now suppose we have chosen a first term $f$. Put $N=M/fM$ and abbreviate $E^j(V)=\operatorname{Ext}^j_R(k,V)$. The short exact sequence
$$
0\longrightarrow M\xrightarrow{\cdot f}M\longrightarrow N\longrightarrow0
$$
gives the following segment of the long exact sequence.

![Part of the long exact sequence in Ext, with zero multiplication maps at both ends.](#fig-1)
*Multiplication by $f$ in either argument induces the same map on $\operatorname{Ext}$. Both outer arrows vanish because $fk=0$.*

Suppose $E^d(N)$ is the first nonzero group for $N$. For $0\le j<d$, exactness gives $E^j(M)=E^{j+1}(M)=0$. We also have $E^0(M)=0$ directly from injectivity of multiplication by $f$, so $E^d(M)=0$ even if $d=0$. Taking $j=d$ gives an isomorphism
$$
E^d(N)\xrightarrow[\sim]{\delta}E^{d+1}(M).
$$
Working back from the final quotient, the first nonzero degree increases by one at every step. The length of any maximal sequence is therefore determined by $M$ alone.

## Examples

**Two curves.** The sequence $(x,y)$ in the opening example is maximal, so the local ring of the plane at the origin has depth $2$. Does depth still agree with dimension for curves in that plane? Consider two one-dimensional local rings at the origin,
$$
R=k[x,y]_{(x,y)}/(x^2,xy),\qquad S=k[x,y]_{(x,y)}/(xy).
$$

In $R$ the maximal ideal kills the nonzero class of $x$, so $\operatorname{depth}(R)=0$. In $S$ a function is determined by its restrictions to the coordinate axes. The restrictions of $x+y$ are $x$ and $y$, both nonzerodivisors on their respective axes, so $x+y$ is a nonzerodivisor in $S$. Modulo $x+y$ we get $k[x]_{(x)}/(x^2)$, where the maximal ideal kills the nonzero class of $x$. Exactly one step is possible, and $\operatorname{depth}(S)=1$.

**Two planes meeting only at the origin.** The ring $R$ above has a nonzero nilpotent. Even a reduced ring can have depth smaller than its dimension. In affine four-space take the union of the planes $V(x,y)$ and $V(z,w)$. With $\mathfrak n=(x,y,z,w)$, its local ring at the origin is
$$
T=k[x,y,z,w]_{\mathfrak n}/(xz,xw,yz,yw).
$$
Restricting to the two components as before shows that $x+z$ is a nonzerodivisor. Substituting $z=-x$ gives
$$
T/(x+z)\cong k[x,y,w]_{(x,y,w)}/(x^2,xy,xw,yw).
$$

![A hyperplane section of the union of the two planes gives two lines with an embedded point at their intersection.](#fig-2)
*The horizontal arrow is the quotient map of local rings. The reduced section is given by $x=yw=0$. The red dot on the right marks the embedded point.*

The section has the same underlying space as two intersecting lines, but the quotient also contains the nonzero class $[x]$. Every element of the maximal ideal $\mathfrak m=(x,y,w)$ kills it. Thus $x+z$ cannot be extended and $\operatorname{depth}(T)=1<\dim(T)=2$.

## Properties

**An upper bound.** Write $\dim M$ for the dimension of the support of $M$. If $f\in\mathfrak m$ is a nonzerodivisor on $M$, passing to $M/fM$ lowers both depth and dimension by one. More precisely, for $\mathfrak p\in\operatorname{Ass}_R(M)$, every prime minimal over $\mathfrak p+(f)$ belongs to $\operatorname{Ass}_R(M/fM)$ and strictly contains $\mathfrak p$. Repeating this construction along a regular sequence gives a strictly increasing chain of primes starting at $\mathfrak p$. Hence
$$
\operatorname{depth}_R(M)\le\min_{\mathfrak p\in\operatorname{Ass}_R(M)}\dim(R/\mathfrak p)\le\dim M.
$$

**Equality with dimension.** A ring $R$ as above is [[cohen-macaulay-ring|Cohen–Macaulay]] if $\operatorname{depth}(R)=\dim R$. Every regular local ring is Cohen–Macaulay since a regular system of parameters is a regular sequence of length $\dim R$.

**Auslander–Buchsbaum formula.** If $M$ has finite projective dimension, then
$$
\operatorname{pd}_R(M) + \operatorname{depth}_R(M) = \operatorname{depth}(R).
$$
For example, let $R$ be regular local and $I$ generated by a regular sequence of length $c$. The quotient has depth and dimension $\dim R-c$. The Koszul complex gives a finite free resolution of $R/I$, so the formula applies and yields $\operatorname{pd}_R(R/I)=c$. This is the [[codimension|codimension]] of the [[regular-closed-immersion|regular closed immersion]] $\operatorname{Spec}(R/I)\hookrightarrow\operatorname{Spec}R$.

**Order of the terms.** Under our local hypotheses any permutation of an $M$-regular sequence in $\mathfrak m$ is regular. This can fail over a nonlocal ring. For instance, in $k[x,y,z]$ consider
$$
(x(y-1),y,z(y-1)).
$$
The element $y$ is relatively prime to $x(y-1)$. Modulo the first two terms we obtain $k[z]$, and the last term becomes $-z$. Thus the sequence is regular. If we interchange the last two terms, multiplication by $z(y-1)$ kills the nonzero class of $x$ in $k[x,y,z]/(x(y-1))$.

## Connections

**Local cohomology.** Depth can also be read off from local cohomology supported at the closed point.
$$
\operatorname{depth}_R(M)=\min\{j\ge 0\mid H^j_{\mathfrak m}(M)\ne 0\}.
$$
For example, a Noetherian normal domain $A$ satisfies [[serre-normality-criterion|Serre’s condition]] $(S_2)$, i.e., for every prime $\mathfrak p$,
$$
\operatorname{depth}(A_{\mathfrak p})\ge\min(2,\dim A_{\mathfrak p}).
$$
If $Z\subseteq X=\operatorname{Spec}A$ is closed of codimension at least $2$, this bound forces local cohomology with support in $Z$ to vanish in degrees $0$ and $1$. The long exact sequence for local cohomology then makes restriction $A\to\Gamma(X\setminus Z,\mathcal O_X)$ an isomorphism. Every regular function on the complement extends uniquely to $X$.

**Purity.** For a regular closed immersion $i\colon Z\hookrightarrow X$, consider the [[exceptional-pullback|exceptional pullback]]. Suppose $X$ and $Z$ are quasi-compact and quasi-separated and let $\mathbb L_i$ be the relative cotangent complex. For an object $E$ of the stable motivic homotopy category $\mathsf{SH}(X)$, the fundamental class of $i$ gives the [[purity-transformation|purity transformation]]
$$
\Sigma^{\mathbb L_i}i^*E\longrightarrow i^!E.
$$
Local depths alone do not determine whether this map is an equivalence. It is an equivalence by stabilized [[homotopy-purity|homotopy purity]] and adjunction when $X$ and $Z$ are smooth over a common base, $i$ is a morphism over that base, and $E$ is pulled back from the base.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=1.5em,row sep=1.45em]
E^j(M) \arrow[r,"0"] & E^j(M) \arrow[r] & E^j(N) \arrow[d,"\delta"]\\
& E^{j+1}(M) & E^{j+1}(M)\arrow[l,"0"']
\end{tikzcd}
```

```tikz fig-2 zh
\begin{tikzpicture}[scale=0.96, >=Latex]
  % Left: two 2D planes meeting at a single origin point
  \fill[teal!8] (-2.95,-0.55) -- (-1.65,-0.85) -- (-0.85,0.25) -- (-2.15,0.55) -- cycle;
  \draw[teal!65!black, thick] (-2.95,-0.55) -- (-1.65,-0.85) -- (-0.85,0.25) -- (-2.15,0.55) -- cycle;
  \fill[teal!8] (-2.25,-0.95) -- (-1.55,-0.25) -- (-1.55,1.05) -- (-2.25,0.35) -- cycle;
  \draw[teal!65!black, thick] (-2.25,-0.95) -- (-1.55,-0.25) -- (-1.55,1.05) -- (-2.25,0.35) -- cycle;
  \fill[red!62!black] (-1.90,-0.15) circle (2.3pt);
  \node[below, font=\small] at (-1.90,-1.05) {$T\ (\dim = 2)$};
  % Quotient arrow by x+z
  \draw[->, thick, teal!65!black] (-0.45,0.0) -- node[above, font=\small] {$\text{模去}\ (x+z)$} (1.35,0.0);
  % Right: 1D quotient curve with embedded nilpotent point at origin
  \begin{scope}[shift={(3.05,-0.10)}]
    \draw[teal!65!black, very thick] (-1.05,0.72) -- (1.05,-0.72) (-1.05,-0.72) -- (1.05,0.72);
    \draw[->, red!62!black, thick] (0,0) -- (0,0.66);
    \fill[red!62!black] (0,0) circle (2.5pt);
    \node[above, font=\small, text=red!62!black] at (0,0.66) {$\mathfrak m\cdot[x]=0$};
    \node[below, font=\small] at (0,-0.88) {$T/(x+z)\ (\operatorname{depth} = 0)$};
  \end{scope}
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[scale=0.96, >=Latex]
  % Left: two 2D planes meeting at a single origin point
  \fill[teal!8] (-2.95,-0.55) -- (-1.65,-0.85) -- (-0.85,0.25) -- (-2.15,0.55) -- cycle;
  \draw[teal!65!black, thick] (-2.95,-0.55) -- (-1.65,-0.85) -- (-0.85,0.25) -- (-2.15,0.55) -- cycle;
  \fill[teal!8] (-2.25,-0.95) -- (-1.55,-0.25) -- (-1.55,1.05) -- (-2.25,0.35) -- cycle;
  \draw[teal!65!black, thick] (-2.25,-0.95) -- (-1.55,-0.25) -- (-1.55,1.05) -- (-2.25,0.35) -- cycle;
  \fill[red!62!black] (-1.90,-0.15) circle (2.3pt);
  \node[below, font=\small] at (-1.90,-1.05) {$T\ (\dim = 2)$};
  % Quotient arrow by x+z
  \draw[->, thick, teal!65!black] (-0.45,0.0) -- node[above, font=\small] {$\text{mod}\ (x+z)$} (1.35,0.0);
  % Right: 1D quotient curve with embedded nilpotent point at origin
  \begin{scope}[shift={(3.05,-0.10)}]
    \draw[teal!65!black, very thick] (-1.05,0.72) -- (1.05,-0.72) (-1.05,-0.72) -- (1.05,0.72);
    \draw[->, red!62!black, thick] (0,0) -- (0,0.66);
    \fill[red!62!black] (0,0) circle (2.5pt);
    \node[above, font=\small, text=red!62!black] at (0,0.66) {$\mathfrak m\cdot[x]=0$};
    \node[below, font=\small] at (0,-0.88) {$T/(x+z)\ (\operatorname{depth} = 0)$};
  \end{scope}
\end{tikzpicture}
```

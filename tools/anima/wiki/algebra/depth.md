+++
order = 19
catalog_order = 41
related = ["associated-prime-ideal", "codimension", "noetherian", "regular-scheme", "regular-closed-immersion", "regular-sequence"]
glossary = ["I:depth"]
tags = ["GAK4", "GU4A"]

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

设 $k$ 是域。在平面原点的局部环 $A=k[x,y]_{(x,y)}$ 中，先令 $x=0$，再令 $y=0$，得到两个商环
$$
A/(x)\cong k[y]_{(y)},\qquad A/(x,y)\cong k.
$$
每次取商前，先看乘以即将模去的元素是否为单射。在 $A$ 中乘以 $x$ 是单射，因为 $A$ 是整环。模去 $x$ 后，所得的环仍是整环，其中 $y$ 非零，因而乘以 $y$ 也是单射。到了 $k$，原来极大理想中的每个元素都作用为零，不能再这样取商了。

如果从一开始就改选别的元素，能否多取几次商？我们仍要求每次选的元素都属于极大理想，而且在当前的商环上乘以这个元素是单射。这样最多能选出的元素个数就是局部环的**深度**。对模也可以问同样的问题，只需在每一步的商模上检验乘法是否为单射。

## 定义

设 $(R,\mathfrak m)$ 是 [[noetherian|Noether 局部环]]，$M$ 是非零有限生成 $R$-模。对 $f_1,\ldots,f_r\in\mathfrak m$，记 $M_0=M$，$M_j=M/(f_1,\ldots,f_j)M$。若对每个 $1\le j\le r$，乘法
$$
M_{j-1}\xrightarrow{\ \cdot f_j\ }M_{j-1}
$$
都是单射，就称 $(f_1,\ldots,f_r)$ 为 [[regular-sequence|$M$-正则序列]]。由 [[nakayama-lemma|Nakayama 引理]]，每个 $M_j$ 都非零。空序列也算正则序列。

$M$ 的**深度** $\operatorname{depth}_R(M)$ 是 $\mathfrak m$ 中所有 $M$-正则序列的长度的上确界。取 $M=R$，就得到环的深度 $\operatorname{depth}(R)$。

## 等价刻画

若从 $\mathfrak m$ 中再选任何元素接在序列末尾都不能保持正则性，就称这条 $M$-正则序列为极大 $M$-正则序列。所有这样的序列都一样长。记 $k=R/\mathfrak m$，它们的共同长度为
$$
\operatorname{depth}_R(M)=\min\{j\ge0\mid \operatorname{Ext}_R^j(k,M)\ne0\}.
$$

**证明.** $\mathfrak m$ 中的每条 $M$-正则序列都能延长为极大正则序列。事实上，若新选的 $f_j$ 属于前面各项生成的理想，它就会在非零的 $M_{j-1}$ 上作用为零。因而每添一项，这个理想都严格增大。由于 $R$ 是 Noether 环，这样的升链必在有限步后终止。

固定一条极大序列。要从最后得到的商模往回推，先看一个非零有限生成模 $V$ 什么时候连第一项都选不出。$V$ 上的零因子构成有限多个[[associated-prime-ideal|相伴素理想]]的并。由素理想回避引理，$\mathfrak m$ 落在这个并里当且仅当它本身就是相伴素理想。换言之，存在非零元 $v\in V$ 使得 $\mathfrak m v=0$。把 $1\in k$ 送到这样的 $v$，即得非零同态 $k\to V$，反过来也一样。所以
$$
\operatorname{depth}_R(V)=0\iff\operatorname{Hom}_R(k,V)\ne0.
$$

再看取一次商的影响。设 $f\in\mathfrak m$ 在 $M$ 上是非零因子，令 $N=M/fM$，简记 $E^j(V)=\operatorname{Ext}^j_R(k,V)$。由短正合列
$$
0\longrightarrow M\xrightarrow{\cdot f}M\longrightarrow N\longrightarrow0
$$
得到下面这段长正合列。

![由乘以 f 和取商诱导的 Ext 长正合列，两端的乘法都为零。](#fig-1)
*在 $\operatorname{Ext}$ 的任一变量上乘以 $f$ 都诱导同一个映射。由于 $fk=0$，两端的映射都为零。*

于是对每个 $j\ge0$，都可以从图中截出短正合列
$$
0\longrightarrow E^j(M)\longrightarrow E^j(N)
\xrightarrow{\delta}E^{j+1}(M)\longrightarrow0.
$$
设 $E^d(N)$ 是 $N$ 的首个非零 Ext 群。对 $j<d$，中间项为零，故两旁也为零。又因 $f$ 零化 $k$，在 $M$ 上却是非零因子，故 $E^0(M)=\operatorname{Hom}_R(k,M)=0$。这样即使 $d=0$，也有 $E^d(M)=0$。取 $j=d$，连接同态给出同构
$$
E^d(N)\xrightarrow[\sim]{\delta}E^{d+1}(M).
$$
极大序列不能再延长，所以最后的商模深度为零。由刚才的判据，它的第一个非零 Ext 群出现在零次。每退回一步，首次非零的次数就增加 $1$。回到 $M$ 时，这个次数便等于所选序列的长度。它只由 $M$ 决定，因而每条极大序列都达到了定义中的上确界。

## 例子

**两个一维局部环.** 开头的 $(x,y)$ 已经不能延长。由极大序列等长可知，从一开始改选别的元素也只能选两项。因此平面在原点的局部环深度为 $2$，恰好等于它的维数。维数相同的局部环，深度也相同吗？仍记 $A=k[x,y]_{(x,y)}$，比较两个商环
$$
R=A/(x^2,xy),\qquad S=A/(xy).
$$

$R$ 的既约化是 $k[y]_{(y)}$，所以 $\dim R=1$。取 $y=0$ 后，$x$ 在 $k[x]_{(x)}/(x^2)$ 中仍非零，故它在 $R$ 中也非零。但无论乘以 $x$ 还是 $y$，结果都为零。于是极大理想零化了一个非零元，$\operatorname{depth}(R)=0$。

$S$ 对应于两条坐标轴的并，也是一维的。由于 $(x)\cap(y)=(xy)$，函数由它在两条轴上的限制决定。$x+y$ 在两轴上分别限制为 $x$ 和 $y$，都是非零因子，因此它在 $S$ 中也是非零因子。模去 $x+y$ 得到 $k[x]_{(x)}/(x^2)$，其中极大理想零化非零元 $x$。所以只含 $x+y$ 的正则序列已是极大的，$\operatorname{depth}(S)=1$。

**只交于原点的两个平面.** 上例中 $R$ 有非零幂零元。若环是既约的，深度仍可能小于维数。取四维仿射空间中两个平面 $V(x,y)$ 和 $V(z,w)$ 的并。记 $\mathfrak n=(x,y,z,w)$，这个并在原点的局部环为
$$
T=k[x,y,z,w]_{\mathfrak n}/(xz,xw,yz,yw).
$$
$x+z$ 限制到两个平面后分别为 $z$ 和 $x$。和两条坐标轴的情形一样，这说明 $x+z$ 是非零因子。取超平面 $x+z=0$ 与这个并的交，代入 $z=-x$ 得
$$
T/(x+z)\cong k[x,y,w]_{(x,y,w)}/(x^2,xy,xw,yw).
$$

![左侧两平面的并取超平面截面，右侧两条直线交于带嵌入点的原点。](#fig-2)
*横箭头表示局部环的商映射。截面的既约化由 $x=yw=0$ 给出。右图的红点标出嵌入点。*

再令 $y=w=0$，仍有 $x^2=0$ 而 $x\ne0$。所以截面上 $x$ 的剩余类 $[x]$ 非零。由截面的方程可见，极大理想 $\mathfrak m=(x,y,w)$ 零化了 $[x]$。于是 $x+z$ 后面不能再添一项，$\operatorname{depth}(T)=1<\dim(T)=2$。

## 性质

**深度的上界.** 记 $\dim M$ 为 $M$ 的支撑的维数。若 $f\in\mathfrak m$ 是 $M$ 上的非零因子，则 $M/fM$ 的深度和维数都比 $M$ 的小 $1$。沿正则序列反复取商可知 $\operatorname{depth}_R(M)\le\dim M$。

上例中的嵌入点提示我们，还应当考察各个相伴素理想所定义的闭子集。设 $\mathfrak p\in\operatorname{Ass}_R(M)$。在包含 $\mathfrak p+(f)$ 的素理想中取一个极小元 $\mathfrak q$，则 $\mathfrak q\in\operatorname{Ass}_R(M/fM)$。又因 $f\notin\mathfrak p$，有 $\mathfrak p\subsetneq\mathfrak q$。沿一条极大正则序列逐项这样选取，就得到从 $\mathfrak p$ 开始、长度为 $\operatorname{depth}_R(M)$ 的严格递增素理想链。因此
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
多项式 $y$ 与 $x(y-1)$ 互素，因此模去第一项后，$y$ 仍是非零因子。再模去 $y$ 得到 $k[z]$，第三项变为 $-z$。所以原序列正则。若交换后两项，则在 $k[x,y,z]/(x(y-1))$ 中，乘以 $z(y-1)$ 会把非零元 $x$ 送到零。

## 关联

**局部上同调.** 深度也等于以闭点为支撑的局部上同调首次非零的次数。
$$
\operatorname{depth}_R(M)=\min\{j\ge 0\mid H^j_{\mathfrak m}(M)\ne 0\}.
$$
这个结论也能用来判断正则函数何时可以延拓。设 $A$ 是 Noether 正规整环。由 [[serre-normality-criterion|Serre 正规性判准]]，$A$ 满足 $(S_2)$，即对每个素理想 $\mathfrak p$ 都有
$$
\operatorname{depth}(A_{\mathfrak p})\ge\min(2,\dim A_{\mathfrak p}).
$$
设 $Z=V(I)\subseteq X=\operatorname{Spec}A$ 是余维数至少为 $2$ 的非空闭集。由于 $I\ne0$ 且 $A$ 是整环，任取非零元 $f\in I$ 就是非零因子。对每个 $\mathfrak p\in Z$，局部环 $A_{\mathfrak p}$ 的深度都至少为 $2$。模去 $f$ 后，$(A/(f))_{\mathfrak p}$ 的深度仍至少为 $1$。

若这样的 $\mathfrak p$ 是 $A/(f)$ 的相伴素理想，局部化后极大理想仍相伴，深度便为零。因此 $A/(f)$ 的相伴素理想没有一个包含 $I$。由素理想回避引理，可以从 $I$ 中再选出一个在 $A/(f)$ 上的非零因子。

也就是说，$I$ 中有长度为 $2$ 的正则序列。和极大理想的情形一样，$I$ 中正则序列的最大长度等于 $H^j_I(A)$ 首次非零的次数，所以 $H^0_I(A)=H^1_I(A)=0$。记 $U=X\setminus Z$。由正合列
$$
0\to H^0_I(A)\to A\to\Gamma(U,\mathcal O_U)\to H^1_I(A)\to0
$$
可知，$U$ 上的每个正则函数都能唯一延拓到 $X$。

**纯性变换.** 正则序列的长度给出了前面正则闭浸入的余维数。在稳定母题同伦论中，即使固定了这个闭浸入，能否由拉回算出[[exceptional-pullback|反常拉回]]还与系数有关。设 $i\colon Z\hookrightarrow X$ 是拟紧拟分离概形之间的正则闭浸入，记 $\mathbb L_i$ 为相对余切复形。对 $E\in\mathsf{SH}(X)$，$i$ 的基本类给出[[purity-transformation|纯性变换]]
$$
\Sigma^{\mathbb L_i}i^*E\longrightarrow i^!E.
$$
若 $X,Z$ 在同一基概形 $S$ 上光滑，$i$ 是 $S$ 上的态射，且 $E$ 从 $S$ 拉回，则由稳定化的[[homotopy-purity|同伦纯性]]和伴随可知这是等价。

例如取 $S=\operatorname{Spec}\mathbb C$，$i$ 为原点到仿射直线的闭浸入。上面的结论适用于单位对象。若改取 $E=i_*\mathbb 1_Z$，由 $i_*$ 的全忠实性可得 $i^*E\simeq i^!E\simeq\mathbb 1_Z$。由于法丛是平凡线丛，左边是 Thom 对象的张量逆 $\mathbb T_Z^{-1}$，右边是 $\mathbb 1_Z$。作[[betti-realization|复 Betti 实现]]分别得到 $\Sigma^{-2}\mathbb S$ 和 $\mathbb S$，二者不等价。因此只知道局部环的深度还不能判定纯性变换是否为等价。

# depth

Let $k$ be a field. In the local ring $A=k[x,y]_{(x,y)}$ of the plane at the origin, set $x=0$ and then $y=0$. The successive quotients are
$$
A/(x)\cong k[y]_{(y)},\qquad A/(x,y)\cong k.
$$
Before taking each quotient, consider multiplication by the element we are about to set equal to zero. Multiplication by $x$ is injective in the domain $A$. Modulo $x$ we still have a domain and $y$ is nonzero, so multiplication by $y$ is injective as well. Once we reach $k$, every element of the original maximal ideal acts by zero.

Could we take more steps by choosing different elements from the outset? At each step we choose an element of the maximal ideal that acts injectively on the current quotient, then take the quotient by that element. The largest possible number of steps is the **depth** of the local ring. The same question makes sense for a module, using successive quotient modules.

## Definition

Let $(R,\mathfrak m)$ be a [[noetherian|Noetherian local ring]] and $M$ a nonzero finitely generated $R$-module. Given $f_1,\ldots,f_r\in\mathfrak m$, set $M_0=M$ and $M_j=M/(f_1,\ldots,f_j)M$. The sequence is [[regular-sequence|$M$-regular]] if for every $1\le j\le r$ the map
$$
M_{j-1}\xrightarrow{\ \cdot f_j\ }M_{j-1}
$$
is injective. Each $M_j$ is nonzero by [[nakayama-lemma|Nakayama’s lemma]]. The empty sequence is regular as well.

The **depth** $\operatorname{depth}_R(M)$ of $M$ is the supremum of the lengths of all $M$-regular sequences in $\mathfrak m$.
The depth of the ring is $\operatorname{depth}(R)=\operatorname{depth}_R(R)$.

## Equivalent characterizations

An $M$-regular sequence in $\mathfrak m$ is maximal if no further element of $\mathfrak m$ can be appended. Every such maximal sequence has the same length. With $k=R/\mathfrak m$, this length is
$$
\operatorname{depth}_R(M)=\min\{j\ge0\mid \operatorname{Ext}_R^j(k,M)\ne0\}.
$$

**Proof.** Every $M$-regular sequence in $\mathfrak m$ extends to a maximal one. An element in the ideal generated by the preceding terms would act by zero on the nonzero module $M_{j-1}$. Thus the ideal grows strictly with each new term. This ascending chain must terminate since $R$ is Noetherian.

Fix a maximal sequence. To work backwards from the final quotient, first ask when a nonzero finitely generated module $V$ admits no first term. The zero divisors on $V$ form the union of its finitely many [[associated-prime-ideal|associated primes]]. By prime avoidance, $\mathfrak m$ lies in this union precisely when it is itself associated. This means there is a nonzero $v\in V$ with $\mathfrak m v=0$, or equivalently a nonzero map $k\to V$ sending $1$ to $v$. Thus
$$
\operatorname{depth}_R(V)=0\iff\operatorname{Hom}_R(k,V)\ne0.
$$

Now consider a single step. Let $f\in\mathfrak m$ be a nonzerodivisor on $M$, put $N=M/fM$, and write $E^j(V)=\operatorname{Ext}^j_R(k,V)$. The short exact sequence
$$
0\longrightarrow M\xrightarrow{\cdot f}M\longrightarrow N\longrightarrow0
$$
gives the following segment of the long exact sequence.

![Part of the long exact sequence in Ext, with zero multiplication maps at both ends.](#fig-1)
*Multiplication by $f$ in either argument induces the same map on $\operatorname{Ext}$. Both outer arrows vanish because $fk=0$.*

For each $j\ge0$ we can therefore extract a short exact sequence
$$
0\longrightarrow E^j(M)\longrightarrow E^j(N)
\xrightarrow{\delta}E^{j+1}(M)\longrightarrow0.
$$
Suppose $E^d(N)$ is the first nonzero Ext group for $N$. For $j<d$, the middle term vanishes, so both adjacent terms vanish as well. We also have $E^0(M)=\operatorname{Hom}_R(k,M)=0$ because $f$ kills $k$ and acts injectively on $M$. Thus $E^d(M)=0$ even for $d=0$. At $j=d$ the connecting map gives an isomorphism
$$
E^d(N)\xrightarrow[\sim]{\delta}E^{d+1}(M).
$$
Since a maximal sequence cannot be extended, its final quotient has depth zero. By the criterion above, the first nonzero Ext group for this quotient occurs in degree zero. Working backwards raises this degree by one at every step. When we reach $M$, it is therefore the length of our sequence. This degree depends only on $M$, so every maximal sequence attains the supremum in the definition.

## Examples

**Two one-dimensional local rings.** The sequence $(x,y)$ in the opening example is maximal. Since all maximal sequences have the same length, no other choice can give a longer one. The local ring of the plane at the origin thus has depth $2$, equal to its dimension. Does the dimension of a local ring determine its depth? With $A=k[x,y]_{(x,y)}$ as before, compare the quotients
$$
R=A/(x^2,xy),\qquad S=A/(xy).
$$

The reduction of $R$ is $k[y]_{(y)}$, so $\dim R=1$. The class of $x$ remains nonzero in $k[x]_{(x)}/(x^2)$ after setting $y=0$, so it is nonzero in $R$. Both $x$ and $y$ kill it. Thus the maximal ideal annihilates a nonzero element, and $\operatorname{depth}(R)=0$.

The ring $S$ describes the union of the two coordinate axes and also has dimension one. Since $(x)\cap(y)=(xy)$, a function is determined by its restrictions to the axes. The restrictions of $x+y$ are $x$ and $y$, both nonzerodivisors on their respective axes, so $x+y$ is a nonzerodivisor in $S$. Modulo $x+y$ we get $k[x]_{(x)}/(x^2)$, where the maximal ideal kills the nonzero class of $x$. The one-term sequence $x+y$ is maximal, so $\operatorname{depth}(S)=1$.

**Two planes meeting only at the origin.** The ring $R$ above has a nonzero nilpotent. Even a reduced ring can have depth smaller than its dimension. In affine four-space take the union of the planes $V(x,y)$ and $V(z,w)$. With $\mathfrak n=(x,y,z,w)$, its local ring at the origin is
$$
T=k[x,y,z,w]_{\mathfrak n}/(xz,xw,yz,yw).
$$
The restrictions of $x+z$ to the two planes are $z$ and $x$, respectively. As for the two axes, this shows that $x+z$ is a nonzerodivisor. To intersect the union with the hyperplane $x+z=0$, substitute $z=-x$. This gives
$$
T/(x+z)\cong k[x,y,w]_{(x,y,w)}/(x^2,xy,xw,yw).
$$

![A hyperplane section of the union of the two planes gives two lines with an embedded point at their intersection.](#fig-2)
*The horizontal arrow is the quotient map of local rings. The reduced section is given by $x=yw=0$. The red dot on the right marks the embedded point.*

Even after setting $y=w=0$, we have $x^2=0$ and $x\ne0$. The section therefore has a nonzero class $[x]$ supported at the intersection of the two lines. The maximal ideal $\mathfrak m=(x,y,w)$ kills this class. Thus the sequence $x+z$ cannot be extended and $\operatorname{depth}(T)=1<\dim(T)=2$.

## Properties

**An upper bound.** Let $\dim M$ denote the dimension of the support of $M$. If $f\in\mathfrak m$ is a nonzerodivisor on $M$, passing to $M/fM$ lowers both depth and dimension by one. Repeating this along a regular sequence gives $\operatorname{depth}_R(M)\le\dim M$.

The embedded point in the last example suggests looking at the closed subsets defined by individual associated primes. Fix $\mathfrak p\in\operatorname{Ass}_R(M)$. Every prime $\mathfrak q$ minimal over $\mathfrak p+(f)$ belongs to $\operatorname{Ass}_R(M/fM)$. Since $f\notin\mathfrak p$, we have $\mathfrak p\subsetneq\mathfrak q$. Repeating this construction along a maximal regular sequence gives a strictly increasing chain of primes of length $\operatorname{depth}_R(M)$ starting at $\mathfrak p$. Hence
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
The element $y$ is relatively prime to $x(y-1)$, so it is a nonzerodivisor modulo the first term. Taking the quotient by $y$ as well gives $k[z]$, in which the last term becomes $-z$. Thus the sequence is regular. If we interchange the last two terms, multiplication by $z(y-1)$ kills the nonzero class of $x$ in $k[x,y,z]/(x(y-1))$.

## Connections

**Local cohomology.** Depth is also the first degree in which local cohomology supported at the closed point is nonzero.
$$
\operatorname{depth}_R(M)=\min\{j\ge 0\mid H^j_{\mathfrak m}(M)\ne 0\}.
$$
This description helps explain when regular functions extend across a closed subset. Let $A$ be a Noetherian normal domain. By [[serre-normality-criterion|Serre’s normality criterion]], $A$ satisfies $(S_2)$, so for every prime $\mathfrak p$ we have
$$
\operatorname{depth}(A_{\mathfrak p})\ge\min(2,\dim A_{\mathfrak p}).
$$
Let $Z=V(I)\subseteq X=\operatorname{Spec}A$ be a nonempty closed subset of codimension at least $2$. Choose a nonzero $f\in I$. It is a nonzerodivisor since $A$ is a domain. For every $\mathfrak p\in Z$ the local ring $A_{\mathfrak p}$ has depth at least $2$, so $(A/(f))_{\mathfrak p}$ has depth at least $1$.

If such a prime $\mathfrak p$ were associated to $A/(f)$, the maximal ideal would be associated after localization, forcing the depth to be zero. Thus no associated prime of $A/(f)$ contains $I$. By prime avoidance we can choose a second element of $I$ that is a nonzerodivisor on $A/(f)$.

We have found a regular sequence of length two in $I$. As for the maximal ideal, the maximum length of a regular sequence in $I$ equals the first degree $j$ with $H^j_I(A)\ne0$. Hence $H^0_I(A)=H^1_I(A)=0$. Put $U=X\setminus Z$. The exact sequence
$$
0\to H^0_I(A)\to A\to\Gamma(U,\mathcal O_U)\to H^1_I(A)\to0
$$
now shows that every regular function on $U$ extends uniquely to $X$.

**Purity.** The length of the regular sequence gave the codimension of the regular closed immersion above. In stable motivic homotopy theory, even with the immersion fixed, the comparison between pullback and [[exceptional-pullback|exceptional pullback]] depends on the coefficients. Let $i\colon Z\hookrightarrow X$ be a regular closed immersion of quasi-compact quasi-separated schemes, with relative cotangent complex $\mathbb L_i$. For $E\in\mathsf{SH}(X)$, the fundamental class of $i$ gives the [[purity-transformation|purity transformation]]
$$
\Sigma^{\mathbb L_i}i^*E\longrightarrow i^!E.
$$
It is an equivalence by stabilized [[homotopy-purity|homotopy purity]] and adjunction when $X$ and $Z$ are smooth over a common base $S$, $i$ is a morphism over $S$, and $E$ is pulled back from $S$.

For instance, take $S=\operatorname{Spec}\mathbb C$ and let $i$ be the inclusion of the origin in the affine line. The result applies to the unit object. Now take $E=i_*\mathbb 1_Z$. Since $i_*$ is fully faithful, $i^*E\simeq i^!E\simeq\mathbb 1_Z$. The normal bundle is a trivial line, so the left side is the tensor inverse $\mathbb T_Z^{-1}$ of its Thom object and the right side is $\mathbb 1_Z$. Their [[betti-realization|complex Betti realizations]] are $\Sigma^{-2}\mathbb S$ and $\mathbb S$, which are inequivalent. Thus local depths alone do not determine whether the purity transformation is an equivalence.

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

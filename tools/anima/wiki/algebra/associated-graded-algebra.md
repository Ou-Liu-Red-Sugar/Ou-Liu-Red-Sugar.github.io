+++
order = 12
catalog_order = 10
related = ["associated-graded-object", "filtration", "rees-algebra", "normal-cone", "deformation-to-the-normal-cone", "regular-closed-immersion"]
glossary = ["I:associated graded algebra"]
tags = ["GYBP"]

[[references]]
author = "The Stacks Project Authors"
title = "Completion"
url = "https://stacks.math.columbia.edu/tag/00M9"
lang = "en"
locators = [{ locator = "§10.96, Lemma 10.96.3 (Tag 00M9)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Regular local rings"
url = "https://stacks.math.columbia.edu/tag/00NN"
lang = "en"
locators = [{ locator = "Lemmas 10.106.1–2 (Tag 00NN)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Koszul regular sequences"
url = "https://stacks.math.columbia.edu/tag/062D"
lang = "en"
locators = [{ locator = "§15.31 (Tag 062D)" }]
+++

# 相伴分次代数

非零多项式在原点消失到几阶，看它的最低次项就知道了。例如，设 $k$ 是域，在 $k[x,y]$ 中取 $I=(x,y)$。多项式 $f=x^2+xy+y^3$ 在原点消失到二阶。用 $I$ 的幂也能看出这一点。
$$
f\in I^2,\qquad f\equiv x^2+xy\not\equiv0\pmod{I^3}.
$$

但在尖点 $y^2=x^3$ 上，同一个函数既可以写成 $y^2$，又可以写成 $x^3$。它在原点消失到几阶？在尖点的坐标环中仍取 $I=(x,y)$。由 $y^2=x^3\in I^3$ 可知，$y^2$ 在 $I^2/I^3$ 中的类为零。要判断它是否恰好消失到三阶，还得看它在 $I^3/I^4$ 中的类。

把这些相邻两次幂的商按次数作直和，再用原环的乘法定义齐次元的乘法，就得到 $I$-进滤链的**相伴分次代数**。

## 定义

设 $A$ 为交换环，$I\subseteq A$ 为理想。$I$-进[[filtration|滤链]] $A=I^0\supseteq I\supseteq I^2\supseteq\cdots$ 的**相伴分次代数**是分次 $(A/I)$-代数
$$
\operatorname{gr}_I A=\bigoplus_{n\ge0} I^n/I^{n+1}.
$$
对 $a\in I^m$，记 $[a]_m=a+I^{m+1}$。若 $b\in I^n$，则乘法为
$$
[a]_m[b]_n=[ab]_{m+n}.
$$
若 $a\in I^m\setminus I^{m+1}$，则称 $m$ 为 $a$ 沿 $I$ 的**消失阶**，称非零齐次元 $\operatorname{in}_I(a)=[a]_m$ 为 $a$ 的**初始形式**。

## 例子

**平面和尖点.** 设 $k$ 为域。在 $k[x,y]$ 中，$I=(x,y)$ 的 $n$ 次幂由总次数为 $n$ 的单项式生成。它们的类构成 $I^n/I^{n+1}$ 的一组基。记 $U=[x]_1$，$V=[y]_1$，就有
$$
\operatorname{gr}_I k[x,y]\cong k[U,V].
$$
现在取尖点的坐标环 $A=k[x,y]/(y^2-x^3)$，仍记 $I=(x,y)$，$U=[x]_1$，$V=[y]_1$。我们已经知道 $V^2=[y^2]_2=0$。要判断 $[y^2]_3$ 是否为零，只需看 $x^3$ 是否属于 $I^4$。为此，我们把各次幂 $I^n$ 一并算出。

由于 $y^2-x^3$ 关于 $y$ 首一，$A$ 中的元素能唯一地写成 $a(x)+b(x)y$。对 $n\ge1$，考虑总次数至少为 $n$ 的单项式。每把一个 $y^2$ 换成 $x^3$，总次数就增加一。因此，化简后得到的单项式形如 $x^i$（$i\ge n$）或 $x^jy$（$j\ge n-1$）。反过来，这些单项式都在 $I^n$ 中，故
$$
I^n=x^nk[x]\oplus x^{n-1}k[x]y.
$$
取 $n=4$ 可知 $x^3\notin I^4$。所以，虽然 $y$ 的初始形式 $V$ 的平方为零，$y^2$ 的初始形式却是 $[x^3]_3=U^3$。

将 $I^n$ 的分解与 $I^{n+1}$ 的分解相比较，可见对每个 $n\ge1$，$U^n,U^{n-1}V$ 构成 $I^n/I^{n+1}$ 的一组基。它们恰好是模去 $V^2$ 后剩下的 $n$ 次单项式。因此
$$
\operatorname{gr}_I A\cong k[U,V]/(V^2).
$$

![尖点只有一支。横轴上画出的两道红线表示切锥的重数为二。](#fig-1)
*尖点在原点的切锥由 $V^2=0$ 给出。图中画的是实点，两道红线表示重数为二，切锥的支撑集只有一条直线。*

令 $x=s^2$，$y=s^3$，上面的 $a(x)$ 和 $b(x)y$ 就分别只含 $s$ 的偶次幂和奇次幂，彼此不会抵消。于是 $A\cong k[s^2,s^3]\subseteq k[s]$ 是整环，它的相伴分次代数中却有非零[[nilpotent|幂零元]] $V$。

**整数环.** 设 $p$ 是素数。记 $T=[p]_1$，则 $(p^n)/(p^{n+1})$ 是一维 $\mathbb F_p$-向量空间，基向量 $[p^n]_n$ 恰好是 $T^n$。因此 $\operatorname{gr}_{(p)}\mathbb Z\cong\mathbb F_p[T]$。

## 性质

**乘法与消失阶.** 设 $a\in I^m$，$b\in I^n$。将代表元换成 $a+u$ 和 $b+v$，其中 $u\in I^{m+1}$，$v\in I^{n+1}$。两个乘积之差满足
$$
(a+u)(b+v)-ab=av+ub+uv\in I^{m+n+1}.
$$
这就说明乘法与代表元的选取无关。若 $a,b$ 的消失阶分别为 $m,n$，它们的初始形式之积为零，当且仅当 $ab\in I^{m+n+1}$。尖点上的 $y\cdot y$ 就是这样的例子。

**一次分量与关系.** $I^n$ 由 $I$ 中 $n$ 个元素的乘积生成，所以一次分量 $I/I^2$ 生成整个 $(A/I)$-代数。于是有典范满射
$$
\Phi_I\colon\operatorname{Sym}_{A/I}(I/I^2)\twoheadrightarrow\operatorname{gr}_I A.
$$
若 $I$ 由[[regular-sequence|正则序列]] $f_1,\ldots,f_r$ 生成，则它们的类构成 $I/I^2$ 的一组基，且 $\Phi_I$ 是同构。此时 $\operatorname{gr}_I A$ 是 $A/I$ 上以这些类为变量的多项式环。

**有限生成与完备化.** 若 $I$ 有限生成，上面的满射说明 $\operatorname{gr}_I A$ 是有限生成的 $(A/I)$-代数。特别地，若 $A$ 是 Noether 环，则由 Hilbert 基定理，$\operatorname{gr}_I A$ 也是 Noether 环。

仍设 $I$ 有限生成。记 $\widehat A=\lim_n A/I^n$，$\widehat I=I\widehat A$。完备化映射 $A\to\widehat A$ 在模去 $I$ 的各次幂后诱导同构。比较相邻两次幂对应的商映射，得到交换图。

![上行为完备化前的商映射及其核，下行为完备化后的商映射及其核。左侧虚线表示核之间的映射。](#fig-completion)
*中列和右列的竖箭头是同构，因此左列两个核之间的映射也是同构。*

各次分量之间的同构都由环同态 $A\to\widehat A$ 诱导，因而保持乘法，合起来给出
$$
\operatorname{gr}_I A\xrightarrow{\sim}\operatorname{gr}_{\widehat I}\widehat A.
$$

**分离性.** 若 $\bigcap_{n\ge0}I^n=0$，则每个非零元都有初始形式。非零幂零元的初始形式仍是非零幂零元。因此，若 $\operatorname{gr}_I A$ 既约，$A$ 也既约。对整环也有同样的结论，证明见补充。

## 关联

**法锥和法丛.** 取 $X=\operatorname{Spec} A$ 和 $Z=\operatorname{Spec}(A/I)$。零次分量是 $Z$ 的坐标环，一次分量是闭浸入 $Z\hookrightarrow X$ 的[[conormal-module|余法模]]。对满射 $\Phi_I$ 取谱，得到[[normal-cone|法锥]]的闭浸入
$$
C_{Z/X}=\operatorname{Spec}(\operatorname{gr}_I A)
\hookrightarrow\operatorname{Spec}(\operatorname{Sym}_{A/I}(I/I^2)).
$$
给定 $Z$ 的一个 $R$-点 $A/I\to R$，右边在这个点上方的 $R$-点对应于 $(A/I)$-线性映射 $I/I^2\to R$。这样的点落在法锥里，当且仅当相应的代数同态把 $\ker\Phi_I$ 送到零。若 $Z\hookrightarrow X$ 是[[regular-closed-immersion|正则闭浸入]]，则 $\Phi_I$ 是同构，法锥就是[[normal-bundle|法丛]] $N_{Z/X}$。

尖点在原点的法锥就是前面算出的切锥。它在 $k$-代数 $R$ 上的点为
$$
\{(u,v)\in R^2\mid v^2=0\}.
$$
当 $R=k$ 时只能取 $v=0$。若取[[dual-numbers|对偶数环]] $R=k[\varepsilon]/(\varepsilon^2)$，则 $(0,\varepsilon)$ 也在切锥上。这就把二重直线和直线 $V=0$ 区分开了。

**[[deformation-to-the-normal-cone|形变到法锥]].** 怎样把尖点形变到这条二重直线？引入参数 $t$，在 $t$ 可逆处令 $x=tu$，$y=tv$。代入原方程，约去 $t^2$，得到
$$
v^2=tu^3.
$$
多项式 $v^2-tu^3$ 关于 $v$ 首一，所以商环是自由 $k[t,u]$-模，乘以 $t$ 是单射。商环因而嵌入其在 $t$ 处的局部化。这说明该方程给出的正是 $D(t)$ 上这族曲线的概形论闭包。令 $t=0$ 就得到二重直线。

![实尖点的形变在 t = 0 处是二重直线，在 t = 1/4 和 t = 1 处是尖点。虚线连接原点。](#fig-2)
*每条曲线的纵坐标为 $u$，横坐标为 $v$。虚线连接各纤维的原点。图中参数轴不按比例绘制。*

刚才引入的新坐标正是 $u=x/t$ 和 $v=y/t$。一般地，把 $a/t$（$a\in I$）当作新函数添到 $A[t]$ 中，得到[[rees-algebra|扩展 Rees 代数]]
$$
D=A[t,I/t]=\bigoplus_{n\in\mathbb Z}I^nt^{-n}\subseteq A[t,t^{-1}],
$$
其中对 $n\le0$ 约定 $I^n=A$。在 $tD$ 中，$t^{-n}$ 的系数来自 $I^{n+1}$。又因乘以 $t$ 是单射，有短正合列
$$
0\to D\xrightarrow{\cdot t}D\to\operatorname{gr}_I A\to0.
$$
于是 $\operatorname{Def}_Z(X)=\operatorname{Spec}D$ 在 $t=0$ 处的纤维是法锥。又因 $D[t^{-1}]=A[t,t^{-1}]$，在 $D(t)$ 上得到 $X\times\mathbb G_m$。

图中的虚线也有一般的构造。把每个 $a/t$ 送到零，保留 $t$，就得到满射 $D\to(A/I)[t]$。它给出形变空间中的闭子概形 $Z\times\mathbb A^1$。

若 $A$ 是域 $k$ 上的代数，则 $A[t,t^{-1}]$ 在 $k[t]$ 上无挠，它的 $k[t]$-子模 $D$ 也无挠。由于 $k[t]$ 是主理想整环，$D$ 在 $k[t]$ 上[[flatness|平坦]]。一般不能断言 $D$ 在 $\mathbb Z[t]$ 上平坦。例如取 $A=\mathbb F_p$ 和 $I=0$，就有 $D=\mathbb F_p[t]$，其上乘以 $p$ 为零。

**同伦纯性.** 尖点在原点不光滑。要应用[[homotopy-purity|同伦纯性定理]]，改取两个有限表现的光滑 $S$-概形之间的闭浸入 $Z\hookrightarrow X$，其中 $S$ 是拟紧拟分离概形。仿射开集上的形变空间粘合成 $W=\operatorname{Def}_Z(X)$。记 $T=Z\times\mathbb A^1$。在 $t=1$ 处，$T$ 与纤维相交得到 $Z\subset X$，在 $t=0$ 处则得到法丛的零截面。这两个纤维的包含映射在带支撑的商之间诱导下图中的态射。

![原空间与法丛的带支撑商分别沿 t = 1 和 t = 0 处的纤维映到形变空间的带支撑商。](#fig-3)
*由 Morel–Voevodsky 同伦纯性定理（此处用 Hoyois 的推广），$i_1$ 和 $i_0$ 在 $\mathsf H_*(S)$ 中都是等价。*

图中右端是把零截面在法丛中的开补集压成一点得到的 [[thom-space|Thom 空间]]。因此 $i_0^{-1}\circ i_1$ 给出典范等价
$$
X/(X\setminus Z)\simeq\operatorname{Th}_Z(N_{Z/X}).
$$

## 补充

### 从相伴分次代数判别整环

**比较初始形式.** 设 $\operatorname{gr}_I A$ 是整环，且 $\bigcap_{n\ge0}I^n=0$。任取非零元 $a,b\in A$。由于滤链分离，$a,b$ 有有限的消失阶 $m,n$。于是
$$
[ab]_{m+n}=[a]_m[b]_n\ne0.
$$
因此 $ab\ne0$。又因 $\operatorname{gr}_I A\ne0$，原环也非零，所以 $A$ 是整环。

**去掉分离性.** 在域 $k$ 的乘积环 $A=k\times k$ 中取 $I=k\times0$。生成元 $e=(1,0)$ 满足 $e^2=e$，故 $I^n=I$ 对每个 $n\ge1$ 成立。于是 $\operatorname{gr}_I A=A/I\cong k$。原环中却有 $(1,0)(0,1)=0$。这里 $e$ 属于 $I$ 的每个幂，没有初始形式。

**正则局部环.** 设 $A$ 是 Noether 环，$I$ 包含在它的 Jacobson 根中。令 $N=\bigcap_{n\ge0}I^n$。由 Artin–Rees 引理，存在 $c$ 使
$$
N=I^{c+1}\cap N=I(I^c\cap N)=IN.
$$
因 $N$ 有限生成，[[nakayama-lemma|Nakayama 引理]]给出 $N=0$。

特别地，若 $(A,\mathfrak m,k)$ 是 $d$ 维[[regular-local-ring|正则局部环]]，则 $\mathfrak m$-进滤链分离。取 $\mathfrak m$ 的一组极小生成元，其初始形式给出满射
$$
k[T_1,\ldots,T_d]\twoheadrightarrow\operatorname{gr}_{\mathfrak m}A.
$$
由 Hilbert–Samuel 理论，右边的 Krull 维数也是 $d$。若核非零，商环的维数就小于 $d$，故满射是同构。由初始形式的比较可知 $A$ 是整环。

# associated graded algebra

The lowest-degree terms of a nonzero polynomial determine its order of vanishing at the origin. For example, let $k$ be a field and take $I=(x,y)$ in $k[x,y]$. The polynomial $f=x^2+xy+y^3$ vanishes to order two. We can read off the same order from the powers of $I$.
$$
f\in I^2,\qquad f\equiv x^2+xy\not\equiv0\pmod{I^3}.
$$

On the cusp $y^2=x^3$, however, $y^2$ and $x^3$ represent the same function. What is its order of vanishing at the origin? Again take $I=(x,y)$, now in the coordinate ring of the cusp. Since $y^2=x^3\in I^3$, the class of $y^2$ in $I^2/I^3$ vanishes. To decide whether the order is exactly three, we need to look at its class in $I^3/I^4$.

The direct sum of these successive quotients, with multiplication induced by the original ring, is the **associated graded algebra** of the $I$-adic filtration.

## Definition

Let $I$ be an ideal in a commutative ring $A$. The **associated graded algebra** of the $I$-adic [[filtration|filtration]] $A=I^0\supseteq I\supseteq I^2\supseteq\cdots$ is the graded $(A/I)$-algebra
$$
\operatorname{gr}_I A=\bigoplus_{n\ge0} I^n/I^{n+1}.
$$
For $a\in I^m$ write $[a]_m=a+I^{m+1}$. For $b\in I^n$ the product is given by
$$
[a]_m[b]_n=[ab]_{m+n}.
$$
If $a\in I^m\setminus I^{m+1}$, then $m$ is its **order of vanishing** along $I$ and the nonzero homogeneous element $\operatorname{in}_I(a)=[a]_m$ is its **initial form**.

## Examples

**The plane and a cusp.** Let $k$ be a field. In $k[x,y]$, the monomials of total degree $n$ generate the $n$th power of $I=(x,y)$. Their classes form a basis of $I^n/I^{n+1}$. With $U=[x]_1$ and $V=[y]_1$ we obtain
$$
\operatorname{gr}_I k[x,y]\cong k[U,V].
$$
Now take the coordinate ring $A=k[x,y]/(y^2-x^3)$ of the cusp, again writing $I=(x,y)$, $U=[x]_1$ and $V=[y]_1$. We saw that $V^2=[y^2]_2=0$. To decide whether $[y^2]_3$ vanishes, we need only check whether $x^3$ belongs to $I^4$. We can compute all the powers $I^n$ at once.

Since $y^2-x^3$ is monic in $y$, each element of $A$ has a unique expression $a(x)+b(x)y$. For $n\ge1$, consider a monomial of total degree at least $n$. Each replacement of $y^2$ by $x^3$ increases the degree by one. The result is either $x^i$ with $i\ge n$ or $x^jy$ with $j\ge n-1$. Conversely, all such monomials belong to $I^n$. Hence
$$
I^n=x^nk[x]\oplus x^{n-1}k[x]y.
$$
Taking $n=4$ shows that $x^3\notin I^4$. So the initial form $V$ of $y$ has square zero, whereas the initial form of $y^2$ is $[x^3]_3=U^3$.

For each $n\ge1$, the formula for $I^n$ gives a basis $U^n,U^{n-1}V$ of $I^n/I^{n+1}$. These are precisely the monomials of degree $n$ that survive modulo $V^2$. It follows that
$$
\operatorname{gr}_I A\cong k[U,V]/(V^2).
$$

![The cusp has one branch. Two red strokes along the horizontal axis mark the multiplicity of its tangent cone.](#fig-1)
*The real cusp has a double line as its tangent cone at the origin. The red strokes indicate multiplicity. The support is a single line.*

Under the substitution $x=s^2$, $y=s^3$, the terms of $a(x)$ involve only even powers of $s$ and those of $b(x)y$ only odd powers, so no cancellation is possible between them. Thus $A\cong k[s^2,s^3]\subseteq k[s]$ is a domain, yet its associated graded algebra contains the nonzero [[nilpotent|nilpotent element]] $V$.

**The integers.** Let $p$ be prime and put $T=[p]_1$. Each $(p^n)/(p^{n+1})$ is a one-dimensional $\mathbb F_p$-vector space with basis element $[p^n]_n=T^n$. Thus $\operatorname{gr}_{(p)}\mathbb Z\cong\mathbb F_p[T]$.

## Properties

**Multiplication and order of vanishing.** If $a\in I^m$ and $b\in I^n$, changing representatives gives
$$
(a+u)(b+v)-ab=av+ub+uv\in I^{m+n+1}
$$
for $u\in I^{m+1}$ and $v\in I^{n+1}$. This proves that the product is well defined. For $a,b$ of orders $m,n$, the product of their initial forms vanishes exactly when $ab\in I^{m+n+1}$, as for $y\cdot y$ on the cusp.

**Generators and relations.** Products of $n$ elements of $I$ generate $I^n$, so the degree-one piece $I/I^2$ generates the whole algebra over $A/I$. This gives a canonical surjection
$$
\Phi_I\colon\operatorname{Sym}_{A/I}(I/I^2)\twoheadrightarrow\operatorname{gr}_I A.
$$
If a [[regular-sequence|regular sequence]] $f_1,\ldots,f_r$ generates $I$, their classes form a basis of $I/I^2$ and $\Phi_I$ is an isomorphism. The associated graded algebra is then a polynomial ring over $A/I$ in these classes.

**Finite generation and completion.** If $I$ is finitely generated, the surjection above makes $\operatorname{gr}_I A$ a finitely generated algebra over $A/I$. In particular, if $A$ is Noetherian, so is $\operatorname{gr}_I A$ by the Hilbert basis theorem.

Still assuming that $I$ is finitely generated, put $\widehat A=\lim_n A/I^n$ and $\widehat I=I\widehat A$. The completion map $A\to\widehat A$ induces isomorphisms modulo every power of $I$. For two consecutive powers we obtain the commutative diagram below.

![The rows show a quotient map and its kernel before and after completion. The dashed arrow connects the kernels.](#fig-completion)
*The vertical maps in the middle and on the right are isomorphisms, so the induced map on kernels is an isomorphism as well.*

The isomorphisms in each degree respect multiplication since they all come from the ring map $A\to\widehat A$. Together they give
$$
\operatorname{gr}_I A\xrightarrow{\sim}\operatorname{gr}_{\widehat I}\widehat A.
$$

**Separatedness.** If $\bigcap_{n\ge0}I^n=0$, every nonzero element has an initial form. The initial form of a nonzero nilpotent is again a nonzero nilpotent. Thus if $\operatorname{gr}_I A$ is reduced, so is $A$. The supplement gives the analogous argument for domains.

## Connections

**Normal cone and normal bundle.** Put $X=\operatorname{Spec} A$ and $Z=\operatorname{Spec}(A/I)$. Degree zero gives the coordinate ring of $Z$ and degree one gives the [[conormal-module|conormal module]] of $Z\hookrightarrow X$. Taking spectra of the surjection $\Phi_I$ embeds the [[normal-cone|normal cone]] as a closed subscheme
$$
C_{Z/X}=\operatorname{Spec}(\operatorname{gr}_I A)
\hookrightarrow\operatorname{Spec}(\operatorname{Sym}_{A/I}(I/I^2)).
$$
Fix an $R$-point $A/I\to R$ of $Z$. The $R$-points of the scheme on the right lying over this point correspond to $(A/I)$-linear maps $I/I^2\to R$. Such a point lies on the normal cone precisely when the corresponding algebra map kills $\ker\Phi_I$. For a [[regular-closed-immersion|regular closed immersion]], $\Phi_I$ is an isomorphism and the cone is the [[normal-bundle|normal bundle]] $N_{Z/X}$.

The normal cone at the origin of the cusp is its tangent cone, computed above. For any $k$-algebra $R$, its $R$-points are
$$
\{(u,v)\in R^2\mid v^2=0\}.
$$
Over $k$ we must have $v=0$. Over the [[dual-numbers|dual numbers]] $R=k[\varepsilon]/(\varepsilon^2)$, the cone also contains $(0,\varepsilon)$. This point distinguishes the double line from the line $V=0$.

**[[deformation-to-the-normal-cone|Deformation to the normal cone]].** How can we deform the cusp to the double line? Introduce a parameter $t$. Where $t$ is invertible, substitute $x=tu$, $y=tv$ and cancel $t^2$ to obtain
$$
v^2=tu^3.
$$
The polynomial $v^2-tu^3$ is monic in $v$, so the quotient ring is free over $k[t,u]$ and has no $t$-torsion. It therefore embeds in its localization at $t$. Hence the equation defines the scheme-theoretic closure of the family over $D(t)$. Its fiber at $t=0$ is the double line.

![In the deformation of the real cusp the fibers at t = 1/4 and t = 1 are cusps and the fiber at zero is a double line. The dashed line joins the origins.](#fig-2)
*In each fiber, $u$ is plotted vertically and $v$ horizontally. The dashed line joins the origins of the fibers. The parameter axis is not to scale.*

The new coordinates were $u=x/t$ and $v=y/t$. In general we adjoin the functions $a/t$ for $a\in I$ to $A[t]$, obtaining the [[rees-algebra|extended Rees algebra]]
$$
D=A[t,I/t]=\bigoplus_{n\in\mathbb Z}I^nt^{-n}\subseteq A[t,t^{-1}],
$$
where $I^n=A$ for $n\le0$. The coefficients of $t^{-n}$ in $tD$ form $I^{n+1}$. Since multiplication by $t$ is injective, we get a short exact sequence
$$
0\to D\xrightarrow{\cdot t}D\to\operatorname{gr}_I A\to0.
$$
Hence the fiber of $\operatorname{Def}_Z(X)=\operatorname{Spec}D$ at $t=0$ is the normal cone. Since $D[t^{-1}]=A[t,t^{-1}]$, the family over $D(t)$ is $X\times\mathbb G_m$.

The dashed line in the picture also has a general counterpart. Sending each $a/t$ to zero and fixing $t$ gives a surjection $D\to(A/I)[t]$. It defines a closed subscheme $Z\times\mathbb A^1$ of the deformation space.

For an algebra $A$ over a field $k$, the inclusion into $A[t,t^{-1}]$ makes $D$ torsion-free over the principal ideal domain $k[t]$, hence [[flatness|flat]]. Flatness over $\mathbb Z[t]$ can fail. For $A=\mathbb F_p$ and $I=0$, multiplication by $p$ on $D=\mathbb F_p[t]$ is zero.

**Homotopy purity.** The cusp is singular at the origin. To apply the [[homotopy-purity|homotopy purity theorem]], let $S$ be a quasi-compact, quasi-separated scheme and let $Z\hookrightarrow X$ be a closed immersion of smooth, finitely presented $S$-schemes. The affine constructions glue to $W=\operatorname{Def}_Z(X)$. Put $T=Z\times\mathbb A^1$. At $t=1$, $T$ gives $Z\subset X$. At $t=0$, it gives the zero section of the normal bundle. The two fiber inclusions induce the following maps.

![The quotients for X and the normal bundle both map into the deformation quotient via the fibers at one and zero.](#fig-3)
*Hoyois's generalization of the Morel–Voevodsky homotopy purity theorem implies that $i_1$ and $i_0$ are equivalences in $\mathsf H_*(S)$.*

The right-hand term is the [[thom-space|Thom space]] obtained by collapsing the complement of the zero section. Thus $i_0^{-1}\circ i_1$ gives the canonical equivalence
$$
X/(X\setminus Z)\simeq\operatorname{Th}_Z(N_{Z/X}).
$$

## Supplements

### Detecting domains via the associated graded algebra

**Comparing initial forms.** Suppose $\operatorname{gr}_I A$ is a domain and $\bigcap_{n\ge0}I^n=0$. Any nonzero elements $a,b\in A$ have finite orders $m,n$ by separatedness. Hence
$$
[ab]_{m+n}=[a]_m[b]_n\ne0.
$$
Thus $ab\ne0$. Since $\operatorname{gr}_I A\ne0$, the original ring is nonzero as well, so $A$ is a domain.

**Without separatedness.** For a field $k$, take $A=k\times k$ and $I=k\times0$. Its generator $e=(1,0)$ satisfies $e^2=e$, so $I^n=I$ for every $n\ge1$. Thus $\operatorname{gr}_I A=A/I\cong k$, even though $(1,0)(0,1)=0$ in $A$. The element $e$ lies in every power of $I$ and has no initial form.

**Regular local rings.** Let $A$ be Noetherian and let $I$ lie in its Jacobson radical. Put $N=\bigcap_{n\ge0}I^n$. By the Artin–Rees lemma, for some $c$ we have
$$
N=I^{c+1}\cap N=I(I^c\cap N)=IN.
$$
Since $N$ is finitely generated, [[nakayama-lemma|Nakayama's lemma]] gives $N=0$.

In particular, a $d$-dimensional [[regular-local-ring|regular local ring]] $(A,\mathfrak m,k)$ has a separated $\mathfrak m$-adic filtration. The initial forms of a minimal set of generators of $\mathfrak m$ give a surjection
$$
k[T_1,\ldots,T_d]\twoheadrightarrow\operatorname{gr}_{\mathfrak m}A.
$$
By Hilbert–Samuel theory, the ring on the right also has Krull dimension $d$. A nonzero kernel would lower the dimension, so this surjection is an isomorphism. Comparing initial forms now shows that $A$ is a domain.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[scale=0.95]
  \fill[red!8] (-1.55, -0.13) rectangle (2.65, 0.13);
  \draw[->, black!45] (-1.65, 0) -- (2.95, 0) node[right, black!80] {$x, U$};
  \draw[->, black!45] (0, -1.75) -- (0, 2.06) node[above, black!80] {$y, V$};
  \draw[red!62!black, thick] (-1.55, 0.05) -- (2.65, 0.05);
  \draw[red!62!black, thick] (-1.55, -0.05) -- (2.65, -0.05);
  \draw[teal!65!black, very thick] plot[domain=-1.16:1.16, samples=65, variable=\t] ({\t*\t}, {\t*\t*\t});
  \fill[black] (0, 0) circle (1.7pt);
  \node[teal!65!black] at (0.87, 1.80) {$y^2=x^3$};
  \node[red!62!black, anchor=east] at (-0.18, -0.78) {$\text{二重直线}\; V^2=0$};
  \draw[-stealth, red!62!black] (-0.75, -0.54) -- (-0.75, -0.08);
  \node[black!80] at (0.75, -2.10) {$y^2 = x^3 \in I^3 \Rightarrow V^2 = 0 \in I^2/I^3$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[scale=0.95]
  \fill[red!8] (-1.55, -0.13) rectangle (2.65, 0.13);
  \draw[->, black!45] (-1.65, 0) -- (2.95, 0) node[right, black!80] {$x, U$};
  \draw[->, black!45] (0, -1.75) -- (0, 2.06) node[above, black!80] {$y, V$};
  \draw[red!62!black, thick] (-1.55, 0.05) -- (2.65, 0.05);
  \draw[red!62!black, thick] (-1.55, -0.05) -- (2.65, -0.05);
  \draw[teal!65!black, very thick] plot[domain=-1.16:1.16, samples=65, variable=\t] ({\t*\t}, {\t*\t*\t});
  \fill[black] (0, 0) circle (1.7pt);
  \node[teal!65!black] at (0.87, 1.80) {$y^2=x^3$};
  \node[red!62!black, anchor=east] at (-0.18, -0.78) {$\text{double line}\; V^2=0$};
  \draw[-stealth, red!62!black] (-0.75, -0.54) -- (-0.75, -0.08);
  \node[black!80] at (0.75, -2.10) {$y^2 = x^3 \in I^3 \Rightarrow V^2 = 0 \in I^2/I^3$};
\end{tikzpicture}
```


```tikz fig-completion
\begin{tikzcd}[column sep=1.5em, row sep=2em]
 I^n/I^{n+1} \arrow[r,hook]\arrow[d,dashed] & A/I^{n+1}\arrow[r,two heads]\arrow[d,"\sim"] & A/I^n\arrow[d,"\sim"] \\
 \widehat I^n/\widehat I^{n+1} \arrow[r,hook] & \widehat A/\widehat I^{n+1}\arrow[r,two heads] & \widehat A/\widehat I^n
\end{tikzcd}
```

```tikz fig-2
\begin{tikzpicture}[scale=0.92,>=Latex]
\draw[->,black!70](-.75,-.76)--(5.4,-.76) node[right] {$\mathbb A^1_t$};
\foreach \x/\a in {0/0,2/{1/4},4/1}{
\draw[->,black!50] (\x,-.3)--(\x,-.64);
\fill (\x,-.76) circle(1.6pt) node[below=3pt] {$t=\a$};}
\draw[dashed,black!60](-.45,0)--(4.2,0) node[right] {$Z\times\mathbb A^1$};
\fill[red!9](-.09,-.17) rectangle (.09,2.08);
\foreach \a in {-.045,.045}{\draw[red!70!black,thick](\a,-.17)--(\a,2.08);}
\foreach \x/\a in {2/.26,4/.52}{
\begin{scope}[shift={(\x,0)}]
\draw[teal!65!black,very thick] plot[domain=-1.2:1.2, samples=85, variable=\s] ({\a*\s*\s*\s},{1.38*\s*\s});
\end{scope}}
\foreach \x in {0,2,4}{\fill (\x,0) circle(1.65pt);}
\node[red!70!black] at (0,2.5) {$v^2=0$};
\node[teal!65!black] at (2,2.5) {$v^2=\tfrac14 u^3$};
\node[teal!65!black] at (4.4,2.5) {$v^2=u^3$};
\end{tikzpicture}
```

```tikz fig-3
\begin{tikzcd}[column sep=2.0em]
\dfrac{X}{X\setminus Z}\arrow[r,"i_1"] & \dfrac{W}{W\setminus T} & \dfrac{N_{Z/X}}{N_{Z/X}\setminus 0_Z(Z)}\arrow[l,"i_0"']
\end{tikzcd}
```

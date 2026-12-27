+++
order = 29
catalog_order = 93
related = ["i-nilpotent-module", "ring-localization", "principal-open", "quasi-coherent-module", "equalizer"]
glossary = ["I:I-local module"]
tags = ["GGRQ", "GPWM", "GAJN", "G9S5"]
+++

# I-局部模

设 $M$ 是交换群，其中每个元素都能唯一地除以 $2$。给定同态 $u\colon\mathbb Z\to M$，要把它延拓到 $\mathbb Z[1/2]$，就得令
$$
v(a/2^n)=m,\qquad 2^n m=u(a).
$$
把分子、分母同乘 $2$，方程的解不变。所以 $v$ 与分数的写法无关。通分相加可知 $v$ 是同态，这就得到了唯一的延拓。

使 $2$ 可逆后，包含映射 $\mathbb Z\hookrightarrow\mathbb Z[1/2]$ 成为同构。若同态 $h\colon P\to Q$ 也有这个性质，给定 $u\colon P\to M$，是否仍有唯一的 $v\colon Q\to M$ 使 $u=v\circ h$？

这里的 $h$ 未必是单射。例如，投影 $\mathbb Z\oplus\mathbb Z/2\to\mathbb Z$ 在使 $2$ 可逆后也成为同构。由于 $M$ 中只有零元乘 $2$ 后为零，$u$ 在第二个直和项上必为零，因而唯一地经由投影分解。

一般地，取交换环 $R$、子集 $I\subseteq R$ 和 $R$-模 $M$。这一次，对每个 $f\in I$ 分别作使 $f$ 可逆的局部化。若 $R$-模同态 $h\colon P\to Q$ 在每次局部化后都成为同构，就要求每个 $u\colon P\to M$ 都能唯一地经由 $h$ 分解。满足这一要求的 $M$ 称为 **$I$-局部模**。

## 定义

设 $R$ 是交换环，$I\subseteq R$ 是任意子集，$M$ 是经典 $R$-模。考虑在每个 $f\in I$ 处分别作[[ring-localization|局部化]]后都成为同构的 $R$-模同态 $h\colon P\to Q$。
$$
h_f\colon P_f\xrightarrow{\sim}Q_f\qquad(f\in I).
$$
若对每个这样的 $h$，沿 $h$ 预复合给出的映射
$$
\begin{aligned}
h^*\colon\operatorname{Hom}_R(Q,M)&\longrightarrow\operatorname{Hom}_R(P,M),\\
v&\longmapsto v\circ h
\end{aligned}
$$
都是双射，则称 $M$ 为 **$I$-局部模**。

![给定 h 和 u，存在唯一的 v 使三角形交换。](#fig-1)
*对给定的 $u$，要找的是使三角形交换的 $v$。虚线表示这样的 $v$ 存在且唯一。*

## 例子

**单个元素.** 当 $I=\{f\}$ 时，$M$ 是 $I$-局部模当且仅当乘 $f$ 在 $M$ 上可逆。要看出必要性，取 $h\colon R\to R$ 为乘 $f$ 的映射。它在 $f$ 处局部化后成为同构。在 $\operatorname{Hom}_R(R,M)\cong M$ 下，$h^*$ 正是 $M$ 上乘 $f$ 的映射。

反过来，若乘 $f$ 可逆，则 $M$ 有自然的 $R_f$-模结构。对任意 $R$-模 $P$，每个 $u\colon P\to M$ 都唯一地经由自然映射 $P\to P_f$ 分解。所得的 $R_f$-线性映射为
$$
\lambda_P(u)\colon P_f\to M,\qquad
a/f^n\longmapsto f^{-n}u(a).
$$
现在任取使 $h_f$ 成为同构的 $h\colon P\to Q$。对 $v\colon Q\to M$，沿下图两条路径得到的映射都把 $a/f^n$ 送到 $f^{-n}v(h(a))$。

![沿 h 预复合后经由局部化分解，等于先分解再沿局部化后的 h 预复合。](#fig-hom)
*两条竖箭头都是双射。下方的箭头也是双射，因为 $h_f$ 是同构。*

于是上方的 $h^*$ 也是双射。取 $R=\mathbb Z$、$f=2$，就回答了开头的问题。对一般的 $I$，同一论证只用到一个 $f$。所以只要有一个 $f\in I$ 使得乘 $f$ 在 $M$ 上可逆，$M$ 就是 $I$-局部模。

**去掉原点的仿射平面.** 若 $I$ 有两个元素，这个充分条件还是必要的吗？取域 $k$，令 $R=k[x,y]$，$I=\{x,y\}$。我们来验证 $R$ 本身是 $I$-局部模，尽管 $x,y$ 都不可逆。分别在 $x,y$ 处局部化，对应于把函数限制到两个[[principal-open|主开集]] $D(x),D(y)$。

![去掉原点的平面仍包含两条坐标轴上除原点外的点。](#fig-2)
*$D(x)\cup D(y)$ 只去掉原点。将 $x,y$ 同时求逆得到 $D(xy)$，此时两条坐标轴都被去掉了。*

要在并集 $U=D(x)\cup D(y)$ 上粘合两个函数，只需它们在交集 $D(xy)$ 上相等。把 $R_x,R_y$ 都看成分式域 $k(x,y)$ 的子环。一个分式若既能用 $x$ 的幂又能用 $y$ 的幂作分母，约分后分母就只能是常数。因此 $R_x\cap R_y=R$，得到拉回方块

![两个局部化环中的元素在交叠处相等，当且仅当它们来自同一个多项式。](#fig-3)
*右下角是交集上的函数环，左上角是并集上的函数环。*

给定 $u\colon P\to R$ 和定义中的 $h$。将 $u$ 与图中的 $\iota_x,\iota_y$ 分别复合。由于 $R_x,R_y$ 都是 $I$-局部模，有唯一的 $v_x,v_y$ 使
$$
v_x\circ h=\iota_x\circ u,\qquad v_y\circ h=\iota_y\circ u.
$$
将 $v_x,v_y$ 的值再映到 $R_{xy}$，就得到同一个映射 $Q\to R_{xy}$，因为 $R_{xy}$ 也是 $I$-局部模，分解唯一。由拉回方块，$v_x,v_y$ 唯一地粘合成 $v\colon Q\to R$，满足 $v\circ h=u$。

**不能延拓的恒等映射.** 理想 $J=(x,y)$ 在这两张卡上也和 $R$ 一样。确切地说，包含映射 $J\hookrightarrow R$ 在 $x$ 和 $y$ 处分别局部化后都成为同构。若 $\operatorname{id}_J$ 能延拓为 $v\colon R\to J$，就有
$$
x=v(x)=xv(1).
$$
在整环 $R$ 中约去 $x$ 得 $v(1)=1$，与 $1\notin J$ 矛盾。因此 $J$ 不是 $I$-局部模。

## 性质

**等价刻画.** 由于局部化正合，每个 $h_f$ 都是同构当且仅当 $h$ 的[[kernel|核]]与[[cokernel|余核]]都是 [[i-nilpotent-module|$I$-幂零模]]，即在每个 $f\in I$ 处局部化后都为零。由此可得，$M$ 是 $I$-局部模当且仅当对所有 $I$-幂零模 $T$ 都有
$$
\operatorname{Hom}_R(T,M)=\operatorname{Ext}^1_R(T,M)=0.
$$
若 $M$ 是 $I$-局部模，取 $h\colon T\to0$ 即得第一项为零。对任意扩张
$$
0\longrightarrow M\xrightarrow{i} E\longrightarrow T\longrightarrow0,
$$
由于 $T_f=0$，每个 $i_f$ 都是同构。故沿 $i$ 延拓 $\operatorname{id}_M$ 就得到 $i$ 的左逆，扩张分裂。这给出第二项为零。

反过来，设这两项都为零。给定 $u\colon P\to M$ 和定义中的 $h$，把 $h$ 分解为到像的满射 $p$ 和包含映射 $j$。

![先将 u 分解为 w 与 p 的复合，再沿着 j 把 w 延拓成 v。](#fig-image)
*左边的三角形确定 $w$。右边的三角形要求 $v$ 在 $\operatorname{im}h$ 上的限制是 $w$。*

因为 $\operatorname{Hom}_R(\ker h,M)=0$，$u$ 在 $\ker h$ 上为零，因而唯一地确定 $w$。再对[[exact-sequence|短正合列]]
$$
0\to\operatorname{im}h\xrightarrow{j}Q\to C\to0,\qquad C=\operatorname{coker}h
$$
应用 $\operatorname{Hom}_R(-,M)$。由于 $\operatorname{Ext}^1_R(C,M)=0$，限制映射 $j^*$ 是满射，所以 $w$ 可以延拓到 $Q$。又因 $\operatorname{Hom}_R(C,M)=0$，$j^*$ 是单射，延拓 $v$ 便是唯一的。

**有限覆盖.** 去掉原点的例子里，我们从两张卡上的函数恢复了多项式。若把 $R$ 换成任意模 $M$，粘合后会得到什么模？设 $I$ 有限，取[[equalizer|等化子]]
$$
E_I(M)=\operatorname{Eq}\left(\prod_{f\in I}M_f\rightrightarrows\prod_{f,g\in I}M_{fg}\right).
$$
对每一对 $(f,g)$，两条箭头分别把第 $f$ 项和第 $g$ 项限制到 $D(fg)$。由于 $M_f,M_{fg}$ 都是 $I$-局部模，沿 $h$ 预复合在每一项上都给出双射。又因为 $\operatorname{Hom}_R(P,-)$ 和 $\operatorname{Hom}_R(Q,-)$ 都保持极限，取积和等化子后得到的仍是双射。因此 $E_I(M)$ 也是 $I$-局部模。

考察自然映射
$$
\eta_M\colon M\longrightarrow E_I(M),\qquad m\longmapsto(m/1)_{f\in I}.
$$
固定 $s\in I$。在 $s$ 处局部化与有限积、等化子交换。此时第 $s$ 项是 $M_s$，第 $f$ 项是 $M_{fs}$，相容条件要求后者的取值正好是前者的限制。故投影到第 $s$ 项就是 $(\eta_M)_s$ 的逆。

于是 $\eta_M$ 满足定义中对 $h$ 的要求。对每个 $I$-局部模 $N$，从 $M$ 到 $N$ 的同态都唯一地经由 $\eta_M$ 分解。这说明 $\eta_M$ 给出 $M$ 的 **$I$-局部化**。特别地，$M$ 是 $I$-局部模当且仅当 $\eta_M$ 是同构。

**无限覆盖.** 上面把局部化移进了有限积。若 $I$ 无限，$E_I(M)$ 仍然是 $I$-局部模，但 $\eta_M$ 未必给出 $I$-局部化。例如，取
$$
R=\prod_{n\ge1}\mathbb Z/2^n\mathbb Z,\qquad I=\{2,e_1,e_2,\ldots\},
$$
其中 $e_n$ 为只在第 $n$ 个分量取值 $1$、其余分量为零的幂等元。每个 $R_{e_n}\cong\mathbb Z/2^n\mathbb Z$ 都是 $I$-局部模，所以它们的积 $R$ 也是。由于 $e_ne_m=0$（$m\ne n$）且 $2^ne_n=0$，这些主开集两两不交。因而
$$
E_I(R)=R[1/2]\times R,\qquad\eta_R(a)=(a/1,a).
$$
虽然 $2$ 在每个因子中都是幂零元，但 $2^n$ 在第 $n+1$ 个分量中仍非零，所以 $R[1/2]\ne0$。若 $\eta_R(a)=(1,0)$，第二项给出 $a=0$，第一项却非零。因此 $\eta_R$ 不是同构，尽管 $R$ 已是 $I$-局部模。

## 关联

**开集上的[[quasi-coherent-module|拟凝聚模]].** 设 $I$ 有限，$U=\bigcup_{f\in I}D(f)$。这里用 $\operatorname{QCoh}(U)$ 表示经典拟凝聚模的范畴。在 $U$ 上，$\widetilde M$ 的整体截面正是相容的局部截面族，即 $E_I(M)$。反过来，给定 $U$ 上的拟凝聚模 $\mathcal F$，也能从它的整体截面恢复每张卡上的模。把计算截面的有限等化子在 $s\in I$ 处局部化，再投影到第 $s$ 项，就得到
$$
\Gamma(U,\mathcal F)_s\simeq\mathcal F(D(s)).
$$
这些同构与限制映射相容。因此限制与取整体截面给出互逆的等价
$$
\mathsf{Mod}_R^{I\text{-loc}}\simeq\operatorname{QCoh}(U).
$$

**余核的计算.** 对任意 $I$，$I$-局部模范畴等价于模范畴对 $I$-幂零模所成子范畴的 Gabriel 商。计算其中的余核时，要对模范畴中的余核再作 $I$-局部化。回到去掉原点的平面，考虑
$$
R^2\longrightarrow R,\qquad(a,b)\longmapsto ax+by.
$$
在经典 $R$-模范畴中，这条映射的像是 $J=(x,y)$，余核是 $R/J\cong k$。由于 $R/J$ 在 $x,y$ 处局部化后都为零，它的 $I$-局部化也为零。于是同一条映射在 $I$-局部模范畴中的余核为零，像是整个 $R$。

# I-local module

Let $M$ be an abelian group in which every element is uniquely divisible by $2$. To extend a homomorphism $u\colon\mathbb Z\to M$ to $\mathbb Z[1/2]$, we must set
$$
v(a/2^n)=m,\qquad 2^n m=u(a).
$$
Doubling the numerator and denominator leaves the solution unchanged, so $v$ is well defined. Adding fractions over a common denominator shows that $v$ is a homomorphism. This gives the unique extension.

The inclusion $\mathbb Z\hookrightarrow\mathbb Z[1/2]$ becomes an isomorphism upon inverting $2$. Suppose $h\colon P\to Q$ has the same property. Given $u\colon P\to M$, is there still a unique $v\colon Q\to M$ with $u=v\circ h$?

Such an $h$ need not be injective. For instance, the projection $\mathbb Z\oplus\mathbb Z/2\to\mathbb Z$ also becomes an isomorphism upon inverting $2$. Since no nonzero element of $M$ is killed by $2$, the map $u$ vanishes on the second summand and hence factors uniquely through the projection.

For a subset $I$ of a commutative ring $R$, we can localize separately at each $f\in I$. We call an $R$-module $M$ **$I$-local** if every $u\colon P\to M$ factors uniquely through any $h\colon P\to Q$ that becomes an isomorphism after each of these localizations.

## Definition

Let $I$ be any subset of a commutative ring $R$. In the classical category of $R$-modules, consider maps $h\colon P\to Q$ such that
$$
h_f\colon P_f\xrightarrow{\sim}Q_f\qquad(f\in I),
$$
where the subscript denotes [[ring-localization|localization]]. An $R$-module $M$ is **$I$-local** if precomposition with each such $h$ gives a bijection
$$
\begin{aligned}
h^*\colon\operatorname{Hom}_R(Q,M)&\longrightarrow\operatorname{Hom}_R(P,M),\\
v&\longmapsto v\circ h
\end{aligned}.
$$

![Given h and u, there is a unique v making the triangle commute.](#fig-1)
*For a given $u$, we seek a map $v$ making the triangle commute. The dashed arrow indicates that such a $v$ exists and is unique.*

## Examples

**One element.** For $I=\{f\}$, a module $M$ is $I$-local if and only if multiplication by $f$ on $M$ is invertible. To see necessity, take $h\colon R\to R$ to be multiplication by $f$. It becomes an isomorphism upon inverting $f$. Under $\operatorname{Hom}_R(R,M)\cong M$, the map $h^*$ is multiplication by $f$ on $M$.

Conversely, if $f$ acts invertibly, then $M$ is naturally an $R_f$-module. For any $R$-module $P$, each map $u\colon P\to M$ factors uniquely through the natural map $P\to P_f$. The resulting $R_f$-linear map is
$$
\lambda_P(u)\colon P_f\to M,\qquad
a/f^n\longmapsto f^{-n}u(a).
$$
Now take any $h\colon P\to Q$ for which $h_f$ is an isomorphism. Starting with $v\colon Q\to M$, either path in the square gives the map sending $a/f^n$ to $f^{-n}v(h(a))$.

![Factoring through localization commutes with precomposition by h and its localization.](#fig-hom)
*Both vertical maps are bijections. The bottom map is also a bijection since $h_f$ is an isomorphism.*

Thus $h^*$ is a bijection. Taking $R=\mathbb Z$ and $f=2$ answers the opening question. For arbitrary $I$ the same argument uses only one $f$. Thus $M$ is $I$-local as soon as one element of $I$ acts invertibly on $M$.

**The punctured affine plane.** When $I$ has two elements, must at least one act invertibly on $M$? Let $k$ be a field, $R=k[x,y]$ and $I=\{x,y\}$. We will show that $R$ itself is $I$-local although neither $x$ nor $y$ is a unit. Localizing separately at $x$ and $y$ amounts to restricting functions to the two [[principal-open|principal opens]] $D(x)$ and $D(y)$.

![The punctured plane still contains both axes away from the origin.](#fig-2)
*The union $D(x)\cup D(y)$ omits only the origin. Inverting both $x$ and $y$ gives $D(xy)$, which omits both coordinate axes.*

To glue functions on the union $U=D(x)\cup D(y)$, we need only check agreement on $D(xy)$. Inside $k(x,y)$ we have $R_x\cap R_y=R$. A fraction admitting both a power of $x$ and a power of $y$ as denominator has constant denominator in lowest terms. Thus we have a pullback square.

![Two local fractions agree on the overlap exactly when they come from the same polynomial.](#fig-3)
*The lower right ring consists of functions on the intersection, the upper left of functions on the union.*

Given $u\colon P\to R$ and $h$ as in the definition, compose $u$ with the maps $\iota_x,\iota_y$ in the square. Since $R_x$ and $R_y$ are $I$-local, there are unique maps $v_x,v_y$ such that
$$
v_x\circ h=\iota_x\circ u,\qquad v_y\circ h=\iota_y\circ u.
$$
Both maps induce the same map $Q\to R_{xy}$ by uniqueness of the factorization into the $I$-local module $R_{xy}$. By the pullback square, $v_x$ and $v_y$ glue uniquely to a map $v\colon Q\to R$ satisfying $v\circ h=u$.

**An identity that does not extend.** The ideal $J=(x,y)$ also looks like $R$ on each of these charts. Indeed, the inclusion $J\hookrightarrow R$ becomes an isomorphism after localizing at either $x$ or $y$. An extension $v\colon R\to J$ of $\operatorname{id}_J$ would satisfy
$$
x=v(x)=xv(1).
$$
Cancelling $x$ in the domain $R$ gives $v(1)=1$, contradicting $1\notin J$. Thus $J$ is not $I$-local.

## Properties

**Equivalent characterization.** Localization is exact. Thus every $h_f$ is an isomorphism if and only if the [[kernel|kernel]] and [[cokernel|cokernel]] of $h$ are [[i-nilpotent-module|$I$-nilpotent modules]], meaning that they vanish upon localization at each $f\in I$. It follows that $M$ is $I$-local if and only if every $I$-nilpotent module $T$ satisfies
$$
\operatorname{Hom}_R(T,M)=\operatorname{Ext}^1_R(T,M)=0.
$$
If $M$ is $I$-local, taking $h\colon T\to0$ gives the first vanishing. In any extension
$$
0\longrightarrow M\xrightarrow{i} E\longrightarrow T\longrightarrow0,
$$
each $i_f$ is an isomorphism since $T_f=0$. Extending $\operatorname{id}_M$ along $i$ gives a retraction of $i$, so the extension splits. This proves the second vanishing.

Conversely, suppose both groups vanish. Given $u\colon P\to M$ and $h$ as in the definition, factor $h$ as the surjection $p$ onto its image followed by the inclusion $j$.

![First factor u through p, then extend the resulting map w along j to obtain v.](#fig-image)
*The left triangle determines $w$. The right triangle asks that $v$ restrict to $w$ on $\operatorname{im}h$.*

Since $\operatorname{Hom}_R(\ker h,M)=0$, the map $u$ vanishes on $\ker h$, so it determines a unique $w$. Now apply $\operatorname{Hom}_R(-,M)$ to the [[exact-sequence|short exact sequence]]
$$
0\to\operatorname{im}h\xrightarrow{j}Q\to C\to0,\qquad C=\operatorname{coker}h.
$$
Since $\operatorname{Ext}^1_R(C,M)=0$, the restriction map $j^*$ is surjective, so $w$ extends to $Q$. Since $\operatorname{Hom}_R(C,M)=0$, the map $j^*$ is injective, so the extension $v$ is unique.

**Finite covers.** On the punctured plane, gluing functions on two charts recovered the polynomial ring. What do we get if we replace $R$ by an arbitrary module $M$? For finite $I$, form the [[equalizer|equalizer]]
$$
E_I(M)=\operatorname{Eq}\left(\prod_{f\in I}M_f\rightrightarrows\prod_{f,g\in I}M_{fg}\right).
$$
For each pair $(f,g)$, the two arrows restrict the $f$-component and the $g$-component, respectively, to $D(fg)$. All the modules $M_f,M_{fg}$ are $I$-local. Both $\operatorname{Hom}_R(P,-)$ and $\operatorname{Hom}_R(Q,-)$ preserve limits, so the componentwise bijections induced by $h$ remain bijective after passage to the limit. Thus $E_I(M)$ is $I$-local.

Consider the natural map
$$
\eta_M\colon M\longrightarrow E_I(M),\qquad m\longmapsto(m/1)_{f\in I}.
$$
Fix $s\in I$. Localization at $s$ commutes with finite products and equalizers. The $s$-component is now in $M_s$, and compatibility forces the $f$-component in $M_{fs}$ to be its restriction. Projection onto the $s$-component therefore inverts $(\eta_M)_s$.

Thus $\eta_M$ satisfies the condition on $h$ in the definition. Every map from $M$ to an $I$-local module $N$ therefore factors uniquely through $\eta_M$. This makes $\eta_M$ the **$I$-localization** of $M$. In particular, $M$ is $I$-local exactly when $\eta_M$ is an isomorphism.

**An infinite cover.** We used the fact that localization commutes with finite products. For infinite $I$, the equalizer $E_I(M)$ is still $I$-local, but $\eta_M$ need not be an $I$-localization. Take
$$
R=\prod_{n\ge1}\mathbb Z/2^n\mathbb Z,\qquad I=\{2,e_1,e_2,\ldots\},
$$
where $e_n$ has a $1$ in position $n$ and zeros elsewhere. Each $R_{e_n}\cong\mathbb Z/2^n\mathbb Z$ is $I$-local, hence so is their product $R$. Since $e_ne_m=0$ for $m\ne n$ and $2^ne_n=0$, the principal opens are pairwise disjoint. Thus
$$
E_I(R)=R[1/2]\times R,\qquad\eta_R(a)=(a/1,a).
$$
Although $2$ is nilpotent in every factor, the $(n+1)$st component of $2^n$ is nonzero, so $R[1/2]\ne0$. If $\eta_R(a)=(1,0)$, the second component forces $a=0$ while the first component is nonzero. Thus $\eta_R$ is not an isomorphism even though $R$ is already $I$-local.

## Connections

**[[quasi-coherent-module|Quasi-coherent modules]] on an open set.** For finite $I$, put $U=\bigcup_{f\in I}D(f)$. Here $\operatorname{QCoh}(U)$ denotes the category of classical quasi-coherent modules. The global sections of $\widetilde M|_U$ are precisely the compatible families of local sections, so they form $E_I(M)$. Conversely, for any quasi-coherent module $\mathcal F$ on $U$, its global sections determine the module on each chart. Localizing the finite equalizer for global sections at $s\in I$ and projecting onto the $s$-component gives
$$
\Gamma(U,\mathcal F)_s\simeq\mathcal F(D(s)).
$$
These isomorphisms are compatible with restriction. Hence restriction and global sections give inverse equivalences
$$
\mathsf{Mod}_R^{I\text{-loc}}\simeq\operatorname{QCoh}(U).
$$

**Computing cokernels.** For arbitrary $I$, the category of $I$-local modules is equivalent to the Gabriel quotient by the subcategory of $I$-nilpotent modules. To compute a cokernel in this quotient, apply $I$-localization to the module cokernel. Returning to the punctured plane, consider
$$
R^2\longrightarrow R,\qquad(a,b)\longmapsto ax+by.
$$
In the classical category of $R$-modules the image is $J=(x,y)$ and the cokernel is $R/J\cong k$. Since $R/J$ vanishes upon localization at either $x$ or $y$, its $I$-localization is zero. Thus in the category of $I$-local modules the same map has zero cokernel and image $R$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[row sep=2em]
P\arrow[r,"h"]\arrow[dr,"u"']& Q\arrow[d,dashed,"{\exists!\,v}",teal!65!black]\\
&M
\end{tikzcd}
```
```tikz fig-2 zh
\begin{tikzpicture}[scale=1.0, >=Latex]
  % Open union U = D(x) \cup D(y)
  \fill[teal!8, rounded corners=5pt] (-3.15,-1.65) rectangle (3.15,1.65);
  \draw[teal!65!black, thick, rounded corners=5pt] (-3.15,-1.65) rectangle (3.15,1.65);
  \node[above, font=\small, text=teal!65!black] at (0,1.68) {$U = D(x) \cup D(y) = \mathbb{A}^2_k \setminus \{0\}$};
  % Axes inside U
  \draw[teal!65!black, thick] (-2.95,0) -- (-0.16,0);
  \draw[teal!65!black, thick] (0.16,0) -- (2.95,0);
  \node[above left, font=\scriptsize, text=teal!65!black] at (2.92,0.03) {$V(y)\setminus\{0\} \subset D(x)$};
  \draw[teal!65!black, thick] (0,-1.48) -- (0,-0.16);
  \draw[teal!65!black, thick] (0,0.16) -- (0,1.48);
  \node[right, font=\scriptsize, text=teal!65!black] at (0.06,1.22) {$V(x)\setminus\{0\} \subset D(y)$};
  % Top-left quadrant label for D(xy)
  \node[font=\small, text=teal!65!black!85] at (-1.60,0.92) {$D(xy) = D(x) \cap D(y)$};
  \node[font=\scriptsize, text=teal!65!black!85] at (-1.60,0.50) {$\text{（两条轴都去掉）}$};
  % Punctured origin V(x,y) = {(0,0)}
  \draw[red!62!black, very thick, fill=white] (0,0) circle (3.0pt);
  \draw[->, red!62!black, line width=0.75pt] (0.62,-0.56) -- (0.11,-0.10);
  \node[font=\small, text=red!62!black] at (1.52,-0.78) {$V(x,y) = \{(0,0)\}$};
  \node[font=\scriptsize, text=red!62!black] at (1.52,-1.18) {$\text{余维为 }2$};
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[scale=1.0, >=Latex]
  % Open union U = D(x) \cup D(y)
  \fill[teal!8, rounded corners=5pt] (-3.15,-1.65) rectangle (3.15,1.65);
  \draw[teal!65!black, thick, rounded corners=5pt] (-3.15,-1.65) rectangle (3.15,1.65);
  \node[above, font=\small, text=teal!65!black] at (0,1.68) {$U = D(x) \cup D(y) = \mathbb{A}^2_k \setminus \{0\}$};
  % Axes inside U
  \draw[teal!65!black, thick] (-2.95,0) -- (-0.16,0);
  \draw[teal!65!black, thick] (0.16,0) -- (2.95,0);
  \node[above left, font=\scriptsize, text=teal!65!black] at (2.92,0.03) {$V(y)\setminus\{0\} \subset D(x)$};
  \draw[teal!65!black, thick] (0,-1.48) -- (0,-0.16);
  \draw[teal!65!black, thick] (0,0.16) -- (0,1.48);
  \node[right, font=\scriptsize, text=teal!65!black] at (0.06,1.22) {$V(x)\setminus\{0\} \subset D(y)$};
  % Top-left quadrant label for D(xy)
  \node[font=\small, text=teal!65!black!85] at (-1.60,0.92) {$D(xy) = D(x) \cap D(y)$};
  \node[font=\scriptsize, text=teal!65!black!85] at (-1.60,0.50) {$\text{(both axes removed)}$};
  % Punctured origin V(x,y) = {(0,0)}
  \draw[red!62!black, very thick, fill=white] (0,0) circle (3.0pt);
  \draw[->, red!62!black, line width=0.75pt] (0.62,-0.56) -- (0.11,-0.10);
  \node[font=\small, text=red!62!black] at (1.52,-0.78) {$V(x,y) = \{(0,0)\}$};
  \node[font=\scriptsize, text=red!62!black] at (1.52,-1.18) {$\text{codimension }2$};
\end{tikzpicture}
```

```tikz fig-3
\begin{tikzcd}
R\arrow[r,"\iota_x"]\arrow[d,"\iota_y"']\arrow[dr,phantom,"\lrcorner",very near start]& R_x\arrow[d,"\iota_y"]\\
R_y\arrow[r,"\iota_x"']&R_{xy}
\end{tikzcd}
```

```tikz fig-image
\begin{tikzcd}[column sep=2.6em, row sep=2.0em]
P\arrow[r,two heads,"p"]\arrow[dr,"u"'] & \operatorname{im} h\arrow[r,hook,"j"]\arrow[d,"w"]& Q\arrow[dl,dashed,"v",teal!65!black]\\
&M&
\end{tikzcd}
```

```tikz fig-hom
\begin{tikzcd}[column sep=2.3em, row sep=2.1em]
\operatorname{Hom}_R(Q,M) \arrow[r,"h^*"]\arrow[d,"\lambda_Q"']&\operatorname{Hom}_R(P,M)\arrow[d,"\lambda_P"]\\
\operatorname{Hom}_{R_f}(Q_f,M) \arrow[r,"{(h_f)^*}"'] &\operatorname{Hom}_{R_f}(P_f,M)
\end{tikzcd}
```

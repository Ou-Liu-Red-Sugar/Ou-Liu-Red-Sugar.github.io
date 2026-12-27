+++
order = 34
catalog_order = 160
related = ["ring-action", "extension-of-scalars", "adjunction", "weil-restriction", "tensor-product"]
keywords = ["标量限制", "限制纯量"]
tags = ["GNWY", "GNRC"]
glossary = ["I:restriction of scalars"]

[[references]]
author = "The Stacks Project Authors"
title = "Epimorphisms of rings"
url = "https://stacks.math.columbia.edu/tag/04VM"
lang = "en"
locators = [{ locator = "§10.107 (Tag 04VM)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Right adjoint of pushforward for finite morphisms"
url = "https://stacks.math.columbia.edu/tag/0AWZ"
lang = "en"
locators = [{ locator = "§48.11 (Tag 0AWZ)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Trivial duality for a ring map"
url = "https://stacks.math.columbia.edu/tag/0A6Z"
lang = "en"
locators = [{ locator = "Lemma 47.13.1 (Tag 0A6Z)" }]

[[references]]
author = "The Stacks Project Authors"
title = "A duality theory"
url = "https://stacks.math.columbia.edu/tag/0AU3"
lang = "en"
locators = [{ locator = "§48.19 (2), (6) (Tag 0AU3)" }]
+++

# 纯量限制

复直线 $\mathbb C$ 也可以看成实平面。向量和加法都不变，只用实数作数乘。这就是沿 $\mathbb R\hookrightarrow\mathbb C$ 作**纯量限制**。在 $\mathbb C$ 上只需取 $1$ 作基，在 $\mathbb R$ 上则可取 $1,i$ 作基。

改用实数作纯量，线性映射反而多了。例如，复共轭 $c(z)=\bar z$ 保持加法，对每个实数 $r$ 都有 $c(rz)=r\,c(z)$，所以 $c$ 是实线性的。若它还是复线性的，乘以 $i$ 和取共轭的次序就可以交换。

![从 1 出发，先乘 i 再取共轭得到负 i，先取共轭再乘 i 得到 i，两者不同。](#fig-2)
*从 $1$ 出发，$c(i\cdot1)=-i$，而 $i\,c(1)=i$，所以 $c$ 不是复线性的。*

## 定义

设 $\varphi\colon R\to S$ 是交换环同态。记 $R$ 和 $S$ 上的模范畴分别为 $\mathcal M_R$ 和 $\mathcal M_S$。两边同取经典模范畴，或同取导出模范畴。给定 $S$-模 $N$，将 $\varphi$ 与 $S$ 在 $N$ 上的[[ring-action|环作用]]复合，就得到 $R$ 在 $N$ 上的作用。所得的 $R$-模称为 $N$ 沿 $\varphi$ 的**纯量限制**。记相应的函子为
$$
U=\operatorname{Res}_R^S=\varphi_*
\colon\mathcal M_S\longrightarrow\mathcal M_R.
$$
对经典模，记 $S$ 的作用为环同态 $\rho\colon S\to\operatorname{End}_{\mathbb Z}(N)$。每个 $r\in R$ 都通过它在 $S$ 中的像作用于 $n\in N$，即
$$
r\cdot n=\varphi(r)n.
$$

![从 R 沿环同态到 S，再由 S 的作用到 N 的自同态环，复合即为 R 的作用。](#fig-3)
*加法群仍是 $N$。每个 $r$ 怎样作用只取决于 $\varphi(r)$，所以 $\varphi$ 不必是单射。*

对导出模，限制纯量时也要保留作用的相容同伦。用复形计算时，逐项限制纯量，底层 Abel 群和微分都不变，因而拟同构仍是拟同构。

## 例子

**经典模的同态.** 对任意 $S$-线性映射 $g\colon N\to N'$，有
$$
g(r\cdot n)=g(\varphi(r)n)=\varphi(r)g(n)=r\cdot g(n).
$$
可见同一个函数也给出 $R$-线性映射 $UN\to UN'$。原来不同的映射仍然不同，故 $U$ 忠实。开头的复共轭则说明 $U$ 未必是满函子。

**复直线上的实线性映射.** 限制纯量后究竟多了哪些映射？复直线到自身的复线性映射都有 $z\mapsto(a+bi)z$ 的形式，其中 $a,b\in\mathbb R$。在实基 $(1,i)$ 下，这个映射的矩阵为
$$
\begin{pmatrix}a&-b\\b&a\end{pmatrix}.
$$
这些矩阵在 $M_2(\mathbb R)$ 中只构成二维实子空间。若把 $z$ 和 $\bar z$ 的复数倍相加，就能写出所有实线性映射。具体地说，对任意实线性映射 $F\colon\mathbb C\to\mathbb C$，存在唯一的一对复数 $u,v$ 使
$$
F(z)=uz+v\bar z.
$$
要确定这两个系数，依次代入实基向量 $1,i$。由 $u+v=F(1)$ 和 $i(u-v)=F(i)$ 得
$$
\begin{aligned}
u&=\tfrac12(F(1)-iF(i)),\\
v&=\tfrac12(F(1)+iF(i)).
\end{aligned}
$$
反过来，取这两个系数，实线性映射 $z\mapsto uz+v\bar z$ 和 $F$ 在一组实基上相同，因而处处相同。由系数的唯一性可知，$F$ 是复线性的当且仅当 $v=0$。

**有限生成性与投射性.** 限制纯量后，原来的一组生成元还够用吗？$\mathbb Q$ 作为自身上的模由 $1$ 生成。沿 $\mathbb Z\hookrightarrow\mathbb Q$ 限制纯量后，任取有限多个有理数，设它们的公分母为 $d>0$。这些数的整系数线性组合都在 $\tfrac1d\mathbb Z$ 中，因而得不到 $\tfrac1{2d}$。所以 $\mathbb Q$ 作为 $\mathbb Z$-模不再有限生成。

$\mathbb Q$ 也不是投射 $\mathbb Z$-模。事实上，投射 $\mathbb Z$-模都是自由模，而非零自由 $\mathbb Z$-模的基向量不可能是模中某个元素的两倍。$\mathbb Q$ 中的每个元素 $q$ 却都是 $q/2$ 的两倍。

再看 $\mathbb F_2$。它是秩一自由 $\mathbb F_2$-模，沿 $\mathbb Z\twoheadrightarrow\mathbb F_2$ 限制纯量后，仍由 $\bar1$ 生成。它还是投射模吗？考察短正合列
$$
0\longrightarrow\mathbb Z\xrightarrow{2}\mathbb Z
\xrightarrow{q}\mathbb F_2\longrightarrow0.
$$
若 $\mathbb F_2$ 是投射 $\mathbb Z$-模，恒等映射就能沿 $q$ 提升，得到 $q$ 的截面 $s$。

![右边是二元域上的恒等映射，底边是模二约化 q。虚线表示要找的从二元域到整数群的截面 s。](#fig-4)
*截面 $s$ 应满足 $q(s(\bar1))=\bar1$。又因为 $s$ 是加法群同态，$2s(\bar1)=s(2\bar1)=0$。*

于是 $s(\bar1)$ 只能是整数 $0$，与 $q(s(\bar1))=\bar1$ 矛盾。所以 $\mathbb F_2$ 不是投射 $\mathbb Z$-模。

## 性质

**两个伴随.** 给定 $R$-模 $M$ 和 $S$-模 $N$，怎样把 $M\to UN$ 或 $UN\to M$ 改写成 $S$-模之间的态射？[[extension-of-scalars|纯量扩张]] $L$ 和余诱导 $C$ 分别是纯量限制 $U$ 的左、右[[adjunction|伴随]]。

![纯量扩张 L 和余诱导 C 都从 R 模范畴到 S 模范畴，纯量限制 U 反向。](#fig-1)
*上方的 $L$ 和下方的 $C$ 都把 $R$-模送到 $S$-模，中间的 $U$ 把 $S$-模送到 $R$-模。*

若 $UN$ 是终点，就对 $M$ 作纯量扩张。若 $UN$ 是起点，就对 $M$ 作余诱导。相应的映射生象有自然等价
$$
\begin{aligned}
\operatorname{Map}_R(M,UN)&\simeq\operatorname{Map}_S(LM,N),\\
\operatorname{Map}_R(UN,M)&\simeq\operatorname{Map}_S(N,CM).
\end{aligned}
$$
在导出模范畴中，这两个伴随分别是
$$
LM=M\otimes_R^{\mathbf L} S,\qquad
CM=\mathbf R\operatorname{Hom}_R(S,M).
$$
这里 $S$ 在 $CM$ 上的作用来自 $S$ 在自身上的右乘。

对经典模，$LM=M\otimes_R S$，$CM=\operatorname{Hom}_R(S,M)$。此时可以直接写出 $S$ 在 $CM$ 上的作用。对 $k\in CM$ 和 $s,t\in S$，有
$$
(s\cdot k)(t)=k(ts).
$$

在经典模范畴中，两条伴随等价就是线性映射集之间的双射。给定 $R$-线性映射 $u\colon M\to UN$，沿伴随的单位将它延拓为 $S$-线性映射
$$
\begin{aligned}
g\colon M\otimes_R S&\longrightarrow N,\\
m\otimes s&\longmapsto s\,u(m).
\end{aligned}
$$
令 $s=1$，就从 $g$ 取回了 $u$。

现在把方向反过来，给定 $R$-线性映射 $f\colon UN\to M$。要构造 $h\colon N\to CM$，就要给每个 $n\in N$ 指定一个 $R$-线性映射 $S\to M$。让 $t$ 遍历 $S$，考察 $f$ 在 $tn$ 处的值，令
$$
h(n)\colon t\longmapsto f(tn).
$$
对固定的 $n$，$t\mapsto tn$ 和 $f$ 都是 $R$-线性的，故 $h(n)\in CM$。由 $f$ 的可加性，$h(n+n')=h(n)+h(n')$。再用 $CM$ 上的纯量作用便有
$$
h(sn)(t)=f((ts)n)=(s\cdot h(n))(t).
$$
所以 $h$ 是 $S$-线性的。对 $h$ 限制纯量后，在 $1$ 处求值就能取回 $f$。

![从 UN 沿虚线 Uh 到 UCM，再沿右边在 1 处求值得到 M 中的元素，与沿斜边应用 f 相同。](#fig-5)
*右边的求值映射 $\mathrm{ev}_1\colon UCM\to M$ 是 $R$-线性的。它把 $k$ 送到 $k(1)$，所以 $\mathrm{ev}_1(h(n))=f(n)$。*

反过来，任给 $S$-线性映射 $h\colon N\to CM$，令 $f(n)=h(n)(1)$。由 $h$ 的 $S$-线性可得 $f(tn)=h(tn)(1)=h(n)(t)$，所以两种构造互逆。

**正合性.** 由于 $U$ 既有左伴随又有右伴随，它保持小极限与小余极限，因而正合。

在经典模范畴中，若 $S$ 作为 $R$-模[[flatness|平坦]]，则 $L$ 正合。对内射 $S$-模 $N$，函子 $\operatorname{Hom}_S(L(-),N)$ 也正合。由第一条伴随双射可知 $\operatorname{Hom}_R(-,UN)$ 正合，故 $UN$ 是内射 $R$-模。

若 $S$ 是投射 $R$-模，则 $C$ 正合。对投射 $S$-模 $N$，函子 $\operatorname{Hom}_S(N,C(-))$ 也正合。由第二条伴随双射可知 $\operatorname{Hom}_R(UN,-)$ 正合，故 $UN$ 是投射 $R$-模。

**全忠实性.** 什么时候限制纯量后不会多出新的线性映射？给定两个 $S$-模 $N,N'$，纯量限制诱导映射
$$
\operatorname{Map}_S(N,N')\longrightarrow\operatorname{Map}_R(UN,UN').
$$
对经典模，$U$ 已经忠实。若每个 $R$-线性映射 $UN\to UN'$ 都来自 $S$-线性映射 $N\to N'$，上式就是双射。对任意 $N,N'$ 都得到双射，便是说 $U$ 全忠实。对导出模，$U$ 全忠实要求上式对任意 $N,N'$ 都是映射生象之间的等价。

由伴随 $L\dashv U$，$U$ 全忠实当且仅当对每个 $S$-模 $N$，余单位 $\varepsilon_N\colon LUN\to N$ 都是等价。其实只需检验 $N=S$ 的情形，此时余单位就是乘法 $\mu$。把 $\mu$ 看作 $S$-双模之间的态射，在 $S$ 上与 $N$ 作[[tensor-product|张量积]]，就能得到一般的余单位。

![上边把乘法与 N 在 S 上作张量积。经左右两侧的自然等价，就得到下边的余单位。](#fig-6)
*左上角用括号里的第一个 $S$ 与 $N$ 作张量积，第二个 $S$ 给出结果上的纯量作用。*

图中两条竖箭头都是自然等价。对经典模，左边将 $n\otimes(s\otimes t)$ 送到 $sn\otimes t$，右边将 $n\otimes s$ 送到 $sn$。对导出模，图中每处张量积都取[[derived-tensor-product|导出张量积]]。若 $\mu$ 是等价，上边就是等价，因而 $\varepsilon_N$ 也是等价。

因此，在经典模范畴中，$U$ 全忠实当且仅当乘法给出同构
$$
\mu\colon S\otimes_R S\xrightarrow{\sim}S.
$$
这等价于 $\varphi$ 是交换环范畴中的满态射。商映射和[[ring-localization|局部化]]都满足这个条件。比如模 $2$ 约化给出 $\mathbb F_2\otimes_{\mathbb Z}\mathbb F_2\cong\mathbb F_2$。

在导出模范畴中，要求乘法给出等价
$$
\mu\colon S\otimes_R^{\mathbf L} S\xrightarrow{\sim}S.
$$
局部化是平坦的，因而仍满足这个条件。再看模 $2$ 约化。先前的短正合列给出了 $\mathbb F_2$ 的自由消解。把其中的两项 $\mathbb Z$ 分别放在上同调次数 $-1,0$，逐项与 $\mathbb F_2$ 作张量积，得到
$$
\mathbb F_2\otimes_{\mathbb Z}^{\mathbf L}\mathbb F_2
\simeq[\,\mathbb F_2\xrightarrow{0}\mathbb F_2\,].
$$
乘法在第 $-1$ 次上同调上诱导的是 $\mathbb F_2\to0$，所以这次纯量限制在导出模范畴之间并不全忠实。

## 关联

**拟凝聚层.** 设 $f\colon\operatorname{Spec}S\to\operatorname{Spec}R$ 由 $\varphi$ 诱导。对经典拟凝聚层，$L$ 对应于拉回 $f^*$，$U$ 对应于前推 $f_*$。若 $f$ 是 Noether 仿射概形间的有限态射，则在上同调下有界的拟凝聚导出范畴中，$\mathbf R f_*$ 的右伴随是 Grothendieck 对偶中的[[exceptional-pullback|反常拉回]] $f^!$。它对应于导出余诱导 $C$。

**Weil 限制.** 在点函子范畴中，沿 $f$ 作基变换的右伴随称为 [[weil-restriction|Weil 限制]]，也称为纯量限制。给定 $S$ 上的点函子 $X$，先把测试用的 $R$-代数 $T$ 扩张为 $S$-代数 $T\otimes_R S$，结构映射为 $s\mapsto1\otimes s$。再取 $X$ 在这个代数上的值，就得到
$$
(R_{S/R}X)(T)=X(T\otimes_R S).
$$

回到开头的 $\mathbb R\hookrightarrow\mathbb C$。取复仿射直线 $X=\mathbb A^1_{\mathbb C}$。对任意实代数 $T$，$X$ 在 $T\otimes_{\mathbb R}\mathbb C$ 上的点就是这个代数的元素。由 $\mathbb C$ 的实基 $(1,i)$ 得到关于 $T$ 自然的双射
$$
T\otimes_{\mathbb R}\mathbb C\longrightarrow T^2,\qquad
a\otimes1+b\otimes i\longmapsto(a,b).
$$
所以这条复直线的 Weil 限制由实仿射平面表示。一般概形的 Weil 限制是否仍由概形表示，需另行判断。

# restriction of scalars

The complex line $\mathbb C$ can also be viewed as a real plane. Keep the same vectors and addition, but use only real scalars. This is **restriction of scalars** along $\mathbb R\hookrightarrow\mathbb C$. Over $\mathbb C$, the vector $1$ alone forms a basis. Over $\mathbb R$, we can take $1,i$ as a basis.

More maps are linear when we use real scalars. For example, complex conjugation $c(z)=\bar z$ preserves addition and satisfies $c(rz)=r\,c(z)$ for every real $r$, so it is real-linear. If it were complex-linear, it would commute with multiplication by $i$.

![Starting at 1, multiplying by i before conjugation gives minus i. Reversing the order gives i.](#fig-2)
*At $1$ we get $c(i\cdot1)=-i$ but $i\,c(1)=i$, so $c$ is not complex-linear.*

## Definition

Let $\varphi\colon R\to S$ be a map of commutative rings. Write $\mathcal M_R$ and $\mathcal M_S$ for the two module categories, either both classical or both derived. Precomposing the [[ring-action|action of $S$]] on an $S$-module $N$ with $\varphi$ makes $N$ an $R$-module, called the **restriction of scalars** of $N$ along $\varphi$. Write the resulting functor as
$$
U=\operatorname{Res}_R^S=\varphi_*
\colon\mathcal M_S\longrightarrow\mathcal M_R.
$$
For a classical module, write $\rho\colon S\to\operatorname{End}_{\mathbb Z}(N)$ for the action of $S$. Each $r\in R$ acts on $n\in N$ through its image in $S$, so
$$
r\cdot n=\varphi(r)n.
$$

![The action of R on N is the composite of the ring map from R to S and the action of S.](#fig-3)
*The additive group is unchanged. Only $\varphi(r)$ enters the formula, so $\varphi$ need not be injective.*

For derived modules we also restrict the coherent homotopies of the action. On complexes we restrict scalars term by term. The underlying abelian groups and differentials are unchanged, so quasi-isomorphisms remain quasi-isomorphisms.

## Examples

**Maps of classical modules.** For an $S$-linear map $g\colon N\to N'$,
$$
g(r\cdot n)=g(\varphi(r)n)=\varphi(r)g(n)=r\cdot g(n).
$$
Thus the same function defines an $R$-linear map $UN\to UN'$. Distinct maps remain distinct, so $U$ is faithful. Complex conjugation shows that it need not be full.

**Real-linear maps on the complex line.** Which maps do we gain by restricting scalars? Every complex-linear map from $\mathbb C$ to itself is multiplication by some $a+bi$ with $a,b\in\mathbb R$. In the real basis $(1,i)$ its matrix is
$$
\begin{pmatrix}a&-b\\b&a\end{pmatrix}.
$$
These matrices form a two-dimensional real subspace of $M_2(\mathbb R)$. Allowing a term involving conjugation gives all real-linear maps. More precisely, for each real-linear map $F\colon\mathbb C\to\mathbb C$ there is a unique pair of complex numbers $u,v$ such that
$$
F(z)=uz+v\bar z.
$$
To find the coefficients, evaluate at the real basis vectors $1$ and $i$. The equations $u+v=F(1)$ and $i(u-v)=F(i)$ force
$$
\begin{aligned}
u&=\tfrac12(F(1)-iF(i)),\\
v&=\tfrac12(F(1)+iF(i)).
\end{aligned}
$$
Conversely, with these coefficients the real-linear map $z\mapsto uz+v\bar z$ agrees with $F$ on a real basis and hence everywhere. By uniqueness, $F$ is complex-linear if and only if $v=0$.

**Finite generation and projectivity.** Does a generating set still suffice after restriction of scalars? The element $1$ generates $\mathbb Q$ over itself. Now restrict scalars along $\mathbb Z\hookrightarrow\mathbb Q$. Take any finite list of rational numbers and choose a common denominator $d>0$. Their integer linear combinations all lie in $\tfrac1d\mathbb Z$, so they cannot yield $\tfrac1{2d}$. Thus $\mathbb Q$ is not finitely generated over $\mathbb Z$.

Nor is $\mathbb Q$ projective over $\mathbb Z$. Every projective $\mathbb Z$-module is free, and no basis element of a nonzero free abelian group is twice a group element. In $\mathbb Q$, every $q$ is twice $q/2$.

Now take $\mathbb F_2$ as a free module of rank one over itself. After restriction along $\mathbb Z\twoheadrightarrow\mathbb F_2$, the element $\bar1$ still generates it. Is it still projective? Consider the short exact sequence
$$
0\longrightarrow\mathbb Z\xrightarrow{2}\mathbb Z
\xrightarrow{q}\mathbb F_2\longrightarrow0.
$$
If $\mathbb F_2$ were projective over $\mathbb Z$, its identity map would lift along $q$, giving a section $s$ of $q$.

![The right side is the identity on the field of two elements. The dashed arrow is the proposed section of reduction modulo two along the bottom.](#fig-4)
*A section $s$ would satisfy $q(s(\bar1))=\bar1$ and $2s(\bar1)=s(2\bar1)=0$.*

This forces $s(\bar1)=0$ in $\mathbb Z$, contradicting $q(s(\bar1))=\bar1$. Thus $\mathbb F_2$ is not projective over $\mathbb Z$.

## Properties

**The two adjoints.** Given an $R$-module $M$ and an $S$-module $N$, how can we express a map $M\to UN$ or $UN\to M$ as a map of $S$-modules? Restriction of scalars $U$ has [[extension-of-scalars|extension of scalars]] $L$ as its [[adjunction|left adjoint]] and coinduction $C$ as its right adjoint.

![Extension L and coinduction C go from R-modules to S-modules. Restriction U goes in the opposite direction.](#fig-1)
*Both $L$ and $C$ take $R$-modules to $S$-modules. The functor $U$ goes the other way.*

When $UN$ is the target, extend scalars on $M$. When $UN$ is the source, coinduce $M$. The corresponding natural equivalences of mapping animae are
$$
\begin{aligned}
\operatorname{Map}_R(M,UN)&\simeq\operatorname{Map}_S(LM,N),\\
\operatorname{Map}_R(UN,M)&\simeq\operatorname{Map}_S(N,CM).
\end{aligned}
$$
For derived modules these adjoints are
$$
LM=M\otimes_R^{\mathbf L} S,\qquad
CM=\mathbf R\operatorname{Hom}_R(S,M).
$$
The $S$-action on $CM$ comes from right multiplication on $S$.

For classical modules, $LM=M\otimes_R S$ and $CM=\operatorname{Hom}_R(S,M)$. Here we can write down the action explicitly. For $k\in CM$ and $s,t\in S$ we have
$$
(s\cdot k)(t)=k(ts).
$$

In this classical setting the two adjunctions give bijections between sets of linear maps. Given an $R$-linear map $u\colon M\to UN$, we extend it along the unit to an $S$-linear map
$$
\begin{aligned}
g\colon M\otimes_R S&\longrightarrow N,\\
m\otimes s&\longmapsto s\,u(m).
\end{aligned}
$$
Setting $s=1$ recovers $u$.

Now reverse the direction and take an $R$-linear map $f\colon UN\to M$. To construct $h\colon N\to CM$, we need an $R$-linear map $S\to M$ for each $n\in N$. Let $t$ vary over $S$ and evaluate $f$ at $tn$. This gives
$$
h(n)\colon t\longmapsto f(tn).
$$
For fixed $n$, both $t\mapsto tn$ and $f$ are $R$-linear, so $h(n)\in CM$. Additivity of $f$ gives $h(n+n')=h(n)+h(n')$. By the formula for the $S$-action on $CM$,
$$
h(sn)(t)=f((ts)n)=(s\cdot h(n))(t).
$$
Thus $h$ is $S$-linear. Restricting scalars on $h$ and then evaluating at $1$ recovers $f$.

![Following Uh across the top and then evaluating at 1 on the right gives the same map as following f along the diagonal.](#fig-5)
*The right vertical map $\mathrm{ev}_1\colon UCM\to M$ is $R$-linear. It sends $k$ to $k(1)$, so $\mathrm{ev}_1(h(n))=f(n)$.*

Conversely, given an $S$-linear map $h\colon N\to CM$, put $f(n)=h(n)(1)$. By $S$-linearity, $f(tn)=h(tn)(1)=h(n)(t)$, so the two constructions are inverse.

**Exactness.** Since $U$ has both a left and a right adjoint, it preserves small limits and colimits and is therefore exact.

For classical modules, if $S$ is [[flatness|flat]] over $R$, then $L$ is exact. For an injective $S$-module $N$, the functor $\operatorname{Hom}_S(L(-),N)$ is then exact. By the first adjunction, $\operatorname{Hom}_R(-,UN)$ is exact as well, so $UN$ is injective over $R$.

If $S$ is projective over $R$, then $C$ is exact. For a projective $S$-module $N$, the functor $\operatorname{Hom}_S(N,C(-))$ is then exact. By the second adjunction, $\operatorname{Hom}_R(UN,-)$ is exact as well, so $UN$ is projective over $R$.

**Full faithfulness.** When does restriction of scalars introduce no new linear maps? For any pair of $S$-modules $N,N'$, restriction induces a map
$$
\operatorname{Map}_S(N,N')\longrightarrow\operatorname{Map}_R(UN,UN').
$$
For classical modules $U$ is already faithful. If every $R$-linear map $UN\to UN'$ comes from an $S$-linear map $N\to N'$, the displayed map is a bijection. Full faithfulness means that we have a bijection for every pair $N,N'$. For derived modules, full faithfulness requires an equivalence of mapping animae for every such pair.

By the adjunction $L\dashv U$, the functor $U$ is fully faithful if and only if the counit $\varepsilon_N\colon LUN\to N$ is an equivalence for every $S$-module $N$. In fact, it suffices to check the case $N=S$, where the counit is multiplication $\mu$. Regard $\mu$ as a map of $S$-bimodules. Taking its [[tensor-product|tensor product]] with $N$ over $S$ recovers the general counit.

![Tensoring multiplication over S with N gives the counit at N under the two vertical equivalences.](#fig-6)
*At the upper left, the tensor product with $N$ uses the first copy of $S$ inside the parentheses. The second copy acts on the result.*

Both vertical maps are natural equivalences. For classical modules the left map sends $n\otimes(s\otimes t)$ to $sn\otimes t$, and the right map sends $n\otimes s$ to $sn$. For derived modules all tensor products in the diagram are [[derived-tensor-product|derived tensor products]]. If $\mu$ is an equivalence, then so is the top map and hence the counit $\varepsilon_N$.

Thus for classical modules $U$ is fully faithful if and only if multiplication is an isomorphism
$$
\mu\colon S\otimes_R S\xrightarrow{\sim}S.
$$
This is equivalent to $\varphi$ being an epimorphism of commutative rings. Quotients and [[ring-localization|localizations]] satisfy this condition. For example, reduction modulo $2$ gives $\mathbb F_2\otimes_{\mathbb Z}\mathbb F_2\cong\mathbb F_2$.

For derived modules, multiplication must be an equivalence
$$
\mu\colon S\otimes_R^{\mathbf L} S\xrightarrow{\sim}S.
$$
Localizations still satisfy it because they are flat. Return to reduction modulo $2$. The short exact sequence above gives a free resolution of $\mathbb F_2$. Place its two copies of $\mathbb Z$ in cohomological degrees $-1,0$ and tensor term by term with $\mathbb F_2$ to obtain
$$
\mathbb F_2\otimes_{\mathbb Z}^{\mathbf L}\mathbb F_2
\simeq[\,\mathbb F_2\xrightarrow{0}\mathbb F_2\,].
$$
In degree $-1$ multiplication induces $\mathbb F_2\to0$ on cohomology. Derived restriction is therefore not fully faithful in this example.

## Connections

**Quasi-coherent sheaves.** Let $f\colon\operatorname{Spec}S\to\operatorname{Spec}R$ be induced by $\varphi$. For classical quasi-coherent sheaves, $L$ corresponds to pullback $f^*$ and $U$ to pushforward $f_*$. Suppose $f$ is finite and the two affine schemes are Noetherian. In the bounded-below derived categories of complexes with quasi-coherent cohomology, the right adjoint of $\mathbf R f_*$ is the [[exceptional-pullback|exceptional pullback]] $f^!$ of Grothendieck duality. It corresponds to derived coinduction $C$.

**Weil restriction.** In the category of functors of points, the right adjoint to base change along $f$ is called [[weil-restriction|Weil restriction]], or restriction of scalars. Given a functor of points $X$ over $S$, first extend the test $R$-algebra $T$ to the $S$-algebra $T\otimes_R S$ with structure map $s\mapsto1\otimes s$. Evaluating $X$ on this algebra gives
$$
(R_{S/R}X)(T)=X(T\otimes_R S).
$$

Return to $\mathbb R\hookrightarrow\mathbb C$ and take the complex affine line $X=\mathbb A^1_{\mathbb C}$. For any real algebra $T$, the points of $X$ over $T\otimes_{\mathbb R}\mathbb C$ are the elements of this algebra. The real basis $(1,i)$ of $\mathbb C$ gives a bijection natural in $T$
$$
T\otimes_{\mathbb R}\mathbb C\longrightarrow T^2,\qquad
a\otimes1+b\otimes i\longmapsto(a,b).
$$
Thus the real affine plane represents the Weil restriction of the complex affine line. For a general scheme, representability requires a separate argument.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=8.5em]
\mathcal M_R \arrow[r,bend left=37,"{L}", ""{name=U,below}] \arrow[r,bend right=37,"{C}"', ""{name=D,above}] & \mathcal M_S\arrow[l,"{U=\operatorname{Res}_R^S}" description, ""{name=MU,above}, ""{name=MD,below}]
\arrow[phantom, from=U, to=MU, "{\scriptstyle \bot}"]
\arrow[phantom, from=MD, to=D, "{\scriptstyle \bot}"]
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=2.6em,row sep=1.7em]
& i\arrow[r,"c"]&-i\\
1\arrow[ur,"\times i"]\arrow[dr,"c"']&&\rotatebox{90}{$\ne$}\\
&1\arrow[r,"\times i"']&i
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=4.2em,row sep=2.3em]
R\arrow[r,"\varphi"]\arrow[dr,"\rho\circ\varphi"',teal] & S\arrow[d,"\rho"]\\
&\operatorname{End}_{\mathbb Z}(N)
\end{tikzcd}
```

```tikz fig-4
\begin{tikzcd}[row sep=2.5em,column sep=3.2em]
& \mathbb F_2\arrow[dl,dashed,"s"',red]\arrow[d,"\mathrm{id}"]\\
\mathbb Z\arrow[r,two heads,"q"']&\mathbb F_2
\end{tikzcd}
```

```tikz fig-5
\begin{tikzcd}[column sep=3.8em,row sep=2.4em]
UN\arrow[r,dashed,"Uh",teal]\arrow[dr,"f"']&UCM\arrow[d,"\mathrm{ev}_1"]\\
&M
\end{tikzcd}
```

```tikz fig-6
\begin{tikzcd}[column sep=3.3em,row sep=2.6em]
N\otimes_S(S\otimes_R S)\arrow[r,"1\otimes\mu"]\arrow[d,"\sim"'] & N\otimes_S S\arrow[d,"\sim"]\\
UN\otimes_R S\arrow[r,"\varepsilon_N"',teal]&N
\end{tikzcd}
```

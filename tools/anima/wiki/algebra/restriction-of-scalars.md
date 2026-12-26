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
+++

# 纯量限制

把复直线 $\mathbb C$ 看作实向量空间，向量的加法没有变，能用来数乘的却只有实数了。这样一来，原来不满足线性条件的映射也可能成了线性映射。比如复共轭满足
$$
\overline{rz}=r\bar z\quad(r\in\mathbb R),\qquad
\overline{iz}=-i\bar z.
$$
这里实数通过包含映射 $\mathbb R\hookrightarrow\mathbb C$ 作用在向量上。沿一般的环同态也能这样**限制纯量**，即使这个同态并非单射。

## 定义

设 $\varphi\colon R\to S$ 是交换环同态。记两边的模范畴为 $\mathcal M_R$ 和 $\mathcal M_S$，同取经典模范畴或同取导出模范畴。给定 $S$-模 $N$，将它的[[ring-action|环作用]]与 $\varphi$ 复合，所得的 $R$-模称为 $N$ 沿 $\varphi$ 的**纯量限制**。记相应的函子为
$$
U=\operatorname{Res}_R^S=\varphi_*
\colon\mathcal M_S\longrightarrow\mathcal M_R.
$$
在导出情形，这一复合也限制了作用的相容同伦。用复形计算时，只需逐项限制纯量，微分照旧。

## 例子

**经典模.** $UN$ 的加法群就是 $N$ 的加法群，数乘为
$$
r\cdot n=\varphi(r)n.
$$
每个 $S$-线性映射仍是 $R$-线性的，不同的映射仍然不同。所以 $U$ 忠实。开头的复共轭说明它未必是满函子。

在实基 $(1,i)$ 下，复线性映射 $z\mapsto(a+bi)z$ 的矩阵为
$$
\begin{pmatrix}a&-b\\b&a\end{pmatrix}.
$$
这些矩阵只占 $M_2(\mathbb R)$ 中一个二维实子空间。任意实线性自同态 $F$ 都能唯一地写成
$$
F(z)=uz+v\bar z,\qquad u,v\in\mathbb C.
$$
事实上，令 $z=1,i$，就得到 $u+v=F(1)$ 和 $u-v=-iF(i)$，这两个方程唯一地确定了 $u,v$。

**有限生成性和投射性.** 沿 $\mathbb Z\hookrightarrow\mathbb Q$ 限制纯量，有限多个有理数都有公分母 $d>0$，只能生成 $\frac1d\mathbb Z$ 的子群。因而 $\mathbb Q$ 作为 $\mathbb Z$-模不再有限生成。它也不投射，因为投射 $\mathbb Z$-模都是自由模，而 $\mathbb Q$ 是非零可除群。

沿 $\mathbb Z\twoheadrightarrow\mathbb F_2$ 限制纯量，秩一自由模 $\mathbb F_2$ 仍有限生成，却也不再投射。它有长度为 $1$ 的自由消解
$$
0\longrightarrow\mathbb Z\xrightarrow{2}\mathbb Z
\longrightarrow\mathbb F_2\longrightarrow0.
$$

## 性质

**两个伴随.** [[extension-of-scalars|纯量扩张]] $L$ 是 $U$ 的[[adjunction|左伴随]]，余诱导 $C$ 是它的右伴随。

![纯量扩张 L 和余诱导 C 都从 R 模范畴到 S 模范畴，纯量限制 U 反向。](#fig-1)
*考虑 $R$-线性映射时，若 $UN$ 在终点就用 $L$，若 $UN$ 在起点就用 $C$。*

给定 $M\in\mathcal M_R$ 和 $N\in\mathcal M_S$，这两对伴随给出映射生象的自然等价
$$
\begin{aligned}
\operatorname{Map}_S(LM,N)&\simeq\operatorname{Map}_R(M,UN),\\
\operatorname{Map}_R(UN,M)&\simeq\operatorname{Map}_S(N,CM).
\end{aligned}
$$

在经典模范畴中，映射生象是静止的，这两条等价就是线性映射之间的双射。此时
$$
LM=M\otimes_R S,\qquad CM=\operatorname{Hom}_R(S,M).
$$
在 $CM$ 上，$s$ 的作用由下式给出。
$$
(s\cdot h)(t)=h(ts).
$$
给定 $S$-线性映射 $g\colon LM\to N$ 或 $R$-线性映射 $f\colon UN\to M$，相应的映射分别为
$$
\begin{aligned}
g&\longmapsto (m\mapsto g(m\otimes1)),\\
f&\longmapsto (n\mapsto (s\mapsto f(sn))).
\end{aligned}
$$
第一式的逆把 $u$ 送到 $m\otimes s\mapsto s\,u(m)$。第二式的逆只需在 $s=1$ 处求值。

在导出模范畴中，两个伴随相应地变为
$$
LM=M\otimes_R^{\mathbf L}S,\qquad
CM=\mathbf R\operatorname{Hom}_R(S,M).
$$

**正合性.** 由于两侧都有伴随，$U$ 保持小极限与小余极限，因而正合。在经典模范畴中，若 $S$ 在 $R$ 上[[flatness|平坦]]，则 $L$ 正合，故 $U$ 保持内射模。若 $S$ 是投射 $R$-模，则 $C$ 正合，故 $U$ 保持投射模。

**全忠实性.** $U$ 全忠实当且仅当对每个 $N$，余单位 $LUN\to N$ 都是等价。取 $N=S$ 得到乘法映射。反过来，让 $S$ 作用在 $S\otimes_R S$ 的第一个因子上，再将乘法映射与 $N$ 在 $S$ 上作[[tensor-product|张量积]]，就得到 $LUN\to N$。在导出情形，两次都用[[derived-tensor-product|导出张量积]]。于是经典模和导出模的判据分别为
$$
S\otimes_R S\xrightarrow{\sim}S,\qquad
S\otimes_R^{\mathbf L} S\xrightarrow{\sim}S.
$$
经典判据等价于 $\varphi$ 是交换环范畴中的满态射。商映射和[[ring-localization|局部化]]都满足它。导出判据则可能不成立。以先前的商映射 $\mathbb Z\to\mathbb F_2$ 为例，用上面的自由消解计算，得到
$$
\mathbb F_2\otimes_{\mathbb Z}^{\mathbf L}\mathbb F_2
\simeq [\,\mathbb F_2\xrightarrow{0}\mathbb F_2\,].
$$
左项在上同调次数 $-1$。乘法映射在这一度上诱导的是 $\mathbb F_2\to0$。此时导出模之间的纯量限制不全忠实。

## 关联

**拟凝聚层.** 设 $f\colon\operatorname{Spec}S\to\operatorname{Spec}R$ 由 $\varphi$ 诱导。对拟凝聚层，$L$ 对应拉回 $f^*$，$U$ 对应前推 $f_*$。若 $f$ 是 Noether 仿射概形间的有限态射，在下有界的拟凝聚导出范畴中，$C$ 对应 Grothendieck 对偶中的[[exceptional-pullback|反常拉回]] $f^!$。

**点函子.** 对点函子而言，沿 $f$ 作基变换的右伴随称为 [[weil-restriction|Weil 限制]]。给定 $S$-概形 $X$ 和 $R$-代数 $T$，先把测试环 $T$ 扩张到 $S$ 上，再取 $X$ 的点。
$$
(\operatorname{Res}_{S/R}X)(T)=X(T\otimes_R S).
$$
这个函子是否由 $R$-概形表示，还需另行判断。

# restriction of scalars

When we regard the complex line $\mathbb C$ as a real vector space, addition stays the same but the scalars are now real. A map that failed to be complex-linear can therefore be real-linear. For instance, complex conjugation satisfies
$$
\overline{rz}=r\bar z\quad(r\in\mathbb R),\qquad
\overline{iz}=-i\bar z.
$$
Here real numbers act through the inclusion $\mathbb R\hookrightarrow\mathbb C$. We can **restrict scalars** along any ring map, including a map that is not injective.

## Definition

Let $\varphi\colon R\to S$ be a map of commutative rings. Write $\mathcal M_R$ and $\mathcal M_S$ for the two module categories, either both classical or both derived. Precomposing the [[ring-action|action of $S$]] on an $S$-module $N$ with $\varphi$ makes $N$ an $R$-module, called the **restriction of scalars** of $N$ along $\varphi$. Write the resulting functor as
$$
U=\operatorname{Res}_R^S=\varphi_*
\colon\mathcal M_S\longrightarrow\mathcal M_R.
$$
In the derived setting this also restricts the coherence data of the action. On complexes, restrict scalars term by term and keep the differentials.

## Examples

**Classical modules.** The additive group of $UN$ is that of $N$, with scalar multiplication
$$
r\cdot n=\varphi(r)n.
$$
Every $S$-linear map is still $R$-linear and distinct maps remain distinct. Thus $U$ is faithful. Complex conjugation shows that it need not be full.

In the real basis $(1,i)$, the complex-linear map $z\mapsto(a+bi)z$ has matrix
$$
\begin{pmatrix}a&-b\\b&a\end{pmatrix}.
$$
These matrices form a two-dimensional real subspace of $M_2(\mathbb R)$. Every real-linear endomorphism $F$ has a unique expression
$$
F(z)=uz+v\bar z,\qquad u,v\in\mathbb C.
$$
Indeed, evaluation at $1$ and $i$ gives $u+v=F(1)$ and $u-v=-iF(i)$, which determine $u$ and $v$ uniquely.

**Finite generation and projectivity.** Restrict scalars along $\mathbb Z\hookrightarrow\mathbb Q$. Any finite list of rationals has a common denominator $d>0$, so it can only generate a subgroup of $\frac1d\mathbb Z$. Thus $\mathbb Q$ is not finitely generated over $\mathbb Z$. Nor is it projective, since projective $\mathbb Z$-modules are free and $\mathbb Q$ is a nonzero divisible group.

Along $\mathbb Z\twoheadrightarrow\mathbb F_2$ the free rank-one module $\mathbb F_2$ remains finitely generated but ceases to be projective. It has a free resolution of length one.
$$
0\longrightarrow\mathbb Z\xrightarrow{2}\mathbb Z
\longrightarrow\mathbb F_2\longrightarrow0.
$$

## Properties

**The two adjoints.** [[extension-of-scalars|Extension of scalars]] $L$ is [[adjunction|left adjoint]] to $U$, and coinduction $C$ is right adjoint to $U$.

![Extension L and coinduction C go from R-modules to S-modules. Restriction U goes in the opposite direction.](#fig-1)
*Use $L$ for maps into $UN$ and $C$ for maps out of $UN$.*

For $M\in\mathcal M_R$ and $N\in\mathcal M_S$ the adjunctions give natural equivalences of mapping animae
$$
\begin{aligned}
\operatorname{Map}_S(LM,N)&\simeq\operatorname{Map}_R(M,UN),\\
\operatorname{Map}_R(UN,M)&\simeq\operatorname{Map}_S(N,CM).
\end{aligned}
$$

For classical modules the mapping animae are discrete, so these equivalences are bijections of sets of linear maps. Here
$$
LM=M\otimes_R S,\qquad CM=\operatorname{Hom}_R(S,M).
$$
The action on $CM$ is given by
$$
(s\cdot h)(t)=h(ts).
$$
For $S$-linear $g\colon LM\to N$ and $R$-linear $f\colon UN\to M$, the bijections take the form
$$
\begin{aligned}
g&\longmapsto (m\mapsto g(m\otimes1)),\\
f&\longmapsto (n\mapsto (s\mapsto f(sn))).
\end{aligned}
$$
The first inverse sends $u$ to the map $m\otimes s\mapsto s\,u(m)$. The second inverse evaluates at $s=1$.

For derived modules the adjoints are
$$
LM=M\otimes_R^{\mathbf L}S,\qquad
CM=\mathbf R\operatorname{Hom}_R(S,M).
$$

**Exactness.** Having adjoints on both sides, $U$ preserves small limits and colimits and is therefore exact. For classical modules, if $S$ is [[flatness|flat]] over $R$, then $L$ is exact and $U$ preserves injectives. If $S$ is projective over $R$, then $C$ is exact and $U$ preserves projectives.

**Full faithfulness.** The functor $U$ is fully faithful if and only if the counit $LUN\to N$ is an equivalence for every $N$. At $N=S$ the counit is multiplication. Conversely, let $S$ act on the first factor of $S\otimes_R S$. Taking the [[tensor-product|tensor product]] of multiplication with $N$ over $S$ recovers the general counit. In the derived setting both products are [[derived-tensor-product|derived tensor products]]. The classical and derived criteria are therefore, respectively,
$$
S\otimes_R S\xrightarrow{\sim}S,\qquad
S\otimes_R^{\mathbf L} S\xrightarrow{\sim}S.
$$
The classical criterion says that $\varphi$ is an epimorphism of commutative rings. Quotients and [[ring-localization|localizations]] satisfy it. The derived criterion can fail even for a quotient. For $\mathbb Z\to\mathbb F_2$, the free resolution above gives
$$
\mathbb F_2\otimes_{\mathbb Z}^{\mathbf L}\mathbb F_2
\simeq [\,\mathbb F_2\xrightarrow{0}\mathbb F_2\,].
$$
The left term lies in cohomological degree $-1$, where multiplication induces $\mathbb F_2\to0$. Derived restriction is not fully faithful here.

## Connections

**Quasi-coherent sheaves.** Let $f\colon\operatorname{Spec}S\to\operatorname{Spec}R$ be induced by $\varphi$. On quasi-coherent sheaves $L$ corresponds to pullback $f^*$ and $U$ to pushforward $f_*$. If $f$ is finite and the schemes are Noetherian, consider bounded below complexes with quasi-coherent cohomology. On these complexes $C$ corresponds to the [[exceptional-pullback|exceptional pullback]] $f^!$ of Grothendieck duality.

**Functors of points.** The right adjoint to base change along $f$ on functors of points is [[weil-restriction|Weil restriction]]. Given an $S$-scheme $X$ and an $R$-algebra $T$, first extend the test ring to $S$, then evaluate $X$.
$$
(\operatorname{Res}_{S/R}X)(T)=X(T\otimes_R S).
$$
Representability of this functor by an $R$-scheme is a separate question.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=8.5em]
\mathcal M_R \arrow[r,bend left=37,"{L}", ""{name=U,below}] \arrow[r,bend right=37,"{C}"', ""{name=D,above}] & \mathcal M_S\arrow[l,"{U=\operatorname{Res}_R^S}" description, ""{name=MU,above}, ""{name=MD,below}]
\arrow[phantom, from=U, to=MU, "{\scriptstyle \bot}"]
\arrow[phantom, from=MD, to=D, "{\scriptstyle \bot}"]
\end{tikzcd}
```

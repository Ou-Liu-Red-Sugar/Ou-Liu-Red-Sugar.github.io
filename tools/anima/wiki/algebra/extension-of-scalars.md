+++
order = 23
catalog_order = 63
related = ["restriction-of-scalars", "tensor-product", "adjunction", "base-change-schemes", "flatness"]
keywords = ["标量扩张", "标量延拓"]
glossary = ["I:extension of scalars"]
tags = ["G7L6", "GCP8"]

[[references]]
author = "The Stacks Project Authors"
title = "Quasi-coherent sheaves on affines"
url = "https://stacks.math.columbia.edu/tag/01I6"
lang = "en"
locators = [{ locator = "§26.7 (Tag 01I6)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Derived tensor product"
url = "https://stacks.math.columbia.edu/tag/06XY"
lang = "en"
locators = [{ locator = "§15.61 (Tag 06XY)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Derived change of rings"
url = "https://stacks.math.columbia.edu/tag/06Y5"
lang = "en"
locators = [{ locator = "§15.62 (Tag 06Y5)" }]

[[references]]
author = "The Stacks Project Authors"
title = "The long exact sequence of Tor"
url = "https://stacks.math.columbia.edu/tag/00M0"
lang = "en"
locators = [{ locator = "Lemma 10.75.2 (Tag 00M0)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Flat modules and flat ring maps"
url = "https://stacks.math.columbia.edu/tag/00H9"
lang = "en"
locators = [{ locator = "Lemma 10.39.5 (Tag 00H9)" }]
+++

# 纯量扩张

实平面 $\mathbb R^2$ 中的向量有两个实坐标。若允许这两个坐标取任意复数，就得到复向量空间 $\mathbb C^2$。这就是沿 $\mathbb R\hookrightarrow\mathbb C$ 作**纯量扩张**，也叫复化。

设 $W$ 是复向量空间。暂且把它看成实向量空间，取实线性映射 $u\colon\mathbb R^2\to W$。我们想把 $u$ 延拓为复线性映射 $v\colon\mathbb C^2\to W$。

![沿水平箭头把实平面嵌入 C²。虚线表示待求的复线性映射 v，斜箭头表示给定的实线性映射 u。](#fig-4)
*当 $x_1,x_2$ 都是实数时，要求 $v(x_1,x_2)=u(x_1,x_2)$。*

实平面的标准基 $e_1,e_2$ 也是 $\mathbb C^2$ 的一组复基。要使 $v$ 满足 $v(e_i)=u(e_i)$，按复线性只能取
$$
v(z_1,z_2)=z_1u(e_1)+z_2u(e_2).
$$
这个公式确实给出了复线性映射。当 $z_1,z_2$ 都是实数时，由 $u$ 的实线性可知，右边就是 $u(z_1,z_2)$。因此每个 $u$ 都有唯一的复线性延拓。

刚才我们用一组基写出了延拓的公式。一般的模未必有基，还能用延拓的性质来刻画纯量扩张吗？

## 定义

设 $\varphi\colon R\to S$ 是交换环同态，记 $R$ 和 $S$ 上的模范畴分别为 $\mathcal M_R$ 和 $\mathcal M_S$。两边同取经典模范畴，或同取导出模范畴。沿 $\varphi$ 把 $S$ 的作用限制到 $R$，得到[[restriction-of-scalars|纯量限制]]函子 $\varphi_*\colon\mathcal M_S\to\mathcal M_R$。开头把 $W$ 看成实向量空间，就是沿 $\mathbb R\hookrightarrow\mathbb C$ 限制纯量。纯量限制函子 $\varphi_*$ 的[[adjunction|左伴随]] $\varphi^*$ 称为沿 $\varphi$ 的**纯量扩张**。

对 $M\in\mathcal M_R$，记 $M_S=\varphi^*M$，伴随的单位记作 $\eta_M\colon M\to\varphi_*M_S$。对任意 $N\in\mathcal M_S$，由 $v\mapsto\varphi_*v\circ\eta_M$ 得到映射生象的自然等价
$$
\operatorname{Map}_{\mathcal M_S}(M_S,N)\simeq
\operatorname{Map}_{\mathcal M_R}(M,\varphi_*N).
$$

具体地说，给定 $R$-线性态射 $u\colon M\to\varphi_*N$，要找 $S$-线性态射 $v\colon M_S\to N$，使下图交换。

![从 M 出发，沿斜边是给定的 u，沿上边是伴随的单位，虚线是对所求的 S 线性态射 v 限制纯量所得的态射。](#fig-1)
*图中的态射都在 $\mathcal M_R$ 中，因此虚线表示对 $v$ 限制纯量所得的 $\varphi_*v$。*

给出延拓还要指定使三角形交换的同伦 $\varphi_*v\circ\eta_M\simeq u$。所有这样的 $v$ 连同指定的同伦构成的生象，正是上述自然等价在 $u$ 处的纤维，因而可缩。

## 例子

**经典模.** 此时映射生象都是静止的，三角形交换就是说 $\varphi_*v\circ\eta_M=u$。对每个 $u$，恰有一个 $S$-线性映射 $v$ 满足这个等式。

我们可以用[[tensor-product|张量积]]构造这样的 $M_S$ 和 $\eta_M$。取
$$
M_S=M\otimes_R S,\qquad \eta_M(m)=m\otimes1.
$$
若 $v$ 延拓了 $u$，就有 $v(m\otimes1)=u(m)$。由于 $S$ 作用在张量积的第二个因子上，$v$ 的 $S$-线性给出
$$
v(m\otimes s)=s\,v(m\otimes1)=s\,u(m).
$$
反过来，$(m,s)\mapsto s\,u(m)$ 对两个变元分别可加。由 $u$ 的 $R$-线性可得
$$
s\,u(rm)=s\varphi(r)u(m).
$$
这正是张量关系 $(rm)\otimes s=m\otimes\varphi(r)s$ 所要求的等式。于是 $v(m\otimes s)=s\,u(m)$ 在张量积上给出了良定义的映射。对任意 $t\in S$，将 $s$ 换成 $ts$，右边也就乘以 $t$，故 $v$ 是 $S$-线性的。

在开头的复化例子中，同构
$$
\mathbb R^2\otimes_{\mathbb R}\mathbb C\cong\mathbb C^2,\qquad
e_i\otimes1\longmapsto e_i
$$
把伴随的单位 $\eta_{\mathbb R^2}$ 变为包含映射 $\mathbb R^2\hookrightarrow\mathbb C^2$。

**伴随的单位.** 在经典模范畴中，$\eta_M$ 未必是单射。设 $I$ 是 $R$ 的理想，由张量积的右正合性可得
$$
(R/I)\otimes_R S\xrightarrow{\sim}S/IS,\qquad
\bar a\otimes s\longmapsto\overline{\varphi(a)s}.
$$
例如，取 $M=\mathbb Z/2\mathbb Z$，沿 $\mathbb Z\hookrightarrow\mathbb Q$ 扩张纯量。由于 $2$ 在 $\mathbb Q$ 中可逆，$M$ 的生成元在 $\eta_M$ 下的像是
$$
\bar1\otimes1=(2\bar1)\otimes\tfrac12=0.
$$
所以即使环同态是单射，$\eta_M$ 也可能把整个非零模映到零。

**单射的纯量扩张.** 刚才考察的是伴随的单位 $\eta_M$。现在给定单射 $i\colon M'\to M$，对它作纯量扩张，所得的映射 $i_S\colon M'_S\to M_S$ 还是单射吗？

取 $\mathbb Z$ 上乘以 $2$ 的单射，沿 $\mathbb Z\to\mathbb F_2$ 扩张纯量，得到下面的 $\mathbb Z$-模交换图。

![竖箭头表示模二约化。上边是整数上乘以二的单射，下边是从二元域到自身的零映射。](#fig-2)
*两条竖箭头都是伴随的单位，即模 $2$ 的约化映射。上边的 $i$ 是单射，下边的 $i_S$ 却是零映射，核是整个 $\mathbb F_2$。*

**导出模.** 在导出模范畴中，纯量扩张由[[derived-tensor-product|导出张量积]] $M\otimes_R^{\mathbf L}S$ 给出。给上图中乘以 $2$ 的单射补上余核，就得到 $\mathbb F_2$ 的自由消解
$$
0\longrightarrow\mathbb Z\xrightarrow{2}\mathbb Z
\longrightarrow\mathbb F_2\longrightarrow0.
$$
把两项自由模分别放在上同调次数 $-1,0$，得到复形 $P=[\,\mathbb Z\xrightarrow{2}\mathbb Z\,]$。在第 $0$ 次取模 $2$ 的商映射，就得到拟同构 $P\to\mathbb F_2[0]$。由于 $P$ 是有界自由复形，只需将它逐项与 $\mathbb F_2$ 作张量积。所得复形的微分正是图中下边的零映射。
$$
\mathbb F_2\otimes_{\mathbb Z}^{\mathbf L}\mathbb F_2
\simeq[\,\mathbb F_2\xrightarrow{0}\mathbb F_2\,].
$$
第 $0$ 次上同调是经典张量积 $\mathbb F_2\otimes_{\mathbb Z}\mathbb F_2\cong\mathbb F_2$。第 $-1$ 次上同调就是 $\operatorname{Tor}_1$。它是零映射的核，所以
$$
\operatorname{Tor}_1^{\mathbb Z}(\mathbb F_2,\mathbb F_2)
\cong\mathbb F_2.
$$

## 性质

**平坦性与正合性.** 纯量扩张是左伴随，因而保持余极限。在导出模范畴中，这就保证了纯量扩张保持余纤维序列。在经典模范畴中，纯量扩张总是右正合的。它保持所有单射当且仅当 $S$ 作为 $R$-模是[[flatness|平坦]]的。

给定经典 $R$-模的[[exact-sequence|短正合列]]
$$
0\longrightarrow M'\xrightarrow{i}M\longrightarrow M''\longrightarrow0,
$$
对它作纯量扩张后，怎样求 $i_S\colon M'_S\to M_S$ 的核？我们来看 $\operatorname{Tor}$ 长正合列中的一段。

![从最上方的 Tor 群向下到第二个 Tor 群，再经连接同态 δ 到 M′_S，随后沿底行向右依次到 M_S、M″_S 和零。](#fig-5)
*在 $M'_S$ 处的正合性给出 $\ker i_S=\operatorname{im}\delta$。*

若 $M$ 自由，则 $\operatorname{Tor}_1^R(M,S)=0$，由图中第二项处的正合性可知 $\delta$ 是单射。在乘以 $2$ 的例子里，$M=\mathbb Z$，且 $i_S=0$。这时 $\delta$ 把刚才算出的 $\operatorname{Tor}_1^{\mathbb Z}(\mathbb F_2,\mathbb F_2)$ 同构地映到整个 $M'_S=\mathbb F_2$。

**复合.** 给定环同态 $R\xrightarrow{\varphi}S\xrightarrow{\psi}T$，沿 $\psi\circ\varphi$ 限制纯量，就是先沿 $\psi$ 限制，再沿 $\varphi$ 限制。取左伴随，纯量扩张的顺序就反过来。

![由 R 到 S 再到 T 依次扩张纯量，与直接沿复合扩张纯量自然等价。](#fig-6)
*无论取经典模还是导出模，都有 $\psi^*\varphi^*\simeq(\psi\circ\varphi)^*$。*

对经典模，利用张量积的结合律，可以把这个同构写成
$$
\begin{aligned}
(M\otimes_R S)\otimes_S T&\xrightarrow{\sim}M\otimes_R T,\\
(m\otimes s)\otimes t&\longmapsto m\otimes\psi(s)t.
\end{aligned}
$$

**自由模与投射模.** 在经典模范畴中，纯量扩张保持直和，又有 $R\otimes_R S\cong S$，所以自由模扩张后仍是自由模。投射模是自由模的直和项，因而扩张后仍是投射模。这两点都不要求 $S$ 在 $R$ 上平坦。一般的模扩张后未必自由。例如，沿 $\mathbb Z$ 的恒等同态扩张 $\mathbb Z/2\mathbb Z$，得到的仍是这个挠模。

## 关联

**仿射概形上的拉回.** 设 $f=\operatorname{Spec}\varphi\colon\operatorname{Spec}S\to\operatorname{Spec}R$。下图的竖箭头表示经典模范畴与相应仿射概形上的[[quasi-coherent-sheaf|拟凝聚层]]范畴之间的等价。

![上行从 R 模到 S 模的纯量扩张对应下行的拉回，反向的纯量限制对应前推。](#fig-7)
*向右沿 $\varphi$ 扩张纯量，对应于沿 $f$ 拉回。向左限制纯量，对应于沿 $f$ 前推。*

具体地说，对 $R$-模 $M$ 和 $S$-模 $N$ 分别有
$$
f^*\widetilde M\simeq\widetilde{M\otimes_R S},\qquad
f_*\widetilde N\simeq\widetilde{\varphi_*N}.
$$

若 $A$ 是交换 $R$-代数，沿 $f$ 对 $\operatorname{Spec}A$ 作[[base-change-schemes|基变换]]，所得仿射概形的坐标环正是 $A\otimes_R S$。

![左上角是张量积环的谱。它向下投影到 A 的谱，向右投影到 S 的谱，所得方块是拉回方块。](#fig-3)
*$p_1$ 对应于 $a\mapsto a\otimes1$，$p_2$ 对应于 $s\mapsto1\otimes s$。*

事实上，给定交换环 $T$，环同态 $A\otimes_R S\to T$ 恰好对应于一对环同态 $A\to T$ 和 $S\to T$，使得从 $R$ 到 $T$ 的两个复合相同。

# extension of scalars

A vector in the real plane $\mathbb R^2$ has two real coordinates. Allowing each coordinate to be any complex number gives the complex vector space $\mathbb C^2$. This is **extension of scalars** along $\mathbb R\hookrightarrow\mathbb C$, also called complexification.

Regard a complex vector space $W$ as a real vector space. Given a real-linear map $u\colon\mathbb R^2\to W$, we seek a complex-linear extension $v\colon\mathbb C^2\to W$.

![The given map on the real plane must agree with the restriction of the complex-linear map shown by the dashed arrow.](#fig-4)
*For real coordinates we require $v(x_1,x_2)=u(x_1,x_2)$.*

The standard basis vectors $e_1,e_2$ of $\mathbb R^2$ also form a complex basis of $\mathbb C^2$. Since $v(e_i)=u(e_i)$, the only possible formula is
$$
v(z_1,z_2)=z_1u(e_1)+z_2u(e_2).
$$
It defines a complex-linear map and gives $u(z_1,z_2)$ whenever both coordinates are real. Thus each $u$ has a unique complex-linear extension.

We used a basis to write down $v$. Can we characterize extension of scalars by the way maps extend, even for modules without a basis?

## Definition

Let $\varphi\colon R\to S$ be a map of commutative rings. Write $\mathcal M_R$ and $\mathcal M_S$ for the corresponding module categories, taking classical modules on both sides or derived modules on both sides. Restricting the $S$-action along $\varphi$ defines the [[restriction-of-scalars|restriction of scalars]] functor $\varphi_*\colon\mathcal M_S\to\mathcal M_R$. For instance, we restricted scalars along $\mathbb R\hookrightarrow\mathbb C$ when we regarded $W$ as a real vector space. The [[adjunction|left adjoint]] $\varphi^*$ to $\varphi_*$ is called **extension of scalars** along $\varphi$.

For $M\in\mathcal M_R$, write $M_S=\varphi^*M$ and denote the unit of the adjunction by $\eta_M\colon M\to\varphi_*M_S$. For any $N\in\mathcal M_S$, the assignment $v\mapsto\varphi_*v\circ\eta_M$ gives a natural equivalence of mapping animae
$$
\operatorname{Map}_{\mathcal M_S}(M_S,N)\simeq
\operatorname{Map}_{\mathcal M_R}(M,\varphi_*N).
$$

Given an $R$-linear map $u\colon M\to\varphi_*N$, we seek an $S$-linear map $v\colon M_S\to N$ making the following triangle commute.

![The given map factors through the unit followed by the restriction of the desired S-linear map.](#fig-1)
*The diagram lies in $\mathcal M_R$, so the dashed arrow is the restriction $\varphi_*v$ of the desired map $v$.*

An extension also includes a specified homotopy $\varphi_*v\circ\eta_M\simeq u$ witnessing commutativity. The anima of pairs consisting of $v$ and such a homotopy is the fiber of the displayed equivalence over $u$, so it is contractible.

## Examples

**Classical modules.** Here the mapping animae are discrete. The triangle commutes precisely when $\varphi_*v\circ\eta_M=u$, and each $u$ admits exactly one such $v$.

We can construct $M_S$ and $\eta_M$ using the [[tensor-product|tensor product]]. Set
$$
M_S=M\otimes_R S,\qquad\eta_M(m)=m\otimes1.
$$
An extension $v$ must satisfy $v(m\otimes1)=u(m)$. Since $S$ acts on the second factor, this forces
$$
v(m\otimes s)=s\,v(m\otimes1)=s\,u(m).
$$
Conversely, $(m,s)\mapsto s\,u(m)$ is additive in each variable. By $R$-linearity of $u$,
$$
s\,u(rm)=s\varphi(r)u(m).
$$
Thus the formula respects the relation $(rm)\otimes s=m\otimes\varphi(r)s$ and defines a map $v$ on the tensor product. For any $t\in S$, replacing $s$ by $ts$ multiplies $s\,u(m)$ by $t$, so $v$ is $S$-linear.

In the opening example the isomorphism
$$
\mathbb R^2\otimes_{\mathbb R}\mathbb C\cong\mathbb C^2,\qquad
e_i\otimes1\longmapsto e_i
$$
identifies the unit of the adjunction with the inclusion $\mathbb R^2\hookrightarrow\mathbb C^2$.

**The unit of the adjunction.** For classical modules, $\eta_M$ need not be injective. Given an ideal $I\subseteq R$, right exactness of the tensor product gives
$$
(R/I)\otimes_R S\xrightarrow{\sim}S/IS,\qquad
\bar a\otimes s\longmapsto\overline{\varphi(a)s}.
$$
For example, take $M=\mathbb Z/2\mathbb Z$ and extend scalars along $\mathbb Z\hookrightarrow\mathbb Q$. Since $2$ is invertible in $\mathbb Q$, the image of the generator under $\eta_M$ is
$$
\bar1\otimes1=(2\bar1)\otimes\tfrac12=0.
$$
Thus even when the ring map is injective, $\eta_M$ can send a nonzero module to zero.

**Extending an injection.** So far we have considered the unit $\eta_M$. Now start with an injection $i\colon M'\to M$. Is the map $i_S\colon M'_S\to M_S$ obtained by extending scalars still injective?

Take multiplication by $2$ on $\mathbb Z$ and extend scalars along $\mathbb Z\to\mathbb F_2$. This gives the following commutative square of $\mathbb Z$-modules.

![The upper injection multiplies integers by two. Reduction modulo two makes it the zero map below.](#fig-2)
*Both vertical maps are units of the adjunction, here reduction modulo $2$. The top map $i$ is injective, but the bottom map $i_S$ is zero, with kernel all of $\mathbb F_2$.*

**Derived modules.** For derived modules, extension of scalars is given by the [[derived-tensor-product|derived tensor product]] $M\otimes_R^{\mathbf L}S$. Appending the cokernel to the top row of the square gives the following free resolution of $\mathbb F_2$.
$$
0\longrightarrow\mathbb Z\xrightarrow{2}\mathbb Z
\longrightarrow\mathbb F_2\longrightarrow0.
$$
Place the two free modules in cohomological degrees $-1$ and $0$ to form the complex $P=[\,\mathbb Z\xrightarrow{2}\mathbb Z\,]$. Reduction modulo $2$ in degree $0$ gives a quasi-isomorphism $P\to\mathbb F_2[0]$. Since $P$ is a bounded complex of free modules, we can compute the derived tensor product by tensoring $P$ term by term with $\mathbb F_2$. The differential is the zero map along the bottom of the square.
$$
\mathbb F_2\otimes_{\mathbb Z}^{\mathbf L}\mathbb F_2
\simeq[\,\mathbb F_2\xrightarrow{0}\mathbb F_2\,].
$$
The cohomology in degree $0$ is the classical tensor product $\mathbb F_2\otimes_{\mathbb Z}\mathbb F_2\cong\mathbb F_2$. The cohomology in degree $-1$ is $\operatorname{Tor}_1$. Here it is the kernel of the zero map, so
$$
\operatorname{Tor}_1^{\mathbb Z}(\mathbb F_2,\mathbb F_2)
\cong\mathbb F_2.
$$

## Properties

**Flatness and exactness.** As a left adjoint, extension of scalars preserves colimits. For derived modules it therefore preserves cofiber sequences. On classical modules it is always right exact and preserves all injections precisely when $S$ is [[flatness|flat]] over $R$.

Given a [[exact-sequence|short exact sequence]] of classical $R$-modules
$$
0\longrightarrow M'\xrightarrow{i}M\longrightarrow M''\longrightarrow0,
$$
how can we find the kernel of $i_S\colon M'_S\to M_S$ after extending scalars? Consider this part of the long exact sequence of $\operatorname{Tor}$.

![From the first Tor group, follow the maps down to the second Tor group and then via the connecting map δ to M′_S. The bottom row continues to the right through M_S and M″_S to zero.](#fig-5)
*Exactness at $M'_S$ gives $\ker i_S=\operatorname{im}\delta$.*

If $M$ is free, then $\operatorname{Tor}_1^R(M,S)=0$, so exactness at the second term makes $\delta$ injective. In the multiplication-by-two example, $M=\mathbb Z$ and $i_S=0$. Thus $\delta$ maps the group $\operatorname{Tor}_1^{\mathbb Z}(\mathbb F_2,\mathbb F_2)$ computed above isomorphically onto $M'_S=\mathbb F_2$.

**Composition.** Given ring maps $R\xrightarrow{\varphi}S\xrightarrow{\psi}T$, restricting scalars along $\psi\circ\varphi$ amounts to restricting first along $\psi$ and then along $\varphi$. Taking left adjoints reverses the order.

![Extending scalars first from R to S and then from S to T agrees up to natural equivalence with extending along the composite.](#fig-6)
*For both classical and derived modules, $\psi^*\varphi^*\simeq(\psi\circ\varphi)^*$.*

For classical modules, associativity of the tensor product gives the isomorphism
$$
\begin{aligned}
(M\otimes_R S)\otimes_S T&\xrightarrow{\sim}M\otimes_R T,\\
(m\otimes s)\otimes t&\longmapsto m\otimes\psi(s)t.
\end{aligned}
$$

**Free and projective modules.** For classical modules, extension of scalars preserves direct sums and takes $R$ to $R\otimes_R S\cong S$, so free modules remain free. Projective modules remain projective because they are direct summands of free modules. Neither assertion requires $S$ to be flat over $R$. An arbitrary module need not become free. For example, extending scalars on $\mathbb Z/2\mathbb Z$ along the identity map of $\mathbb Z$ leaves this torsion module unchanged.

## Connections

**Pullback on affine schemes.** Let $f=\operatorname{Spec}\varphi\colon\operatorname{Spec}S\to\operatorname{Spec}R$. Each vertical arrow below identifies a category of classical modules with the category of [[quasi-coherent-sheaf|quasi-coherent sheaves]] on the corresponding affine scheme.

![The vertical equivalences match extension and restriction of scalars with pullback and pushforward.](#fig-7)
*To the right, extension of scalars along $\varphi$ corresponds to pullback along $f$. To the left, restriction of scalars corresponds to pushforward.*

For an $R$-module $M$ and an $S$-module $N$ we obtain
$$
f^*\widetilde M\simeq\widetilde{M\otimes_R S},\qquad
f_*\widetilde N\simeq\widetilde{\varphi_*N}.
$$

If $A$ is a commutative $R$-algebra, the [[base-change-schemes|base change]] of $\operatorname{Spec}A$ along $f$ has coordinate ring $A\otimes_R S$.

![The spectrum of the tensor product projects down to the spectrum of A and to the right to the spectrum of S. The square is a pullback.](#fig-3)
*The projection $p_1$ corresponds to $a\mapsto a\otimes1$ and $p_2$ to $s\mapsto1\otimes s$.*

For a test ring $T$, a map $A\otimes_R S\to T$ amounts to a pair of maps $A\to T$ and $S\to T$ agreeing on $R$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=3.6em,row sep=2.3em]
M\arrow[r,"\eta_M"]\arrow[dr,"u"']&\varphi_*M_S\arrow[d,dashed,"\varphi_*v",teal]\\
&\varphi_*N
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.7em,row sep=2.2em]
\mathbb Z\arrow[r,hook,"\times 2"]\arrow[d,two heads,"\eta_{\mathbb Z}"'] & \mathbb Z\arrow[d,two heads,"\eta_{\mathbb Z}"]\\
\mathbb F_2 \arrow[r,"0"']&\mathbb F_2
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[row sep=2.4em,column sep=3em]
\operatorname{Spec}(A\otimes_R S)\arrow[r,"p_2"]\arrow[d,"p_1"']\arrow[dr,phantom,"\lrcorner",very near start] &\operatorname{Spec}S\arrow[d,"f"]\\
\operatorname{Spec}A\arrow[r]&\operatorname{Spec}R
\end{tikzcd}
```

```tikz fig-4
\begin{tikzcd}[column sep=3.7em,row sep=2.3em]
\mathbb R^2\arrow[r,hook]\arrow[dr,"u"'] & \mathbb C^2\arrow[d,dashed,"v",teal]\\
& W
\end{tikzcd}
```

```tikz fig-5
\begin{tikzcd}[column sep=1.8em,row sep=2.1em]
\operatorname{Tor}_1^R(M,S)\arrow[d]\\
\operatorname{Tor}_1^R(M'',S)\arrow[d,teal,"\delta"']\\
M'_S\arrow[r,"i_S"] & M_S\arrow[r]&M''_S\arrow[r]&0
\end{tikzcd}
```

```tikz fig-6
\begin{tikzcd}[column sep=4.8em,row sep=2.6em]
\mathcal M_R\arrow[r,"\varphi^*"]\arrow[dr,"(\psi\circ\varphi)^*"'] & \mathcal M_S\arrow[d,"\psi^*"]\\
&\mathcal M_T
\end{tikzcd}
```

```tikz fig-7
\begin{tikzcd}[column sep=3.6em,row sep=3.6em]
\mathsf{Mod}_R\arrow[r,shift left=.6ex,"\varphi^*",teal]\arrow[d,"\sim"'] &\mathsf{Mod}_S\arrow[l,shift left=.6ex,"\varphi_*"]\arrow[d,"\sim"]\\
\mathsf{QCoh}(\operatorname{Spec}R)\arrow[r,shift left=.6ex,"f^*",teal]&\mathsf{QCoh}(\operatorname{Spec}S)\arrow[l,shift left=.6ex,"f_*"]
\end{tikzcd}
```

+++
order = 23
catalog_order = 63
related = ["restriction-of-scalars", "tensor-product", "adjunction", "base-change-schemes", "flatness"]
keywords = ["标量扩张", "标量延拓"]
glossary = ["I:extension of scalars"]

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
+++

# 纯量扩张

实向量空间 $V$ 有一组基。允许基向量的系数取复数，就得到复向量空间 $V_{\mathbb C}$。怎样不借助这组基来说明 $V_{\mathbb C}$ 与 $V$ 的关系？

把复向量空间 $W$ 暂时看作实向量空间。给定实线性映射 $u\colon V\to W$，它恰有一个复线性延拓 $V_{\mathbb C}\to W$。沿一般的环同态作**纯量扩张**时，也用这样的延拓来刻画所得的模。

## 定义

设 $\varphi\colon R\to S$ 是交换环同态，记 $R$ 和 $S$ 上的模范畴为 $\mathcal M_R$ 和 $\mathcal M_S$。两边同取经典模范畴，或同取导出模范畴。沿 $\varphi$ 把 $S$ 的作用限制到 $R$，得到[[restriction-of-scalars|纯量限制]]函子 $\varphi_*\colon\mathcal M_S\to\mathcal M_R$。它的[[adjunction|左伴随]] $\varphi^*$ 称为沿 $\varphi$ 的**纯量扩张**。

记 $M_S=\varphi^*M$，伴随的单位为 $\eta_M\colon M\to\varphi_*M_S$。对 $M\in\mathcal M_R$ 和 $N\in\mathcal M_S$，由 $v\mapsto\varphi_*(v)\circ\eta_M$ 给出映射生象的自然等价
$$
\operatorname{Map}_{\mathcal M_S}(M_S,N)\simeq
\operatorname{Map}_{\mathcal M_R}(M,\varphi_*N).
$$

给定 $R$-线性映射 $u$，可以把延拓问题画成下图。

![从 M 到限制纯量后的 N 的映射，经伴随单位和虚线所示的映射分解。](#fig-1)
*延拓由 $S$-线性映射 $v\colon M_S\to N$ 和指定的同伦 $\varphi_*v\circ\eta_M\simeq u$ 组成。这样的对构成上面等价在 $u$ 上方的纤维，因而组成可缩生象。*

## 例子

**经典模.** 在经典模范畴中，$r\in R$ 在 $\varphi_*N$ 上的作用为 $r\cdot x=\varphi(r)x$。这里映射生象是静止的，相容条件化为等式 $\varphi_*v\circ\eta_M=u$，满足它的 $v$ 恰有一个。用[[tensor-product|张量积]]就可以构造这个左伴随。令
$$
M_S=M\otimes_R S,\quad \eta_M(m)=m\otimes1,\quad
v(m\otimes s)=s\,u(m).
$$
由于 $u(rm)=\varphi(r)u(m)$，公式在 $(rm)\otimes s=m\otimes\varphi(r)s$ 两边取同一值。反过来，$S$ 作用在第二个因子上，所以 $v$ 在 $m\otimes1$ 上的取值已经决定了它在所有纯张量上的取值。

取 $R=\mathbb R$，$S=\mathbb C$ 就得到开头的复化。若 $(e_i)$ 是 $V$ 的实基，则 $(e_i\otimes1)$ 是 $V_{\mathbb C}$ 的复基。

**单位未必是单射.** 对理想 $I\subseteq R$，张量积的右正合性给出
$$
(R/I)\otimes_R S\xrightarrow{\sim}S/IS,\qquad
\bar a\otimes s\longmapsto\overline{\varphi(a)s}.
$$
例如，沿 $\mathbb Z\hookrightarrow\mathbb Q$ 对 $\mathbb Z/2\mathbb Z$ 作纯量扩张。因为 $2$ 在 $\mathbb Q$ 中可逆，生成元的像为
$$
\bar1\otimes1=(2\bar1)\otimes\tfrac12=0.
$$
所以即使环同态是单射，$\eta_M$ 也可能把整个非零模送到零。

**单射扩张后未必仍为单射.** 另一个问题是给定单射 $M'\to M$ 后，$M'_S\to M_S$ 是否仍为单射。把 $\mathbb Z$ 上乘以 $2$ 的单射沿 $\mathbb Z\to\mathbb F_2$ 作纯量扩张，得到的是零映射。

![上边是整数上乘二的单射，下面一行模二后为零映射，纵箭头是取剩余类。](#fig-2)
*两条纵箭头都是伴随的单位。这里检验的是下面的横箭头。*

**导出模.** 在 $\mathsf D(R)$ 和 $\mathsf D(S)$ 之间，纯量扩张由[[derived-tensor-product|导出张量积]] $M\otimes_R^{\mathbf L}S$ 给出。上图的第一行正好给出 $\mathbb F_2$ 的自由消解。放在上同调次数 $-1,0$，逐项与 $\mathbb F_2$ 作张量积，得到
$$
\mathbb F_2\otimes_{\mathbb Z}^{\mathbf L}\mathbb F_2
\simeq[\,\mathbb F_2\xrightarrow{0}\mathbb F_2\,].
$$
第 $0$ 次上同调是经典张量积，第 $-1$ 次上同调还保留了下方横箭头的核，即 $\operatorname{Tor}_1^{\mathbb Z}(\mathbb F_2,\mathbb F_2)\cong\mathbb F_2$。

## 性质

**余极限与复合.** 纯量扩张是左伴随，因而保持一切存在的余极限。在导出模范畴中，纯量扩张保持余纤维序列，因而总是正合的。

给定 $R\xrightarrow{\varphi}S\xrightarrow{\psi}T$，沿复合的纯量限制是 $\varphi_*\psi_*$。取左伴随便得自然等价
$$
\psi^*\varphi^*\simeq(\psi\circ\varphi)^*.
$$
对经典模，相应的同构由张量积的结合律给出。
$$
(M\otimes_R S)\otimes_S T\xrightarrow{\sim}M\otimes_R T,\qquad
(m\otimes s)\otimes t\longmapsto m\otimes\psi(s)t.
$$

**自由模与投射模.** 由于 $R\otimes_R S\cong S$ 且纯量扩张保持直和，自由模扩张后仍是自由模。投射模是自由模的直和项，因而扩张后仍是投射模。一般的模扩张后未必自由。例如，沿恒等映射扩张 $\mathbb Z/2\mathbb Z$，得到的仍是这个挠模。

**平坦性.** 经典模的纯量扩张保持所有单射，当且仅当 $S$ 作为 $R$-模[[flatness|平坦]]。一般地，对短正合列 $0\to M'\to M\to M''\to0$，$\operatorname{Tor}$ 长正合列给出
$$
\operatorname{Tor}_1^R(M'',S)\xrightarrow{\delta}
M'_S\longrightarrow M_S\longrightarrow M''_S\longrightarrow0.
$$
因此 $M'_S\to M_S$ 的核就是 $\delta$ 的像。若 $M$ 是自由模，则 $\operatorname{Tor}_1^R(M,S)=0$，这时 $\delta$ 还是单射。上图中 $M=\mathbb Z$ 就属于这种情形。

## 关联

**仿射概形上的拉回.** 设 $f=\operatorname{Spec}\varphi\colon\operatorname{Spec}S\to\operatorname{Spec}R$。在经典模与[[quasi-coherent-sheaf|拟凝聚层]]的对应下，拉回是纯量扩张，前推是纯量限制。
$$
f^*\widetilde M\simeq\widetilde{M\otimes_R S},\qquad
f_*\widetilde N\simeq\widetilde{\varphi_*N}.
$$

若 $A$ 是交换 $R$-代数，沿 $f$ 对 $\operatorname{Spec}A$ 作[[base-change-schemes|基变换]]时，它的坐标环也沿 $\varphi$ 作纯量扩张。

![左上角的仿射概形是另外三个仿射概形构成的拉回。](#fig-3)
*对测试环 $T$，环同态 $A\otimes_R S\to T$ 恰好对应于在 $R$ 上相同的一对环同态 $A\to T$ 和 $S\to T$。*

# extension of scalars

Choose a basis of a real vector space $V$. Allowing complex coefficients in that basis produces a complex vector space $V_{\mathbb C}$. How can we describe its relation to $V$ without referring to the basis?

Regard a complex vector space $W$ as a real one. Every real-linear map $u\colon V\to W$ extends uniquely to a complex-linear map $V_{\mathbb C}\to W$. A similar extension property characterizes **extension of scalars** along a ring map.

## Definition

Let $\varphi\colon R\to S$ be a map of commutative rings, and write $\mathcal M_R$ and $\mathcal M_S$ for the corresponding module categories. Take either classical module categories on both sides or derived module categories on both sides. Restricting the $S$-action along $\varphi$ defines [[restriction-of-scalars|restriction of scalars]] $\varphi_*\colon\mathcal M_S\to\mathcal M_R$. Its [[adjunction|left adjoint]] $\varphi^*$ is called **extension of scalars** along $\varphi$.

Write $M_S=\varphi^*M$ and denote the unit by $\eta_M\colon M\to\varphi_*M_S$. For $M\in\mathcal M_R$ and $N\in\mathcal M_S$ the assignment $v\mapsto\varphi_*(v)\circ\eta_M$ gives a natural equivalence of mapping animae
$$
\operatorname{Map}_{\mathcal M_S}(M_S,N)\simeq
\operatorname{Map}_{\mathcal M_R}(M,\varphi_*N).
$$

The extension problem for a given $R$-linear map $u$ takes the following form.

![The given map factors through the unit followed by the restriction of the desired S-linear map.](#fig-1)
*An extension consists of an $S$-linear map $v\colon M_S\to N$ and a specified homotopy $\varphi_*v\circ\eta_M\simeq u$. Such pairs form the fiber of the equivalence above over $u$, so their anima is contractible.*

## Examples

**Classical modules.** For classical modules the action of $r\in R$ on $\varphi_*N$ is $r\cdot x=\varphi(r)x$. The mapping animae in this category are discrete. Compatibility reduces to $\varphi_*v\circ\eta_M=u$, and there is exactly one such $v$. The [[tensor-product|tensor product]] gives this left adjoint. Set
$$
M_S=M\otimes_R S,\quad \eta_M(m)=m\otimes1,\quad
v(m\otimes s)=s\,u(m).
$$
Since $u(rm)=\varphi(r)u(m)$, the formula respects $(rm)\otimes s=m\otimes\varphi(r)s$. Conversely, $S$ acts on the second factor, so the values on $m\otimes1$ determine $v$ on all pure tensors.

Taking $R=\mathbb R$ and $S=\mathbb C$ recovers complexification. A real basis $(e_i)$ of $V$ gives a complex basis $(e_i\otimes1)$ of $V_{\mathbb C}$.

**The unit need not be injective.** For an ideal $I\subseteq R$, right exactness of tensor product gives
$$
(R/I)\otimes_R S\xrightarrow{\sim}S/IS,\qquad
\bar a\otimes s\longmapsto\overline{\varphi(a)s}.
$$
Extend scalars on $\mathbb Z/2\mathbb Z$ along $\mathbb Z\hookrightarrow\mathbb Q$. Since $2$ is invertible in $\mathbb Q$, the generator maps to
$$
\bar1\otimes1=(2\bar1)\otimes\tfrac12=0.
$$
Thus even for an injective ring map, $\eta_M$ can kill a nonzero module.

**Extension need not preserve injections.** A different question is whether an injection $M'\to M$ induces an injection $M'_S\to M_S$. Extending multiplication by $2$ on $\mathbb Z$ along $\mathbb Z\to\mathbb F_2$ gives the zero map.

![The top map multiplies integers by two. Reduction modulo two turns it into the zero map below.](#fig-2)
*The vertical maps are units of the adjunction. Here it is the lower horizontal map whose injectivity is at issue.*

**Derived modules.** Between $\mathsf D(R)$ and $\mathsf D(S)$ extension of scalars is the [[derived-tensor-product|derived tensor product]] $M\otimes_R^{\mathbf L}S$. The top row of the square gives a free resolution of $\mathbb F_2$. Placing it in cohomological degrees $-1,0$ and tensoring term by term with $\mathbb F_2$ gives
$$
\mathbb F_2\otimes_{\mathbb Z}^{\mathbf L}\mathbb F_2
\simeq[\,\mathbb F_2\xrightarrow{0}\mathbb F_2\,].
$$
The degree-zero cohomology is the classical tensor product. Degree $-1$ also records the kernel of the bottom arrow, namely $\operatorname{Tor}_1^{\mathbb Z}(\mathbb F_2,\mathbb F_2)\cong\mathbb F_2$.

## Properties

**Colimits and composition.** As a left adjoint, extension of scalars preserves all existing colimits. In stable categories of derived modules it preserves cofiber sequences in particular, so it is always exact.

For $R\xrightarrow{\varphi}S\xrightarrow{\psi}T$, restriction along the composite is $\varphi_*\psi_*$. Passing to left adjoints gives a natural equivalence
$$
\psi^*\varphi^*\simeq(\psi\circ\varphi)^*.
$$
For classical modules this is the associativity isomorphism
$$
(M\otimes_R S)\otimes_S T\xrightarrow{\sim}M\otimes_R T,\qquad
(m\otimes s)\otimes t\longmapsto m\otimes\psi(s)t.
$$

**Free and projective modules.** Since $R\otimes_R S\cong S$ and extension preserves direct sums, free modules remain free. Projective modules remain projective as direct summands of free modules. An arbitrary module need not become free. For example, extending $\mathbb Z/2\mathbb Z$ along the identity leaves this torsion module unchanged.

**Flatness.** Extension of scalars on classical modules preserves injections precisely when $S$ is [[flatness|flat]] over $R$. For any short exact sequence $0\to M'\to M\to M''\to0$, the long exact sequence of $\operatorname{Tor}$ gives
$$
\operatorname{Tor}_1^R(M'',S)\xrightarrow{\delta}
M'_S\longrightarrow M_S\longrightarrow M''_S\longrightarrow0.
$$
Thus the kernel of $M'_S\to M_S$ is the image of $\delta$. When $M$ is free, $\operatorname{Tor}_1^R(M,S)=0$ so $\delta$ is also injective, as in the square with $M=\mathbb Z$ above.

## Connections

**Pullback on affine schemes.** Let $f=\operatorname{Spec}\varphi\colon\operatorname{Spec}S\to\operatorname{Spec}R$. Under the correspondence between classical modules and [[quasi-coherent-sheaf|quasi-coherent sheaves]], pullback extends scalars and pushforward restricts them.
$$
f^*\widetilde M\simeq\widetilde{M\otimes_R S},\qquad
f_*\widetilde N\simeq\widetilde{\varphi_*N}.
$$

If $A$ is a commutative $R$-algebra, [[base-change-schemes|base change]] of $\operatorname{Spec}A$ along $f$ extends scalars on its coordinate ring along $\varphi$.

![The affine scheme at the upper left is the pullback of the other three.](#fig-3)
*For a test ring $T$, a map $A\otimes_R S\to T$ amounts to a pair of maps $A\to T$ and $S\to T$ agreeing on $R$.*

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=3.6em,row sep=2.3em]
M\arrow[r,"\eta_M"]\arrow[dr,"u"']&\varphi_*M_S\arrow[d,dashed,"\varphi_*v"]\\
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

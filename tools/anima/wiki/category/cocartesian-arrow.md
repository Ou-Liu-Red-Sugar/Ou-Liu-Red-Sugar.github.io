+++
order = 21
catalog_order = 23
related = ["cocartesian-fibration", "cartesian-arrow", "extension-of-scalars", "restriction-of-scalars", "tensor-product", "total-category", "cartesian-square", "adjunction", "yoneda-lemma"]
glossary = ["I:cocartesian arrow"]
tags = ["GSQL"]
keywords = ["p-cocartesian morphism", "推出提升"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 64, locator = "Definition 3.5.1, Remark 3.5.2"}, {page = 65, locator = "Lemma 3.5.3, Definition 3.5.4, Lemma 3.5.5"}]
+++

# p-推出态射

设 $V$ 是实向量空间。沿包含映射 $\mathbb Q\hookrightarrow\mathbb R$，我们也可以把 $V$ 看成有理向量空间。给定加法群同态 $h\colon\mathbb Z\to V$，能否把它延拓为 $\mathbb Q$-线性映射 $\widetilde h\colon\mathbb Q\to V$？

![左图中 h 从整数映到 V，待求的是从有理数到 V 的虚线。右图中三个环之间的包含映射组成交换三角形。](#fig-ext)
*左图中每个对象都是右图中相应环上的模。右图中的包含映射 $\mathbb Q\hookrightarrow\mathbb R$ 规定了有理数怎样作用在 $V$ 上。*

记 $v=h(1)$。由于 $\widetilde h$ 是线性的，它在 $1$ 处的值就决定了整个映射。反过来，令
$$
\widetilde h(q)=qv,
$$
就得到所求的延拓，因为对每个整数 $n$ 都有 $h(n)=nv$。

这里用到的只是 $V$ 上的有理数乘法。因此，对任意交换 $\mathbb Q$-代数 $C$ 和 $C$-模 $V$，每个加法群同态 $h\colon\mathbb Z\to V$ 都有唯一的 $\mathbb Q$-线性延拓。

把环 $A$ 和 $A$-模 $M$ 配成一对 $(A,M)$。投影 $p$ 把 $(A,M)$ 送到 $A$，把左图的态射送到右图相应的环同态。无论怎样选 $C$、$V$ 和 $h$，我们都沿同一条态射
$$
\iota\colon(\mathbb Z,\mathbb Z)\longrightarrow(\mathbb Q,\mathbb Q)
$$
延拓 $h$。这条 $\iota$ 就是一个 **$p$-推出态射**。

## 定义

设 $p\colon\mathcal E\to\mathcal B$ 是函子，$\alpha\colon x\to y$ 是 $\mathcal E$ 中的态射，记 $f=p(\alpha)\colon a\to b$。对 $z\in\mathcal E$，记 $c=p(z)$。若对每个 $z$，下图都是生象的[[cartesian-square|拉回方块]]，就称 $\alpha$ 为 **$p$-推出态射**。

![上、下两边分别与 α 和 f 预复合，两条竖边由 p 给出。](#fig-cond)
*沿 $\alpha$ 预复合，就从延拓 $\widetilde g\colon y\to z$ 得到复合态射 $\widetilde g\alpha\colon x\to z$。*

## 等价刻画

给定 $\beta\colon x\to z$，要沿 $\alpha$ 延拓 $\beta$，先在 $\mathcal B$ 中选定 $p(\beta)$ 的一个分解。为此要给出 $g\colon b\to c$ 和一条同伦 $\eta\colon p(\beta)\simeq gf$。

![已知从 x 到 y 的 α 和从 x 到 z 的 β，要沿 g 补出从 y 到 z 的虚线。](#fig-1)
*虚线要位于 $g$ 上方。开头的例子中，$\alpha$ 对应 $\iota$，$\beta$ 对应 $h$，虚线对应 $\widetilde h$。*

在定义的方块中，$\beta$ 和 $g$ 分别是右上角和左下角的点，$\eta$ 连接它们在右下角的像。因此 $(\beta,g,\eta)$ 给出了拉回中的一点。

要把这一点提升到左上角，除了 $\tilde g\colon y\to z$，还要给出两条同伦
$$
\lambda\colon\tilde g\alpha\simeq\beta,\qquad
\mu\colon p(\tilde g)\simeq g.
$$
这两条同伦合起来给出了 $p(\beta)$ 的一个分解。要使它与给定的分解相容，还须指定从 $\eta$ 到下列复合路径的同伦。
$$
p(\beta)\xrightarrow{\,p(\lambda)^{-1}\,}p(\tilde g\alpha)
\simeq p(\tilde g) f\xrightarrow{\,\mu f\,}gf.
$$

这些选择组成从左上角到拉回的自然映射在 $(\beta,g,\eta)$ 处的纤维。因此 $\alpha$ 是 $p$-推出态射，当且仅当对每个 $z$ 和每组 $(\beta,g,\eta)$，所有相容的延拓组成可缩生象。

## 例子

**经典范畴.** 若 $\mathcal E,\mathcal B$ 都是经典范畴，映射生象都是静止的。此时同伦只要求相应的态射相等，可缩性则表示恰有一个选择。因此 $\alpha$ 是 $p$-推出态射，当且仅当对每条 $\beta\colon x\to z$ 和每个分解 $p(\beta)=gf$，恰有一个 $\tilde g$ 满足
$$
p(\tilde g)=g,\qquad\tilde g\alpha=\beta.
$$

**纯量扩张.** 在模的[[total-category|全范畴]]中，投影 $p$ 把交换环 $A$ 和 $A$-模 $M$ 组成的二元组 $(A,M)$ 送到 $A$。沿环同态 $\varphi\colon A\to C$ 把 $C$-模 $N$ 看成 $A$-模。此时位于 $\varphi$ 上方、从 $(A,M)$ 到 $(C,N)$ 的态射就是 $A$-线性映射 $h\colon M\to N$。

设 $\varphi=gf$，其中 $f\colon A\to B$、$g\colon B\to C$。沿 $f$ 作[[extension-of-scalars|纯量扩张]]，得到
$$
\alpha_M\colon (A,M)\longrightarrow(B,B\otimes_A M),
\quad m\longmapsto 1\otimes m.
$$
若 $\tilde h$ 是 $h$ 的 $B$-线性延拓，就有 $\tilde h(1\otimes m)=h(m)$。由于 $b\in B$ 通过 $g(b)$ 作用在 $N$ 上，$\tilde h$ 在纯张量上的值只能是
$$
\tilde h(b\otimes m)=g(b)h(m).
$$
右边对 $b,m$ 分别保持加法。又因为 $h$ 对 $A$ 线性，对每个 $a\in A$ 都有
$$
g(bf(a))h(m)=g(b)g(f(a))h(m)=g(b)h(am).
$$
因此该公式在[[tensor-product|张量积]]上给出良定义的 $B$-线性映射。纯张量生成整个模，故延拓唯一。这就证明了 $\alpha_M$ 是 $p$-推出态射。取 $A=M=\mathbb Z$、$B=\mathbb Q$ 及 $C=\mathbb R$，由 $\mathbb Q\otimes_{\mathbb Z}\mathbb Z\cong\mathbb Q$ 就得到开头的例子。

**线性条件.** 开头只要求 $h$ 保持加法，因为加法群同态自动是 $\mathbb Z$-线性的。换成一般的环 $A$，这个条件还够吗？

取 $A=M=\mathbb Z[t]$、$B=C=\mathbb Z$，令 $f$ 在 $t=0$ 处求值，$g$ 为恒等同态。取多项式的一次项系数，得到加法群同态 $h\colon A\to\mathbb Z$。它不是 $A$-线性映射，因为
$$
h(t)=1\ne 0=f(t)h(1).
$$
所以它没有给出 $f$ 上方的态射。事实上，$\alpha_M$ 把 $t$ 送到 $1\otimes t=f(t)\otimes 1=0$，而 $h(t)\ne 0$，故 $h$ 连作为加法群同态也不能经由 $\alpha_M$ 分解。

## 性质

**对偶与唯一性.** 将定义中的态射反向便可看出，$\alpha$ 是 $p$-推出态射当且仅当 $\alpha^{\mathrm{op}}$ 是 $p^{\mathrm{op}}$-[[cartesian-arrow|拉回态射]]。

若 $p$-推出态射 $\alpha\colon x\to y$ 位于 $f$ 上方，就称 $\alpha$ 为 $f$ 从 $x$ 出发的**推出提升**。若有两条这样的提升，将其中一条沿另一条延拓，就在 $\operatorname{id}_b$ 上方得到两个终点之间的比较态射。交换两条提升，便得到反向的比较态射。每个复合和相应的恒等态射都将同一条提升沿自身延拓。由于这些延拓组成可缩生象，两个复合分别同伦于恒等态射。由等价刻画，这样的等价连同相容的同伦组成可缩生象。

**复合与消去.** 考虑 $x\xrightarrow{\alpha} y\xrightarrow{\beta} z$，分别位于 $a\to b\to c$ 上方。设 $\alpha$ 是 $p$-推出态射。对每个 $w\in\mathcal E$，记 $d=p(w)$。由于预复合反转次序，先走的 $\alpha$ 对应右边的方块。

![先与 β 预复合，再与 α 预复合。右方块标为拉回。](#fig-paste)
*右方块是拉回。由拉回方块的拼接性质，左方块是拉回当且仅当外矩形是拉回。*

左方块检验 $\beta$，外矩形检验 $\beta\alpha$。让 $w$ 取遍 $\mathcal E$ 的对象，就知道 $\beta$ 是 $p$-推出态射当且仅当 $\beta\alpha$ 是。

**恒等函子与等价.** 若 $p$ 是恒等函子，定义中的两条竖边都是恒等映射，每条态射都是 $p$-推出态射。

现在让 $p$ 为任意函子，假设 $p(\alpha)$ 是等价。定义中方块的下边就是等价，因而该方块是拉回当且仅当上边也是等价。由 [[yoneda-lemma|Yoneda 引理]]，这对所有 $z$ 成立当且仅当 $\alpha$ 是等价。

**消去的方向.** 若已知 $\beta$ 和 $\beta\alpha$ 都是 $p$-推出态射，能否推出 $\alpha$ 也是？取非零交换环 $A$，在模的全范畴中考虑
$$
(A,0)\xrightarrow{\alpha}(A,A)\xrightarrow{\beta}(0,0).
$$
沿 $A\to 0$ 作纯量扩张把每个模都送到零模，故 $\beta$ 和 $\beta\alpha$ 都是推出态射。但 $\alpha$ 位于 $\operatorname{id}_A$ 上方且不可逆，所以它不是推出态射。

## 关联

若每个 $f\colon a\to b$ 都有从 $a$ 上方任意给定的 $x$ 出发的推出提升，就称 $p$ 为[[cocartesian-fibration|推出纤维化]]。

在模的全范畴中，沿 $f\colon A\to B$ 作[[restriction-of-scalars|纯量限制]]还可以得到拉回提升。记 ${}_A N$ 为 $B$-模 $N$ 限制纯量后得到的 $A$-模。对 $f$ 上方的态射 $\varphi\colon(A,M)\to(B,N)$，分别用这两种提升作分解。

![对角线 φ 经由上边纯量扩张和右边 u_B 分解，也经由左边 v_A 和下边纯量限制分解。](#fig-2)
*沿上边的推出提升 $\alpha_M$ 延拓 $\varphi$，得到 $B$-线性映射 $u_B$。将 $\varphi$ 经由下边的拉回提升 $\rho_N$ 分解，得到 $A$-线性映射 $v_A$。*

这两个映射满足 $v_A(m)=u_B(1\otimes m)$。由于两种分解都唯一，这个对应给出自然双射
$$
\operatorname{Hom}_B(B\otimes_A M,N)
\cong \operatorname{Hom}_A(M,{}_A N).
$$
当 $f\colon A\to B$ 是生象交换环之间的态射时，导出纯量扩张与纯量限制仍构成一对[[adjunction|伴随函子]]。此时得到的是映射生象的自然等价
$$
\operatorname{Map}_B(B\otimes_A^{\mathbb L} M,N)
\simeq\operatorname{Map}_A(M,\operatorname{res}_f N).
$$

# cocartesian arrow

Let $V$ be a real vector space. The inclusion $\mathbb Q\hookrightarrow\mathbb R$ lets us view $V$ as a vector space over $\mathbb Q$. Given an additive map $h\colon\mathbb Z\to V$, can we extend it to a $\mathbb Q$-linear map $\widetilde h\colon\mathbb Q\to V$?

![On the left h is to be extended from the integers to the rationals. The right triangle shows the inclusions of the three rings.](#fig-ext)
*The rings on the right act on the corresponding modules on the left. The inclusion $\mathbb Q\hookrightarrow\mathbb R$ determines how rational numbers act on $V$.*

Write $v=h(1)$. A linear map out of $\mathbb Q$ is determined by its value at $1$. Conversely, the formula
$$
\widetilde h(q)=qv
$$
does give an extension, since $h(n)=nv$ for every integer $n$.

All we used was the action of $\mathbb Q$ on $V$. Thus for every commutative $\mathbb Q$-algebra $C$ and every $C$-module $V$, each additive map $h\colon\mathbb Z\to V$ has a unique $\mathbb Q$-linear extension.

Pair each ring $A$ with an $A$-module $M$. The projection $p$ sends $(A,M)$ to $A$ and each morphism on the left to the corresponding ring map on the right. For every choice of $C$, $V$ and $h$, we extend $h$ along the same morphism
$$
\iota\colon(\mathbb Z,\mathbb Z)\longrightarrow(\mathbb Q,\mathbb Q).
$$
This $\iota$ is a **$p$-cocartesian arrow**.

## Definition

Let $p\colon\mathcal E\to\mathcal B$ be a functor, let $\alpha\colon x\to y$ be a morphism of $\mathcal E$ and write $f=p(\alpha)\colon a\to b$. We call $\alpha$ **$p$-cocartesian** if for every $z\in\mathcal E$ with $c=p(z)$ the following square of animae is a [[cartesian-square|pullback]].

![The rows precompose with α and f respectively. Both vertical maps are induced by p.](#fig-cond)
*Precomposition with $\alpha$ takes an extension $\widetilde g\colon y\to z$ to the composite $\widetilde g\alpha\colon x\to z$.*

## Equivalent characterizations

Given $\beta\colon x\to z$, we want to extend it along $\alpha$. First choose a factorization of $p(\beta)$ in $\mathcal B$, that is, a map $g\colon b\to c$ and a homotopy $\eta\colon p(\beta)\simeq gf$.

![Given α from x to y and β from x to z, the dashed arrow from y to z must lie over g.](#fig-1)
*The dashed arrow must lie over $g$. In the opening example, $\alpha$ is $\iota$, $\beta$ is $h$, and the dashed arrow is $\widetilde h$.*

In the defining square, $\beta$ and $g$ are points of the upper right and lower left corners, respectively. The path $\eta$ joins their images in the lower right corner. Thus $(\beta,g,\eta)$ is a point of the pullback.

To lift this point to the upper left corner we need a map $\tilde g\colon y\to z$ and two homotopies
$$
\lambda\colon\tilde g\alpha\simeq\beta,\qquad
\mu\colon p(\tilde g)\simeq g.
$$
Together they give a factorization of $p(\beta)$. For compatibility with the chosen factorization we must also specify a homotopy from $\eta$ to the composite path
$$
p(\beta)\xrightarrow{\,p(\lambda)^{-1}\,}p(\tilde g\alpha)
\simeq p(\tilde g) f\xrightarrow{\,\mu f\,}gf.
$$

These choices form the fiber of the comparison map from the upper left corner to the pullback over $(\beta,g,\eta)$. Thus $\alpha$ is $p$-cocartesian if and only if the anima of compatible extensions is contractible for every $z$ and every triple $(\beta,g,\eta)$.

## Examples

**Ordinary categories.** If $\mathcal E$ and $\mathcal B$ are ordinary categories, their mapping animae are static. Homotopies then amount to equalities, and a contractible set has exactly one element. Thus $\alpha$ is $p$-cocartesian if and only if for every $\beta\colon x\to z$ and every factorization $p(\beta)=gf$ there is a unique $\tilde g\colon y\to z$ such that
$$
p(\tilde g)=g,\qquad\tilde g\alpha=\beta.
$$

**Extension of scalars.** In the [[total-category|total category]] of modules the projection $p$ sends a pair $(A,M)$ of a commutative ring and a module over it to $A$. A morphism from $(A,M)$ to $(C,N)$ over a ring map $\varphi\colon A\to C$ is an $A$-linear map $h\colon M\to N$, where $A$ acts on $N$ via $\varphi$.

Factor $\varphi$ as $gf$ with $f\colon A\to B$ and $g\colon B\to C$. [[extension-of-scalars|Extension of scalars]] along $f$ gives
$$
\alpha_M\colon (A,M)\longrightarrow(B,B\otimes_A M),
\quad m\longmapsto 1\otimes m.
$$
Any $B$-linear extension $\tilde h$ of $h$ satisfies $\tilde h(1\otimes m)=h(m)$. Since $b\in B$ acts on $N$ by $g(b)$, the value on each pure tensor is forced to be
$$
\tilde h(b\otimes m)=g(b)h(m).
$$
The right side is additive in each variable. Moreover, $A$-linearity of $h$ gives, for each $a\in A$,
$$
g(bf(a))h(m)=g(b)g(f(a))h(m)=g(b)h(am).
$$
Thus the formula defines a $B$-linear map on the [[tensor-product|tensor product]]. Pure tensors generate this module, so the extension is unique. This proves that $\alpha_M$ is $p$-cocartesian. For $A=M=\mathbb Z$, $B=\mathbb Q$ and $C=\mathbb R$, the identification $\mathbb Q\otimes_{\mathbb Z}\mathbb Z\cong\mathbb Q$ recovers the opening example.

**The linearity hypothesis.** In the opening example, additivity of $h$ was enough because every additive map is $\mathbb Z$-linear. Does additivity suffice over an arbitrary ring $A$?

Take $A=M=\mathbb Z[t]$ and $B=C=\mathbb Z$. Let $f$ be evaluation at $t=0$ and let $g$ be the identity. Extracting the coefficient of $t$ defines an additive map $h\colon A\to\mathbb Z$. It fails to be $A$-linear, since
$$
h(t)=1\ne 0=f(t)h(1).
$$
So $h$ does not define a morphism over $f$. Indeed, $\alpha_M$ sends $t$ to $1\otimes t=f(t)\otimes 1=0$, whereas $h(t)\ne 0$. Hence $h$ cannot factor through $\alpha_M$ even as an additive map.

## Properties

**Duality and uniqueness.** Reversing arrows shows that $\alpha$ is $p$-cocartesian exactly when $\alpha^{\mathrm{op}}$ is [[cartesian-arrow|cartesian]] for $p^{\mathrm{op}}$.

A $p$-cocartesian arrow over $f$ starting at $x$ is a **cocartesian lift** of $f$ starting at $x$. Given two such lifts, extend one along the other to obtain a comparison map between their endpoints over $\operatorname{id}_b$. Reversing the roles of the lifts gives a map in the other direction. Each composite and the corresponding identity extend the same lift along itself. Since the anima of such extensions is contractible, each composite is homotopic to the identity. By the characterization above, these equivalences together with their compatibility data form a contractible anima.

**Composition and cancellation.** Consider $x\xrightarrow{\alpha}y\xrightarrow{\beta}z$ over $a\to b\to c$ and suppose $\alpha$ is $p$-cocartesian. For $w\in\mathcal E$, write $d=p(w)$. Precomposition reverses the order, so $\alpha$ gives the square on the right.

![Precompose first with β, then with α. The right square is marked as a pullback.](#fig-paste)
*The right square is a pullback. By the pasting lemma the left square is a pullback if and only if the outer rectangle is.*

The left square tests $\beta$ and the outer rectangle tests $\beta\alpha$. Letting $w$ vary, we see that $\beta$ is $p$-cocartesian if and only if $\beta\alpha$ is.

**The identity functor and equivalences.** For the identity functor every arrow is cocartesian, since both vertical maps in the defining square are identities.

Now let $p$ be any functor and suppose $p(\alpha)$ is an equivalence. The bottom map in the defining square is then an equivalence, so the square is a pullback precisely when the top map is an equivalence. By the [[yoneda-lemma|Yoneda lemma]], this holds for all $z$ if and only if $\alpha$ is an equivalence.

**Direction of cancellation.** If $\beta$ and $\beta\alpha$ are both $p$-cocartesian, must $\alpha$ be $p$-cocartesian? For a nonzero commutative ring $A$, consider the following pair of arrows in the total category of modules.
$$
(A,0)\xrightarrow{\alpha}(A,A)\xrightarrow{\beta}(0,0).
$$
Extension of scalars along $A\to 0$ sends every module to zero, so both $\beta$ and $\beta\alpha$ are cocartesian. Yet $\alpha$ lies over $\operatorname{id}_A$ and is not invertible, so it is not cocartesian.

## Connections

If every $f\colon a\to b$ admits a cocartesian lift starting at any given $x$ over $a$, then $p$ is a [[cocartesian-fibration|cocartesian fibration]].

In the total category of modules, [[restriction-of-scalars|restriction of scalars]] along $f\colon A\to B$ gives a cartesian lift as well. Write ${}_A N$ for the $A$-module obtained by restricting scalars on the $B$-module $N$. The two lifts give two ways to factor a morphism $\varphi\colon(A,M)\to(B,N)$ over $f$.

![The diagonal φ factors across the top and down via u_B, or down via v_A and across the bottom.](#fig-2)
*Extending $\varphi$ along the cocartesian lift $\alpha_M$ gives the $B$-linear map $u_B$. Factoring $\varphi$ through the cartesian lift $\rho_N$ gives the $A$-linear map $v_A$.*

These maps satisfy $v_A(m)=u_B(1\otimes m)$. Uniqueness of the two factorizations gives a natural bijection
$$
\operatorname{Hom}_B(B\otimes_A M,N)
\cong \operatorname{Hom}_A(M,{}_A N).
$$
For a map $f\colon A\to B$ of animated commutative rings, derived extension of scalars is [[adjunction|left adjoint]] to restriction of scalars. This gives a natural equivalence of mapping animae
$$
\operatorname{Map}_B(B\otimes_A^{\mathbb L} M,N)
\simeq\operatorname{Map}_A(M,\operatorname{res}_f N).
$$

# 图源 / Figure sources

```tikz fig-ext
\begin{tikzcd}[column sep=2em,row sep=1.9em]
\mathbb Z \arrow[r,hook,"\iota"] \arrow[dr,"h"'] & \mathbb Q \arrow[d,dashed,"\widetilde h"] & \mathbb Z \arrow[r,hook,"\iota"] \arrow[dr,hook] & \mathbb Q \arrow[d,hook] \\
& V && \mathbb R
\end{tikzcd}
```

```tikz fig-1
\begin{tikzpicture}[>=stealth, font=\small]
  \fill[teal!8, draw=teal!65!black, rounded corners=7pt] (-0.55,1.35) rectangle (0.55,3.2);
  \fill[teal!8, draw=teal!65!black, rounded corners=7pt] (2.25,1.35) rectangle (3.35,3.2);
  \fill[teal!8, draw=teal!65!black, rounded corners=7pt] (5.05,1.35) rectangle (6.15,3.2);
  \node[teal!65!black] at (0,3.52) {$\mathcal{E}_a$};
  \node[teal!65!black] at (2.8,3.52) {$\mathcal{E}_b$};
  \node[teal!65!black] at (5.6,3.52) {$\mathcal{E}_c$};
  \node (x) at (0,1.95) {$x$};
  \node (y) at (2.8,1.95) {$y$};
  \node (z) at (5.6,2.45) {$z$};
  \draw[->, thick] (x) to[bend left=20] node[above=1pt, pos=0.74] {$\beta$} (z);
  \draw[->, very thick, teal!65!black] (x) -- node[below] {$\alpha$} (y);
  \draw[->, very thick, dashed, red!62!black] (y) -- node[below right=-1pt] {$\tilde{g}$} (z);
  \draw[|->, gray!75!black] (-1.05,2.28) -- node[left] {$p$} (-1.05,0.25);
  \node at (-1.05,2.65) {$\mathcal{E}$};
  \node at (-1.05,-0.05) {$\mathcal{B}$};
  \draw[dotted, gray] (0,1.3) -- (0,0.55);
  \draw[dotted, gray] (2.8,1.3) -- (2.8,0.55);
  \draw[dotted, gray] (5.6,1.3) -- (5.6,0.55);
  \node (a) at (0,0.25) {$a$};
  \node (b) at (2.8,0.25) {$b$};
  \node (c) at (5.6,0.25) {$c$};
  \draw[->, thick, teal!65!black] (a) -- node[above] {$f$} (b);
  \draw[->, thick] (b) -- node[above] {$g$} (c);
  \draw[->, gray!80!black] (a) to[bend right=20] node[below] {$\eta\colon p(\beta)\simeq gf$} (c);
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=4.0em, row sep=2.5em]
(A,M) \arrow[r, "\alpha_M"] \arrow[d, dashed, "v_A"'] \arrow[dr, "\varphi" description] & (B, B \otimes_A M) \arrow[d, dashed, "u_B"] \\
(A, {}_A N) \arrow[r, "\rho_N"'] & (B,N)
\end{tikzcd}
```

```tikz fig-cond
\begin{tikzcd}[column sep=3em]
{\operatorname{Map}_{\mathcal E}(y,z)} \arrow[r,"-\circ\alpha"] \arrow[d,"p"'] \arrow[dr,phantom,"\lrcorner",very near start] & {\operatorname{Map}_{\mathcal E}(x,z)} \arrow[d,"p"]\\
{\operatorname{Map}_{\mathcal B}(b,c)} \arrow[r,"-\circ f"'] & {\operatorname{Map}_{\mathcal B}(a,c)}
\end{tikzcd}
```

```tikz fig-paste
\begin{tikzcd}[column sep=2.75em,row sep=2em]
{\operatorname{Map}_{\mathcal E}(z,w)} \arrow[r,"\beta^*"] \arrow[d,"p"'] & {\operatorname{Map}_{\mathcal E}(y,w)} \arrow[r,"\alpha^*"] \arrow[d,"p"] \arrow[dr,phantom,"\lrcorner",very near start] & {\operatorname{Map}_{\mathcal E}(x,w)} \arrow[d,"p"]\\
{\operatorname{Map}_{\mathcal B}(c,d)} \arrow[r,"p(\beta)^*"'] & {\operatorname{Map}_{\mathcal B}(b,d)} \arrow[r,"p(\alpha)^*"'] & {\operatorname{Map}_{\mathcal B}(a,d)}
\end{tikzcd}
```

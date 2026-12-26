+++
order = 21
catalog_order = 23
related = ["cocartesian-fibration", "cartesian-arrow", "extension-of-scalars", "restriction-of-scalars", "tensor-product", "total-category"]
glossary = ["I:cocartesian arrow"]

[[references]]
author = "Rune Haugseng"
title = "Yet another introduction to ∞-categories"
url = "https://runegha.folk.ntnu.no/naivecat_web.pdf"
lang = "en"
locators = [{page = 64, locator = "Definition 3.5.1, Remark 3.5.2"}, {page = 65, locator = "Lemmas 3.5.3 and 3.5.5"}]
+++

# p-推出态射

设 $v$ 是实向量空间 $V$ 中的向量。取 $v$ 的整数倍，得到加法群同态 $h\colon\mathbb Z\to V$，$h(n)=nv$。若把 $V$ 看成有理向量空间，能否把 $h$ 延拓为 $\mathbb Q$-线性映射？

![左边从整数到 V 的 h 待沿有理数延拓，右边是整数、有理数和实数之间的包含映射。](#fig-ext)
*左图中模之间的映射分别位于右图相应的环同态上方。待求的是虚线。*

虚线必须把 $1$ 送到 $v$，因而只能取 $\tilde h(q)=qv$。这个公式确实给出线性延拓。无论怎样选 $V$ 和 $v$，第一步总可以取同一个 $\iota\colon\mathbb Z\hookrightarrow\mathbb Q$。这个例子展示了**推出态射**所要求的延拓。

## 定义

设 $p\colon\mathcal E\to\mathcal B$ 是函子，$\alpha\colon x\to y$ 是 $\mathcal E$ 中的态射，记 $f=p(\alpha)\colon a\to b$。对 $z\in\mathcal E$，记 $c=p(z)$。若对每个 $z$，下图都是生象的拉回方块，就称 $\alpha$ 为 **$p$-推出态射**。

![上、下两边分别与 α 和 f 预复合，两条竖边由 p 给出。](#fig-cond)
*横向映射由预复合给出，所以 $x$ 出现在 $y$ 的右边。*

## 等价刻画

从右上角取 $\beta\colon x\to z$，从左下角取 $g\colon b\to c$。再给定右下角的一条路径 $\eta\colon p(\beta)\simeq gf$，就得到拉回中的一点。

![已知从 x 到 y 的 α 和从 x 到 z 的 β，要沿 g 补出从 y 到 z 的虚线。](#fig-1)
*固定下方的分解，沿 $\alpha$ 延拓 $\beta$。这时留下的正是开头左图中的第二步。*

定义等价于要求对每个 $(\beta,g,\eta)$，所有相容的延拓组成可缩生象。一种延拓包括 $\tilde g\colon y\to z$ 和两条同伦
$$
\lambda\colon\tilde g\alpha\simeq\beta,\qquad
\mu\colon p(\tilde g)\simeq g.
$$
相容还要求指定 $\eta$ 与下列复合路径之间的同伦
$$
p(\beta)\xrightarrow{\,p(\lambda)^{-1}\,}p(\tilde g\alpha)
\simeq p(\tilde g) f\xrightarrow{\,\mu f\,}gf.
$$

## 例子

**经典范畴.** 若 $\mathcal E,\mathcal B$ 都是经典范畴，映射生象都是静止的。此时 $\alpha$ 是 $p$-推出态射，当且仅当对每个分解 $p(\beta)=gf$，恰有一个 $\tilde g$ 满足
$$
p(\tilde g)=g,\qquad\tilde g\alpha=\beta.
$$

**纯量扩张.** 在模的[[total-category|全范畴]]中，投影 $p$ 把交换环 $A$ 和 $A$-模 $M$ 组成的二元组 $(A,M)$ 送到 $A$。环同态 $\varphi\colon A\to C$ 上方从 $(A,M)$ 到 $(C,N)$ 的态射，是把 $N$ 经 $\varphi$ 看成 $A$-模后的一条 $A$-线性映射 $h\colon M\to N$。

设 $\varphi=gf$，其中 $f\colon A\to B$、$g\colon B\to C$。沿 $f$ 作[[extension-of-scalars|纯量扩张]]，得到
$$
\alpha_M\colon (A,M)\longrightarrow(B,B\otimes_A M),
\quad m\longmapsto 1\otimes m.
$$
把 $h$ 延拓成 $B$-线性映射，纯张量的像就随之确定
$$
\tilde h(b\otimes m)=g(b)h(m).
$$
这个公式与张量积中的关系相容，因为对每个 $a\in A$，
$$
g(bf(a))h(m)=g(b)g(f(a))h(m)=g(b)h(am).
$$
因此上式确实给出所求的延拓。这证明 $\alpha_M$ 是 $p$-推出态射。开头的例子取 $A=M=\mathbb Z$、$B=\mathbb Q$ 和 $C=\mathbb R$。

**若只保加法.** 取 $A=M=\mathbb Z[t]$、$B=C=\mathbb Z$，令 $f$ 在 $t=0$ 处求值，$g$ 为恒等同态。把多项式送到它的一次项系数，得到加法群同态 $h\colon A\to\mathbb Z$。由于 $1\otimes t=f(t)\otimes 1=0$ 而 $h(t)=1$，这个同态不能经由 $\alpha_M$ 分解。

## 性质

**对偶与唯一性.** 反转箭头，$\alpha$ 是 $p$-推出态射恰好意味着 $\alpha^{\mathrm{op}}$ 是 $p^{\mathrm{op}}$-[[cartesian-arrow|拉回态射]]。因此，固定 $f$ 和起点 $x$ 后，两条推出提升在 $\operatorname{id}_b$ 上方相互分解。比较两个终点的等价连同相容同伦组成可缩生象。

**复合与消去.** 给定 $x\xrightarrow{\alpha}y\xrightarrow{\beta}z$，分别位于 $a\to b\to c$ 上方。取 $w$ 位于 $d$ 上方。由于预复合反转次序，先走的 $\alpha$ 对应右边的方块。

![先与 β 预复合，再与 α 预复合。右方块标为拉回。](#fig-paste)
*若 $\alpha$ 是 $p$-推出态射，右方块就是拉回。此时左方块是拉回当且仅当外矩形是拉回。*

所以在 $\alpha$ 是 $p$-推出态射的前提下，$\beta$ 是 $p$-推出态射当且仅当 $\beta\alpha$ 是。

**恒等态射与消去.** 若 $p$ 是恒等函子，每条态射都是 $p$-推出态射，因为定义中的竖边都是恒等映射。若 $p(\alpha)$ 是恒等态射，定义中的下边就是恒等映射，此时由 Yoneda 引理，$\alpha$ 是 $p$-推出态射当且仅当它是等价。

在模的全范畴中取非零环 $A$，考虑
$$
(A,0)\xrightarrow{\alpha}(A,A)\xrightarrow{\beta}(0,0).
$$
沿 $A\to 0$ 作纯量扩张把每个模都送到零模，故 $\beta$ 和 $\beta\alpha$ 都是推出态射。但 $\alpha$ 位于 $\operatorname{id}_A$ 上方且不可逆，所以它不是推出态射。

## 关联

若每个 $f\colon a\to b$ 和每个 $a$ 上方的起点 $x$ 都有这样的推出提升，就称 $p$ 为[[cocartesian-fibration|推出纤维化]]。模的投影还有由[[restriction-of-scalars|纯量限制]]给出的拉回提升。对位于 $f\colon A\to B$ 上方的同一条态射 $\varphi$，可以作两种分解。

![对角线 φ 经由上边纯量扩张和右边 u_B 分解，也经由左边 v_A 和下边纯量限制分解。](#fig-2)
*上边是推出提升，下边是拉回提升。两条虚线分别是 $A$-线性映射 $v_A$ 和 $B$-线性映射 $u_B$。*

两种分解都唯一，因而给出自然双射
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

Fix a vector $v$ in a real vector space $V$. Its integer multiples define an additive map $h\colon\mathbb Z\to V$ by $h(n)=nv$. Viewing $V$ as a rational vector space, can we extend $h$ to a $\mathbb Q$-linear map?

![On the left h is to be extended from the integers to the rationals. The right triangle shows the inclusions of the three rings.](#fig-ext)
*Each map of modules on the left lies over the corresponding ring map on the right. The dashed map is the one we seek.*

The dashed map must send $1$ to $v$, so $\tilde h(q)=qv$ is the only possibility. This formula does give a linear extension. The same first step $\iota\colon\mathbb Z\hookrightarrow\mathbb Q$ works for every $V$ and $v$. It illustrates the notion of a **cocartesian arrow**.

## Definition

Let $p\colon\mathcal E\to\mathcal B$ be a functor, let $\alpha\colon x\to y$ be a morphism of $\mathcal E$ and write $f=p(\alpha)\colon a\to b$. We call $\alpha$ **$p$-cocartesian** if for every $z\in\mathcal E$ with $c=p(z)$ the following square of animae is a pullback.

![The rows precompose with α and f respectively. Both vertical maps are induced by p.](#fig-cond)
*Precomposition places $x$ to the right of $y$.*

## Equivalent characterizations

Take $\beta\colon x\to z$ from the upper right corner and $g\colon b\to c$ from the lower left. A path $\eta\colon p(\beta)\simeq gf$ in the lower right corner completes the data of a point of the pullback.

![Given α from x to y and β from x to z, the dashed arrow from y to z must lie over g.](#fig-1)
*With the lower factorization fixed, we seek an extension of $\beta$ along $\alpha$, just as in the opening triangle.*

Equivalently, for every $(\beta,g,\eta)$ the anima of compatible extensions must be contractible. An extension includes a map $\tilde g\colon y\to z$ and homotopies
$$
\lambda\colon\tilde g\alpha\simeq\beta,\qquad
\mu\colon p(\tilde g)\simeq g.
$$
Compatibility also requires a homotopy between $\eta$ and the following composite path
$$
p(\beta)\xrightarrow{\,p(\lambda)^{-1}\,}p(\tilde g\alpha)
\simeq p(\tilde g) f\xrightarrow{\,\mu f\,}gf.
$$

## Examples

**Ordinary categories.** If $\mathcal E$ and $\mathcal B$ are ordinary categories, their mapping animae are static. For each factorization $p(\beta)=gf$, the condition then asks for a unique $\tilde g$ with
$$
p(\tilde g)=g,\qquad\tilde g\alpha=\beta.
$$

**Extension of scalars.** In the [[total-category|total category]] of modules the projection $p$ sends a pair $(A,M)$ of a commutative ring and a module over it to $A$. A morphism from $(A,M)$ to $(C,N)$ over a ring map $\varphi\colon A\to C$ is an $A$-linear map $h\colon M\to N$, where $A$ acts on $N$ via $\varphi$.

Factor $\varphi$ as $gf$ with $f\colon A\to B$ and $g\colon B\to C$. [[extension-of-scalars|Extension of scalars]] along $f$ gives
$$
\alpha_M\colon (A,M)\longrightarrow(B,B\otimes_A M),
\quad m\longmapsto 1\otimes m.
$$
A $B$-linear extension of $h$ must send each pure tensor to the value
$$
\tilde h(b\otimes m)=g(b)h(m).
$$
This respects the tensor product relations, since for every $a\in A$,
$$
g(bf(a))h(m)=g(b)g(f(a))h(m)=g(b)h(am).
$$
Thus the formula defines the desired extension and $\alpha_M$ is $p$-cocartesian. The opening example takes $A=M=\mathbb Z$, $B=\mathbb Q$ and $C=\mathbb R$.

**Additivity alone.** Take $A=M=\mathbb Z[t]$, $B=C=\mathbb Z$, let $f$ evaluate at $t=0$ and take $g$ to be the identity. Extracting the coefficient of $t$ defines an additive map $h\colon A\to\mathbb Z$. Since $1\otimes t=f(t)\otimes 1=0$ but $h(t)=1$, this map cannot factor through $\alpha_M$.

## Properties

**Duality and uniqueness.** Reversing arrows shows that $\alpha$ is $p$-cocartesian exactly when $\alpha^{\mathrm{op}}$ is [[cartesian-arrow|cartesian]] for $p^{\mathrm{op}}$. Thus two cocartesian lifts of $f$ starting at $x$ factor through one another over $\operatorname{id}_b$. The equivalences between their endpoints together with compatible homotopies form a contractible anima.

**Composition and cancellation.** Consider $x\xrightarrow{\alpha}y\xrightarrow{\beta}z$ over $a\to b\to c$ and take $w$ over $d$. Precomposition reverses the order, so the first arrow $\alpha$ gives the square on the right.

![Precompose first with β, then with α. The right square is marked as a pullback.](#fig-paste)
*If $\alpha$ is $p$-cocartesian, the right square is a pullback. Then the left square is a pullback if and only if the outer rectangle is.*

Hence if $\alpha$ is $p$-cocartesian, then $\beta$ is $p$-cocartesian exactly when $\beta\alpha$ is.

**Identities and cancellation.** For the identity functor every arrow is cocartesian since both vertical maps in the definition are identities. If instead $p(\alpha)$ is an identity, the bottom map is an identity, so by the Yoneda lemma $\alpha$ is $p$-cocartesian precisely when it is an equivalence.

For a nonzero ring $A$, consider the following in the total category of modules
$$
(A,0)\xrightarrow{\alpha}(A,A)\xrightarrow{\beta}(0,0).
$$
Extension of scalars along $A\to 0$ sends every module to zero, so both $\beta$ and $\beta\alpha$ are cocartesian. Yet $\alpha$ lies over $\operatorname{id}_A$ and is not invertible, so it is not cocartesian.

## Connections

If such a lift exists for every $f\colon a\to b$ and every $x$ over $a$, then $p$ is a [[cocartesian-fibration|cocartesian fibration]]. The projection for modules also has cartesian lifts given by [[restriction-of-scalars|restriction of scalars]]. A single morphism $\varphi$ over $f\colon A\to B$ thus admits two factorizations.

![The diagonal φ factors across the top and down via u_B, or down via v_A and across the bottom.](#fig-2)
*The top arrow is cocartesian and the bottom arrow cartesian. The dashed maps $v_A$ and $u_B$ are $A$-linear and $B$-linear respectively.*

Uniqueness of both factorizations gives a natural bijection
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

```tikz fig-1 zh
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
  \draw[->, very thick, teal!65!black] (x) -- node[below] {$\alpha$} node[above, font=\scriptsize] {$\text{推出}$} (y);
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

```tikz fig-1 en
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
  \draw[->, very thick, teal!65!black] (x) -- node[below] {$\alpha$} node[above, font=\scriptsize] {$\text{cocart}$} (y);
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

```tikz fig-2 zh
\begin{tikzcd}[column sep=4.0em, row sep=2.5em]
(A,M) \arrow[r, "\text{推出}"] \arrow[d, dashed, "v_A"'] \arrow[dr, "\varphi" description] & (B, B \otimes_A M) \arrow[d, dashed, "u_B"] \\
(A, {}_A N) \arrow[r, "\text{拉回}"'] & (B,N)
\end{tikzcd}
```

```tikz fig-2 en
\begin{tikzcd}[column sep=4.0em, row sep=2.5em]
(A,M) \arrow[r, "\text{cocart}"] \arrow[d, dashed, "v_A"'] \arrow[dr, "\varphi" description] & (B, B \otimes_A M) \arrow[d, dashed, "u_B"] \\
(A, {}_A N) \arrow[r, "\text{cart}"'] & (B,N)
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

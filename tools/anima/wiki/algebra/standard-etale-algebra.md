+++
order = 37
catalog_order = 193
related = ["etale-morphism", "kahler-differentials", "flatness", "finite-presentation", "unramified-morphism", "ring-localization"]
tags = ["GCLH", "GWVD", "GRNN"]
keywords = ["standard etale algebra", "标准平展同态"]
glossary = ["I:standard étale algebra"]

[[references]]
author = "The Stacks Project Authors"
title = "Standard étale algebras"
url = "https://stacks.math.columbia.edu/tag/00UB"
lang = "en"
locators = [{ locator = "Definition 10.144.1 (Tag 00UB)" }]
+++

# 标准平展代数

在有理数域上，方程 $t^2=x$ 在 $x=4$ 处有两个根 $2$ 和 $-2$。选定根 $2$，再把 $4$ 改成[[dual-numbers|对偶数]] $4+\varepsilon$，其中 $\varepsilon^2=0$。原来的根能否唯一地改成 $2+c\varepsilon$？

代入方程，得到
$$
(2+c\varepsilon)^2=4+4c\varepsilon=4+\varepsilon.
$$
比较 $\varepsilon$ 的系数，得 $4c=1$。其中 $4$ 正是多项式 $t^2-x$ 对 $t$ 的导数在所选根处的值。因为 $4$ 可逆，$c$ 只能取 $1/4$。对一般的首一多项式，我们也可以把求根的范围限制在导数可逆的地方。这样便得到**标准平展代数**。

## 定义

设 $A$ 是交换环。若 $A$-代数 $B$ 有如下表现，其中 $p,g\in A[t]$，$p$ 首一，且导数 $p'$ 在 $B$ 中可逆，则称 $B$ 为**标准平展 $A$-代数**。
$$
B\simeq (A[t]/(p))_g\simeq A[t,u]/(p,gu-1).
$$

## 例子

**单根与重根.** 在开头的例子里取 $A=\mathbb Q[x]$，$p(t)=t^2-x$ 和 $g(t)=t$。限制到[[principal-open|主开集]] $D(t)$ 后，$p'(t)=2t$ 就可逆了。下图在实点上画出这条曲线到 $x$ 轴的投影。

![抛物线去掉原点后向横轴投影，点 (4,2) 的切向量投到横轴上的单位向量。](#fig-1)
*红箭头表示切向量。在 $(4,2)$ 处，横坐标的一阶增量为 $1$ 时，纵坐标的一阶增量为 $1/4$。空心圆表示去掉的原点。*

若保留原点，$t=0$ 沿 $x=\varepsilon$ 无法提升，因为 $(c\varepsilon)^2=0$。若 $x$ 仍为零，每个 $t=c\varepsilon$ 又都是提升。

另在 $\mathbb F_2[x]$ 上考虑同一方程。这里导数 $2t$ 恒为零，即使在 $D(t)$ 上也不平展。此时函数域扩张 $\mathbb F_2(x)\subset\mathbb F_2(t)$，$x=t^2$，是纯不可分的。

**有限性.** 若 $p$ 的次数是 $d>0$，用首一多项式作带余除法可知 $A[t]/(p)$ 以 $1,t,\ldots,t^{d-1}$ 为 $A$-模的一组基。再让 $g$ 可逆，所得的 $B$ 却未必是有限 $A$-模。例如取 $A=\mathbb Z$、$p=t$ 和 $g=2$，得到 $\mathbb Z[1/2]$。其中任意有限多个元素都有公分母 $2^n$，所以它们的整数线性组合不可能等于 $1/2^{n+1}$。

## 性质

**测试环上的点.** 指定 $A$-代数同态 $B\to C$，只需选定 $t$ 的像 $a$，因为 $u$ 必须映到 $g(a)^{-1}$。这给出自然双射
$$
\operatorname{Hom}_{A\text{-alg}}(B,C)
\simeq\{a\in C\mid p(a)=0,\ g(a)\in C^\times\}.
$$
沿 $C\to C'$ 只需把 $a$ 送到它在 $C'$ 中的像。每个这样的根都自动满足 $p'(a)\in C^\times$。

**导数条件.** 在 $\operatorname{Spec}(A[t]/(p))$ 中，导数在 $D(g)$ 上可逆，等价于
$$
D(g)\cap V(p')=\varnothing
\quad\Longleftrightarrow\quad g\in\sqrt{(p,p')}.
$$
这时 $D(g)=D(gp')$。因此若想要求 $p'\mid g$，只需在表现中把 $g$ 换成 $gp'$，所得代数不变。

**一步 Newton 修正.** 设 $\pi\colon C'\twoheadrightarrow C$ 是 $A$-代数的[[square-zero-extension|平方为零扩张]]，记 $I=\ker\pi$。给定 $A$-代数同态 $\varphi\colon B\to C$，要把它提升到 $C'$，就是要把 $\varphi(t)$ 提升为 $C'$ 中的根。

![正方形从 A 出发到 C，虚线从 B 到扩张环，表示所求的唯一提升。](#fig-2)
*虚线须与 $A$ 在两边的作用相容，且与 $\pi$ 复合后等于 $\varphi$。*

任取 $\varphi(t)$ 在 $C'$ 中的原像 $a$。这时 $p(a)\in I$。由于 $p'(a)$ 和 $g(a)$ 模幂零理想 $I$ 可逆，它们在 $C'$ 中也可逆。对 $h\in I$，高于一次的项全部消失，故
$$
p(a+h)=p(a)+p'(a)h.
$$
要求 $a+h$ 是根，就唯一地确定了 $h$。
$$
p(a+h)=0\quad\Longleftrightarrow\quad h=-\frac{p(a)}{p'(a)}\in I.
$$
又因 $g(a+h)$ 仍可逆，令 $\tilde\varphi(t)=a+h$ 就得到唯一提升。

**平展性.** 上面的唯一提升说明 $B$ 在 $A$ 上形式平展。定义中的表现只用两个变元和两条关系，故 $B$ 在 $A$ 上[[finite-presentation|有限表现]]，从而平展。又因为 $A[t]/(p)$ 在 $A$ 上自由，而局部化保持[[flatness|平坦性]]，所以 $B$ 在 $A$ 上平坦。对 $p(t)=0$ 取相对微分还得到
$$
\Omega^1_{B/A}\simeq B\,dt/(p'(t)\,dt)=0.
$$

**基变换.** 沿 $A\to A'$ 作[[base-change-schemes|基变换]]，将 $p,g$ 的系数映到 $A'$，所得的多项式记作 $\bar p,\bar g$。

![将标准平展态射拉回到新基环的谱。](#fig-3)
*对 $A'$-代数 $C$，左上角的 $C$-点仍由右上角的根条件给出，只需把系数看成 $C$ 中的元素。*

因此得到
$$
B\otimes_A A'\simeq(A'[t]/(\bar p))_{\bar g}.
$$
首一性与导数可逆性都保持，故 $f'$ 仍标准平展。

## 关联

**局部标准形.** 概形态射 $f\colon Y\to X$ 是[[etale-morphism|平展态射]]当且仅当每个 $y\in Y$ 都有仿射开邻域 $V=\operatorname{Spec}B$，且 $f(y)$ 有仿射开邻域 $U=\operatorname{Spec}A$，使 $V\subseteq f^{-1}(U)$ 且 $B$ 是标准平展 $A$-代数。

有限平展代数 $\mathbb F_2\times\mathbb F_2\times\mathbb F_2$ 有三个到 $\mathbb F_2$ 的投影。标准平展 $\mathbb F_2$-代数到 $\mathbb F_2$ 的同态由 $t$ 的像决定，至多有两个。所以这个直积代数整体上并非标准平展，分成三个分支后却每一片都标准平展。

**Nisnevich 覆盖.** 前面问的是给定一个根后能否提升。要判断一族态射是否构成 Nisnevich 覆盖，先要问在每个剩余域里能否找到这样的根。设 $x$ 是 $\operatorname{Spec}A$ 的点。要在它上方找到[[residue-field|剩余域]]不变的点，只需将测试环取成 $\kappa(x)$。因此一族标准平展态射给出 [[nisnevich-cover|Nisnevich 覆盖]]，当且仅当对每个 $x$，族中至少有一组 $p,g$ 满足
$$
\exists a\in\kappa(x),\qquad p(a)=0,\quad g(a)\ne0.
$$

# standard étale algebra

Over the rationals, the equation $t^2=x$ has two roots at $x=4$, namely $2$ and $-2$. Choose $2$ and replace $4$ by the [[dual-numbers|dual number]] $4+\varepsilon$ with $\varepsilon^2=0$. Is there a unique way to adjust the chosen root to $2+c\varepsilon$?

Substitution gives
$$
(2+c\varepsilon)^2=4+4c\varepsilon=4+\varepsilon.
$$
Comparing coefficients of $\varepsilon$ gives $4c=1$. The factor $4$ is the derivative of $t^2-x$ with respect to $t$ at the chosen root. Since it is invertible, $c$ must be $1/4$. For a general monic polynomial we can likewise restrict attention to the locus where the derivative is a unit. This gives a **standard étale algebra**.

## Definition

A commutative algebra $B$ over a commutative ring $A$ is **standard étale** if it has a presentation of the following form with $p,g\in A[t]$, $p$ monic and $p'$ invertible in $B$.
$$
B\simeq (A[t]/(p))_g\simeq A[t,u]/(p,gu-1).
$$

## Examples

**Simple and multiple roots.** In the opening example take $A=\mathbb Q[x]$, $p(t)=t^2-x$ and $g(t)=t$. On the [[principal-open|principal open]] $D(t)$ the derivative $2t$ is a unit. The picture shows the projection onto the $x$-axis on real points.

![The parabola without the origin projects to the horizontal axis. The tangent at (4,2) projects to the unit vector.](#fig-1)
*The red arrows represent tangent vectors. At $(4,2)$ a horizontal component of $1$ determines a vertical component of $1/4$. The open circle marks the excluded origin.*

If we retain the origin, the root $t=0$ has no lift over $x=\varepsilon$, since $(c\varepsilon)^2=0$. If $x$ stays zero, every $t=c\varepsilon$ is a lift.

Now consider the same equation over $\mathbb F_2[x]$. Here the derivative vanishes identically and the map fails to be étale even on $D(t)$. The function field extension $\mathbb F_2(x)\subset\mathbb F_2(t)$ with $x=t^2$ is purely inseparable.

**Finiteness.** For $p$ monic of degree $d>0$, division with remainder gives the $A$-basis $1,t,\ldots,t^{d-1}$ of $A[t]/(p)$. Inverting $g$ need not preserve finiteness as an $A$-module. Taking $A=\mathbb Z$, $p=t$ and $g=2$ gives $\mathbb Z[1/2]$. Any finite list has a common denominator $2^n$, so its integral linear combinations cannot include $1/2^{n+1}$.

## Properties

**Points over a test ring.** An $A$-algebra map $B\to C$ is determined by the image $a$ of $t$, since $u$ must map to $g(a)^{-1}$. This gives a natural bijection
$$
\operatorname{Hom}_{A\text{-alg}}(B,C)
\simeq\{a\in C\mid p(a)=0,\ g(a)\in C^\times\}.
$$
A map $C\to C'$ takes $a$ to its image in $C'$. Every such root automatically satisfies $p'(a)\in C^\times$.

**The derivative condition.** On $\operatorname{Spec}(A[t]/(p))$, invertibility of the derivative on $D(g)$ amounts to
$$
D(g)\cap V(p')=\varnothing
\quad\Longleftrightarrow\quad g\in\sqrt{(p,p')}.
$$
In this case $D(g)=D(gp')$. Replacing $g$ by $gp'$ therefore gives a presentation satisfying the divisibility condition $p'\mid g$ without changing the algebra.

**One Newton step.** Let $\pi\colon C'\twoheadrightarrow C$ be a [[square-zero-extension|square-zero extension]] of $A$-algebras with kernel $I$. To lift an $A$-algebra map $\varphi\colon B\to C$ to $C'$ we must lift $\varphi(t)$ to a root in $C'$.

![The dashed diagonal from B to the extension ring is the required unique lift.](#fig-2)
*The dashed map must respect the two $A$-algebra structures and give $\varphi$ after composition with $\pi$.*

Choose any lift $a$ of $\varphi(t)$ to $C'$. Then $p(a)\in I$. Both $p'(a)$ and $g(a)$ are units modulo the nilpotent ideal $I$, hence units in $C'$. For $h\in I$, terms of degree greater than one in $h$ vanish. Thus
$$
p(a+h)=p(a)+p'(a)h.
$$
Requiring $a+h$ to be a root determines $h$ uniquely.
$$
p(a+h)=0\quad\Longleftrightarrow\quad h=-\frac{p(a)}{p'(a)}\in I.
$$
As $g(a+h)$ is still a unit, setting $\tilde\varphi(t)=a+h$ gives the unique lift.

**Étaleness.** Unique lifting makes $B$ formally étale over $A$. The two generators and two relations in the definition give a [[finite-presentation|finite presentation]], so $B$ is étale. The algebra $A[t]/(p)$ is free as an $A$-module, and localization preserves [[flatness|flatness]] over $A$. Differentiating $p(t)=0$ over $A$ also gives
$$
\Omega^1_{B/A}\simeq B\,dt/(p'(t)\,dt)=0.
$$

**Base change.** For [[base-change-schemes|base change]] along $A\to A'$, denote the images of $p,g$ in $A'[t]$ by $\bar p,\bar g$.

![The standard étale map is pulled back to the spectrum of the new base ring.](#fig-3)
*For an $A'$-algebra $C$, points of the upper left corner satisfy the same root condition as on the right, with the coefficients mapped to $C$.*

The resulting algebra is
$$
B\otimes_A A'\simeq(A'[t]/(\bar p))_{\bar g}.
$$
The polynomial remains monic and its derivative remains a unit, so $f'$ is again standard étale.

## Connections

**Local normal form.** A morphism $f\colon Y\to X$ is [[etale-morphism|étale]] if and only if each $y\in Y$ has an affine open neighborhood $V=\operatorname{Spec}B$ and $f(y)$ has one $U=\operatorname{Spec}A$ with $V\subseteq f^{-1}(U)$ and $B$ standard étale over $A$.

The finite étale algebra $\mathbb F_2\times\mathbb F_2\times\mathbb F_2$ has three projections to $\mathbb F_2$. A map from a standard étale $\mathbb F_2$-algebra to $\mathbb F_2$ is determined by the image of $t$, so there are at most two such maps. Thus the product is standard étale on each of its three components but not globally.

**Nisnevich covers.** So far we have lifted a chosen root. For a Nisnevich cover, the question is whether such a root exists in each residue field. For a point $x$ of $\operatorname{Spec}A$, take $\kappa(x)$ as the test ring to find a point above $x$ with unchanged [[residue-field|residue field]]. Thus a family of standard étale maps is a [[nisnevich-cover|Nisnevich cover]] if and only if for every $x$ at least one pair $p,g$ in the family satisfies
$$
\exists a\in\kappa(x),\qquad p(a)=0,\quad g(a)\ne0.
$$

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=1.02cm, y=0.76cm, >=Latex]
  \fill[teal!8, rounded corners=4pt] (-0.55,-2.48) rectangle (5.60,2.98);
  \node[anchor=north west, font=\small, text=teal!65!black] at (-0.42,2.88) {$D(t)\subset\{(x,t)\mid t^2=x\}$};
  \draw[red!62!black!65, densely dashed, line width=0.8pt] (0,-1.05) -- (0,1.05);
  \draw[teal!65!black, very thick, domain=0.14:2.18, samples=55] plot ({\x*\x}, {\x});
  \draw[teal!65!black, very thick, domain=-2.18:-0.14, samples=55] plot ({\x*\x}, {\x});
  \filldraw[fill=white, draw=red!62!black, line width=1.1pt] (0,0) circle (2.4pt);
  \node[right, font=\scriptsize, text=red!62!black] at (0.12,0) {$t=0,\ p'(0)=0\ \text{（去掉原点）}$};
  \draw[black!38, densely dotted, line width=0.75pt] (4,2.0) -- (4,-3.35);
  \draw[red!62!black!55, densely dotted, line width=0.75pt] (0,-0.14) -- (0,-3.35);
  \draw[->, red!62!black, line width=1.35pt] (4,2) -- (5.0,2.25);
  \fill[teal!65!black] (4,2) circle (2.2pt);
  \fill[teal!65!black] (4,-2) circle (2.0pt);
  \node[above, font=\small, text=teal!65!black] at (4.0,2.06) {$(4,2)$};
  \node[below right, font=\scriptsize, text=red!62!black] at (4.15,1.92) {$t=2+\varepsilon/4$};
  \draw[->, thick] (-0.82,0.55) -- node[left, font=\small] {$\pi$} (-0.82,-3.05);
  \draw[teal!65!black, thick] (-0.45,-3.35) -- (5.45,-3.35) node[right, font=\small] {$\operatorname{Spec}\mathbb{Q}[x]$};
  \fill[red!62!black] (0,-3.35) circle (2.0pt);
  \node[below, font=\small, text=red!62!black] at (0,-3.42) {$x=0$};
  \draw[->, red!62!black, line width=1.35pt] (4,-3.35) -- (5.0,-3.35);
  \fill[teal!65!black] (4,-3.35) circle (2.2pt);
  \node[below, font=\small] at (4.48,-3.42) {$x=4+\varepsilon$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=1.02cm, y=0.76cm, >=Latex]
  \fill[teal!8, rounded corners=4pt] (-0.55,-2.48) rectangle (5.60,2.98);
  \node[anchor=north west, font=\small, text=teal!65!black] at (-0.42,2.88) {$D(t)\subset\{(x,t)\mid t^2=x\}$};
  \draw[red!62!black!65, densely dashed, line width=0.8pt] (0,-1.05) -- (0,1.05);
  \draw[teal!65!black, very thick, domain=0.14:2.18, samples=55] plot ({\x*\x}, {\x});
  \draw[teal!65!black, very thick, domain=-2.18:-0.14, samples=55] plot ({\x*\x}, {\x});
  \filldraw[fill=white, draw=red!62!black, line width=1.1pt] (0,0) circle (2.4pt);
  \node[right, font=\scriptsize, text=red!62!black] at (0.12,0) {$t=0,\ p'(0)=0\ \text{(origin removed)}$};
  \draw[black!38, densely dotted, line width=0.75pt] (4,2.0) -- (4,-3.35);
  \draw[red!62!black!55, densely dotted, line width=0.75pt] (0,-0.14) -- (0,-3.35);
  \draw[->, red!62!black, line width=1.35pt] (4,2) -- (5.0,2.25);
  \fill[teal!65!black] (4,2) circle (2.2pt);
  \fill[teal!65!black] (4,-2) circle (2.0pt);
  \node[above, font=\small, text=teal!65!black] at (4.0,2.06) {$(4,2)$};
  \node[below right, font=\scriptsize, text=red!62!black] at (4.15,1.92) {$t=2+\varepsilon/4$};
  \draw[->, thick] (-0.82,0.55) -- node[left, font=\small] {$\pi$} (-0.82,-3.05);
  \draw[teal!65!black, thick] (-0.45,-3.35) -- (5.45,-3.35) node[right, font=\small] {$\operatorname{Spec}\mathbb{Q}[x]$};
  \fill[red!62!black] (0,-3.35) circle (2.0pt);
  \node[below, font=\small, text=red!62!black] at (0,-3.42) {$x=0$};
  \draw[->, red!62!black, line width=1.35pt] (4,-3.35) -- (5.0,-3.35);
  \fill[teal!65!black] (4,-3.35) circle (2.2pt);
  \node[below, font=\small] at (4.48,-3.42) {$x=4+\varepsilon$};
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.6em, row sep=2.5em]
A \arrow[r] \arrow[d] & C' \arrow[d, two heads, "\pi"] \\
(A[t]/(p))_g \arrow[r, "\varphi"'] \arrow[ur, dashed, draw=teal!65!black, text=teal!65!black, "{\exists!\,\tilde{\varphi}}"] & C
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=large,row sep=large]
\operatorname{Spec}(B\otimes_A A')\arrow[r]\arrow[d,"f'"']\arrow[dr,phantom,"\lrcorner",very near start]&\operatorname{Spec} B\arrow[d,"f"]\\
\operatorname{Spec} A'\arrow[r]&\operatorname{Spec} A
\end{tikzcd}
```

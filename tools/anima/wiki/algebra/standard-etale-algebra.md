+++
order = 37
catalog_order = 193
related = ["etale-morphism", "kahler-differentials", "flatness", "finite-presentation", "unramified-morphism", "ring-localization"]
tags = ["GTSC", "GCLH", "GWVD", "GVFH", "GVWD", "GRNN"]
keywords = ["standard etale algebra", "标准平展同态"]
glossary = ["I:standard étale algebra"]

[[references]]
author = "The Stacks Project Authors"
title = "Local structure of étale ring maps"
url = "https://stacks.math.columbia.edu/tag/00UB"
lang = "en"
locators = [{ locator = "Definition 10.144.1 (Tag 00UB)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Local structure of étale ring maps"
url = "https://stacks.math.columbia.edu/tag/00UE"
lang = "en"
locators = [{ locator = "Proposition 10.144.4 (Tag 00UE)" }]
+++

# 标准平展代数

方程 $t^2=x$ 在 $x=4$ 处有两个有理根 $2$ 和 $-2$。选定其中的 $2$，再把 $4$ 改成[[dual-numbers|对偶数]] $4+\varepsilon$，其中 $\varepsilon^2=0$。要使方程仍然成立，原来的根该怎样随之改变？

把新根写成 $2+c\varepsilon$，代入方程，得到
$$
(2+c\varepsilon)^2=4+4c\varepsilon=4+\varepsilon.
$$
比较 $\varepsilon$ 的系数，得 $4c=1$。求出 $c=1/4$ 时，我们除以了 $4$，也就是 $t^2-x$ 对 $t$ 的导数在 $t=2$ 处的值。

换到一般的交换环上，要作这一步除法，导数在根处的值就得可逆。给环 $A$ 添一个首一多项式 $p$ 的根，得到 $A[t]/(p)$。再限制到导数可逆的一个[[principal-open|主开集]]上，所得的坐标环就是**标准平展代数**。

## 定义

设 $A$ 是交换环。若存在多项式 $p,g\in A[t]$，使交换 $A$-代数 $B$ 有如下表现
$$
B\simeq (A[t]/(p))_g,
$$
其中 $p$ 首一且导数 $p'$ 在 $B$ 中的像可逆，就称 $B$ 为**标准平展 $A$-代数**。

## 例子

**单根与重根.** 回到 $t^2=x$，取 $A=\mathbb Q[x]$，$p(t)=t^2-x$ 和 $g(t)=t$。在曲线的主开集 $D(t)$ 上，导数 $2t$ 可逆。下图画出曲线实点到 $x$ 轴的投影 $f$。

![抛物线去掉原点后向横轴投影，点 (4,2) 的切向量投到横轴上的单位向量。](#fig-1)
*红箭头表示切向量。在 $(4,2)$ 处，横坐标的一阶增量为 $1$ 时，纵坐标的一阶增量为 $1/4$。空心圆表示从曲线上去掉的原点，红虚线标出曲线在原点的切线。*

如果把原点也放进来，$x=0$ 处的重根 $t=0$ 能否同样随 $x$ 改变？当 $x$ 变成 $\varepsilon$ 时，无论怎样选 $c$，都有 $(c\varepsilon)^2=0\ne\varepsilon$，所以这个根没有提升。若 $x$ 仍为零，每个 $t=c\varepsilon$ 又都是提升。

在特征 $2$ 下，导数处处为零，即使去掉原点也无济于事。例如在 $\mathbb F_2$ 上，$x=1$ 处的根 $t=1$ 无法沿 $x=1+\varepsilon$ 提升，因为 $(1+c\varepsilon)^2=1$。相应的函数域扩张 $\mathbb F_2(x)\subset\mathbb F_2(t)$，$x=t^2$，是纯不可分的。

**有限性.** 若首一多项式 $p$ 的次数为 $d>0$，由带余除法可知，$1,t,\ldots,t^{d-1}$ 的剩余类构成 $A[t]/(p)$ 的一组 $A$-基。再作[[ring-localization|局部化]]，让 $g$ 可逆，所得的 $B$ 却未必是有限 $A$-模。例如取 $A=\mathbb Z$、$p=t$ 和 $g=2$，得到 $\mathbb Z[1/2]$。其中任意有限多个元素都有公分母 $2^n$，所以它们的整数线性组合不可能等于 $1/2^{n+1}$。

## 性质

**测试环上的点.** 要让 $g$ 可逆，可以添一个变元 $u$ 作它的逆元。这样就得到一个[[finite-presentation|有限表现]]
$$
B\simeq A[t,u]/(p,gu-1).
$$
给定交换 $A$-代数 $C$，记
$$
S(C)=\{a\in C\mid p(a)=0,\ g(a)\in C^\times\}.
$$
每个 $a\in S(C)$ 都唯一地确定一个 $A$-代数同态
$$
\begin{aligned}
B&\longrightarrow C,\\
t&\longmapsto a,\qquad u\longmapsto g(a)^{-1}.
\end{aligned}
$$
反过来，每个 $A$-代数同态 $\varphi\colon B\to C$ 都把 $t$ 映到 $S(C)$ 中。由于 $\varphi$ 保持可逆元，$p'(\varphi(t))$ 也可逆。所得双射与测试环之间的 $A$-代数同态 $\alpha\colon C\to C'$ 相容。

![横向取 t 的像，左边将同态与 α 复合，右边把根 a 送到 α(a)。](#fig-points)
*横向的 $\mathrm{ev}_t$ 取 $t$ 的像。若 $\varphi(t)=a$，沿两条路径都得到 $\alpha(a)$。*

**导数条件.** 怎样在 $A[t]$ 中检验 $p'$ 在 $B$ 中是否可逆？在 $\operatorname{Spec}(A[t]/(p))$ 中，要求 $p'$ 在 $D(g)$ 上可逆，就是要求每个使 $p'$ 为零的点也使 $g$ 为零。于是
$$
\begin{aligned}
p'\in B^\times
&\iff V(p')\subseteq V(g)\\
&\iff g\in\sqrt{(p,p')}.
\end{aligned}
$$
最后一行的根理想取在 $A[t]$ 中。这时 $D(g)=D(gp')$。因此若在标准平展的表现中要求 $p'\mid g$，只需把 $g$ 换成 $gp'$，所得代数不变。

**一步 Newton 修正.** 设 $\pi\colon C'\twoheadrightarrow C$ 是 $A$-代数的[[square-zero-extension|平方为零扩张]]，核为 $I$。给定 $A$-代数同态 $\varphi\colon B\to C$，要提升它，就得把 $\varphi(t)$ 提升到 $S(C')$ 中。

![正方形从 A 出发到 C，虚线从 B 到扩张环，表示所求的唯一提升。](#fig-2)
*$\iota$ 和 $\eta'$ 是两个代数的结构同态。所求的提升既要保持 $A$-代数结构，模 $I$ 约化后又要得到 $\varphi$。*

任取 $\varphi(t)$ 在 $C'$ 中的原像 $a$。虽然 $a$ 未必是根，但 $p(a)\in I$，且 $p'(a)$ 和 $g(a)$ 模 $I$ 可逆。它们在 $C'$ 中也可逆。事实上，若 $v$ 模 $I$ 可逆，取其逆元的一个提升 $w$，便有 $vw=1+i$，其中 $i\in I$。由于 $i^2=0$，乘以 $1-i$ 就得到 $vw(1-i)=1$。

所有原像都可写成 $a+h$，其中 $h\in I$。又因为 $h^2=0$，有
$$
p(a+h)=p(a)+p'(a)h.
$$
要求 $a+h$ 是根，就唯一地确定了 $h$。
$$
h=-\frac{p(a)}{p'(a)}\in I.
$$
此时 $g(a+h)$ 模 $I$ 仍可逆，所以 $a+h\in S(C')$。这就给出了唯一的提升。

在开头的例子里，取 $C'=\mathbb Q[\varepsilon]/(\varepsilon^2)$、$x=4+\varepsilon$。先取 $a=2$，则 $p(a)=-\varepsilon$，$p'(a)=4$，所求的修正量正是 $\varepsilon/4$。

**平展性.** 唯一提升说明 $B$ 在 $A$ 上形式平展。又因 $B$ 有限表现，故 $B$ 在 $A$ 上平展。

还可直接看出 $B$ 在 $A$ 上平坦，且相对微分模为零。事实上，$A[t]/(p)$ 在 $A$ 上自由，局部化保持[[flatness|平坦性]]。对关系 $p(t)=0$ 取相对微分，再把所得的[[kahler-differentials|微分模]]在 $g$ 处局部化，得到
$$
\Omega^1_{B/A}\simeq B\,\mathrm{d}t/(p'(t)\,\mathrm{d}t)=0.
$$

**基变换.** 记 $f\colon\operatorname{Spec}B\to\operatorname{Spec}A$ 为结构态射。沿 $A\to A'$ 作[[base-change-schemes|基变换]]，把 $p,g$ 的系数映到 $A'$，所得的多项式记作 $\bar p,\bar g$。

![将标准平展态射拉回到新基环的谱。](#fig-3)
*给定 $A'$-代数 $C$，就给定了一个 $\operatorname{Spec} A'$ 的 $C$-点。在它上方选取左上角的点，等于在右上角选取与之相容的点。*

相容性要求 $B\to C$ 在 $A$ 上与复合 $A\to A'\to C$ 一致。因此测试环上的根条件只需把 $p,g$ 换成 $\bar p,\bar g$。由此得到
$$
B\otimes_A A'\simeq(A'[t]/(\bar p))_{\bar g}.
$$
首一性与导数可逆性都保持，故 $f'$ 仍标准平展。

## 关联

**局部标准形.** 概形态射 $f\colon Y\to X$ 是[[etale-morphism|平展态射]]，当且仅当每个 $y\in Y$ 和它的像 $f(y)$ 都分别有仿射开邻域 $V=\operatorname{Spec}B$ 和 $U=\operatorname{Spec}A$，使 $V\subseteq f^{-1}(U)$ 且 $B$ 是标准平展 $A$-代数。

即使 $X,Y$ 都是仿射的，也可能需要缩小邻域。例如，有限平展代数 $\mathbb F_2\times\mathbb F_2\times\mathbb F_2$ 有三个到 $\mathbb F_2$ 的投影。标准平展 $\mathbb F_2$-代数到 $\mathbb F_2$ 的同态由 $t$ 的像决定，至多有两个。所以这个直积代数整体上并非标准平展，但每个分支都同构于 $\mathbb F_2$，因而标准平展。

**Nisnevich 覆盖.** 前面讨论的是给定一个根以后，怎样把它提升。可是在[[residue-field|剩余域]]里，能否找到这样的根？对 $x\in|\operatorname{Spec}A|$，在 $x$ 上方找一个剩余域不变的点，就等于在 $S(\kappa(x))$ 中找一个元素。因而一族到 $\operatorname{Spec}A$ 的标准平展态射构成 [[nisnevich-cover|Nisnevich 覆盖]]，当且仅当对每个 $x$，族中至少有一组 $p,g$ 满足
$$
\exists a\in\kappa(x),\qquad p(a)=0,\quad g(a)\ne0.
$$

把开头的平方映射限制到 $x$ 轴的主开集 $D(x)$ 上。在 $x=2$ 处，剩余域 $\mathbb Q$ 中没有 $2$ 的平方根，所以单靠这个映射得不到 Nisnevich 覆盖。若再加上开浸入
$$
D(x)\cap D(x-4)\hookrightarrow D(x),
$$
就只剩 $x=4$ 这一点需要选根。开头选定的 $2$ 正好给出这样的根。

# standard étale algebra

At $x=4$ the equation $t^2=x$ has two rational roots, $2$ and $-2$. Choose $2$ and replace $4$ by the [[dual-numbers|dual number]] $4+\varepsilon$ with $\varepsilon^2=0$. How must we adjust the chosen root to keep the equation valid?

Writing the new root as $2+c\varepsilon$ and substituting gives
$$
(2+c\varepsilon)^2=4+4c\varepsilon=4+\varepsilon.
$$
Comparing coefficients of $\varepsilon$ gives $4c=1$. To find $c=1/4$ we divided by $4$, the value at $t=2$ of the derivative of $t^2-x$ with respect to $t$.

Over a general commutative ring, to make this division we need the derivative at the root to be a unit. Adjoining a root of a monic polynomial $p$ to a ring $A$ gives $A[t]/(p)$. Restricting to a [[principal-open|principal open]] on which the derivative is a unit gives a **standard étale algebra** as its coordinate ring.

## Definition

Let $A$ be a commutative ring. A commutative $A$-algebra $B$ is **standard étale** if it admits a presentation
$$
B\simeq(A[t]/(p))_g,
$$
where $p,g\in A[t]$, the polynomial $p$ is monic and the image of its derivative $p'$ in $B$ is a unit.

## Examples

**Simple and multiple roots.** Returning to $t^2=x$, take $A=\mathbb Q[x]$, $p(t)=t^2-x$ and $g(t)=t$. The derivative $2t$ is a unit on the principal open $D(t)$ of the curve. The figure shows the projection $f$ of the real points of the curve onto the $x$-axis.

![The parabola without the origin projects to the horizontal axis. The tangent vector at (4,2) projects to the unit vector along the x-axis.](#fig-1)
*The red arrows represent tangent vectors. At $(4,2)$ a horizontal component of $1$ determines a vertical component of $1/4$. The open circle marks the excluded origin and the dashed red line is the tangent there.*

What happens to the double root at $x=0$ if we put the origin back? When $x$ changes to $\varepsilon$, the root has no lift, since $(c\varepsilon)^2=0\ne\varepsilon$ for every $c$. If $x$ stays zero, every $t=c\varepsilon$ is a lift.

In characteristic $2$ the derivative vanishes everywhere, so removing the origin no longer suffices. For instance, over $\mathbb F_2$ the root $t=1$ at $x=1$ has no lift over $x=1+\varepsilon$, since $(1+c\varepsilon)^2=1$. The corresponding extension of function fields $\mathbb F_2(x)\subset\mathbb F_2(t)$ with $x=t^2$ is purely inseparable.

**Finiteness.** If $p$ is monic of degree $d>0$, division with remainder shows that the classes of $1,t,\ldots,t^{d-1}$ form an $A$-basis of $A[t]/(p)$. [[ring-localization|Localizing]] at $g$ need not preserve finiteness as an $A$-module. Taking $A=\mathbb Z$, $p=t$ and $g=2$ gives $\mathbb Z[1/2]$. Any finite list has a common denominator $2^n$, so its integral linear combinations cannot include $1/2^{n+1}$.

## Properties

**Points over a test ring.** To invert $g$ we can adjoin a variable $u$ for its inverse. This gives a [[finite-presentation|finite presentation]]
$$
B\simeq A[t,u]/(p,gu-1).
$$
For a commutative $A$-algebra $C$, put
$$
S(C)=\{a\in C\mid p(a)=0,\ g(a)\in C^\times\}.
$$
Each $a\in S(C)$ determines a unique $A$-algebra map
$$
\begin{aligned}
B&\longrightarrow C,\\
t&\longmapsto a,\qquad u\longmapsto g(a)^{-1}.
\end{aligned}
$$
Conversely, any $A$-algebra map $\varphi\colon B\to C$ sends $t$ to an element of $S(C)$. Since $\varphi$ preserves units, $p'(\varphi(t))$ is a unit as well. This bijection is natural in $C$, as the following square shows for an $A$-algebra map $\alpha\colon C\to C'$.

![Evaluation at t takes postcomposition with α to the map on roots sending a to α(a).](#fig-points)
*The horizontal maps evaluate at $t$. If $\varphi(t)=a$, both paths give $\alpha(a)$.*

**The derivative condition.** How can we check in $A[t]$ whether $p'$ is a unit in $B$? On $\operatorname{Spec}(A[t]/(p))$, the derivative is a unit on $D(g)$ precisely when $g$ vanishes wherever $p'$ does. Thus
$$
\begin{aligned}
p'\in B^\times
&\iff V(p')\subseteq V(g)\\
&\iff g\in\sqrt{(p,p')}.
\end{aligned}
$$
The radical in the last line is taken in $A[t]$. In this case $D(g)=D(gp')$. If we want a presentation in which $p'\mid g$, we can therefore replace $g$ by $gp'$ without changing the algebra.

**One Newton step.** Let $\pi\colon C'\twoheadrightarrow C$ be a [[square-zero-extension|square-zero extension]] of $A$-algebras with kernel $I$. Lifting an $A$-algebra map $\varphi\colon B\to C$ amounts to lifting $\varphi(t)$ to an element of $S(C')$.

![The dashed diagonal from B to the extension ring is the required unique lift.](#fig-2)
*The maps $\iota$ and $\eta'$ are the structure maps. The lift must respect the $A$-algebra structures and reduce to $\varphi$ modulo $I$.*

Choose any lift $a$ of $\varphi(t)$ to $C'$. It need not be a root, but $p(a)\in I$ and both $p'(a)$ and $g(a)$ are units modulo $I$. They are therefore units in $C'$ as well. Indeed, if $v$ is a unit modulo $I$, lift its inverse to an element $w$. Then $vw=1+i$ for some $i\in I$, and $i^2=0$ gives $vw(1-i)=1$.

Every lift has the form $a+h$ with $h\in I$. Since $h^2=0$, we have
$$
p(a+h)=p(a)+p'(a)h.
$$
Requiring $a+h$ to be a root determines $h$ uniquely.
$$
h=-\frac{p(a)}{p'(a)}\in I.
$$
Now $g(a+h)$ is still a unit modulo $I$, so $a+h\in S(C')$. This gives the unique lift.

In the opening example take $C'=\mathbb Q[\varepsilon]/(\varepsilon^2)$ with $x=4+\varepsilon$. Starting with $a=2$ gives $p(a)=-\varepsilon$ and $p'(a)=4$, so the correction is exactly $\varepsilon/4$.

**Étaleness.** The unique lifting property makes $B$ formally étale over $A$. As $B$ is also finitely presented, it is étale.

We can also check directly that $B$ is flat over $A$ and that its module of relative differentials vanishes. The algebra $A[t]/(p)$ is free as an $A$-module, and localization preserves [[flatness|flatness]] over $A$. Differentiating $p(t)=0$ over $A$ and localizing the resulting [[kahler-differentials|module of differentials]] at $g$ gives
$$
\Omega^1_{B/A}\simeq B\,\mathrm{d}t/(p'(t)\,\mathrm{d}t)=0.
$$

**Base change.** Let $f\colon\operatorname{Spec}B\to\operatorname{Spec}A$ be the structure map. For [[base-change-schemes|base change]] along $A\to A'$, write $\bar p,\bar g$ for the images of $p,g$ in $A'[t]$.

![The standard étale map is pulled back to the spectrum of the new base ring.](#fig-3)
*An $A'$-algebra $C$ comes with a $C$-point of $\operatorname{Spec} A'$. A point in the upper left over this point amounts to a compatible point in the upper right.*

Compatibility means that the map $B\to C$ restricts on $A$ to the composite $A\to A'\to C$. Thus the description of roots over $C$ carries over with $p,g$ replaced by $\bar p,\bar g$. We obtain
$$
B\otimes_A A'\simeq(A'[t]/(\bar p))_{\bar g}.
$$
The polynomial remains monic and its derivative remains a unit, so $f'$ is again standard étale.

## Connections

**Local normal form.** A morphism $f\colon Y\to X$ is [[etale-morphism|étale]] if and only if each $y\in Y$ has an affine open neighborhood $V=\operatorname{Spec}B$ and $f(y)$ has one $U=\operatorname{Spec}A$ with $V\subseteq f^{-1}(U)$ and $B$ standard étale over $A$.

Even if both schemes are affine, we may need to shrink them. For example, the finite étale algebra $\mathbb F_2\times\mathbb F_2\times\mathbb F_2$ has three projections to $\mathbb F_2$. A map from a standard étale $\mathbb F_2$-algebra to $\mathbb F_2$ is determined by the image of $t$, so there are at most two such maps. The product is therefore not standard étale, although each factor is isomorphic to $\mathbb F_2$ and hence standard étale.

**Nisnevich covers.** We have seen how to lift a given root. Can we find a root in the [[residue-field|residue field]] in the first place? For $x\in|\operatorname{Spec}A|$, finding a point over $x$ with unchanged residue field amounts to finding an element of $S(\kappa(x))$. Thus a family of standard étale maps to $\operatorname{Spec}A$ is a [[nisnevich-cover|Nisnevich cover]] if and only if for every $x$ at least one pair $p,g$ in the family satisfies
$$
\exists a\in\kappa(x),\qquad p(a)=0,\quad g(a)\ne0.
$$

Restrict the squaring map in the opening example to the principal open $D(x)$ in the $x$-axis. At $x=2$ the residue field $\mathbb Q$ contains no square root of $2$, so the map alone does not give a Nisnevich cover. Adding the open immersion
$$
D(x)\cap D(x-4)\hookrightarrow D(x)
$$
leaves only $x=4$ to check. Here we can take the root $2$ we chose at the outset.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=1.02cm, y=0.76cm, >=Latex]
  \fill[teal!8, rounded corners=4pt] (-0.55,-2.48) rectangle (5.60,2.98);
  \node[anchor=north west, font=\small, text=teal!65!black] at (-0.42,2.88) {$D(t)\subset\{(x,t)\mid t^2=x\}$};
  \draw[red!62!black!65, densely dashed, line width=0.8pt] (0,-1.05) -- (0,1.05);
  \draw[teal!65!black, very thick, domain=0.14:2.18, samples=55] plot ({\x*\x}, {\x});
  \draw[teal!65!black, very thick, domain=-2.18:-0.14, samples=55] plot ({\x*\x}, {\x});
  \filldraw[fill=white, draw=red!62!black, line width=1.1pt] (0,0) circle (2.4pt);
  \node[right, font=\small, text=red!62!black] at (0.12,0) {$t=0,\ p'(0)=0$};
  \draw[black!38, densely dotted, line width=0.75pt] (4,2.0) -- (4,-3.35);
  \draw[red!62!black!55, densely dotted, line width=0.75pt] (0,-0.14) -- (0,-3.35);
  \draw[->, red!62!black, line width=1.35pt] (4,2) -- (5.0,2.25);
  \fill[teal!65!black] (4,2) circle (2.2pt);
  \fill[teal!65!black] (4,-2) circle (2.0pt);
  \node[above, font=\small, text=teal!65!black] at (4.0,2.06) {$(4,2)$};
  \node[font=\small, text=red!62!black] at (2.36,0.91) {$t=2+\varepsilon/4$};
  \node[font=\small, text=teal!65!black] at (4.58,-1.45) {$(4,-2)$};
  \draw[->, thick] (-0.82,0.55) -- node[left, font=\small] {$f$} (-0.82,-3.05);
  \draw[teal!65!black, thick] (-0.45,-3.35) -- (5.45,-3.35) node[right, font=\small] {$x$};
  \fill[red!62!black] (0,-3.35) circle (2.0pt);
  \node[below, font=\small, text=red!62!black] at (0,-3.42) {$x=0$};
  \draw[->, red!62!black, line width=1.35pt] (4,-3.35) -- (5.0,-3.35);
  \fill[teal!65!black] (4,-3.35) circle (2.2pt);
  \node[below, font=\small] at (4.48,-3.42) {$x=4+\varepsilon$};
\end{tikzpicture}
```

```tikz fig-points
\begin{tikzcd}[column sep=large,row sep=large]
\operatorname{Hom}_{A\text{-alg}}(B,C)\arrow[r,"\mathrm{ev}_t"]\arrow[d,"{\alpha\circ(-)}"']& S(C)\arrow[d,"{\alpha}"]\\
\operatorname{Hom}_{A\text{-alg}}(B,C')\arrow[r,"\mathrm{ev}_t"']& S(C')
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=3.6em, row sep=2.5em]
A \arrow[r,"\eta'"] \arrow[d,"\iota"'] & C' \arrow[d, two heads, "\pi"] \\
B \arrow[r, "\varphi"'] \arrow[ur, dashed, draw=teal!65!black, text=teal!65!black, "{\exists!\,\tilde{\varphi}}"] & C
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=large,row sep=large]
\operatorname{Spec}(B\otimes_A A')\arrow[r]\arrow[d,"f'"']\arrow[dr,phantom,"\lrcorner",very near start]&\operatorname{Spec} B\arrow[d,"f"]\\
\operatorname{Spec} A'\arrow[r]&\operatorname{Spec} A
\end{tikzcd}
```

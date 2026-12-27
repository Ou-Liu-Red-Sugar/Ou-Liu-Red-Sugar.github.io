+++
order = 77
catalog_order = 164
related = ["irrelevant-ideal", "homogeneous-localization", "projective-scheme", "projective-closure", "homogenization", "reduction", "i-nilpotent-module", "dual-numbers"]
glossary = ["I:saturation"]
tags = ["G4BP", "GNMP", "GLGF", "GW76", "G8JY"]
keywords = ["饱和齐次理想", "齐次理想的饱和化", "saturated homogeneous ideal", "saturation of a homogeneous ideal"]

[[references]]
author = "The Stacks Project Authors"
title = "Closed subschemes of relative Proj"
url = "https://stacks.math.columbia.edu/tag/084M"
lang = "en"
locators = [{ locator = "Example 31.32.2" }]
+++

# 饱和化

设 $k$ 是域。在仿射平面上解方程 $x^2=xy=0$，能推出 $x=0$ 吗？若只看域值点，当然可以。若允许在任意交换 $k$-代数里求解，取[[dual-numbers|对偶数环]] $R=k[\varepsilon]/(\varepsilon^2)$，就有解 $(\varepsilon,0)$，其中 $\varepsilon\ne0$。

这对坐标不能给出[[projective-line|射影直线]]上的点，因为 $\varepsilon$ 和 $0$ 不能生成单位理想。把同样的方程放到射影直线上，情形就不同了。

在 $D_+(x)$ 上，把 $x^2=0$ 除以 $x^2$ 得到 $1=0$，所以闭子概形与这一片的交为空。在 $D_+(y)$ 上，$xy=0$ 给出 $x/y=0$。可见加上 $x=0$ 并不改变这两个方程定义的闭子概形。

我们能在两张坐标卡上分别消去 $x$ 和 $y$，是因为 $x\cdot x$ 和 $y\cdot x$ 都在原理想里。一般地，若 $f^na$ 属于原理想，那么在 $f$ 可逆的地方，从原方程就能推出 $a=0$。饱和化把在各处都能这样推出的方程补进来。

## 定义

设 $A$ 为非负分次交换环，$A_+=\bigoplus_{d>0}A_d$ 是它的[[irrelevant-ideal|无关理想]]。齐次理想 $H\subseteq A$ 的**饱和化**记作 $H^{\mathrm{sat}}$。对 $a\in A$，规定
$$
\begin{aligned}
a\in H^{\mathrm{sat}}\quad\Longleftrightarrow\quad
&\forall f\in A_+,\ \exists n\ge 1,\\
&f^na\in H.
\end{aligned}
$$
指数 $n$ 可以随 $a$ 和 $f$ 而变。若 $H=H^{\mathrm{sat}}$，就称 $H$ **饱和**。

## 等价刻画

固定 $f$ 后，存在 $n$ 使得 $f^na\in H$，正是说 $a$ 在 $(A/H)_f$ 中的像为零。因此
$$
H^{\mathrm{sat}}=
\bigcap_{f\in A_+}\ker\!\bigl(A\to (A/H)_f\bigr).
$$
只取正次数的齐次元 $f$ 就够了。事实上，任意 $f\in A_+$ 只有有限个齐次分量。若每个分量都有某次幂把 $a$ 乘进 $H$，将 $f$ 的充分高次幂展开，每一项都会含有这样的幂。齐次元对应的核都是齐次理想，所以 $H^{\mathrm{sat}}$ 也是齐次理想。

若 $A$ 在 $A_0$ 上由一次元生成，每个 $f\in A_+$ 都能写成有限和 $\sum_i b_if_i$，其中 $b_i\in A$，$f_i\in A_1$。展开这个和的高次幂，就知道只需检验一次元。具体地，$a\in A_m$ 属于 $H^{\mathrm{sat}}$ 当且仅当对每个 $f\in A_1$，在 $(A/H)_{(f)}$ 中都有
$$
\frac{a}{f^m}=0.
$$
这里的[[homogeneous-localization|齐次局部化]] $(A/H)_{(f)}=((A/H)_f)_0$ 只取零次部分。除以 $f^m$ 正好把次数降到零，又因 $f$ 在完整的局部化中可逆，这一步不影响是否为零。

## 例子

在 $A=k[x,y]$ 中令 $x,y$ 都有次数 $1$，取 $H=(x^2,xy)$。由 $A_+x\subseteq H$ 得 $x\in H^{\mathrm{sat}}$。反过来，若 $a\in H^{\mathrm{sat}}$，取 $f=y$ 就有 $y^na\in H\subseteq(x)$。模掉 $x$ 后，乘以 $y$ 在 $k[y]$ 中是单射，故 $a\in(x)$。因此
$$
(x^2,xy)^{\mathrm{sat}}=(x).
$$

若只保留 $x^2=0$，模掉 $x^2$ 后乘以 $y$ 仍是单射，故 $(x^2)$ 已经饱和。

记 $V_+(J)=\operatorname{Proj}(A/J)$，对主理想 $(h)$ 简记为 $V_+(h)$。在 $D_+(y)$ 上令 $t=x/y$，比较这两个饱和理想定义的闭子概形。

![坐标环从左到右依次模掉 t 的平方和 t。下排的闭浸入从右到左，把单点嵌入二重点，再嵌入坐标卡。](#fig-ideals)
*上排的商映射给出下排方向相反的闭浸入。右端的点由二重点上的方程 $t=0$ 切出。*

在 $D_+(x)$ 上两者都为空，所以上图已经给出了整个闭子概形。取开头的 $R$。点 $[\varepsilon:1]$ 满足 $t^2=0$，却不满足 $t=0$。因而
$$
V_+(x)\subsetneq V_+(x^2).
$$

## 性质

**包含关系.** 饱和化保序。若 $H\subseteq J$，则 $H^{\mathrm{sat}}\subseteq J^{\mathrm{sat}}$。从理想到闭子概形，包含关系却反过来，因为满足 $J$ 中所有方程的点也满足 $H$ 中的方程。

设 $A$ 在 $A_0$ 上由一次元生成。次数为 $m$ 的齐次元 $a$ 属于 $H^{\mathrm{sat}}$，当且仅当 $a/f^m$ 在每个 $V_+(H)\cap D_+(f)$ 上都为零，其中 $f\in A_1$。因此
$$
V_+(J)\subseteq V_+(H)
\iff H^{\mathrm{sat}}\subseteq J^{\mathrm{sat}}.
$$
特别地，两个齐次理想定义同一个闭子概形，当且仅当它们的饱和化相等。若有限个一次元就能生成 $A$，则每个闭子概形都能由齐次理想定义。此时 $H\mapsto V_+(H)$ 给出饱和齐次理想与闭子概形之间的**反序双射**。

**幂等性与有限交.** 这两条性质对一般非负分次环也成立。若 $a\in(H^{\mathrm{sat}})^{\mathrm{sat}}$，对每个 $f\in A_+$ 可先取 $n$ 使 $f^na\in H^{\mathrm{sat}}$。再用同一个 $f$，便能找到 $r\ge1$ 使 $f^{n+r}a\in H$。故第二次饱和化不再增加元素。对两个理想，逐个 $f$ 取两个指数的较大者，就得到
$$
(H\cap J)^{\mathrm{sat}}=H^{\mathrm{sat}}\cap J^{\mathrm{sat}}.
$$

## 关联

**既约化.** 取根理想 $\sqrt{(x^2)}=(x)$ 会使二重点变成单点。饱和化保留了二重点上非零的幂零元 $t$，所以它与[[reduction|既约化]]不同。

**射影闭包.** 设 $J=(h_1,\ldots,h_r)\subseteq k[x_1,\ldots,x_n]$。把各生成元[[homogenization|齐次化]]，在 $k[X_0,\ldots,X_n]$ 中令 $H=(h_1^h,\ldots,h_r^h)$。为求 $V(J)$ 的[[projective-closure|射影闭包]]，要找的是在仿射坐标卡 $D_+(X_0)$ 中的 $V(J)$ 上成立的齐次方程。因此对单个坐标 $X_0$ 求饱和，得到闭包的齐次理想
$$
J^h=\{a\mid \exists s\ge0,\ X_0^s a\in H\}.
$$

## 补充

### 从坐标卡找回理想

设 $A$ 在 $A_0$ 上由有限个一次元 $f_i$ 生成。给定闭子概形 $Z$，记它在 $D_+(f_i)$ 上的理想为 $J_i\subseteq A_{(f_i)}$。把 $J_i$ 扩张到整个 $A_{f_i}$，再取
$$
H=\bigcap_i\ker\!\bigl(A\to A_{f_i}/J_iA_{f_i}\bigr).
$$
因为 $f_i$ 的次数是 $1$，每个齐次分式除以 $f_i$ 的适当整数次幂就能化为零次，故
$$
A_{f_i}\simeq A_{(f_i)}[f_i^{\pm1}].
$$
在交叠上，各片的零次理想一致，把它们扩张到 $A_{f_if_j}$ 后仍然一致。

定义 $H$ 的交是有限的，所以在 $f_j$ 处可以逐项局部化。每一项局部化后都包含 $J_j A_{f_j}$，而 $i=j$ 时恰好相等。因此 $HA_{f_j}=J_j A_{f_j}$，取零次部分就得到 $J_j$。这说明 $V_+(H)=Z$。按构造，若 $a\in H^{\mathrm{sat}}$，它在每个 $A_{f_i}$ 里都属于 $J_iA_{f_i}$，因而 $a\in H$。

### 统一的指数

按定义，$H^{\mathrm{sat}}/H$ 由 $A/H$ 中所有 $A_+$-幂零元组成，因而是最大的 $A_+$-幂零子模（见 [[i-nilpotent-module|I-幂零模]]）。若 $A_+=(f_1,\ldots,f_r)$，对固定的 $a\in H^{\mathrm{sat}}$ 选取 $n_i$ 使得 $f_i^{n_i}a\in H$。只要
$$
N>\sum_i(n_i-1),
$$
每个由 $N$ 个生成元组成的乘积都含有某个 $f_i^{n_i}$，故 $A_+^Na\subseteq H$。这个 $N$ 仍可依赖于 $a$。

若 $A=k[x_1,x_2,\ldots]$，每个变元的次数都是 $1$，取 $H=(x_i^2\mid i\ge1)$。每个 $f\in A_+$ 只涉及有限个变元，故其某次幂落在 $H$ 中，即 $1\in H^{\mathrm{sat}}$。但对任意 $N\ge1$，$x_1\cdots x_N$ 都属于 $A_+^N$ 而不属于 $H$。

### 一次元的作用

回到 $A=k[x,y]$，这次令 $\deg x=1$、$\deg y=2$。乘以 $y$ 在模掉 $(x)$ 或 $(x^2)$ 后仍是单射，故两个理想仍然饱和。然而这次它们定义同一个闭子概形。

两者仍由 $D_+(y)$ 覆盖。模掉 $x^2$ 并让 $y$ 可逆后，含 $x$ 的非零单项式都形如 $xy^r$，次数 $1+2r$ 永远是奇数。只取零次部分时，$x$ 对应的幂零元就消失了。两种商环在这张坐标卡上的零次部分都是 $k$，而且两个商映射都把 $k[x^2/y]$ 的生成元 $x^2/y$ 送到零。它们切出的确实是同一个点。

# saturation

Let $k$ be a field. In the affine plane, do the equations $x^2=xy=0$ imply $x=0$? They do for field-valued points. If we allow solutions in any commutative $k$-algebra, the [[dual-numbers|ring of dual numbers]] $R=k[\varepsilon]/(\varepsilon^2)$ gives a solution $(\varepsilon,0)$ with $\varepsilon\ne0$.

This pair cannot represent a point of the [[projective-line|projective line]], since $\varepsilon$ and $0$ do not generate the unit ideal. What do the same equations cut out on the projective line?

On $D_+(x)$, dividing $x^2=0$ by $x^2$ gives $1=0$, so this chart of the closed subscheme is empty. On $D_+(y)$ the equation $xy=0$ gives $x/y=0$. Adding $x=0$ therefore leaves the closed subscheme unchanged.

We could cancel $x$ on one chart and $y$ on the other because both $x\cdot x$ and $y\cdot x$ belong to the original ideal. More generally, if $f^na$ lies in the ideal, the given equations imply $a=0$ wherever $f$ is invertible. Saturation adds all equations that follow in this way on every chart.

## Definition

Let $A$ be a nonnegatively graded commutative ring with [[irrelevant-ideal|irrelevant ideal]] $A_+=\bigoplus_{d>0}A_d$. The **saturation** of a homogeneous ideal $H\subseteq A$ is the ideal $H^{\mathrm{sat}}$ defined by
$$
\begin{aligned}
a\in H^{\mathrm{sat}}\quad\Longleftrightarrow\quad
&\forall f\in A_+,\ \exists n\ge 1,\\
&f^na\in H.
\end{aligned}
$$
The exponent $n$ may depend on both $a$ and $f$. We call $H$ **saturated** if $H=H^{\mathrm{sat}}$.

## Equivalent characterizations

For fixed $f$, the condition $f^na\in H$ for some $n$ says that $a$ maps to zero in $(A/H)_f$. Thus
$$
H^{\mathrm{sat}}=
\bigcap_{f\in A_+}\ker\!\bigl(A\to (A/H)_f\bigr).
$$
It suffices to use homogeneous elements $f$ of positive degree. Indeed, any $f\in A_+$ has only finitely many homogeneous components. If some power of each component sends $a$ into $H$, then every term in the expansion of a sufficiently high power of $f$ contains one of these powers. For homogeneous $f$ each kernel is homogeneous, so $H^{\mathrm{sat}}$ is homogeneous as well.

If $A$ is generated in degree one over $A_0$, each $f\in A_+$ is a finite sum $\sum_i b_if_i$ with $b_i\in A$ and $f_i\in A_1$. Expanding a high power of this sum reduces the test to degree-one elements. Explicitly, $a\in A_m$ belongs to $H^{\mathrm{sat}}$ if and only if the following equality holds in $(A/H)_{(f)}$ for every $f\in A_1$.
$$
\frac{a}{f^m}=0.
$$
Here the [[homogeneous-localization|homogeneous localization]] $(A/H)_{(f)}=((A/H)_f)_0$ is the degree-zero part of $(A/H)_f$. Dividing by $f^m$ brings the degree down to zero without affecting vanishing, since $f$ is a unit in the full localization.

## Examples

Take $A=k[x,y]$ with both variables of degree one and $H=(x^2,xy)$. Since $A_+x\subseteq H$, we have $x\in H^{\mathrm{sat}}$. Conversely, if $a\in H^{\mathrm{sat}}$, taking $f=y$ gives $y^na\in H\subseteq(x)$. Modulo $x$, multiplication by $y$ is injective on $k[y]$, so $a\in(x)$. Hence
$$
(x^2,xy)^{\mathrm{sat}}=(x).
$$

Suppose we keep only the equation $x^2=0$. Multiplication by $y$ is still injective modulo $x^2$, so $(x^2)$ is already saturated.

Write $V_+(J)=\operatorname{Proj}(A/J)$ and abbreviate $V_+((h))$ to $V_+(h)$. On $D_+(y)$ put $t=x/y$ and compare the closed subschemes defined by the two saturated ideals.

![The ring maps quotient first by t squared and then by t. The closed immersions go from the point to the double point and then to the chart.](#fig-ideals)
*The quotient maps in the top row induce the closed immersions in the opposite direction below. The equation $t=0$ cuts out the point on the right inside the double point.*

Both subschemes are empty on $D_+(x)$, so the diagram accounts for them in full. Over the ring $R$ from the introduction, the point $[\varepsilon:1]$ satisfies $t^2=0$ but not $t=0$. Consequently
$$
V_+(x)\subsetneq V_+(x^2).
$$

## Properties

**Inclusions.** Saturation preserves inclusion. If $H\subseteq J$, then $H^{\mathrm{sat}}\subseteq J^{\mathrm{sat}}$. Passing to closed subschemes reverses inclusion, since a point satisfying all equations in $J$ also satisfies those in $H$.

Suppose $A$ is generated in degree one over $A_0$. A homogeneous element $a$ of degree $m$ belongs to $H^{\mathrm{sat}}$ if and only if $a/f^m$ vanishes on $V_+(H)\cap D_+(f)$ for every $f\in A_1$. It follows that
$$
V_+(J)\subseteq V_+(H)
\iff H^{\mathrm{sat}}\subseteq J^{\mathrm{sat}}.
$$
In particular, two homogeneous ideals define the same closed subscheme precisely when they have the same saturation. If finitely many degree-one elements generate $A$ over $A_0$, every closed subscheme is defined by a homogeneous ideal. In this case $H\mapsto V_+(H)$ is an **inclusion-reversing bijection** between saturated homogeneous ideals and closed subschemes.

**Idempotence and finite intersections.** Both properties hold for any nonnegatively graded ring. If $a\in(H^{\mathrm{sat}})^{\mathrm{sat}}$, for each $f\in A_+$ choose $n$ such that $f^na\in H^{\mathrm{sat}}$. Using the same $f$ again gives $f^{n+r}a\in H$ for some $r$. A second saturation thus adds no elements. For two ideals, take the larger of the two exponents for each $f$ to obtain
$$
(H\cap J)^{\mathrm{sat}}=H^{\mathrm{sat}}\cap J^{\mathrm{sat}}.
$$

## Connections

**Reduction.** Taking the radical $\sqrt{(x^2)}=(x)$ replaces the double point by its [[reduction]]. Saturation preserves the nonzero nilpotent $t$ on the double point.

**Projective closure.** Let $J=(h_1,\ldots,h_r)\subseteq k[x_1,\ldots,x_n]$. By [[homogenization|homogenizing]] the generators we obtain $H=(h_1^h,\ldots,h_r^h)$ in $k[X_0,\ldots,X_n]$. To find the [[projective-closure|projective closure]] of $V(J)$, we seek the homogeneous equations that vanish on $V(J)$ in the chart $D_+(X_0)$. Saturating with respect to $X_0$ alone gives the homogeneous ideal of the closure
$$
J^h=\{a\mid \exists s\ge0,\ X_0^s a\in H\}.
$$

## Supplements

### Recovering an ideal from the charts

Suppose $A$ is generated over $A_0$ by finitely many degree-one elements $f_i$. For a closed subscheme $Z$, let $J_i\subseteq A_{(f_i)}$ be its ideal on $D_+(f_i)$. Extend each $J_i$ to the full localization $A_{f_i}$ and put
$$
H=\bigcap_i\ker\!\bigl(A\to A_{f_i}/J_iA_{f_i}\bigr).
$$
Since $f_i$ has degree one, dividing a homogeneous fraction by a suitable integral power of $f_i$ brings its degree to zero. Thus
$$
A_{f_i}\simeq A_{(f_i)}[f_i^{\pm1}].
$$
On an overlap the degree-zero ideals agree, so their extensions to $A_{f_if_j}$ agree as well.

The intersection defining $H$ is finite, so localization at $f_j$ commutes with it. Each localized term contains $J_jA_{f_j}$, with equality when $i=j$. Hence $HA_{f_j}=J_jA_{f_j}$. Taking degree zero recovers $J_j$, proving $V_+(H)=Z$. By construction, any $a\in H^{\mathrm{sat}}$ maps into $J_iA_{f_i}$ for every $i$, so $a\in H$.

### A uniform exponent

By definition, $H^{\mathrm{sat}}/H$ consists of all $A_+$-nilpotent elements of $A/H$. It is therefore the largest $A_+$-nilpotent submodule (see [[i-nilpotent-module|I-nilpotent module]]). Suppose $A_+=(f_1,\ldots,f_r)$. Fix $a\in H^{\mathrm{sat}}$ and choose $n_i$ with $f_i^{n_i}a\in H$. If
$$
N>\sum_i(n_i-1),
$$
every product of $N$ generators contains some $f_i^{n_i}$ as a factor, so $A_+^Na\subseteq H$. This $N$ may still depend on $a$.

Now take $A=k[x_1,x_2,\ldots]$ with each variable of degree one and $H=(x_i^2\mid i\ge1)$. Each $f\in A_+$ involves only finitely many variables, so some power lies in $H$. Thus $1\in H^{\mathrm{sat}}$. Yet for any $N\ge1$ the product $x_1\cdots x_N$ belongs to $A_+^N$ and not to $H$.

### The role of degree one

Return to $A=k[x,y]$, but now give $x$ degree $1$ and $y$ degree $2$. Multiplication by $y$ is still injective modulo either $(x)$ or $(x^2)$, so both ideals are saturated. This time they define the same closed subscheme.

Both subschemes still lie in $D_+(y)$. After quotienting by $x^2$ and inverting $y$, every nonzero monomial involving $x$ has the form $xy^r$, of odd degree $1+2r$. The nilpotent $x$ disappears on passage to degree zero. Both degree-zero quotients are $k$, and both quotient maps send the generator $x^2/y$ of $k[x^2/y]$ to zero. They cut out the same point.

# 图源 / Figure sources

```tikz fig-ideals
\begin{tikzcd}[column sep=2.7em,row sep=2.3em]
k[t]\arrow[r,two heads,"{t\mapsto\bar t}"] & k[t]/(t^2)\arrow[r,two heads,"{\bar t\mapsto 0}"] & k\\
D_+(y) & V_+(x^2)\arrow[l,hook',draw=teal!65!black] & V_+(x)\arrow[l,hook',draw=teal!65!black]
\end{tikzcd}
```

+++
order = 17
catalog_order = 34
related = ["kahler-differentials", "cotangent-module", "cotangent-complex", "normal-cone", "normal-bundle", "closed-immersion", "regular-sequence"]
glossary = ["I:conormal module"]

[[references]]
author = "The Stacks Project Authors"
title = "Differentials"
url = "https://stacks.math.columbia.edu/tag/00RM"
lang = "en"
locators = [{ locator = "Lemmas 10.131.9–10 (Tag 00RM)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Conormal sheaf of an immersion"
url = "https://stacks.math.columbia.edu/tag/01R1"
lang = "en"
locators = [{ locator = "Lemma 29.32.4 (Tag 01R1)" }]

[[references]]
author = "The Stacks Project Authors"
title = "The cotangent complex of a local complete intersection"
url = "https://stacks.math.columbia.edu/tag/08SH"
lang = "en"
locators = [{ locator = "Lemma 92.14.2 (Tag 08SH)" }]
+++

# 余法模

设 $k$ 是域，$f=y-x^2$。在抛物线 $y=x^2$ 上，$f$ 和 $f^2$ 都为零。但它们在抛物线附近的一阶变化不同。把点 $(a,a^2)$ 的第二个坐标加上平方为零的 $\varepsilon$，在[[dual-numbers|对偶数环]] $k[\varepsilon]/(\varepsilon^2)$ 中计算，得到
$$
f(a,a^2+\varepsilon)=\varepsilon,\qquad
f^2(a,a^2+\varepsilon)=0.
$$
新点仍满足方程 $f^2=0$，却不再满足 $f=0$。

一般地，设理想 $J$ 由一组方程生成， $(a_1,\ldots,a_n)$ 是方程组的一个解。把各坐标 $a_i$ 换成 $a_i+\varepsilon v_i$，则 $J$ 中每个多项式的值都是 $\varepsilon$ 的倍数，因而 $J^2$ 中的元素仍取值为零。两条相差 $J^2$ 中元素的方程，作这样的一阶试验就分不出区别。将 $J$ 模去 $J^2$，得到的就是**余法模**。

## 定义

设 $P\twoheadrightarrow B=P/J$ 是交换环满同态。它的**余法模**是 $B$-模
$$
C_{B/P}=J/J^2.
$$
由于 $J$ 中任意两个元素的积都属于 $J^2$，$P$ 在 $J/J^2$ 上的作用经由 $B$ 分解。

对[[closed-immersion|闭浸入]] $i\colon Z\hookrightarrow X$，设 $\mathcal J$ 为定义 $Z$ 的理想层。$Z$ 上的**余法层**定义为 $\mathcal C_{Z/X}=i^*\mathcal J$。

## 例子

**抛物线.** 在 $P=k[x,y]$ 中取 $J=(f)$，其中 $f=y-x^2$。令 $B=P/J$。由于 $f$ 是非零因子，$af\in(f^2)$ 当且仅当 $a\in(f)$。所以
$$
B\longrightarrow J/J^2,\qquad \bar a\longmapsto [af]
$$
是同构，即 $[f]$ 是余法模的一组基。方程的微分 $df=dy-2x\,dx$ 在点 $(a,a^2)$ 处作用于向量 $(u,v)$，得到 $v-2au$。它恰好在切向量上取值为零。

![抛物线上标出一点及该点的切线，红色箭头与切线垂直。](#fig-1)
*取 $k=\mathbb R$。在点 $(a,a^2)$ 处，切向量 $(u,v)$ 满足 $v-2au=0$。在标准内积下，$df$ 对应于梯度 $\nabla f=(-2a,1)$，红色箭头标出它的方向。*

**正特征下的微分.** 能从微分恢复方程在余法模里的类吗？设 $k$ 的特征为 $p>0$，取 $P=k[x]$，$J=(x^p)$。同样消去非零因子 $x^p$ 可知 $[x^p]$ 是余法模的自由基，但
$$
d(x^p)=px^{p-1}dx=0.
$$

**原点的一阶加厚.** 回到平面 $P=k[x,y]$。令 $\mathfrak m=(x,y)$，这次取 $J=\mathfrak m^2$ 来定义原点的一阶加厚。此时 $B=P/J$ 有 $k$-基 $1,x,y$。余法模与它在原点的纤维分别为
$$
\begin{aligned}
C_{B/P}&=\mathfrak m^2/\mathfrak m^4,\\
C_{B/P}\otimes_B k&\cong\mathfrak m^2/\mathfrak m^3.
\end{aligned}
$$
余法模以三个二次单项式和四个三次单项式的类为 $k$-基，故 $k$-维数为 $7$。取纤维时要模去 $\mathfrak m C_{B/P}$，恰好去掉了三次项，只剩 $x^2,xy,y^2$ 的类。还可以看出余法模不自由，因为有限秩自由 $B$-模的 $k$-维数是 $3$ 的倍数。

## 性质

**余法正合列.** 设 $P\to B=P/J$ 是 $A$-代数满射，记 $d\colon P\to\Omega_{P/A}$ 为相对微分。若 $g,h\in J$，则 $d(gh)=g\,dh+h\,dg$ 在 $\Omega_{P/A}\otimes_P B$ 中为零。于是方程的微分只依赖于它在余法模中的类，诱导下图的 $B$-线性映射 $\delta$。

![先将方程模去理想的平方，再沿余法映射取微分，等于先微分再将系数映入商环。下排是右正合列。](#fig-2)
*下排正合。正特征的例子说明 $\delta$ 未必单射。虚线是给定截面后才构造的左逆。*

事实上，对任何 $B$-模 $M$，从 $P$ 到 $M$ 的 $A$-导子恰在 $J$ 上为零时才经由 $B$ 分解。由 [[kahler-differentials|Kähler 微分]]的泛性质，这就是说 $\Omega_{B/A}$ 是 $\delta$ 的余核。

**分裂.** 若 $P/J^2\to B$ 有 $A$-代数截面 $s$，记 $\bar g$ 为 $g\in P$ 在 $B$ 中的像。定义
$$
D_s\colon P\longrightarrow J/J^2,\qquad
g\longmapsto (g\bmod J^2)-s(\bar g).
$$
由于 $D_s(g)$ 和 $D_s(h)$ 都属于 $P/J^2$ 中平方为零的理想 $J/J^2$，它们的乘积为零。展开 $D_s(gh)$ 就得到 Leibniz 法则。这个[[derivation|导子]]诱导图中的虚线 $\lambda_s$。当 $g\in J$ 时，$D_s(g)=[g]$，故 $\lambda_s\delta=\mathrm{id}$。若 $P\to B$ 本身有 $A$-代数截面，或 $B$ 在 $A$ 上光滑，这样的 $s$ 都存在。

**自由性.** 若 $J$ 由[[regular-sequence|正则序列]] $f_1,\ldots,f_r$ 生成，它们的类构成 $J/J^2$ 的一组 $B$-基。正特征例中的 $x^p$ 就构成长为一的正则序列，因而余法模自由也不能保证 $\delta$ 是单射。

**局部化与基变换.** 由于 $J/J^2\cong J\otimes_P B$，仿射情形的余法层正对应于余法模。对 $f\in P$，有
$$
(J/J^2)_f\cong J_f/J_f^2.
$$
因此各张卡上的余法模粘合成 $\mathcal C_{Z/X}$，且 $i_*\mathcal C_{Z/X}\cong\mathcal J/\mathcal J^2$。

若将局部化换成一般的环同态 $P\to P'$，记 $J'=JP'$ 和 $B'=P'/J'$。令 $X=\operatorname{Spec}P$，$Z=\operatorname{Spec}B$，加撇号的环与概形也这样对应。

![上方的闭浸入是下方的闭浸入沿右侧竖箭头的拉回。左侧竖箭头给出两个闭子概形之间的态射。](#fig-3)
*沿 $g$ 拉回闭浸入，沿 $h$ 拉回余法层。*

$J'$ 由 $J$ 的像生成，所以有满射
$$
(J/J^2)\otimes_B B'\twoheadrightarrow J'/J'^2.
$$
若 $P'$ 在 $P$ 上平坦，则 $J\otimes_P P'\cong J'$，上式为同构。若取 $P=k[t]$，$J=(t)$，$P'=k$，令 $t$ 映到零，则原点沿自身拉回得到恒等态射。此时左边是 $k$，右边却是零。

## 关联

**法锥与法丛.** 余法层是[[associated-graded-algebra|相伴分次代数]]的一次分量。乘法给出满射
$$
\operatorname{Sym}_{\mathcal O_Z}(\mathcal C_{Z/X})
\twoheadrightarrow\operatorname{gr}_{\mathcal J}\mathcal O_X.
$$
对[[regular-closed-immersion|正则闭浸入]]（这里的正则指 Koszul 正则），余法层有限局部自由，且上式为同构。取相对谱，[[normal-cone|法锥]]就与[[normal-bundle|法丛]]的全空间同构。这里法丛的截面层是 $\mathcal C_{Z/X}^\vee$。

**余切复形.** 对 $A\to P\twoheadrightarrow B=P/J$，[[cotangent-complex|余切复形]]有余纤维序列
$$
\mathbb L_{P/A}\otimes_P^{\mathbf L} B
\longrightarrow\mathbb L_{B/A}
\longrightarrow\mathbb L_{B/P}.
$$
其中 $\pi_1\mathbb L_{B/P}\cong J/J^2$。若 $P$ 是多项式 $A$-代数，且 $J$ 由正则序列生成，则 $\mathbb L_{B/A}$ 由以下同调次数 $1,0$ 上的两项复形表示。
$$
[J/J^2\xrightarrow{\delta}\Omega_{P/A}\otimes_P B].
$$
因此 $\pi_1\mathbb L_{B/A}\cong\ker\delta$。正特征的例子中，这个核就是整个余法模。

# conormal module

Let $k$ be a field and put $f=y-x^2$. Both $f$ and $f^2$ vanish on the parabola $y=x^2$, but they behave differently to first order. Add a square-zero element $\varepsilon$ to the second coordinate of $(a,a^2)$. Over the [[dual-numbers|dual numbers]] $k[\varepsilon]/(\varepsilon^2)$ we get
$$
f(a,a^2+\varepsilon)=\varepsilon,\qquad
f^2(a,a^2+\varepsilon)=0.
$$
The new point still satisfies $f^2=0$ but no longer lies on the parabola.

More generally, suppose a system of equations generates an ideal $J$. If we replace each coordinate $a_i$ of a solution by $a_i+\varepsilon v_i$, each element of $J$ takes a value divisible by $\varepsilon$, so every element of $J^2$ still vanishes. Such first-order tests cannot distinguish equations that differ by an element of $J^2$. The quotient of $J$ by $J^2$ is the **conormal module**.

## Definition

Let $P\twoheadrightarrow B=P/J$ be a surjection of commutative rings. Its **conormal module** is the $B$-module
$$
C_{B/P}=J/J^2.
$$
The action of $P$ factors through $B$ because all products of two elements of $J$ lie in $J^2$.

For a [[closed-immersion|closed immersion]] $i\colon Z\hookrightarrow X$ with ideal sheaf $\mathcal J$, the **conormal sheaf** on $Z$ is $\mathcal C_{Z/X}=i^*\mathcal J$.

## Examples

**A parabola.** Take $P=k[x,y]$, $J=(f)$ with $f=y-x^2$, and $B=P/J$. Since $f$ is a nonzerodivisor, $af\in(f^2)$ if and only if $a\in(f)$. Thus the map
$$
B\longrightarrow J/J^2,\qquad \bar a\longmapsto [af]
$$
is an isomorphism, so $[f]$ is a basis of the conormal module. At $(a,a^2)$ the differential $df=dy-2x\,dx$ sends a vector $(u,v)$ to $v-2au$. It vanishes precisely on tangent vectors.

![A point on the parabola and its tangent line. The red arrow is perpendicular to the tangent.](#fig-1)
*Over $\mathbb R$, the standard inner product identifies the covector $df$ at $(a,a^2)$ with the gradient $\nabla f=(-2a,1)$, whose direction is shown in red.*

**Differentiation in positive characteristic.** Can we recover the class of an equation in the conormal module from its differential? Let $k$ have characteristic $p>0$, and take $P=k[x]$, $J=(x^p)$. Cancelling the nonzerodivisor $x^p$ as above shows that $[x^p]$ is a basis of the conormal module, yet
$$
d(x^p)=px^{p-1}dx=0.
$$

**The first-order thickening of the origin.** Return to the plane $P=k[x,y]$. With $\mathfrak m=(x,y)$, take $J=\mathfrak m^2$ to define the first-order thickening of the origin. Now $B=P/J$ has $k$-basis $1,x,y$. The conormal module and its fiber at the origin are
$$
\begin{aligned}
C_{B/P}&=\mathfrak m^2/\mathfrak m^4,\\
C_{B/P}\otimes_B k&\cong\mathfrak m^2/\mathfrak m^3.
\end{aligned}
$$
The classes of the three quadratic and four cubic monomials form a $k$-basis of the conormal module, giving dimension $7$. Passing to the fiber means quotienting by $\mathfrak m C_{B/P}$. This removes the cubic terms, leaving only the classes of $x^2,xy,y^2$. The module cannot be free over $B$, since the dimension of a finite free $B$-module over $k$ is divisible by $3$.

## Properties

**The conormal sequence.** Let $P\to B=P/J$ be a surjection of $A$-algebras and $d$ the universal derivation of $P$ over $A$. If $g,h\in J$, the differential $d(gh)=g\,dh+h\,dg$ vanishes in $\Omega_{P/A}\otimes_P B$. The differential therefore depends only on the class of an equation in the conormal module, giving the $B$-linear map $\delta$ below.

![Differentiating a representative and reducing coefficients factors through the conormal module. The bottom row is right exact.](#fig-2)
*The bottom row is exact. The positive characteristic example shows that $\delta$ need not be injective. The dashed left inverse uses a choice of section.*

Indeed, for any $B$-module $M$, an $A$-derivation from $P$ to $M$ factors through $B$ exactly when it vanishes on $J$. By the universal property of [[kahler-differentials|Kähler differentials]], this identifies $\Omega_{B/A}$ with the cokernel of $\delta$.

**Splitting.** Suppose $P/J^2\to B$ has an $A$-algebra section $s$. Write $\bar g$ for the image of $g\in P$ in $B$. Define
$$
D_s\colon P\longrightarrow J/J^2,\qquad
g\longmapsto (g\bmod J^2)-s(\bar g).
$$
Both differences $D_s(g)$ and $D_s(h)$ lie in the square-zero ideal $J/J^2$ of $P/J^2$, so their product vanishes. Expanding $D_s(gh)$ gives the Leibniz rule. This [[derivation|derivation]] induces the dashed map $\lambda_s$. For $g\in J$ we have $D_s(g)=[g]$, hence $\lambda_s\delta=\mathrm{id}$. Such a section exists if $P\to B$ itself has an $A$-algebra section or if $B$ is smooth over $A$.

**Freeness.** If a [[regular-sequence|regular sequence]] $f_1,\ldots,f_r$ generates $J$, its classes form a $B$-basis of $J/J^2$. In the positive characteristic example, $x^p$ is itself a regular sequence of length one. Thus freeness of the conormal module does not guarantee injectivity of $\delta$.

**Localization and base change.** Since $J/J^2\cong J\otimes_P B$, the conormal sheaf on an affine chart corresponds to the conormal module. For $f\in P$ we have
$$
(J/J^2)_f\cong J_f/J_f^2.
$$
Thus the conormal modules glue to $\mathcal C_{Z/X}$, with $i_*\mathcal C_{Z/X}\cong\mathcal J/\mathcal J^2$.

Now replace localization by an arbitrary ring map $P\to P'$ and put $J'=JP'$ and $B'=P'/J'$. Write $X=\operatorname{Spec}P$, $Z=\operatorname{Spec}B$, and use the same notation with primes for $P'$ and $B'$.

![The upper closed immersion is the pullback of the lower one. To compare conormal sheaves, first pull the sheaf on Z back along the left vertical map.](#fig-3)
*The immersion is pulled back along $g$ and its conormal sheaf along $h$.*

Since the image of $J$ generates $J'$, there is a surjection
$$
(J/J^2)\otimes_B B'\twoheadrightarrow J'/J'^2.
$$
If $P'$ is flat over $P$, then $J\otimes_P P'\cong J'$ and the surjection is an isomorphism. For $P=k[t]$, $J=(t)$ and $P'=k$ with $t\mapsto0$, pulling the origin back along itself gives the identity. The left side is then $k$ and the right side is zero.

## Connections

**Normal cone and normal bundle.** The conormal sheaf is the degree-one part of the [[associated-graded-algebra|associated graded algebra]]. Multiplication gives a surjection
$$
\operatorname{Sym}_{\mathcal O_Z}(\mathcal C_{Z/X})
\twoheadrightarrow\operatorname{gr}_{\mathcal J}\mathcal O_X.
$$
For a [[regular-closed-immersion|regular closed immersion]], in the Koszul sense, the conormal sheaf is finite locally free and the surjection is an isomorphism. Taking relative spectra identifies the [[normal-cone|normal cone]] with the total space of the [[normal-bundle|normal bundle]], whose sheaf of sections is $\mathcal C_{Z/X}^\vee$.

**The cotangent complex.** For $A\to P\twoheadrightarrow B=P/J$ there is a cofiber sequence of [[cotangent-complex|cotangent complexes]]
$$
\mathbb L_{P/A}\otimes_P^{\mathbf L} B
\longrightarrow\mathbb L_{B/A}
\longrightarrow\mathbb L_{B/P}.
$$
Here $\pi_1\mathbb L_{B/P}\cong J/J^2$. If $P$ is a polynomial $A$-algebra and $J$ is generated by a regular sequence, the following two-term complex in homological degrees $1,0$ represents $\mathbb L_{B/A}$.
$$
[J/J^2\xrightarrow{\delta}\Omega_{P/A}\otimes_P B].
$$
Hence $\pi_1\mathbb L_{B/A}\cong\ker\delta$. In the positive characteristic example this kernel is the whole conormal module.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[scale=1.0, >=Latex]
  \fill[teal!8, rounded corners=4pt] (-3.55,-0.55) rectangle (3.45,2.25);
  \node[font=\small, text=teal!65!black] at (-2.75,1.88) {$\mathbb{A}^2_{\mathbb R}$};


  % Parabola Z = V(y - x^2)
  \draw[teal!65!black, very thick, domain=-1.33:1.33, samples=65] plot (\x, {\x*\x});
  \node[left, font=\small, text=teal!65!black] at (-1.10,0.48) {$Z = V(y - x^2)$};
  % Tangency at x=0.7, slope 1.4. The red vector gives the normal direction.
  \draw[teal!65!black!85, dashed, thick] (0.20,-0.21) -- (1.44,1.526);
  \node[right, font=\scriptsize, text=teal!65!black] at (1.34,0.98) {$v-2au=0$};
  \node[right,font=\scriptsize] at (0.84,0.24) {$(a,a^2)$};
  \draw[->, red!62!black, very thick] (0.70,0.49) -- (-0.14,1.09);
  \node[above, font=\small, text=red!62!black] at (0.0,1.12) {$\nabla f=(-2a,1)$};
  \fill[red!62!black] (0.70,0.49) circle (2.2pt);
\end{tikzpicture}
```


```tikz fig-2
\begin{tikzcd}[column sep=2.5em, row sep=2.5em]
J \arrow[d,two heads,"q"'] \arrow[dr,"{g\mapsto dg\otimes1}"] & & &\\
J/J^2\arrow[r,"\delta",teal!65!black] & \Omega_{P/A}\otimes_P B \arrow[r,"\pi"]\arrow[l,bend left=31,dashed,"\lambda_s",red!65!black] & \Omega_{B/A} \arrow[r] & 0
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=3em,row sep=2.2em]
Z'\arrow[r,hook,"i'"]\arrow[d,"h"']\arrow[dr,phantom,"\lrcorner",very near start] & X'\arrow[d,"g"]\\
Z\arrow[r,hook,"i"'] & X
\end{tikzcd}
```

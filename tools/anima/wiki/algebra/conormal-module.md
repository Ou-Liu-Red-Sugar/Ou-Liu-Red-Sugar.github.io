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

设 $k$ 是域，令 $f=y-x^2$。在抛物线 $y=x^2$ 上，$f$ 和 $f^2$ 都为零。要看出它们的一阶变化有什么不同，可以在[[dual-numbers|对偶数环]] $k[\varepsilon]/(\varepsilon^2)$ 中，把点 $(a,a^2)$ 的第二个坐标改为 $a^2+\varepsilon$。这时
$$
f(a,a^2+\varepsilon)=\varepsilon,\qquad
f^2(a,a^2+\varepsilon)=0.
$$
新点仍满足方程 $f^2=0$，却不再满足 $f=0$。

现在把同样的计算用在一组多项式方程上。设这些多项式在 $k[x_1,\ldots,x_n]$ 中生成理想 $J$，并设 $a=(a_1,\ldots,a_n)$ 是方程组的一个解。对任意 $v\in k^n$，有
$$
\begin{aligned}
g\in J&\implies g(a+\varepsilon v)\in(\varepsilon),\\
h\in J^2&\implies h(a+\varepsilon v)=0.
\end{aligned}
$$
第一行用到了 $g(a)=0$。第二行则是因为两个 $\varepsilon$ 的倍数相乘就得到零。因此，$g\in J$ 在扰动后的点上取什么值，只取决于它在 $J/J^2$ 中的类。这个商模称为**余法模**。

## 定义

设 $P\twoheadrightarrow B=P/J$ 是交换环满同态。它的**余法模**是 $B$-模
$$
C_{B/P}=J/J^2.
$$
由于 $J$ 中任意两个元素的积都属于 $J^2$，$P$ 在 $J/J^2$ 上的作用经由 $B$ 分解。

对[[closed-immersion|闭浸入]] $i\colon Z\hookrightarrow X$，设 $\mathcal J$ 为定义 $Z$ 的理想层。$Z$ 上的**余法层**定义为 $\mathcal C_{Z/X}=i^*\mathcal J$。

## 例子

**抛物线.** 在 $P=k[x,y]$ 中取 $J=(f)$，其中 $f=y-x^2$，令 $B=P/J$。由于 $f$ 是非零因子，$cf\in(f^2)$ 当且仅当 $c\in(f)$。所以
$$
B\longrightarrow J/J^2,\qquad \bar c\longmapsto [cf]
$$
是同构，即 $[f]$ 构成余法模的一组基。

在引言中我们只改变了第二个坐标。若同时改变两个坐标，就得到
$$
f(a+\varepsilon u,a^2+\varepsilon v)=\varepsilon(v-2au).
$$
因此，扰动后的点仍在抛物线上，当且仅当 $v-2au=0$。这里 $v-2au$ 正是微分 $\mathrm{d}f=\mathrm{d}y-2x\,\mathrm{d}x$ 在点 $(a,a^2)$ 处作用于 $(u,v)$ 的值。也就是说，切向量恰好构成这个线性形式的核。

![抛物线上标出一点及该点的切线，红色箭头与切线垂直。](#fig-1)
*取 $k=\mathbb R$。虚线是抛物线在 $(a,a^2)$ 处的切线。在标准内积下，线性形式 $\mathrm{d}f$ 对应于梯度 $\nabla f=(-2a,1)$，红色箭头标出它的方向。*

**正特征下的微分.** 反过来，能从方程的微分恢复它在余法模中的类吗？设 $k$ 的特征为 $p>0$，取 $P=k[x]$，$J=(x^p)$。由于 $x^p$ 是非零因子，和前例一样，$[x^p]$ 构成余法模的一组基。然而
$$
\mathrm{d}(x^p)=px^{p-1}\mathrm{d}x=0.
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

**余法正合列.** 设 $P\twoheadrightarrow B=P/J$ 是 $A$-代数满射，记 $\mathrm{d}\colon P\to\Omega_{P/A}$ 为万有导子。若 $g,h\in J$，则 $\mathrm{d}(gh)=g\,\mathrm{d}h+h\,\mathrm{d}g$ 在 $\Omega_{P/A}\otimes_P B$ 中为零。可见，先取微分再把系数映入 $B$，结果只依赖于方程在 $J/J^2$ 中的类。这就给出了下图中的 $B$-线性映射 $\delta$。

![先将方程模去理想的平方，再沿余法映射取微分，等于先微分再将系数映入商环。下排是右正合列。](#fig-2)
*下排正合，$\pi(\mathrm{d}g\otimes 1)=\mathrm{d}\bar g$，其中 $\bar g$ 是 $g$ 在 $B$ 中的像。若 $P/J^2\to B$ 有 $A$-代数截面 $s$，就能构造虚线所示的左逆 $\lambda_s$。*

要看出下排为何正合，取任意 $B$-模 $M$。由 [[kahler-differentials|Kähler 微分]]的泛性质，给出 $B$-线性映射 $\varphi\colon\Omega_{P/A}\otimes_P B\to M$，相当于给出 $A$-导子 $D\colon P\to M$。此时
$$
(\varphi\delta)([g])=D(g)\qquad (g\in J).
$$
所以 $\varphi\delta=0$ 当且仅当 $D$ 在 $J$ 上为零，也就是 $D$ 经由 $B$ 分解。这样的导子恰好对应于从 $\Omega_{B/A}$ 到 $M$ 的 $B$-线性映射，故 $\pi$ 是 $\delta$ 的余核。

**分裂.** 正特征的例子说明 $\delta$ 未必是单射。那么，在什么条件下能构造图中的左逆？设 $P/J^2\to B$ 有 $A$-代数截面 $s$。定义
$$
D_s\colon P\longrightarrow J/J^2,\qquad
g\longmapsto (g\bmod J^2)-s(\bar g).
$$
把 $g\bmod J^2$ 写成 $s(\bar g)+D_s(g)$，对 $h$ 也这样写。两式相乘时，$D_s(g)D_s(h)=0$，因为 $J/J^2$ 是 $P/J^2$ 中平方为零的理想。减去 $s(\bar g\bar h)$，就得到
$$
D_s(gh)=\bar gD_s(h)+\bar hD_s(g).
$$
这个[[derivation|导子]]诱导图中的 $\lambda_s$。当 $g\in J$ 时，$D_s(g)=[g]$，所以 $\lambda_s\delta=\mathrm{id}$。

若 $P\to B$ 本身有 $A$-代数截面，与 $P\to P/J^2$ 复合就得到 $s$。若 $B$ 在 $A$ 上光滑，由无穷小提升性质，也能将 $\mathrm{id}_B$ 沿 $P/J^2\to B$ 提升为这样的截面。

**自由性.** 若 $J$ 由[[regular-sequence|正则序列]] $f_1,\ldots,f_r$ 生成，则它们的类构成 $J/J^2$ 的一组 $B$-基。正特征例中的 $x^p$ 就构成长为一的正则序列。可见即使余法模自由，$\delta$ 也未必是单射。

**局部化与基变换.** 由于 $J/J^2\cong J\otimes_P B$，仿射情形的余法层正对应于余法模。对 $f\in P$，有
$$
(J/J^2)_f\cong J_f/J_f^2.
$$
因此各张卡上的余法模粘合成 $\mathcal C_{Z/X}$，且 $i_*\mathcal C_{Z/X}\cong\mathcal J/\mathcal J^2$。

现在沿一般的环同态 $P\to P'$ 作基变换。令 $J'=JP'$，$B'=P'/J'$。下图中 $X=\operatorname{Spec}P$，$Z=\operatorname{Spec}B$，$X'$ 和 $Z'$ 则分别为 $P'$ 和 $B'$ 的谱。

![上方的闭浸入是下方的闭浸入沿右侧竖箭头的拉回。左侧竖箭头给出两个闭子概形之间的态射。](#fig-3)
*沿 $g$ 拉回闭浸入，沿 $h$ 拉回余法层。*

要比较两个闭浸入的余法层，先把它们放在同一个概形 $Z'$ 上。自然映射
$$
h^*\mathcal C_{Z/X}\longrightarrow \mathcal C_{Z'/X'}
$$
是满射。事实上，它对应于以下模同态，其中 $j'$ 表示 $j\in J$ 在 $J'$ 中的像。
$$
(J/J^2)\otimes_B B'\longrightarrow J'/J'^2,\quad
[j]\otimes b'\longmapsto b'[j'].
$$
由于 $J$ 的像生成 $J'$，这个映射是满射。若 $P'$ 在 $P$ 上平坦，则 $J\otimes_P P'\cong J'$。两边在 $P'$ 上与 $B'$ 作张量积，就得到余法模的同构。

平坦性在这里起什么作用？取 $P=k[t]$，$J=(t)$，$P'=k$，令 $t$ 映到零。将原点的闭浸入沿自身拉回，得到原点上的恒等态射。此时 $J'=0$，上述比较映射为 $k\to0$。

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
其中 $\pi_1\mathbb L_{B/P}\cong J/J^2$。若 $P$ 是多项式 $A$-代数，则 $\mathbb L_{P/A}\simeq\Omega_{P/A}[0]$。若 $J$ 还由正则序列生成，则 $\mathbb L_{B/P}\simeq(J/J^2)[1]$。此时连接映射由 $\delta$ 给出，因而 $\mathbb L_{B/A}$ 可用同调次数为 $1,0$ 的两项复形表示。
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

Now let a system of polynomial equations generate an ideal $J$ in $k[x_1,\ldots,x_n]$, and let $a=(a_1,\ldots,a_n)$ be a solution. For any $v\in k^n$ we have
$$
\begin{aligned}
g\in J&\implies g(a+\varepsilon v)\in(\varepsilon),\\
h\in J^2&\implies h(a+\varepsilon v)=0.
\end{aligned}
$$
The first assertion follows from $g(a)=0$. The second follows because the product of two multiples of $\varepsilon$ vanishes. Thus the value of $g\in J$ at the perturbed point depends only on its class in $J/J^2$. This quotient is the **conormal module**.

## Definition

Let $P\twoheadrightarrow B=P/J$ be a surjection of commutative rings. Its **conormal module** is the $B$-module
$$
C_{B/P}=J/J^2.
$$
The action of $P$ factors through $B$ because all products of two elements of $J$ lie in $J^2$.

For a [[closed-immersion|closed immersion]] $i\colon Z\hookrightarrow X$ with ideal sheaf $\mathcal J$, the **conormal sheaf** on $Z$ is $\mathcal C_{Z/X}=i^*\mathcal J$.

## Examples

**A parabola.** Take $P=k[x,y]$, $J=(f)$ with $f=y-x^2$, and $B=P/J$. Since $f$ is a nonzerodivisor, $cf\in(f^2)$ if and only if $c\in(f)$. Thus the map
$$
B\longrightarrow J/J^2,\qquad \bar c\longmapsto [cf]
$$
is an isomorphism, so $[f]$ is a basis of the conormal module.

We started by varying just the second coordinate. Varying both coordinates gives
$$
f(a+\varepsilon u,a^2+\varepsilon v)=\varepsilon(v-2au).
$$
The perturbed point lies on the parabola precisely when $v-2au=0$. In other words, the differential $\mathrm{d}f=\mathrm{d}y-2x\,\mathrm{d}x$ at $(a,a^2)$ vanishes on $(u,v)$ exactly when $(u,v)$ is tangent to the parabola.

![A point on the parabola and its tangent line. The red arrow is perpendicular to the tangent.](#fig-1)
*Over $\mathbb R$, the dashed line is tangent to the parabola at $(a,a^2)$. The standard inner product identifies the covector $\mathrm{d}f$ at this point with the gradient $\nabla f=(-2a,1)$, whose direction is shown in red.*

**Differentiation in positive characteristic.** Can we recover the class of an equation in the conormal module from its differential? Let $k$ have characteristic $p>0$, and take $P=k[x]$, $J=(x^p)$. Cancelling the nonzerodivisor $x^p$ as above shows that $[x^p]$ is a basis of the conormal module, yet
$$
\mathrm{d}(x^p)=px^{p-1}\mathrm{d}x=0.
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

**The conormal sequence.** Let $P\to B=P/J$ be a surjection of $A$-algebras and $\mathrm{d}$ the universal derivation of $P$ over $A$. If $g,h\in J$, the differential $\mathrm{d}(gh)=g\,\mathrm{d}h+h\,\mathrm{d}g$ vanishes in $\Omega_{P/A}\otimes_P B$. After reducing coefficients modulo $J$, the differential of $g\in J$ depends only on its class in $J/J^2$. This gives the $B$-linear map $\delta$ below.

![Differentiating a representative and reducing the coefficients factors through the conormal module. The bottom row is right exact.](#fig-2)
*The bottom row is exact, with $\pi(\mathrm{d}g\otimes 1)=\mathrm{d}\bar g$, where $\bar g$ denotes the image of $g$ in $B$. If $P/J^2\to B$ admits an $A$-algebra section $s$, we can construct the dashed left inverse $\lambda_s$.*

To see why the bottom row is exact, let $M$ be any $B$-module. By the universal property of [[kahler-differentials|Kähler differentials]], a $B$-linear map $\varphi\colon\Omega_{P/A}\otimes_P B\to M$ corresponds to an $A$-derivation $D\colon P\to M$, with
$$
(\varphi\delta)([g])=D(g)\qquad(g\in J).
$$
Thus $\varphi\delta=0$ if and only if $D$ vanishes on $J$, or equivalently, factors through $B$. Such derivations correspond to $B$-linear maps from $\Omega_{B/A}$ to $M$, so $\pi$ is the cokernel of $\delta$.

**Splitting.** The example in positive characteristic shows that $\delta$ need not be injective. When can we construct the dashed left inverse? Suppose $P/J^2\to B$ has an $A$-algebra section $s$. Define
$$
D_s\colon P\longrightarrow J/J^2,\qquad
g\longmapsto (g\bmod J^2)-s(\bar g).
$$
Write $g\bmod J^2=s(\bar g)+D_s(g)$ and do the same for $h$. When we multiply the two expressions, $D_s(g)D_s(h)$ vanishes since the ideal $J/J^2$ of $P/J^2$ has square zero. Subtracting $s(\bar g\bar h)$ gives
$$
D_s(gh)=\bar gD_s(h)+\bar hD_s(g).
$$
This [[derivation|derivation]] induces $\lambda_s$ in the diagram. For $g\in J$ we have $D_s(g)=[g]$, hence $\lambda_s\delta=\mathrm{id}$.

Composing an $A$-algebra section of $P\to B$ with $P\to P/J^2$ gives such a section $s$. If $B$ is smooth over $A$, the infinitesimal lifting property gives $s$ by lifting $\mathrm{id}_B$ through $P/J^2\to B$.

**Freeness.** If a [[regular-sequence|regular sequence]] $f_1,\ldots,f_r$ generates $J$, its classes form a $B$-basis of $J/J^2$. In the positive characteristic example, $x^p$ is itself a regular sequence of length one. Thus freeness of the conormal module does not guarantee injectivity of $\delta$.

**Localization and base change.** Since $J/J^2\cong J\otimes_P B$, the conormal sheaf on an affine chart corresponds to the conormal module. For $f\in P$ we have
$$
(J/J^2)_f\cong J_f/J_f^2.
$$
Thus the conormal modules glue to $\mathcal C_{Z/X}$, with $i_*\mathcal C_{Z/X}\cong\mathcal J/\mathcal J^2$.

Now replace localization by an arbitrary ring map $P\to P'$ and put $J'=JP'$ and $B'=P'/J'$. Write $X=\operatorname{Spec}P$, $Z=\operatorname{Spec}B$, and use the same notation with primes for $P'$ and $B'$.

![The upper closed immersion is the pullback of the lower one. To compare conormal sheaves, first pull the sheaf on Z back along the left vertical map.](#fig-3)
*The immersion is pulled back along $g$ and its conormal sheaf along $h$.*

To compare the conormal sheaves, pull the one on $Z$ back to $Z'$. The natural map
$$
h^*\mathcal C_{Z/X}\longrightarrow \mathcal C_{Z'/X'}
$$
is surjective. Indeed, it corresponds to the following map of modules, where $j'$ denotes the image of $j\in J$ in $J'$.
$$
(J/J^2)\otimes_B B'\longrightarrow J'/J'^2,\quad
[j]\otimes b'\longmapsto b'[j'].
$$
This map is surjective because the image of $J$ generates $J'$. If $P'$ is flat over $P$, we have $J\otimes_P P'\cong J'$. Tensoring with $B'$ over $P'$ shows that the comparison map is then an isomorphism.

Without flatness, the map need not be an isomorphism. Take $P=k[t]$, $J=(t)$ and $P'=k$ with $t\mapsto0$. Pulling the closed immersion of the origin back along itself gives the identity on the origin. Here $J'=0$, so the comparison map is $k\to0$.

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
Here $\pi_1\mathbb L_{B/P}\cong J/J^2$. If $P$ is a polynomial $A$-algebra, then $\mathbb L_{P/A}\simeq\Omega_{P/A}[0]$. If in addition a regular sequence generates $J$, then $\mathbb L_{B/P}\simeq(J/J^2)[1]$. The connecting map is given by $\delta$, so the following two-term complex in homological degrees $1,0$ represents $\mathbb L_{B/A}$.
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
  \node[right, font=\scriptsize, text=teal!65!black] at (1.34,0.98) {$y=2ax-a^2$};
  \node[right,font=\scriptsize] at (0.84,0.24) {$(a,a^2)$};
  \draw[->, red!62!black, very thick] (0.70,0.49) -- (-0.14,1.09);
  \node[above, font=\small, text=red!62!black] at (0.0,1.12) {$\nabla f=(-2a,1)$};
  \fill[red!62!black] (0.70,0.49) circle (2.2pt);
\end{tikzpicture}
```


```tikz fig-2
\begin{tikzcd}[column sep=1.7em, row sep=2.3em]
J \arrow[d,two heads,"q"'] \arrow[dr,"{g\mapsto \mathrm{d}g\otimes1}"] & & &\\
J/J^2\arrow[r,"\delta",teal!65!black] & \Omega_{P/A}\otimes_P B \arrow[r,"\pi"]\arrow[l,bend left=31,dashed,"\lambda_s",red!65!black] & \Omega_{B/A} \arrow[r] & 0
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=3em,row sep=2.2em]
Z'\arrow[r,hook,"i'"]\arrow[d,"h"']\arrow[dr,phantom,"\lrcorner",very near start] & X'\arrow[d,"g"]\\
Z\arrow[r,hook,"i"'] & X
\end{tikzcd}
```

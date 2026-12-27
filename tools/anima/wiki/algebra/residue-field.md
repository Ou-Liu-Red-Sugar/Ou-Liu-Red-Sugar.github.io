+++
order = 1
catalog_order = 342
related = ["prime-ideal", "closed-point", "generic-point", "ring-localization", "scheme-fiber", "nisnevich-cover"]
tags = ["GPED", "GRNN"]
use_order = { GRNN = 36 }
keywords = ["剩余域扩张", "residue field extension", "域值点", "field-valued point"]

[[references]]
author = "The Stacks Project Authors"
title = "Points of schemes"
url = "https://stacks.math.columbia.edu/tag/01J5"
lang = "en"
locators = [{ locator = "Section 26.13" }]

[[references]]
author = "The Stacks Project Authors"
title = "Base change in algebraic geometry"
url = "https://stacks.math.columbia.edu/tag/01JW"
lang = "en"
locators = [{ locator = "Definition 26.18.4 and Lemma 26.18.5" }]

[[references]]
author = "The Stacks Project Authors"
title = "Hilbert Nullstellensatz"
url = "https://stacks.math.columbia.edu/tag/00FS"
lang = "en"
locators = [{ locator = "Theorem 10.34.1" }]
+++

# 剩余域

在概形上，正则函数在点 $x$ 处的值属于 $x$ 处的**剩余域**。为什么把函数的值和“剩余”联系起来？

先看实[[affine-line|仿射直线]]。给定实数 $a$，把多项式 $f(t)\in\mathbb R[t]$ 除以 $t-a$，余数是常数。代入 $t=a$ 就知道这个余数是 $f(a)$。于是
$$
f(t)=(t-a)q(t)+f(a).
$$
换句话说，在商环 $\mathbb R[t]/(t-a)$ 中，$f(t)$ 和常数 $f(a)$ 代表同一个剩余类。这个商环同构于 $\mathbb R$，极大理想 $(t-a)$ 就是实数 $a$ 对应的[[closed-point|闭点]]。

二次多项式 $t^2+1$ 在 $\mathbb R$ 上不可约，因而 $(t^2+1)$ 也是极大理想，给出另一个闭点 $x$。虽然 $t^2+1$ 没有实根可供代入，我们仍可以用它作除数。这次余数形如 $b+ct$。记 $t$ 的剩余类为 $\tau$，则
$$
f(x)=b+c\tau\in\mathbb R[t]/(t^2+1).
$$
这个商环就是 $x$ 处的剩余域。

在一般概形上，正则函数只要在 $x$ 的某个邻域上有定义，就可以在 $x$ 处取值。若两个函数在 $x$ 的某个邻域上相等，就说它们在 $x$ 处有相同的芽。这时它们的取值自然相同。

反过来，不同的芽也可能给出相同的值。例如在实仿射直线上，$t$ 和常数 $a$ 在 $a$ 处取值相同，差 $t-a$ 却只在这一点为零，因而它们在 $a$ 处的芽不同。

正则函数在同一点的芽组成[[local-ring|局部环]]。在上例中，$t-a$ 的芽生成了这个局部环的极大理想。一般地，两个芽在这一点取值相同，当且仅当它们的差属于极大理想。因此要从芽得到函数值，只须模去这个理想。

## 定义

设 $R$ 是交换局部环，$\mathfrak m$ 是它的极大理想。商环 $R/\mathfrak m$ 是域，称为 $R$ 的**剩余域**。

对概形 $X$ 的一点 $x$，取 $x$ 处的局部环 $\mathcal O_{X,x}$，记其极大理想为 $\mathfrak m_x$。点 $x$ 处的**剩余域**是
$$
\kappa(x)=\mathcal O_{X,x}/\mathfrak m_x.
$$
若正则函数 $f$ 在 $x$ 附近有定义，把它的芽 $f_x$ 映到剩余域中，就得到 $f$ 在 $x$ 处的值
$$
\operatorname{ev}_x(f)=f(x)=f_x\bmod\mathfrak m_x.
$$

## 等价刻画

取含 $x$ 的仿射开集 $\operatorname{Spec}A$，设 $x$ 对应于[[prime-ideal|素理想]] $\mathfrak p$。记 $S=A\setminus\mathfrak p$。以 $S$ 中的元素作分母，对 $A$ 作[[ring-localization|局部化]]，就得到 $\mathcal O_{X,x}\cong A_{\mathfrak p}$。再模去极大理想 $\mathfrak p A_{\mathfrak p}$，便得到剩余域 $\kappa(x)$，也记作 $\kappa(\mathfrak p)$。这两步还可以交换次序。

![从 A 出发，向下作局部化，向右取商。两条路径都到达剩余域。](#fig-residue)
*沿左边先作局部化，沿上边先取商。记 $\bar a$ 为 $a\in A$ 在 $A/\mathfrak p$ 中的像。两条路径都把 $a$ 送到 $\bar a/1$。*

先取商时，$S$ 的像恰是整环 $A/\mathfrak p$ 的全体非零元。把它们都用作分母就得到分式域。由于局部化与取商交换，有
$$
\begin{aligned}
\kappa(x)&=A_{\mathfrak p}/\mathfrak p A_{\mathfrak p}\\
&\cong\operatorname{Frac}(A/\mathfrak p).
\end{aligned}
$$
这个同构把 $a/s$ 的剩余类送到 $\bar a/\bar s$，其中 $s\notin\mathfrak p$ 保证了 $\bar s\ne 0$。沿上边先取商，还能看出取值同态 $\operatorname{ev}_x\colon A\to\kappa(x)$ 的核是 $\mathfrak p$。若 $\mathfrak p$ 极大，$A/\mathfrak p$ 本身就是域，无须再添分母。

## 例子

**同一闭点上方的两个复值点.** 回到实仿射直线上的闭点 $x=(t^2+1)$。记 $\tau$ 为 $t$ 在 $\kappa(x)=\mathbb R[t]/(t^2+1)$ 中的剩余类。由 $\tau^2=-1$ 得
$$
\operatorname{ev}_x(t^3+2t)=\tau^3+2\tau=\tau.
$$

要把这个值写成复数，还得选定 $\mathbb R$-代数嵌入 $\kappa(x)\hookrightarrow\mathbb C$。由于 $\tau^2=-1$，$\tau$ 的像只能是 $i$ 或 $-i$。将商映射与这两种嵌入分别复合，就得到两个 $\mathbb R$-代数同态 $\mathbb R[t]\to\mathbb C$，也就是实仿射直线上的两个复值点。

![从实多项式环取商后，沿两种嵌入分别把 t 的剩余类送到 i 和负 i。](#fig-complex)
*上、下两条路径分别把 $f$ 送到 $f(i)$ 和 $f(-i)$。由于两个嵌入都是单射，这两个复合的核同为 $(t^2+1)$。*

**算术曲面上的点.** 在 $\operatorname{Spec}\mathbb Z[t]$ 上，[[generic-point|泛点]] $(0)$ 的剩余域是 $\mathbb Z[t]$ 的分式域 $\mathbb Q(t)$。再看方程 $t^2+1=0$ 定义的闭子概形 $V(t^2+1)$。它在素数 $3$ 和 $5$ 上方分别有哪些闭点？

模 $3$ 时，$t^2+1$ 不可约，故
$$
\mathbb Z[t]/(3,t^2+1)\cong\mathbb F_9.
$$
在 $3$ 上方，这个方程只给出一个闭点 $(3,t^2+1)$，剩余域为 $\mathbb F_9$。模 $5$ 时，$t^2+1=(t-2)(t+2)$。由中国剩余定理，
$$
\mathbb Z[t]/(5,t^2+1)\cong\mathbb F_5\times\mathbb F_5.
$$
在 $5$ 上方，整个纤维的坐标环是两个域的积。两个因子分别对应闭点 $(5,t-2)$ 和 $(5,t+2)$，各点的剩余域都是 $\mathbb F_5$。

## 性质

**域值点.** 在实仿射直线的例子里，先在 $x$ 处取值，再把剩余域嵌入 $\mathbb C$，就得到了那两个复值点。一般地，设 $K$ 是域。仿射概形 $\operatorname{Spec}A$ 的 $K$-值点由环同态 $\varphi\colon A\to K$ 给出。记 $\mathfrak p=\ker\varphi$，设 $x$ 是相应的点。要把 $\varphi$ 也写成这样的复合，就要找出从 $\kappa(x)$ 到 $K$ 的嵌入。

由于 $\ker\varphi=\mathfrak p$，$\varphi$ 诱导嵌入 $A/\mathfrak p\hookrightarrow K$。又因为 $\mathfrak p$ 外的元素在 $K$ 中的像都可逆，$\varphi$ 还诱导同态 $A_{\mathfrak p}\to K$。

![先取商再取分式域与先局部化再取商给出同一剩余域。两条通往 K 的实线确定虚线所示的嵌入。](#fig-1)
*左上方块中的 $q$ 是商映射，$\iota$ 是局部化映射。两条弧线所示的同态都从 $\varphi$ 得来，虚线表示所求的域嵌入。*

从 $A$ 出发，先取商再沿上方的弧线，或先作局部化再沿下方的弧线，得到的都是 $\varphi$。左上方块是[[pushout|推出]]，因而有唯一的域嵌入 $\bar\varphi\colon\kappa(x)\hookrightarrow K$ 使图交换。用分式来写，就是
$$
\bar\varphi\left(\frac{\bar a}{\bar s}\right)=\frac{\varphi(a)}{\varphi(s)}\qquad(s\notin\mathfrak p).
$$
反过来，先在 $x$ 处取值，再与任意嵌入 $\kappa(x)\hookrightarrow K$ 复合，都得到核为 $\mathfrak p$ 的同态。

若把域 $K$ 换成一般交换环，非零元未必可逆。例如，$\mathbb Z$ 的恒等同态的核是 $(0)$，却不能经由 $\kappa((0))=\mathbb Q$ 分解，因为 $2$ 在 $\mathbb Z$ 中没有逆元。

**从仿射开集到概形.** 设 $x$ 是概形 $X$ 的一点。局部环到剩余域的商映射给出典范态射 $\iota_x\colon\operatorname{Spec}\kappa(x)\to X$。若 $K$-值点 $p\colon\operatorname{Spec}K\to X$ 的像是 $x$，则 $p$ 在茎上诱导局部同态 $\mathcal O_{X,x}\to K$，其核恰是 $\mathfrak m_x$。因此 $p$ 确定了唯一的域嵌入 $\alpha\colon\kappa(x)\hookrightarrow K$。取谱后，态射的方向反过来。

![从 Spec K 到 X 的域值点经由 Spec κ(x) 唯一分解。](#fig-spec)
*虚线由 $\alpha$ 诱导。给定 $x$ 和嵌入 $\alpha$，沿两条斜边复合就得到域值点 $p$。*

**闭点判别法.** 若 $X$ 在域 $k$ 上局部有限型，则 $x$ 为闭点当且仅当 $[\kappa(x):k]<\infty$。

取 $X$ 的仿射开覆盖，使每一片 $\operatorname{Spec}A$ 的坐标环 $A$ 都是有限生成的 $k$-代数。$\{x\}$ 是否闭可以逐片检验。不含 $x$ 的片与 $\{x\}$ 的交为空。对每个含 $x$ 的片，记 $x$ 对应的素理想为 $\mathfrak p$。

若 $x$ 是闭点，$\mathfrak p$ 就是极大理想。此时 $\kappa(x)=A/\mathfrak p$ 既是域，又是有限生成的 $k$-代数，故由 Zariski 引理可知它是 $k$ 的有限扩张。

反过来，若 $[\kappa(x):k]<\infty$，则对每个含 $x$ 的片，子代数 $A/\mathfrak p\subseteq\kappa(x)$ 都是有限维整环。乘以非零元是单射，因而是满射，所以每个非零元都有逆。于是 $A/\mathfrak p$ 是域，$x$ 在每个含它的片中都是闭点，故在 $X$ 中也是闭点。

从闭点推出剩余域是有限扩张时，局部有限型的假设不能省去。例如 $\operatorname{Spec}k(t)$ 的唯一一点是闭点，它的剩余域 $k(t)$ 却是 $k$ 的超越扩张。

**在纤维上取有理点.** 给定概形态射 $f\colon Y\to X$ 和点 $x\in X$，沿典范态射 $\iota_x\colon\operatorname{Spec}\kappa(x)\to X$ 作[[pullback-category|拉回]]，就得到 $x$ 处的[[scheme-fiber|概形纤维]] $Y_x$。要把 $\iota_x$ 提升到 $Y$，就是要找 $\tilde y\colon\operatorname{Spec}\kappa(x)\to Y$ 使 $f\circ\tilde y=\iota_x$。

![右下方是沿剩余域点拉回 Y 的方块。给定到 Y 的提升，就有唯一的截面与 j 复合后等于这个提升。](#fig-2)
*右下方块定义纤维 $Y_x$。给定提升 $\tilde y$ 后，虚线表示唯一满足 $f_x\circ s=\mathrm{id}$ 和 $j\circ s=\tilde y$ 的态射 $s$。*

由拉回的泛性质，提升 $\tilde y$ 与投影 $f_x\colon Y_x\to\operatorname{Spec}\kappa(x)$ 的截面 $s$ 一一对应。这样的截面就是 $Y_x$ 的 $\kappa(x)$-有理点。由截面 $s$ 可得原来的提升 $j\circ s$。

设 $y$ 是提升 $\tilde y$ 的像。态射 $f$ 诱导自然映射 $i$，提升 $\tilde y$ 给出反向的域嵌入 $r$。由 $f\circ\tilde y=\iota_x$ 可知
$$
\begin{gathered}
\kappa(x)\xrightarrow{i}\kappa(y)\xrightarrow{r}\kappa(x),\\
r\circ i=\mathrm{id}_{\kappa(x)}.
\end{gathered}
$$
于是 $r$ 也是满射，故 $i$ 与 $r$ 互逆。反过来，若 $x$ 上方的点 $y$ 使自然映射 $i$ 成为同构，$i^{-1}$ 就给出像为 $y$ 的唯一提升。因此 $Y_x$ 的 $\kappa(x)$-有理点与这样的点 $y$ 一一对应。

## 关联

**Nisnevich 覆盖.** 设 $(f_i\colon U_i\to X)_{i\in I}$ 是平展态射族。若对每个 $x\in X$，都能找到某个 $U_i$ 上的点 $u$，使 $f_i(u)=x$ 且自然映射 $\kappa(x)\to\kappa(u)$ 是同构，就称这族态射为 [[nisnevich-cover|Nisnevich 覆盖]]。换用点函子的语言，这恰好要求对每个域 $K$，映射
$$
\coprod_{i\in I}U_i(K)\longrightarrow X(K)
$$
都是满射。若在基概形 $S$ 上讨论，则 $\operatorname{Spec}K$ 带有给定的 $S$-结构，所有态射都取为 $S$-态射。

事实上，给定像为 $x$ 的 $K$-值点 $p$，先把 $\iota_x$ 提升到某个 $U_i$。再将分解 $p$ 所得的态射 $\operatorname{Spec}K\to\operatorname{Spec}\kappa(x)$ 与这个提升复合，就得到 $p$ 的提升。反过来，对每个 $x$ 取 $K=\kappa(x)$，由满射条件就能提升 $\iota_x$，而提升的像就是所求的 $u$。

## 补充

### 怎样从纤维的坐标环看出哪些点是有理点？

**计算纤维的坐标环.** 设 $\varphi\colon A\to B$ 是环同态，$\mathfrak p$ 是 $A$ 的素理想。要计算 $\operatorname{Spec}B\to\operatorname{Spec}A$ 在 $\mathfrak p$ 处的纤维，记 $S=A\setminus\mathfrak p$，用 $S^{-1}B$ 表示 $B$ 对 $\varphi(S)$ 的局部化。由于局部化与取商交换，纤维的坐标环为
$$
\begin{aligned}
F&=B\otimes_A\kappa(\mathfrak p)\\
&\cong S^{-1}B/\mathfrak p S^{-1}B.
\end{aligned}
$$
局部化要求 $B$ 的素理想 $\mathfrak q$ 与 $\varphi(S)$ 不相交，取商则要求 $\mathfrak q$ 包含 $\varphi(\mathfrak p)$。这两个条件合起来，恰好是说 $\varphi^{-1}(\mathfrak q)=\mathfrak p$。因此 $\operatorname{Spec}F$ 的点与这样的素理想 $\mathfrak q$ 一一对应。局部化时，$\varphi(S)$ 在 $B/\mathfrak q$ 中的像都非零，因而分式域不变。相应的点在纤维中的剩余域仍为 $\kappa(\mathfrak q)$。

**有理点的判别.** 纤维的 $\kappa(\mathfrak p)$-有理点给出 $\kappa(\mathfrak p)$-代数同态 $s\colon F\to\kappa(\mathfrak p)$。设 $\mathfrak q$ 是 $\ker s$ 在 $B$ 中的原像，记 $\varphi$ 诱导的剩余域同态为 $i$。由于 $s$ 在底域上是恒等映射，它诱导的域同态 $\bar s$ 满足
$$
\begin{gathered}
\kappa(\mathfrak p)\xrightarrow{i}\kappa(\mathfrak q)\xrightarrow{\bar s}\kappa(\mathfrak p),\\
\bar s\circ i=\mathrm{id}_{\kappa(\mathfrak p)}.
\end{gathered}
$$
因此 $\bar s$ 是满射，又因它是域同态，必为单射。于是 $i$ 是同构。反过来，若 $i$ 是同构，则复合 $F\to\kappa(\mathfrak q)\xrightarrow{i^{-1}}\kappa(\mathfrak p)$ 给出对应的有理点。

**二次平展覆盖的两个纤维.** 取 $A=\mathbb Q[t,t^{-1}]$，令 $B=A[u]/(u^2-t)$。作为 $A$-模，$B$ 以 $1,u$ 为基。又因为 $u^2=t$ 可逆，导数 $2u$ 也可逆。于是 $\operatorname{Spec}B\to\operatorname{Spec}A$ 是二次有限平展覆盖。对 $a\in\mathbb Q^\times$，记 $F_a=B\otimes_A\kappa((t-a))$。分别取 $a=2$ 和 $a=4$，得到
$$
\begin{aligned}
F_2&\cong\mathbb Q[u]/(u^2-2)\\
&\cong\mathbb Q(\sqrt 2),\\
F_4&\cong\mathbb Q[u]/(u^2-4)\\
&\cong\mathbb Q\times\mathbb Q.
\end{aligned}
$$

![在 t 等于 2 的纤维中，两个共轭根对应同一个闭点。在 t 等于 4 的纤维中，两个有理根各对应一个闭点。](#fig-3)
*圆点表示 $\overline{\mathbb Q}$ 中的根，每个框对应原纤维的一个闭点。框上方标出这个闭点的剩余域。*

在 $t=2$ 上方，两个共轭根 $\pm\sqrt 2$ 给出 $\mathbb Q(\sqrt 2)$ 到 $\overline{\mathbb Q}$ 的两种嵌入。和实仿射直线上的两个复值点一样，它们对应同一个闭点。这个点的剩余域是 $\mathbb Q$ 的二次扩张，因而纤维没有 $\mathbb Q$-有理点。

在 $t=4$ 上方，分别代入 $u=2$ 和 $u=-2$，所得同态的核是 $(u-2)$ 和 $(u+2)$。这次有两个闭点，剩余域都是 $\mathbb Q$，所以两者都是 $\mathbb Q$-有理点。

## 书中用法

### GRNN

设 $U\to X$ 是平展态射，$x\in X$。若典范态射 $\iota_x\colon\operatorname{Spec}\kappa(x)\to X$ 有到 $U$ 的提升，记这个提升的像为 $u$。态射 $U\to X$ 和提升分别诱导域同态 $i$ 和 $s$。由于提升与 $U\to X$ 的复合就是 $\iota_x$，有
$$
\begin{gathered}
\kappa(x)\xrightarrow{i}\kappa(u)\xrightarrow{s}\kappa(x),\\
s\circ i=\mathrm{id}_{\kappa(x)}.
\end{gathered}
$$
因此 $s$ 是满射，又因它是域同态，必为单射。于是 $s$ 和 $i$ 互逆。

# residue field

The **residue field** at a point $x$ of a scheme is the field in which regular functions take their values at $x$. What does this have to do with residues?

On the real [[affine-line]], divide a polynomial $f(t)\in\mathbb R[t]$ by $t-a$ for $a\in\mathbb R$. The remainder is constant. Substituting $t=a$ shows that it equals $f(a)$, so
$$
f(t)=(t-a)q(t)+f(a).
$$
In the quotient ring $\mathbb R[t]/(t-a)$, the polynomial $f$ and the constant $f(a)$ represent the same residue class. The quotient is isomorphic to $\mathbb R$, and the maximal ideal $(t-a)$ is the [[closed-point]] corresponding to $a$.

The quadratic $t^2+1$ is irreducible over $\mathbb R$, so $(t^2+1)$ is also maximal and defines another closed point $x$. There is no real root to substitute, but we can still divide by $t^2+1$. This time the remainder has the form $b+ct$. Writing $\tau$ for the class of $t$, we obtain
$$
f(x)=b+c\tau\in\mathbb R[t]/(t^2+1).
$$
This quotient is the residue field at $x$.

On a general scheme, a regular function need only be defined near $x$ to have a value there. Two functions have the same germ at $x$ if they agree on some neighborhood of $x$. They then have the same value at $x$.

Different germs can also give the same value. On the real affine line, $t$ and the constant $a$ agree at $a$, but their difference $t-a$ vanishes nowhere else. Their germs at $a$ are therefore distinct.

The germs of regular functions at a point form a [[local-ring]]. In this example the germ of $t-a$ generates its maximal ideal. In general, two germs give the same value precisely when their difference belongs to the maximal ideal. To get the value of a function, we therefore reduce its germ modulo this ideal.

## Definition

For a commutative local ring $R$ with maximal ideal $\mathfrak m$, the field $R/\mathfrak m$ is the **residue field** of $R$.

At a point $x$ of a scheme $X$, take $R=\mathcal O_{X,x}$ and let $\mathfrak m_x$ be its maximal ideal. The **residue field** at $x$ is
$$
\kappa(x)=\mathcal O_{X,x}/\mathfrak m_x.
$$
For a regular function $f$ defined near $x$, the value of $f$ at $x$ is the image of its germ $f_x$ in this field,
$$
\operatorname{ev}_x(f)=f(x)=f_x\bmod\mathfrak m_x.
$$

## Equivalent characterizations

Choose an affine open $\operatorname{Spec}A$ containing $x$ and let $\mathfrak p$ be the corresponding [[prime-ideal]]. Set $S=A\setminus\mathfrak p$. The [[ring-localization|localization]] of $A$ at $S$ gives the local ring $\mathcal O_{X,x}\cong A_{\mathfrak p}$. Taking the quotient by its maximal ideal $\mathfrak p A_{\mathfrak p}$ gives $\kappa(x)$, also written $\kappa(\mathfrak p)$. We can reverse the order of these two steps.

![The vertical maps localize, the horizontal maps take quotients, and both paths lead to the residue field.](#fig-residue)
*Going down first localizes $A$, while going right first takes the quotient. Both paths take $a\in A$ to $\bar a/1$, where $\bar a$ denotes the image of $a$ in $A/\mathfrak p$.*

If we take the quotient first, the images of $S$ are exactly the nonzero elements of the domain $A/\mathfrak p$. Using all of them as denominators gives its fraction field. Since localization commutes with taking quotients,
$$
\begin{aligned}
\kappa(x)&=A_{\mathfrak p}/\mathfrak p A_{\mathfrak p}\\
&\cong\operatorname{Frac}(A/\mathfrak p).
\end{aligned}
$$
The isomorphism sends the class of $a/s$ to $\bar a/\bar s$, with $\bar s\ne0$ because $s\notin\mathfrak p$. The path through $A/\mathfrak p$ shows that evaluation $\operatorname{ev}_x\colon A\to\kappa(x)$ has kernel $\mathfrak p$. When $\mathfrak p$ is maximal, the quotient is already a field.

## Examples

**Two complex points over one closed point.** At the closed point $x=(t^2+1)$ of the real affine line, write $\tau$ for the class of $t$ in $\kappa(x)=\mathbb R[t]/(t^2+1)$. Since $\tau^2=-1$, we have
$$
\operatorname{ev}_x(t^3+2t)=\tau^3+2\tau=\tau.
$$

To express this value as a complex number, we need to choose an $\mathbb R$-algebra embedding $\kappa(x)\hookrightarrow\mathbb C$. Since $\tau^2=-1$, we can send $\tau$ to either $i$ or $-i$, and these are the only choices. Composing the quotient map with the two embeddings gives two $\mathbb R$-algebra maps $\mathbb R[t]\to\mathbb C$, or equivalently, two complex points of the real affine line.

![After passage to the quotient, the two embeddings send the class of t to i and to minus i.](#fig-complex)
*The upper and lower paths send $f$ to $f(i)$ and $f(-i)$, respectively. Since both embeddings are injective, the two composites have the same kernel $(t^2+1)$.*

**Points on an arithmetic surface.** The [[generic-point]] $(0)$ of $\operatorname{Spec}\mathbb Z[t]$ has residue field $\mathbb Q(t)$, the fraction field of $\mathbb Z[t]$. Consider the closed subscheme $V(t^2+1)$ defined by $t^2+1=0$. Which closed points lie above $3$ and $5$?

Modulo $3$ the polynomial $t^2+1$ is irreducible. The quotient
$$
\mathbb Z[t]/(3,t^2+1)\cong\mathbb F_9
$$
gives one closed point $(3,t^2+1)$ with residue field $\mathbb F_9$. Modulo $5$ we have $t^2+1=(t-2)(t+2)$, so the Chinese remainder theorem gives
$$
\mathbb Z[t]/(5,t^2+1)\cong\mathbb F_5\times\mathbb F_5.
$$
This product is the coordinate ring of the entire fiber over $5$. The two factors correspond to the closed points $(5,t-2)$ and $(5,t+2)$, each with residue field $\mathbb F_5$.

## Properties

**Field-valued points.** Both complex points in the example of the real affine line come from evaluating at $x$ and then embedding its residue field in $\mathbb C$. More generally, let $K$ be a field. A $K$-valued point of $\operatorname{Spec}A$ is given by a ring map $\varphi\colon A\to K$. Put $\mathfrak p=\ker\varphi$ and let $x$ be the corresponding point of $\operatorname{Spec}A$. To factor $\varphi$ in the same way, we need an embedding $\kappa(x)\hookrightarrow K$.

Since $\varphi$ has kernel $\mathfrak p$, it induces an embedding $A/\mathfrak p\hookrightarrow K$. It also induces a map $A_{\mathfrak p}\to K$, since every element outside $\mathfrak p$ has an invertible image in $K$.

![The quotient and localization maps lead to the same residue field. The two solid maps to K determine the dashed embedding.](#fig-1)
*In the upper left square $q$ is the quotient map and $\iota$ is the localization map. The dashed arrow denotes the desired field embedding.*

Both paths from $A$ to $K$ along the curved arrows give $\varphi$. The upper left square is a [[pushout]], so a unique embedding $\bar\varphi\colon\kappa(x)\hookrightarrow K$ makes the diagram commute. On fractions it is given by
$$
\bar\varphi\left(\frac{\bar a}{\bar s}\right)=\frac{\varphi(a)}{\varphi(s)}\qquad(s\notin\mathfrak p).
$$
Conversely, composing evaluation at $x$ with any embedding $\kappa(x)\hookrightarrow K$ gives a homomorphism with kernel $\mathfrak p$.

If we replace $K$ by a general commutative ring, a nonzero element need not be a unit. For example, the identity map on $\mathbb Z$ has kernel $(0)$ but cannot factor through $\kappa((0))=\mathbb Q$, since $2$ has no inverse in $\mathbb Z$.

**From affine opens to schemes.** For any point $x$ of a scheme $X$, the quotient map from the local ring to its residue field gives a canonical morphism $\iota_x\colon\operatorname{Spec}\kappa(x)\to X$. A point $p\colon\operatorname{Spec}K\to X$ with image $x$ induces a local homomorphism $\mathcal O_{X,x}\to K$ with kernel $\mathfrak m_x$. Thus $p$ determines a unique field embedding $\alpha\colon\kappa(x)\hookrightarrow K$. Passing to spectra reverses its direction.

![A K-valued point with image x factors uniquely through the spectrum of the residue field.](#fig-spec)
*The dashed arrow is induced by $\alpha$. Given $x$ and $\alpha$, compose along the two sloping sides to recover $p$.*

**Closed points.** If $X$ is locally of finite type over a field $k$, a point $x$ is closed if and only if $[\kappa(x):k]<\infty$.

Choose an affine open cover of $X$ by spectra of finitely generated $k$-algebras. We can check whether $\{x\}$ is closed on each member of the cover. Its intersection with any open missing $x$ is empty. On each $\operatorname{Spec}A$ containing $x$, let $\mathfrak p$ denote the prime corresponding to $x$.

If $x$ is closed, then $\mathfrak p$ is maximal. Thus $\kappa(x)=A/\mathfrak p$ is both a field and a finitely generated $k$-algebra. By Zariski's lemma it is finite over $k$.

Conversely, suppose $[\kappa(x):k]<\infty$. On every member of the cover containing $x$, the subalgebra $A/\mathfrak p\subseteq\kappa(x)$ is a finite-dimensional domain over $k$. Multiplication by a nonzero element is injective and hence surjective, so every nonzero element has an inverse. Thus $A/\mathfrak p$ is a field and $x$ is closed on each such open, hence in $X$.

The implication from closedness to finiteness can fail without the hypothesis that $X$ is locally of finite type over $k$. The unique point of $\operatorname{Spec}k(t)$ is closed, yet its residue field $k(t)$ is transcendental over $k$.

**Rational points of a fiber.** Given a morphism $f\colon Y\to X$ and a point $x\in X$, the [[pullback-category|pullback]] along the canonical map $\iota_x\colon\operatorname{Spec}\kappa(x)\to X$ gives the [[scheme-fiber|scheme-theoretic fiber]] $Y_x$. A lift of $\iota_x$ to $Y$ is a map $\tilde y\colon\operatorname{Spec}\kappa(x)\to Y$ with $f\circ\tilde y=\iota_x$.

![The square pulls Y back to the residue field of x. A given lift to Y determines a unique section of the projection from the fiber.](#fig-2)
*The lower right square defines $Y_x$. Given a lift $\tilde y$, the dashed arrow is the unique morphism $s$ with $f_x\circ s=\mathrm{id}$ and $j\circ s=\tilde y$.*

By the universal property of the pullback, lifts $\tilde y$ correspond bijectively to sections $s$ of the projection $f_x\colon Y_x\to\operatorname{Spec}\kappa(x)$. Each section is a $\kappa(x)$-rational point of $Y_x$. We recover the lift by composing $s$ with $j$.

Write $y$ for the image of the lift. The morphism $f$ induces a natural field map $i$, and the lift $\tilde y$ gives a field embedding $r$ in the opposite direction. Since $f\circ\tilde y=\iota_x$, we have
$$
\begin{gathered}
\kappa(x)\xrightarrow{i}\kappa(y)\xrightarrow{r}\kappa(x),\\
r\circ i=\mathrm{id}_{\kappa(x)}.
\end{gathered}
$$
Thus $r$ is also surjective, so $i$ and $r$ are inverses. Conversely, if $y$ lies over $x$ and the natural map $i$ is an isomorphism, its inverse determines a unique lift with image $y$. The $\kappa(x)$-rational points of $Y_x$ therefore correspond bijectively to such points $y$.

## Connections

**Nisnevich covers.** A family of étale morphisms $(f_i\colon U_i\to X)_{i\in I}$ is a [[nisnevich-cover]] if for every point $x\in X$ there is some $u\in U_i$ with $f_i(u)=x$ such that the natural map $\kappa(x)\to\kappa(u)$ is an isomorphism. In terms of the functors of points, this means precisely that for every field $K$ the map
$$
\coprod_{i\in I}U_i(K)\longrightarrow X(K)
$$
is surjective. Over a base scheme $S$, we equip $\operatorname{Spec}K$ with an $S$-structure and take all morphisms over $S$.

Indeed, given a $K$-point $p$ with image $x$, first lift $\iota_x$ to some $U_i$. Precomposing this lift with the map $\operatorname{Spec}K\to\operatorname{Spec}\kappa(x)$ in the factorization of $p$ gives a lift of $p$. Conversely, for each $x$ take $K=\kappa(x)$ and apply surjectivity to $\iota_x$. The image of the resulting lift is the required point $u$.

## Supplements

### How can we recognize rational points from the coordinate ring of the fiber?

**The coordinate ring of the fiber.** Given a ring map $\varphi\colon A\to B$ and a prime ideal $\mathfrak p$ of $A$, put $S=A\setminus\mathfrak p$. Write $S^{-1}B$ for the localization of $B$ at $\varphi(S)$. Since localization commutes with quotients, the fiber of $\operatorname{Spec}B\to\operatorname{Spec}A$ over $\mathfrak p$ has coordinate ring
$$
\begin{aligned}
F&=B\otimes_A\kappa(\mathfrak p)\\
&\cong S^{-1}B/\mathfrak p S^{-1}B.
\end{aligned}
$$
Localization requires a prime ideal $\mathfrak q$ of $B$ to be disjoint from $\varphi(S)$, while passage to the quotient requires it to contain $\varphi(\mathfrak p)$. Together these conditions say exactly that $\varphi^{-1}(\mathfrak q)=\mathfrak p$. Thus points of $\operatorname{Spec}F$ correspond bijectively to such primes $\mathfrak q$. Since all elements of $\varphi(S)$ have nonzero images in $B/\mathfrak q$, localizing at them leaves its fraction field unchanged. The corresponding point of the fiber still has residue field $\kappa(\mathfrak q)$.

**A criterion for rational points.** A $\kappa(\mathfrak p)$-rational point of the fiber gives a $\kappa(\mathfrak p)$-algebra map $s\colon F\to\kappa(\mathfrak p)$. Let $\mathfrak q$ be the preimage of $\ker s$ in $B$ and write $i$ for the map of residue fields induced by $\varphi$. Since $s$ acts as the identity on the base field, the induced field map $\bar s$ satisfies
$$
\begin{gathered}
\kappa(\mathfrak p)\xrightarrow{i}\kappa(\mathfrak q)\xrightarrow{\bar s}\kappa(\mathfrak p),\\
\bar s\circ i=\mathrm{id}_{\kappa(\mathfrak p)}.
\end{gathered}
$$
Thus $\bar s$ is surjective. As a field map it is also injective, so $i$ is an isomorphism. Conversely, if $i$ is invertible, the composite $F\to\kappa(\mathfrak q)\xrightarrow{i^{-1}}\kappa(\mathfrak p)$ gives the corresponding rational point.

**Two fibers of a quadratic étale cover.** Let $A=\mathbb Q[t,t^{-1}]$ and $B=A[u]/(u^2-t)$. The $A$-module $B$ has basis $1,u$. Since $u^2=t$ is a unit, the derivative $2u$ is also a unit. Thus $\operatorname{Spec}B\to\operatorname{Spec}A$ is a finite étale cover of degree two. For $a\in\mathbb Q^\times$, write $F_a=B\otimes_A\kappa((t-a))$. At $a=2,4$ we get
$$
\begin{aligned}
F_2&\cong\mathbb Q[u]/(u^2-2)\\
&\cong\mathbb Q(\sqrt 2),\\
F_4&\cong\mathbb Q[u]/(u^2-4)\\
&\cong\mathbb Q\times\mathbb Q.
\end{aligned}
$$

![The two conjugate roots over 2 correspond to one closed point. Over 4 the roots minus 2 and 2 give two distinct closed points.](#fig-3)
*The dots represent roots in $\overline{\mathbb Q}$. Each box corresponds to a closed point of the original fiber, with its residue field indicated above.*

Over $t=2$, the conjugate roots $\pm\sqrt 2$ give two embeddings of $\mathbb Q(\sqrt 2)$ into $\overline{\mathbb Q}$. As in the example of the two complex points, they correspond to the same closed point. Its residue field is quadratic over $\mathbb Q$, so this fiber has no $\mathbb Q$-rational points.

Over $t=4$, evaluation at $u=2$ and at $u=-2$ gives two maps with distinct kernels $(u-2)$ and $(u+2)$. Both closed points have residue field $\mathbb Q$, so both are $\mathbb Q$-rational.

## Uses in the book

### GRNN

Let $U\to X$ be étale and let $x\in X$. Suppose the canonical map $\iota_x\colon\operatorname{Spec}\kappa(x)\to X$ lifts to $U$ with image $u$. The morphism $U\to X$ and the lift induce the field maps $i$ and $s$, respectively. Since composing the lift with $U\to X$ gives $\iota_x$, we have
$$
\begin{gathered}
\kappa(x)\xrightarrow{i}\kappa(u)\xrightarrow{s}\kappa(x),\\
s\circ i=\mathrm{id}_{\kappa(x)}.
\end{gathered}
$$
Thus $s$ is surjective and, as a field map, injective. Hence $s$ and $i$ are inverses.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=3.5em, row sep=2.5em]
A \arrow[r, two heads, "q"] \arrow[d, "\iota"'] \arrow[dr, phantom, "\ulcorner", very near end] & A/\mathfrak{p} \arrow[d, hook] \arrow[ddr, bend left=18, hook] & \\
A_{\mathfrak{p}} \arrow[r, two heads] \arrow[drr, bend right=18] & \kappa(\mathfrak{p}) \arrow[dr, dashed, hook, draw=teal!65!black, text=teal!65!black, "{\exists!\,\bar{\varphi}}" description] & \\
& & K
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=1.7em,row sep=1.5em]
\operatorname{Spec}\kappa(x) \arrow[dr,dashed,"s" description] \arrow[drr,bend left=16,"\tilde y"] \arrow[ddr,bend right=16,"\mathrm{id}"'] & & \\
& Y_x \arrow[r,"j"] \arrow[d,"f_x"'] \arrow[dr,phantom,"\lrcorner",very near start] & Y \arrow[d,"f"] \\
& \operatorname{Spec}\kappa(x) \arrow[r,"\iota_x"'] & X
\end{tikzcd}
```

```tikz fig-3
\begin{tikzpicture}[>=Latex]
\draw[red!65!black,thick,rounded corners=5pt,dashed] (-1.33,.65) rectangle (1.33,1.73);
\draw[teal!70!black,thick,rounded corners=5pt] (2,.65) rectangle (2.98,1.73);
\draw[teal!70!black,thick,rounded corners=5pt] (3.37,.65) rectangle (4.35,1.73);
\foreach \x/\lab in {-.69/{-\sqrt2},.69/{\sqrt2},2.49/{-2},3.86/{2}} {
\fill (\x,.93) circle (2pt) node[above=3pt] {$\lab$};
}
\draw[->] (0,.5)--(0,-.18) node[below] {$t=2$};
\draw[->] (2.49,.5)--(3.1,-.18);
\draw[->] (3.86,.5)--(3.25,-.18);
\node[below] at (3.17,-.18) {$t=4$};
\node at (0,2.06) {$\mathbb Q(\sqrt2)$};
\node at (2.49,2.06) {$\mathbb Q$};
\node at (3.86,2.06) {$\mathbb Q$};
\end{tikzpicture}
```

```tikz fig-residue
\begin{tikzcd}[column sep=3.5em,row sep=2.5em]
A \arrow[r,two heads,"q"] \arrow[d,"\iota"'] \arrow[dr,phantom,"\ulcorner",very near end] & A/\mathfrak p \arrow[d,hook]\\
A_{\mathfrak p} \arrow[r,two heads] & \kappa(\mathfrak p)
\end{tikzcd}
```

```tikz fig-complex
\begin{tikzcd}[column sep=2em]
\mathbb R[t] \arrow[r,two heads,"q"] & \kappa(x) \arrow[r,bend left=32,hook,teal!70!black,"{\tau\mapsto i}"] \arrow[r,bend right=32,hook,red!60!black,"{\tau\mapsto -i}"'] & [3.2em]\mathbb C
\end{tikzcd}
```

```tikz fig-spec
\begin{tikzcd}[column sep=.9em,row sep=2.4em]
& \operatorname{Spec}\kappa(x) \arrow[dr,"\iota_x"] & \\
\operatorname{Spec}K \arrow[ur,dashed,teal!70!black,"{\operatorname{Spec}\alpha}"] \arrow[rr,"p"'] & & X
\end{tikzcd}
```

+++
order = 39
tags = ["GGNU", "GCM5", "G7ME", "G57W", "GZ3B", "GNMA", "GTKK", "GXHG"]
keywords = ["值群", "value group", "Puiseux 级数", "Puiseux series"]
catalog_order = 217
related = ["discrete-valuation-ring-dvr", "valuative-criterion", "function-field", "residue-field", "normal-scheme", "prufer-pair", "valuative-dimension", "local-ring", "flatness", "noetherian", "quotient-line", "proper-morphism", "nakayama-lemma"]
glossary = ["I:valuation ring"]

[[references]]
author = "The Stacks Project Authors"
title = "Valuation rings"
url = "https://stacks.math.columbia.edu/tag/00I8"
lang = "en"
locators = [{ locator = "§10.50 (Tag 00I8)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Noetherian valuative criterion"
url = "https://stacks.math.columbia.edu/tag/0CM1"
lang = "en"
locators = [{ locator = "§32.15 (Tag 0CM1)" }]
+++

# 赋值环

设 $k$ 是域。幂级数环 $k[[t]]$ 的分式域是 Laurent 级数域 $k((t))$。怎样判断一个非零分式 $x$ 是否属于 $k[[t]]$？

设 $x$ 的最低次项是 $a_nt^n$。由幂级数的定义，$x\in k[[t]]$ 当且仅当 $n\ge0$。提出 $t^n$ 后，余下的幂级数 $u$ 的常数项是 $a_n\ne0$，因而 $u$ 可逆。于是
$$
x=t^n u,\qquad x^{-1}=t^{-n}u^{-1}.
$$
倒数 $x^{-1}$ 的最低次数是 $-n$，所以 $x$ 和 $x^{-1}$ 至少有一个属于 $k[[t]]$。当 $n=0$ 时，两者都在环中。

把幂级数环换成任意整环，仍可以问每个非零分式和它的倒数是否至少有一个在环中。具有这一性质的整环称为**赋值环**。

## 定义

设 $V$ 是整环，$K$ 是它的分式域。若对每个 $x\in K^\times$ 都有
$$
x\in V\qquad\text{或}\qquad x^{-1}\in V,
$$
则称 $V$ 为 $K$ 的**赋值环**。

## 等价刻画

**整除与理想.** 取 $V$ 中的两个非零元 $a,b$。分式 $b/a$ 属于 $V$，恰好是说 $a$ 整除 $b$。用主理想来写，就是
$$
b/a\in V\iff a\mid b\iff (b)\subseteq(a).
$$
交换 $a,b$ 就得到倒数所对应的条件。因此，$V$ 是赋值环当且仅当它的任意两个主理想都能按包含关系比较。

这也等价于所有理想按包含关系全序。事实上，若理想 $I,J$ 互不包含，从 $I\setminus J$ 和 $J\setminus I$ 各取一个元素，就会得到两个不可比的主理想。

**值群.** 两个非零 Laurent 级数的最低次数相同，恰好说明它们的商是幂级数环中的单位。对一般的赋值环 $V$，也把相差一个单位因子的元素归为一类。取商群并用加法记群运算，令
$$
\Gamma=K^\times/V^\times,\qquad v(x)=[x].
$$
用整除关系定义 $\Gamma$ 上的序。
$$
v(x)\le v(y)\quad\Longleftrightarrow\quad y/x\in V.
$$
把 $x,y$ 分别乘以单位，不改变 $y/x$ 是否属于 $V$。若两个方向都成立，$y/x$ 就是单位，即 $[x]=[y]$。由赋值环的定义，任意两个值都能比较。同时乘以同一个非零元不改变比值，故 $\Gamma$ 是全序交换群，称为**值群**。

商映射满足 $v(1)=0$。规定 $v(0)=+\infty$，它大于每个群元素，与任何值相加仍为 $+\infty$。当 $x\ne0$ 且 $v(x)\le v(y)$ 时，
$$
(x+y)/x=1+y/x\in V,
$$
故 $v(x+y)\ge v(x)$。这样得到的**赋值**满足
$$
\begin{aligned}
v(xy)&=v(x)+v(y),\\
v(x+y)&\geq\min\{v(x),v(y)\}.
\end{aligned}
$$
反过来，设 $v$ 是域 $K$ 上取值于全序交换群（添上 $+\infty$）的赋值。由 $2v(-1)=v(1)=0$ 可知 $v(-1)=0$，所以相反数的赋值相同。再用上面两式，就知道非负值的元素构成子环
$$
V=\{x\in K\mid v(x)\ge0\}.
$$
由于 $v(x^{-1})=-v(x)$，每个非零元和它的倒数至少有一个在 $V$ 中。于是 $K$ 就是 $V$ 的分式域，$V$ 是赋值环。它的值群与 $v(K^\times)$ 通过 $[x]\mapsto v(x)$ 保序同构。

**单位与剩余域.** 现在可以从赋值认出 $V$ 的单位。一个非零元和它的倒数都在 $V$ 中，恰好意味着它的赋值为零。由赋值不等式，环中的非单位元构成理想
$$
\mathfrak m_V=\{x\in K\mid v(x)>0\}.
$$
每个真理想都包含在 $\mathfrak m_V$ 中，故 $V$ 是[[local-ring|局部环]]，[[residue-field|剩余域]]为 $\kappa(V)=V/\mathfrak m_V$。

## 例子

**离散赋值.** 在开头的例子中，值群是 $\mathbb Z$。取单位 $u=1+t$，则 $x=t^{-2}u$ 的赋值为 $-2$。

![整数轴上负二和正二互为相反数，分别标出级数与倒数的赋值。](#fig-1)
*取倒数把负值变成正值。单位 $u$ 和它的倒数的赋值都是零。*

将倒数展开，得到
$$
x^{-1}=t^2(1-t+t^2-\cdots)\in(t).
$$

最小的正值是 $v(t)=1$。因此 $t$ 整除极大理想中的每个元素，极大理想就是 $(t)$。

**稠密的值群.** 如果允许 $t$ 的分数次幂，就得到 Puiseux 级数域
$$
K=\bigcup_{n\ge1}k((t^{1/n})).
$$
任意两个级数都能用同一个 $t^{1/n}$ 展开，只要给指数通分即可。仍取最低次项的指数为赋值，值群就变成 $\mathbb Q$。

每个正值 $q$ 都能写成 $m/n$，其中 $m,n$ 是正整数。赋值为 $q$ 的元素是 $t^{1/n}$ 的倍数，故赋值环的极大理想是
$$
\mathfrak m=(t^{1/n}\mid n\ge1).
$$
这里没有最小的正值。比如 $t^{1/n}$ 是 $t^{1/(2n)}$ 的平方，所以 $\mathfrak m^2=\mathfrak m$，而且
$$
(t)\subsetneq(t^{1/2})\subsetneq(t^{1/4})\subsetneq\cdots.
$$

## 性质

**有限生成理想.** 上例中的极大理想为什么不能有限生成？在任何赋值环中，给定有限个生成元，总能选出一个赋值最小的。它整除其余生成元，所以
$$
(a_1,\ldots,a_r)=(a_j),\quad v(a_j)=\min_i v(a_i).
$$
这样一来，非零有限生成理想中就有赋值最小的元素，而上例的极大理想中没有。

**Noether 性.** 若赋值环 $V$ 不是域，则 $V$ 具有 [[noetherian|Noether 性]]当且仅当它的值群与 $\mathbb Z$ 保序同构。

事实上，若 $V$ 是 Noether 环，则每个理想都有限生成，因而都是主理想。这样的局部主理想整环是[[discrete-valuation-ring-dvr|离散赋值环]]，值群与 $\mathbb Z$ 保序同构。反过来，若值群为 $\mathbb Z$，则每个非零理想中非零元的赋值都是非负整数，其中必有最小值。取到最小值的元素生成整个理想，所以 $V$ 是 Noether 环。至于域，它本身也是赋值环，值群为零。

只要求极大理想是主理想，能否推出 $V$ 是 Noether 环？给 $\mathbb Z^2$ 配上字典序。在 $k((u))((t))$ 中，设级数关于 $t$ 的最低次项是 $a_mt^m$，其中 $a_m\ne0$。先取 $t$ 的最低次数，再取 $a_m$ 中 $u$ 的最低次数，便得到赋值
$$
v\Bigl(\sum_{i\ge m}a_i t^i\Bigr)
=(m,\operatorname{ord}_u a_m).
$$
记相应的赋值环为 $V$。最小的正值是 $v(u)=(0,1)$，所以极大理想由 $u$ 生成。再看 $V$ 中的理想 $J=t\,k((u))[[t]]$。它含有 $t$，非零元恰是关于 $t$ 的最低次数为正的级数。将这样的级数除以 $u$，$t$ 的最低次数不变，赋值却变小了。因此 $J$ 中没有赋值最小的非零元，故 $J$ 不能有限生成。

**无挠与平坦.** 要检验 $V$-模 $M$ 是否[[flatness|平坦]]，只需检查每个有限生成理想 $I$ 的乘法映射 $\mu_I$ 是否单射。零理想的情形自动成立。若 $I=(a)\ne0$，则乘以 $a$ 给出同构 $V\simeq I$。与 $M$ 作张量积，得到下图左边的同构。

![左边的同构把 m 送到 a 与 m 的张量，再沿下边的乘法映射得到 am。](#fig-2)
*当 $I=(a)\ne0$ 时，要判断 $\mu_I$ 是否为单射，只需看 $am=0$ 能否推出 $m=0$。*

因此，$M$ 平坦当且仅当每个非零元 $a\in V$ 在 $M$ 上的乘法都是单射，也就是说，$M$ 无挠。

一般的局部整环上，无挠模未必平坦。例如在 $R=k[x,y]_{(x,y)}$ 中，$x,y$ 互不整除，故 $R$ 不是赋值环。极大理想 $\mathfrak m=(x,y)$ 是整环 $R$ 的子模，自然无挠。若 $ax+by=0$，则素元 $x$ 整除 $by$，却不整除 $y$，故 $x$ 整除 $b$。令 $b=cx$，就有 $a=-cy$。这就给出自由消解
$$
0\to R\xrightarrow{(-y,x)^{\mathsf T}}R^2
\xrightarrow{(x,y)}\mathfrak m\to0.
$$
与 $k=R/\mathfrak m$ 作张量积后，左边的矩阵变为零，故 $\operatorname{Tor}_1^R(\mathfrak m,k)\simeq k$。可见 $\mathfrak m$ 不平坦。

**支配.** 设 $A,B$ 是域 $K$ 的局部子环。若 $A\subseteq B$ 且 $\mathfrak m_A=\mathfrak m_B\cap A$，就说 $B$ 支配 $A$。$K$ 的赋值环恰是这个偏序下的极大元。

要看赋值环 $V$ 为什么极大，设 $B$ 支配 $V$。若 $x\in B\setminus V$，那么 $x^{-1}\in\mathfrak m_V\subseteq\mathfrak m_B$，这与 $x^{-1}$ 在 $B$ 中可逆矛盾。

**整闭性.** 赋值环在分式域中整闭。若 $x\in K\setminus V$ 在 $V$ 上整，它就满足首一方程
$$
x^n+\sum_{i=0}^{n-1}a_ix^i=0,\qquad a_i\in V.
$$
由于 $x^{-1}\in V$，两边同乘 $x^{1-n}$ 便得到
$$
x=-\sum_{i=0}^{n-1}a_i(x^{-1})^{n-1-i}\in V,
$$
这与 $x\notin V$ 矛盾。

## 关联

**赋值判别法.** 射影点的齐次坐标只有有限多个，所以即使值群中没有最小的正元，我们也能选出赋值最小的坐标。给定 $[x_0:\cdots:x_n]\in\mathbb P^n(K)$，选这样的 $x_j$ 作分母。每个 $x_i/x_j$ 都在 $V$ 中，且第 $j$ 个比值为 $1$。因此下式给出一条[[quotient-line|商线]]，也就给出了射影空间的一个 $V$-点。
$$
V^{n+1}\twoheadrightarrow V,\qquad e_i\longmapsto x_i/x_j.
$$
沿 $V\hookrightarrow K$ 作纯量扩张后，商线上的同构 $z\mapsto x_jz$ 把这些比值送回原来的坐标。这说明所得 $V$-点延拓了原来的 $K$-点。由于射影空间分离，这样的延拓唯一。

对一般的概形态射 $f\colon X\to Y$，[[valuative-criterion|赋值判别法]]也涉及这样的延拓问题。记 $V\hookrightarrow K$ 诱导的态射为 $j$。给定下图中实线所成的交换方块，$x$ 能否沿 $j$ 延拓为 $y$ 上方的 $V$-点？

![已知 X 的 K 点和 Y 的 V 点，虚线表示所求延拓。](#fig-3)
*虚线须满足 $\tilde y\circ j=x$ 和 $f\circ\tilde y=y$。*

设 $f$ 有限型且拟分离。它[[proper-morphism|紧合]]当且仅当对每个赋值环 $V$，每个这样的方块都有唯一的提升。若 $Y$ 局部 Noether，只检验离散赋值环就够了。

**赋值维数.** 比较同一域中的赋值环时，也可以只看包含关系。例如 $k[[t]]\subsetneq k((t))$，但 $t$ 在右边可逆，所以右边的域不支配左边的环。

固定仿射开集 $\operatorname{Spec}A\subseteq X$ 和素理想 $\mathfrak p\subset A$，令 $B=A/\mathfrak p$，考察赋值环的严格上升链
$$
B\subseteq V_0\subsetneq\cdots\subsetneq V_r\subseteq\operatorname{Frac}(B).
$$
让仿射开集和素理想都变化，所有这些长度 $r$ 的上确界就是 $X$ 的[[valuative-dimension|赋值维数]]。若 $X$ 拟紧、拟分离且赋值维数有限，则在有限表现的 $X$-概形上，cdh 意象的同伦维数不超过 $X$ 的赋值维数。

## 补充

### 从支配关系的极大性到赋值环

设 $(V,\mathfrak m)$ 是域 $K$ 的局部子环，在支配关系下极大。对 $x\in K^\times$，先看 $\mathfrak mV[x]$ 是否为真理想。

若是，取包含它的极大理想 $\mathfrak n$。因为 $\mathfrak n\cap V$ 是包含 $\mathfrak m$ 的真理想，所以两者相等。于是 $V[x]_{\mathfrak n}$ 支配 $V$，由极大性可知它就是 $V$，故 $x\in V$。

否则存在 $a_i\in\mathfrak m$ 使
$$
1=\sum_{i=0}^n a_ix^i,\qquad n\ge1.
$$
记 $y=x^{-1}$。乘以 $y^n$，再除以单位 $1-a_0$，得到
$$
y^n=\sum_{i=1}^n\frac{a_i}{1-a_0}y^{n-i}.
$$
因此 $V[y]$ 由 $1,y,\ldots,y^{n-1}$ 生成，是有限生成的 $V$-模。它含有 $1$，由 [[nakayama-lemma|Nakayama 引理]]，$\mathfrak mV[y]$ 必为真理想。把第一种情形的论证用在 $y$ 上，就得到 $x^{-1}\in V$。

因此 $x$ 和 $x^{-1}$ 至少有一个在 $V$ 中。这同时说明 $\operatorname{Frac}(V)=K$，且 $V$ 是 $K$ 的赋值环。

# valuation ring

Let $k$ be a field. The fraction field of the power series ring $k[[t]]$ is the Laurent series field $k((t))$. How can we tell whether a nonzero fraction $x$ lies in $k[[t]]$?

Suppose the lowest term of $x$ is $a_nt^n$. Then $x$ belongs to $k[[t]]$ exactly when $n\ge0$. Factoring out $t^n$ leaves a power series $u$ with nonzero constant term $a_n$, so $u$ is a unit. Thus
$$
x=t^n u,\qquad x^{-1}=t^{-n}u^{-1}.
$$
The lowest exponent of $x^{-1}$ is $-n$, so at least one of $x$ and $x^{-1}$ belongs to $k[[t]]$. When $n=0$, both do.

For any integral domain we can ask the same question. For each nonzero element $x$ of the fraction field, does the ring contain at least one of $x$ and $x^{-1}$? A domain with this property is called a **valuation ring**.

## Definition

Let $V$ be an integral domain with fraction field $K$. We call $V$ a **valuation ring** of $K$ if, for every $x\in K^\times$,
$$
x\in V\qquad\text{or}\qquad x^{-1}\in V.
$$


## Equivalent characterizations

**Divisibility and ideals.** For nonzero $a,b\in V$, the fraction $b/a$ lies in $V$ precisely when $a$ divides $b$. In terms of principal ideals,
$$
b/a\in V\iff a\mid b\iff (b)\subseteq(a).
$$
Interchanging $a$ and $b$ gives the condition for the reciprocal. Thus $V$ is a valuation ring if and only if any two principal ideals are comparable by inclusion.

Equivalently, all ideals are totally ordered by inclusion. Indeed, if $I,J$ were incomparable, an element of $I\setminus J$ and one of $J\setminus I$ would generate incomparable principal ideals.

**Value group.** Two nonzero Laurent series have the same lowest exponent precisely when their ratio is a unit in the power series ring. For a general valuation ring $V$, identify elements that differ by a unit in the same way. Write the quotient group additively and set
$$
\Gamma=K^\times/V^\times,\qquad v(x)=[x].
$$
Order $\Gamma$ by divisibility.
$$
v(x)\le v(y)\quad\Longleftrightarrow\quad y/x\in V.
$$
Multiplying $x$ and $y$ by units independently does not affect whether $y/x$ lies in $V$. If the condition holds in both directions, $y/x$ is a unit, so $[x]=[y]$. Any two values are comparable by the valuation ring condition. Multiplication by a common nonzero factor leaves the ratio unchanged, so $\Gamma$ is a totally ordered abelian group, called the **value group**.

The quotient map sends $1$ to $0$. Put $v(0)=+\infty$, greater than every element of $\Gamma$ and absorbing under addition. If $x\ne0$ and $v(x)\le v(y)$, then
$$
(x+y)/x=1+y/x\in V,
$$
so $v(x+y)\ge v(x)$. Thus the resulting **valuation** satisfies
$$
\begin{aligned}
v(xy)&=v(x)+v(y),\\
v(x+y)&\geq\min\{v(x),v(y)\}.
\end{aligned}
$$
Conversely, let $v$ be a valuation on a field $K$ with values in a totally ordered abelian group augmented by $+\infty$. Since $2v(-1)=v(1)=0$, we have $v(-1)=0$, so $x$ and $-x$ have the same value. The two formulas above now show that the elements of nonnegative value form a subring
$$
V=\{x\in K\mid v(x)\ge0\}.
$$
Since $v(x^{-1})=-v(x)$, at least one of $x$ and $x^{-1}$ lies in $V$ for every $x\in K^\times$. Thus $V$ has fraction field $K$ and is a valuation ring. Its value group is order-isomorphic to $v(K^\times)$ via $[x]\mapsto v(x)$.

**Units and residue field.** We can now read off the units of $V$ from the valuation. A nonzero element and its inverse both lie in $V$ exactly when its value is zero. By the valuation inequality, the nonunits form the ideal
$$
\mathfrak m_V=\{x\in K\mid v(x)>0\}.
$$
Every proper ideal lies in $\mathfrak m_V$, so $V$ is a [[local-ring|local ring]] with [[residue-field|residue field]] $\kappa(V)=V/\mathfrak m_V$.

## Examples

**Discrete valuation.** The opening example has value group $\mathbb Z$. Take the unit $u=1+t$. Then $x=t^{-2}u$ has value $-2$.

![On the integer axis, the series and its inverse have opposite values, minus two and two.](#fig-1)
*Inversion takes a negative value to a positive one. Both the unit $u$ and its inverse have value zero.*

Expanding the inverse gives
$$
x^{-1}=t^2(1-t+t^2-\cdots)\in(t).
$$

The least positive value is $v(t)=1$. Thus $t$ divides every element of the maximal ideal, so this ideal is $(t)$.

**A dense value group.** Allowing fractional powers of $t$ gives the field of Puiseux series
$$
K=\bigcup_{n\ge1}k((t^{1/n})).
$$
Any two series can be expanded in powers of the same $t^{1/n}$ by taking a common denominator for the exponents. The lowest exponent still defines a valuation, now with value group $\mathbb Q$.

Write a positive value $q$ as $m/n$ for positive integers $m,n$. Any element of value $q$ is divisible by $t^{1/n}$ in the valuation ring. Thus the maximal ideal is
$$
\mathfrak m=(t^{1/n}\mid n\ge1).
$$
There is no least positive value. For instance, $t^{1/n}$ is the square of $t^{1/(2n)}$, so $\mathfrak m^2=\mathfrak m$ and
$$
(t)\subsetneq(t^{1/2})\subsetneq(t^{1/4})\subsetneq\cdots.
$$

## Properties

**Finitely generated ideals.** Why can't the maximal ideal in the last example be finitely generated? In any valuation ring, a finite list of generators has one of least value. It divides all the others, so
$$
(a_1,\ldots,a_r)=(a_j),\quad v(a_j)=\min_i v(a_i).
$$
Thus a nonzero finitely generated ideal contains an element of least value. The maximal ideal in the example has no such element.

**The Noetherian condition.** A valuation ring $V$ other than a field is [[noetherian|Noetherian]] if and only if its value group is order-isomorphic to $\mathbb Z$.

Indeed, if $V$ is Noetherian, every ideal is finitely generated and hence principal. Such a local principal ideal domain is a [[discrete-valuation-ring-dvr|discrete valuation ring]], with value group order-isomorphic to $\mathbb Z$. Conversely, if the value group is $\mathbb Z$, the values of the nonzero elements in any nonzero ideal are nonnegative integers and therefore have a minimum. An element attaining it generates the ideal, so $V$ is Noetherian. A field is itself a valuation ring with trivial value group.

Does a principal maximal ideal suffice to make $V$ Noetherian? Give $\mathbb Z^2$ the lexicographic order. For a series in $k((u))((t))$ with lowest term $a_mt^m$ in $t$, where $a_m\ne0$, take first the lowest exponent of $t$ and then the lowest exponent of $u$ in $a_m$. This gives the valuation
$$
v\Bigl(\sum_{i\ge m}a_i t^i\Bigr)
=(m,\operatorname{ord}_u a_m).
$$
Write $V$ for its valuation ring. The least positive value is $v(u)=(0,1)$, so $u$ generates the maximal ideal. Now consider the ideal $J=t\,k((u))[[t]]$ of $V$. It contains $t$, and its nonzero elements are precisely the series whose lowest exponent of $t$ is positive. Dividing such a series by $u$ leaves that exponent unchanged but decreases its value. Thus $J$ has no nonzero element of least value and cannot be finitely generated.

**Torsion and flatness.** To test a $V$-module $M$ for [[flatness|flatness]], it suffices to check that the multiplication map $\mu_I$ is injective for each finitely generated ideal $I$. This is automatic for the zero ideal. For $I=(a)\ne0$, multiplication by $a$ gives an isomorphism $V\simeq I$. Tensoring with $M$ gives the isomorphism on the left.

![The left isomorphism sends m to the tensor of a and m. Applying the bottom map gives am.](#fig-2)
*For $I=(a)\ne0$, injectivity of $\mu_I$ amounts to asking whether $am=0$ implies $m=0$.*

Thus $M$ is flat if and only if multiplication by each nonzero $a\in V$ is injective on $M$, that is, if and only if $M$ is torsion-free.

Over a general local domain, a torsion-free module need not be flat. In $R=k[x,y]_{(x,y)}$, neither $x$ nor $y$ divides the other, so $R$ is not a valuation ring. Its maximal ideal $\mathfrak m=(x,y)$ is torsion-free as a submodule of the domain $R$. If $ax+by=0$, the prime element $x$ divides $by$ but does not divide $y$. Hence $b=cx$ for some $c\in R$, and then $a=-cy$. This gives a free resolution
$$
0\to R\xrightarrow{(-y,x)^{\mathsf T}}R^2
\xrightarrow{(x,y)}\mathfrak m\to0.
$$
After tensoring with $k=R/\mathfrak m$, the matrix on the left becomes zero, so $\operatorname{Tor}_1^R(\mathfrak m,k)\simeq k$. Thus $\mathfrak m$ is not flat.

**Domination.** For local subrings $A,B$ of a field $K$, we say that $B$ dominates $A$ if $A\subseteq B$ and $\mathfrak m_A=\mathfrak m_B\cap A$. The valuation rings of $K$ are precisely the maximal elements for this order.

To see why a valuation ring $V$ is maximal, suppose $B$ dominates $V$. If $x\in B\setminus V$, then $x^{-1}\in\mathfrak m_V\subseteq\mathfrak m_B$, contradicting its invertibility in $B$.

**Integral closure.** Every valuation ring is integrally closed in its fraction field. If $x\in K\setminus V$ were integral over $V$, it would satisfy a monic equation
$$
x^n+\sum_{i=0}^{n-1}a_ix^i=0,\qquad a_i\in V.
$$
Since $x^{-1}\in V$, multiplying by $x^{1-n}$ gives
$$
x=-\sum_{i=0}^{n-1}a_i(x^{-1})^{n-1-i}\in V,
$$
contrary to $x\notin V$.

## Connections

**Valuative criterion.** A point of projective space has only finitely many homogeneous coordinates. We can therefore choose one of least value even if the value group has no least positive element. For $[x_0:\cdots:x_n]\in\mathbb P^n(K)$, use such a coordinate $x_j$ as denominator. Each ratio $x_i/x_j$ lies in $V$, and the $j$th is $1$. Hence the following map defines a [[quotient-line|quotient line]] and thus a $V$-point of projective space.
$$
V^{n+1}\twoheadrightarrow V,\qquad e_i\longmapsto x_i/x_j.
$$
After extending scalars along $V\hookrightarrow K$, the isomorphism $z\mapsto x_jz$ of quotient lines takes the ratios back to the original coordinates. Thus the $V$-point extends the given $K$-point. Separatedness of projective space gives uniqueness.

For a general morphism of schemes $f\colon X\to Y$, the [[valuative-criterion|valuative criterion]] asks a similar question. Let $j$ be induced by $V\hookrightarrow K$. Given the commutative square of solid arrows, does $x$ extend along $j$ to a $V$-point over $y$?

![The dashed lift extends the point over the fraction field while preserving the given map to the base.](#fig-3)
*The lift must satisfy $\tilde y\circ j=x$ and $f\circ\tilde y=y$.*

Suppose $f$ is of finite type and quasi-separated. It is [[proper-morphism|proper]] if and only if every such square has a unique lift for every valuation ring $V$. When $Y$ is locally Noetherian, testing discrete valuation rings suffices.

**Valuative dimension.** We can also compare valuation rings in the same field by inclusion alone. For example, $k[[t]]\subsetneq k((t))$, but the field does not dominate the power series ring since $t$ becomes a unit.

Fix an affine open $\operatorname{Spec}A\subseteq X$ and a prime ideal $\mathfrak p\subset A$. Set $B=A/\mathfrak p$ and consider strict chains of valuation rings
$$
B\subseteq V_0\subsetneq\cdots\subsetneq V_r\subseteq\operatorname{Frac}(B).
$$
The supremum of the lengths $r$ over all such choices is the [[valuative-dimension|valuative dimension]] of $X$. If $X$ is quasi-compact and quasi-separated and this dimension is finite, it bounds the homotopy dimension of the cdh topos of finitely presented $X$-schemes.

## Supplements

### From maximality under domination to a valuation ring

Let $(V,\mathfrak m)$ be a local subring of $K$ that is maximal under domination. For $x\in K^\times$, first ask whether $\mathfrak mV[x]$ is a proper ideal.

If it is, choose a maximal ideal $\mathfrak n$ containing it. Then $\mathfrak n\cap V$ is a proper ideal of $V$ containing $\mathfrak m$, so the two are equal. Thus $V[x]_{\mathfrak n}$ dominates $V$. By maximality it equals $V$, so $x\in V$.

Otherwise, there exist $a_i\in\mathfrak m$ such that
$$
1=\sum_{i=0}^n a_ix^i,\qquad n\ge1.
$$
Put $y=x^{-1}$. Multiplying by $y^n$ and dividing by the unit $1-a_0$ gives
$$
y^n=\sum_{i=1}^n\frac{a_i}{1-a_0}y^{n-i}.
$$
The $V$-module $V[y]$ is therefore generated by $1,y,\ldots,y^{n-1}$. Since it contains $1$, [[nakayama-lemma|Nakayama's lemma]] implies that $\mathfrak mV[y]$ is a proper ideal. Applying the first case to $y$ gives $x^{-1}\in V$.

Thus at least one of $x$ and $x^{-1}$ lies in $V$. This shows both that $\operatorname{Frac}(V)=K$ and that $V$ is a valuation ring of $K$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=1.1cm,y=1cm,>=Latex]
\draw[->](-3.55,0)--(3.6,0)node[right]{$\mathbb Z$};
\foreach \a in {-3,...,3}{\draw(\a,0.06)--(\a,-0.07) node[below,font=\small]{$\a$};}
\fill[teal!65!black](0,0)circle(2pt)node[above=2pt]{$v(u)$};
\fill[red!65!black](-2,0)circle(2pt)node[above left]{$v(x)$};
\fill[red!65!black](2,0)circle(2pt)node[above right]{$v(x^{-1})$};
\draw[red!65!black,->,thick] (-1.95,0.1) .. controls (-0.95,1.7) and (0.95,1.7)..node[above]{$x\mapsto x^{-1}$}(1.95,0.1);
\end{tikzpicture}
```

```tikz fig-2
\begin{tikzcd}[column sep=5.7em, row sep=2.3em]
M \arrow[r,"{\cdot a}"] \arrow[d,"{m\mapsto a\otimes m}","{\sim}"'] & M \arrow[d,equal] \\
I\otimes_V M \arrow[r,"{\mu_I}"'] & M
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=3.6em, row sep=2.5em]
\operatorname{Spec} K \arrow[r, "x"] \arrow[d, "j"'] & X \arrow[d, "f"] \\
\operatorname{Spec} V \arrow[r, "y"'] \arrow[ur, dashed, draw=teal!65!black, text=teal!65!black, "{\tilde{y}}"] & Y
\end{tikzcd}
```

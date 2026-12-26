+++
order = 36
catalog_order = 187
related = ["square-zero-thickening", "derivation", "dual-numbers", "formal-smoothness", "kahler-differentials", "thickening", "cohesive-morphism"]
tags = ["GT4W", "G4X5", "GSEK", "GTJH"]
glossary = ["I:square-zero extension"]

[[references]]
author = "The Stacks Project Authors"
title = "Deformations of ring maps and the cotangent complex"
url = "https://stacks.math.columbia.edu/tag/08SM"
lang = "en"
locators = [{ locator = "§92.16 (Tag 08SM)" }]
+++

# 平方为零扩张

把交换环 $B'$ 中的 $a,b$ 分别改成 $a+x,b+y$，乘积的增量为
$$
(a+x)(b+y)-ab=ay+bx+xy.
$$
怎样才能让增量只剩下 $ay+bx$？若允许 $x,y$ 在理想 $I$ 中任取，就要使 $I$ 中任意两个元素的乘积都为零。这时从 $B'$ 到商环 $B'/I$ 的映射就叫作**平方为零扩张**。

## 定义

设 $A$ 是经典交换环，$p\colon B'\twoheadrightarrow B$ 是交换 $A$-代数的满同态。若它的核 $I$ 满足 $I^2=0$，就称 $p$ 为 $B$ 以 $I$ 为核的**平方为零扩张**。这给出短正合列
$$
0\longrightarrow I\longrightarrow B'\xrightarrow{p}B\longrightarrow0,
\qquad I^2=0.
$$
取 $A=\mathbb Z$ 就得到交换环的情形。

## 例子

**每个元素的平方.** 只要求 $I$ 中每个元素的平方为零还不够。例如，取
$$
B'=\mathbb F_2[x,y]/(x^2,y^2),\qquad I=(x,y).
$$
在特征 $2$ 中，和的平方等于平方的和，故 $I$ 中每个元素的平方都为零。但 $xy\ne0$，所以 $B'\to\mathbb F_2$ 不是平方为零扩张。

**分裂扩张.** 设 $M$ 是 $B$-模。在 $B\oplus M$ 上定义乘法
$$
(b,m)(c,n)=(bc,bn+cm).
$$
投影到 $B$ 的核是 $0\oplus M$，其平方为零。投影有 $A$-代数截面 $s_0(b)=(b,0)$，所以称这个扩张为分裂扩张。取 $M=B\varepsilon$ 就得到[[dual-numbers|对偶数环]] $B[\varepsilon]/(\varepsilon^2)$。

更一般地，域 $k$ 上的仿射空间在原点的一阶邻域也给出分裂扩张。令 $P=k[x_1,\ldots,x_n]$，$\mathfrak m=(x_1,\ldots,x_n)$。映射 $P/\mathfrak m^2\twoheadrightarrow k$ 的核是原点的[[cotangent-space|余切空间]] $\mathfrak m/\mathfrak m^2\simeq k^n$，常数多项式给出截面。

**不分裂的扩张.** 模 $2$ 约化 $\mathbb Z/4\twoheadrightarrow\mathbb F_2$ 的核由 $2$ 生成，在 $\mathbb Z/4$ 中有 $2^2=0$。若存在环截面 $\sigma$，则在 $\mathbb Z/4$ 中就会有
$$
0=\sigma(1+1)=1+1=2.
$$

## 性质

**核上的作用.** 对平方为零扩张 $p\colon B'\to B$，核 $I$ 自然是 $B$-模。给定 $b\in B$ 和 $x\in I$，任取 $b$ 的原像 $b'$，令 $b\cdot x=b'x$。换成另一个原像 $b''$，乘积的差 $(b''-b')x$ 属于 $I^2$，所以为零。

**提升之差.** 给定 $A$-代数同态 $f\colon C\to B$，沿 $f$ 把 $I$ 看作 $C$-模。要把 $f$ 提升到 $B'$，须找一条使下图交换的 $A$-代数同态。

![虚线从 C 到扩张环，随后取商应等于 f。](#fig-1)
*取 $C=B$ 和 $f=\mathrm{id}_B$ 就是在求截面。模 $2$ 约化的例子说明提升未必存在。*

若有两份提升 $\tilde f_1,\tilde f_2$，它们的差在 $B$ 中为零，因而取值于 $I$。现在只看底层 $A$-模。

![两份提升之差从 C 映到扩张环，唯一地经核 I 分解。](#fig-2)
*这里的 $D$ 是 $A$-线性映射。要判定它是不是导子，还要看它怎样作用在乘积上。*

将 $\tilde f_1=\tilde f_2+D$ 代入开头的乘法公式。因为 $D(c)D(c')=0$，乘积的增量中只剩下两个一次项。
$$
D(cc')=f(c)D(c')+f(c')D(c).
$$
这正是 Leibniz 法则。反过来，将任意 [[derivation|$A$-导子]] $D\colon C\to I$ 加到一份提升上，仍得到一份提升。因此只要提升存在，提升集合就是 $\operatorname{Der}_A(C,I)$ 下的挠子。

**截面与导子.** 对 $p\colon B\oplus M\to B$ 取 $f=\mathrm{id}_B$，以 $s_0$ 为起点，截面集合 $\operatorname{Sec}_A(p)$ 中每个元素都唯一地写成 $s(b)=(b,D(b))$。由 [[kahler-differentials|Kähler 微分]]的泛性质，得到自然双射
$$
\begin{aligned}
\operatorname{Sec}_A(p)&\simeq\operatorname{Der}_A(B,M)\\
&\simeq\operatorname{Hom}_B(\Omega^1_{B/A},M).
\end{aligned}
$$

**逐阶提升.** 若核的平方非零，乘积中略去的项就可能留下来。例如把 $k[t]\to k$ 中的 $t\mapsto0$ 提升到 $k[\varepsilon]/(\varepsilon^3)$，分别取 $t\mapsto\varepsilon$ 和 $t\mapsto0$。两份提升之差把 $t^2$ 送到 $\varepsilon^2\ne0$，沿原映射的导子却必把它送到零。

若 $I^n=0$，可以从 $B'/I$ 出发，沿下列满射逐步尝试提升。
$$
B'/I^{j+1}\twoheadrightarrow B'/I^j
\quad(1\le j<n).
$$
每一步的核 $I^j/I^{j+1}$ 都平方为零，因为 $2j\ge j+1$。

## 关联

**形式光滑.** 现在取 $A=\mathbb Z$。取谱后，$p$ 给出[[square-zero-thickening|平方为零加厚]] $\operatorname{Spec}B\hookrightarrow\operatorname{Spec}B'$。在这里，集合值点函子之间的态射 $h\colon Y\to X$ 是[[formal-smoothness|形式光滑]]的，若对每个这样的扩张，下列映射都是满射。
$$
Y(B')\longrightarrow Y(B)\times_{X(B)}X(B').
$$

**合聚.** 取两条满射 $B'\to B$ 和 $B''\to B$，记 $P=B'\times_B B''$。将 $P$ 上的点限制到两边，得到下图。

![左边是 P 上的点，右边是在 B 上相合的两点，纵箭头来自 h。](#fig-3)
*方块是拉回，当且仅当对每个 $x\in X(P)$，位于它的两个限制上方且在 $B$ 上相合的两点，都能唯一地粘合成 $x$ 上方的点。*

若对任意两条满射都是拉回，就称 $h$ 为[[cohesive-morphism|合聚态射]]。若只要求两者的核都平方为零时成立，则称 $h$ 无穷小合聚。

## 补充

### 余切复形与扩张的分类

固定 $A$-代数 $B$ 和 $B$-模 $I$，并将每个扩张的核与 $I$ 等同。扩张之间的 $A$-代数同构须在核 $I$ 和商 $B$ 上都诱导恒等映射。这些平方为零扩张的同构类由 $\operatorname{Ext}^1_B(L_{B/A},I)$ 分类。这里 $L_{B/A}$ 是[[cotangent-complex|余切复形]]。给定一个扩张类，选取代表它的态射
$$
L_{B/A}\longrightarrow I[1].
$$
它对应一个取值于 $I[1]$ 的 $A$-导子 $d$。记零截面为 $s_0$，在[[animated-commutative-ring|生象 $A$-代数]]中作拉回。

![拉回方块的下边是导子 d，右边是零截面。两条投影分别是 p 与 q。](#fig-4)
*方块给出同伦 $d\circ p\simeq s_0\circ q$。再接上投影到 $B$ 的映射，就得到 $p\simeq q$。*

在底层导出 $A$-模上，$p$ 的纤维等价于 $s_0$ 的纤维，故有
$$
\operatorname{fib}(p)\simeq I[1][-1]\simeq I.
$$
由于 $B$ 与 $I$ 都是静止的，$B'$ 也是静止的。还要说明核的乘法为零。对右边的零截面取增广理想，得到 $0\to I[1]$。因此 $p$ 的核是 $0\times_{I[1]}0\simeq I$，它继承了 $I[1]$ 的零乘法。取 $d=s_0$ 就得到分裂扩张。

# square-zero extension

When we change $a,b$ in a commutative ring $B'$ to $a+x,b+y$, the product changes by
$$
(a+x)(b+y)-ab=ay+bx+xy.
$$
When does only $ay+bx$ remain? If $x$ and $y$ can be any elements of an ideal $I$, every pair of elements of $I$ must multiply to zero. In that case the quotient map from $B'$ to $B'/I$ is a **square-zero extension**.

## Definition

Let $A$ be a classical commutative ring. A surjection $p\colon B'\twoheadrightarrow B$ of commutative $A$-algebras is a **square-zero extension** of $B$ by $I$ if its kernel is $I$ and $I^2=0$. Thus we have an exact sequence
$$
0\longrightarrow I\longrightarrow B'\xrightarrow{p}B\longrightarrow0,
\qquad I^2=0.
$$
Taking $A=\mathbb Z$ recovers the case of commutative rings.

## Examples

**Squares of individual elements.** Requiring that each element of $I$ have square zero is weaker. Take
$$
B'=\mathbb F_2[x,y]/(x^2,y^2),\qquad I=(x,y).
$$
In characteristic $2$ the square of a sum is the sum of the squares, so every element of $I$ squares to zero. Yet $xy\ne0$, and the quotient map $B'\to\mathbb F_2$ is not a square-zero extension.

**Split extensions.** Given a $B$-module $M$, define multiplication on $B\oplus M$ by
$$
(b,m)(c,n)=(bc,bn+cm).
$$
The kernel of the projection onto $B$ is $0\oplus M$, which has square zero. The $A$-algebra section $s_0(b)=(b,0)$ splits the extension. For $M=B\varepsilon$ we get the [[dual-numbers|ring of dual numbers]] $B[\varepsilon]/(\varepsilon^2)$.

More generally, the first infinitesimal neighborhood of the origin in affine space over a field $k$ gives a split extension. Put $P=k[x_1,\ldots,x_n]$ and $\mathfrak m=(x_1,\ldots,x_n)$. The kernel of $P/\mathfrak m^2\twoheadrightarrow k$ is the [[cotangent-space|cotangent space]] $\mathfrak m/\mathfrak m^2\simeq k^n$ at the origin. Constant polynomials give a section.

**A nonsplit extension.** The kernel of reduction $\mathbb Z/4\twoheadrightarrow\mathbb F_2$ is generated by $2$, whose square is zero in $\mathbb Z/4$. A ring section $\sigma$ would give a contradiction in $\mathbb Z/4$,
$$
0=\sigma(1+1)=1+1=2.
$$

## Properties

**Action on the kernel.** The kernel $I$ of a square-zero extension $p\colon B'\to B$ is naturally a $B$-module. For $b\in B$ and $x\in I$, choose a lift $b'$ and set $b\cdot x=b'x$. Replacing $b'$ by another lift $b''$ changes the product by $(b''-b')x$, which vanishes since it belongs to $I^2$.

**Differences of lifts.** Given an $A$-algebra map $f\colon C\to B$, view $I$ as a $C$-module via $f$. A lift of $f$ to $B'$ is an $A$-algebra map making the triangle commute.

![The dashed lift from C to the extension ring must give f after projection.](#fig-1)
*For $C=B$ and $f=\mathrm{id}_B$, a lift is a section. Reduction modulo $2$ shows that lifts need not exist.*

If $\tilde f_1,\tilde f_2$ are lifts, their difference vanishes in $B$ and hence takes values in $I$. We now work with the underlying $A$-modules.

![The difference of the lifts factors uniquely through the kernel I.](#fig-2)
*The map $D$ is $A$-linear. To test whether it is a derivation we still have to evaluate it on products.*

Substitute $\tilde f_1=\tilde f_2+D$ into the product formula above. Since $D(c)D(c')=0$, only the two linear terms remain,
$$
D(cc')=f(c)D(c')+f(c')D(c).
$$
This is the Leibniz rule. Conversely, adding any [[derivation|$A$-derivation]] $D\colon C\to I$ to a lift gives another lift. Thus the set of lifts, if nonempty, is a torsor under $\operatorname{Der}_A(C,I)$.

**Sections and derivations.** For $p\colon B\oplus M\to B$ and $f=\mathrm{id}_B$, use $s_0$ as the initial choice of lift. Each element of the set $\operatorname{Sec}_A(p)$ of sections then has a unique expression $s(b)=(b,D(b))$. The universal property of [[kahler-differentials|Kähler differentials]] gives natural bijections
$$
\begin{aligned}
\operatorname{Sec}_A(p)&\simeq\operatorname{Der}_A(B,M)\\
&\simeq\operatorname{Hom}_B(\Omega^1_{B/A},M).
\end{aligned}
$$

**Successive lifts.** For a kernel with nonzero square the discarded product can survive. Lift $k[t]\to k$, $t\mapsto0$, to $k[\varepsilon]/(\varepsilon^3)$ by sending $t$ to $\varepsilon$ or to $0$. The difference sends $t^2$ to $\varepsilon^2\ne0$, whereas any derivation along the original map must kill it.

If $I^n=0$, we can start with $B'/I$ and try to lift one step at a time along the surjections
$$
B'/I^{j+1}\twoheadrightarrow B'/I^j
\quad(1\le j<n).
$$
Each kernel $I^j/I^{j+1}$ has square zero since $2j\ge j+1$.

## Connections

**Formal smoothness.** Now set $A=\mathbb Z$. Passing to spectra gives a [[square-zero-thickening|square-zero thickening]] $\operatorname{Spec}B\hookrightarrow\operatorname{Spec}B'$. Here a map $h\colon Y\to X$ of set-valued functors of points is [[formal-smoothness|formally smooth]] if the following map is surjective for every such extension.
$$
Y(B')\longrightarrow Y(B)\times_{X(B)}X(B').
$$

**Cohesiveness.** For surjections $B'\to B$ and $B''\to B$ write $P=B'\times_B B''$. Restricting a point over $P$ to the two sides gives the following square.

![Points over P on the left give compatible pairs on the right. The vertical maps come from h.](#fig-3)
*The square is a pullback when, for each $x\in X(P)$, any compatible pair over the restrictions of $x$ glues uniquely to a point over $x$.*

If the square is a pullback for every pair of surjections, $h$ is [[cohesive-morphism|cohesive]]. Requiring this only when both kernels have square zero gives infinitesimal cohesiveness.

## Supplements

### The cotangent complex and the classification of extensions

Fix an $A$-algebra $B$ and a $B$-module $I$, and identify the kernel of each extension with $I$. An isomorphism of extensions must induce the identity on both $I$ and $B$. Isomorphism classes of square-zero extensions are classified by $\operatorname{Ext}^1_B(L_{B/A},I)$. To construct an extension from a class, choose a morphism from the [[cotangent-complex|cotangent complex]] representing that class,
$$
L_{B/A}\longrightarrow I[1].
$$
This gives an $A$-derivation $d$ with values in $I[1]$. Write $s_0$ for the zero section and take the pullback in animated $A$-algebras.

![Pull back the zero section on the right along the derivation d at the bottom. The projections are p and q.](#fig-4)
*The square supplies a homotopy $d\circ p\simeq s_0\circ q$. Composing with projection to $B$ gives $p\simeq q$.*

On underlying derived $A$-modules the fiber of $p$ is the fiber of $s_0$. Hence
$$
\operatorname{fib}(p)\simeq I[1][-1]\simeq I.
$$
As $B$ and $I$ are discrete, so is $B'$. To see why the kernel has square zero, pass to augmentation ideals on the right. The zero section gives $0\to I[1]$. Thus the kernel of $p$ is $0\times_{I[1]}0\simeq I$, inheriting the zero multiplication on $I[1]$. Taking $d=s_0$ gives the split extension.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=large,row sep=large]
& B'\arrow[d,two heads,"p"]\\
C\arrow[ur,dashed,"\tilde f"]\arrow[r,"f"']&B
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=huge,row sep=large]
C\arrow[r,"\tilde f_1-\tilde f_2"]\arrow[d,dashed,"D"']&B'\\
I\arrow[ur,hook,"\iota"']&
\end{tikzcd}
```

```tikz fig-3
\begin{tikzcd}[column sep=large,row sep=large]
Y(P)\arrow[r,"\mathrm{res}"]\arrow[d,"h_P"']& Y(B')\times_{Y(B)}Y(B'')\arrow[d,"{h_{B'}\times h_{B''}}"]\\
X(P)\arrow[r,"\mathrm{res}"']&X(B')\times_{X(B)}X(B'')
\end{tikzcd}
```

```tikz fig-4
\begin{tikzcd}[column sep=3.6em, row sep=2.5em]
B' \arrow[r, "q"] \arrow[d, "p"'] \arrow[dr, phantom, "\lrcorner", very near start] & B \arrow[d, "s_0"] \\
B \arrow[r, "d"'] & {B \oplus I[1]}
\end{tikzcd}
```

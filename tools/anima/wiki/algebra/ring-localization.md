+++
order = 4
catalog_order = 346
related = ["principal-open", "residue-field", "prime-ideal", "flatness", "extension-of-scalars", "i-local-module"]
tags = ["G9ZR", "GVRQ"]
+++

# 局部化（交换环）

从整数环出发，添入 $1/2$，就得到一个能用 $2$ 作除法的环。反复除以 $2$，可以得到分母是 $2$ 的任意次幂的分数。这样的分数已经构成一个环，
$$
\mathbb Z[1/2]=\left\{\frac{a}{2^n}\ \middle|\ a\in\mathbb Z,\ n\ge0\right\}.
$$
这个环里仍然没有 $1/3$。

一般地，给交换环中的一部分元素添上逆元，就称为**局部化**。要把原来的元素写成 $a/1$，就要允许 $1$ 作分母。要把 $a/s$ 与 $b/t$ 相乘，就还要允许 $st$ 作分母。

## 定义

设 $A$ 是交换环，$S\subseteq A$ 是**乘性子集**，即 $1\in S$ 且 $S$ 对乘法封闭。$A$ 对 $S$ 的**局部化**是交换环 $S^{-1}A$，连同环同态 $\iota\colon A\to S^{-1}A$，满足以下条件。

对每个 $s\in S$，$\iota(s)$ 都可逆。若到交换环 $B$ 的环同态 $\varphi\colon A\to B$ 也把 $S$ 的元素都映到可逆元，则存在唯一的环同态 $\widetilde\varphi$ 使下图交换。

![从 A 到 B 的同态经由 A 对 S 的局部化唯一分解。](#fig-1)
*虚线表示 $\varphi$ 沿 $\iota$ 的唯一延拓，满足 $\widetilde\varphi\circ\iota=\varphi$。*

对 $a\in A$ 和 $s\in S$，记 $a/s=\iota(a)\iota(s)^{-1}$。若 $S=\{1,f,f^2,\ldots\}$，也把 $S^{-1}A$ 记作 $A_f$ 或 $A[1/f]$。

## 例子

**去掉纵轴.** 设 $k$ 是域，$A=k[x,y]/(xy)$ 是两条坐标轴之并的坐标环。在 $A$ 中，$xy=0$，但 $y\ne 0$。一旦使 $x$ 可逆，就有 $y=x^{-1}(xy)=0$。于是
$$
A[1/x]\cong k[x,x^{-1}].
$$

![左边是两条相交的坐标轴，右边是去掉原点的横轴，箭头从右指向左。](#fig-2)
*主开集 $D(x)$ 是去掉原点的横轴。向左的箭头 $j$ 表示由局部化同态 $A\to A[1/x]$ 诱导的开浸入。*

在任意交换 $k$-代数 $R$ 上，[[principal-open|主开集]] $D(x)$ 的点恰为 $(a,0)$，其中 $a\in R^\times$。

**清分母.** 上例中 $y/1=0/1$，两个分子在 $A$ 中却不同。若只用交叉相乘 $ta=sb$ 判断 $a/s$ 与 $b/t$ 是否相等，所得关系 $\sim$ 连传递性都不满足。事实上，
$$
\frac01\sim\frac0x,\qquad\frac0x\sim\frac y1,\qquad\frac01\not\sim\frac y1.
$$
中间一步用了 $xy=0$。两个分子只要再乘以允许作分母的 $x$ 就相等了。

## 性质

**分式的构造.** 对一般的 $A$ 和 $S$，把形式分式 $a/s$ 按如下关系取等价类。
$$
\frac{a}{s}=\frac{b}{t}\quad\Longleftrightarrow\quad \exists u\in S,\ u(ta-sb)=0.
$$
加法和乘法沿用通常的分式运算。映射 $\iota(a)=a/1$ 使每个 $s\in S$ 都有逆元 $1/s$。给定定义中的 $\varphi$，分式相等条件中的 $u$ 在 $B$ 中的像也可逆，所以
$$
\widetilde\varphi(a/s)=\varphi(a)\varphi(s)^{-1}
$$
与分式的写法无关。这个公式给出所需的环同态，也说明它是唯一的。

**典范同态.** 令 $b=0$、$s=t=1$，得到
$$
\ker\iota=\{a\in A\mid \exists u\in S,\ ua=0\}.
$$
所以 $\iota$ 是单射当且仅当乘以 $S$ 中的任一元素都是单射。若 $0\in S$，取 $u=0$ 就知 $S^{-1}A$ 是零环。

由延拓的唯一性，$\iota$ 在交换环范畴中总是满态射，尽管它未必是满射，例如 $\mathbb Z\to\mathbb Z[1/2]$。

**局部化后的素理想.** 将 $S^{-1}A$ 的[[prime-ideal|素理想]] $Q$ 收缩为 $\iota^{-1}(Q)$，给出如下保序双射。
$$
\operatorname{Prim}(S^{-1}A) \;\xrightarrow{\;\sim\;}\; \bigl\{\mathfrak{p}\in\operatorname{Prim}(A) \;\big|\; \mathfrak{p}\cap S = \varnothing\bigr\}.
$$
它的逆映射是扩张 $\mathfrak p\mapsto S^{-1}\mathfrak p$。

**素谱中的像.** 取 $S=\{1,f,f^2,\ldots\}$ 时，由泛性质有 $A_f\cong A[z]/(fz-1)$。这是主开集 $D(f)$ 的坐标环，相应的开浸入是有限表现的。

对一般的乘性子集，素谱中的像未必是开集。取 $S=A\setminus\mathfrak p$ 时，所得局部环 $A_{\mathfrak p}$ 的谱在 $\operatorname{Prim}(A)$ 中的像是 $\bigcap_{f\notin\mathfrak p}D(f)$。例如在 $\operatorname{Prim}(k[t])$ 上取 $\mathfrak p=(0)$，这个交只含泛点，而每个非空开集都含有闭点。

**模的局部化与平坦性.** 对任意 $A$-模 $M$ 有 $S^{-1}M\cong M\otimes_A S^{-1}A$。若 $M\hookrightarrow N$ 是单射，且 $m/s$ 在 $S^{-1}N$ 中为零，则某个 $u\in S$ 使 $um$ 在 $N$ 中为零，故它在 $M$ 中也为零。于是局部化保持单射，再由[[tensor-product|张量积]]的右正合性可知 $S^{-1}A$ 在 $A$ 上平坦。

**取商与幂零根.** 设 $I\subseteq A$ 是理想，$\bar S$ 是 $S$ 在 $A/I$ 中的像。局部化与取商、取幂零根都交换。
$$
(S^{-1}A)/(S^{-1}I)\cong\bar S^{-1}(A/I).
$$

$$
\operatorname{Nil}(S^{-1}A)=S^{-1}\operatorname{Nil}(A).
$$
第一个同构由两种构造的泛性质给出。对第二个等式，若 $(a/s)^n=0$，则有 $u\in S$ 使 $ua^n=0$，所以 $ua$ 幂零，且 $a/s=ua/(us)$。

## 关联

**主开集的并.** 在两条坐标轴的例子中，同时使 $x,y$ 可逆会使 $xy=0$ 可逆，所得的环就是零环。这对应于 $D(x)\cap D(y)=\varnothing$。若只想去掉原点，就要取开子概形的并 $U=D(x)\cup D(y)$。

对测试环 $R$，$U(R)$ 可能严格大于 $D(x)(R)\cup D(y)(R)$。例如取 $R=k\times k$，令
$$
a=(1,0),\qquad b=(0,1).
$$
虽然 $ab=0$，且 $a,b$ 都不可逆，但 $a+b=1$。在 $\operatorname{Spec}R$ 的两个分支上，分别有 $a=1$ 和 $b=1$。所以 $(a,b)$ 是 $U$ 的 $R$-点，却既不属于 $D(x)(R)$，也不属于 $D(y)(R)$。

一般地，对有限子集 $I\subseteq A$，可用 [[i-local-module|$I$-局部模]]描述 $\bigcup_{f\in I}D(f)$ 上的拟凝聚模。给定 $A$-模同态 $h\colon P\to Q$，若对每个 $f\in I$，$h_f$ 都是同构，则对每个 $I$-局部模 $M$ 有双射
$$
h^*\colon\operatorname{Hom}_A(Q,M)\xrightarrow{\sim}\operatorname{Hom}_A(P,M).
$$

**范畴的局部化.** 环的局部化使指定的元素可逆，[[category-localization|范畴的局部化]]则使指定的态射成为等价。构造母题空间时，在光滑概形的生象值 Nisnevich 层范畴中反演投影 $X\times\mathbb A^1\to X$ 所诱导的态射。

## 补充

### 理想经局部化再收缩可能变大。为什么与 $S$ 不相交的素理想会保持不变？

1. **理想的 $S$-饱和化.** 记局部化同态为 $\iota\colon A\to S^{-1}A$。理想 $I$ 扩张后再收缩，得到
$$
\iota^{-1}(S^{-1}I)=I^{\mathrm{sat}}_S=\{a\in A\mid\exists t\in S,\ ta\in I\}.
$$
事实上，若 $a/1=x/s$，其中 $x\in I$、$s\in S$，则有 $u\in S$ 使 $u(sa-x)=0$。取 $t=us$ 就得 $ta=ux\in I$。反过来，若 $ta\in I$，则 $a/1=ta/t\in S^{-1}I$。例如，在 $\mathbb Z$ 中取 $S=\{2^n\mid n\ge0\}$，则 $6\mid 2^na$ 对某个 $n$ 成立当且仅当 $3\mid a$，所以 $(6)$ 的饱和化是 $(3)$。

2. **与 $S$ 不相交的素理想.** 若素理想 $\mathfrak p$ 满足 $\mathfrak p\cap S=\varnothing$，则 $t\in S$ 且 $ta\in\mathfrak p$ 蕴含 $a\in\mathfrak p$，故 $\iota^{-1}(S^{-1}\mathfrak p)=\mathfrak p$。商环 $(S^{-1}A)/(S^{-1}\mathfrak p)$ 是整环 $A/\mathfrak p$ 在 $S$ 的像处的局部化。由于分母都非零，商环仍是整环，故 $S^{-1}\mathfrak p$ 是素理想。

3. **先收缩再扩张.** 取 $S^{-1}A$ 的素理想 $Q$。因为 $s/1$ 是单位，$\mathfrak p=\iota^{-1}(Q)$ 与 $S$ 不相交，且
$$
a/s\in Q\quad\Longleftrightarrow\quad a/1\in Q\quad\Longleftrightarrow\quad a\in\mathfrak p.
$$
因此 $S^{-1}\mathfrak p=Q$。这就证明了扩张和收缩互逆。

# localization (rings)

Adjoining $1/2$ to the integers lets us divide by $2$. Repeated division produces fractions whose denominators are powers of $2$. These fractions already form a ring,
$$
\mathbb Z[1/2]=\left\{\frac{a}{2^n}\ \middle|\ a\in\mathbb Z,\ n\ge0\right\}.
$$
This ring still does not contain $1/3$.

More generally, adjoining inverses to a chosen collection of elements of a commutative ring is called **localization**. To write an element as $a/1$ we allow $1$ as a denominator. To multiply $a/s$ by $b/t$ we also allow the denominator $st$.

## Definition

Let $A$ be a commutative ring and let $S\subseteq A$ be a **multiplicative subset**, so $1\in S$ and $S$ is closed under multiplication. The **localization** of $A$ at $S$ is a commutative ring $S^{-1}A$ together with a ring map $\iota\colon A\to S^{-1}A$ satisfying the following conditions.

Each $\iota(s)$ for $s\in S$ is a unit. For every map of commutative rings $\varphi\colon A\to B$ that also sends each element of $S$ to a unit, there is a unique ring map $\widetilde\varphi$ making the diagram commute.

![The map from A to B factors uniquely through the localization of A at S.](#fig-1)
*The dashed arrow is the unique extension of $\varphi$ along $\iota$, so $\widetilde\varphi\circ\iota=\varphi$.*

For $a\in A$ and $s\in S$, write $a/s=\iota(a)\iota(s)^{-1}$. If $S=\{1,f,f^2,\ldots\}$, write $A_f$ or $A[1/f]$ for $S^{-1}A$.

## Examples

**Removing the vertical axis.** Let $k$ be a field. The union of the coordinate axes has coordinate ring $A=k[x,y]/(xy)$. Here $xy=0$ but $y\ne 0$. Once $x$ is invertible we have $y=x^{-1}(xy)=0$, so
$$
A[1/x]\cong k[x,x^{-1}].
$$

![The punctured horizontal axis on the right maps into the union of the axes on the left.](#fig-2)
*The principal open $D(x)$ is the horizontal axis without the origin. The arrow $j$ pointing left is the open immersion induced by $A\to A[1/x]$.*

For any commutative $k$-algebra $R$, the $R$-points of the [[principal-open|principal open]] $D(x)$ are precisely the pairs $(a,0)$ with $a\in R^\times$.

**Clearing denominators.** In this example $y/1=0/1$ even though the numerators differ in $A$. Testing $a/s\sim b/t$ by cross multiplication alone, $ta=sb$, does not even give a transitive relation. Indeed,
$$
\frac01\sim\frac0x,\qquad\frac0x\sim\frac y1,\qquad\frac01\not\sim\frac y1.
$$
The middle comparison uses $xy=0$. The two numerators $y$ and $0$ agree after multiplication by the allowed denominator $x$.

## Properties

**Construction by fractions.** For general $A$ and $S$, take equivalence classes of formal fractions under the relation
$$
\frac{a}{s}=\frac{b}{t}\quad\Longleftrightarrow\quad \exists u\in S,\ u(ta-sb)=0.
$$
Add and multiply fractions as usual. Under $\iota(a)=a/1$ each $s\in S$ acquires the inverse $1/s$. For $\varphi$ as in the definition, the image of the extra factor $u$ is also invertible in $B$. Hence
$$
\widetilde\varphi(a/s)=\varphi(a)\varphi(s)^{-1}
$$
is independent of the choice of representative. This formula gives the required ring map and proves uniqueness.

**The canonical map.** Setting $b=0$ and $s=t=1$ gives
$$
\ker\iota=\{a\in A\mid \exists u\in S,\ ua=0\}.
$$
Thus $\iota$ is injective precisely when multiplication by each element of $S$ is injective. If $0\in S$, taking $u=0$ gives the zero ring.

Uniqueness of the extension makes $\iota$ an epimorphism of commutative rings, even when it is not surjective, as in $\mathbb Z\to\mathbb Z[1/2]$.

**Prime ideals after localization.** Contracting a [[prime-ideal|prime ideal]] $Q$ of $S^{-1}A$ to $\iota^{-1}(Q)$ gives the following order-preserving bijection.
$$
\operatorname{Prim}(S^{-1}A) \;\xrightarrow{\;\sim\;}\; \bigl\{\mathfrak{p}\in\operatorname{Prim}(A) \;\big|\; \mathfrak{p}\cap S = \varnothing\bigr\}.
$$
Its inverse is extension, $\mathfrak p\mapsto S^{-1}\mathfrak p$.

**The image need not be open.** For $S=\{1,f,f^2,\ldots\}$, the universal property identifies $A_f$ with $A[z]/(fz-1)$. This is the coordinate ring of the principal open $D(f)$, and the open immersion is of finite presentation.

For $S=A\setminus\mathfrak p$, the spectrum of the local ring $A_{\mathfrak p}$ has image $\bigcap_{f\notin\mathfrak p}D(f)$ in $\operatorname{Prim}(A)$. For $\mathfrak p=(0)$ in $\operatorname{Prim}(k[t])$ the intersection contains only the generic point, whereas every nonempty open contains a closed point.

**Localization of modules and flatness.** For every $A$-module $M$ we have $S^{-1}M\cong M\otimes_A S^{-1}A$. Given an injection $M\hookrightarrow N$, if $m/s$ vanishes in $S^{-1}N$, some $u\in S$ kills $m$ in $N$ and hence in $M$. Thus localization preserves injections. Right exactness of [[tensor-product|tensor products]] now gives flatness of $S^{-1}A$ over $A$.

**Quotients and nilradicals.** For an ideal $I\subseteq A$, let $\bar S$ be the image of $S$ in $A/I$. Localization commutes with both operations.
$$
(S^{-1}A)/(S^{-1}I)\cong\bar S^{-1}(A/I).
$$

$$
\operatorname{Nil}(S^{-1}A)=S^{-1}\operatorname{Nil}(A).
$$
The first isomorphism follows from the two universal properties. For the second identity, if $(a/s)^n=0$, some $u\in S$ satisfies $ua^n=0$. Thus $ua$ is nilpotent and $a/s=ua/(us)$.

## Connections

**Unions of principal opens.** In the example of the coordinate axes, inverting both $x$ and $y$ makes $xy=0$ a unit and gives the zero ring. This corresponds to $D(x)\cap D(y)=\varnothing$. To remove just the origin we take the union $U=D(x)\cup D(y)$ of open subschemes.

For a test ring $R$, the set $U(R)$ can be strictly larger than $D(x)(R)\cup D(y)(R)$. Take $R=k\times k$ and set
$$
a=(1,0),\qquad b=(0,1).
$$
We have $ab=0$ and neither element is a unit, yet $a+b=1$. On one component of $\operatorname{Spec}R$ we have $a=1$, and on the other we have $b=1$. Thus $(a,b)$ lies in $U(R)$ but in neither $D(x)(R)$ nor $D(y)(R)$.

For a finite subset $I\subseteq A$, one can describe quasi-coherent modules on $\bigcup_{f\in I}D(f)$ using [[i-local-module|$I$-local modules]]. If a map $h\colon P\to Q$ of $A$-modules induces an isomorphism $h_f$ for each $f\in I$, then for each $I$-local module $M$ we have a bijection
$$
h^*\colon\operatorname{Hom}_A(Q,M)\xrightarrow{\sim}\operatorname{Hom}_A(P,M).
$$

**Categorical localization.** Localization of a ring makes specified elements invertible. [[category-localization|Localization of a category]] makes specified morphisms equivalences. In constructing motivic spaces, one inverts the maps induced by the projections $X\times\mathbb A^1\to X$ in the category of anima-valued Nisnevich sheaves on smooth schemes.

## Supplements

### Why does extension followed by contraction preserve primes disjoint from $S$ even though it can enlarge other ideals?

1. **The $S$-saturation of an ideal.** For the localization map $\iota\colon A\to S^{-1}A$, extending and contracting an ideal $I$ gives
$$
\iota^{-1}(S^{-1}I)=I^{\mathrm{sat}}_S=\{a\in A\mid\exists t\in S,\ ta\in I\}.
$$
Indeed, if $a/1=x/s$ with $x\in I$ and $s\in S$, some $u\in S$ satisfies $u(sa-x)=0$. Taking $t=us$ gives $ta=ux\in I$. Conversely, if $ta\in I$, then $a/1=ta/t\in S^{-1}I$. For example, in $\mathbb Z$ let $S=\{2^n\mid n\ge0\}$. Then $6\mid 2^na$ for some $n$ exactly when $3\mid a$, so the saturation of $(6)$ is $(3)$.

2. **Primes disjoint from $S$.** For a prime $\mathfrak p$ disjoint from $S$, the conditions $t\in S$ and $ta\in\mathfrak p$ imply $a\in\mathfrak p$. Hence $\iota^{-1}(S^{-1}\mathfrak p)=\mathfrak p$. The quotient $(S^{-1}A)/(S^{-1}\mathfrak p)$ localizes the domain $A/\mathfrak p$ at nonzero elements, so it remains a domain and $S^{-1}\mathfrak p$ is prime.

3. **Contraction followed by extension.** Let $Q$ be a prime of $S^{-1}A$. Since every $s/1$ is a unit, $\mathfrak p=\iota^{-1}(Q)$ is disjoint from $S$ and
$$
a/s\in Q\quad\Longleftrightarrow\quad a/1\in Q\quad\Longleftrightarrow\quad a\in\mathfrak p.
$$
Hence $S^{-1}\mathfrak p=Q$. This proves that extension and contraction are inverse.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=4.5em, row sep=2.7em]
A \arrow[r, "\iota"] \arrow[dr, "\varphi"'] & S^{-1}A \arrow[d, dashed, draw=teal!65!black, text=teal!65!black, "{\exists!\,\tilde{\varphi}}"] \\
& B
\end{tikzcd}
```

```tikz fig-2
\begin{tikzpicture}[scale=0.98, >=Latex]
  % Left: Spec k[x,y]/(xy)
  \fill[teal!8, rounded corners=4pt] (-1.95,-1.25) rectangle (1.95,1.45);
  \draw[teal!65!black, very thick] (-1.65,0) -- (1.65,0);
  \draw[red!62!black, dashed, very thick] (0,-1.0) -- (0,1.2);
  \fill[red!62!black] (0,0) circle (2.2pt);
  \node[right,text=red!62!black] at (0.08,0.92) {$x=0$};
  \node[below, font=\normalsize] at (0,-1.30) {$\operatorname{Spec} A$};
  % Middle localization arrow
  \draw[->, thick, teal!65!black] (3.55,0.1) -- node[above] {$j$} (2.25,0.1);
  % Right: D(x) = Spec k[x, x^{-1}]
  \begin{scope}[shift={(5.75,0)}]
    \fill[teal!8, rounded corners=4pt] (-1.95,-1.25) rectangle (1.95,1.45);
    \draw[teal!65!black, very thick] (-1.65,0) -- (1.65,0);
    \draw[red!62!black, very thick, fill=white] (0,0) circle (2.5pt);
    \node[above, font=\normalsize, text=teal!65!black] at (0,0.28) {$y = 0$};
    \node[below, font=\normalsize] at (0,-1.30) {$D(x)$};
  \end{scope}
\end{tikzpicture}
```

+++
order = 4
catalog_order = 346
related = ["principal-open", "residue-field", "prime-ideal", "flatness", "extension-of-scalars", "i-local-module"]
tags = ["G9ZR", "GVRQ"]
keywords = ["localization (rings)", "localisation (commutative rings)", "multiplicative set", "乘法子集", "理想的饱和化", "saturation of an ideal"]

[[references]]
author = "The Stacks Project Authors"
title = "Localization"
url = "https://stacks.math.columbia.edu/tag/00CM"
lang = "en"
locators = [{ locator = "§10.9, in particular 10.9.3, 10.9.12 and 10.9.14" }]

[[references]]
author = "The Stacks Project Authors"
title = "The spectrum of a ring"
url = "https://stacks.math.columbia.edu/tag/00DY"
lang = "en"
locators = [{ locator = "Lemmas 10.17.5–6" }]

[[references]]
author = "The Stacks Project Authors"
title = "Flat modules and flat ring maps"
url = "https://stacks.math.columbia.edu/tag/00H9"
lang = "en"
locators = [{ locator = "Lemma 10.39.18" }]
+++

# 局部化（交换环）

交换环的**局部化**使我们能用指定的元素作分母。

例如，给整数环添上 $1/2$。取 $1/2$ 的各次幂，再乘以整数，便得到形如 $a/2^n$ 的分数。这样的分数相加、相乘，分母仍可取成 $2$ 的幂，所以它们已经构成环
$$
\mathbb Z[1/2]=\left\{\frac{a}{2^n}\ \middle|\ a\in\mathbb Z,\ n\ge 0\right\}.
$$
这个环里仍然没有 $1/3$，因为 $3$ 不整除 $2$ 的任何次幂。

在 $\mathbb Q$ 里也能除以 $2$。既然如此，为什么还要单独考虑 $\mathbb Z[1/2]$？

设 $B$ 是交换环，$\varphi\colon\mathbb Z\to B$ 是保单位的环同态，且 $\varphi(2)$ 可逆。若能把 $\varphi$ 延拓到 $\mathbb Z[1/2]$，这个延拓就得把 $1/2$ 送到 $\varphi(2)$ 的逆元。因此延拓至多有一种，它必须满足
$$
\frac{a}{2^n}\longmapsto\varphi(a)\varphi(2)^{-n}.
$$
把同一个分数的两种写法通分，就能看出这个公式给出的值与写法无关。所得映射保持加法、乘法和单位元，又把每个整数 $a$ 送到 $\varphi(a)$，所以它确实给出了所求的延拓。

要把 $\varphi$ 延拓到 $\mathbb Q$，还得要求每个非零整数的像都可逆。延拓到 $\mathbb Z[1/2]$ 则只须 $\varphi(2)$ 可逆。一般地，能否把环同态延拓到局部化所得的环，就看它是否把指定的分母都映到可逆元。

## 定义

::: definition [乘性子集] {#def-multiplicative-subset}
设 $A$ 是交换环。若子集 $S\subseteq A$ 满足
$$
1\in S,\qquad s,t\in S\ \Longrightarrow\ st\in S,
$$
就称 $S$ 为 $A$ 的**乘性子集**。
:::

用 $S$ 中的元素作分母，首先要能把 $a\in A$ 写成 $a/1$。而把 $a/s$ 和 $b/t$ 相乘时，还要能用 $st$ 作分母。

::: definition [局部化] {#def-localization}
设 $S$ 是交换环 $A$ 的乘性子集。$A$ 对 $S$ 的**局部化**是交换环 $S^{-1}A$ 连同环同态 $\iota\colon A\to S^{-1}A$，满足以下泛性质。

对每个 $s\in S$，$\iota(s)$ 都可逆。设 $B$ 是交换环。若环同态 $\varphi\colon A\to B$ 也把 $S$ 中的元素都映到可逆元，则存在唯一的环同态 $\widetilde\varphi\colon S^{-1}A\to B$ 使下图交换。

![若同态 φ 把 S 中的元素都映到可逆元，它就经由局部化唯一分解。](#fig-1)
*虚线表示 $\varphi$ 沿 $\iota$ 的唯一延拓，满足 $\widetilde\varphi\circ\iota=\varphi$。*
:::

对 $a\in A$ 和 $s\in S$，把 $\iota(a)\iota(s)^{-1}$ 记作 $a/s$。和整数环的例子一样，延拓在分式上的取值只能是
$$
\widetilde\varphi(a/s)=\varphi(a)\varphi(s)^{-1}.
$$
当 $S=\{1,f,f^2,\ldots\}$ 时，也把 $S^{-1}A$ 记作 $A_f$ 或 $A[1/f]$。

## 例子

**去掉纵轴.** 从 $\mathbb Z$ 到 $\mathbb Z[1/2]$ 的自然同态是单射。但在有零因子的环中，原来不同的元素在局部化后可能有相同的像。

设 $k$ 是域。两条坐标轴之并的坐标环是 $A=k[x,y]/(xy)$。在 $A$ 中，$x$ 和 $y$ 都非零，乘积却为零，所以它们都是零因子。使 $x$ 可逆以后，$y$ 的像就只能是零，因为
$$
\frac y1=\frac1x\cdot\frac{xy}1=0.
$$
因此 $A[1/x]\cong k[x,x^{-1}]$。从几何上看，这一步去掉了 $x=0$ 的整条纵轴，原点也随之去掉了。

![左边是两条相交的坐标轴，右边是去掉原点的横轴，箭头从右指向左。](#fig-2)
*右边的主开集 $D(x)$ 是去掉原点的横轴。环同态 $A\to A[1/x]$ 取谱后给出向左的开浸入 $j$。*

对任意交换 $k$-代数 $R$，两轴之并的 $R$-点是满足 $ab=0$ 的数对 $(a,b)\in R^2$。这样的点落在[[principal-open|主开集]] $D(x)$ 中，当且仅当 $a$ 在 $R$ 中可逆，此时必有 $b=0$。

**交叉相乘.** 上例中，$y/1$ 与 $0/1$ 在 $A[1/x]$ 中相等。可是在原环 $A$ 中，交叉相乘得到的 $y$ 和 $0$ 并不相等。

若照搬整数分数的判据，要求两个交叉乘积相等，所得关系连传递性都不满足。用有序对 $(a,s)$ 表示分子为 $a$、分母为 $s$ 的形式分式，暂用 $(a,s)\sim_0(b,t)$ 表示 $ta=sb$。比较 $y/1$、$0/x$ 和 $0/1$ 这三个形式分式，得到
$$
\begin{gathered}
(y,1)\sim_0(0,x),\qquad
(0,x)\sim_0(0,1),\\
(y,1)\not\sim_0(0,1).
\end{gathered}
$$
第一对用到 $xy=0$，第二对的交叉乘积都是零。比较首尾两个分式时，交叉乘积的差是 $y$，再乘上中间的分母 $x$ 才为零。

## 性质

**分式的构造.** 一般地，设 $A$ 是交换环，$S$ 是乘性子集。上例提示我们，两个交叉乘积的差在 $A$ 中未必为零，只要乘上某个允许的分母后为零就够了。因此在 $A\times S$ 上规定
$$
\begin{gathered}
(a,s)\sim(b,t)\\
\Longleftrightarrow\quad
\exists u\in S,\quad u(ta-sb)=0.
\end{gathered}
$$

这个关系自反且对称。为验证传递性，设 $(a,s)\sim(b,t)$ 且 $(b,t)\sim(c,r)$。取 $u,v\in S$ 使 $u(ta-sb)=0$ 且 $v(rb-tc)=0$，则
$$
\begin{aligned}
uvt(ra-sc)
&=uvr(ta-sb)\\
&\quad+uvs(rb-tc)\\
&=0.
\end{aligned}
$$
这里不必约去中间的分母 $t$，因为 $uvt$ 本身就在 $S$ 中。所以 $(a,s)\sim(c,r)$。

把 $(a,s)$ 的等价类记作 $a/s$。按这个判据，上例中的三个形式分式都代表同一个元素。分式的加法和乘法仍按通常的法则定义为
$$
\begin{aligned}
\frac as+\frac bt&=\frac{ta+sb}{st},\\
\frac as\cdot\frac bt&=\frac{ab}{st}.
\end{aligned}
$$
若 $(a,s)\sim(b,t)$，取 $u\in S$ 使 $u(ta-sb)=0$。把 $a/s$ 和 $b/t$ 各加上 $c/r$，所得两个分式的交叉乘积之差是 $r^2(ta-sb)$。若改为各乘以 $c/r$，这个差就是 $cr(ta-sb)$。两个差乘上 $u$ 都为零，故运算与代表元的选取无关。

这些等价类构成交换环，典范同态 $\iota$ 把 $a$ 映到 $a/1$。对 $s\in S$，$s/1$ 的逆元是 $1/s$。若环同态 $\varphi\colon A\to B$ 把 $S$ 中的元素都映到可逆元，由 $u(ta-sb)=0$ 和 $\varphi(u)$ 可逆就有
$$
\varphi(a)\varphi(s)^{-1}
=\varphi(b)\varphi(t)^{-1}.
$$
所以延拓公式给出的值与分式的写法无关。由加法和乘法公式可知，它确实给出 $\varphi$ 的延拓。又因为每个分式都能写成 $(a/1)(s/1)^{-1}$，延拓是唯一的。这样构造的环便是 $S^{-1}A$。

**典范同态的核.** 由 $a/1=0/1$ 的判据，
$$
\ker\iota=\{a\in A\mid\exists u\in S,\ ua=0\}.
$$
因此 $\iota$ 是单射，当且仅当对每个 $s\in S$，在 $A$ 中乘以 $s$ 都是单射。特别地，$1/1=0/1$ 当且仅当 $0\in S$，这也正是 $S^{-1}A$ 为零环的条件。

**满态射.** 若两个环同态 $S^{-1}A\to B$ 与 $\iota$ 复合后相等，它们就延拓了同一个环同态，因而相等。这说明 $\iota$ 在经典交换环范畴中是满态射。它作为集合之间的映射却未必是满射，例如 $1/2$ 不在 $\mathbb Z\to\mathbb Z[1/2]$ 的像中。

**素理想的对应.** 设 $Q$ 是 $S^{-1}A$ 的[[prime-ideal|素理想]]。它在 $A$ 中的原像 $\iota^{-1}(Q)$ 仍是素理想，称为 $Q$ 在 $A$ 中的收缩。由于 $Q$ 不含可逆元，$\iota^{-1}(Q)$ 与 $S$ 不交。

反过来，若 $A$ 的素理想 $\mathfrak p$ 与 $S$ 不交，它在 $S^{-1}A$ 中生成的理想 $S^{-1}\mathfrak p$ 仍是素理想，称为 $\mathfrak p$ 的扩张。收缩和扩张给出互逆的保序双射
$$
\begin{aligned}
Q&\longmapsto\iota^{-1}(Q),\\
\mathfrak p&\longmapsto S^{-1}\mathfrak p.
\end{aligned}
$$

**素谱中的像.** 态射 $\operatorname{Spec}(S^{-1}A)\to\operatorname{Spec}A$ 把每个素理想送到它的收缩。当 $S=\{1,f,f^2,\ldots\}$ 时，像恰好由不含 $f$ 的素理想组成，也就是主开集 $D(f)$。要使 $f$ 可逆，只须添入 $z$ 并要求 $fz=1$，所以
$$
A_f\cong A[z]/(fz-1).
$$
这就是 $D(f)$ 的坐标环，开浸入 $D(f)\hookrightarrow\operatorname{Spec}A$ 是有限表现的。前面去掉纵轴就是取 $f=x$ 的情形。

对一般的 $S$，素理想与 $S$ 不交，恰好是说它属于每个 $D(s)$，其中 $s\in S$。因此上述态射的像为
$$
\bigcap_{s\in S}D(s).
$$
这个交未必是开集。取 $S=A\setminus\mathfrak p$，就得到[[local-ring|局部环]] $A_{\mathfrak p}$。这时留下的恰是满足 $\mathfrak q\subseteq\mathfrak p$ 的素理想 $\mathfrak q$。例如在 $k[t]$ 中取 $\mathfrak p=(0)$，就只留下泛点。这个单点集不是开集，因为仿射直线的每个非空开集都含有闭点。事实上，在这样的开集中取非空主开集 $D(g)$，多项式 $1+tg$ 的任一不可约因子都与 $g$ 互素，因而给出 $D(g)$ 中的闭点。

**模的局部化与平坦性.** 对 $A$-模 $M$，也可以让 $S$ 中的元素作分母。把分子换成模中的元素，沿用上面的等价关系，就得到 $S^{-1}M$。这相当于沿 $\iota$ 作[[extension-of-scalars|纯量扩张]]，有自然同构
$$
\begin{aligned}
M\otimes_A S^{-1}A &\xrightarrow{\sim} S^{-1}M,\\
m\otimes(a/s)&\longmapsto am/s.
\end{aligned}
$$
逆映射把 $m/s$ 送到 $m\otimes(1/s)$。

若 $M\hookrightarrow N$ 是单射，且 $m/s$ 在 $S^{-1}N$ 中的像为零，则某个 $u\in S$ 使 $um$ 在 $N$ 中的像为零。由单射性，$um$ 在 $M$ 中也为零，故 $m/s=0$。因此局部化保持单射。再由[[tensor-product|张量积]]的右正合性可知，局部化是正合函子，即 $S^{-1}A$ 在 $A$ 上[[flatness|平坦]]。

**局部化与取商.** 设 $I\subseteq A$ 是理想，$\bar S$ 是 $S$ 在 $A/I$ 中的像。要让 $I$ 中的元素都映到零，又让 $S$ 中的元素都映到可逆元，可以先取商再作局部化，也可以先作局部化再取商。

![横向取商，纵向局部化。右下角的环同时满足两个要求。](#fig-quotient)
*这个方块是交换环范畴中的推出。右下角也可写成 $(S^{-1}A)/(S^{-1}I)$。*

用横线表示在 $A/I$ 中的像，方块下边的同态就把 $a/s$ 送到 $\bar a/\bar s$。它是满射，核为 $S^{-1}I$，所以
$$
(S^{-1}A)/(S^{-1}I)\cong\bar S^{-1}(A/I).
$$

**幂零根.** 若 $a$ 幂零，则 $a/s$ 也幂零。反过来，若 $(a/s)^n=0$，则存在 $u\in S$ 使 $ua^n=0$。于是
$$
(ua)^n=u^{n-1}(ua^n)=0.
$$
把 $a/s$ 写成 $ua/(us)$，分子就是幂零元。因此
$$
\operatorname{Nil}(S^{-1}A)=S^{-1}\operatorname{Nil}(A).
$$

## 关联

**主开集的并与交.** 回到两条坐标轴。若同时使 $x$ 和 $y$ 可逆，乘积 $xy=0$ 也就可逆，所得的环是零环。这对应于 $D(x)\cap D(y)=\varnothing$。

若只想去掉原点，就要取两个主开集的并 $U=D(x)\cup D(y)$。有的 $R$-点落在这个并里，却既不经由 $D(x)$ 分解，也不经由 $D(y)$ 分解。

例如，取 $R=k\times k$，令
$$
a=(1,0),\qquad b=(0,1).
$$
由于 $ab=0$，$(a,b)$ 给出两轴之并的 $R$-点，也就是从 $\operatorname{Spec}R$ 到两轴之并的态射。$\operatorname{Spec}R$ 只有两点，分别由第一投影和第二投影 $R\to k$ 给出，记为 $p_1$ 和 $p_2$。

![右侧的 p₁ 映到横轴上的 (1,0)，左侧的 p₂ 映到纵轴上的 (0,1)。](#fig-union)
*把第一投影分别作用于 $a,b$，得到 $p_1$ 的像 $(1,0)\in D(x)$。同理，第二投影给出 $p_2$ 的像 $(0,1)\in D(y)$。*

这两点的像都避开原点，因此 $(a,b)\in U(R)$。但 $a,b$ 在 $R$ 中都不可逆，故
$$
(a,b)\notin D(x)(R)\cup D(y)(R).
$$
一般地，对满足 $ab=0$ 的数对 $(a,b)$，$D(x)$ 和 $D(y)$ 在 $\operatorname{Spec}R$ 中的原像分别是 $D(a)$ 和 $D(b)$。因此 $(a,b)\in U(R)$ 当且仅当这两个原像覆盖 $\operatorname{Spec}R$，也就是 $aR+bR=R$。上例中就有 $a+b=1$。

**开集上的模.** 给定子集 $I\subseteq A$，令 $U=\bigcup_{f\in I}D(f)$。$A$-模同态 $h\colon P\to Q$ 诱导相应的拟凝聚层之间的态射。要使这个态射限制到 $U$ 后成为同构，恰好需要它在每片 $D(f)$ 上都是同构，也就是
$$
h_f\colon P_f\xrightarrow{\sim}Q_f\qquad(f\in I).
$$
设 $M$ 是 $A$-模。若对每个满足上述条件的 $h$ 和任意 $A$-模同态 $u\colon P\to M$，都存在唯一的 $A$-模同态 $v\colon Q\to M$ 使下图交换，就称 $M$ 为 [[i-local-module|$I$-局部模]]。

![已知 h 和 u，虚线从 Q 到 M，表示使三角形交换的唯一同态 v。](#fig-module)
*沿 $h$ 再沿虚线 $v$，所得复合 $v\circ h$ 就是给定的 $u$。*

当 $I$ 有限时，把 $I$-局部模所对应的拟凝聚层限制到 $U$，就得到 $I$-局部模范畴与 $U$ 上拟凝聚模范畴之间的等价。其逆函子是取整体截面。

**范畴的局部化.** 环的局部化使指定的元素可逆，[[category-localization|范畴的局部化]]则使指定的态射成为等价。例如，设 $T$ 是拟紧拟分离的基概形。考虑光滑 $T$-概形上的生象值 Nisnevich 层。每个投影 $X\times_T\mathbb A^1_T\to X$ 都诱导可表层之间的态射。在这个层范畴中反演所有这样的态射，就得到母题空间范畴。层 $F$ 是局部对象，当且仅当对每个光滑 $T$-概形 $X$，沿投影拉回给出等价
$$
F(X)\xrightarrow{\sim}F(X\times_T\mathbb A^1_T).
$$

## 补充

### 理想经局部化再收缩，什么时候能回到原来的理想？

**理想的饱和化.** 在 $\mathbb Z$ 中，$3$ 不属于理想 $(6)$。但在 $\mathbb Z[1/2]$ 中，$3=6/2$ 已属于 $6$ 生成的理想。所以先扩张再收缩，理想可能变大。

一般地，设 $I$ 是交换环 $A$ 的理想，$S\subseteq A$ 是乘性子集，$\iota\colon A\to S^{-1}A$ 是局部化同态。把 $I$ 扩张后再收缩，所得理想称为 $I$ 的 $S$-饱和化，记作 $I_S^{\mathrm{sat}}$。由分式相等的判据，有
$$
\begin{aligned}
I_S^{\mathrm{sat}}
&=\iota^{-1}(S^{-1}I)\\
&=\{a\in A\mid\exists t\in S,\ ta\in I\}.
\end{aligned}
$$
事实上，若 $a/1=x/s$，其中 $x\in I$、$s\in S$，则有 $u\in S$ 使 $u(sa-x)=0$。取 $t=us$ 就得 $ta=ux\in I$。反过来，若 $ta\in I$，则 $a/1=ta/t\in S^{-1}I$。

因此 $I_S^{\mathrm{sat}}=I$ 当且仅当对每个 $s\in S$，在 $A/I$ 上乘以 $s$ 都是单射。回到整数环的例子，存在 $n\ge 0$ 使 $6\mid 2^na$，当且仅当 $3\mid a$，故 $(6)$ 的饱和化是 $(3)$。

**与 $S$ 不交的素理想.** 若 $\mathfrak p$ 是这样的素理想，则 $A/\mathfrak p$ 是整环，$S$ 中各元素的像都非零，故 $\mathfrak p$ 已饱和。记 $S$ 在 $A/\mathfrak p$ 中的像为 $\bar S$。由于
$$
(S^{-1}A)/(S^{-1}\mathfrak p)\cong\bar S^{-1}(A/\mathfrak p)
$$
仍是整环，扩张 $S^{-1}\mathfrak p$ 也是素理想。

**先收缩再扩张.** 取 $S^{-1}A$ 的任意理想 $Q$。因为 $s/1$ 可逆，
$$
\begin{aligned}
a/s\in Q&\iff a/1\in Q\\
&\iff a\in\iota^{-1}(Q).
\end{aligned}
$$
所以 $S^{-1}(\iota^{-1}(Q))=Q$。特别地，若 $Q$ 是素理想，它就由与 $S$ 不交的素理想 $\iota^{-1}(Q)$ 扩张而来。这就证明了扩张和收缩在上述两类素理想之间互逆。

# localization (commutative rings)

**Localization** lets us use specified elements of a commutative ring as denominators.

For example, adjoin $1/2$ to the integers. Powers of $1/2$ and their integer multiples give the fractions $a/2^n$. Sums and products of such fractions can still be written with a power of $2$ in the denominator, so they already form a ring
$$
\mathbb Z[1/2]=\left\{\frac{a}{2^n}\ \middle|\ a\in\mathbb Z,\ n\ge 0\right\}.
$$
It does not contain $1/3$, since no power of $2$ is divisible by $3$.

We can also divide by $2$ in $\mathbb Q$. What do we gain by working with $\mathbb Z[1/2]$?

Let $\varphi\colon\mathbb Z\to B$ be a unital map of commutative rings, and suppose that $\varphi(2)$ is a unit. Any extension of $\varphi$ to $\mathbb Z[1/2]$ must send $1/2$ to the inverse of $\varphi(2)$. Thus there is at most one extension, and the only possible rule is
$$
\frac{a}{2^n}\longmapsto\varphi(a)\varphi(2)^{-n}.
$$
Bringing two expressions for the same fraction to a common denominator shows that they have the same image. The map preserves addition, multiplication and the unit, and it sends every integer $a$ to $\varphi(a)$. It therefore gives the desired extension.

To extend $\varphi$ to $\mathbb Q$, we would need the image of every nonzero integer to be a unit. For $\mathbb Z[1/2]$, it suffices that $\varphi(2)$ be a unit. More generally, a ring map extends to a localization precisely when it sends the specified denominators to units.

## Definition

::: definition [Multiplicative subset] {#def-multiplicative-subset}
A **multiplicative subset** of a commutative ring $A$ is a subset $S\subseteq A$ satisfying
$$
1\in S,\qquad s,t\in S\ \Longrightarrow\ st\in S.
$$
:::

The first condition lets us write any $a\in A$ as $a/1$. The second lets us use $st$ as the denominator of the product of $a/s$ and $b/t$.

::: definition [Localization] {#def-localization}
Let $S$ be a multiplicative subset of a commutative ring $A$. The **localization** of $A$ at $S$ is a commutative ring $S^{-1}A$ together with a ring map $\iota\colon A\to S^{-1}A$ satisfying the following universal property.

For each $s\in S$, the element $\iota(s)$ is a unit. If a map of commutative rings $\varphi\colon A\to B$ also sends every element of $S$ to a unit, there is a unique ring map $\widetilde\varphi\colon S^{-1}A\to B$ making the diagram commute.

![If the map from A to B sends the elements of S to units, it factors uniquely through the localization of A at S.](#fig-1)
*The dashed arrow is the unique extension of $\varphi$ along $\iota$, so $\widetilde\varphi\circ\iota=\varphi$.*
:::

For $a\in A$ and $s\in S$, write $a/s$ for $\iota(a)\iota(s)^{-1}$. As in the example of the integers, the extension must satisfy
$$
\widetilde\varphi(a/s)=\varphi(a)\varphi(s)^{-1}.
$$
For $S=\{1,f,f^2,\ldots\}$, we also write $A_f$ or $A[1/f]$ for $S^{-1}A$.

## Examples

**Removing the vertical axis.** Distinct integers remain distinct in $\mathbb Z[1/2]$. In a ring with zero divisors, distinct elements can have the same image after localization.

Over a field $k$, the union of the coordinate axes has coordinate ring $A=k[x,y]/(xy)$. Both $x$ and $y$ are nonzero in $A$, but their product is zero, so both are zero divisors. Once we invert $x$, the image of $y$ must vanish, since
$$
\frac y1=\frac1x\cdot\frac{xy}1=0.
$$
Thus $A[1/x]\cong k[x,x^{-1}]$. Geometrically this removes the whole vertical axis $x=0$, including the origin.

![The punctured horizontal axis on the right maps into the union of the axes on the left.](#fig-2)
*The principal open $D(x)$ on the right is the horizontal axis without the origin. The ring map $A\to A[1/x]$ induces the open immersion $j$ pointing to the left.*

For any commutative $k$-algebra $R$, the $R$-points of the union of the axes are pairs $(a,b)\in R^2$ with $ab=0$. Such a point lies in the [[principal-open|principal open]] $D(x)$ precisely when $a$ is invertible, in which case $b=0$.

**Cross multiplication.** In the preceding example, $y/1$ and $0/1$ are equal in $A[1/x]$. Yet their cross products in $A$ are $y$ and $0$, which are distinct.

If we use the familiar test for fractions of integers, requiring the cross products to agree, the resulting relation is not even transitive. Use the pair $(a,s)$ for a formal fraction with numerator $a$ and denominator $s$, and write $(a,s)\sim_0(b,t)$ if $ta=sb$. Comparing $y/1$, $0/x$ and $0/1$, we find
$$
\begin{gathered}
(y,1)\sim_0(0,x),\qquad
(0,x)\sim_0(0,1),\\
(y,1)\not\sim_0(0,1).
\end{gathered}
$$
The first comparison uses $xy=0$. In the second, both cross products are zero. For the first and last fractions the cross products differ by $y$, which vanishes when multiplied by the middle denominator $x$.

## Properties

**Construction by fractions.** Let $A$ be a commutative ring and $S$ a multiplicative subset. The example suggests allowing the difference of the cross products to vanish after multiplication by some element of $S$. We therefore define a relation on $A\times S$ by
$$
\begin{gathered}
(a,s)\sim(b,t)\\
\Longleftrightarrow\quad
\exists u\in S,\quad u(ta-sb)=0.
\end{gathered}
$$

This relation is reflexive and symmetric. For transitivity, suppose $(a,s)\sim(b,t)$ and $(b,t)\sim(c,r)$. Choose $u,v\in S$ such that $u(ta-sb)=0$ and $v(rb-tc)=0$. Then
$$
\begin{aligned}
uvt(ra-sc)
&=uvr(ta-sb)\\
&\quad+uvs(rb-tc)\\
&=0.
\end{aligned}
$$
We need not cancel the middle denominator $t$. The factor $uvt$ itself belongs to $S$, so $(a,s)\sim(c,r)$.

Write $a/s$ for the equivalence class of $(a,s)$. The three formal fractions in our example now represent the same element. We define addition and multiplication by the usual formulas
$$
\begin{aligned}
\frac as+\frac bt&=\frac{ta+sb}{st},\\
\frac as\cdot\frac bt&=\frac{ab}{st}.
\end{aligned}
$$
Suppose $(a,s)\sim(b,t)$ and choose $u\in S$ with $u(ta-sb)=0$. Adding $c/r$ to both $a/s$ and $b/t$ gives two fractions whose cross products differ by $r^2(ta-sb)$. Multiplying by $c/r$ instead gives a difference of $cr(ta-sb)$. Both differences vanish on multiplication by $u$, so the operations are well defined.

The classes form a commutative ring with canonical map $\iota(a)=a/1$. For $s\in S$, the inverse of $s/1$ is $1/s$. Suppose $\varphi\colon A\to B$ sends every element of $S$ to a unit. Since $u(ta-sb)=0$ and $\varphi(u)$ is invertible, we have
$$
\varphi(a)\varphi(s)^{-1}
=\varphi(b)\varphi(t)^{-1}.
$$
Thus the formula for the extension is independent of the representative. The addition and multiplication formulas show that it defines a ring map extending $\varphi$. Every fraction is a product $(a/1)(s/1)^{-1}$, so this extension is unique. This identifies the ring of fractions with $S^{-1}A$.

**Kernel of the canonical map.** The criterion for $a/1=0/1$ gives
$$
\ker\iota=\{a\in A\mid\exists u\in S,\ ua=0\}.
$$
Thus $\iota$ is injective precisely when multiplication by each element of $S$ is injective. In particular, $1/1=0/1$ if and only if $0\in S$. This is exactly when $S^{-1}A$ is the zero ring.

**Epimorphisms.** If two ring maps $S^{-1}A\to B$ agree after precomposition with $\iota$, they extend the same map and hence coincide. Thus $\iota$ is an epimorphism in the ordinary category of commutative rings. The underlying map of sets need not be surjective. For instance, $1/2$ is not in the image of $\mathbb Z\to\mathbb Z[1/2]$.

**The correspondence of prime ideals.** Let $Q$ be a [[prime-ideal|prime ideal]] of $S^{-1}A$. Its preimage $\iota^{-1}(Q)$ is a prime ideal of $A$, called the contraction of $Q$. It is disjoint from $S$ because $Q$ contains no units.

Conversely, if $\mathfrak p$ is a prime ideal of $A$ disjoint from $S$, then the ideal $S^{-1}\mathfrak p$ it generates in $S^{-1}A$ is again prime. This ideal is the extension of $\mathfrak p$. Contraction and extension give mutually inverse order-preserving bijections
$$
\begin{aligned}
Q&\longmapsto\iota^{-1}(Q),\\
\mathfrak p&\longmapsto S^{-1}\mathfrak p.
\end{aligned}
$$

**Image in the spectrum.** The map $\operatorname{Spec}(S^{-1}A)\to\operatorname{Spec}A$ sends each prime to its contraction. When $S=\{1,f,f^2,\ldots\}$, its image consists of the primes that do not contain $f$, so it is precisely the principal open $D(f)$. To make $f$ invertible, we can adjoin $z$ subject to $fz=1$. Thus
$$
A_f\cong A[z]/(fz-1).
$$
This is the coordinate ring of $D(f)$, and the open immersion $D(f)\hookrightarrow\operatorname{Spec}A$ is of finite presentation. Removing the vertical axis was the case $f=x$.

For general $S$, a prime is disjoint from $S$ precisely when it lies in $D(s)$ for every $s\in S$. The image is therefore
$$
\bigcap_{s\in S}D(s).
$$
This intersection need not be open. Taking $S=A\setminus\mathfrak p$ gives the [[local-ring|local ring]] $A_{\mathfrak p}$, and the primes in the image are exactly those contained in $\mathfrak p$. For example, taking $\mathfrak p=(0)$ in $k[t]$ leaves only the generic point. This singleton is not open, since every nonempty open in the affine line contains a closed point. Indeed, choose a nonempty principal open $D(g)$ inside it. Any irreducible factor of $1+tg$ is relatively prime to $g$ and defines a closed point in $D(g)$.

**Localization of modules and flatness.** We can also use elements of $S$ as denominators for elements of an $A$-module $M$. The same equivalence relation with numerators in $M$ gives the module $S^{-1}M$. This amounts to [[extension-of-scalars|extension of scalars]] along $\iota$. There is a natural isomorphism
$$
\begin{aligned}
M\otimes_A S^{-1}A &\xrightarrow{\sim} S^{-1}M,\\
m\otimes(a/s)&\longmapsto am/s.
\end{aligned}
$$
Its inverse sends $m/s$ to $m\otimes(1/s)$.

Given an injection $M\hookrightarrow N$, suppose $m/s$ maps to zero in $S^{-1}N$. Then $um$ maps to zero in $N$ for some $u\in S$. By injectivity, $um=0$ in $M$, so $m/s=0$. Thus localization preserves injections. Since [[tensor-product|tensor products]] are right exact, localization is exact. Equivalently, $S^{-1}A$ is [[flatness|flat]] over $A$.

**Localization and quotients.** Let $I\subseteq A$ be an ideal and $\bar S$ the image of $S$ in $A/I$. To send $I$ to zero and make all elements of $S$ invertible, we can take the quotient or localize first.

![The horizontal maps take quotients, the vertical maps localize, and both paths end in the same ring.](#fig-quotient)
*The square is a pushout of commutative rings. Its lower right corner can also be written as $(S^{-1}A)/(S^{-1}I)$.*

Write $\bar a$ for the image of $a$ in $A/I$. The bottom map sends $a/s$ to $\bar a/\bar s$. It is surjective with kernel $S^{-1}I$, so
$$
(S^{-1}A)/(S^{-1}I)\cong\bar S^{-1}(A/I).
$$

**Nilradicals.** If $a$ is nilpotent, so is $a/s$. Conversely, if $(a/s)^n=0$, there exists $u\in S$ such that $ua^n=0$. Then
$$
(ua)^n=u^{n-1}(ua^n)=0.
$$
Writing $a/s=ua/(us)$ gives a representative with nilpotent numerator. Hence
$$
\operatorname{Nil}(S^{-1}A)=S^{-1}\operatorname{Nil}(A).
$$

## Connections

**Unions and intersections of principal opens.** Return to the coordinate axes. Inverting both $x$ and $y$ makes $xy=0$ a unit and gives the zero ring. This corresponds to $D(x)\cap D(y)=\varnothing$.

To remove just the origin, take the union $U=D(x)\cup D(y)$. An $R$-point of $U$ need not factor through either open on its own.

For example, take $R=k\times k$ and put
$$
a=(1,0),\qquad b=(0,1).
$$
Since $ab=0$, the pair $(a,b)$ defines an $R$-point of the union of the axes, that is, a morphism from $\operatorname{Spec}R$ to this union. The spectrum of $R$ has two points $p_1$ and $p_2$, given by the first and second projections $R\to k$, respectively.

![On the right, p₁ maps to (1,0) on the horizontal axis. On the left, p₂ maps to (0,1) on the vertical axis.](#fig-union)
*Applying the first projection to $a$ and $b$ gives the image $(1,0)\in D(x)$ of $p_1$. The second projection gives the image $(0,1)\in D(y)$ of $p_2$.*

Both images miss the origin, so $(a,b)\in U(R)$. Neither $a$ nor $b$ is a unit of $R$, so
$$
(a,b)\notin D(x)(R)\cup D(y)(R).
$$
In general, if $ab=0$ then the preimages of $D(x)$ and $D(y)$ in $\operatorname{Spec}R$ are $D(a)$ and $D(b)$, respectively. Thus $(a,b)\in U(R)$ precisely when these two opens cover $\operatorname{Spec}R$, or equivalently when $aR+bR=R$. In our example, $a+b=1$.

**Modules on an open subscheme.** For a subset $I\subseteq A$, put $U=\bigcup_{f\in I}D(f)$. An $A$-module map $h\colon P\to Q$ induces a morphism of the associated quasi-coherent sheaves. Its restriction to $U$ is an isomorphism precisely when it is an isomorphism on each $D(f)$, that is, when
$$
h_f\colon P_f\xrightarrow{\sim}Q_f\qquad(f\in I).
$$
An $A$-module $M$ is [[i-local-module|$I$-local]] if for every such $h$ and every $A$-linear map $u\colon P\to M$, there is a unique $A$-linear map $v\colon Q\to M$ making the diagram commute.

![Given h and u, the dashed arrow from Q to M is the unique map v that makes the triangle commute.](#fig-module)
*Following $h$ by $v$ gives the original map $u$, so $v\circ h=u$.*

When $I$ is finite, the $I$-local modules form a category equivalent to that of quasi-coherent modules on $U$. The equivalence sends a module to its associated sheaf restricted to $U$. Its inverse takes global sections.

**Categorical localization.** Localizing a ring makes specified elements invertible. [[category-localization|Localizing a category]] makes specified morphisms into equivalences. For example, let $T$ be a quasi-compact, quasi-separated scheme and consider anima-valued Nisnevich sheaves on smooth $T$-schemes. Each projection $X\times_T\mathbb A^1_T\to X$ induces a map of representable sheaves. Inverting all these maps in the category of sheaves gives the category of motivic spaces. A sheaf $F$ is local precisely when, for every smooth $T$-scheme $X$, pullback along the projection gives an equivalence
$$
F(X)\xrightarrow{\sim}F(X\times_T\mathbb A^1_T).
$$

## Supplements

### When does extending an ideal to the localization and contracting it back recover the original ideal?

**Saturation of an ideal.** In $\mathbb Z$, the integer $3$ lies outside the ideal $(6)$. In $\mathbb Z[1/2]$ we have $3=6/2$, so $3$ belongs to the ideal generated by $6$. Extension followed by contraction can therefore enlarge an ideal.

In general, let $I$ be an ideal of a commutative ring $A$, let $S$ be a multiplicative subset of $A$, and write $\iota\colon A\to S^{-1}A$ for the localization map. The contraction of the extension of $I$ is called the $S$-saturation of $I$ and is written $I_S^{\mathrm{sat}}$. The equality criterion for fractions gives
$$
\begin{aligned}
I_S^{\mathrm{sat}}
&=\iota^{-1}(S^{-1}I)\\
&=\{a\in A\mid\exists t\in S,\ ta\in I\}.
\end{aligned}
$$
Indeed, if $a/1=x/s$ for $x\in I$ and $s\in S$, then $u(sa-x)=0$ for some $u\in S$. Taking $t=us$ gives $ta=ux\in I$. Conversely, if $ta\in I$, then $a/1=ta/t\in S^{-1}I$.

Thus $I_S^{\mathrm{sat}}=I$ precisely when multiplication by every element of $S$ is injective on $A/I$. In the example, $6$ divides $2^na$ for some $n\ge0$ if and only if $3$ divides $a$. Hence the saturation of $(6)$ is $(3)$.

**Primes disjoint from $S$.** For such a prime $\mathfrak p$, the quotient $A/\mathfrak p$ is a domain and all elements of $S$ have nonzero image in it. Thus $\mathfrak p$ is saturated. Write $\bar S$ for the image of $S$ in $A/\mathfrak p$. The quotient
$$
(S^{-1}A)/(S^{-1}\mathfrak p)\cong\bar S^{-1}(A/\mathfrak p)
$$
is again a domain, so $S^{-1}\mathfrak p$ is prime.

**Contraction followed by extension.** Take any ideal $Q$ of $S^{-1}A$. Since $s/1$ is a unit,
$$
\begin{aligned}
a/s\in Q&\iff a/1\in Q\\
&\iff a\in\iota^{-1}(Q).
\end{aligned}
$$
Hence $S^{-1}(\iota^{-1}(Q))=Q$. In particular, if $Q$ is prime, it is the extension of the prime $\iota^{-1}(Q)$ disjoint from $S$. This proves that extension and contraction are inverse on the two sets of primes.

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

```tikz fig-quotient
\begin{tikzcd}[column sep=3.4em,row sep=2.6em]
 A \arrow[r,two heads,"q"] \arrow[d,"\iota"'] \arrow[dr,phantom,"\ulcorner",very near end] & A/I \arrow[d]\\
 S^{-1}A \arrow[r,two heads] & \bar S^{-1}(A/I)
\end{tikzcd}
```

```tikz fig-union
\begin{tikzpicture}[>=Latex]
\colorlet{fir}{teal!65!black}
\colorlet{sec}{red!60!black}
\draw[rounded corners=6pt, black!40] (-2.15,2.02) rectangle (2.15,2.98);
\node[above] at (0,2.98) {$\operatorname{Spec}(k\times k)$};
\fill[sec] (-1.17,2.3) circle (2pt) node[above] {$p_2$};
\fill[fir] (1.45,2.3) circle (2pt) node[above] {$p_1$};
\draw[fir,very thick] (-1.92,0) -- (1.92,0);
\draw[sec,very thick] (0,-.88) -- (0,1.55);
\draw[fill=white] (0,0) circle (2.5pt);
\fill[sec] (0,1.05) circle (2pt) node[right] {$(0,1)$};
\fill[fir] (1.45,0) circle (2pt) node[below] {$(1,0)$};
\draw[->,sec,thick,shorten <=3pt,shorten >=3pt] (-1.17,2.3) -- (0,1.05);
\draw[->,fir,thick,shorten <=3pt,shorten >=3pt] (1.45,2.3) -- (1.45,0);
\node[below] at (0,-.95) {$D(x)\cup D(y)$};
\end{tikzpicture}
```

```tikz fig-module
\begin{tikzcd}[column sep=4.5em,row sep=2.7em]
P \arrow[r,"h"] \arrow[dr,"u"'] & Q \arrow[d,dashed,teal!65!black,"{\exists!\,v}"]\\
& M
\end{tikzcd}
```

---
title: "稳定 Dold–Kan 对应与下降"
slug: stable-doldkan-and-descent
date: 2025-11-27
lastmod: 2026-12-15
isCJKLanguage: true
draft: false
math: true
description: "只记下骨架滤过，怎么找回一条边的两个面映射？把箭头反过来，同一个方块又能算出部分整体化的纤维。"
tags:
  - 稳定 Dold–Kan 对应
  - 高阶代数
  - 下降
  - Barr–Beck–Lurie
  - Adams 塔
categories:
  - 数学
ShowToc: true
TocOpen: false
comments: true
---

设 $X_\bullet$ 是稳定 $\infty$-范畴 $\mathcal C$ 中的单纯对象。我们把它的各阶骨架逐一作几何实现，只记下得到的滤过
\[
    F_0\longrightarrow F_1\longrightarrow F_2\longrightarrow\cdots.
\]
$F_0$ 就是 $X_0$。可是只凭 $F_0\to F_1$ 这一个箭头，怎么找回 $X_1$ 和它到 $X_0$ 的两个面映射？

## 一维骨架 {#introduction}

画一条边，把它的两个端点暂时分开。我们有一个推出方块
\[
    \begin{CD}
    X_1 @>{d_0}>> X_0\\
    @V{d_1}VV @VVV\\
    X_0 @>>> F_1 .
    \end{CD}
\]
这里有两份 $X_0$，它们到 $F_1$ 的映射为什么可以用同一个箭头？把方块里的同伦与退化映射 $s_0$ 复合，再用 $d_0s_0=d_1s_0=\mathrm{id}$，就得到了这两个映射之间的同伦。

在稳定范畴里，推出方块（pushout square）也是拉回方块（pullback square）。于是
\[
    X_1\simeq F_0\times_{F_1}F_0.
\]
两个投影就是 $d_0,d_1$，对角线就是 $s_0$。特别地，若 $F_0=0$，我们还可以有 $X_1\simeq\Omega F_1$。两个端点都是零，一条边仍然可以给出一条环路。

<span id="overview-and-structure"></span>这里还欠一个解释。定义 $F_1$ 时有两个面映射和一个退化映射，怎么只画两个面映射就能算出这个余极限？等我们把这个问题推广到 $n$ 维，稳定 Dold–Kan 对应的证明也就有了。在[下降问题](#chap:application)里，我们还会用同一个立方体算一遍极限。

*这篇笔记源自我于 2025 年 11 月 27 日在 Universität Regensburg 的 [Goodwillie Calculus Seminar](https://hoyois.app.uni-regensburg.de/WS26/calculus/index.html) 上的报告。这里保留[原讲稿](/papers/notes/StableDoldKan.pdf)。下文省略范畴前的 $\infty$，普通范畴会特别注明。*

## 经典 Dold–Kan 对应 {#review-of-the-classical-doldkan-correspondence}

先看看一条边在奇异链复形里贡献了什么。设 $S_n$ 是空间 $T$ 的奇异 $n$-单形生成的自由 Abel 群。取一条奇异 $1$-单形 $\sigma$，从中减去起点处的常值边，得到
\[
    \bar\sigma=\sigma-s_0d_1\sigma.
\]
现在 $d_1\bar\sigma=0$，而 $d_0\bar\sigma=d_0\sigma-d_1\sigma$。换了这个代表元以后，只取第零个面就得到了原来两个面的交错和。

{{< construction id="main-1" title="正规化" >}}
对任意单纯 Abel 群 $S_\bullet$，取 $C_n(S)=S_n$，微分为 $\partial=\sum_{i=0}^n(-1)^i d_i$。退化单形生成子复形 $D_\ast(S)$。正规化链复形（normalised chain complex）有两种等价的写法
\[
    N_n(S)=\bigcap_{i=1}^{n}\ker d_i
      \ \xrightarrow{\sim}\ C_n(S)/D_n(S).
\]
这个同构由包含再取商给出。左边的微分是 $d_0$，因为其余各面都为零。第零次取 $N_0(S)=S_0$。
{{< /construction >}}

把退化单形商掉以后，怎么把它们添回来？给定加性普通范畴 $\mathcal A$ 中的非负次链复形 $C_\ast$[^1]，先令 $d_0=\partial$，其余面映射全为零。这给出一个半单纯对象（semisimplicial object），其中唯一需要用到的非平凡关系是 $d_0d_0=d_0d_1$，也就是 $\partial^2=0$。

{{< tikzcd width="352" alt="半单纯对象的第零个面是微分，其余面为零" >}}
    \cdots \ar[r,shift left=3,"\partial"]\ar[r,shift left=1]\ar[r,shift right= 1]\ar[r,shift right=3] & C_2 \ar[r, shift left = 2,"\partial"]\ar[r, shift left = 0]\ar[r, shift right = 2] & C_1 \ar[r, shift left = 1,"\partial"] \ar[r, shift right = 1] & C_0,
{{< /tikzcd >}}

记 $\Delta$ 为单形范畴，$\Delta_{\mathrm{inj}}$ 只保留其中的单射。沿 $\Delta_{\mathrm{inj}}^{\mathrm{op}}\hookrightarrow\Delta^{\mathrm{op}}$ 作左 Kan 延拓（left Kan extension），就自由地添上了退化映射。每个保序映射唯一地分解成满射再接单射，因而
\[
    \mathrm{DK}(C)_n=
    \bigoplus_{[n]\twoheadrightarrow[r]} C_r.
\]
例如 $\mathrm{DK}(C)_1=C_1\oplus C_0$。前一项容纳 $\bar\sigma$，后一项正好把刚才减去的常值边还了回来。

{{< theorem id="thm-classical-DK" title="经典 Dold–Kan 对应" >}}
对加性普通范畴 $\mathcal A$，函子
\[
    \mathrm{DK}\colon\mathrm{Ch}_{\geq 0}(\mathcal A)
        \longrightarrow\Fun(\Delta^{\mathrm{op}},\mathcal A)
\]
全忠实。若 $\mathcal A$ 幂等完备（idempotent complete），它就是等价 {{< cite HA "Thm. 1.2.3.7" >}}。
{{< /theorem >}}

{{< proof title="从 Abel 群到加性范畴" >}}
把 $\mathcal A$ 用加性 Yoneda 嵌入送进加性预层范畴 $\mathcal A'=\Fun_{\mathrm{add}}(\mathcal A^{\mathrm{op}},\mathsf{Ab})$。上面的直和公式只用有限直和，而加性 Yoneda 嵌入保持有限直和，所以有交换方块

{{< tikzcd width="360" alt="加性 Yoneda 嵌入与 Dold–Kan 构造交换" >}}
    \mathsf{Ch}(\mathcal{A})_{\geq 0} \ar[r,"\operatorname{DK}"] \ar[d,"y"] & \operatorname{Fun}(\Delta^{\operatorname{op}},\mathcal{A}) \ar[d,"y"]\\
    \mathsf{Ch}(\mathcal{A}')_{\geq 0} \ar[r,"\operatorname{DK}"] & \operatorname{Fun}(\Delta^{\operatorname{op}},\mathcal{A}').

{{< /tikzcd >}}

下边的函子逐点由 Abel 群的 Dold–Kan 等价给出 {{< cite HA "Lem. 1.2.3.13" >}}。两条竖箭头全忠实，因此上边的函子也全忠实。再取 $\mathcal A$ 中的单纯对象 $S$。在 $\mathcal A'$ 中，$N_n(yS)$ 是可表预层 $y(S_n)$ 的直和项。若 $\mathcal A$ 幂等完备，这些直和项仍然可表，于是整个正规化链复形都落回 $\mathcal A$ 中。
{{< /proof >}}

## 滤过与链复形 {#what-is-the-stable-doldkan-correspondence}

在稳定范畴里，我们也能写出链复形。问题是，写到同伦范畴 $h\mathcal C$ 里以后，还记得多少？

{{< construction id="main-3" title="滤过给出的链复形" >}}
给定滤过 $F_0\to F_1\to\cdots$，补上 $F_{-1}=0$，令
\[
    \mathrm{gr}_n F=\cofib(F_{n-1}\to F_n),
    \qquad C_n=(\mathrm{gr}_n F)[-n].
\]
连接映射 $\mathrm{gr}_n F\to F_{n-1}[1]$ 再接投影到 $(\mathrm{gr}_{n-1}F)[1]$，平移 $-n$ 次就得到 $d_n\colon C_n\to C_{n-1}$。连续作两次，中间出现 $F_{n-1}\to\mathrm{gr}_{n-1}F\to F_{n-2}[1]$ 的平移。它是余纤维列中的相邻两步，因而 $d_{n-1}d_n=0$ 在 $h\mathcal C$ 中成立。
{{< /construction >}}

取一个域 $k$，在 $\mathsf D(k)$ 里令 $F_0=F_1=k[1]$，第一步用恒等映射。第二步沿 $\lambda\colon k[1]\to F_1$ 黏上一个胞腔，即令 $F_2=\cofib(\lambda)$，以后都不再变。我们有两种选择
\[
    F_2\simeq
    \begin{cases}
        k[1]\oplus k[2] & \lambda=0,\\
        0 & \lambda=\mathrm{id}.
    \end{cases}
\]
两次都有 $\mathrm{gr}_2 F\simeq k[2]$，而 $\mathrm{gr}_1 F=0$。得到的链复形都是 $k\to 0\to k[1]$。微分只看见黏合映射投到前一层分次商以后的像。这里前一层的分次商恰好为零，$\lambda$ 就完全看不见了。

复合 $k\to0\to k[1]$ 已经是零了。可要指定一个从它到零的同伦，又有多少种选法？这样的同伦就是以零为基点的环路，因而
\[
    \pi_1\Map_{\mathsf D(k)}(k,k[1])
    \simeq\Hom_{h\mathsf D(k)}(k[1],k[1])\simeq k.
\]
在这个对应下，一条环路正好给出上面用来黏合的 $\lambda$。这和[上一篇里黏合两个零态射](/zh/notes/sheaf-cohomology-as-sheafification/#descent-for-morphisms)时遇到的是同一个现象。

所以我们把整个滤过留下来。记 $\Delta_{\le n}$ 为由 $[0],\ldots,[n]$ 张成的全子范畴。对单纯对象 $X_\bullet$，令
\[
    F_n X=\colim_{\Delta_{\le n}^{\mathrm{op}}} X_\bullet.
\]
这就是 $n$ 维骨架的几何实现。下面会看到，每个 $F_n X$ 都只用有限余极限就能算出，即使 $\mathcal C$ 中未必存在整个 $X_\bullet$ 的几何实现。

{{< theorem id="thm-stable-DK" title="稳定 Dold–Kan 对应" >}}
设 $\mathcal C$ 是稳定范畴。骨架滤过（skeletal filtration）给出等价
\[
    \Fun(\Delta^{\mathrm{op}},\mathcal C)
    \xrightarrow{\ \sim\ }\Fun(\mathbb N,\mathcal C),
    \qquad X_\bullet\longmapsto F_\ast X,
\]
其中 $\mathbb N=\{0,1,\ldots\}$ 取通常的次序 {{< cite HA "Thm. 1.2.4.1" >}}。
{{< /theorem >}}

对 $\mathcal C^{\mathrm{op}}$ 用一次这个定理，就得到余单纯对象 $Y^\bullet$ 和逆向塔的对应。塔的第 $n$ 项是部分整体化（partial totalisation）
\[
    \mathrm{Tot}_n Y^\bullet=\lim_{\Delta_{\le n}}Y^\bullet.
\]
[上一篇笔记](/zh/notes/sheaf-cohomology-as-sheafification/#descendable-algebras)里出现的正是这座塔。只关心下降的读者可以先看[余杠构造与 Adams 塔](#key-tool-stable-doldkan)。

## 同一个立方体的两种读法 {#chap:technical-lemmas}

开头的方块有两个未知量。给出一条边和它的两个面，可以作推出求出 $F_1$。反过来，给出 $F_0\to F_1$，就可以作拉回求出 $X_1$。为了在高维也能这样说，把空序集 $[-1]$ 添到 $\Delta$ 里，得到 $\Delta_+$。增广单纯对象在 $[-1]$ 处的取值就是增广的目标。

{{< lemma id="lem-Kan-extension" title="两种 Kan 延拓" >}}
设 $n\geq 0$，$X\colon\Delta_{+,\le n}^{\mathrm{op}}\to\mathcal C$。以下两个条件等价 {{< cite HA "Lem. 1.2.4.19" >}}。

1. $X$ 是从 $\Delta_{\le n}^{\mathrm{op}}$ 作的左 Kan 延拓，即 $X_{-1}$ 是其余各项的余极限。
2. $X$ 是从 $\Delta_{+,\le n-1}^{\mathrm{op}}$ 作的右 Kan 延拓，即 $X_n$ 由所有较低维的项连同增广作极限得到。
{{< /lemma >}}

### 非空面与共首性 {#coinitial}

记 $\mathcal P(S)$ 为有限集 $S$ 的子集按包含关系组成的偏序集，$\mathcal P_\ast(S)$ 表示删去空集。把 $[n]$ 的非空子集看成单形的面，便得到函子
\[
    u_n\colon\mathcal P_\ast([n])\to\Delta_{\le n},
    \qquad S\longmapsto [|S|-1].
\]
包含关系给出相应的保序单射。我们想沿 $u_n$ 算极限。源范畴里既没有重复的顶点，也没有退化映射，为什么这就够了？

{{< lemma id="lem-poset-contractibility" title="偏序集的覆盖" >}}
设偏序集 $P$ 由有限个子偏序集 $U_1,\ldots,U_r$ 覆盖，$r\geq1$，且每条有限链都落在某个 $U_i$ 中。若对每个非空指标集 $J\subseteq\{1,\ldots,r\}$，交 $\bigcap_{j\in J}U_j$ 都非空且弱可缩，则 $P$ 弱可缩。
{{< /lemma >}}

{{< proof >}}
链的条件保证 $N(P)=\bigcup_i N(U_i)$。添上最后一个子复形时，它与之前的并的交就是 $\bigcup_{i\lt r}N(U_i\cap U_r)$。对复形的个数归纳，交与两边都弱可缩。子复形的包含是余纤维化，所以这个并是同伦推出，仍然弱可缩。下文的 $U_i$ 都向下封闭，检查一条链的最大元就够了。
{{< /proof >}}

{{< lemma id="lem-coinitial" title="非空面函子" >}}
函子 $u_n$ 是共首的（coinitial）。因此对任意图表 $Y\colon\Delta_{\le n}\to\mathcal C$，有
\[
    \lim_{\Delta_{\le n}}Y
      \simeq\lim_{S\in\mathcal P_\ast([n])}Y([|S|-1]).
\]
右边的指标偏序集有限，这也证明了左边极限的存在性。对偶地，沿 $u_n^{\mathrm{op}}$ 可以算余极限。
{{< /lemma >}}

例如 $n=1$ 时，两个顶点各自包含在整条边里。把箭头反过来，就得到开头用来作推出的图表。这也解释了为什么可以暂时不画退化映射。

{{< proof title="共首性的组合证明" >}}
固定 $[k]\in\Delta_{\le n}$。由 Quillen 定理 A，只需证明逗号范畴 $(u_n\downarrow[k])$ 弱可缩。它的对象是非空子集 $S\subseteq[n]$ 上的保序映射 $f\colon S\to[k]$，序关系是映射的延拓。

每个 $f$ 都可以延拓到整个 $[n]$。对每个保序映射 $\phi\colon[n]\to[k]$，令 $U_\phi$ 由它的所有非空限制组成。$U_\phi$ 有终对象 $\phi$。把这些 $\phi$ 按照从左到右的字典序排列，从常值零映射开始，逐个添上 $U_\phi$。

轮到一个非零的 $\phi$ 时，哪些限制已经出现过？约定 $\phi(-1)=0$，记
\[
    J_\phi=\{j\in[n]\mid\phi(j-1)<\phi(j)\}.
\]
恰好是那些漏掉了某个 $j\in J_\phi$ 的限制。事实上，如果 $j\in J_\phi$ 且 $j\notin S$，把 $\phi(j)$ 减去 $1$，仍然保序，且在 $S$ 上没有变化。反过来，若一个更早的 $\psi$ 在 $S$ 上与 $\phi$ 相同，取它们第一个不同的位置 $j$。这时 $\psi(j)<\phi(j)$，而前面各项相同，故 $j\in J_\phi$ 且 $j\notin S$。

所以新旧两部分的交由这些下闭集覆盖，每个下闭集由 $\phi$ 在 $[n]\setminus\{j\}$ 上的限制生成。任取其中几个来交，就是同时删掉对应的几个位置。由于
\[
    1\leq |J_\phi|\leq k\leq n\lt |[n]|,
\]
即使全部删掉，也还剩下至少一个位置。每个交都有终对象。由 {{< thmref "lem-poset-contractibility" >}}，新旧两部分的交弱可缩。沿这个交作同伦推出，归纳就得到结论。另见 {{< cite HA "Lem. 1.2.4.17" >}}。
{{< /proof >}}

### 稳定范畴中的立方体 {#the-cube-lemma-in-stable-categories}

{{< definition id="main-8" title="立方体" >}}
设 $S$ 是非空有限集。一个 $S$-立方体是图表 $D\colon\mathcal P(S)\to\mathcal C$。若初顶点 $D(\varnothing)$ 是其余顶点的极限，就称它为 Cartesian 立方体。若终顶点 $D(S)$ 是其余顶点的余极限，就称它为 coCartesian 立方体。
{{< /definition >}}

{{< lemma id="lem-cube" title="立方体引理" >}}
在稳定范畴中，一个立方体是 Cartesian 的，当且仅当它是 coCartesian 的 {{< cite HA "Prop. 1.2.4.13" >}}。
{{< /lemma >}}

{{< proof >}}
从初顶点到其余部分的极限取纤维，叫作全纤维（total fibre）。从其余部分的余极限到终顶点取余纤维，叫作全余纤维（total cofibre）。把立方体沿一个方向切成两个面，先分别取这两个面的全纤维，再对所得的箭头取纤维，结果不变，因为有限极限可以交换次序。逐个方向做下去，全纤维就是迭代纤维。全余纤维同理。每个方向上，纤维都是余纤维向下平移一次，故
\[
    \operatorname{tfib}(D)\simeq\operatorname{tcofib}(D)[-|S|].
\]
左边为零刻画极限条件，右边为零刻画余极限条件。
{{< /proof >}}

### 两个缺角 {#proof-of-lemma-kan-extension-equivalence}

现在把空面放回去。对 {{< thmref "lem-Kan-extension" >}} 中的增广单纯对象，考虑立方体
\[
    \mathcal P([n])^{\mathrm{op}}\longrightarrow\mathcal C,
    \qquad S\longmapsto X_{|S|-1}.
\]
注意这里取了反范畴。初顶点是 $X_n$，终顶点是 $X_{-1}$。把 $n$ 取成 $1$，就得到开头的方块。

{{< proof title="两种 Kan 延拓的等价性" >}}
**补上 $X_{-1}$。** 删去空面，剩下的是沿 $u_n^{\mathrm{op}}$ 的限制。由 {{< thmref "lem-coinitial" >}}，这个图表的余极限就是 $F_n X$。因此左 Kan 延拓条件说这个立方体是 coCartesian 的。

**补上 $X_n$。** 右 Kan 延拓的指标范畴由所有从 $[n]$ 指向低维项的箭头组成。回到 $\Delta_+$ 里写，它的对象就是 $f\colon[m]\to[n]$，其中 $-1\leq m\lt n$。这次要保留空面，排除整个 $[n]$。

只保留其中的单射，就得到真子集按反包含关系组成的偏序集。这个包含函子有右伴随 $f\mapsto\operatorname{im}f$。事实上，在上述指标范畴中，从面 $S$ 到 $f$ 的箭头就是 $f$ 经由 $S\hookrightarrow[n]$ 的分解。恰在 $\operatorname{im}f\subseteq S$ 时，这样的分解存在且唯一。所以这个包含函子共首，右 Kan 延拓条件说立方体是 Cartesian 的。用 {{< thmref "lem-cube" >}} 即可。
{{< /proof >}}

## 从骨架滤过恢复单纯对象 {#Stable-DK}

### 骨架与分次商 {#preliminaries-the-skeletal-filtration}

先把 $F_n X$ 和通常的骨架联系起来。沿 $\Delta_{\le n}^{\mathrm{op}}\hookrightarrow\Delta^{\mathrm{op}}$ 作左 Kan 延拓得到 $\operatorname{sk}_n X$。由左 Kan 延拓的泛性质，给 $\operatorname{sk}_n X$ 一个到常值图表的映射，只需给 $X$ 的前 $n+1$ 项一个相容的余锥。因此
\[
    |\operatorname{sk}_n X|\simeq F_n X.
\]

<span id="the-geometric-intuition"></span>对单纯集来说，从第 $n-1$ 阶骨架到第 $n$ 阶骨架，每个非退化 $n$-单形贡献一份下面的黏合。

{{< tikzcd width="306" alt="沿边界添上非退化单形，得到下一阶骨架" >}}
    \coprod \partial \Delta^n \ar[r] \ar[dr,phantom,pos = 0.8,"\ulcorner"] \ar[d] & \operatorname{sk}_{n-1} X \ar[d] \\
    \coprod \Delta^n \ar[r] & \operatorname{sk}_n X.

{{< /tikzcd >}}

在稳定范畴中，把 $X_n$ 中由退化映射贡献的部分记作 $L_n X$。具体地说，这是所有非恒等满射 $[n]\twoheadrightarrow[r]$ 对应的 $X_r$ 沿退化映射作的余极限，称为 latching object。把 $L_n X\to X_n$ 的余纤维和滤过的第 $n$ 层相比，有
\[
    \mathrm{gr}_n F X\simeq\cofib(L_n X\to X_n)[n].
\]
这解释了 {{< thmref "main-3" >}} 中的平移。第 $n$ 层先把正规化的第 $n$ 项悬挂了 $n$ 次。把它移回来，所得微分也与经典正规化的微分相容 {{< cite HA "Rem. 1.2.4.3" >}}。

{{< proof title="分次商中的悬挂" >}}
在截断到第 $n$ 次的图表中，取 $\operatorname{sk}_{n-1}X\to X$ 的逐项余纤维。低于 $n$ 次的项全为零，第 $n$ 项是 $B=\cofib(L_n X\to X_n)$。对这个图表取余极限就得到 $\mathrm{gr}_n F X$。由 {{< thmref "lem-coinitial" >}}，可以改在非空面上计算。补上空面并在那里取零，所得立方体只有初顶点 $B$ 可能非零。逐个方向取余纤维得到 $B[n+1]$。另一方面，全余纤维是 $\cofib(\mathrm{gr}_n F X\to 0)$，即 $(\mathrm{gr}_n F X)[1]$。消去一次悬挂即得结论。这里约定 $\operatorname{sk}_{-1}X=0$。
{{< /proof >}}

### 逐列恢复 {#step-1-building-the-bridge-categories}

给定 $F_0\to F_1\to\cdots$，先令 $X_0=F_0$。假设已有 $X_0,\ldots,X_{n-1}$ 和它们到 $F_{n-1}$ 的增广。把这个增广与 $F_{n-1}\to F_n$ 复合。现在我们有了一个以 $F_n$ 为目标的增广图表，恰好缺少 $X_n$。由 {{< thmref "lem-Kan-extension" >}}，作右 Kan 延拓补上 $X_n$，就自动保证 $F_n$ 是补完以后这一列的余极限。

<span id="the-category"></span>要把所有面映射、退化映射和它们之间的相容性一同记录下来，可以把这些列排在一张图里。记 $\mathcal J_+$ 为 $\mathbb N\times\Delta_+^{\mathrm{op}}$ 中由 $(n,[m])$，$-1\leq m\leq n$，张成的全子范畴。

{{< tikzcd width="442" alt="从右向左依次为第零、一、二列。最上行是增广目标，其余行记录单纯次数" >}}
    \cdots & {(2,[-1])} & {(1,[-1])} & {(0,[-1])} \\
    \cdots & {(2,[0])} & {(1,[0])} & {(0,[0])} \\
    \cdots & {(2,[1])} & {(1,[1])} \\
    \cdots & {(2,[2])}
    \arrow[from=1-2, to=1-1]
    \arrow[from=1-3, to=1-2]
    \arrow[from=1-4, to=1-3]
    \arrow[from=2-2, to=1-2]
    \arrow[from=2-2, to=2-1]
    \arrow[from=2-2, to=3-2]
    \arrow[from=2-3, to=1-3]
    \arrow[from=2-3, to=2-2]
    \arrow[from=2-3, to=3-3]
    \arrow[from=2-4, to=1-4]
    \arrow[from=2-4, to=2-3]
    \arrow[shift left=3, from=3-2, to=2-2]
    \arrow[shift right=3, from=3-2, to=2-2]
    \arrow[from=3-2, to=3-1]
    \arrow[shift right=2, from=3-2, to=4-2]
    \arrow[shift left=2, from=3-2, to=4-2]
    \arrow[shift left=3, from=3-3, to=2-3]
    \arrow[shift right=3, from=3-3, to=2-3]
    \arrow[from=3-3, to=3-2]
    \arrow[shift left=4, from=4-2, to=3-2]
    \arrow[shift right=4, from=4-2, to=3-2]
    \arrow[from=4-2, to=3-2]
    \arrow[from=4-2, to=4-1]

{{< /tikzcd >}}

图中从右往左读。最上面一行是给定的滤过 $F_0\to F_1\to F_2\to\cdots$。其余各行一旦出现，就只是重复同一个 $X_m$。因此只要求**增广行以外**的水平箭头是等价。

<span id="the-category--and-the-functor-chain"></span>删去增广行得到 $\mathcal J$。用 $\mathcal E$ 记满足上述水平条件的 $\mathcal J$-图表所成的范畴，用 $\mathcal E_+$ 记满足这一条件且每列都是余极限锥的 $\mathcal J_+$-图表所成的范畴。于是有
\[
    \Fun(\Delta^{\mathrm{op}},\mathcal C)
    \xrightarrow{G}\mathcal E
    \xleftarrow{G'}\mathcal E_+
    \xrightarrow{G''}\Fun(\mathbb N,\mathcal C).
\]
$G$ 把每个 $X_m$ 重复填入各列，$G'$ 忘掉增广行，$G''$ 只保留增广行。

### 三个等价 {#step-2-proving-the-equivalences}

<span id="the-functor--is-an-equivalence"></span>**重复各项。** 先只看第 $0$ 到第 $k$ 列。把 $(n,[m])$ 送到 $(k,[m])$，就得到往最后一列的投影。恒等函子到这个投影再接包含的自然变换由水平箭头给出。于是对 $\mathcal E$ 中的图表，限制到最后一列，再沿投影拉回来，就得到了原来的图表。对所有 $k$ 取极限，便知 $G$ 是等价。

<span id="the-functor--is-an-equivalence-1"></span>**添上增广行。** 在 $(n,[-1])$ 处沿 $\mathcal J\hookrightarrow\mathcal J_+$ 作左 Kan 延拓，要对前 $n+1$ 列取余极限。第 $n$ 列的包含有左伴随，就是刚才的投影，因而共尾（cofinal）。只算这一列即可。由 {{< thmref "lem-coinitial" >}}，这个余极限存在。左 Kan 延拓同时给出了增广行之间的箭头，所以 $G'$ 是等价。

<span id="the-functor--is-an-equivalence-2"></span>**从增广行往回填。** 这就是上面的逐列构造。还需要说明的是，补这些项时没有额外的相容性要选。

{{< proof title="逐列构造的泛性质" >}}
保留整条增广行和第 $0$ 到第 $k-1$ 列。添第 $k$ 列时，$F_k$ 已经给定。先添 $(k,[s])$，$0\leq s\lt k$。对每个这样的点，来自旧图表的箭头中有终对象
\[
    (k-1,[s])\longrightarrow(k,[s]).
\]
因此要求这些水平箭头是等价，恰好就是要求这一步为左 Kan 延拓。它把旧的增广与 $F_{k-1}\to F_k$ 复合，尚未要求 $F_k$ 为余极限。

再添 $(k,[k])$。从它出发的箭头可以到达本列的低维项，也可以到达以后各列的增广目标。后一类箭头都经由 $(k,[-1])$，所以算右 Kan 延拓时只须看本列。由 {{< thmref "lem-Kan-extension" >}}，这一步是右 Kan 延拓，恰好等价于要求 $F_k$ 是本列的余极限。$k=0$ 时第一步为空，第二步给出 $X_0\simeq F_0$。

两次都是沿全忠实包含作 Kan 延拓，限制回去便给出逆等价。这对图表之间的映射也成立 {{< cite HTT "Prop. 4.3.2.15" >}}。逐列取极限，得到 $G''$ 是等价。
{{< /proof >}}

<span id="alternative-perspective-on"></span>也可以把第一个等价读作局部化。把 $\mathcal J$ 中的水平箭头形式地变成等价，就是把各个截断 $\Delta_{\le k}^{\mathrm{op}}$ 沿包含取余极限，得到 $\Delta^{\mathrm{op}}$。现在沿 $G$、$(G')^{-1}$、$G''$ 走一遍，第 $n$ 项正是 $F_n X$。这就证明了 {{< thmref "thm-stable-DK" >}}。

## 下降与余单子性 {#chap:application}

以下设 $\mathcal C$ 是可表现的稳定对称幺半范畴，张量积对每个变量都保持余极限，$\mathbf 1$ 是张量单位。取交换代数 $A\in\mathrm{CAlg}(\mathcal C)$，考虑纯量扩张（extension of scalars）与遗忘函子构成的伴随

{{< tikzcd width="220" alt="左伴随把 M 送到 M 与 A 的张量积，右伴随忘掉模结构" >}}
    {\mathcal{C}} \ar[r,shift left=3,"-\otimes A"]\ar[r,phantom,"\bot"] & \mathsf{Mod}_A(\mathcal{C}) \ar[l,shift left=3,"\operatorname{Forget}"]

{{< /tikzcd >}}

### 两种恢复问题 {#the-descent-problem}

记左伴随为 $L$，右伴随为 $U$。给定 $M\in\mathcal C$，我们知道 $M\otimes A$，还知道沿着 $A$ 的各次张量幂得到的相容数据。把这些数据排成增广余单纯对象
\[
    M\longrightarrow C^\bullet_A(M),
    \qquad C^q_A(M)=M\otimes A^{\otimes(q+1)}.
\]
余面映射插入单位，余退化映射把相邻的两个 $A$ 相乘。这就是带系数 $M$ 的余杠构造（cobar construction）。我们能不能取整体化把 $M$ 恢复出来？

还有一个方向。若一开始只给我们一个带下降数据的 $A$-模，也就是一个 $LU$-余代数，它一定来自某个 $M$ 吗？要同时恢复对象和映射，就要证明比较函子
\[
    \mathcal C\longrightarrow
      \operatorname{CoAlg}_{LU}(\mathrm{Mod}_A(\mathcal C))
\]
是等价。这就是 $L$ 的余单子性（comonadicity）。先来看一个可以同时处理这两个问题的条件。

### 可下降代数 {#descendable-algebras}

{{< definition id="def-descendable" title="可下降性" >}}
记 $\langle A\rangle$ 为包含 $A$ 的最小全子范畴，对有限极限、有限余极限、回缩以及与任意对象作张量积封闭，称为 $A$ 生成的厚张量理想（thick tensor ideal）。若 $\mathbf 1\in\langle A\rangle$，就称 $A$ 可下降（descendable）{{< cite Mathew "Def. 3.18" >}}。
{{< /definition >}}

定义中只允许有限步构造，整体化却要取无穷极限。我们不妨把问题倒过来问。算到第 $n$ 步，$M$ 和 $\mathrm{Tot}_n C^\bullet_A(M)$ 之间还差什么？

### 余杠构造与 Adams 塔 {#key-tool-stable-doldkan}

第零步只看见 $M\to M\otimes A$。记 $\rho\colon I\to\mathbf 1$ 为单位映射 $\mathbf 1\to A$ 的纤维映射。由于张量积对每个变量都正合，第零步的纤维就是 $M\otimes I$。第一步呢？开头的方块对偶过来，左上角应该填 $\mathrm{Tot}_1 C^\bullet_A(M)$。我们先在这个位置放 $M$，看看还差什么。图中简记 $C^0=M\otimes A$，$C^1=M\otimes A^{\otimes2}$。
\[
    \begin{CD}
    M @>>> C^0\\
    @VVV @VV{d^1}V\\
    C^0 @>{d^0}>> C^1 .
    \end{CD}
\]
$d^0$ 在原有的 $A$ 之前插入单位，$d^1$ 在它之后插入。由 {{< thmref "lem-coinitial" >}}，除去左上角，另外三个顶点的拉回就是 $\mathrm{Tot}_1 C^\bullet_A(M)$。所以我们要算的是整个方块的全纤维。先沿水平方向取纤维，得到 $M\otimes I\to M\otimes I\otimes A$。再取一次纤维，得到 $M\otimes I^{\otimes2}$。

{{< construction id="main-11" title="Adams 塔" >}}
令 $T_0(M)=M$，反复作同一件事
\[
    T_{s+1}(M)=\operatorname{fib}
        \bigl(T_s(M)\to T_s(M)\otimes A\bigr).
\]
所得到的逆向塔称为 $M$ 的 $A$-Adams 塔 {{< cite MNN "Constr. 2.2" >}}。
{{< /construction >}}

{{< remark id="rmk-adams" title="塔的转移映射" >}}
由正合性，$T_s(M)\simeq M\otimes I^{\otimes s}$。从第 $s+1$ 项到第 $s$ 项，就是在最后一个 $I$ 上应用 $\rho$。因此从第 $s$ 项一直走到 $M$ 的复合是
\[
    \rho_M^{(s)}=\mathrm{id}_M\otimes\rho^{\otimes s}
       \colon M\otimes I^{\otimes s}\to M.
\]
{{< /remark >}}

{{< theorem id="thm-translate" title="部分整体化的纤维" >}}
对每个 $n\geq0$，有与塔的转移映射相容的纤维列
\[
    T_{n+1}(M)\xrightarrow{\rho_M^{(n+1)}} M
       \longrightarrow\mathrm{Tot}_n C^\bullet_A(M).
\]
所以稳定 Dold–Kan 对应给余杠构造配的是右端的塔，它的第 $n$ 项是 $\rho_M^{(n+1)}$ 的余纤维。左端是去掉 $T_0(M)$ 的 Adams 塔 {{< cite MNN "Prop. 2.14" >}}。
{{< /theorem >}}

{{< proof >}}
对每个 $S\subseteq[n]$，在 $S$ 的位置放 $A$，在其余位置放 $\mathbf 1$，再与 $M$ 作张量积。这给出一个 $(n+1)$ 维立方体
\[
    D(S)=M\otimes A^{\otimes |S|}.
\]
空集处是 $M$。去掉空集以后，恰好得到 $C^\bullet_A(M)$ 沿 $u_n$ 的限制，故其极限是 $\mathrm{Tot}_n C^\bullet_A(M)$。每沿一个方向取纤维，就把相应的单位映射换成 $I$。共取 $n+1$ 次，得到 $M\otimes I^{\otimes(n+1)}$，它到初顶点的映射就是 $\rho_M^{(n+1)}$。

限制到不含最后一个位置的面，部分整体化从第 $n$ 步退回第 $n-1$ 步。全纤维之间的映射就是在最后一个因子上应用 $\rho$。
{{< /proof >}}

**一个收敛的例子。** 取 $p$ 为素数，$R=\mathbb Z_p$ 为 $p$ 进整数环，在 $\mathsf D(R)$ 中取 $A=\mathbb F_p$。由纤维列 $R\xrightarrow{p}R\to A$，我们有 $I\simeq R$，而 $\rho$ 是乘 $p$。于是
\[
    \mathrm{Tot}_n C^\bullet_A(R)
       \simeq \cofib(R\xrightarrow{p^{n+1}}R)
       \simeq R/p^{n+1}.
\]
转移映射是自然的满射，取逆极限确实回到 $R$。但把 $R$ 换成它的分式域 $\mathbb Q_p$，乘 $p$ 就成了同构，所有部分整体化都为零。只检验单位对象的余杠构造，就会漏掉 $\mathbb Q_p$。

### Adams 塔的幂零性 {#from-descendability-to-nilpotence}

在刚才的例子里，$\rho$ 的任意有限次张量幂都是乘 $p$ 的某个幂，没有一次是零。如果走有限步就能使复合零伦，情形会有什么不同？

{{< theorem id="main-13" title="可下降性与幂零性" >}}
$A$ 可下降，当且仅当对某个 $N\geq1$，映射
\[
    \rho^{\otimes N}\colon I^{\otimes N}\longrightarrow\mathbf 1
\]
零伦。等价地，对所有 $M$ 和 $s\geq0$，复合 $T_{s+N}(M)\to T_s(M)$ 都零伦，且可以用同一个 $N$。
{{< /theorem >}}

先看 $M=A$。在纤维列
\[
    A\otimes I\xrightarrow{\mathrm{id}\otimes\rho} A
        \xrightarrow{\mathrm{id}\otimes\eta} A\otimes A,
\]
这里 $\eta$ 是单位映射，第二个箭头有左逆，就是乘法。于是第一个箭头零伦 {{< cite MNN "Prop. 2.5" >}}。纤维本身还可以很大。刚才取 $R=\mathbb Z_p$、$A=\mathbb F_p$ 时，$A\otimes_R I\simeq A$，而从它到 $A$ 的箭头是乘 $p$，恰好为零。

{{< proof title="幂零指数与余纤维列" >}}
记 $\mathcal N$ 为所有使某个 $\rho_M^{(s)}$ 零伦的对象 $M$ 所成的全子范畴。它包含 $A$，对平移、回缩和与任意对象作张量积封闭。只须看余纤维列 $X\to Y\to Z$。假设 $X$ 和 $Z$ 的指数分别是 $a$ 和 $b$。

由自然性，复合 $Y\otimes I^{\otimes b}\to Y\to Z$ 零伦，所以在同伦范畴里，$\rho_Y^{(b)}$ 经由 $X$ 分解。记提升为 $h\colon Y\otimes I^{\otimes b}\to X$。再往前走 $a$ 步，由自然性有
\[
    h\circ \rho_{Y\otimes I^{\otimes b}}^{(a)}
      =\rho_X^{(a)}\circ(h\otimes\mathrm{id}_{I^{\otimes a}})=0.
\]
于是 $a+b$ 是 $Y$ 的一个指数。故 $\mathcal N$ 是厚张量理想。若 $A$ 可下降，取 $M=\mathbf 1$ 就得到所求的 $N$。与 $M\otimes I^{\otimes s}$ 作张量积，便知同一个 $N$ 对所有起点都适用。

反过来，若 $\rho^{\otimes N}$ 零伦，$\mathbf 1$ 就是这个映射的余纤维的回缩。由 {{< thmref "thm-translate" >}}，这个余纤维是 $\mathrm{Tot}_{N-1}C^\bullet_A(\mathbf 1)$。按非空面来算，它是 $A,A^{\otimes2},\ldots,A^{\otimes N}$ 构成的有限图表的极限，所以属于 $\langle A\rangle$。取回缩即得 $\mathbf 1\in\langle A\rangle$。
{{< /proof >}}

这就回答了第一个恢复问题。若 $A$ 可下降，在 Adams 塔里只取第 $0,N,2N,\ldots$ 项，所得子塔的极限不变，转移映射却都零伦。这样的塔极限为零。事实上，塔的极限是各项乘积上 $\mathrm{id}-\mathrm{shift}$ 的纤维，而这里 $\mathrm{shift}$ 零伦。对 {{< thmref "thm-translate" >}} 的纤维列取极限就得到
\[
    M\xrightarrow{\sim}\mathrm{Tot}\,C^\bullet_A(M).
\]

### 幂零加厚 {#geometric-interpretation-nilpotent-thickening}

这个幂零条件与交换代数里的幂零理想有什么关系？取普通交换环 $R$ 及理想 $J$，令 $A=R/J$。在 $\mathsf D(R)$ 中，$\rho$ 就是 $J\hookrightarrow R$。若 $J^N=0$，映射
\[
    \underbrace{J\otimes_R^{\mathbf L}\cdots\otimes_R^{\mathbf L}J}_{N}\longrightarrow R
\]
就零伦。因为源连合而靶集中在零次，这个映射由零次同调上的映射决定，后者正是把 $N$ 个元素相乘。因此幂零加厚（nilpotent thickening）$\Spec(R/J)\hookrightarrow\Spec R$ 给出了可下降的例子。

可下降的映射还要多得多。譬如 $k\to k\times k$ 的对角映射有左逆，故 $N=1$ 就够了。几何上，这是两个点到一个点的映射，当然不会是幂零加厚。

### 余单子性 {#the-main-result-descendable-barrbeck}

刚才的计算从一个已知的 $M$ 出发。要从任意下降数据回到 $\mathcal C$，还要检验什么？

{{< theorem id="thm-descendable" title="可下降代数的 Barr–Beck 定理" >}}
若 $A$ 可下降，纯量扩张 $L\colon\mathcal C\to\mathrm{Mod}_A(\mathcal C)$ 是余单子性的 {{< cite Mathew "Prop. 3.22" >}}。
{{< /theorem >}}

由 Barr–Beck 定理的对偶形式 {{< cite HA "Thm. 4.7.3.5" >}}，$L$ 要能检测等价，还要保持每个经 $L$ 后分裂的余单纯对象的整体化。第二个条件涵盖了所有这样的 $X^\bullet$，只算刚才那一个余杠构造还不够。

{{< proof >}}
若 $M\otimes A=0$，则所有使 $M\otimes B=0$ 的 $B$ 构成包含 $A$ 的厚张量理想。取 $B=\mathbf 1$ 得 $M=0$。对一个映射的余纤维用这个论证，便知 $L$ 检测等价。

固定一个经 $L$ 后分裂的 $X^\bullet$，即 $LX^\bullet$ 可以补成带额外余退化映射的分裂增广余单纯对象。为了把 $A$ 移进整体化，我们先多放一个因子 $B$，考虑比较映射
\[
    A\otimes\mathrm{Tot}(B\otimes X^\bullet)
       \longrightarrow\mathrm{Tot}(A\otimes B\otimes X^\bullet).
\]
当 $B=A\otimes Z$ 时，忘掉 $LX^\bullet$ 的模结构，再与 $Z$ 作张量积，得到的 $B\otimes X^\bullet$ 仍然分裂。分裂增广余单纯对象的极限由增广项给出，且被任意函子保持，所以比较映射是等价。

两边作为 $B$ 的函子都正合，所以使比较映射成为等价的 $B$ 对有限极限、有限余极限和回缩封闭。它们已经包含所有 $A\otimes Z$，因而包含 $\langle A\rangle$。取 $B=\mathbf 1$，就得到了所需的比较等价。这里用到了遗忘函子 $U$ 创建极限并检测等价。
{{< /proof >}}

这里无须假设 $A\otimes-$ 保持任意无穷极限。多放一个因子 $B$，就可以先在余单纯对象已经分裂的情形下验证比较映射，再用有限次构造回到 $B=\mathbf 1$。

## 致谢 {#acknowledgements}

感谢 [Marc Hoyois](https://hoyois.app.uni-regensburg.de/index.html) 邀请我在 Goodwillie Calculus Seminar 作报告。{{< thmref "lem-coinitial" >}} 中直接从偏序集出发的证明思路来自 [Yuchen Wu](https://sites.google.com/view/yuchen-wu/research)，在此特别致谢。原讲稿的英文校订得到了 Gemini 的帮助。

## 参考文献 {#references}

<ul class="refs">
<li id="ref-HA"><strong>Jacob Lurie</strong>. <em>Higher Algebra</em> (2017). <a href="https://www.math.ias.edu/~lurie/papers/HA.pdf#page=66">§1.2.4</a>, <a href="https://www.math.ias.edu/~lurie/papers/HA.pdf#page=685">§4.7.3</a>.</li>
<li id="ref-HTT"><strong>Jacob Lurie</strong>. <em>Higher Topos Theory</em>. Annals of Mathematics Studies 170, Princeton University Press (2009). <a href="https://www.math.ias.edu/~lurie/papers/HTT.pdf">PDF</a>.</li>
<li id="ref-MNN"><span id="ref-Mathew_2017"></span><strong>Akhil Mathew, Niko Naumann and Justin Noel</strong>. <em>Nilpotence and descent in equivariant stable homotopy theory</em>. Adv. Math. <strong>305</strong> (2017), 994–1084. <a href="https://arxiv.org/abs/1507.06869">arXiv:1507.06869</a>.</li>
<li id="ref-Mathew"><span id="ref-mathew2016galoisgroupstablehomotopy"></span><strong>Akhil Mathew</strong>. <em>The Galois group of a stable homotopy theory</em>. Adv. Math. <strong>291</strong> (2016), 403–541. <a href="https://arxiv.org/abs/1404.2156">arXiv:1404.2156</a>.</li>
</ul>

另见[《谱的基本观念》§9.2.1](/papers/notes/spectra-basic-ideas.pdf#page=141)。原讲稿还列出了以下参考资料。

<ul class="refs">
<li id="ref-kerodon"><strong>Jacob Lurie</strong>. <a href="https://kerodon.net"><em>Kerodon</em></a>.</li>
<li id="ref-haine2025fullyfaithfulfunctorspushouts"><strong>Peter J. Haine, Maxime Ramzi and Jan Steinebrunner</strong>. <em>Fully faithful functors and pushouts of ∞-categories</em> (2025). <a href="https://arxiv.org/abs/2503.03916">arXiv:2503.03916</a>.</li>
<li id="ref-heyer20246functorformalismssmoothrepresentations"><strong>Claudius Heyer and Lucas Mann</strong>. <em>6-Functor Formalisms and Smooth Representations</em> (2024). <a href="https://arxiv.org/abs/2410.13038">arXiv:2410.13038</a>.</li>
</ul>

[^1]: 采用同调编号，$\partial\colon C_n\to C_{n-1}$。这里的非负次指 $n\lt 0$ 时 $C_n=0$。

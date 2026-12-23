---
title: "代数 K-理论导引"
slug: introduction-to-algebraic-k-theory
date: 2026-12-16
lastmod: 2026-12-17
isCJKLanguage: true
math: true
draft: false
description: "从有限集容斥与同调论的切除思想出发，经 K₀、K₁ 与 Waldhausen S•-构造走进稳定范畴上的万有加性不变量；再以结点三次曲线展示连合局部化的失效，由 Calkin 去环路建出非连合代数 K-理论并衔接到 Efimov 连续 K-理论。"
tags:
  - K-理论
  - 代数 K-理论
  - Waldhausen S•-构造
  - 局部化不变量
  - 稳定范畴
categories:
  - 数学
ShowToc: true
TocOpen: false
comments: true
---

计算有限集的基数有一个再熟悉不过的规则——对任意有限子集 $S,T\subseteq U$，容斥原理（切除律）给出
\[
    |S\cup T| = |S| + |T| - |S\cap T|.
\]
连同空集归零 $|\varnothing|=0$ 与单点归一化 $|\{\ast\}|=1$，这条切除律便唯一决定了整个计数方式。把有限集升格为有限空间，容斥原理化作**同调论**（homology theory）：一个把空集送到 $0$、把有限空间的同伦推出 $A\cup_C B$ 送到推出 $H(A)\cup_{H(C)} H(B)$ 的谱值函子，同样由它在单点上的值 $H(\ast)$ 唯一决定。广义而言，同调论就是满足某种切除律的计数程序。

**代数 $K$-理论**把这套思路搬到了代数与几何对象——投射模、向量丛、完美复形与小{{< wiki "stable-category" "稳定范畴" >}}——之上，把计数工具从纯数字升级为高阶代数。对一个小稳定范畴 $\mathcal A$，其极大子群胚（对象的模空间）$\mathcal A^\simeq$ 已经记下了所有对象及其自同构；Barwick 与 Blumberg–Gepner–Tabuada 的定理表明，代数 $K$-理论正是从 $(-)^\simeq$ 出发、对稳定范畴中的“正合列”满足切除律的**万有同调论** {{< cite Bar16 >}} {{< cite BGT13 >}}。更精妙的计数体系换来更强的形式性质（切除律足以把已知计算拼接成新结果），而借助群完备化把范畴机器接回矩阵群与群同调，又能为这台机器提供最基础的算例。

从第二节起凡称“范畴”除特别说明外均指 $\infty$-范畴；所有极限、余极限与 Verdier 商均取导出版本，以 $\mathsf{An}$ 记生象（anima）范畴、$\mathrm{Sp}$ 记谱范畴、$\mathbb S$ 记球谱、$\Omega$ 记环路（降一阶）函子、$\Map$ 记映射生象（映射空间）、$\Hom$ 记映射谱、$\mathrm{Cat}^{\mathrm{perf}}$ 记小幂等完备稳定范畴及其正合函子构成的范畴。

## 从计数到 $K_0$ 与 $K_1$ {#k0-and-k1}

在域 $k$ 上，线性代数里的计数只用两个量就全部封顶：有限维向量空间由维数 $\dim_k V\in\mathbb N$ 分类，可逆矩阵在初等行变换下由行列式 $\det A\in k^\times$ 分类。换成一般结合含幺环 $R$，两个量都会遇到精细得多的障碍。

维数能相加，也能相消。后一步用到了有限性——若把无限直和也放进 $K_0$，无穷和就会吸收掉任意对象，使整个群坍缩为零。假如给 $W$ 多添一个基向量，还能得到与 $W$ 同构的空间吗？

{{< breakable-proof "finite" >}}

记 $\operatorname{Proj}^{\mathrm{fg}}(R)$ 为有限生成右投射 $R$-模构成的范畴。把同构类构成的交换幺半群（运算为直和 $\oplus$）作群完备化，得到 **Grothendieck 群** $K_0(R)$：其中 $[P]=[Q]$ 当且仅当存在 $n\ge 0$ 使 $P\oplus R^n\cong Q\oplus R^n$（稳定同构）。若只拿自由模 $\operatorname{Free}^{\mathrm{fg}}(R)$ 来算，对满足不变基数性质的环只会得到 $\mathbb Z$，漏掉一切非自由投射模；把自由模扩大到投射模（也就是添入所有直和项／幂等元的像），正是**幂等完备化**（idempotent completion）的操作。对一般正合范畴或小稳定范畴 $\mathcal A$，短正合列（或{{< wiki "cofiber" "余纤维" >}}列）$X\to Y\to Z$ 未必分裂，此时把 $K_0(\mathcal A)$ 定义为由同构类 $[X]$ 生成、模去全部关系 $[Y]=[X]+[Z]$ 所得的 Abel 群。对 $R$ 上的完美复形范畴 $\mathrm{Perf}(R)$（拟同构意义下为有限生成投射模的有界复形），Euler 示性数 $P_\bullet\mapsto\sum_i(-1)^i[P_i]$ 给出同构 $K_0(\mathrm{Perf}(R))\cong K_0(R)$。

两个具体算例立刻拉开 $K_0$ 与单纯维数的距离：

- **非自由投射模与挠元**　在 $R=\mathbb Z[\sqrt{-5}]$ 中记 $u=1+\sqrt{-5}$，$\bar u=1-\sqrt{-5}$。理想 $\mathfrak p=(2,u)$ 的指数为 $2$，但 $a^2+5b^2=2$ 无整数解，因而 $\mathfrak p$ 不是主理想，也就不自由。把两份 $\mathfrak p$ 加在一起却能得到自由模。下面两个矩阵给出互逆的映射 $R^2\rightleftarrows\mathfrak p\oplus\mathfrak p$。
\[
    M=\begin{pmatrix}2&\bar u\\u&2\end{pmatrix},
    \qquad
    M^{-1}=\begin{pmatrix}-1&\bar u/2\\u/2&-1\end{pmatrix}.
\]
因为 $\bar u=2-u\in\mathfrak p$，$M$ 的每一列都落在 $\mathfrak p\oplus\mathfrak p$ 里。再用 $u\bar u=6$ 和 $u^2=2u-6$，就能验算 $M^{-1}$ 把两份 $\mathfrak p$ 映回 $R^2$。于是 $\mathfrak p$ 是 $R^2$ 的秩 $1$ 直和项。由 Dedekind 整环 $D$ 上的 Steinitz 定理，$(\operatorname{rk},\det)\colon K_0(D)\xrightarrow{\sim}\mathbb Z\oplus\operatorname{Cl}(D)$；此处 $[\mathfrak p]-[R]$ 正生成 $K_0(\mathbb Z[\sqrt{-5}])\cong\mathbb Z\oplus\mathbb Z/2$ 中的 $2$-挠分量。
- **非分裂正合列与射影直线**：在射影直线 $\mathbb P^1_k$ 上，扭曲层 $\mathcal O(n)$ 与齐次坐标 $s_0,s_1\in\Gamma(\mathbb P^1_k,\mathcal O(1))$（见[《从方程的解到拟凝聚模》](/zh/notes/from-equations-to-quasi-coherent-modules/#twisting-sheaves)）组成短正合列
\[
    0\longrightarrow\mathcal O(-1)\xrightarrow{(s_0,s_1)}\mathcal O^{\oplus 2}\xrightarrow{(-s_1,s_0)}\mathcal O(1)\longrightarrow 0.
\]
因为 $\Hom(\mathcal O(1),\mathcal O)=\Gamma(\mathbb P^1_k,\mathcal O(-1))=0$，该序列并不分裂，$\mathcal O(-1)\oplus\mathcal O(1)\not\cong\mathcal O^{\oplus 2}$；但在 $K_0(\mathbb P^1_k)$ 中它依然给出 $[\mathcal O(-1)]+[\mathcal O(1)]=2[\mathcal O]$。反复扭转推出对一切 $n\in\mathbb Z$ 均有 $[\mathcal O(n)]=n[\mathcal O(1)]-(n-1)[\mathcal O]$，配合 Birkhoff–Grothendieck 分裂定理即得 $(\operatorname{rk},\deg)\colon K_0(\mathbb P^1_k)\xrightarrow{\sim}\mathbb Z^2$。

一个模在 $K_0$ 里的类与秩二自由模相同，它就一定有一组基吗？以单位球面为例，切平面补上一条径向直线就得到 $\mathbb R^3$。在北极选好的两支切向量，投到别处的切平面上，还能处处作基吗？

{{< breakable-proof "sphere" >}}

转向矩阵的稳定分类：沿 $A\mapsto\operatorname{diag}(A,1)$ 取并集得到无限一般线性群 $\mathrm{GL}(R)=\bigcup_{n\ge 1}\mathrm{GL}_n(R)$，并记 $E(R)=\bigcup_{n\ge 1}E_n(R)$ 为所有初等矩阵 $e_{ij}(r)=I+rE_{ij}$（$i\neq j$）生成的子群。

{{< proposition id="prop-whitehead" title="Whitehead 引理与 K₁(R)" >}}
对任意结合含幺环 $R$，初等子群恰好等于换位子群：$E(R)=[\mathrm{GL}(R),\mathrm{GL}(R)]=[E(R),E(R)]$。因此 $E(R)$ 是 $\mathrm{GL}(R)$ 的正规子群，且商群
\[
    K_1(R)\;\coloneqq\;\mathrm{GL}(R)/E(R)\;=\;\mathrm{GL}(R)^{\mathrm{ab}}
\]
是 Abel 群。当 $R$ 交换时，行列式 $\det\colon K_1(R)\twoheadrightarrow R^\times$ 沿 $\mathrm{GL}_1(R)\hookrightarrow\mathrm{GL}(R)$ 分裂，给出分解 $K_1(R)\cong R^\times\oplus SK_1(R)$，其中 $SK_1(R)\coloneqq\mathrm{SL}(R)/E(R)$ {{< cite Wei13 "Ch. III, §1" >}}。
{{< /proposition >}}

{{< proof >}}
当 $n\ge 3$ 时对两两不同的指标 $i,j,k$ 有 $[e_{ij}(r),e_{jk}(1)]=e_{ik}(r)$，立得 $E(R)\subseteq[E(R),E(R)]\subseteq[\mathrm{GL}(R),\mathrm{GL}(R)]$。反过来对任意 $X\in\mathrm{GL}_n(R)$，分块乘积
\[
    \begin{pmatrix}X&0\\0&X^{-1}\end{pmatrix}
    =\begin{pmatrix}I&X\\0&I\end{pmatrix}
     \begin{pmatrix}I&0\\-X^{-1}&I\end{pmatrix}
     \begin{pmatrix}I&X\\0&I\end{pmatrix}
     \begin{pmatrix}I&-I\\0&I\end{pmatrix}
     \begin{pmatrix}I&0\\I&I\end{pmatrix}
     \begin{pmatrix}I&-I\\0&I\end{pmatrix}
\]
落在 $E_{2n}(R)$ 内；而 $\operatorname{diag}(ABA^{-1}B^{-1},I)=\operatorname{diag}(A,A^{-1})\cdot\operatorname{diag}(B,B^{-1})\cdot\operatorname{diag}((BA)^{-1},BA)$，故 $[\mathrm{GL}(R),\mathrm{GL}(R)]\subseteq E(R)$。
{{< /proof >}}

在域 $k$ 或整数环 $\mathbb Z$ 等 Euclid 整环上，初等行变换把任意矩阵化至对角形式，故 $SK_1=0$，立即得到 $K_1(k)\cong k^\times$ 与 $K_1(\mathbb Z)\cong\{\pm 1\}$（按 Bass–Milnor–Serre 定理，一切数域整数环的 $SK_1$ 同样为零）。然而在几何环中 $SK_1$ 可以非平凡：取单位圆坐标环 $R=\mathbb R[x,y]/(x^2+y^2-1)$，每个初等矩阵 $e_{ij}(f)$ 都由 $t\mapsto e_{ij}(tf)$ 缩成常值映射，从而在 $\pi_1(\mathrm{SL}(\mathbb R))\cong\mathbb Z/2$ 中归零；而旋转矩阵
\[
    M=\begin{pmatrix}x&-y\\y&x\end{pmatrix}\in\mathrm{SL}_2(R)
\]
给出 $\pi_1(\mathrm{SO}(2))$ 的生成元并映至 $\pi_1(\mathrm{SL}(\mathbb R))$ 的生成元，不能写成初等矩阵之积，它在 $SK_1(R)\cong\mathbb Z/2$ 中非零 {{< cite Wei13 "Ch. III, §1" >}}。

Bass 将 $K_1(R)$ 改写成范畴形式（{{< cite Bas68 >}}）：它由二元组 $(P,\alpha)$（$P\in\operatorname{Proj}^{\mathrm{fg}}(R)$，$\alpha\in\operatorname{Aut}_R(P)$）生成，模去自同构的短正合列关系与 $[P,\alpha\beta]=[P,\alpha]+[P,\beta]$。这样看下去，$K_0$ 读出模空间 $\mathcal A^\simeq$ 的连通分支 $\pi_0$，$K_1$ 读出自同构回路 $\pi_1$，二者都服从短正合列的加性律。如果在集合层面把 $\pi_0$ 强行作商，所有高阶自同构与同伦信息都会一并丢光；要想同步记下 $K_0,K_1,K_2,\dots$，必须改在**生象层面**把每条短正合列黏成一条实心 $2$-单形。

## Waldhausen $S_\bullet$-构造与群完备化 {#waldhausen-s-dot}

设 $\mathcal A\in\mathrm{Cat}^{\mathrm{perf}}$ 为小幂等完备稳定范畴。在同伦论中，把一组对象按“有限滤过”排开并记下相邻余纤维，正是 Waldhausen $S_\bullet$-构造的出发点。

{{< definition id="def-s-dot" title="Waldhausen S•-构造与连合 K-理论" >}}
对每个 $n\ge 0$，记 $\operatorname{Ar}[n]=\Fun([1],[n])$ 为满足 $0\le i\le j\le n$ 的箭头偏序集。定义 $S_n(\mathcal A)\subseteq\Fun(\operatorname{Ar}[n],\mathcal A)$ 为全体满足以下条件的图式 $(X_{i,j})$ 组成的全子范畴：对一切 $i$ 有 $X_{i,i}\simeq 0$，且对一切 $0\le i\le j\le k\le n$，序列 $X_{i,j}\to X_{i,k}\to X_{j,k}$ 是 $\mathcal A$ 中的余纤维列。

逐维取极大子群胚得到简约单纯生象 $S_\bullet(\mathcal A)^\simeq\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathsf{An}$。称 $\Omega^\infty K(\mathcal A)\coloneqq\Omega|S_\bullet(\mathcal A)^\simeq|$ 为 $\mathcal A$ 的<strong>{{< wiki "connective-k-theory" "连合 $K$-理论" >}}空间</strong>，其迭代构造 $m\mapsto|S_\bullet^{(m)}(\mathcal A)^\simeq|$（$m\ge 1$）组装为**连合 $K$-理论谱** $K(\mathcal A)\in\mathrm{Sp}_{\ge 0}$，高阶代数 $K$-群定义为 $K_n(\mathcal A)\coloneqq\pi_n K(\mathcal A)$ {{< cite Wal85 >}} {{< cite BGT13 "§7.1" >}}。
{{< /definition >}}

把图式限制在顶行 $X_{0,1}\to X_{0,2}\to\cdots\to X_{0,n}$ 给出等价 $S_n(\mathcal A)\xrightarrow{\sim}\Fun(\Delta^{n-1},\mathcal A)$（$n\ge 1$；稳定范畴上的滤过结构可对照[《稳定 Dold–Kan 对应与下降》](/zh/notes/stable-doldkan-and-descent/#what-is-the-stable-doldkan-correspondence)），其余项 $X_{i,j}\simeq\cofib(X_{0,i}\to X_{0,j})$ 均由顶行唯一确定。特别地 $S_0(\mathcal A)^\simeq\simeq\ast$ 只有基点 $0$，$S_1(\mathcal A)^\simeq\simeq\mathcal A^\simeq$，$S_2(\mathcal A)^\simeq\simeq\Fun(\Delta^1,\mathcal A)^\simeq$ 参数化全部余纤维列 $A\to B\to C$（三条面映射分别读出 $d_2=A$、$d_0=C$ 与 $d_1=B$）。

这一低维胞腔结构立刻把同伦群的阶数移位说清：因为 $S_0^\simeq\simeq\ast$，几何实现 $|S_\bullet(\mathcal A)^\simeq|$ 的 $1$-骨架就是以 $0$ 为基点的约化纬悬 $\Sigma(\mathcal A^\simeq)$，其包含映射伴随到典范映射 $\mathcal A^\simeq\to\Omega|S_\bullet(\mathcal A)^\simeq|=\Omega^\infty K(\mathcal A)$。下面的交互图依次展示了低维胞腔如何把对象送成环路（给出 $\pi_1|S_\bullet(\mathcal A)^\simeq|\cong K_0(\mathcal A)$，且 $A\oplus C\simeq C\oplus A$ 迫使群交换）、把余纤维列填成实心 $2$-单形，以及把自同构 $\alpha\in\pi_1(\mathcal A^\simeq,X)$ 扫成 $2$-胞腔（给出 $\pi_2|S_\bullet(\mathcal A)^\simeq|\cong K_1(\mathcal A)$）。

{{< ktheory-figure "sdot" >}}

让 $K(\mathcal A)$ 成为一个谱而不只是单个环路空间的引擎，是 Waldhausen 的加性定理。

{{< theorem id="thm-additivity" title="Waldhausen 加性定理" >}}
对任意 $\mathcal A\in\mathrm{Cat}^{\mathrm{perf}}$，面映射 $(d_2,d_0)\colon S_2(\mathcal A)\to\mathcal A\times\mathcal A$（把余纤维列 $A\to B\to C$ 映到两端 $(A,C)$）在连合 $K$-理论上诱导等价
\[
    K(S_2(\mathcal A))\xrightarrow{\;\sim\;}K(\mathcal A)\oplus K(\mathcal A)
\]
{{< cite Wal85 "Thm. 1.4.2" >}} {{< cite BGT13 "§7.1" >}}。
{{< /theorem >}}

加性定理其实在生象层面 $|S_\bullet(S_2(\mathcal A))^\simeq|\xrightarrow{\sim}|S_\bullet(\mathcal A)^\simeq|^{\times 2}$ 上即已成立，并带来两条直接推论。其一，若正合函子 $F',F,F''\colon\mathcal A\to\mathcal B$ 构成余纤维列 $F'\to F\to F''$，则它在 $K$-理论上自动劈开：$K(F)\simeq K(F')+K(F'')$（例如 $\mathrm{id}\to 0\to\Sigma$ 给出 $K(\Sigma)\simeq -\mathrm{id}$）。其二，逐级归纳给出 $|S_\bullet^{(m)}(S_n(\mathcal A))^\simeq|\xrightarrow{\sim}|S_\bullet^{(m)}(\mathcal A)^\simeq|^{\times n}$（$m\ge 1$），即单纯生象 $n\mapsto|S_\bullet^{(m)}(S_n(\mathcal A))^\simeq|$ 满足 **Segal 条件**（见[《高阶代数的基本概念》](/zh/notes/basic-concepts-on-higher-algebra/#segal-object)）；由于对 $m\ge 1$ 各项均连通（因而群状），直接得到去环路等价 $|S_\bullet^{(m)}(\mathcal A)^\simeq|\xrightarrow{\sim}\Omega|S_\bullet^{(m+1)}(\mathcal A)^\simeq|$，从而确立 $K(\mathcal A)$ 为 $\Omega$-谱 {{< cite Wal85 "Prop. 1.5.3" >}}。

切除性质本身负责把已知计算黏合起来，却无法凭空产出最底层的算例。所幸对投射模范畴 $\operatorname{Proj}^{\mathrm{fg}}(R)$ 而言，每条短正合列都分裂，此时 Waldhausen 构造退化为对称幺半群胚 $(\operatorname{Proj}^{\mathrm{fg}}(R)^\simeq,\oplus)$（见[《高阶代数的基本概念》](/zh/notes/basic-concepts-on-higher-algebra/#-monoidal-category-and--algebra)）的**群完备化**（group completion）：
\[
    \Omega^\infty K\!\left(\mathrm{Perf}(R)\right)
    \;\simeq\;\Omega B\!\left(\operatorname{Proj}^{\mathrm{fg}}(R)^\simeq\right)
    \;\simeq\;K_0(R)\times B\mathrm{GL}(R)^+.
\]
这正是 Quillen 在有限域上算出 $K_n(\mathbb F_q)$ 的桥梁——群完备化定理把 $K$-理论的同调直接接到了无限一般线性群的群同调与同调稳定性理论之上。

<details class="kt-aside" id="aside-comparison">
<summary>与 Quillen 的 $+$-构造、$Q$-构造及 Gillet–Waldhausen 定理的对照</summary>

经典文献中常见的三种高阶 $K$-理论定义在此完全汇合。对满足不变基数性质的环 $R$，若只对自由模群胚 $\operatorname{Free}^{\mathrm{fg}}(R)^\simeq=\coprod_{n\ge 0}B\mathrm{GL}_n(R)$ 作群完备化，得到 $\mathbb Z\times B\mathrm{GL}(R)^+$（其中 $B\mathrm{GL}(R)^+$ 由 Quillen $+$-构造杀掉完美正规子群 $E(R)$ 而得，保留全部同调并将基本群化为 $K_1(R)=\mathrm{GL}(R)^{\mathrm{ab}}$，{{< cite Qui73 >}} {{< cite Wei13 "Ch. IV" >}}）；它与 $\Omega B(\operatorname{Proj}^{\mathrm{fg}}(R)^\simeq)\simeq K_0(R)\times B\mathrm{GL}(R)^+$ 在高阶同伦群 $\pi_{\ge 1}$ 上完全一致，只是在 $\pi_0$ 漏掉了非自由投射模。对一般正合范畴，Quillen 的 $Q$-构造给出与 $\Omega|S_\bullet^\simeq|$ 同伦等价的空间；再由 **Gillet–Waldhausen 定理**（{{< cite TT90 "Thm. 1.11.7" >}}），把有限生成投射模视为集中在 $0$ 度的复形所诱导的嵌入 $\operatorname{Proj}^{\mathrm{fg}}(R)\hookrightarrow\mathrm{Perf}(R)$ 在 $K$-理论上诱导等价 $K(\operatorname{Proj}^{\mathrm{fg}}(R))\xrightarrow{\sim}K(\mathrm{Perf}(R))$，从而保证本节的 $S_\bullet$-定义准确还原第一节的 $K_0(R)$ 与 $K_1(R)$。

</details>

## 万有加性不变量与连合局部化的失效 {#additivity-and-localisation-failure}

带着 Waldhausen 加性定理回到开篇的设想：在 $\mathrm{Cat}^{\mathrm{perf}}$ 上，究竟什么叫“正合列”，而 $K$-理论又是哪一类切除律的万有不变量？

在 $\mathrm{Cat}^{\mathrm{perf}}$ 中，一条 **Verdier 序列** $\mathcal A\xrightarrow{i}\mathcal B\xrightarrow{q}\mathcal C$ 指 $i$ 全忠实且像恰好是 $\ker(q)$，而 $q$ 给出 $\mathrm{Cat}^{\mathrm{perf}}$ 中的商范畴（即把 $\mathcal B$ 模去 $\mathcal A$ 后再作**幂等完备化**）。若 $i$ 与 $q$ 同时存在右伴随 $i^R,q^R$（等价地 $q^R$ 全忠实、将 $\mathcal C$ 映为右正交补 $\mathcal A^\perp$，构成半正交分解），或对偶地同时存在左伴随，就称它为**分裂 Verdier 序列**（split Verdier sequence，{{< cite BGT13 "Def. 5.18" >}}）。

沿用[《Efimov K-理论导引》](/zh/notes/introduction-to-efimov-k-theory/#calkin-and-continuous-k-theory)的区分（注意 {{< cite BGT13 >}} 把 finitary 直接内置进了加性与{{< wiki "localizing-invariant" "局部化不变量" >}}的名称中）：对取值于稳定范畴 $\mathcal E$ 的函子 $E\colon\mathrm{Cat}^{\mathrm{perf}}\to\mathcal E$，若 $E(0)\simeq 0$ 且它把每条分裂 Verdier 序列送到 $\mathcal E$ 中的纤维列（即 $E(\mathcal A)\oplus E(\mathcal C)\xrightarrow{\sim}E(\mathcal B)$），称为**加性不变量**；若它把**所有** Verdier 序列都送到纤维列，称为**局部化不变量**；若它进一步保持滤过余极限，称为 **finitary** 的。

分裂 Verdier 序列立刻把第一节的射影直线提升到全部阶数。对任意交换环 $R$，因为 $R\Gamma(\mathbb P^1_R,\mathcal O)\simeq R$ 且 $R\Gamma(\mathbb P^1_R,\mathcal O(-1))\simeq 0$，嵌入 $i=-\otimes_R\mathcal O\colon\mathrm{Perf}(R)\hookrightarrow\mathrm{Perf}(\mathbb P^1_R)$ 全忠实且具有右伴随 $i^R=R\Gamma(\mathbb P^1_R,-)$；其右正交补 $\langle\mathcal O\rangle^\perp$ 由 $\mathcal O(-1)$ 生成并等价于 $\mathrm{Perf}(R)$（右伴随 $q^R=-\otimes_R\mathcal O(-1)$）。这就组成 Beilinson 分裂 Verdier 序列
\[
    \mathrm{Perf}(R)\xrightarrow{-\otimes_R\mathcal O}\mathrm{Perf}(\mathbb P^1_R)\xrightarrow{\;q\;}\mathrm{Perf}(R),
\]
加性定理一行之内就给出对所有阶数成立的分裂：$K(\mathbb P^1_R)\simeq K(R)\oplus K(R)$。

Barwick 与 Blumberg–Gepner–Tabuada 将开篇“从 $(-)^\simeq$ 出发的万有同调论”写成了精确的范畴定理。

{{< theorem id="thm-bgt-add" title="连合 K-理论的泛性质" >}}
存在可表现稳定范畴 $\mathrm{Mot}_{\mathrm{add}}$（非交换加性动机范畴）及万有 finitary 加性不变量 $\mathcal U_{\mathrm{add}}\colon\mathrm{Cat}^{\mathrm{perf}}\to\mathrm{Mot}_{\mathrm{add}}$，使得对任意可表现稳定范畴 $\mathcal E$，预复合诱导等价 $\Fun^{\mathrm L}(\mathrm{Mot}_{\mathrm{add}},\mathcal E)\xrightarrow{\sim}\Fun_{\mathrm{add}}^{\mathrm{fin}}(\mathrm{Cat}^{\mathrm{perf}},\mathcal E)$。对象 $\mathcal U_{\mathrm{add}}(\mathrm{Sp}^\omega)$ 在 $\mathrm{Mot}_{\mathrm{add}}$ 中是紧的，并且余表示连合 $K$-理论谱：
\[
    \Hom_{\mathrm{Mot}_{\mathrm{add}}}\!\left(\mathcal U_{\mathrm{add}}(\mathrm{Sp}^\omega),\,\mathcal U_{\mathrm{add}}(\mathcal A)\right)
    \;\simeq\;K(\mathcal A).
\]
等价地对任意取值于 $\mathrm{Sp}$ 的 finitary 加性不变量 $E$，自然变换谱满足 $\operatorname{Nat}(K,E)\simeq E(\mathrm{Sp}^\omega)$；从 $(-)^\simeq\Rightarrow\Omega^\infty K$ 出发，$K$ 正是接收 $(-)^\simeq$ 映射的始 finitary 加性不变量 {{< cite BGT13 "Thm. 1.3, Thm. 7.13" >}} {{< cite Bar16 >}}。
{{< /theorem >}}

取 $E=\mathrm{THH}$（拓扑 Hochschild 同调）便可见其威力：$\mathrm{THH}(\mathrm{Sp}^\omega)\simeq\mathbb S$ 的单位元 $1\in\pi_0(\mathbb S)$ 唯一诱导经典的 **Dennis 迹映射** $K\to\mathrm{THH}$。至于上述映射谱为何在稳定范畴 $\mathrm{Mot}_{\mathrm{add}}$ 中自动落在连合谱 $\mathrm{Sp}_{\ge 0}$ 内：在 $\mathrm{Cat}^{\mathrm{perf}}$ 中 $\mathrm{Sp}^\omega$ 余表示 $(-)^\simeq$，稳定化将纬悬识别为 Waldhausen $S_\bullet$，而 $|S_\bullet^{(n)}(\mathcal A)^\simeq|$ 是 $(n-1)$-连通的，故对一切 $k\lt 0$ 都有 $\operatorname*{colim}_n\pi_{k+n}|S_\bullet^{(n)}(\mathcal A)^\simeq|=0$ {{< cite BGT13 "§7.2" >}}。

但连合性恰恰成了一般局部化的绊脚石。考察 $\mathrm{Cat}^{\mathrm{perf}}$ 中的一条一般 Verdier 序列 $\mathcal A\hookrightarrow\mathcal B\twoheadrightarrow\mathcal C$：若连合 $K$-理论把它送到 $\mathrm{Sp}$ 中的纤维列 $K(\mathcal A)\to K(\mathcal B)\to K(\mathcal C)$，长正合列尾端
\[
    K_0(\mathcal B)\longrightarrow K_0(\mathcal C)\longrightarrow\pi_{-1}K(\mathcal A)=0
\]
便强迫 $K_0(\mathcal B)\to K_0(\mathcal C)$ 必然满射。然而商范畴 $\mathcal C$ 经过了幂等完备化，完全可以长出无法提升回 $\mathcal B$ 的新直和项——一个带结点的平面三次曲线就足以击穿这一满射性。

{{< proposition id="prop-nodal-failure" title="结点三次曲线与连合局部化的失效" >}}
设 $k$ 为任意域，令 $R=\{f\in k[s]\mid f(0)=f(1)\}\cong k[x,y]/(y^2-xy-x^3)$ 为将 $\mathbb A^1_k$ 上的 $0$ 与 $1$ 黏合得到的仿射结点曲线 $C=\Spec R$。在反演变量 $t$ 所得的开闭 Verdier 序列
\[
    \mathrm{Perf}_{\{t=0\}}(R[t])\hookrightarrow\mathrm{Perf}(R[t])\twoheadrightarrow\mathrm{Perf}(R[t,t^{-1}])
\]
上，同态 $K_0(R[t])\to K_0(R[t,t^{-1}])$ 不满射。因此连合 $K$-理论**不是**局部化不变量。
{{< /proposition >}}

{{< proof >}}
记 $x=s(s-1)$、$y=s^2(s-1)$，直接验算即得 $y^2-xy=x^3$（对任意特征皆成立）。在 $C\times\mathbb G_m=\Spec R[t,t^{-1}]$ 上，把自由模 $k[s,t,t^{-1}]$ 在 $s=0$ 与 $s=1$ 两处的纤维以乘 $t$ 黏合，定义秩 $1$ 模
\[
    L_t\;\coloneqq\;\left\{f\in k[s,t,t^{-1}]\;\middle|\;f(1,t)=t\cdot f(0,t)\right\}.
\]
由 Milnor 黏合定理（{{< cite Mil71 "§2" >}}），$L_t$ 是有限生成秩 $1$ 投射 $R[t,t^{-1}]$-模，且对导体方块的 Picard 群正合列给出 $\operatorname{Pic}(R[t])\cong k[t]^\times\cong k^\times$，而 $\operatorname{Pic}(R[t,t^{-1}])\cong k[t,t^{-1}]^\times\cong k^\times\oplus\mathbb Z\cdot[L_t]$。按行列式 $\det\colon K_0\twoheadrightarrow\operatorname{Pic}$ 的自然性，$[L_t]\in K_0(R[t,t^{-1}])$ 不落在 $K_0(R[t])$ 的像中，故纤维 $\operatorname{fib}(K(R[t])\to K(R[t,t^{-1}]))$ 的 $\pi_{-1}$ 满射到 $\mathbb Z\cdot[L_t]\neq 0$，不可能与连合谱 $K(\mathrm{Perf}_{\{t=0\}}(R[t]))$ 等价。
{{< /proof >}}

在几何上，这个无法提升的线丛 $L_t$ 绕着结点上的圈转了一整周，乘以 $t$ 的单值性无法向 $t=0$ 处延拓。这一障碍直接测出了结点曲线的几何不变量——负次群 $K_{-1}(R)\cong\mathbb Z$。要让局部化纤维列真正成立，就必须打破连合壁垒，把 $\pi_{-1},\pi_{-2},\dots$ 迎进谱中。

## 非连合 $\mathbb K$-理论、Calkin 去环路与走向大范畴 {#nonconnective-k-theory}

怎样凭空构造出 $-1$ 阶及更低阶的 $K$-群？答案出乎意料地借用了看似破坏一切的 **Eilenberg 骗局**（Eilenberg swindle）：若小稳定范畴 $\mathcal D\in\mathrm{Cat}^{\mathrm{perf}}$ 容许一切可数直和，则函子 $T(X)\coloneqq\bigoplus_{n\ge 0}X$ 满足 $\mathrm{id}_{\mathcal D}\oplus T\simeq T$；对任意加性不变量 $E$，加性推出 $\mathrm{id}_{E(\mathcal D)}+E(T)\simeq E(T)$，从而迫使 $E(\mathcal D)\simeq 0$。

现在记 $\mathcal C\coloneqq\operatorname{Ind}(\mathcal A)$，把任意 $\mathcal A\in\mathrm{Cat}^{\mathrm{perf}}$ 嵌进容许可数直和的 $\omega_1$-紧对象范畴 $\mathcal C^{\omega_1}\in\mathrm{Cat}^{\mathrm{perf}}$，在 $\mathrm{Cat}^{\mathrm{perf}}$ 中取幂等完备 Verdier 商，得到 **Calkin 序列**
\[
    \mathcal A\hookrightarrow\mathcal C^{\omega_1}\twoheadrightarrow\operatorname{Calk}(\mathcal A)\coloneqq\mathcal C^{\omega_1}/\mathcal A.
\]
对任何局部化不变量 $E$，中间项都被 Eilenberg 骗局归零，局部化纤维列立即给出去环路等价 $E(\mathcal A)\xrightarrow{\sim}\Omega E(\operatorname{Calk}(\mathcal A))$。对于连合 $K$-理论本身，虽然整条序列不再保纤维，但经过零对象 $K(\mathcal C^{\omega_1})\simeq 0$ 的典范零同伦仍给出自然映射 $K(\mathcal A)\to\Omega K(\operatorname{Calk}(\mathcal A))$；由 Waldhausen–Neeman 局部化与共尾性定理（{{< cite Sch06 >}} {{< cite BGT13 "§9.1, §9.3" >}}），它在非负阶 $\tau_{\ge 0}$ 上已是等价，而在 $-1$ 阶恰好填入 $K_{-1}(\mathcal A)\coloneqq K_0(\operatorname{Calk}(\mathcal A))$。

<span id="kt-deloop">记商范畴为 $Q$，商函子为 $q$。</span>再看[开头的右移](#proof-finite)。取 $A\in\mathcal A$，在 $T=\bigoplus_{j\ge0}A$ 上把每一项向右移一格，恰好空出第一份 $A$。这就是右移的余纤维。取商后 $q(A)=0$，所以右移成了 $q(T)$ 的自同构，给出 $K_1(Q)$ 中的一个类。

这里的次数差来自环路：$\pi_j(\Omega E)=\pi_{j+1}(E)$，所以 $K_1(Q)$ 对应 $K_0(\mathcal A)$，两边的下标同时减一，$K_0(Q)$ 才对应 $K_{-1}(\mathcal A)$。直接从 $\mathcal C^{\omega_1}$ 传下来的对象在 $K_0$ 里仍会因 Eilenberg 骗局归零；正是前面在 $\mathrm{Cat}^{\mathrm{perf}}$ 中取商时所作的**幂等完备化**补入了新的直和项，才让非零的 $K_0(Q)=K_{-1}(\mathcal A)$ 得以出现。

反复迭代 Calkin 商，便定义出 Bass–Thomason–Trobaugh–Schlichting **{{< wiki "nonconnective-k-theory" "非连合代数 $K$-理论" >}}**（{{< cite TT90 >}} {{< cite Sch06 >}} {{< cite BGT13 "§9" >}}）：
\[
    \mathbb K(\mathcal A)\;\coloneqq\;\operatorname*{colim}_{n\ge 0}\Omega^n K\!\left(\operatorname{Calk}^n(\mathcal A)\right).
\]
它在每阶最终稳定，满足 $\tau_{\ge 0}\mathbb K(\mathcal A)\simeq K(\mathcal A)$ 以及 $K_{-m}(\mathcal A)\coloneqq\pi_{-m}\mathbb K(\mathcal A)\cong K_0(\operatorname{Calk}^m(\mathcal A))$（$m\ge 0$）。

{{< theorem id="thm-bgt-loc" title="非连合 K-理论的局部化与泛性质" >}}
非连合代数 $K$-理论 $\mathbb K\colon\mathrm{Cat}^{\mathrm{perf}}\to\mathrm{Sp}$ 是 **finitary 局部化不变量**，且对任意 $\mathcal A\in\mathrm{Cat}^{\mathrm{perf}}$ 满足去环路等价 $\mathbb K(\mathcal A)\xrightarrow{\sim}\Omega\mathbb K(\operatorname{Calk}(\mathcal A))$。存在可表现稳定范畴 $\mathrm{Mot}_{\mathrm{loc}}$ 及万有 finitary 局部化不变量 $\mathcal U_{\mathrm{loc}}\colon\mathrm{Cat}^{\mathrm{perf}}\to\mathrm{Mot}_{\mathrm{loc}}$，使得 $\mathcal U_{\mathrm{loc}}(\mathrm{Sp}^\omega)$ 在 $\mathrm{Mot}_{\mathrm{loc}}$ 中是紧的，并且余表示非连合 $K$-理论：
\[
    \Hom_{\mathrm{Mot}_{\mathrm{loc}}}\!\left(\mathcal U_{\mathrm{loc}}(\mathrm{Sp}^\omega),\,\mathcal U_{\mathrm{loc}}(\mathcal A)\right)
    \;\simeq\;\mathbb K(\mathcal A).
\]
于是对任意取值于 $\mathrm{Sp}$ 的 finitary 局部化不变量 $E$，自然变换谱满足 $\operatorname{Nat}(\mathbb K,E)\simeq E(\mathrm{Sp}^\omega)$ {{< cite TT90 >}} {{< cite Sch06 >}} {{< cite BGT13 "Thm. 1.3, Thm. 9.8" >}}。
{{< /theorem >}}

<details class="kt-aside" id="aside-bass-fundamental">
<summary>从局部化推出 Bass 基本定理、正则环消失与 finitary 辨析</summary>

对任意交换环 $R$，把 $\mathbb P^1_R$ 用两个仿射开集 $\Spec R[t]$ 与 $\Spec R[t^{-1}]$ 覆盖；由 Zariski 切除 $\mathrm{Perf}_{\{0\}}(\mathbb P^1_R)\xrightarrow{\sim}\mathrm{Perf}_{\{t=0\}}(R[t])$ 及 $\mathbb K$ 的局部化性质，得到 Mayer–Vietoris 纤维列 $\mathbb K(\mathbb P^1_R)\to\mathbb K(R[t])\oplus\mathbb K(R[t^{-1}])\to\mathbb K(R[t,t^{-1}])$。前文 Beilinson 分裂把 $\mathbb K(\mathbb P^1_R)$ 拆为 $\mathbb K(R)[\mathcal O]\oplus\mathbb K(R)([\mathcal O]-[\mathcal O(-1)])$；后一分量限制到 $R[t]$ 与 $R[t^{-1}]$ 上均为零，经连接映射移位成 $\Sigma\mathbb K(R)$，于是立得 **Bass 基本定理**：
\[
    \mathbb K(R[t,t^{-1}])\;\simeq\;\mathbb K(R)\oplus N\mathbb K(R)\oplus N\mathbb K(R)\oplus\Sigma\mathbb K(R),
\]
其中 $N\mathbb K(R)\coloneqq\cofib(\mathbb K(R)\to\mathbb K(R[t]))$。取 $\pi_0$ 即得 $K_0(R[t,t^{-1}])\cong K_0(R)\oplus NK_0(R)^{\oplus 2}\oplus K_{-1}(R)$，正好把第三节结点曲线上的约化类 $[L_t]-[R[t,t^{-1}]]$ 识别为 $K_{-1}(R)\cong\mathbb Z$ 的生成元。

第一，对一切正则 Noether 环都有 $K_{\lt 0}(R)=0$（{{< cite Sch06 "Thm. 7" >}} {{< cite Wei13 "Ch. III, §4" >}}），因此在交换 Noether 情形必须离开正则环（例如上文的奇异曲线）才能看到非零负次 $K$-群；第二，函子 $\mathcal A\mapsto\operatorname{Calk}(\mathcal A)$ 本身并不保持一般滤过余极限（只保持 $\omega_1$-滤过余极限），但 $\mathbb K$ 依然是 finitary 的（体现为 $\mathcal U_{\mathrm{loc}}(\mathrm{Sp}^\omega)$ 在 $\mathrm{Mot}_{\mathrm{loc}}$ 中紧，或对照 Bass 去环路），而拓扑循环同调 $\mathrm{TC}$ 虽是局部化不变量却非 finitary。

</details>

回顾走过的全路，所有定义始终立足于小稳定范畴 $\mathrm{Cat}^{\mathrm{perf}}$：想要谈论导出模范畴 $\mathrm{Mod}_R$ 这类大可表现范畴的 $K$-理论，办法是避开顶层的 Eilenberg 骗局，退回其紧对象构成的 $\mathrm{Perf}(R)=\mathrm{Mod}_R^\omega$ 再算 $\mathbb K$。可一旦走进几何与分析——例如实直线上的层范畴 $\operatorname{Shv}(\mathbb R;\mathrm{Sp})$，或是凝聚数学里的核模范畴 $\mathrm{Nuc}^{\mathrm{CS}}(\mathbb Z_p)$——顶层依旧被 Eilenberg 骗局归零，底层却连足够多的紧对象都找不到（在 $\mathbb R$ 上甚至一个非零紧层都没有）。当紧对象退路被彻底切断时，怎样把这里的 Calkin 去环路升级到缺乏紧生成元的大可对偶范畴，正是下一篇[《Efimov K-理论导引》](/zh/notes/introduction-to-efimov-k-theory/)的起点。

## 参考文献 {#references}

<ul class="refs">
  <li id="ref-Bar16">
    <span class="ref-label">[Bar16]</span>
    <strong>Clark&nbsp;Barwick</strong>.
    <em>On the algebraic K-theory of higher categories</em>.
    Journal of Topology 9(1), 2016, 245–347.
    <a href="https://arxiv.org/abs/1204.3607">arXiv</a>.
  </li>

  <li id="ref-Bas68">
    <span class="ref-label">[Bas68]</span>
    <strong>Hyman&nbsp;Bass</strong>.
    <em>Algebraic K-Theory</em>.
    W. A. Benjamin, New York, 1968.
  </li>

  <li id="ref-BGT13">
    <span class="ref-label">[BGT13]</span>
    <strong>Andrew&nbsp;J.&nbsp;Blumberg</strong>,
    <strong>David&nbsp;Gepner</strong>,
    and <strong>Gonçalo&nbsp;Tabuada</strong>.
    <em>A universal characterization of higher algebraic K-theory</em>.
    Geometry &amp; Topology 17, 2013, 733–838.
    <a href="https://arxiv.org/abs/1001.2282">arXiv</a>.
  </li>

  <li id="ref-Mil71">
    <span class="ref-label">[Mil71]</span>
    <strong>John&nbsp;Milnor</strong>.
    <em>Introduction to Algebraic K-Theory</em>.
    Annals of Mathematics Studies 72, Princeton University Press, 1971.
  </li>

  <li id="ref-Qui73">
    <span class="ref-label">[Qui73]</span>
    <strong>Daniel&nbsp;Quillen</strong>.
    <em>Higher algebraic K-theory: I</em>.
    In <em>Algebraic K-Theory, I: Higher K-Theories</em>, Lecture Notes in Mathematics 341, Springer, 1973, 85–147.
  </li>

  <li id="ref-Sch06">
    <span class="ref-label">[Sch06]</span>
    <strong>Marco&nbsp;Schlichting</strong>.
    <em>Negative K-theory of derived categories</em>.
    Mathematische Zeitschrift 253(1), 2006, 97–134.
  </li>

  <li id="ref-TT90">
    <span class="ref-label">[TT90]</span>
    <strong>Robert&nbsp;W.&nbsp;Thomason</strong>
    and <strong>Thomas&nbsp;Trobaugh</strong>.
    <em>Higher algebraic K-theory of schemes and of derived categories</em>.
    In <em>The Grothendieck Festschrift</em>, Vol. III, Progress in Mathematics 88, Birkhäuser, 1990, 247–435.
  </li>

  <li id="ref-Wal85">
    <span class="ref-label">[Wal85]</span>
    <strong>Friedhelm&nbsp;Waldhausen</strong>.
    <em>Algebraic K-theory of spaces</em>.
    In <em>Algebraic and Geometric Topology</em>, Lecture Notes in Mathematics 1126, Springer, 1985, 318–419.
  </li>

  <li id="ref-Wei13">
    <span class="ref-label">[Wei13]</span>
    <strong>Charles&nbsp;A.&nbsp;Weibel</strong>.
    <em>The K-Book: An Introduction to Algebraic K-Theory</em>.
    Graduate Studies in Mathematics 145, American Mathematical Society, 2013.
  </li>
</ul>

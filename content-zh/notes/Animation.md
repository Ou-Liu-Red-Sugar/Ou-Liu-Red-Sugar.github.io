---
title: "生象化：从乘积预层到生象交换环"
slug: animation-and-animated-rings
date: 2026-12-18
lastmod: 2026-12-18
isCJKLanguage: true
math: true
draft: false
description: "怎样把建立在集合上的经典代数结构搬到生象上？从有限生成自由群上的乘积预层出发，识别筛余极限、紧投射生成范畴与一般余完备化互补对，比较非 Abel 导出范畴与经典导出范畴，并建立左导出函子、生象交换环及其上的模与导出对称幂。"
tags:
  - 生象化
  - 筛余极限
  - 高阶范畴论
  - 高阶代数
  - 生象交换环
categories:
  - 数学
ShowToc: true
TocOpen: false
comments: true
---

记 $\mathsf{FinFree}\subseteq\mathsf{Grp}$ 为有限生成自由群构成的全子范畴。由 $n$ 个生成元自由生成的群记作 $F_n$（其中 $F_0=\{1\}$），自由积给出 $\mathsf{FinFree}$ 中的有限余积 $F_m\sqcup F_n\simeq F_{m+n}$。现在暂且忘掉“群是一个带乘法的集合”，只考察一个保持有限乘积的反变函子
\[
    \underline{G}\colon\mathsf{FinFree}^{\mathrm{op}}\longrightarrow\mathsf{Set}.
\]
令 $G\coloneqq\underline{G}(F_1)$。由于 $F_n\simeq F_1^{\sqcup n}$ 在反范畴 $\mathsf{FinFree}^{\mathrm{op}}$ 中变为 $n$ 重乘积，保持有限乘积直接给出 $\underline{G}(F_n)\simeq G^n$，特别地 $\underline{G}(F_0)\simeq\ast$。可定义里既没写乘法表，也没写结合律与逆元公理，$G$ 上的群结构从何而来？

把 $F_1$ 的生成元记为 $t$，把 $F_2\simeq F_1\sqcup F_1$ 的两个余积生成元记为 $a,b$。在自由群之间取三条群同态：
\[
    \begin{aligned}
        m\colon F_1&\longrightarrow F_2,\qquad t\longmapsto ab,\\
        \iota\colon F_1&\longrightarrow F_1,\qquad t\longmapsto t^{-1},\\
        e\colon F_1&\longrightarrow F_0,\qquad t\longmapsto 1.
    \end{aligned}
\]
经反变函子 $\underline{G}$ 翻转箭头方向，它们立刻落成集合 $G$ 上的二元乘法、求逆与单位元：
\[
    \begin{aligned}
        \underline{G}(m)\colon G\times G\simeq\underline{G}(F_2)&\longrightarrow\underline{G}(F_1)=G,\\
        \underline{G}(\iota)\colon G&\longrightarrow G,\\
        \underline{G}(e)\colon \ast\simeq\underline{G}(F_0)&\longrightarrow G.
    \end{aligned}
\]
至于群公理，全部化归为自由群里字（word）的约化。例如将 $m\colon F_1\to F_2$ 与映 $(a,b)\mapsto(t,t^{-1})$ 的同态 $F_2\to F_1$ 复合，生成元 $t$ 被送到 $tt^{-1}=1$，该复合在 $\mathsf{FinFree}$ 中严格等于经由 $F_0$ 分解的平凡同态；施用 $\underline{G}$ 的函子性便强迫 $G$ 满足右逆消去律 $g\cdot g^{-1}=1_G$。在非交换群 $S_3$ 上切换下面三条群公理，对比上方自由群中字的约化与下方诱导的集合映射。

{{< math-experiment "lawvere" >}}

反过来每个群 $G$ 都通过受限 Yoneda 嵌入给出保持有限乘积的预层 $F_n\mapsto\Hom_{\mathsf{Grp}}(F_n,G)\cong G^n$，预层间的自然变换由 $F_1$ 处的映射决定并与 $m$ 交换，恰好还原群同态。记 $\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{Set})$ 为带有限余积的 $1$-范畴 $\mathcal C$ 上保持有限乘积的集合值预层全子范畴（文献中亦记作 $\mathsf{PShv}_\Sigma(\mathcal C)$），便有范畴等价
\[
    \Fun^\times(\mathsf{FinFree}^{\mathrm{op}},\mathsf{Set})\xrightarrow{\;\sim\;}\mathsf{Grp}.
\]
将 $\mathsf{FinFree}$ 分别替换为有限集范畴 $\mathsf{FinSet}$、有限变元整系数多项式环范畴 $\mathsf{fPoly}$、环 $R$ 上的有限秩自由模范畴或域 $k$ 上的有限生成自由 Lie 代数范畴，同样的有限乘积条件（即 Lawvere 代数理论，可与[《高阶代数的基本概念》](/zh/notes/basic-concepts-on-higher-algebra/#segal-object)中的 Segal 条件对照）便分别编码了集合、交换环、$R$-模与 Lie 代数。一旦把靶范畴从集合范畴 $\mathsf{Set}$ 换成生象范畴 $\mathsf{An}$，这套视角就会直接通向高阶代数中的<strong>{{< wiki "animation" "生象化" >}}</strong>（animation）。

## 乘积预层与筛余极限 {#sifted-colimits}

在 $1$-范畴论中，集合值预层范畴 $\mathsf{PShv}_{\mathsf{Set}}(\mathcal C)\coloneqq\Fun(\mathcal C^{\mathrm{op}},\mathsf{Set})$ 是在 $\mathcal C$ 上自由添入一切小余极限的产物；当 $\mathcal C$ 具有有限余极限时，自由添入滤过余极限所得的 Ind-完备化 $1\text{-}\mathsf{Ind}(\mathcal C)$ 则等同于保持有限极限的预层范畴。保持有限乘积的预层范畴 $\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{Set})$ 对应自由添入哪一类余极限？

### 筛范畴与 $1$-筛余完备化 {#1-sifted-cocompletion}

{{< definition id="def-sifted-cat" title="筛范畴与筛余极限" >}}
一个 $1$-范畴 $\mathcal I$ 称为<strong>{{< wiki "sifted-category" "筛范畴" >}}</strong>（sifted category），是指 $\mathcal I$ 非空，且对角函子 $\Delta\colon\mathcal I\to\mathcal I\times\mathcal I$ 共尾（cofinal）：对任意 $(i,j)\in\mathcal I\times\mathcal I$，逗号范畴 $((i,j)\downarrow\Delta)$ 非空且连通。以筛范畴为指标图式所取的余极限称为<strong>{{< wiki "sifted-colimit" "筛余极限" >}}</strong>（sifted colimit）。
{{< /definition >}}

这两个条件分别管住零元积与二元积，使集合范畴中的筛余极限恰好与一切有限乘积交换。非空性保证常值单点图式的余极限仍是单点 $\operatorname*{colim}_{\mathcal I}\ast\cong\ast$（空图式的余极限是空集 $\varnothing$，会破坏零元积）；对角共尾性则对任意图式 $X,Y\colon\mathcal I\to\mathsf{Set}$ 给出自然双射
\[
    \operatorname*{colim}_{i\in\mathcal I}(X_i\times Y_i)
      \xrightarrow{\;\sim\;}
    \operatorname*{colim}_{(i,j)\in\mathcal I\times\mathcal I}(X_i\times Y_j)
      \xrightarrow{\;\sim\;}
    \Bigl(\operatorname*{colim}_{i\in\mathcal I}X_i\Bigr)
      \times
    \Bigl(\operatorname*{colim}_{j\in\mathcal I}Y_j\Bigr),
\]
其中第二步用到了 $\mathsf{Set}$ 中笛卡尔积对每个变量保持一切余极限。

{{< definition id="def-sInd" title="1-筛余完备化" >}}
设 $\mathcal C$ 是带有限余积的 $1$-范畴，记 $y\colon\mathcal C\hookrightarrow\mathsf{PShv}_{\mathsf{Set}}(\mathcal C)$ 为 Yoneda 嵌入。$\mathcal C$ 的 **$1$-{{< wiki "sifted-cocompletion" "筛余完备化" >}}** $1\text{-}\mathsf{sInd}(\mathcal C)\subseteq\mathsf{PShv}_{\mathsf{Set}}(\mathcal C)$ 定义为包含本质像 $y(\mathcal C)$ 且对小筛余极限封闭的最小全子范畴。
{{< /definition >}}

对任意可表预层 $y(X)=\Hom_{\mathcal C}(-,X)$，余积的泛性质直接给出 $\Hom_{\mathcal C}(A\sqcup B,X)\cong\Hom_{\mathcal C}(A,X)\times\Hom_{\mathcal C}(B,X)$，即 $y(X)\in\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{Set})$。又因 $\mathsf{PShv}_{\mathsf{Set}}(\mathcal C)$ 中的余极限逐点在 $\mathsf{Set}$ 中计算，若一族预层沿筛范畴 $\mathcal I$ 取余极限 $F=\operatorname*{colim}_{i\in\mathcal I}F_i$ 且每个 $F_i$ 都保持有限乘积，筛余极限与有限乘积交换便给出
\[
    F(A\sqcup B)
      \cong\operatorname*{colim}_{i\in\mathcal I}\bigl(F_i(A)\times F_i(B)\bigr)
      \cong\Bigl(\operatorname*{colim}_{i\in\mathcal I}F_i(A)\Bigr)
        \times\Bigl(\operatorname*{colim}_{i\in\mathcal I}F_i(B)\Bigr)
      =F(A)\times F(B),
\]
零元余积同理，故 $\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{Set})$ 对筛余极限封闭，包含整个 $1\text{-}\mathsf{sInd}(\mathcal C)$。

反过来任取 $F\in\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{Set})$，考察其元素范畴的对偶 $\mathcal I=\operatorname{El}(F)^{\mathrm{op}}$（对象为点 $x\in F(X)$，从 $(X,x)$ 到 $(Y,y)$ 的箭头是满足 $F(u)(y)=x$ 的态射 $u\colon X\to Y$，见[《从方程的解到拟凝聚模》](/zh/notes/from-equations-to-quasi-coherent-modules/#density)）。因为 $F$ 保持有限乘积，$F(\varnothing_{\mathcal C})\cong\ast$ 保证 $\mathcal I$ 非空；给定 $(X,x)$ 与 $(Y,y)$，数对 $(x,y)\in F(X)\times F(Y)\cong F(X\sqcup Y)$ 给出 $\mathcal I$ 中的有限余积 $(X\sqcup Y,(x,y))$。任何具有有限余积的范畴都是筛范畴：每个逗号范畴 $((i,j)\downarrow\Delta)$ 都拥有初对象 $i\sqcup j$，从而非空且连通。再由 Yoneda 稠密性定理，$F\cong\operatorname*{colim}_{(X,x)\in\mathcal I}y(X)$ 一步就能写成可表预层的单个筛余极限。这同时证明了两个范畴的重合及其泛性质。

{{< proposition id="prop-universal-sifted" title="1-筛余完备化的刻画与泛性质" >}}
设 $\mathcal C$ 是带有限余积的小 $1$-范畴。则 $1\text{-}\mathsf{sInd}(\mathcal C)=\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{Set})$，且其中每个对象都可表为可表预层的单个筛余极限。进一步对任意具备小筛余极限的 $1$-范畴 $\mathcal D$，沿 Yoneda 嵌入限制给出范畴等价
\[
    \Fun^{\mathrm{sift}}\bigl(1\text{-}\mathsf{sInd}(\mathcal C),\,\mathcal D\bigr)
      \xrightarrow{\;\sim\;}\Fun(\mathcal C,\mathcal D),
\]
其中左端为保持筛余极限的函子构成的全子范畴 {{< cite ARV10 "Thm. 4.6, Cor. 4.10" >}}。
{{< /proposition >}}

于是 $\mathsf{Grp}\simeq 1\text{-}\mathsf{sInd}(\mathsf{FinFree})$ 正是在有限生成自由群上自由添入筛余极限所得的范畴。

### 滤过余极限与反射余等化子 {#filtered-and-reflexive}

每个滤过范畴都是筛范畴，因此 $1\text{-}\mathsf{Ind}(\mathcal C)\subseteq 1\text{-}\mathsf{sInd}(\mathcal C)$。两者一般并不相等：在 $\mathcal C=\mathsf{FinFree}$ 中，自由群的滤过余极限永远无挠，像 $\mathbb Z/2\mathbb Z$ 这样的有限挠群落在 $1\text{-}\mathsf{sInd}(\mathsf{FinFree})\simeq\mathsf{Grp}$ 中，却不在 $1\text{-}\mathsf{Ind}(\mathsf{FinFree})$ 内。要从无挠的自由群生成有挠群，还差一种商构造——而且并非任意余等化子都能保持乘积结构。

{{< definition id="def-reflexive-pair" title="反射对与反射余等化子" >}}
**反射对**（reflexive pair）是指由两个对象 $A,B$ 以及满足 $f\circ s=g\circ s=\mathrm{id}_B$ 的三条箭头 $f,g\colon A\rightrightarrows B$ 与共同截面 $s\colon B\to A$（及生成的复合）构成的指标 $1$-范畴 $\mathcal R$。以 $\mathcal R$ 为指标图式所取的余极限称为**反射余等化子**（reflexive coequalizer）。
{{< /definition >}}

反射对本身是筛范畴（取 $B$ 端与共同截面可验证 $((X,Y)\downarrow\Delta)$ 连通），因此集合中的反射余等化子与有限乘积交换。如果删去共同截面 $s$，只留一对普通平行箭头 $f,g\colon A\rightrightarrows B$，余等化子与乘积的交换律还成立吗？

{{< breakable-proof "reflexive" >}}

有了反射余等化子，加上滤过余极限，就已经拼出了全部 $1$-筛余极限。例如任意群 $G$ 都有典范的自由群呈示 $F(F(G))\rightrightarrows F(G)\twoheadrightarrow G$（将元素集视为自身中的单字给出共同截面），而任意自由群 $F(S)$ 又是其有限生成自由子群的滤过余极限，故落在 $1\text{-}\mathsf{Ind}(\mathsf{FinFree})$ 内。

{{< proposition id="prop-sInd-decomp" title="筛余极限的分解" >}}
1. 设 $\mathcal C$ 是带有限余积的小 $1$-范畴。预层 $X\in\mathsf{PShv}_{\mathsf{Set}}(\mathcal C)$ 属于 $1\text{-}\mathsf{sInd}(\mathcal C)$，当且仅当存在反射对图式 $X_\bullet\colon\mathcal R\to 1\text{-}\mathsf{Ind}(\mathcal C)$ 使其在 $\mathsf{PShv}_{\mathsf{Set}}(\mathcal C)$ 中的反射余等化子同构于 $X$。
2. 设 $\mathcal E$ 是余完备 $1$-范畴（更一般地，具备滤过余极限与反射余等化子的 $1$-范畴，此时自动具备一切筛余极限）。函子 $F\colon\mathcal E\to\mathcal D$ 保持筛余极限，当且仅当 $F$ 同时保持滤过余极限与反射余等化子 {{< cite ARV10 "Thm. 7.7" >}}。
{{< /proposition >}}

{{< proof title="由自由代数呈示分解" >}}
对（1），因 $1\text{-}\mathsf{Ind}(\mathcal C)\subseteq 1\text{-}\mathsf{sInd}(\mathcal C)$ 且 $1\text{-}\mathsf{sInd}(\mathcal C)$ 对筛余极限（特别是反射余等化子）封闭，充分性直接成立。反之设 $X\in\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{Set})$。对任意集合族 $(S_A)_{A\in\mathrm{Ob}(\mathcal C)}$，自由乘积预层 $\Phi(S)=\coprod_{A}\coprod_{s\in S_A}y(A)$ 是有限和 $\coprod_{i=1}^m y(A_i)\cong y(A_1\sqcup\cdots\sqcup A_m)$ 的滤过余极限，故属于 $1\text{-}\mathsf{Ind}(\mathcal C)$。这就是遗忘函子 $\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{Set})\to\prod_{A\in\mathrm{Ob}(\mathcal C)}\mathsf{Set}$ 的左伴随所给出的单子，典范单子呈示 $\Phi(\Phi(X))\rightrightarrows\Phi(X)\to X$ 带共同截面（由单子单位给出）且逐点在 $\mathsf{Set}$ 中正合，从而将 $X$ 表为 $1\text{-}\mathsf{Ind}(\mathcal C)$ 中对象的反射余等化子。

对（2），必要性因两类图式皆为筛范畴而显然。反之任取筛图式 $D\colon\mathcal I\to\mathcal E$，经限制 Yoneda 嵌入送入 $1\text{-}\mathsf{sInd}(\mathcal E)$ 后，该余极限属于 $1\text{-}\mathsf{sInd}(\mathcal E)$；将（1）用于将它表为 $1\text{-}\mathsf{Ind}(\mathcal E)$ 中对象的反射余等化子，再沿保持筛余极限的求余极限左伴随退回 $\mathcal E$，便把任意筛余极限归结为滤过余极限加一步反射余等化子。
{{< /proof >}}

### 紧投射生成范畴 {#compact-projective-generation}

反过来问：怎样的 $1$-范畴 $\mathcal D$ 能够写成某个小子范畴 $\mathcal C$ 的 $1$-筛余完备化 $1\text{-}\mathsf{sInd}(\mathcal C)$？

{{< definition id="def-cp" title="紧投射对象与紧投射生成范畴" >}}
设 $\mathcal D$ 是具备小筛余极限的 $1$-范畴。
- 若 $\Hom_{\mathcal D}(P,-)\colon\mathcal D\to\mathsf{Set}$ 保持反射余等化子，称 $P\in\mathcal D$ 在反射意义下**投射**（在 $\mathsf{Grp}$、$\mathsf{CRing}$、$\mathsf{Mod}_R$ 等正则代数范畴中，正规满射皆为核对的反射余等化子，该条件与通常的满射提升投射性一致）；若同时保持滤过余极限（即紧对象），则由 {{< thmref "prop-sInd-decomp" >}} 等价于 $\Hom_{\mathcal D}(P,-)$ 保持一切小筛余极限，称 $P$ 为<strong>{{< wiki "compact-projective-object" "紧投射对象" >}}</strong>（compact projective object）。记全体紧投射对象构成的全子范畴为 $\mathcal D^{\mathrm{cp}}$。
- 若 $\mathcal D^{\mathrm{cp}}$ 本质小，且由 {{< thmref "prop-universal-sifted" >}} 延拓出的典范函子 $1\text{-}\mathsf{sInd}(\mathcal D^{\mathrm{cp}})\to\mathcal D$ 为范畴等价，则称 $\mathcal D$ 是**紧投射生成**的（compactly projectively generated）。
{{< /definition >}}

{{< proposition id="prop-recognize-sInd" title="筛余完备化的识别判准" >}}
设 $\mathcal C$ 是带有限余积的小 $1$-范畴，$\mathcal D$ 是具备小筛余极限的 $1$-范畴，$f\colon\mathcal C\to\mathcal D$ 为函子，$F\colon 1\text{-}\mathsf{sInd}(\mathcal C)\to\mathcal D$ 为其保持筛余极限的泛延拓。若 $f$ 全忠实且像落在 $\mathcal D^{\mathrm{cp}}$ 中，则 $F$ 全忠实；若进一步 $\mathcal D$ 由 $f(\mathcal C)$ 经筛余极限生成，则 $F$ 为范畴等价（此时 $\mathcal D^{\mathrm{cp}}$ 恰好是 $f(\mathcal C)$ 在回缩下的幂等完备闭包）。
{{< /proposition >}}

{{< proof >}}
任取 $X\simeq\operatorname*{colim}_i y(C_i)$ 与 $Y\simeq\operatorname*{colim}_j y(C'_j)$（指标范畴皆为筛范畴）。由于每个 $y(C_i)$ 在 $1\text{-}\mathsf{sInd}(\mathcal C)$ 中紧投射、$F(y(C_i))\simeq f(C_i)$ 在 $\mathcal D$ 中紧投射且 $F$ 保持筛余极限，两端的 $\Hom$ 空间先把左变量的余极限拉到外侧化为 $\lim_i$，再把右变量的筛余极限拉出，最后由 $f$ 的全忠实性 $\Hom_{\mathcal C}(C_i,C'_j)\xrightarrow{\sim}\Hom_{\mathcal D}(f(C_i),f(C'_j))$ 逐项同构，证得 $F$ 全忠实。全忠实且保持筛余极限的函子本质像对筛余极限封闭；一旦生成条件成立，$F$ 即本质满射。特别地任一 $P\in\mathcal D^{\mathrm{cp}}$ 写成筛余极限 $P\simeq\operatorname*{colim}_i f(C_i)$ 时，恒等态射经某个有限和分解，将 $P$ 表为某个 $f(C_i)$ 的回缩。
{{< /proof >}}

常见的代数 $1$-范畴如 $\mathsf{Set}$、$\mathsf{Grp}$、$\mathsf{CRing}$、$\mathsf{Mod}_R$ 都是紧投射生成的：它们的有限自由对象构成带有限余积的全忠实小骨架 $\mathcal C\subseteq\mathcal D^{\mathrm{cp}}$，其回缩给出全部紧投射对象（例如 $\mathsf{Mod}_R^{\mathrm{cp}}=\operatorname{Proj}^{\mathrm{fg}}(R)$ 正是有限秩自由模的回缩，对照[《代数 K-理论导引》](/zh/notes/introduction-to-algebraic-k-theory/#k0-and-k1)），而任意对象都拥有两步自由呈示。注意紧投射生成强于紧生成：$1\text{-}\mathsf{sInd}(\mathcal C)$ 中的紧对象由 $y(\mathcal C)$ 的有限余极限给出（如有限呈示群或有限呈示模），其 Ind-完备化同样还原 $1\text{-}\mathsf{sInd}(\mathcal C)$，但一般紧对象不再保持反射余等化子。

## 生象化与一般余完备化 {#animation-and-cocompletions}

下文除特别指明为 $1$-范畴外，凡称“范畴”一律指 $\infty$-范畴；以 $\mathsf{An}$ 记**生象**（anima，即空间或 $\infty$-群胚）构成的范畴，$\Map$ 记映射生象，$\mathsf{PShv}(\mathcal C)\coloneqq\Fun(\mathcal C^{\mathrm{op}},\mathsf{An})$ 记生象值预层范畴。

{{< thmref "def-sifted-cat" >}} 与 {{< thmref "def-sInd" >}} 原封不动地搬到 $\infty$-范畴中：小范畴 $\mathcal I$ 称为**筛范畴**，是指 $\mathcal I$ 非空且对角函子 $\Delta\colon\mathcal I\to\mathcal I\times\mathcal I$ 在 Quillen 定理 A 意义下共尾（对每个 $(i,j)$，切片范畴 $\mathcal I_{(i,j)/}$ 弱可缩，由此自动推出 $|\mathcal I|\simeq\ast$ 弱可缩 {{< cite HTT "Prop. 5.5.8.7" >}}）；带有限余积的小范畴 $\mathcal C$ 的**筛余完备化** $\mathsf{sInd}(\mathcal C)\subseteq\mathsf{PShv}(\mathcal C)$ 定义为包含 $y(\mathcal C)$ 且对小筛余极限封闭的最小全子范畴（Lurie 记作 $\mathcal P_\Sigma(\mathcal C)$ {{< cite HTT "§5.5.8" >}}）。因为 $\mathsf{An}$ 中的笛卡尔积同样对每个变元保持一切小余极限（$\infty$-topos 的普遍余极限性质），筛余极限在 $\mathsf{An}$ 中依旧与有限乘积交换，并且完全平行地给出
\[
    \mathsf{sInd}(\mathcal C)\simeq\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{An}).
\]

现在回到任意紧投射生成的 $1$-范畴 $\mathcal C$。第一节已经将它表为 $\mathcal C\simeq 1\text{-}\mathsf{sInd}(\mathcal C^{\mathrm{cp}})\simeq\Fun^\times((\mathcal C^{\mathrm{cp}})^{\mathrm{op}},\mathsf{Set})$。把底层载体从集合升格为生象，只须将右端的靶范畴从 $\mathsf{Set}$ 替换为 $\mathsf{An}$。

{{< definition id="def-animation" title="生象化" >}}
设 $\mathcal C$ 是紧投射生成的 $1$-范畴。$\mathcal C$ 的**生象化**（animation）定义为其紧投射对象子范畴 $\mathcal C^{\mathrm{cp}}$ 在 $\infty$-范畴意义下的筛余完备化 {{< cite CS24 "§5.1.4" >}}：
\[
    \mathsf{Ani}(\mathcal C)\coloneqq\mathsf{sInd}(\mathcal C^{\mathrm{cp}})
      \simeq\Fun^\times\bigl((\mathcal C^{\mathrm{cp}})^{\mathrm{op}},\,\mathsf{An}\bigr).
\]
若紧投射对象由其中带有限余积的小子范畴 $\mathcal C_0\subseteq\mathcal C^{\mathrm{cp}}$ 经回缩生成（如自由对象之于紧投射对象），由于生象范畴幂等完备，$\Fun^\times(\mathcal C_0^{\mathrm{op}},\mathsf{An})$ 与 $\Fun^\times((\mathcal C^{\mathrm{cp}})^{\mathrm{op}},\mathsf{An})$ 通过限制自然等价。
{{< /definition >}}

取 $\mathcal C=\mathsf{Set}$（此时 $\mathsf{Set}^{\mathrm{cp}}=\mathsf{FinSet}$），有限集是单点的有限余积，保持有限乘积的函子 $\mathsf{FinSet}^{\mathrm{op}}\to\mathsf{An}$ 完全由单点处的取值决定，立刻给出 $\mathsf{Ani}(\mathsf{Set})\simeq\mathsf{An}$。对一般紧投射生成的 $\mathcal C$，连通分支函子与把集合看作静止生象的嵌入构成伴随 $\pi_0\dashv\iota\colon\mathsf{Set}\hookrightarrow\mathsf{An}$；两者皆保持有限乘积，逐点作用便给出伴随对
\[
    \pi_0\colon\mathsf{Ani}(\mathcal C)\rightleftarrows\mathcal C:\!\iota,
\]
其中 $\iota$ 全忠实，其本质像恰好是 $\mathsf{Ani}(\mathcal C)$ 中的<strong>{{< wiki "static-object" "静止对象" >}}</strong>（static objects），也就是取值均为静止生象的预层。

### 各种余完备化与互补类 {#cocompletions-and-complements}

为了看清筛余完备化在范畴论中的位置，我们将它放进带约束的自由余完备化框架中。对一类小范畴 $\mathcal K$，记 $\mathsf{Cat}(\mathcal K)$ 为具备全体 $\mathcal K$-形状余极限的范畴及保持 $\mathcal K$-余极限的函子所构成的（大）范畴。给定两类小范畴 $\mathcal K\subseteq\mathcal K'$，遗忘函子 $\mathsf{Cat}(\mathcal K')\to\mathsf{Cat}(\mathcal K)$ 拥有左伴随：

{{< definition id="def-K-cocompletion" title="相对余完备化" >}}
设 $\mathcal K\subseteq\mathcal K'$ 为两类小范畴，$\mathcal C\in\mathsf{Cat}(\mathcal K)$。**$\mathcal C$ 保持 $\mathcal K$-余极限的 $\mathcal K'$-余完备化** $\mathcal P_{\mathcal K}^{\mathcal K'}(\mathcal C)\in\mathsf{Cat}(\mathcal K')$ 由一条保持 $\mathcal K$-余极限的万有函子 $\mathcal C\to\mathcal P_{\mathcal K}^{\mathcal K'}(\mathcal C)$ 刻画：对任意 $\mathcal D\in\mathsf{Cat}(\mathcal K')$，预复合诱导范畴等价
\[
    \Fun^{\mathcal K'}\bigl(\mathcal P_{\mathcal K}^{\mathcal K'}(\mathcal C),\,\mathcal D\bigr)
      \xrightarrow{\;\sim\;}\Fun^{\mathcal K}(\mathcal C,\mathcal D).
\]
当 $\mathcal K=\varnothing$ 时简记为 $\mathcal P^{\mathcal K'}(\mathcal C)$ {{< cite HTT "Prop. 5.3.6.2" >}}。
{{< /definition >}}

把不同形状的余极限看成不同层级的代数运算，正如从 Abel 群自由生成交换环 $\operatorname{Sym}(A)$ 是在保留既有加法的同时自由补入乘法，$\mathcal P_{\mathcal K}^{\mathcal K'}(\mathcal C)$ 便是在保留 $\mathcal C$ 中既有 $\mathcal K$-余极限的前提下自由补入 $\mathcal K'$-余极限。当 $\mathcal C$ 为小范畴且 $\mathcal K'=\mathrm{all}$（全体小范畴）时，$\mathcal P^{\mathrm{all}}(\mathcal C)=\mathsf{PShv}(\mathcal C)$；若 $\mathcal K$ 非空，则 $\mathcal P_{\mathcal K}^{\mathrm{all}}(\mathcal C)$ 等同于 $\mathsf{PShv}(\mathcal C)$ 关于映射族
\[
    \Bigl\{\operatorname*{colim}_{i\in I}y(X_i)\longrightarrow y\Bigl(\operatorname*{colim}_{i\in I}X_i\Bigr)\;\Big|\;I\in\mathcal K,\ X\colon I\to\mathcal C\Bigr\}
\]
的局部化，即把 $\mathcal C$ 中的 $\mathcal K$-余极限变成 $\mathsf{An}$ 中极限的全体预层。

{{< example id="ex-cocompletions" title="常见余完备化的实例" >}}
设 $\mathcal C$ 为小范畴，取 $\mathcal K=\varnothing$：
1. **预层范畴**：取 $\mathcal K'=\mathrm{all}$，得 $\mathcal P^{\mathrm{all}}(\mathcal C)=\mathsf{PShv}(\mathcal C)$。
2. **Ind-完备化**：对正则基数 $\kappa$，取 $\mathcal K'=\{\kappa\text{-滤过范畴}\}$，得 $\mathcal P^{\mathcal K'}(\mathcal C)=\mathsf{Ind}_\kappa(\mathcal C)$（$\kappa=\omega$ 时简记为 $\mathsf{Ind}(\mathcal C)$）。
3. **筛余完备化**：取 $\mathcal K'=\{\text{筛范畴}\}$，得 $\mathcal P^{\mathcal K'}(\mathcal C)=\mathsf{sInd}(\mathcal C)$。在 $\infty$-范畴中，反射余等化子的角色升级为单纯对象的几何实现（$\mathbb{\Delta}^{\mathrm{op}}$-余极限），筛余极限分解为滤过余极限与几何实现，因此改取 $\mathcal K'=\{\mathbb{\Delta}^{\mathrm{op}}\}\cup\{\text{滤过范畴}\}$ 给出完全相同的 $\mathsf{sInd}(\mathcal C)$ {{< cite HTT "Prop. 5.5.8.13, Prop. 5.5.8.15" >}}。
4. **幂等完备化**：取 $\mathcal K'=\{\mathsf{Idem}\}$，得幂等完备化 $\mathcal C^{\mathrm{idem}}=\mathcal P^{\{\mathsf{Idem}\}}(\mathcal C)$ {{< cite HTT "§4.4.5" >}}。此处先由推出方块构造万有回缩范畴 $\mathsf{Ret}$：
{{< tikzcd width="220" alt="将 2-单形的边 0 到 2 坍缩为单点，得到万有回缩范畴 Ret" >}}
\{0 < 2\} \ar[r] \ar[d] \ar[dr,phantom,very near end,"\ulcorner"] & {[2]} \ar[d] \\
\ast \ar[r] & \mathsf{Ret}
{{< /tikzcd >}}
即两个对象 $0,1$ 配上满足 $r\circ f=\mathrm{id}_0$ 的箭头 $f\colon 0\to 1$ 与 $r\colon 1\to 0$；再取 $\mathsf{Idem}\subseteq\mathsf{Ret}$ 为对象 $1$ 张成的单对象全子范畴（对应幂等自同态 $e=f\circ r$）。
{{< /example >}}

为什么对带有限余积的 $\mathcal C$，既可以说 $\mathsf{sInd}(\mathcal C)$ 是“不带任何约束地自由添入筛余极限” $\mathcal P^{\mathrm{sift}}(\mathcal C)$，又可以说它是“在保持有限余积的前提下自由添入其余全体余极限” $\mathcal P_{\mathrm{FinSet}}^{\mathrm{all}}(\mathcal C)$？这来自两类指标范畴的互补关系。

{{< definition id="def-complement" title="指标范畴的互补对" >}}
设 $\mathcal K,\mathcal K'$ 为两类小范畴。若对任意具备 $\mathcal K'$-余极限的小范畴 $\mathcal C$，万有函子诱导的比较映射都给出范畴等价
\[
    \mathcal P^{\mathcal K}(\mathcal C)\xrightarrow{\;\sim\;}\mathcal P_{\mathcal K'}^{\mathrm{all}}(\mathcal C),
\]
则记作 $\mathcal K\perp\mathcal K'$，称 $\mathcal K$ 为 $\mathcal K'$ 的**左余完备补**。
{{< /definition >}}

一旦 $\mathcal K\perp\mathcal K'$，一方面在 $\mathsf{An}$ 中 $\mathcal K$-形状的余极限与 $\mathcal K'$-形状的极限相交换（因 $\mathcal P_{\mathcal K'}^{\mathrm{all}}(\mathcal C)\subseteq\mathsf{PShv}(\mathcal C)$ 对 $\mathcal K$-余极限封闭）；另一方面对任意小范畴 $\mathcal C_0$，先自由添入 $\mathcal K'$-余极限再添入 $\mathcal K$-余极限就得到全部余极限：$\mathcal P^{\mathcal K\cup\mathcal K'}(\mathcal C_0)\simeq\mathcal P^{\mathcal K}(\mathcal P^{\mathcal K'}(\mathcal C_0))\simeq\mathcal P_{\mathcal K'}^{\mathrm{all}}(\mathcal P^{\mathcal K'}(\mathcal C_0))\simeq\mathcal P^{\mathrm{all}}(\mathcal C_0)=\mathsf{PShv}(\mathcal C_0)$。关系 $\perp$ 并不对称，下面的例子清楚展示了这一点。

{{< example id="ex-complementary-pairs" title="互补类的常见对应" >}}
1. $\{\text{滤过范畴}\}\perp\{\text{有限范畴}\}$：当 $\mathcal C$ 具所有有限余极限时，$\mathsf{Ind}(\mathcal C)\simeq\mathcal P_{\mathrm{fin}}^{\mathrm{all}}(\mathcal C)=\Fun^{\mathrm{lex}}(\mathcal C^{\mathrm{op}},\mathsf{An})$ {{< cite HTT "Cor. 5.3.5.4" >}}。更一般地对正则基数 $\kappa$，有 $\{\kappa\text{-滤过范畴}\}\perp\{\kappa\text{-小范畴}\}$。
2. $\{\text{筛范畴}\}\perp\{\text{有限离散集}\}$：当 $\mathcal C$ 具有限余积时，$\mathsf{sInd}(\mathcal C)\simeq\mathcal P_{\mathrm{FinSet}}^{\mathrm{all}}(\mathcal C)=\Fun^\times(\mathcal C^{\mathrm{op}},\mathsf{An})$ {{< cite HTT "Prop. 5.5.8.10" >}}。
3. $\{\text{弱可缩范畴}\}\perp\{\varnothing\}$：当 $\mathcal C$ 具初对象 $\varnothing_{\mathcal C}$ 时，$\mathcal P^{\mathrm{w.c.}}(\mathcal C)\simeq\mathcal P_{\{\varnothing\}}^{\mathrm{all}}(\mathcal C)=\Fun_\ast(\mathcal C^{\mathrm{op}},\mathsf{An})$（把 $\varnothing_{\mathcal C}$ 映为终生象 $\ast$ 的约化预层；任意图式 $J$ 添入初锥点 $J^\triangleleft$ 并填上 $\varnothing_{\mathcal C}$ 后指标即变为弱可缩范畴）。
4. $\{\text{全体小范畴}\}\perp\varnothing$：无约束添入一切小余极限直接给出 $\mathsf{PShv}(\mathcal C)$。
5. $\{\text{生象}\}\perp\{\text{弱可缩范畴}\}$（更一般地对 $n\ge -1$ 有 $\{n\text{-截断生象}\}\perp\{\text{弱 }n\text{-连通范畴}\}$）：在 $\mathsf{An}$ 中，以生象 $K\in\mathsf{An}$ 为指标的余极限（例如不交并 $K=S^0$）与拉回等弱可缩极限交换；反过来弱可缩余极限（例如同伦推出 $S^1=\ast\sqcup_{S^0}\ast$）却不与二元乘积（$S^0$-极限）或自由环路（$S^1$-极限）交换，可见 $\{\text{弱可缩范畴}\}\not\perp\{\text{生象}\}$。
{{< /example >}}

## 与经典导出范畴的比较及左导出函子 {#derived-categories-and-left-derived-functors}

### 非 Abel 导出范畴与连合导出范畴 {#comparison-with-derived}

在 {{< cite HTT "§5.5.8" >}} 中，Lurie 将筛余完备化 $\mathsf{sInd}(\mathcal C)$ 称为 $\mathcal C$ 的**非 Abel 导出范畴**：按照 {{< thmref "ex-complementary-pairs" >}}（2），它既可视为自由添入筛余极限 $\mathcal P^{\mathrm{sift}}(\mathcal C)$，也可视为保持有限余积而自由添入其余全体余极限 $\mathcal P_{\mathrm{FinSet}}^{\mathrm{all}}(\mathcal C)$。

然而把整座 Abel $1$-范畴 $\mathcal A$ 直接放进这套语言时，经典的连合导出范畴 $\mathsf D_{\ge 0}(\mathcal A)$ 却不能写成“在 $\mathcal A$ 上保持某类形状的余极限、自由添入其余余极限”。考察 $\mathcal A$ 中求余核的推出方块：
{{< tikzcd width="220" alt="Abel 范畴中态射 f 的余核推出方块" >}}
X \ar[r,"f"] \ar[d] \ar[dr,phantom,very near end,"\ulcorner"] & Y \ar[d] \\
0 \ar[r] & \operatorname{coker}(f)
{{< /tikzcd >}}
经由零次链复形给出的全忠实心嵌入 $\mathcal A\hookrightarrow\mathsf D_{\ge 0}(\mathcal A)$，该方块在 $\mathsf D_{\ge 0}(\mathcal A)$ 中仍为同伦推出（即在稳定导出范畴 $\mathsf D(\mathcal A)$ 中构成余纤维列），当且仅当 $\ker(f)=0$（否则同伦余纤维在一度长出 $\ker(f)[1]$）。嵌入保持哪些推出不仅取决于指标图式的形状，还取决于态射 $f$ 是否单射，因此无法归结为某个 $\mathcal P_{\mathcal K}^{\mathcal K'}(\mathcal A)$。

症结出在 $\mathcal A$ 里混入了非投射对象。一旦退回投射对象全子范畴 $\mathcal A_{\mathrm{proj}}\subseteq\mathcal A$（当 $\mathcal A$ 具有足够投射对象时），每个对象都由投射消解给出，经典 Dold–Kan 对应（见[《稳定 Dold–Kan 对应与下降》](/zh/notes/stable-doldkan-and-descent/#review-of-the-classical-doldkan-correspondence)）又把非负次投射链复形等同于 $\mathcal A_{\mathrm{proj}}$ 中的单纯对象，经典导出范畴随即回到纯余完备化的轨道上。

{{< proposition id="prop-derived-vs-ani" title="投射对象上的几何实现与生象化" >}}
设 $\mathcal A$ 是带足够投射对象的小 Abel 范畴，记 $\mathcal A_{\mathrm{proj}}\subseteq\mathcal A$ 为投射对象构成的全子范畴。则连合导出范畴等价于在 $\mathcal A_{\mathrm{proj}}$ 上自由添入几何实现 {{< cite HA "Lem. 1.3.3.17" >}}：
\[
    \mathsf D_{\ge 0}(\mathcal A)\simeq\mathcal P^{\{\mathbb{\Delta}^{\mathrm{op}}\}}(\mathcal A_{\mathrm{proj}}).
\]
另一方面，令 $\mathcal A^\wedge\coloneqq 1\text{-}\mathsf{sInd}(\mathcal A_{\mathrm{proj}})$ 为其紧投射生成的 $1$-筛余闭包，则
\[
    \mathsf{Ani}(\mathcal A^\wedge)\simeq\mathsf{sInd}(\mathcal A_{\mathrm{proj}})
      \simeq\mathcal P^{\{\mathbb{\Delta}^{\mathrm{op}}\}\cup\{\text{滤过范畴}\}}(\mathcal A_{\mathrm{proj}})
      \simeq\mathsf{Ind}\bigl(\mathsf D_{\ge 0}(\mathcal A)\bigr).
\]
{{< /proposition >}}

两者恰好相差一步 Ind-完备化。当取环 $R$ 上的模范畴 $\mathcal M=\mathsf{Mod}_R$ 时，若只从**紧**投射对象 $\mathcal M^{\mathrm{cp}}=\operatorname{Proj}^{\mathrm{fg}}(R)$ 出发，先添几何实现得到伪凝聚（有下界逐项有限生成投射）复形，再添滤过余极限正好拼出完整的连合导出范畴 $\mathsf{Ani}(\mathsf{Mod}_R)\simeq\mathsf{sInd}(\operatorname{Proj}^{\mathrm{fg}}(R))\simeq\mathsf D_{\ge 0}(R)$ {{< cite CS24 "Ex. 5.1.6" >}}，生象化与经典同调代数在此完全汇合。

### 左导出函子及其复合 {#left-derived-functors}

由 $\mathsf{Ani}(\mathcal C)=\mathsf{sInd}(\mathcal C^{\mathrm{cp}})$ 的泛性质，对紧投射生成的 $1$-范畴 $\mathcal C$ 与具备小筛余极限的范畴 $\mathcal D$，限制给出范畴等价
\[
    \Fun^{\mathrm{sift}}\bigl(\mathsf{Ani}(\mathcal C),\,\mathcal D\bigr)
      \xrightarrow{\;\sim\;}\Fun(\mathcal C^{\mathrm{cp}},\mathcal D).
\]
现在设 $\mathcal C,\mathcal D$ 都是紧投射生成的 $1$-范畴，$F\colon\mathcal C\to\mathcal D$ 是任意函子（在应用中常取保持 $1$-筛余极限的函子，如遗忘函子的左伴随或张量积）。将 $F$ 限制到 $\mathcal C^{\mathrm{cp}}$ 上并与静止嵌入 $\iota\colon\mathcal D\hookrightarrow\mathsf{Ani}(\mathcal D)$ 复合，泛性质便唯一延拓出保持筛余极限的函子
\[
    \mathrm{L}F\colon\mathsf{Ani}(\mathcal C)\longrightarrow\mathsf{Ani}(\mathcal D),
\]
称为 $F$ 的**左导出函子**（或 $F$ 的**生象化**）：
{{< tikzcd width="275" alt="从紧投射生成元限制再经静止嵌入延拓出左导出函子 LF" >}}
\mathcal C^{\mathrm{cp}} \ar[r,hook] \ar[dr,hook] & \mathcal C \ar[r,"F"] \ar[d,hook,"\iota"] & \mathcal D \ar[d,hook,"\iota"] \\
& \mathsf{Ani}(\mathcal C) \ar[r,"\mathrm{L}F"',dashed] & \mathsf{Ani}(\mathcal D)
{{< /tikzcd >}}
注意右半方块一般并不交换：对静止对象 $X\in\mathcal C$，$\pi_0((\mathrm{L}F)(\iota X))\cong F(X)$ 还原原函子（当 $F$ 保持 $1$-筛余极限时，因 $\pi_0\colon\mathsf{Ani}(\mathcal D)\to\mathcal D$ 是左伴随故保持筛余极限，两边在 $\mathcal C^{\mathrm{cp}}$ 上一致），但 $(\mathrm{L}F)(\iota X)$ 的高阶同伦群 $\pi_i((\mathrm{L}F)(\iota X))$（即经典左导出函子 $L_i F(X)$）未必消失。这正是复合左导出函子时需要核对相容条件的根源。

{{< proposition id="prop-LF-composition" title="左导出函子的复合准则" >}}
设 $F\colon\mathcal C\to\mathcal D$ 与 $G\colon\mathcal D\to\mathcal E$ 是紧投射生成 $1$-范畴之间保持 $1$-筛余极限的函子。
1. 存在典范自然变换 $\alpha\colon\mathrm{L}G\circ\mathrm{L}F\Rightarrow\mathrm{L}(G\circ F)$。
2. 若下列两个条件之一成立，则 $\alpha$ 是自然等价 {{< cite CS24 "Lem. 5.1.5" >}}：
   - （a）$F$ 将紧投射对象映为紧投射对象的滤过余极限，即 $F(\mathcal C^{\mathrm{cp}})\subseteq 1\text{-}\mathsf{Ind}(\mathcal D^{\mathrm{cp}})$；
   - （b）对每个 $P\in\mathcal C^{\mathrm{cp}}$，$(\mathrm{L}G)(\iota_{\mathcal D} F(P))$ 是静止对象（即落在 $\iota_{\mathcal E}(\mathcal E)$ 的本质像中）。
{{< /proposition >}}

{{< proof >}}
由于 $\pi_0$ 是左伴随，$\pi_0\circ\mathrm{L}G$ 与 $G\circ\pi_0$ 作为 $\mathsf{Ani}(\mathcal D)\to\mathcal E$ 的函子均保持小筛余极限，且在生成元 $Q\in\mathcal D^{\mathrm{cp}}$ 上同取 $G(Q)$，故有典范同构 $\pi_0\circ\mathrm{L}G\simeq G\circ\pi_0$。将伴随 $\pi_0\dashv\iota_{\mathcal E}$ 的截断单位 $\mathrm{id}_{\mathsf{Ani}(\mathcal E)}\Rightarrow\iota_{\mathcal E}\circ\pi_0$ 与 $\mathrm{L}G$ 复合，再限制到 $\iota_{\mathcal D}\colon\mathcal D\hookrightarrow\mathsf{Ani}(\mathcal D)$ 上（利用 $\pi_0\circ\iota_{\mathcal D}\simeq\mathrm{id}_{\mathcal D}$），得到自然变换 $\mathrm{L}G\circ\iota_{\mathcal D}\Rightarrow\iota_{\mathcal E}\circ G$。继续沿 $F|_{\mathcal C^{\mathrm{cp}}}\colon\mathcal C^{\mathrm{cp}}\to\mathcal D$ 预复合，两端恰好是 $(\mathrm{L}G\circ\mathrm{L}F)|_{\mathcal C^{\mathrm{cp}}}$ 与 $\mathrm{L}(G\circ F)|_{\mathcal C^{\mathrm{cp}}}$；由于 $\mathrm{L}G\circ\mathrm{L}F$ 与 $\mathrm{L}(G\circ F)$ 均保持小筛余极限，筛余完备化的泛性质遂将其唯一延拓为整个 $\mathsf{Ani}(\mathcal C)$ 上的 $\alpha\colon\mathrm{L}G\circ\mathrm{L}F\Rightarrow\mathrm{L}(G\circ F)$。

同样由泛性质，$\alpha$ 是否为等价只需在每个生成元 $P\in\mathcal C^{\mathrm{cp}}$ 上检验截断单位 $(\mathrm{L}G)(\iota_{\mathcal D} F(P))\to\iota_{\mathcal E} G(F(P))$ 是否为等价：
- 在条件（b）下，$(\mathrm{L}G)(\iota_{\mathcal D} F(P))$ 已经静止，截断单位 $Z\to\iota_{\mathcal E}\pi_0 Z$ 对静止对象恒为等价。
- 在条件（a）下，$F(P)\cong\operatorname*{colim}_j^{\mathcal D}Q_j$ 是 $Q_j\in\mathcal D^{\mathrm{cp}}$ 的滤过余极限。因为生象的各阶同伦群与滤过余极限交换，包含函子 $\mathsf{Set}\hookrightarrow\mathsf{An}$ 保持滤过余极限，从而逐点计算的静止嵌入 $\iota_{\mathcal D}\colon\mathcal D\hookrightarrow\mathsf{Ani}(\mathcal D)$（及 $\iota_{\mathcal E}$）也保持滤过余极限。于是 $\iota_{\mathcal D}F(P)\simeq\operatorname*{colim}_j^{\mathsf{Ani}(\mathcal D)}Q_j$，施用保持筛余极限的 $\mathrm{L}G$ 得
\[
    (\mathrm{L}G)(\iota_{\mathcal D}F(P))
      \simeq\operatorname*{colim}_j^{\mathsf{Ani}(\mathcal E)}\iota_{\mathcal E}G(Q_j)
      \simeq\iota_{\mathcal E}\Bigl(\operatorname*{colim}_j^{\mathcal E}G(Q_j)\Bigr)
      \simeq\iota_{\mathcal E}G(F(P)),
\]
该对象自动静止，截断单位遂为等价。
{{< /proof >}}

经典同调代数中复合左导出函子通常要求 $F$ 保持投射对象或把投射对象映为 $G$-零调对象（对应条件（b））；在生象化框架下，由于 $\iota$ 自动保持滤过余极限，条件（a）将“保持紧投射对象”放宽到了“映成紧投射对象的滤过余极限”（例如沿平坦环同态如局部化 $R\to R_f$ 或多项式扩张的基变换，按 Lazard 定理平坦模皆为有限自由模的滤过余极限，从而条件（a）自动满足）。

## 生象交换环及其上的模 {#animated-rings-and-modules}

将生象化施用于交换环范畴 $\mathsf{CRing}$，它的紧投射生成元由整系数有限变元多项式环构成的范畴 $\mathsf{fPoly}\subseteq\mathsf{CRing}$（对象为 $\mathbb Z[x_1,\ldots,x_n]$，有限余积为张量积 $\mathbb Z[x_1,\ldots,x_m]\otimes_{\mathbb Z}\mathbb Z[y_1,\ldots,y_n]\cong\mathbb Z[x_1,\ldots,x_m,y_1,\ldots,y_n]$）经回缩生成。

{{< definition id="def-ancring" title="生象交换环" >}}
**{{< wiki "animated-commutative-ring" "生象交换环" >}}**（animated commutative ring，简称**生象环**）是指保持有限乘积的反变函子
\[
    A\colon\mathsf{fPoly}^{\mathrm{op}}\longrightarrow\mathsf{An}.
\]
全体生象环构成的范畴记为 $\mathsf{AnCRing}\coloneqq\Fun^\times(\mathsf{fPoly}^{\mathrm{op}},\mathsf{An})\simeq\mathsf{sInd}(\mathsf{fPoly})\simeq\mathsf{Ani}(\mathsf{CRing})$ {{< cite CS24 "§5.1.4" >}}。固定普通交换基环 $k$、将 $\mathsf{fPoly}$ 换为有限变元多项式 $k$-代数范畴 $\mathsf{fPoly}_k$，同样定义**生象交换 $k$-代数**范畴 $\mathsf{AnCAlg}_k\coloneqq\Fun^\times(\mathsf{fPoly}_k^{\mathrm{op}},\mathsf{An})\simeq\mathsf{Ani}(\mathsf{CAlg}_k)$。
{{< /definition >}}

要同时把环与模一起生象化，我们仿照[《高阶代数的基本概念》](/zh/notes/basic-concepts-on-higher-algebra/#algebras-and-actions)中“让代数与模在总范畴里一同变化、再对底环取纤维”的做法，从最基本的自由生成元对出发。定义 $1$-范畴 $\mathsf{fPolyMod}$：
- 对象为二元组 $(A,M)$，其中 $A\in\mathsf{fPoly}$，$M$ 是有限秩自由 $A$-模；
- 从 $(A,M)$ 到 $(A',M')$ 的态射为数对 $(f,\varphi)$，其中 $f\colon A\to A'$ 为环同态，$\varphi\colon M\otimes_A A'\to M'$ 为 $A'$-模同态（等价于 $f$-半线性映射 $M\to M'$，见[《从方程的解到拟凝聚模》](/zh/notes/from-equations-to-quasi-coherent-modules/#base-change)）。

$\mathsf{fPolyMod}$ 同样具备有限余积：$(A_1,M_1)\sqcup(A_2,M_2)=\bigl(A_1\otimes_{\mathbb Z}A_2,\,(M_1\otimes_{\mathbb Z}A_2)\oplus(A_1\otimes_{\mathbb Z}M_2)\bigr)$。在 $1$-范畴层面，令 $\mathsf{Mod}$ 为全体二元组 $(A\in\mathsf{CRing},\,M\in\mathsf{Mod}_A)$ 及半线性态射构成的总范畴，$(A,M)$ 由 $A=\underline{X}(\mathbb Z[t],0)$ 与 $M=\underline{X}(\mathbb Z,\mathbb Z)$ 的取值唯一编码，给出 $1\text{-}\mathsf{sInd}(\mathsf{fPolyMod})\simeq\mathsf{Mod}$。此外，遗忘底环以外数据的投影 $\mathsf{fPolyMod}\to\mathsf{fPoly}$，$(A,M)\mapsto A$ 是推出纤维化（$f\colon A\to A'$ 处的推出提升即基变换 $(A,M)\to(A',M\otimes_A A')$），其拉直将 $A\in\mathsf{fPoly}$ 送到有限秩自由 $A$-模范畴。

{{< definition id="def-animated-modules" title="生象模总范畴与纤维模范畴" >}}
定义连合**生象模总范畴**为 $\mathsf{fPolyMod}$ 的筛余完备化
\[
    \mathsf{Mod}_{\ge 0}\coloneqq\mathsf{sInd}(\mathsf{fPolyMod})
      \simeq\Fun^\times(\mathsf{fPolyMod}^{\mathrm{op}},\mathsf{An})
      \simeq\mathsf{Ani}(\mathsf{Mod}).
\]
遗忘函子 $\mathsf{fPolyMod}\to\mathsf{fPoly}$ 保持有限余积，诱导投影 $p\colon\mathsf{Mod}_{\ge 0}\to\mathsf{AnCRing}$。对任意生象环 $A\in\mathsf{AnCRing}$，定义其上的**连合生象 $A$-模范畴** $\mathsf{Mod}_{\ge 0}(A)$ 为 $p$ 在 $A$ 处的同伦纤维：
{{< tikzcd width="230" alt="生象 A-模范畴定义为总范畴投影 p 在 A 处的拉回纤维" >}}
\mathsf{Mod}_{\ge 0}(A) \ar[d] \ar[r] \ar[dr,phantom,very near start,"\lrcorner"] & \mathsf{Mod}_{\ge 0} \ar[d,"p"] \\
\ast \ar[r,"A"] & \mathsf{AnCRing}
{{< /tikzcd >}}
{{< /definition >}}

投影 $p\colon\mathsf{Mod}_{\ge 0}\to\mathsf{AnCRing}$ 依然是推出纤维化 {{< cite CS24 "§5.1.7" >}}：把对象展开为保持有限乘积的预层，$A$ 通过 $(\mathsf{fPoly})^{\mathrm{op}}\hookrightarrow(\mathsf{fPolyMod})^{\mathrm{op}}$（补零模 $R\mapsto(R,0)$，它是遗忘投影的左伴随故保持余积）读出，给定底生象环态射 $A\to B$，沿目标底环作左 Kan 延拓（在生成元 $(R,R^d)$ 上即自由模基变换 $(R,R^d)\mapsto(B,B^d)$ 的筛余极限延拓）便给出 $p$-推出提升 $M\mapsto M\otimes_A^{\mathbb L}B$。拉直 $p$ 即得伪函子 $\mathsf{AnCRing}\to\mathsf{Cat}_\infty$，$A\mapsto\mathsf{Mod}_{\ge 0}(A)$；当 $A\in\mathsf{CRing}$ 是静止交换环时，纤维 $\mathsf{Mod}_{\ge 0}(A)\simeq\mathsf{Ani}(\mathsf{Mod}_A)\simeq\mathsf D_{\ge 0}(A)$ 还原经典的连合导出模范畴。

最后看多项式对称代数。在 $1$-范畴层面，对称代数函子将每个有限秩自由模送到另一座有限变元多项式环：
\[
    \operatorname{Sym}\colon\mathsf{fPolyMod}\longrightarrow\mathsf{fPoly},
    \qquad (A,M)\longmapsto\operatorname{Sym}_A(M)=\bigoplus_{n\ge 0}\bigl(M^{\otimes_A n}\bigr)_{\Sigma_n},
\]
其中 $(-)_{\Sigma_n}$ 取 $1$-范畴中的对称群余不变量（当 $M=A^d$ 时，$\operatorname{Sym}_A(A^d)\cong A[y_1,\ldots,y_d]$ 仍落在 $\mathsf{fPoly}$ 内）。对其施用筛余完备化的左导出函子构造，便不假任何链复形或特征假设，一次性获得全体生象环与生象模上的**导出对称幂函子**
\[
    \operatorname{LSym}\colon\mathsf{Mod}_{\ge 0}\longrightarrow\mathsf{AnCRing},
\]
在每个固定底生象环 $A$ 的纤维上则给出遗忘函子 $\mathsf{AnCRing}_{A/}\to\mathsf{Mod}_{\ge 0}(A)$ 的左伴随 $\operatorname{LSym}_A\colon\mathsf{Mod}_{\ge 0}(A)\to\mathsf{AnCRing}_{A/}$。这里被生象化的是 $1$-范畴里的普通余不变量 $(M^{\otimes_A n})_{\Sigma_n}$，而非在导出模范畴里直接取同伦余不变量 $(M^{\otimes_A^{\mathbb L}n})_{h\Sigma_n}$——后者给出的是自由连合 $\mathbb E_\infty$-代数（在非特征零时带出 $\Sigma_n$ 的群同调，致使单生成元自由 $\mathbb E_\infty$-代数不再等同于多项式环 $\mathbb Z[x]$），而经生象化得到的 $\operatorname{LSym}_A(A[0])\simeq A[x]$ 在任意基环上始终守住经典多项式环，这也正是下一篇从点函子与方程组出发踏入导出代数几何的底座。

## 参考文献 {#references}

<ul class="refs">
  <li id="ref-ARV10">
    <span class="ref-label">[ARV10]</span>
    <strong>Jiří&nbsp;Adámek</strong>,
    <strong>Jiří&nbsp;Rosický</strong>,
    and <strong>Enrico&nbsp;M.&nbsp;Vitale</strong>.
    <em>Algebraic Theories: A Categorical Introduction to General Algebra</em>.
    Cambridge Tracts in Mathematics 184, Cambridge University Press, 2010.
    <a href="https://doi.org/10.1017/CBO9780511760754">DOI</a>.
  </li>

  <li id="ref-CS24">
    <span class="ref-label">[CS24]</span>
    <strong>Kęstutis&nbsp;Česnavičius</strong>
    and <strong>Peter&nbsp;Scholze</strong>.
    <em>Purity for flat cohomology</em>.
    Annals of Mathematics 199(1), 2024, 51–180.
    <a href="https://arxiv.org/abs/1912.10932">arXiv:1912.10932</a>.
    <a href="https://doi.org/10.4007/annals.2024.199.1.2">DOI</a>.
  </li>

  <li id="ref-HTT">
    <span class="ref-label">[HTT]</span>
    <strong>Jacob&nbsp;Lurie</strong>.
    <em>Higher Topos Theory</em>.
    Annals of Mathematics Studies 170, Princeton University Press, 2009.
    <a href="https://www.math.ias.edu/~lurie/papers/HTT.pdf">PDF</a>.
  </li>

  <li id="ref-HA">
    <span class="ref-label">[HA]</span>
    <strong>Jacob&nbsp;Lurie</strong>.
    <em>Higher Algebra</em>.
    2017.
    <a href="https://www.math.ias.edu/~lurie/papers/HA.pdf">PDF</a>.
  </li>
</ul>

---
title: "从方程的解到拟凝聚模"
slug: from-equations-to-quasi-coherent-modules
date: 2026-12-15
lastmod: 2026-12-20
isCJKLanguage: true
math: true
draft: false
description: "如何用环同态和解集函子看几何对象？从一条平面曲线出发，走通仿射概形、拟凝聚模、忠实平坦下降、群表示与射影直线上的扭曲层。"
tags:
  - 代数几何
  - 点函子
  - 下降
  - 拟凝聚模
  - 群表示
categories:
  - 数学
ShowToc: true
TocOpen: false
comments: true
---

考虑整系数平面曲线方程
\[
    y^2=x^3-x.
\]
它在有理数域 $\mathbb Q$ 上的解集 $X(\mathbb Q)$ 只有三个点 $(-1,0),(0,0),(1,0)$；换成实数域 $\mathbb R$ 后，解集 $X(\mathbb R)$ 画出一条平面曲线。再换到复数域 $\mathbb C$，这条实曲线落在了 $X(\mathbb C)$ 的哪里？

{{< equations-figure "points" >}}

切到展开图，沿箭头同向黏合正方形的两组对边，就得到一个环面。删去无穷远点 $O$，剩下的就是这条仿射曲线的复点空间。展开图里的两条横线标出了复共轭的不动点。上面那条黏成一个闭环，对应实曲线的卵形支。下面那条黏合后缺了 $O$，对应无界支。[^curve]

现在先不管具体环上的拓扑，只留各个环里的解集。对任意交换环 $R$，记
\[
    X(R)=\{(a,b)\in R^2\mid b^2=a^3-a\}.
\]
图中解集之间的包含关系来自环包含 $\mathbb Q\hookrightarrow\mathbb R\hookrightarrow\mathbb C$。对任意环同态 $\varphi\colon R\to S$，将其作用在方程 $b^2=a^3-a$ 两端，便诱导出映射
\[
    X(\varphi)\colon X(R)\longrightarrow X(S),
    \qquad (a,b)\longmapsto(\varphi(a),\varphi(b)).
\]
逐坐标作用保持恒等态射与复合，从而确定一个协变函子 $X\colon\mathsf{CAlg}\to\mathsf{Set}$。点函子（functor of points）的思路，就是直接用这个解集函子来代表几何对象。

反过来问：手头有一个 $\mathbb C$ 里的解，凭什么判断它其实来自 $\mathbb R$？在这个例子里，只需检验复共轭有没有改变它。可换成一般的环同态 $R\to S$，手里未必有现成的共轭可用，我们该拿什么去比较？

## 仿射概形 {#affine-schemes}

下文固定一个含幺交换基环 $k$；凡称“环”一律指含幺交换环，环同态均保持单位元。记 $\mathsf{CAlg}_k$ 为交换 $k$-代数及其同态构成的范畴，当 $k=\mathbb Z$ 时省略下标 $k$。[^size]

### 方程函子与解函子 {#equation-functors}

{{< definition id="def-equation" title="方程函子" >}}
一个 **$k$-系数{{< wiki "algebraic-functor" "方程函子" >}}**（equation functor over $k$）是指协变函子
\[
    X\colon\mathsf{CAlg}_k\longrightarrow\mathsf{Set}.
\]
对 $R\in\mathsf{CAlg}_k$，$X(R)$ 中的元素称为 $X$ 的 **$R$-点**。方程函子之间的态射定义为自然变换，所构成的范畴记为 $\mathsf{PStk}_k$。
{{< /definition >}}

这里只规定了各个 $X(R)$ 以及解怎样随环同态变化，尚未涉及具体的多项式方程。先看没有任何关系的自由情形：对任意指标集 $I$，定义 $k$ 上的**仿射 $I$-空间** $\mathbb A_k^I\in\mathsf{PStk}_k$ 为
\[
    \mathbb A_k^I(R)=R^I,
\]
其中当 $I=\{1,\ldots,n\}$ 时写作 $\mathbb A_k^n$。记 $P=k[x_i\mid i\in I]$ 为 $I$ 元多项式环。给每个变量 $x_i$ 在 $R$ 中赋值等价于给出一个 $k$-代数同态 $P\to R$，故多项式环的泛性质给出自然同构
\[
    \mathbb A_k^I\simeq\Hom_{\mathsf{CAlg}_k}(P,-).
\]

现在取一族多项式 $\Sigma=(f_j)_{j\in J}\subset P$，<span id="def-solutions"></span>定义其**解函子**（solution functor）$\mathsf{Sol}_\Sigma\in\mathsf{PStk}_k$ 为
\[
    \mathsf{Sol}_\Sigma(R)
      =\{a\in R^I\mid \forall j\in J,\ f_j(a)=0\},
\]
其中环同态逐坐标作用；指标集 $I,J$ 均可无限，但每个 $f_j$ 仍只含有限个变量与有限项。将 $a\in R^I$ 依次代入各个 $f_j$ 得到自然变换 $f_\Sigma\colon\mathbb A_k^I\to\mathbb A_k^J$，所有方程同时成立恰好意味着 $f_\Sigma(a)$ 落在原点，从而有 $\mathsf{PStk}_k$ 中的拉回方块
\[
    \begin{CD}
    \mathsf{Sol}_\Sigma @>>> \mathbb A_k^I\\
    @VVV @VV{f_\Sigma}V\\
    \ast @>{0}>> \mathbb A_k^J,
    \end{CD}
\]
其中 $\ast$ 是常值单点函子。换到环的一侧来看，同态 $P\to R$ 将每个 $f_j$ 映为零，当且仅当它唯一地经过商代数 $k[\Sigma]\coloneqq P/(f_j\mid j\in J)$ 分解，由此得到自然同构
\[
    \mathsf{Sol}_\Sigma\simeq\Hom_{\mathsf{CAlg}_k}(k[\Sigma],-).
\]

### 可表性与仿射概形 {#representability}

回到开篇的曲线，令 $A=\mathbb Z[x,y]/(y^2-x^3+x)$，那么剩余类对 $(\bar x,\bar y)$ 本身就是一个 $A$-点，且对任意环 $R$ 中的解 $(a,b)\in X(R)$，存在唯一的环同态 $A\to R$ 将 $(\bar x,\bar y)$ 映为 $(a,b)$。在这个意义下，$(\bar x,\bar y)$ 是该曲线的**泛解**（universal solution）。

{{< definition id="def-affine" title="仿射概形" >}}
{{< wiki "representable-presheaf" "可表" >}}的 $k$-系数方程函子称为 $k$ 上的<strong>{{< wiki "affine-scheme" "仿射概形" >}}</strong>（affine scheme）。对 $A\in\mathsf{CAlg}_k$，记
\[
    \Spec A\coloneqq\Hom_{\mathsf{CAlg}_k}(A,-).
\]
仿射概形在 $\mathsf{PStk}_k$ 中构成的全子范畴记为 $\mathsf{Aff}_k$。
{{< /definition >}}

上面已经看到 $\mathsf{Sol}_\Sigma\simeq\Spec k[\Sigma]$，特别地 $\mathbb A_k^I\simeq\Spec P$。反过来为任意 $k$-代数 $A$ 选取一族生成元并将它们之间的关系写成多项式方程，即可将 $A$ 表示为商代数 $k[\Sigma]$。因此允许任意多个变量和方程之后，仿射概形恰好就是多项式方程组的解函子。

给定两个仿射概形 $\Spec A$ 与 $\Spec B$，一个自然变换 $\Spec A\to\Spec B$ 完全由它在泛点 $\mathrm{id}_A\in(\Spec A)(A)$ 处的像决定，而这个像就是 $(\Spec B)(A)$ 中的一个同态 $B\to A$。由 {{< wiki "yoneda-lemma" "Yoneda 引理" >}}，
\[
    \Hom_{\mathsf{PStk}_k}(\Spec A,\Spec B)
      \simeq\Hom_{\mathsf{CAlg}_k}(B,A),
\]
每个 $A\to R$ 都被映为复合 $B\to A\to R$。箭头方向翻转一次，给出范畴反等价 $\mathsf{CAlg}_k^{\mathrm{op}}\simeq\mathsf{Aff}_k$。于是方程函子等价于 $\mathsf{Aff}_k$ 上的集合值预层 $\mathsf{Aff}_k^{\mathrm{op}}\to\mathsf{Set}$；记号 $\mathsf{PStk}_k$ 是为后文在 [$BG$ 上的拟凝聚模](#bg) 中过渡到群胚值预叠预留的。

### 仿射概形与 Yoneda 稠密性 {#density}

一般的方程函子 $X$ 未必存在单个泛解，但它的全体 $R$-点仍然足以将其拼回。对每个 $R\in\mathsf{CAlg}_k$，Yoneda 引理给出双射
\[
    X(R)\simeq\Hom_{\mathsf{PStk}_k}(\Spec R,X).
\]
点 $x\in X(R)$ 对应的态射 $\widetilde x\colon\Spec R\to X$ 将每个 $a\colon R\to T$ 映为 $X(a)(x)$；若环同态 $\varphi\colon R\to S$ 满足 $X(\varphi)(x)=y$，则自然性给出 $\widetilde y=\widetilde x\circ\Spec(\varphi)$。要把这些仿射点连同它们之间的环同态组织进同一个图式，正好用到元素范畴。

{{< definition id="def-elements" title="元素范畴" >}}
对函子 $F\colon\mathcal C\to\mathsf{Set}$，其**元素范畴**（category of elements）$\operatorname{El}(F)$ 的对象为二元组 $(c,x)$，其中 $x\in F(c)$；从 $(c,x)$ 到 $(d,y)$ 的态射是满足 $F(f)(x)=y$ 的箭头 $f\colon c\to d$，恒等态射与复合沿用 $\mathcal C$ 的结构。这就是集合值函子的 Grothendieck 构造。
{{< /definition >}}

$\operatorname{El}(X)$ 中的箭头沿环同态方向行进，经 $\Spec$ 转向仿射概形一侧时方向翻转一次，给出图式 $\operatorname{El}(X)^{\mathrm{op}}\to\mathsf{PStk}_k$，$(R,x)\mapsto\Spec R$。[^variance]

{{< theorem id="thm-density" title="Yoneda 嵌入的稠密性" >}}
对任意 $X\in\mathsf{PStk}_k$，态射族 $\widetilde x\colon\Spec R\to X$ 在 $\mathsf{PStk}_k$ 中诱导出同构
\[
    \operatorname*{colim}_{(R,x)\in\operatorname{El}(X)^{\mathrm{op}}}
      \Spec R\xrightarrow{\;\sim\;}X.
\]
{{< /theorem >}}

{{< proof >}}
对任意 $Y\in\mathsf{PStk}_k$，按 Yoneda 引理，图式 $\operatorname{El}(X)^{\mathrm{op}}\to\mathsf{PStk}_k$ 到 $Y$ 的一个余锥，恰好是在每个 $(R,x)\in\operatorname{El}(X)$ 处指定一个点 $y_{(R,x)}\in Y(R)$，且对任意 $\varphi\colon(R,x)\to(S,x')$ 满足 $Y(\varphi)(y_{(R,x)})=y_{(S,x')}$。这逐字就是自然变换 $X\to Y$ 的定义，从而给出自然双射
\[
    \Hom_{\mathsf{PStk}_k}(X,Y)
      \simeq\lim_{(R,x)\in\operatorname{El}(X)}\Hom_{\mathsf{PStk}_k}(\Spec R,Y),
\]
证明 $X$ 满足余极限的泛性质。
{{< /proof >}}

每个仿射片 $\Spec R$ 上都有一套现成的线性代数——$R$-模范畴 $\mathsf{Mod}_R$。既然任意方程函子 $X$ 都能由这些 $\Spec R$ 沿余极限拼出，我们不妨把各点上的线性代数也相容地拼合起来。至于开篇那个从 $S$ 中的解找回 $R$ 中解的局部求解问题，我们将在[叠与局部求解](#stacks)中展开。

## 方程函子上的拟凝聚模 {#quasi-coherent-modules}

在概形 $X$ 上给定一个拟凝聚层 $\mathcal M$，沿任意仿射点 $x\colon\Spec R\to X$ 拉回便得到一个 $R$-模 $M_x$；若 $x$ 沿环同态 $\varphi\colon R\to S$ 变为 $y$，则拉回的函子性给出典范同构 $M_x\otimes_R S\simeq M_y$。对于一般的方程函子，我们索性直接从这组相容的模数据出发。

### 半线性映射与基变换 {#base-change}

{{< definition id="def-module" title="方程函子上的模" >}}
$X\in\mathsf{PStk}_k$ 上的一个**模** $M$ 为每个 $(R,x)\in\operatorname{El}(X)$ 指定一个 $R$-模 $M_x$，并为每个态射 $\varphi\colon(R,x)\to(S,y)$ 指定一个 $\varphi$-**半线性映射**（semilinear map），即加法群同态 $M_\varphi\colon M_x\to M_y$，满足
\[
    M_\varphi(rm)=\varphi(r)M_\varphi(m),
\]
且满足 $M_{\mathrm{id}}=\mathrm{id}$ 与 $M_{\psi\circ\varphi}=M_\psi\circ M_\varphi$。态射 $\eta\colon M\to N$ 是一族 $R$-线性映射 $\eta_x\colon M_x\to N_x$，满足 $\eta_y\circ M_\varphi=N_\varphi\circ\eta_x$。所构成的范畴记为 $\mathsf{Mod}(X)$。
{{< /definition >}}

为了在同一系数环上比较 $M_x$ 与 $M_y$，利用纯量扩张的伴随性质，半线性映射 $M_\varphi$ 唯一地延拓为 $S$-线性比较映射
\[
    \theta_\varphi\colon M_x\otimes_R S\longrightarrow M_y,
    \qquad m\otimes s\longmapsto s\,M_\varphi(m).
\]

{{< definition id="def-qcoh" title="拟凝聚模" >}}
若对 $\operatorname{El}(X)$ 中的每个态射 $\varphi$，比较映射 $\theta_\varphi$ 都是同构，则称 $M$ 为 $X$ 上的<strong>{{< wiki "quasi-coherent-module" "拟凝聚模" >}}</strong>（quasi-coherent module）。拟凝聚模在 $\mathsf{Mod}(X)$ 中构成的全子范畴记为 $\mathsf{QCoh}(X)$。
{{< /definition >}}

沿 $R\xrightarrow{\varphi}S\xrightarrow{\psi}T$ 分两步作{{< wiki "base-change-schemes" "基变换" >}}，还是直接沿 $\psi\circ\varphi$ 作一步？在典范结合同构 $(M_x\otimes_R S)\otimes_S T\simeq M_x\otimes_R T$ 下，两者一致：在生成元 $m\otimes 1\otimes 1$ 上核对即归结为 $M_{\psi\circ\varphi}=M_\psi\circ M_\varphi$（恒等态射同理）。

{{< proposition id="prop-affine-module" title="仿射概形上的拟凝聚模" >}}
对任意 $A\in\mathsf{CAlg}_k$，在泛点 $\mathrm{id}_A\in(\Spec A)(A)$ 处求值给出范畴等价
\[
    \mathsf{QCoh}(\Spec A)\xrightarrow{\;\sim\;}\mathsf{Mod}_A.
\]
{{< /proposition >}}

{{< proof >}}
每个 $R$-点 $x\colon A\to R$ 本身就是 $\operatorname{El}(\Spec A)$ 中从 $(A,\mathrm{id}_A)$ 到 $(R,x)$ 的态射，拟凝聚性直接给出自然同构 $M_{\mathrm{id}_A}\otimes_A R\xrightarrow{\sim}M_x$。反过来给定 $A$-模 $N$，在每个点 $x\colon A\to R$ 处取 $N\otimes_A R$ 并沿 $\varphi\colon R\to S$ 取 $n\otimes r\mapsto n\otimes\varphi(r)$，所得比较映射恰好是张量积的典范结合同构 $(N\otimes_A R)\otimes_R S\simeq N\otimes_A S$，故给出拟凝聚模。这两个构造在自然同构意义下互为准逆。
{{< /proof >}}

对一般的方程函子 $X$，将各点处的模与基变换同构合写起来，即得
\[
    \mathsf{QCoh}(X)\simeq
      \lim_{(R,x)\in\operatorname{El}(X)}\mathsf{Mod}_R.
\]
这里和下文的范畴极限都取 **2-极限**（pseudolimit）：对象由各点上的模 $M_x$ 连同与恒等及复合相容的基变换同构 $\theta_\varphi\colon M_x\otimes_R S\xrightarrow{\sim}M_y$ 组成，态射则是与这族同构交换的模同态族。由于纯量扩张沿环同态 $R\to S$ 协变，{{< thmref "thm-density" >}} 中的 $\mathrm{op}$ 在这里恰好抵消。[^limit]

### 结构模、拉回与截面 {#pullback}

最基本的拟凝聚模是在每个 $(R,x)\in\operatorname{El}(X)$ 上取 $R$ 本身、在每个态射 $\varphi$ 上取 $\varphi$，称为**结构模**（structure module）$\mathcal O_X$；由 $R\otimes_R S\simeq S$ 可知它拟凝聚。两个拟凝聚模 $M,N$ 的**张量积**逐点定义为
\[
    (M\otimes_{\mathcal O_X}N)_x=M_x\otimes_R N_x,
\]
因张量积与纯量扩张交换，它仍为拟凝聚模，且以 $\mathcal O_X$ 为张量单位。

给定方程函子之间的态射 $f\colon Y\to X$，沿 $f$ **拉回**（pullback）一个模 $M$ 只需在每个 $y\in Y(R)$ 上取
\[
    (f^\ast M)_y=M_{f_R(y)},
\]
半线性映射沿用 $M$ 的相应映射。拉回保持拟凝聚性，给出函子 $f^\ast\colon\mathsf{QCoh}(X)\to\mathsf{QCoh}(Y)$。对于仿射态射 $\Spec B\to\Spec A$，经 {{< thmref "prop-affine-module" >}} 的等价，拉回就是纯量扩张 $-\otimes_A B$；特别地沿点 $x\colon\Spec R\to X$ 拉回即还原模 $M_x$。

拟凝聚模 $M$ 的一个**整体截面**（global section）定义为模同态 $\mathcal O_X\to M$，全体整体截面记为
\[
    \Gamma(X,M)\coloneqq\Hom_{\mathsf{QCoh}(X)}(\mathcal O_X,M).
\]
在每个点 $(R,x)$ 上取 $1\in R=(\mathcal O_X)_x$ 的像，就把 $\Gamma(X,M)$ 等同于所有满足 $M_\varphi(m_x)=m_y$ 的相容元素族 $(m_x)_{(R,x)\in\operatorname{El}(X)}$。逐点乘法使 $\Gamma(X,M)$ 自然成为 $\Gamma(X,\mathcal O_X)$-模（特别是 $k$-模）。

## $BG$ 上的拟凝聚模 {#bg}

前面把 $\mathsf{QCoh}(X)$ 写成了沿全体仿射点取的 2-极限。要是 $X$ 自己已经表示成一个更小的余极限，能不能直接沿那个图式来算？我们拿离散群 $G$ 的分类预叠 $BG$ 试一试。

### 脉的几何实现 {#cech-nerve}

本节暂取基环 $k=\mathbb Z$，记 $\ast=\Spec\mathbb Z$。把集合看成只有恒等态射的离散群胚，并允许预叠取值于群胚的 2-范畴 $\mathsf{Grpd}$，记群胚值预叠的 2-范畴为 $\mathsf{PStk}^{\mathrm{gpd}}$。

给定离散群 $G$，记 $\mathbb{\Delta}$ 为有限非空全序集 $[n]=\{0,\ldots,n\}$ 与保序映射组成的单形范畴。利用群乘法和单位元构造单纯对象 $B_\bullet G\colon\mathbb{\Delta}^{\mathrm{op}}\to\mathsf{PStk}^{\mathrm{gpd}}$：令
\[
    B_n G=G^{\times n},\qquad B_0 G=\ast,
\]
其中 $G^{\times n}$ 表示常值预叠，即以集合 $G^{\times n}$ 为指标的 $\ast$ 的不交并。把 $n$-单形写成 $(g_1,\ldots,g_n)$：外侧的两个面映射分别删去第一项或最后一项，内侧的面映射将相邻两项 $g_i,g_{i+1}$ 乘为 $g_{i+1}g_i$，退化映射则在相应位置插入单位元 $1\in G$。定义**分类预叠** $BG$ 为该单纯对象的几何实现（在 $\mathsf{PStk}^{\mathrm{gpd}}$ 中取 2-余极限）：
\[
    BG\coloneqq |B_\bullet G|
      =\operatorname*{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}} G^{\times n}.
\]
这里必须退到群胚里取 2-余极限：如果留在集合范畴中取普通余极限，所有 1-单形 $g\in G$ 只是把唯一顶点与自身等同，余极限会直接坍缩回单点 $\ast$ 而丢掉整个群 $G$。

按测试环逐点在 $\mathsf{Grpd}$ 中计算这一 2-余极限，对每个环 $R$ 都得到同一个常值单对象群胚：零阶给出唯一对象 $\bullet$，每个 1-单形 $g\in G$ 给出 $\bullet$ 的一个自同构，退化边对应恒等态射。至于 2-单形 $(g,h)$，将其视作三角形 $0\xrightarrow{g}1\xrightarrow{h}2$ 并依次删去顶点 $2,0,1$，所得三条边分别为 $g,h,hg$，从而规定“先作 $g$ 再作 $h$ 等于 $hg$”。[^bg-prestack]

再看零阶给出的典范态射 $\ast\to BG$。对每个测试环 $R$，$\ast(R)$ 是终群胚；两份 $\ast\to BG$ 的 2-纤维积（同伦拉回）中，对象由左右各一个点连同像之间的一个同构组成，恰好对应 $\bullet$ 的全体自同构，故 $\ast\times_{BG}\ast\simeq G$。若改在普通群胚范畴中作严格拉回，只会得到单点 $\ast$；关于同伦拉回与同构纤维化的讨论见[《综合范畴论与类型论》](/zh/notes/synthetic-category-theory-and-type-theory/#display-maps-and-isofibrations)。推广到 $n+1$ 份 $\ast$，它们在 $BG$ 上的 2-纤维积对象是一串 $n$ 个首尾相接的自同构，忘掉中间某份恰好复合相邻箭头，因而用来定义 $BG$ 的 $B_\bullet G$ 正是 $\ast\to BG$ 的 {{< wiki "cech-nerve" "Čech 脉" >}}（Čech nerve）。

### 函子范畴的极限与群表示 {#representations}

对群胚值预叠 $X\in\mathsf{PStk}^{\mathrm{gpd}}$，我们仍在每个点 $x\in X(R)$ 上放置一个 $R$-模 $M_x$，但从 $(R,x)$ 到 $(S,y)$ 的箭头如今由环同态 $\varphi\colon R\to S$ 与 $X(S)$ 中的同构 $\gamma\colon X(\varphi)(x)\xrightarrow{\sim}y$ 共同构成。相应的基变换同构 $M_x\otimes_R S\xrightarrow{\sim}M_y$ 须与复合相容；特别地点 $x$ 的自同构群直接作用在 $M_x$ 上。

{{< lemma id="lem-qcoh-colimit" title="拟凝聚模将预叠的余极限送到极限" >}}
设 $X\simeq\operatorname*{colim}_i X_i$ 是群胚值预叠的 2-余极限（对任意基环 $k$ 上的 $\mathsf{PStk}_k^{\mathrm{gpd}}$ 同样成立），则拉回诱导出范畴等价
\[
    \mathsf{QCoh}(X)\xrightarrow{\;\sim\;}\lim_i\mathsf{QCoh}(X_i).
\]
{{< /lemma >}}

{{< proof >}}
对每个交换环 $R$，记 $\mathcal M(R)=\mathsf{Mod}_R^{\simeq}$ 为 $R$-模及其同构构成的群胚；纯量扩张将其组织为群胚值预叠。按定义，$\mathsf{QCoh}(X)^{\simeq}\simeq\Hom_{\mathsf{PStk}^{\mathrm{gpd}}}(X,\mathcal M)$，2-余极限的泛性质先对 $\mathcal M$ 给出核心群胚的等价。为涵盖未必可逆的模同态，改取箭头群胚 $\mathcal M_{\mathrm{arr}}(R)\coloneqq(\mathsf{Mod}_R^{[1]})^{\simeq}$：其对象为任意 $R$-模同态，态射为两侧竖边均为同构的交换方块；同样的泛性质给出箭头群胚的等价，从而拉回是范畴等价。
{{< /proof >}}

为直接从已知的 $\mathsf{QCoh}(\ast)\simeq\mathsf{Ab}$（{{< thmref "prop-affine-module" >}}）算出 $\mathsf{QCoh}(BG)$，我们将 {{< thmref "lem-qcoh-colimit" >}} 用到 $BG=\operatorname*{colim}_{[n]\in\mathbb{\Delta}^{\mathrm{op}}}G^{\times n}$ 上。每一份 $\ast$ 上的拟凝聚模就是一个 Abel 群，因而在第 $n$ 阶只需给出以 $G^{\times n}$ 为指标的一族 Abel 群，即
\[
    \mathsf{QCoh}(BG)\simeq
      \lim_{[n]\in\mathbb{\Delta}}\Fun(G^{\times n},\mathsf{Ab}),
\]
其中余单纯图式的过渡函子由沿 $B_\bullet G$ 的面映射与退化映射预复合给出。右端所有函子范畴都取固定的靶范畴 $\mathsf{Ab}$，只有源在变化。仿照 {{< thmref "lem-qcoh-colimit" >}}，比较核心群胚与箭头群胚可知 $\Fun(-,\mathsf{Ab})$ 将群胚的 2-余极限送到范畴的 2-极限，而源的 2-余极限正是上面构造的单对象群胚 $BG$，故有
\[
    \lim_{[n]\in\mathbb{\Delta}}\Fun(G^{\times n},\mathsf{Ab})
      \simeq\Fun(BG,\mathsf{Ab}).
\]

最后看一个函子 $F\colon BG\to\mathsf{Ab}$ 包含哪些数据：它把唯一对象 $\bullet$ 送到某个 Abel 群 $M$，把每个箭头 $g\in G$ 送到一个自同构 $\rho(g)\in\operatorname{Aut}_{\mathsf{Ab}}(M)$。2-单形 $(g,h)$ 的三条边是 $g,h,hg$，保持复合与恒等箭头恰好写为
\[
    \rho(h)\circ\rho(g)=\rho(hg),\qquad \rho(1)=\mathrm{id}_M.
\]
这正是 $G$ 在 $M$ 上的一个线性表示，而自然变换恰好是 $G$-等变同态。

{{< proposition id="prop-bg" title="群胚上的拟凝聚模与群表示" >}}
对任意离散群 $G$，存在典范范畴等价
\[
    \mathsf{QCoh}(BG)\simeq\Fun(BG,\mathsf{Ab})
      \simeq\mathsf{Rep}_{\mathbb Z}(G),
\]
其中 $\mathsf{Rep}_{\mathbb Z}(G)$ 为 $G$ 在任意 Abel 群上的表示范畴。若改在任意基环 $k$ 上定义常值分类预叠 $BG_k$，同一计算将 $\mathsf{Ab}$ 替换为 $\mathsf{Mod}_k$ 即得 $\mathsf{QCoh}(BG_k)\simeq\mathsf{Rep}_k(G)$。
{{< /proposition >}}

在 $M=\mathbb Z^3$ 上，让 $S_3$ 置换三个基向量，即 $\rho(g)e_i=e_{g(i)}$。先做 $g$ 再做 $h$，就要把 $g(i)$ 当作 $h$ 的输入。于是复合写作 $hg$，先做的 $g$ 写在右边。

{{< equations-figure "action" >}}

在 {{< thmref "prop-bg" >}} 的等价下，结构模 $\mathcal O_{BG}$ 对应于带平凡作用的 $\mathbb Z$。一个整体截面 $\mathcal O_{BG}\to M$ 就是从这个常值函子到 $M$ 的自然变换（即 $G$-等变同态 $\mathbb Z\to M$），由 $1$ 的像 $m\in M$ 唯一决定，而自然性恰好要求对每个 $g\in G$ 都有 $\rho(g)m=m$，于是
\[
    \Gamma(BG,M)\simeq M^G.
\]
再取 $C_2=\{1,\sigma\}$ 作用在 $\mathbb Z$ 上。平凡作用 $\rho(\sigma)=+1$ 和符号作用 $\rho(\sigma)=-1$ 都满足 $\rho(\sigma)^2=1$。整体截面要求作用一次就保持不动，所以前者给出全体整数，后者要求 $-m=m$，只剩零截面。

## 叠与局部求解 {#stacks}

回到任意基环 $k$ 与集合值方程函子 $X\in\mathsf{PStk}_k$，开篇那个由 $S$ 中的解找回 $R$ 中解的问题还没有落脚。{{< thmref "thm-density" >}} 要用到 $X$ 在每个测试环上的取值（包括眼下正想求的 $X(R)$ 本身），我们能否只挑几个环同态 $R\to S_i$，先在 $S_i$ 中求解再拼回来？

### Zariski 局部化与覆盖筛 {#zariski}

设 $f_1,\ldots,f_n\in R$ 生成单位理想 $(f_1,\ldots,f_n)=R$，几何上对应基本开集 $D(f_i)=\Spec R_{f_i}$ 覆盖 $\Spec R$。先在每个 $R_{f_i}$ 里求出一族解 $x_i\in X(R_{f_i})$；若它们都来自同一个整体解 $x\in X(R)$，则经由同构 $R_{f_i}\otimes_R R_{f_j}\simeq R_{f_if_j}$，$x_i$ 与 $x_j$ 在 $X(R_{f_if_j})$ 中的像必然一致。所有相容局部解组成下面右端的等化子（equaliser）：
\[
    X(R)\longrightarrow
    \operatorname{Eq}\!\left(
      \prod_{i=1}^n X(R_{f_i})\rightrightarrows
      \prod_{i,j=1}^n X(R_{f_if_j})\right),
\]
其中两条箭头在 $(i,j)$ 分量分别限制第 $i$ 个与第 $j$ 个解。沿该覆盖满足**下降**（descent），就是说上面的映射为双射：每一族相容的局部解都来自唯一的整体解。

为刻画这个覆盖究竟能看到哪些测试环，我们收集所有经过某个 $R_{f_i}$ 分解的同态 $R\to S$。按局部化的泛性质，这恰好要求至少有一个 $f_i$ 在 $S$ 中可逆，且该条件在任意后复合 $S\to T$ 下保持封闭。

{{< definition id="def-sieve" title="筛与 Zariski 拓扑" >}}
$\Spec R$ 上的**筛**（sieve）是一个子函子 $\mathcal U\hookrightarrow\Spec R$：它从每个 $\Hom_{\mathsf{CAlg}_k}(R,S)$ 中选出若干同态，并对后复合封闭。一族同态 $(R\to S_i)_{i\in I}$ 生成的筛由所有经过某个 $S_i$ 分解的同态组成。

若一个筛包含某个有限基本开覆盖 $(R\to R_{f_i})_{i=1}^n$（其中 $(f_1,\ldots,f_n)=R$）所生成的筛，就称它为 **Zariski 覆盖筛**。这些覆盖筛规定了 $\mathsf{Aff}_k$ 上的 **Zariski 拓扑**。
{{< /definition >}}

有限族就足够，因为将 $1$ 写成生成元的线性组合只涉及有限多项；同时允许空覆盖，它恰好覆盖零环对应的 $\Spec 0$。覆盖筛一般并不包含 $\Spec R$ 的全部测试同态：例如在 $R=\mathbb Z$ 上取 $f_1=2,f_2=3$，虽有 $3-2=1$，恒等映射 $\mathrm{id}_{\mathbb Z}\colon\mathbb Z\to\mathbb Z$ 既不经过 $\mathbb Z[1/2]$ 也不经过 $\mathbb Z[1/3]$ 分解。即使已知覆盖筛上所有点的相容解，拼回 $\mathrm{id}_{\mathbb Z}$ 上的整体解仍是一项实质性的黏合问题。

### 忠实平坦基变换 {#faithfully-flat}

现在只取单个环同态 $R\to S$。只剩一块了，还要在什么地方比较？把这一块和它自己作纤维积。自交对应的环是 $S\otimes_R S$，配有两个自然同态
\[
    p_1,p_2\colon S\rightrightarrows S\otimes_R S,
    \qquad p_1(s)=s\otimes 1,\quad p_2(s)=1\otimes s.
\]
若 $x\in X(S)$ 来自 $X(R)$，因 $p_1,p_2$ 在 $R$ 上一致，必有 $X(p_1)(x)=X(p_2)(x)$。对局部化 $R\to R_f$，因 $R_f\otimes_R R_f\simeq R_f$，这两个同态本来就重合；换成 $\mathbb R\hookrightarrow\mathbb C$ 之后，自交上就出现了非平凡的比较。

{{< example id="ex-conjugation" title="复共轭与自交" >}}
将第二份 $\mathbb C$ 写为 $\mathbb R[T]/(T^2+1)$，再在第一份 $\mathbb C$ 上把 $T$ 分别代成 $i$ 与 $-i$，就得到环同构
\[
    \mathbb C\otimes_{\mathbb R}\mathbb C
      \xrightarrow{\;\sim\;}\mathbb C\times\mathbb C,
    \qquad z\otimes w\longmapsto(zw,z\bar w).
\]
在此同构下，
\[
    p_1(z)=(z,z),\qquad p_2(z)=(z,\bar z).
\]
对开篇曲线 $y^2=x^3-x$ 的复点 $(a,b)$ 逐坐标比较 $p_1$ 与 $p_2$ 的像，条件化为 $(a,b)=(\bar a,\bar b)$，正好回到复共轭判别。再看方程 $z^2+1=0$：复解 $i$ 的两个像分别是 $(i,i)$ 和 $(i,-i)$，因此 $i$ 与 $-i$ 都不能下降到 $\mathbb R$。
{{< /example >}}

反过来仅有自交相容性还不足以让解降下来。即使只考虑单个自由变量，对 $\mathbb Z\to\mathbb Z[1/2]$ 而言，$1/2\in\mathbb Z[1/2]$ 自动通过自交检验却不在 $\mathbb Z$ 中，毛病出在 $D(2)$ 没有覆盖整个 $\Spec\mathbb Z$。

{{< definition id="def-fpqc" title="忠实平坦与 fpqc 拓扑" >}}
若纯量扩张（extension of scalars）
\[
    -\otimes_R S\colon\mathsf{Mod}_R\longrightarrow\mathsf{Mod}_S
\]
正合且忠实（即一个 $R$-模序列正合当且仅当右张量 $S$ 后正合），则称 $R\to S$ **忠实平坦**（faithfully flat）。几何上，这等价于 $\Spec S\to\Spec R$ 平坦且在素理想谱上满射。

若一个筛包含某个有限族 $(R\to S_i)_{i\in I}$ 生成的筛，且乘积同态 $R\to\prod_{i\in I}S_i$ 忠实平坦（空乘积取零环），就称它为 **fpqc 覆盖筛**。这些覆盖筛规定了 $\mathsf{Aff}_k$ 上的 **fpqc 拓扑**。
{{< /definition >}}

对有限族而言，$R\to\prod_i S_i$ 忠实平坦等价于每个 $R\to S_i$ 平坦且 $\coprod_i\Spec S_i\to\Spec R$ 在素理想谱上满射，于是每个 Zariski 覆盖筛都是 fpqc 覆盖筛；这两类覆盖族都对基变换与有限复合封闭，确实定义 Grothendieck 拓扑。[^fpqc] 对有限覆盖族，下降条件写作
\[
    X(R)\xrightarrow{\;\sim\;}
    \operatorname{Eq}\!\left(
      \prod_i X(S_i)\rightrightarrows
      \prod_{i,j}X(S_i\otimes_R S_j)\right),
\]
即使覆盖族只有单个同态 $R\to S$，右端仍保留 $X(S)\rightrightarrows X(S\otimes_R S)$ 这一对箭头。

在 $k[t]$ 上乘 $t^2$ 是单射。与一个 $k[t]$-模 $M$ 取张量积后，得到的是在 $M$ 上乘 $t^2$ 的映射。它还一定是单射吗？

{{< breakable-proof "flat" >}}

### $\tau$-叠与仿射概形的下降 {#tau-equations}

设 $\tau$ 是 $\mathsf{Aff}_k$ 上的 Grothendieck 拓扑。给定 $\Spec R$ 上的覆盖筛 $\mathcal U\hookrightarrow\Spec R$，一个自然变换 $\mathcal U\to X$ 为筛中每个同态 $a\colon R\to S$ 选出一个解 $x_a\in X(S)$，且满足 $x_{\varphi\circ a}=X(\varphi)(x_a)$——这正是筛上一族相容的局部解。

{{< definition id="def-stack" title="集合值的叠" >}}
若对每个 $R\in\mathsf{CAlg}_k$ 和每个 $\tau$-覆盖筛 $\mathcal U\hookrightarrow\Spec R$，限制映射
\[
    X(R)\simeq\Hom_{\mathsf{PStk}_k}(\Spec R,X)
      \longrightarrow\Hom_{\mathsf{PStk}_k}(\mathcal U,X)
\]
都是双射，则称 $X$ 为集合值的 **$\tau$-叠**（$\tau$-stack）。
{{< /definition >}}

在集合值情形，这就是通常的层条件：拓扑 $\tau$ 规定可以在哪些覆盖上先求局部解，下降保证任意相容局部解恰好唯一地拼成一个整体解（至于局部解本身是否存在，则取决于具体方程）。

{{< lemma id="lem-cover-to-sieve" title="从覆盖族到覆盖筛" >}}
设 $\tau$ 为 Zariski 拓扑或 fpqc 拓扑。方程函子 $X\in\mathsf{PStk}_k$ 是 $\tau$-叠，当且仅当对每个 $R\in\mathsf{CAlg}_k$ 与每个有限 $\tau$-覆盖族 $(R\to S_i)_{i\in I}$，典范映射
\[
    X(R)\longrightarrow
    \operatorname{Eq}\!\left(
      \prod_{i\in I}X(S_i)\rightrightarrows
      \prod_{i,j\in I}X(S_i\otimes_R S_j)\right)
\]
都是双射。
{{< /lemma >}}

{{< proof >}}
先看由有限族 $(R\to S_i)_{i\in I}$ 生成的筛。给定等化子中的相容解族 $(x_i)$：若 $R\to T$ 经 $S_i$ 分解，就把 $x_i$ 送到 $X(T)$；若它还经 $S_j$ 分解（包括 $i=j$），两条分解共同给出环同态 $S_i\otimes_R S_j\to T$，相容性保证所得结果一致。这就把生成筛上的自然变换等同于上述等化子，必要性随之成立。

反过来若等化子条件对所有有限 $\tau$-覆盖族成立，取任意包含上述生成筛的更大覆盖筛 $\mathcal U$。先在生成族上黏出唯一的整体解 $x\in X(R)$；对 $\mathcal U$ 中任一 $a\colon R\to T$，将 $X(a)(x)$ 与给定解 $x_a$ 一起限制到基变换覆盖族 $(T\to T\otimes_R S_i)_{i\in I}$ 上比较。每条复合 $R\to T\to T\otimes_R S_i$ 都经过 $S_i$ 分解而落回生成筛，故两者在每片上的像一致，再由等化子条件的单射性推知 $X(a)(x)=x_a$。
{{< /proof >}}

要是我们只记住方程有没有解，而不记住有哪些解呢？在 $\mathbb R$-代数上令 $P(S)$ 在 $z^2+1=0$ 有解时为单点集 $\{\ast\}$，无解时为空集 $\varnothing$。这也是一个方程函子，但在忠实平坦覆盖 $\mathbb R\hookrightarrow\mathbb C$ 上，$P(\mathbb C)$ 的唯一元素在自交上的两个像自动相等，$P(\mathbb R)$ 却是空的：把解集 $\{i,-i\}$ 坍缩成单点抹去了 {{< thmref "ex-conjugation" >}} 中区分 $i$ 与 $-i$ 的信息，这个函子不满足 fpqc 下降。

为证明仿射概形（以及下一节的模）满足 fpqc 下降，先建立忠实平坦基变换的基本正合列。

{{< lemma id="lem-ff-exact" title="忠实平坦基变换的正合序列" >}}
若环同态 $R\to S$ 忠实平坦，则对任意 $R$-模 $M$，序列
\[
    0\longrightarrow M\xrightarrow{\;\iota\;}M\otimes_R S
      \xrightarrow{\;d\;}M\otimes_R S\otimes_R S
\]
正合，其中 $\iota(m)=m\otimes 1$，$d(m\otimes s)=m\otimes s\otimes 1-m\otimes 1\otimes s$。
{{< /lemma >}}

{{< proof >}}
由忠实平坦性，只需在右端再张量一次 $S$ 后检验正合性。此时 $\iota\otimes\mathrm{id}_S$ 拥有左逆 $m\otimes s\otimes t\mapsto m\otimes st$（把最后两个因子相乘），故为单射。若 $\sum_i m_i\otimes s_i\otimes t_i\in\ker(d\otimes\mathrm{id}_S)$，则有
\[
    \sum_i m_i\otimes s_i\otimes 1\otimes t_i
      =\sum_i m_i\otimes 1\otimes s_i\otimes t_i.
\]
对两边同样将最后两个因子相乘，即得
\[
    \sum_i m_i\otimes s_i\otimes t_i
      =\sum_i m_i\otimes 1\otimes s_it_i
      =(\iota\otimes\mathrm{id}_S)\!\left(\sum_i m_i\otimes s_it_i\right),
\]
正好落在 $\iota\otimes\mathrm{id}_S$ 的像中。
{{< /proof >}}

{{< proposition id="prop-affine-descent" title="仿射概形的下降" >}}
每个仿射概形 $\Spec A$ 都是 fpqc 叠，从而也是 Zariski 叠。
{{< /proposition >}}

{{< proof >}}
由 {{< thmref "lem-cover-to-sieve" >}}，只需检验有限 fpqc 覆盖族 $(R\to S_i)_{i\in I}$。对单个忠实平坦同态 $R\to S$，将 {{< thmref "lem-ff-exact" >}} 应用于 $M=R$ 即知 $R\to S\rightrightarrows S\otimes_R S$ 是环范畴中的等化子；$\Hom_{\mathsf{CAlg}_k}(A,-)$ 保持极限，从而给出所需的集合等化子。对一般有限族，令 $S=\prod_{i\in I}S_i$，则 $R\to S$ 忠实平坦；利用典范同构
\[
    \Hom_{\mathsf{CAlg}_k}\!\left(A,\prod_i S_i\right)
      \simeq\prod_i\Hom_{\mathsf{CAlg}_k}(A,S_i),\qquad
    S\otimes_R S\simeq\prod_{i,j}(S_i\otimes_R S_j),
\]
便化归到单个忠实平坦同态的情形。空覆盖对应的零环由 $\Hom_{\mathsf{CAlg}_k}(A,0)=\{\ast\}$ 自动成立。
{{< /proof >}}

要把有限覆盖族 $(R\to S_i)$ 归结为单个忠实平坦同态 $R\to S=\prod_i S_i$，需要方程函子把环的有限乘积送到集合的有限乘积。这对可表函子 $\Spec A$ 自动成立；对一般的方程函子并不当然成立，不过一旦 $X$ 满足 Zariski 下降便随之成立。

## 模的下降与交叠上的同构 {#module-descent}

把方程的解换成模，等化子该怎么升级？固定忠实平坦同态 $R\to S$，记自交环 $B=S\otimes_R S$ 与两个自然同态 $p_1,p_2\colon S\rightrightarrows B$。给定一个 $S$-模 $N$，如果 $N=M\otimes_R S$ 来自某个 $R$-模，那么它在自交上的两个拉回 $p_1^\ast N=N\otimes_{S,p_1}B$ 与 $p_2^\ast N=N\otimes_{S,p_2}B$ 都典范地同构于 $M\otimes_R B$。要从 $N$ 往回恢复 $M$，我们得把这两个拉回之间的同构显式给出来。

{{< definition id="def-descent-datum" title="模的下降数据" >}}
设 $R\to S$ 为环同态，记 $B=S\otimes_R S$、$C=S\otimes_R S\otimes_R S$，令 $p_{ij}\colon B\to C$（$1\leq i\lt j\leq 3$）把 $B$ 的两个因子映入 $C$ 的第 $i,j$ 位并在空位补 $1$。$S/R$ 上的一份**下降数据**（descent datum）由一个 $S$-模 $N$ 和一个 $B$-线性同构
\[
    \alpha\colon N\otimes_{S,p_1}B
      \xrightarrow{\;\sim\;}N\otimes_{S,p_2}B
\]
组成，且在三重交 $C$ 上满足**余循环条件**（cocycle condition）
\[
    p_{23}^\ast\alpha\circ p_{12}^\ast\alpha=p_{13}^\ast\alpha.
\]
下降数据之间的态射是与下降同构相容的 $S$-线性映射，所构成的范畴记为 $\operatorname{Desc}(S/R)$。
{{< /definition >}}

集合里两个元素只要相等，就不存在“怎么等同”的选择；两个同构的模之间却往往有许多同构可选，因此在三重交上必须要求“从第一份经由第二份转至第三份”与“直接从第一份转至第三份”给出同一个同构。$\operatorname{Desc}(S/R)$ 正是沿 $R\to S$ 的 Čech 脉 $\Spec(S^{\otimes_R(\bullet+1)})$ 取的 2-极限 $\lim_{[n]\in\mathbb{\Delta}}\mathsf{Mod}_{S^{\otimes_R(n+1)}}$，这与此前沿 $B_\bullet G$ 取极限出自同一机制；因为 $\mathsf{Mod}_R$ 是 1-范畴，这个 2-极限在 $n=2$ 处自然截断。

{{< theorem id="thm-module-descent" title="模的忠实平坦下降" >}}
若 $R\to S$ 忠实平坦，则纯量扩张连同典范下降同构给出范畴等价
\[
    \mathsf{Mod}_R\xrightarrow{\;\sim\;}\operatorname{Desc}(S/R).
\]
其准逆函子将 $(N,\alpha)$ 送到 $R$-模
\[
    M=\{n\in N\mid \alpha(n\otimes 1)=n\otimes 1\},
\]
其中左端的 $n\otimes 1$ 取在 $p_1^\ast N$ 中，右端的取在 $p_2^\ast N$ 中。
{{< /theorem >}}

这个不动子模公式与[叠与局部求解](#stacks)中的等化子出自同一思路：仍然把同一个元素以两种方式送到自交上，只是先用 $\alpha$ 把两个像放进同一个模里，再问它们是否相等。[^descent]

{{< proof >}}
若一开始就有 $N=M_0\otimes_R S$ 并配备典范下降同构，则满足 $\alpha(n\otimes 1)=n\otimes 1$ 的元素恰好构成 {{< thmref "lem-ff-exact" >}} 中映射 $d$ 的核，因而自然恢复 $M_0$。

反过来给定下降数据 $(N,\alpha)$。通过 $n\otimes(s\otimes t)\mapsto tn\otimes s$ 将 $p_2^\ast N$ 等同于 $N\otimes_R S$（此时 $s\otimes 1\in B$ 对应右端乘以 $1\otimes s$），并定义 $R$-线性映射
\[
    \delta(n)=\alpha(n\otimes 1),\qquad \iota(n)=n\otimes 1.
\]
于是 $M=\ker(\delta-\iota)$，且由 $\alpha$ 的 $B$-线性直接得到 $\delta(sn)=(1\otimes s)\delta(n)$。将余循环等式沿乘法同态 $C\to S$ 拉回，所得自同构满足平方等于自身；既然 $\alpha$ 可逆，这个自同构只能是 $\mathrm{id}_N$，写成公式即 $\mu\circ\delta=\mathrm{id}_N$，其中 $\mu\colon N\otimes_R S\to N$ 由 $\mu(n\otimes s)=sn$ 给出。

接下来写 $\delta(n)=\sum_j n_j\otimes s_j$。在三重交上（记第三因子嵌入 $q_3\colon S\to C,\ s\mapsto 1\otimes 1\otimes s$，并经 $n\otimes(a\otimes b\otimes c)\mapsto cn\otimes b\otimes a$ 将 $q_3^\ast N$ 等同于 $N\otimes_R S\otimes_R S$），将 $n$ 先经由第二份转至第三份给出 $\sum_j\delta(n_j)\otimes s_j$，直接从第一份转至第三份则给出 $\sum_j n_j\otimes 1\otimes s_j$，于是余循环条件化为
\[
    (\delta\otimes\mathrm{id}_S)\circ\delta
      =(\iota\otimes\mathrm{id}_S)\circ\delta.
\]
由 $R\to S$ 的平坦性，右张量 $S$ 保持左正合列 $0\to M\to N\xrightarrow{\delta-\iota}N\otimes_R S$ 的核，从而 $\delta(n)\in M\otimes_R S$。

将 $\mu$ 限制到 $M\otimes_R S$，得到 $S$-线性映射 $M\otimes_R S\to N$（$m\otimes s\mapsto sm$）。它与 $\delta$ 的两个复合满足 $\mu\circ\delta=\mathrm{id}_N$ 与 $\delta(sm)=(1\otimes s)\delta(m)=m\otimes s$，表明两者互为 $S$-线性逆映射，且将 $M\otimes_R S$ 的典范下降数据送到 $\alpha$。下降数据的态射保持 $\ker(\delta-\iota)$，于是 $M\otimes_R S\xrightarrow{\sim}N$ 自然同构，纯量扩张与核构造互为准逆等价。
{{< /proof >}}

对有限 fpqc 覆盖族 $(R\to S_i)_{i\in I}$，一份下降数据由各块上的 $S_i$-模 $N_i$、二重交 $S_i\otimes_R S_j$ 上的同构 $\alpha_{ij}$ 以及三重交 $S_i\otimes_R S_j\otimes_R S_\ell$ 上的余循环条件组成。令 $S=\prod_i S_i$，由 $\mathsf{Mod}_S\simeq\prod_i\mathsf{Mod}_{S_i}$ 与 $S\otimes_R S\simeq\prod_{i,j}(S_i\otimes_R S_j)$，这些数据正好合成单个忠实平坦同态 $R\to S$ 上的一份下降数据 $(N,\alpha)$。

{{< corollary id="cor-sieve" title="覆盖筛上的拟凝聚模" >}}
对任意 $R\in\mathsf{CAlg}_k$ 和任意 fpqc 覆盖筛 $\mathcal U\hookrightarrow\Spec R$，限制给出范畴等价
\[
    \mathsf{Mod}_R\xrightarrow{\;\sim\;}\mathsf{QCoh}(\mathcal U)
      \simeq\lim_{(S,u)\in\operatorname{El}(\mathcal U)}\mathsf{Mod}_S.
\]
该等价对任意 Zariski 覆盖筛同样成立。
{{< /corollary >}}

{{< proof >}}
在 $\mathcal U$ 中选取一个有限 fpqc 覆盖族 $(R\to S_i)_{i\in I}$，并简记 $M_{(T,u)}$ 为 $M_T$。给定 $M\in\mathsf{QCoh}(\mathcal U)$，令 $N_i=M_{S_i}$；在每个交叠 $S_i\otimes_R S_j$ 上，由 $M$ 的拟凝聚性得到的同构 $N_i\otimes_{S_i}(S_i\otimes_R S_j)\xrightarrow{\sim}M_{S_i\otimes_R S_j}\xleftarrow{\sim}N_j\otimes_{S_j}(S_i\otimes_R S_j)$ 构成下降数据，余循环条件来自比较映射与复合的相容性。对 $S=\prod_i S_i$ 应用 {{< thmref "thm-module-descent" >}}，即恢复出一个 $R$-模 $M_0$ 连同相容同构 $M_0\otimes_R S_i\xrightarrow{\sim}N_i$。

对筛中任一 $u\colon R\to T$，$M_0\otimes_R T$ 与 $M_T$ 在基变换覆盖族 $(T\to T\otimes_R S_i)_{i\in I}$ 上经由 $M_{T\otimes_R S_i}$ 典范同构；由 {{< thmref "thm-module-descent" >}} 中态射的下降，它们唯一地降为同构 $M_0\otimes_R T\xrightarrow{\sim}M_T$。对筛中任意态射 $T\to T'$，拉回到覆盖 $(T'\to T'\otimes_R S_i)$ 上比较并利用态射下降的唯一性，即知这族同构自然相容；同样论证用于模同态即得限制函子全忠实。
{{< /proof >}}

也就是说对任意方程函子 $X$ 和点 $x\in X(R)$，算 $M_x$ 时都能先退到 $\Spec R$ 的一个 Zariski 或 fpqc 覆盖上，再由局部模及其下降数据黏回来。这靠的是模本身的下降，与 $X$ 自己是不是叠是两码事。

## 射影直线上的线丛 {#projective-line}

### 商线与两张仿射图 {#quotient-lines}

在域上，{{< wiki "projective-line" "射影直线" >}}的点常写成一对齐次坐标；在一般交换环 $R$ 上，坐标所在的那条“线”未必有整体基，往往只是可逆模。[^projective]

{{< definition id="def-p1" title="射影直线的点函子" >}}
射影直线 $\mathbb P^1_k\in\mathsf{PStk}_k$ 的一个 $R$-点定义为二元组 $(L,q)$ 的同构类 $[L,q]$，其中 $L$ 是可逆 $R$-模（即局部秩为 $1$ 的有限生成投射 $R$-模），$q\colon R^2\twoheadrightarrow L$ 是满的 $R$-模同态。同构 $\lambda\colon L\xrightarrow{\sim}L'$ 须满足 $\lambda\circ q=q'$（因 $q$ 满射，此类同构若存在便唯一）。沿环同态 $R\to S$ 的基变换将 $[L,q]$ 送到 $[L\otimes_R S,q\otimes_R S]$。
{{< /definition >}}

记 $s_0=q(1,0)$ 与 $s_1=q(0,1)$，它们充当广义的齐次坐标 $[s_0:s_1]$。当 $s_0$ 生成 $L$ 时，它就是可逆模 $L$ 的基，可唯一地写出 $s_1=t s_0$；反过来每个 $t\in R$ 也给出以 $1,t$ 为坐标的{{< wiki "quotient-line" "商线" >}}。对称地考虑 $s_1$ 生成 $L$ 的情形，便得到两张标准仿射图
\[
    U_0=\Spec k[t],\qquad U_\infty=\Spec k[u],
\]
其中在 $U_\infty$ 上有 $s_0=u s_1$。在交集 $U_0\cap U_\infty$ 上两者都是基，故 $u=t^{-1}$，交集就是 $\Spec k[t,t^{-1}]$。

一个 $R$-点未必落在其中任何一张图里。例如取 $R=\mathbb Z$ 与商映射 $\mathbb Z^2\twoheadrightarrow\mathbb Z$，$(a,b)\mapsto 2a+3b$：$2$ 与 $3$ 共同生成 $\mathbb Z$，但各自都不能作基，这正好又碰上了前文 $\Spec\mathbb Z$ 上的覆盖 $D(2),D(3)$。但两张仿射图仍然完全决定了 $\mathbb P^1_k$ 上的拟凝聚模。

{{< proposition id="ex-charts" title="两张标准仿射图上的拟凝聚模" >}}
记 $D=k[t,t^{-1}]$，并通过 $u\mapsto t^{-1}$ 视其为 $k[u]$-代数。将拟凝聚模限制到 $U_0,U_\infty$ 及 $U_0\cap U_\infty$ 给出范畴等价：$\mathsf{QCoh}(\mathbb P^1_k)$ 等价于三元组 $(N_0,N_\infty,\beta)$ 构成的范畴，其中 $N_0$ 是 $k[t]$-模，$N_\infty$ 是 $k[u]$-模，
\[
    \beta\colon N_0\otimes_{k[t]}D
      \xrightarrow{\;\sim\;}N_\infty\otimes_{k[u]}D
\]
是 $D$-线性同构，态射是与 $\beta$ 相容的模同态对。
{{< /proposition >}}

{{< proof >}}
记子函子并集 $U=U_0\cup U_\infty\hookrightarrow\mathbb P^1_k$。在 $\mathsf{PStk}_k$ 中余极限逐点计算，故 $U\simeq U_0\sqcup_{U_0\cap U_\infty}U_\infty$ 是推出；因交集包含 $U_0\cap U_\infty\hookrightarrow U_0,U_\infty$ 逐点为单射，该推出在 $\mathsf{PStk}_k^{\mathrm{gpd}}$ 中亦为 2-推出。由 {{< thmref "lem-qcoh-colimit" >}} 与 {{< thmref "prop-affine-module" >}}，$\mathsf{QCoh}(U)$ 正等价于 2-拉回 $\mathsf{Mod}_{k[t]}\times_{\mathsf{Mod}_D}\mathsf{Mod}_{k[u]}$，即上述三元组 $(N_0,N_\infty,\beta)$ 构成的范畴。

因此只需说明限制函子 $\mathsf{QCoh}(\mathbb P^1_k)\to\mathsf{QCoh}(U)$ 是范畴等价。对任意 $R$-点 $x=[L,q]$，先取 $\Spec R$ 的有限基本开覆盖使 $L$ 在每片上自由；在每片局部化环上，$s_0,s_1$ 经所选基化为生成单位理想的一对元素，再对其分别局部化并清去分母，便细化出有限基本开覆盖，使每片上 $s_0$ 或 $s_1$ 成为基。这表明拉回筛 $\mathcal U_x=x^{-1}(U)\hookrightarrow\Spec R$ 是 Zariski 覆盖筛。由 {{< thmref "cor-sieve" >}}，任何 $U$ 上的拟凝聚模沿 $\mathcal U_x$ 拉回后都唯一地延拓为 $R$-模 $M_x$，且态射下降的唯一性保证这一延拓与基变换及态射相容，从而给出准逆等价。
{{< /proof >}}

从几何上看，$\mathbb P^1_k$ 是预叠并集 $U_0\cup U_\infty$ 的 Zariski 层化；{{< thmref "ex-charts" >}} 说明，由于模满足 Zariski 下降，$\mathsf{QCoh}$ 看不出层化前后的差别。

### 扭曲层与整体截面 {#twisting-sheaves}

在每个点 $x=[L,q]$ 上取典范代表元 $L=R^2/\ker q$，便定义了扭曲层 $\mathcal O(1)$。对任意整数 $n\in\mathbb Z$，令
\[
    \mathcal O(n)_x\coloneqq L^{\otimes n},
\]
约定 $L^{\otimes 0}=R$，当 $n\lt 0$ 时取 $(L^\vee)^{\otimes(-n)}$（自然同构于 $\Hom_R(L^{\otimes(-n)},R)$）。因为 $L$ 可逆，张量幂与对偶都与基变换典范交换，给出相容同构 $L^{\otimes n}\otimes_R S\simeq(L\otimes_R S)^{\otimes n}$，从而 $\mathcal O(n)$ 是拟凝聚模。

现在用 {{< thmref "ex-charts" >}} 写出 $\mathcal O(n)$ 在两张标准图上的黏合数据。在 $U_0=\Spec k[t]$ 与 $U_\infty=\Spec k[u]$ 上分别取 $s_0,s_1$ 的 $n$ 次张量幂 $e_0,e_\infty$ 为基（$n\lt 0$ 时取对偶基的 $(-n)$ 次张量幂），于是 $N_0=k[t]e_0$、$N_\infty=k[u]e_\infty$。在交集 $U_0\cap U_\infty$ 上，$s_1=t s_0$（同时 $s_1^\vee=t^{-1}s_0^\vee$），因此无论 $n$ 正负恒有 $e_\infty=t^n e_0$。把第一张图的基 $e_0$ 写成第二张图基 $e_\infty$ 的倍数，指数变号，得到黏合同构
\[
    \beta_n\colon D e_0\xrightarrow{\;\sim\;}D e_\infty,
    \qquad e_0\longmapsto t^{-n}e_\infty.
\]

按 {{< thmref "ex-charts" >}}，一个整体截面 $\mathcal O_{\mathbb P^1_k}\to\mathcal O(n)$ 由一对局部截面 $a(t)e_0\in k[t]e_0$ 与 $b(u)e_\infty\in k[u]e_\infty$ 组成，它们在交集上满足 $\beta_n(a(t)e_0)=b(t^{-1})e_\infty$。代入 $\beta_n(e_0)=t^{-n}e_\infty$ 并比较系数，两端同乘 $t^n$（即统一换回第一张图的基 $e_0$ 表示），化为 Laurent 多项式等式
\[
    a(t)=t^n b(t^{-1})\in D=k[t,t^{-1}].
\]
等式左边只出现非负次幂，右边只出现次数不超过 $n$ 的幂。两边都能写出的幂次有哪些？

{{< equations-figure "powers" >}}

每个公共幂次 $t^j$（$0\leq j\leq n$）对应一对相容局部截面 $(t^j e_0,u^{n-j}e_\infty)$，于是得到：

{{< proposition id="prop-p1-sections" title="扭曲层的整体截面" >}}
对任意含幺交换环 $k$ 与任意整数 $n\in\mathbb Z$，
\[
    \Gamma(\mathbb P^1_k,\mathcal O(n))\simeq
    \begin{cases}
      k^{n+1}, & n\geq 0,\\
      0, & n\lt 0.
    \end{cases}
\]
{{< /proposition >}}

在图中取 $n=-2$ 时，两张图上的局部截面没有公共幂次，而它们的差 $a(t)-t^{-2}b(t^{-1})$ 也恰好漏掉了单项式 $t^{-1}$。若转而追问交集 $U_0\cap U_\infty$ 上哪些截面不能写成两张图局部截面之差，就自然接到了[《作为层化的层上同调》](/zh/notes/sheaf-cohomology-as-sheafification/)开篇所讨论的 $H^1(\mathbb P^1_k,\mathcal O(-2))$。[^sections]

[^curve]: 补上 $O$ 得到椭圆曲线 $E$。它的 [Mordell–Weil 群](https://www.lmfdb.org/EllipticCurve/Q/32/a/3)为 $E(\mathbb Q)\simeq(\mathbb Z/2)^2$，去掉 $O$ 就剩下图中三个点。复点的图可取 $E(\mathbb C)\simeq\mathbb C/(\mathbb Z+i\mathbb Z)$，让复共轭对应于 $z\mapsto\bar z$；不动点满足 $2\operatorname{Im}z\in\mathbb Z$，给出两条圆。为把 $O$ 放在方形内部，图中平移了基本域。另见[《函子式代数几何》序言图（序.1）](/papers/notes/AG-zh.pdf#page=6)。

[^size]: 严格来说，下文默认固定一个 Grothendieck 宇宙，所讨论的交换环与模均取自该宇宙，在构造大范畴（如全体 $R$-模的群胚）时再转向更大的宇宙。

[^variance]: 这里沿用[《函子式代数几何》定义 1.5.1](/papers/notes/AG-zh.pdf#page=34) 的约定。环同态与仿射点的方向见[第 1.8.4 节](/papers/notes/AG-zh.pdf#page=47)。

[^limit]: 参见[《函子式代数几何》定义 4.1.10](/papers/notes/AG-zh.pdf#page=149)。

[^bg-prestack]: 此处的 $BG$ 是常值群胚值预叠，而非参数化一般 $G$-主丛的分类叠（分类叠是它的 Zariski 或 fpqc 叠化）。不过由后文的模下降理论可知，叠化并不改变拟凝聚模范畴 $\mathsf{QCoh}$。

[^fpqc]: 参见 Stacks Project [引理 34.9.2](https://stacks.math.columbia.edu/tag/03L7) 和[引理 7.48.1](https://stacks.math.columbia.edu/tag/00ZC)。

[^descent]: 单个忠实平坦同态见 Stacks Project [命题 35.3.9](https://stacks.math.columbia.edu/tag/023N)，一般 fpqc 覆盖见[命题 35.5.2](https://stacks.math.columbia.edu/tag/023T)。

[^projective]: 参见 Stacks Project [引理 27.13.1](https://stacks.math.columbia.edu/tag/01NE) 和[《函子式代数几何》注 4.6.2](/papers/notes/AG-zh.pdf#page=165)。

[^sections]: 任意底环上射影空间的扭曲层上同调见 Stacks Project [引理 30.8.1](https://stacks.math.columbia.edu/tag/01XT)。

---
title: "从方程的解到拟凝聚模"
slug: from-equations-to-quasi-coherent-modules
date: 2026-12-15
lastmod: 2026-12-15
isCJKLanguage: true
math: true
draft: false
description: "把局部解黏起来，只须检查它们在交上相等。换成模，为什么还要看三重交？从一条平面曲线出发，看看群表示和射影直线上的线丛。"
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

同一个多项式方程可以在不同的环里求解。我们来看方程
\[
    y^2=x^3-x.
\]
它在有理数里只有三个解 $(-1,0),(0,0),(1,0)$。换成实数，就能画出一条曲线。再换成复数，刚才画的那条实曲线跑到哪里去了？

{{< equations-figure "points" >}}

把复点一栏的正方形按箭头方向黏合对边，得到一个环面。去掉无穷远点 $O$，剩下的就是这条仿射曲线的复点空间。两条蓝线是实点的像。上面那条首尾相接，下面那条少了 $O$，对应实曲线的无界分支。这里借用了通常的拓扑来画图。[^curve]

现在只看解组成的集合。对任意交换环 $R$，记
\[
    X(R)=\{(a,b)\in R^2\mid b^2=a^3-a\}.
\]
解集之间的两个箭头来自包含映射 $\mathbb Q\hookrightarrow\mathbb R\hookrightarrow\mathbb C$。更一般地，给定环同态 $\varphi\colon R\to S$，对等式 $b^2=a^3-a$ 两边作用 $\varphi$，就知道
\[
    X(\varphi)\colon X(R)\longrightarrow X(S),
    \qquad (a,b)\longmapsto(\varphi(a),\varphi(b)).
\]
逐坐标作用保持恒等映射和复合。把所有的解和它们之间的这些映射放在一起，就是一个函子 $X\colon\mathsf{CAlg}\to\mathsf{Set}$。

反过来呢？比如我们在 $\mathbb C$ 里求出了一个解，怎么知道它来自 $\mathbb R$？这个例子很容易，看看复共轭有没有改变它就行了。可一个一般的环同态 $R\to S$ 未必有这样方便的共轭可用。我们该比较什么？

## 仿射概形 {#affine-schemes}

### 方程函子与解函子 {#equation-functors}

先固定一个系数环 $k$。以下的环都是含幺交换环，同态保持单位元。我们在 $k$-代数里求解，所用的同态都与给定的 $k$-代数结构相容。

{{< definition id="def-equation" title="方程函子" >}}
我们把一个函子
\[
    X\colon\mathsf{CAlg}_k\longrightarrow\mathsf{Set}
\]
叫作一个 **$k$-系数方程函子**（equation functor over $k$）。$X(R)$ 的元素叫作 $X$ 的 **$R$-点**。方程函子之间的态射是自然变换，所得范畴记为 $\mathsf{PStk}_k$。当 $k=\mathbb Z$ 时，我们省去系数环。
{{< /definition >}}

说“方程”，是想保留求解的直观。定义里只要求给出各个 $X(R)$，以及解随环同态变化的方式。哪些这样的函子真能写成多项式方程组呢？

先只给变量，不加关系。取一族变量 $(x_i)_{i\in I}$，每个都能在 $R$ 里任意取值。这样就得到了 $k$ 上的仿射 $I$-空间
\[
    \mathbb A_k^I(R)=R^I.
\]
当 $I=\{1,\ldots,n\}$ 时写作 $\mathbb A_k^n$。记 $P=k[x_i\mid i\in I]$。给变量赋值，恰好就是给一个 $k$-代数同态 $P\to R$。因此多项式环的泛性质给出自然同构
\[
    \mathbb A_k^I\simeq\Hom_{\mathsf{CAlg}_k}(P,-).
\]

现在加上方程 $f_j=0$，其中 $\Sigma=(f_j)_{j\in J}$ 是 $P$ 中的一族多项式。$I,J$ 都可以是无限集，每个多项式仍然只涉及有限多个变量和有限多项。

{{< definition id="def-solutions" title="多项式方程组的解函子" >}}
$\Sigma$ 的**解函子**（solution functor）在 $R$ 上取值为
\[
    \mathsf{Sol}_\Sigma(R)
       =\{a\in R^I\mid \forall j\in J,\ f_j(a)=0\}.
\]
环同态逐坐标作用。
{{< /definition >}}

把 $a$ 代入各个 $f_j$，得到自然变换 $f_\Sigma\colon\mathbb A_k^I\to\mathbb A_k^J$。所有方程同时成立，恰好是说 $f_\Sigma(a)$ 落在原点。所以有拉回方块
\[
    \begin{CD}
    \mathsf{Sol}_\Sigma @>>> \mathbb A_k^I\\
    @VVV @VV{f_\Sigma}V\\
    \ast @>{0}>> \mathbb A_k^J .
    \end{CD}
\]
这里 $\ast$ 是单点函子。换到环的一边看，一个赋值同态 $P\to R$ 把每个 $f_j$ 送到零，当且仅当它经过商环 $k[\Sigma]=P/(f_j\mid j\in J)$ 分解。这样的分解一旦存在就唯一，所以
\[
    \mathsf{Sol}_\Sigma\simeq
    \Hom_{\mathsf{CAlg}_k}(k[\Sigma],-).
\]

### 可表性与仿射概形 {#representability}

开头那条曲线有一个很特别的解。令 $A=\mathbb Z[x,y]/(y^2-x^3+x)$，那么 $(\bar x,\bar y)$ 本身就是一个 $A$ 中的解。给定任何环 $R$ 里的解 $(a,b)$，都有唯一的同态 $A\to R$ 把 $(\bar x,\bar y)$ 送到它。我们说 $(\bar x,\bar y)$ 是一个**泛解**（universal solution）。

{{< definition id="def-affine" title="仿射概形" >}}
可表的 $k$-系数方程函子称为 $k$ 上的**仿射概形**（affine scheme）。对一个 $k$-代数 $A$，记
\[
    \Spec A=\Hom_{\mathsf{CAlg}_k}(A,-).
\]
仿射概形组成的全子范畴记为 $\mathsf{Aff}_k$。
{{< /definition >}}

于是 $\mathsf{Sol}_\Sigma\simeq\Spec k[\Sigma]$，特别地 $\mathbb A_k^I\simeq\Spec P$。反过来，给任意 $k$-代数选一族生成元，再把它们之间的关系写成多项式方程，就得到了一个这样的表示。允许任意多个变量和方程以后，仿射概形恰好就是多项式方程组的解函子。

给出一个从 $\Spec A$ 到 $\Spec B$ 的自然变换，只要说清楚它把泛解 $\mathrm{id}_A$ 送到哪里。它的像是 $\Spec B$ 的一个 $A$-点，也就是一个同态 $B\to A$。由 Yoneda 引理，
\[
    \Hom_{\mathsf{PStk}_k}(\Spec A,\Spec B)
      \simeq\Hom_{\mathsf{CAlg}_k}(B,A).
\]
每个 $A\to R$ 都被送到复合 $B\to A\to R$。箭头就这样反了过来，给出等价 $\mathsf{CAlg}_k^{\mathrm{op}}\simeq\mathsf{Aff}_k$。所以方程函子也是 $\mathsf{Aff}_k$ 上的集合值预层。记号 $\mathsf{PStk}_k$ 表示我们把它们看成集合值的预叠（prestack）。

### 仿射概形与 Yoneda 稠密性 {#density}

一般的方程函子 $X$ 未必有一个泛解。我们还可以把它的每个解都用上。由 Yoneda 引理，
\[
    X(R)\simeq\Hom_{\mathsf{PStk}_k}(\Spec R,X).
\]
点 $x$ 对应的态射 $\widetilde x$ 把每个 $a\colon R\to T$ 送到 $X(a)(x)$。若 $\varphi\colon R\to S$ 把 $x$ 送到 $y$，则
\[
    \widetilde y=\widetilde x\circ\Spec(\varphi).
\]

{{< definition id="def-elements" title="元素范畴" >}}
对函子 $F\colon\mathcal C\to\mathsf{Set}$，**元素范畴**（category of elements）$\operatorname{El}(F)$ 的对象是 $(c,x)$，其中 $x\in F(c)$。从 $(c,x)$ 到 $(d,y)$ 的态射是满足 $F(f)(x)=y$ 的箭头 $f\colon c\to d$。恒等态射和复合沿用 $\mathcal C$ 中的定义。这就是集合值函子的 Grothendieck 构造。
{{< /definition >}}

这里 $\operatorname{El}(X)$ 的箭头跟着环同态走。换到仿射概形的一侧，方向就要反一次。[^variance]

{{< theorem id="thm-density" title="Yoneda 嵌入的稠密性" >}}
所有 $\widetilde x\colon\Spec R\to X$ 一起给出自然同构
\[
    \operatorname*{colim}_{(R,x)\in\operatorname{El}(X)^{\mathrm{op}}}
        \Spec R\xrightarrow{\sim}X.
\]
余极限在方程函子范畴中取。
{{< /theorem >}}

{{< proof >}}
在测试环 $T$ 上，左边的元素可以用一对数据 $(x,a\colon R\to T)$ 表示。它在右边的像为 $z=X(a)(x)$。同态 $a$ 本身就是从 $(R,x)$ 到 $(T,z)$ 的态射，因而在余极限里，$(x,a)$ 与 $(z,\mathrm{id}_T)$ 代表同一个元素。所以 $z\mapsto[(z,\mathrm{id}_T)]$ 给出逆映射。
{{< /proof >}}

在这个余极限里，每个点都带着一个环 $R$。既然在 $\Spec R$ 上可以做线性代数，我们能不能把这些线性代数也放在一起？至于开头那个从 $S$ 中的解找回 $R$ 中的解的问题，我们在[局部求解](#stacks)时再回来看。

## 方程函子上的拟凝聚模 {#quasi-coherent-modules}

在概形上有一个拟凝聚层 $M$，给定一点 $x\colon\Spec R\to X$，拉回 $x^\ast M$ 就给出一个 $R$-模 $M_x$。若 $x$ 沿着 $R\to S$ 变成了 $y$，那么 $M_y$ 应当是 $M_x\otimes_R S$。对一般的方程函子，我们索性从这些数据出发。

### 半线性映射与基变换 {#base-change}

{{< definition id="def-module" title="方程函子上的模" >}}
$X$ 上的一个**模** $M$ 为每个 $(R,x)\in\operatorname{El}(X)$ 指定一个 $R$-模 $M_x$，并为每个态射 $\varphi\colon(R,x)\to(S,y)$ 指定一个半线性映射（semilinear map），即加法群同态 $M_\varphi\colon M_x\to M_y$，满足
\[
    M_\varphi(rm)=\varphi(r)M_\varphi(m).
\]
要求 $M_{\mathrm{id}}=\mathrm{id}$ 且 $M_{\psi\circ\varphi}=M_\psi\circ M_\varphi$。态射 $\eta\colon M\to N$ 是一族 $R$-线性映射 $\eta_x\colon M_x\to N_x$，满足 $\eta_y M_\varphi=N_\varphi\eta_x$。所得范畴记为 $\mathsf{Mod}(X)$。
{{< /definition >}}

要比较两个模，先把它们放在同一个环上。由半线性，$M_\varphi$ 唯一地延拓为 $S$-线性映射
\[
    \theta_\varphi\colon M_x\otimes_R S\longrightarrow M_y,
    \qquad m\otimes s\longmapsto sM_\varphi(m).
\]

{{< definition id="def-qcoh" title="拟凝聚模" >}}
若对 $\operatorname{El}(X)$ 的每个态射 $\varphi$，比较映射 $\theta_\varphi$ 都是同构，就称 $M$ 为**拟凝聚模**（quasi-coherent module）。这些模组成的全子范畴记为 $\mathsf{QCoh}(X)$。
{{< /definition >}}

沿 $R\to S\to T$ 分两次作基变换，还是直接沿 $R\to T$ 作一次？在典范同构 $(M_x\otimes_R S)\otimes_S T\simeq M_x\otimes_R T$ 下，两个比较映射相同。只要在 $m\otimes1\otimes1$ 上比较，就回到了 $M_{\psi\circ\varphi}=M_\psi M_\varphi$。

{{< proposition id="prop-affine-module" title="仿射概形上的拟凝聚模" >}}
在恒等点 $\mathrm{id}_A\in(\Spec A)(A)$ 上取值给出等价
\[
    \mathsf{QCoh}(\Spec A)\xrightarrow{\sim}\mathsf{Mod}_A.
\]
{{< /proposition >}}

{{< proof >}}
每个 $R$-点 $x$ 都是一个同态 $A\to R$。由拟凝聚性，$M_x\simeq M_{\mathrm{id}_A}\otimes_A R$。反过来，给定 $A$-模 $N$，在 $x$ 上取 $N\otimes_A R$，在 $\varphi\colon R\to S$ 上取 $n\otimes r\mapsto n\otimes\varphi(r)$。这两个构造彼此互逆到自然同构。模同态也由它在 $\mathrm{id}_A$ 上的取值唯一决定。
{{< /proof >}}

对一般的 $X$，把各点上的模和基变换同构合写起来，就得到
\[
    \mathsf{QCoh}(X)\simeq
      \lim_{(R,x)\in\operatorname{El}(X)}\mathsf{Mod}_R.
\]
这里和下文的范畴极限都取 **2-极限**（pseudolimit）。一个对象包括各个 $M_x$，也包括相容的同构 $M_x\otimes_R S\simeq M_y$。沿 $R\to S$ 作纯量扩张，方向正好与环同态一致，所以 {{< thmref "thm-density" >}} 中的 $\mathrm{op}$ 在这里消失了。[^limit]

### 结构模、拉回与截面 {#pullback}

最简单的例子是在每个 $x\in X(R)$ 上都取 $R$ 本身，在每个 $\varphi$ 上就用 $\varphi$。这给出**结构模**（structure module）$\mathcal O_X$。它是拟凝聚的，因为 $R\otimes_R S\simeq S$。乘法和单位元也与环同态相容。两个拟凝聚模的张量积逐点给出
\[
    (M\otimes_{\mathcal O_X}N)_x=M_x\otimes_R N_x.
\]
由于张量积与基变换相容，它仍然拟凝聚，张量单位就是 $\mathcal O_X$。

设 $f\colon Y\to X$。沿 $f$ **拉回**（pullback）一个模，只需在 $y\in Y(R)$ 上取
\[
    (f^\ast M)_y=M_{f_R(y)}.
\]
半线性映射沿用 $M$ 的相应映射。因此拉回保持拟凝聚性，得到 $f^\ast\colon\mathsf{QCoh}(X)\to\mathsf{QCoh}(Y)$。对于 $\Spec B\to\Spec A$，经 {{< thmref "prop-affine-module" >}} 的等价，这个函子就是 $-\otimes_A B$。特别地，沿 $x\colon\Spec R\to X$ 拉回就得到了 $M_x$。

一个**整体截面**（global section）是一个模同态 $\mathcal O_X\to M$。看它在每个点上把 $1$ 送到哪里，便得到一族元素 $m_x\in M_x$，满足 $M_\varphi(m_x)=m_y$。反过来，这样的一族元素也就给出了一个截面。我们把所有整体截面组成的模记为 $\Gamma(X,M)$。

## $BG$ 上的拟凝聚模 {#bg}

我们刚把 $\mathsf{QCoh}(X)$ 写成了各个点上模范畴的极限。要是已经把 $X$ 写成了一个余极限，能不能直接沿这个图表来算？

### 脉的几何实现 {#cech-nerve}

取 $k=\mathbb Z$，记 $\ast=\Spec\mathbb Z$。这一节把集合看成离散群胚，允许预叠取值于群胚。给定一个群 $G$，先用它的乘法和单位元写出单纯对象 $B_\bullet G$。令
\[
    B_nG=G^{\times n},\qquad B_0G=\ast.
\]
这里 $G^{\times n}$ 表示常值预叠，即以集合 $G^{\times n}$ 为指标的 $\ast$ 的不交并。把一个 $n$-单形写成 $(g_1,\ldots,g_n)$。两端的面映射删掉第一项或最后一项，中间的面映射把相邻两项 $g_i,g_{i+1}$ 换成 $g_{i+1}g_i$，退化映射插入单位元。

定义 $BG$ 为这个脉的几何实现
\[
    BG\coloneqq |B_\bullet G|
      =\operatorname*{colim}_{[n]\in\Delta^{\mathrm{op}}}
          G^{\times n}.
\]
逐个测试环在群胚里取这个 2-余极限，得到什么？第 $0$ 次只有一个对象。第 $1$ 次的每个 $g$ 给出它的一个自同构。第 $2$ 次的 $(g,h)$ 有三条边 $g,h,hg$，规定先作 $g$ 再作 $h$ 就是 $hg$。退化边给出恒等态射。这样得到的正是只有一个对象、自同构群为 $G$ 的群胚。

现在看第零项给出的 $\ast\to BG$。两份 $\ast$ 在 $BG$ 上作纤维积，要选一个从那个对象到它自己的同构，所以 $\ast\times_{BG}\ast\simeq G$。取 $n+1$ 份，就要选 $n$ 个首尾相接的同构。忘掉中间一个对象，正好把相邻的同构复合。因此刚才用来定义 $BG$ 的 $B_\bullet G$ 就是 $\ast\to BG$ 的 Čech 脉（Čech nerve）。

### 函子范畴的极限 {#representations}

对群胚值的 $X$，仍然在每个 $x\in X(R)$ 上放一个 $R$-模。现在从 $(R,x)$ 到 $(S,y)$ 的箭头除了环同态 $\varphi\colon R\to S$，还包括一个同构 $X(\varphi)(x)\simeq y$，所以点的自同构也要在模上起作用。相应的基变换同构仍须与复合相容。

按这个定义，$\mathsf{QCoh}$ 是 $R\mapsto\mathsf{Mod}_R$ 沿 $\Spec^{\mathrm{op}}$ 所作的右 Kan 延拓（right Kan extension）。在预叠上，它把余极限送到极限。每一份 $\ast$ 上的模是一个 Abel 群，因而在第 $n$ 次只要给出以 $G^{\times n}$ 为指标的一族 Abel 群。于是
\[
    \mathsf{QCoh}(BG)\simeq
       \lim_{[n]\in\Delta}\Fun(G^{\times n},\mathsf{Ab}).
\]
这个余单纯图表里的函子，都是沿脉中的箭头作预复合得到的。

{{< proof title="为什么可以沿这个余极限计算" >}}
在每个环 $R$ 上，取 $R$-模和模同构组成的群胚 $\mathcal M(R)$。纯量扩张使它成为群胚值预叠。给出 $X$ 上的拟凝聚模，按定义就是给出一个态射 $X\to\mathcal M$。若 $X\simeq\operatorname{colim}_i X_i$，由余极限的泛性质，给出这种态射就等于给出相容的 $X_i\to\mathcal M$。

那么一般的模同态呢？把 $\mathcal M(R)$ 换成以 $R$-模同态为对象、以两条竖边都是同构的交换方块为态射的群胚。同一个论证就给出了所有模同态的相容数据。再对两个可复合的模同态做一遍，复合也保留下来。因此得到的是整个范畴的等价
\[
    \mathsf{QCoh}(X)\simeq\lim_i\mathsf{QCoh}(X_i).
\]
{{< /proof >}}

这个极限还能写成一个函子范畴吗？所有函子范畴的靶都是 $\mathsf{Ab}$，只有源在变。把源取余极限，得到的正是刚才那个单对象群胚，所以
\[
    \lim_{[n]\in\Delta}\Fun(G^{\times n},\mathsf{Ab})
        \simeq\Fun(BG,\mathsf{Ab}).
\]

最后，一个函子 $BG\to\mathsf{Ab}$ 把唯一的对象送到某个 Abel 群 $M$，把每个箭头 $g$ 送到一个自同构 $\rho(g)$。看脉中的一个 $2$-单形 $(g,h)$，它的三条边是 $g,h,hg$。函子保持复合就写成
\[
    \rho(h)\circ\rho(g)=\rho(hg).
\]
保持恒等箭头又给出 $\rho(1)=\mathrm{id}_M$。这就得到了 $G$ 在 $M$ 上的一个表示。自然变换恰好是 $G$-等变同态。

{{< proposition id="prop-bg" title="群胚上的拟凝聚模与表示" >}}
对任意离散群 $G$，有范畴等价
\[
    \begin{gathered}
    \mathsf{QCoh}(BG)\\
      \simeq\lim_{[n]\in\Delta}
         \Fun(G^{\times n},\mathsf{Ab})\\
      \simeq\Fun(BG,\mathsf{Ab})\\
      \simeq\mathsf{Rep}_{\mathbb Z}(G).
    \end{gathered}
\]
这里允许任意 Abel 群作表示的底群。换到 $\Spec k$ 上，同一计算把 $\mathsf{Ab}$ 换成 $\mathsf{Mod}_k$。
{{< /proposition >}}

例如取 $G=C_2=\{1,\sigma\}$，把唯一的对象送到 $\mathbb Z$。由于 $\sigma^2=1$，我们可以令 $\rho(\sigma)=+1$，也可以令 $\rho(\sigma)=-1$。

{{< equations-figure "action" >}}

按 {{< thmref "prop-bg" >}}，结构模对应于带平凡作用的 $\mathbb Z$。一个整体截面就是从这个常值函子到 $M$ 的自然变换。若 $1$ 的像是 $m$，自然性恰好要求对每个 $g\in G$ 都有 $\rho(g)m=m$。所以 $\Gamma(BG,M)\simeq M^G$。平凡表示的整体截面是所有整数。对符号表示，条件变成了 $-m=m$，只剩下零截面。

## 叠与局部求解 {#stacks}

现在回到任意系数环 $k$ 和集合值方程函子 $X$。开头那个从 $S$ 中的解找回 $R$ 中的解的问题还没有回答。用 {{< thmref "thm-density" >}} 描述 $X$ 时，我们用到了所有的点。要把这个图表写出来，我们得先知道每个测试环上的解。可眼下想求的恰好是其中的一个集合 $X(R)$。能不能只选几个 $R\to S_i$，先在 $S_i$ 里求解？

### Zariski 局部化与覆盖筛 {#zariski}

设 $f_1,\ldots,f_n\in R$ 生成单位理想。基本开集 $D(f_i)=\Spec R_{f_i}$ 覆盖 $\Spec R$。先在每个 $R_{f_i}$ 里求出一个解 $x_i$。要是这些解都来自同一个 $x\in X(R)$，那么无论先把 $f_i$ 变成可逆元，还是先把 $f_j$ 变成可逆元，最后得到的解都应该一样。由于
\[
    R_{f_i}\otimes_R R_{f_j}\simeq R_{f_if_j},
\]
我们只须在 $X(R_{f_if_j})$ 里比较 $x_i$ 和 $x_j$ 的像。所有相容的局部解恰好组成下面右端的等化子（equaliser）
\[
    X(R)\longrightarrow
    \operatorname{Eq}\bigl(
    \prod_i X(R_{f_i})\rightrightarrows
    \prod_{i,j}X(R_{f_if_j})\bigr).
\]
两个箭头在 $(i,j)$ 分量分别限制第 $i$ 个解和第 $j$ 个解。沿这个覆盖满足下降（descent），就是说上面的映射是双射。换句话说，每一族相容的局部解都来自唯一的整体解。

为了记录这个覆盖已经能看到哪些测试环，我们把所有经过某个 $R_{f_i}$ 分解的同态 $R\to S$ 收在一起。按局部化的泛性质，这就是说至少有一个 $f_i$ 在 $S$ 中可逆。再把 $S$ 映到任何 $T$，这个条件仍然成立。

{{< definition id="def-sieve" title="筛与 Zariski 拓扑" >}}
$\Spec R$ 上的**筛**（sieve）是一个子函子 $\mathcal U\hookrightarrow\Spec R$。也就是说，它从每个 $\Hom_{\mathsf{CAlg}_k}(R,S)$ 里选出一些同态，并且对后复合封闭。一族同态 $R\to S_i$ 生成的筛由所有经过某个 $S_i$ 分解的同态组成。

包含某个有限基本开覆盖所生成的筛，称为 **Zariski 覆盖筛**。这些覆盖筛规定了 $\mathsf{Aff}_k$ 上的 Zariski 拓扑。
{{< /definition >}}

有限族就够了，因为把 $1$ 写成生成元的线性组合只用到有限多项。我们也允许空覆盖，它只能覆盖 $\Spec 0$。

一个覆盖筛会不会已经包含了所有的同态？看 $\mathbb Z$ 上由 $2,3$ 给出的覆盖。虽然 $3-2=1$，恒等映射 $\mathbb Z\to\mathbb Z$ 却既不经过 $\mathbb Z[1/2]$，也不经过 $\mathbb Z[1/3]$。只知道覆盖筛上的解，的确还有一个把它们拼起来的问题。

### 忠实平坦基变换 {#faithfully-flat}

现在只用一个环同态 $R\to S$。只剩一块了，还要在什么地方比较？把这一块和它自己作纤维积。对应的环是 $S\otimes_R S$，有两个自然同态
\[
    p_1,p_2\colon S\rightrightarrows S\otimes_R S,
    \qquad p_1(s)=s\otimes1,\quad p_2(s)=1\otimes s.
\]
对于来自 $X(R)$ 的解 $x\in X(S)$，一定有 $X(p_1)(x)=X(p_2)(x)$，因为 $p_1,p_2$ 在 $R$ 上相同。局部化时这两个同态本来就一样。换成 $\mathbb R\to\mathbb C$ 呢？

{{< example id="ex-conjugation" title="复共轭与自交" >}}
自交上的函数环可以写成
\[
    \mathbb C\otimes_{\mathbb R}\mathbb C
       \xrightarrow{\sim}\mathbb C\times\mathbb C,
    \qquad z\otimes w\longmapsto(zw,z\bar w).
\]
只要把第二份 $\mathbb C$ 写成 $\mathbb R[T]/(T^2+1)$，再在第一份 $\mathbb C$ 上把 $T$ 分别代成 $i,-i$，就得到了这个同构。于是
\[
    p_1(z)=(z,z),\qquad p_2(z)=(z,\bar z).
\]
对开头的曲线，分别比较两个坐标，就回到了熟悉的复共轭判别。再看方程 $z^2+1=0$。解 $i$ 的两个像是 $(i,i)$ 和 $(i,-i)$。所以 $i$ 不能下降到实数，另一个解 $-i$ 也一样。
{{< /example >}}

反过来，什么条件能让相容的解降下来？即使只解一个没有任何关系的变量，$R\to R_f$ 也未必够用。比如 $\mathbb Z[1/2]$ 里的 $1/2$ 显然通过了自交上的检验。问题就出在 $D(2)$ 没有覆盖整个 $\Spec\mathbb Z$。

{{< definition id="def-fpqc" title="忠实平坦与 fpqc 拓扑" >}}
若纯量扩张（extension of scalars）
\[
    -\otimes_R S\colon\mathsf{Mod}_R\to\mathsf{Mod}_S
\]
正合且忠实，就称 $R\to S$ **忠实平坦**（faithfully flat）。这也就是说，相应的仿射态射平坦且满射。

若一个筛包含某个有限族 $(R\to S_i)_{i\in I}$ 生成的筛，且 $R\to\prod_i S_i$ 忠实平坦，就称它为 **fpqc 覆盖筛**。这些覆盖筛规定了 $\mathsf{Aff}_k$ 上的 fpqc 拓扑。空乘积取零环。
{{< /definition >}}

对有限族，乘积同态忠实平坦等价于每个 $R\to S_i$ 都平坦，且 $\Spec S_i\to\Spec R$ 联合满射。于是每个 Zariski 覆盖也是 fpqc 覆盖。[^fpqc]对于上面的有限覆盖族，下降条件写成
\[
    X(R)\xrightarrow{\sim}
    \operatorname{Eq}\bigl(
      \prod_i X(S_i)\rightrightarrows
      \prod_{i,j}X(S_i\otimes_R S_j)\bigr).
\]
即使只有一块，右边也还留着 $X(S)\rightrightarrows X(S\otimes_R S)$ 这一对箭头。

### $\tau$-叠与“$\tau$-式的方程” {#tau-equations}

设 $\tau$ 是 $\mathsf{Aff}_k$ 上的 Grothendieck 拓扑。给定 $\Spec R$ 上的覆盖筛 $\mathcal U$，一个自然变换 $\mathcal U\to X$ 为筛中的每个同态 $a\colon R\to S$ 选出一个解 $x_a\in X(S)$。自然性要求对每个 $\varphi\colon S\to T$ 都有 $x_{\varphi a}=X(\varphi)(x_a)$。这正是筛上一族相容的解。

{{< definition id="def-stack" title="集合值的叠" >}}
若对每个 $R$ 和每个 $\tau$-覆盖筛 $\mathcal U\hookrightarrow\Spec R$，限制映射
\[
    X(R)\simeq\Hom(\Spec R,X)
        \longrightarrow\Hom(\mathcal U,X)
\]
都是双射，就称 $X$ 为一个 **$\tau$-叠**（$\tau$-stack）。这里的 $\Hom$ 取在 $\mathsf{PStk}_k$ 中。
{{< /definition >}}

在集合值的情形，这就是通常的层条件。沿用求解的说法，我们也可以把一个 $\tau$-叠看成一个“$\tau$-式的方程”。$\tau$ 指定在哪些覆盖上可以先求局部解，下降保证相容的解恰好拼成一个整体解。至于能不能找到局部解，还要看方程本身。

{{< proof title="从覆盖族到覆盖筛" >}}
对一族 $R\to S_i$ 生成的筛，给定相容解 $x_i$，若 $R\to T$ 经 $S_i$ 分解，就把 $x_i$ 送到 $X(T)$。若还有另一种经 $S_j$ 的分解，这两种分解一起给出 $S_i\otimes_R S_j\to T$，所以答案相同。这里也包括 $i=j$。这样就得到了筛上的自然变换。

若一个更大的筛含有这个筛，先用生成族拼出整体解。对大筛中的任意 $R\to T$，把这个解限制到 $T$，再与给定的解比较。它们在基变换后的覆盖 $T\to T\otimes_R S_i$ 上一致，所以由唯一性在 $T$ 上就一致。这说明对上面两个拓扑，检验给出的覆盖族就够了。
{{< /proof >}}

若只记下“有解”这件事，会怎样？在 $\mathbb R$-代数上令 $P(S)$ 在 $z^2+1=0$ 有解时为单点集，无解时为空集。它也是一个方程函子。现在 $P(\mathbb C)$ 的唯一元素在自交上的两个像当然相等，$P(\mathbb R)$ 却是空的。我们在 {{< thmref "ex-conjugation" >}} 里用来区分 $i$ 和 $-i$ 的信息被忘掉了。这个函子不满足 fpqc 下降。

{{< proposition id="prop-affine-descent" title="仿射概形的下降" >}}
每个仿射概形 $\Spec A$ 都满足 fpqc 下降，因而也满足 Zariski 下降。
{{< /proposition >}}

{{< proof >}}
先考虑单个忠实平坦同态 $R\to S$。我们用到环的等化子
\[
    R\longrightarrow S\rightrightarrows S\otimes_R S.
\]
为什么它是等化子？对任意 $R$-模 $M$，考虑序列
\[
    0\longrightarrow M\longrightarrow M\otimes_R S
       \xrightarrow{d} M\otimes_R S\otimes_R S,
\]
其中 $m\mapsto m\otimes1$，$d(m\otimes s)=m\otimes s\otimes1-m\otimes1\otimes s$。忠实平坦性允许我们再在右边张量一次 $S$ 来检验正合性。此时第一个非零箭头有左逆，把最后两个因子相乘就行了。若 $\sum m_i\otimes s_i\otimes t_i$ 落在 $d\otimes\mathrm{id}$ 的核里，对核条件的两边也把最后两个因子相乘，就得到
\[
    \sum_i m_i\otimes s_i\otimes t_i
       =\sum_i m_i\otimes1\otimes s_it_i.
\]
右边就在像里。取 $M=R$ 得到所需的等化子。于是两次复合相同的同态 $A\to S$ 恰好唯一地经过 $R$ 分解。

对有限族取 $S=\prod_i S_i$。用到的两个同构是
\[
    \begin{gathered}
    \Hom(A,S)\simeq\prod_i\Hom(A,S_i),\\
    S\otimes_R S\simeq\prod_{i,j}(S_i\otimes_R S_j).
    \end{gathered}
\]
这样就化到了单个忠实平坦同态的情形。空覆盖也成立，因为 $\Hom(A,0)$ 是单点集。
{{< /proof >}}

这一步把有限族并成一个环，利用了 $\Spec A$ 把环的有限乘积送到集合的乘积。对一般的方程函子，这条性质还要另行检验。

## 模的下降与交叠上的同构 {#module-descent}

把方程的解换成模，等化子该怎么写？取一个忠实平坦同态 $R\to S$。前面是先给一个 $x\in X(S)$，现在是先给一个 $S$-模 $N$。在自交 $B=S\otimes_R S$ 上，仍要比较沿 $p_1,p_2\colon S\to B$ 得到的两个像。倘若 $N=M\otimes_R S$，两次拉回就都典范地同构于 $M\otimes_R B$。要从 $N$ 往回走，我们得把这个识别也给出来。

{{< definition id="def-descent-datum" title="模的下降数据" >}}
一份下降数据（descent datum）由一个 $S$-模 $N$ 和一个 $B$-线性同构
\[
    \alpha\colon N\otimes_{S,p_1} B
       \xrightarrow{\sim}N\otimes_{S,p_2} B
\]
组成。记 $C=S\otimes_R S\otimes_R S$，令 $p_{ij}\colon B\to C$ 把两个因子放到第 $i,j$ 个位置，空位补 $1$。要求在三重交上满足余循环条件（cocycle condition）
\[
    p_{23}^\ast\alpha\circ p_{12}^\ast\alpha
       =p_{13}^\ast\alpha.
\]
态射是与这些同构相容的 $S$-线性映射。所得范畴记为 $\operatorname{Desc}(S/R)$。
{{< /definition >}}

为什么突然多出了三重交？相等的两个元素之间没有什么可选的。两个同构的模之间却常有许多同构可选。从第一份模经过第二份模再到第三份模，应当和直接从第一份到第三份给出同一个同构。

{{< theorem id="thm-module-descent" title="模的忠实平坦下降" >}}
若 $R\to S$ 忠实平坦，纯量扩张连同典范的下降同构给出等价
\[
    \mathsf{Mod}_R\xrightarrow{\sim}\operatorname{Desc}(S/R).
\]
它的逆把 $(N,\alpha)$ 送到 $R$-模
\[
    M=\{n\in N\mid\alpha(n\otimes1)=n\otimes1\}.
\]
左边的 $n\otimes1$ 取在 $p_1^\ast N$ 里，右边的取在 $p_2^\ast N$ 里。
{{< /theorem >}}

仍然把同一个元素送到交叠上两次。现在得先用 $\alpha$ 把两个像放进同一个模里，才能问它们是否相等。[^descent]

{{< proof title="从余循环条件恢复整体模" >}}
若一开始就有 $N=M_0\otimes_R S$，取满足等式的元素，得到的正是 $M_0$。这就是 {{< thmref "prop-affine-descent" >}} 的证明中对任意模验证的正合性。

反过来，给定 $(N,\alpha)$。用 $n\otimes(s\otimes t)\mapsto tn\otimes s$ 把 $p_2^\ast N$ 写成 $N\otimes_R S$。记
\[
    \delta(n)=\alpha(n\otimes1),\qquad
    \iota(n)=n\otimes1.
\]
于是 $M=\ker(\delta-\iota)$，且 $\delta(sn)=(1\otimes s)\delta(n)$。沿对角线拉回 $\alpha$，余循环条件说所得同构的平方等于自身，所以它是恒等。换成公式就是 $\mu\delta=\mathrm{id}_N$，其中 $\mu(n\otimes s)=sn$。

还差一步。$\delta(n)$ 为什么已经落在 $M\otimes_R S$ 里？写 $\delta(n)=\sum_j n_j\otimes s_j$。在三重交上，先从第一份到第二份，再到第三份，得到 $\sum_j\delta(n_j)\otimes s_j$。直接从第一份到第三份，得到 $\sum_j n_j\otimes1\otimes s_j$。所以
\[
    (\delta\otimes\mathrm{id}_S)\delta(n)
       =(\iota\otimes\mathrm{id}_S)\delta(n).
\]
由平坦性，与 $S$ 作张量积保持核，所以 $\delta(n)\in M\otimes_R S$。对 $m\in M$ 又有 $\delta(sm)=m\otimes s$。这就说明
\[
    M\otimes_R S\longrightarrow N,\qquad
    m\otimes s\longmapsto sm
\]
与 $\delta$ 互逆。刚才的等式还说明这个同构把典范的下降数据送到 $\alpha$。与下降数据相容的映射保持上述的核，因此这两个构造在态射上也互逆。
{{< /proof >}}

若给定有限覆盖族 $R\to S_i$，就在各块上取模 $N_i$，在 $S_i\otimes_R S_j$ 上给出同构，并在 $S_i\otimes_R S_j\otimes_R S_\ell$ 上检查余循环条件。令 $S=\prod_i S_i$。由 $\mathsf{Mod}_S\simeq\prod_i\mathsf{Mod}_{S_i}$，这些数据正好合成上面的 $(N,\alpha)$。

{{< corollary id="cor-sieve" title="覆盖筛上的拟凝聚模" >}}
对任意 fpqc 覆盖筛 $\mathcal U\hookrightarrow\Spec R$，限制给出等价
\[
    \mathsf{Mod}_R\simeq\mathsf{QCoh}(\mathcal U)
       \simeq\lim_{(S,u)\in\operatorname{El}(\mathcal U)}
                    \mathsf{Mod}_S.
\]
这也适用于 Zariski 覆盖筛。
{{< /corollary >}}

{{< proof >}}
在筛中选一个 fpqc 覆盖族 $R\to S_i$。筛上的拟凝聚模在这族同态上的取值给出 $N_i$。到达同一个交叠环的两条路把这两个模都与交叠处的模识别，因而给出所需的下降同构。复合的相容性给出余循环条件。由 {{< thmref "thm-module-descent" >}} 恢复一个 $R$-模 $M$。

对筛中任意 $u\colon R\to T$，给定的模与 $M\otimes_R T$ 在覆盖 $T\to T\otimes_R S_i$ 上已有相容的同构。由态射的下降，这些同构唯一地降到 $T$ 上。唯一性又保证它们与 $T\to T'$ 相容。模同态同理。
{{< /proof >}}

因而对任意方程函子 $X$，在一点 $x\in X(R)$ 上计算 $M_x$ 时，都可以先把 $x$ 送到覆盖上的各个 $x_i$，再由 $M_{x_i}$ 及其下降数据恢复 $M_x$。这里用到的是模的下降。$X$ 本身是否满足下降，是另一个问题。

## 射影直线上的线丛 {#projective-line}

### 商线与两张仿射图 {#quotient-lines}

射影直线 $\mathbb P^1_k$ 的一个 $R$-点是什么？我们习惯写一对齐次坐标。可在一般的环上，坐标所在的那条线未必有一个整体的基。

按商线（quotient line）的约定，一个 $R$-点 $x$ 是一组数据的同构类
\[
    (L,q),\qquad q\colon R^2\twoheadrightarrow L,
\]
其中 $L$ 是可逆 $R$-模，即局部秩为 $1$ 的有限生成投射模。同构 $\lambda\colon L\to L'$ 要满足 $\lambda q=q'$。这样的同构若存在就唯一，因为 $q$ 是满射。沿 $R\to S$ 作基变换，点就变为 $(L\otimes_R S,q\otimes_R S)$。[^projective]

记 $s_0=q(1,0)$，$s_1=q(0,1)$。当 $s_0$ 生成 $L$ 时，它就是一个基，可以唯一地写出 $s_1=t s_0$。反过来，每个 $t\in R$ 都给出以 $1,t$ 为坐标的商线。换用 $s_1$ 作基同理。这就得到了两张标准仿射图
\[
    U_0=\Spec k[t],\qquad U_\infty=\Spec k[u].
\]
在第二张图上，$s_0=u s_1$。在交上两者都是基，所以 $u=t^{-1}$，交就是 $\Spec k[t,t^{-1}]$。

一个 $R$-点可能不落在任何一张图里。例如取 $R=\mathbb Z$，商映射 $\mathbb Z^2\to\mathbb Z$ 的两个坐标取 $2,3$。它们一起生成 $\mathbb Z$，各自都不能作基。怎么把两张图上的模拉回到这个点？又碰到了前面的覆盖 $D(2),D(3)$。

{{< example id="ex-charts" title="两张图上的模" >}}
给出 $\mathbb P^1_k$ 上的拟凝聚模，等价于给出一个 $k[t]$-模 $N_0$、一个 $k[u]$-模 $N_\infty$ 和一个同构
\[
    \beta\colon N_0\otimes_{k[t]}D
       \xrightarrow{\sim}N_\infty\otimes_{k[u]}D,
    \qquad D=k[t,t^{-1}],
\]
其中 $u$ 映为 $t^{-1}$。反向用 $\beta^{-1}$，同一张图上用恒等映射。三重交里总有一张图重复出现，所以余循环条件自动满足。态射就是一对与交上识别相容的模同态。
{{< /example >}}

事实上，对任意 $x\colon\Spec R\to\mathbb P^1_k$，$s_0,s_1$ 一起生成 $L$，因而它们各自作基的开集覆盖 $\Spec R$。把这个开覆盖细化为有限基本开覆盖，分别拉回 $N_0,N_\infty$，再沿 $\beta$ 黏合。由 {{< thmref "cor-sieve" >}} 得到了 $M_x$。同构的唯一下降保证不同细化给出的模典范同构，也保证与基变换相容。

### 扭曲层与整体截面 {#twisting-sheaves}

在点 $x=[L,q]$ 上取 $L$ 本身，就定义了 $\mathcal O(1)$。因此对每个整数 $n$，我们令
\[
    \mathcal O(n)_x=L^{\otimes n}.
\]
约定 $L^{\otimes0}=R$。当 $n\lt0$ 时取 $(L^\vee)^{\otimes(-n)}$。由于 $L$ 可逆，取对偶也与基变换相容，所以
\[
    L^{\otimes n}\otimes_R S
       \simeq(L\otimes_R S)^{\otimes n}.
\]
这些同构与复合相容，正好给出了拟凝聚性。

在两张图上，分别用 $s_0,s_1$ 的 $n$ 次张量幂作基，记作 $e_0,e_\infty$。于是 $N_0=k[t]e_0$，$N_\infty=k[u]e_\infty$。从 $s_1=t s_0$ 得到 $e_\infty=t^n e_0$。可是 {{< thmref "ex-charts" >}} 中的 $\beta$ 要把第一张图上的基用第二张图上的基写出来，所以指数要变号
\[
    \beta_n\colon D e_0\xrightarrow{\sim}D e_\infty,
    \qquad e_0\longmapsto t^{-n}e_\infty.
\]

一个整体截面由 $a(t)e_0$ 和 $b(u)e_\infty$ 给出。看它们在交上是否相等，可以把两边都用 $e_0$ 写出来
\[
    a(t)=t^n b(t^{-1}).
\]
左边只出现非负次幂，右边只出现次数不超过 $n$ 的幂。两边都能写出的幂有哪些？

{{< equations-figure "powers" >}}

每个公共的幂 $t^j$ 给出一对相容的局部截面 $t^j e_0$ 和 $u^{n-j}e_\infty$。所以
\[
    \Gamma(\mathbb P^1_k,\mathcal O(n))\simeq
    \begin{cases}
       k^{n+1} & n\geq0,\\
       0 & n\lt0.
    \end{cases}
\]
取 $n=-2$，两边没有公共的幂，还恰好漏掉了一个 $t^{-1}$。要是改问哪些交上的截面写不成两个局部截面之差，就到了[《作为层化的层上同调》](/zh/notes/sheaf-cohomology-as-sheafification/#twisting-sheaf)开头的问题。[^sections]

[^curve]: 补上 $O$ 得到椭圆曲线 $E$。它的 [Mordell–Weil 群](https://www.lmfdb.org/EllipticCurve/Q/32/a/3) 为 $E(\mathbb Q)\simeq(\mathbb Z/2)^2$，去掉 $O$ 就剩下图中三个点。复点的图可取 $E(\mathbb C)\simeq\mathbb C/(\mathbb Z+i\mathbb Z)$，让复共轭对应于 $z\mapsto\bar z$。不动点满足 $2\operatorname{Im}z\in\mathbb Z$，这就给出两条圆。为把 $O$ 放在方形内部，图中平移了基本域。另见[《函子式代数几何》前言](/papers/notes/AG-zh.pdf#page=6)。

[^variance]: [《函子式代数几何》定义 2.1.8 后的约定](/papers/notes/AG-zh.pdf#page=38)从仿射概形上的预层出发，那里记作 $\operatorname{El}(X)$ 的是本文的 $\operatorname{El}(X)^{\mathrm{op}}$。

[^fpqc]: 参见 Stacks Project [引理 34.9.2](https://stacks.math.columbia.edu/tag/022A) 和[引理 7.48.1](https://stacks.math.columbia.edu/tag/00ZB)。

[^limit]: 参见[《函子式代数几何》定义 4.1.9](/papers/notes/AG-zh.pdf#page=122)。

[^descent]: 单个忠实平坦同态见 Stacks Project [命题 35.3.9](https://stacks.math.columbia.edu/tag/023F)，一般 fpqc 覆盖见[命题 35.5.2](https://stacks.math.columbia.edu/tag/023R)。

[^projective]: 参见 Stacks Project [引理 27.13.1](https://stacks.math.columbia.edu/tag/01ND) 和[《函子式代数几何》注 4.4.7](/papers/notes/AG-zh.pdf#page=138)。

[^sections]: 任意底环上射影空间的扭曲层上同调见 Stacks Project [引理 30.8.1](https://stacks.math.columbia.edu/tag/01XT)。

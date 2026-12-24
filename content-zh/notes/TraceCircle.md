---
title: "迹里的圆周"
slug: the-circle-in-the-trace
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T00:00:00+08:00
isCJKLanguage: true
math: true
traceSeries: true
draft: false
description: "给定取维数的运算，能找回作用在维数上的圆周吗？从两段区间走到有向配边，再到 Gestalten 中的泛维数。"
tags:
  - 范畴迹
  - Gestalten
  - 可对偶对象
  - 拓扑 Hochschild 同调
categories:
  - 数学
ShowToc: true
TocOpen: false
comments: true
---

<nav class="trace-path" aria-label="合集">
  <a href="/zh/notes/from-the-trace/">从线性代数的迹出发</a> <span>Gestalten 与迹 · 一</span>
</nav>

[开篇](/zh/notes/from-trace-to-thh/)里算过两次恒等态射的迹，结果看起来很不一样。一次是在生象的伸展范畴里算一个空间 $X$ 的维数，另一次是在可表现稳定范畴中算结合环谱 $A$ 的右模范畴的维数，再把所得的函子作用在球谱上。把这两个结果写在一起，便有
$$
\begin{aligned}
 \dim_{\mathsf{Span}(\mathsf{An})}(X)
    &\simeq X\times_{X\times X}X\simeq X^{S^1},\\
 \dim_{\mathrm{Pr}^L_{\mathrm{st}}}(\mathrm{Mod}_A)(\mathbb S)
    &\simeq A\otimes_{A\otimes_{\mathbb S}A^{\mathrm{op}}}A
    \simeq\mathrm{THH}(A).
\end{aligned}
$$
第一行的圆周就在指数上。要转动一条自由环，挪一挪它的参数就行。第二行也有圆周作用。开篇里，我们把 $A$ 的乘法沿圆周排起来，在循环杠构造里认出了这个作用。

两次取迹用的明明是同一个公式。倘若只给一个对称幺半 $\infty$-范畴 $\mathcal M$ 和其中一个可对偶对象 $Y$，单凭余求值和求值，能不能在 $\dim_{\mathcal M}(Y)$ 上找到圆周作用？若能，代回 $\mathrm{Mod}_A$ 时，得到的又是不是循环杠上的那个作用？

## 对角的两次出现 {#the-diagonal}

回到[伸展范畴里的计算](/zh/notes/from-trace-to-thh/#trace-in-spans)。对角 $\Delta\colon X\to X\times X$ 出现了两次，先作余求值的右腿，再作求值的左腿。
$$
 *\longleftarrow X\xrightarrow{\ \Delta\ }X\times X
 \xleftarrow{\ \Delta\ }X\longrightarrow *.
$$
在集合里把中间两支箭头拉回，只会得到 $X$。在生象里，要把 $(x,x)$ 和 $(y,y)$ 认同起来，却要在两个坐标上各给一条从 $x$ 到 $y$ 的路。沿一条走过去，沿另一条走回来，正好是一圈。

我们把图里的两份对角映射都换个写法，好看清两段路是怎样接起来的。取 $I=[0,1]$，将 $x$ 送到停在 $x$ 的常值路，得到分解
$$
 X\xrightarrow[\sim]{\ c\ }X^I
 \xrightarrow{\ (\mathrm{ev}_0,\mathrm{ev}_1)\ }X\times X.
$$
第一支箭头是等价，因为区间可缩。把一条路 $\gamma$ 缩回起点时，可以取 $\gamma_s(t)=\gamma((1-s)t)$。这里终点也跟着动了。常值路包含 $c$ 与两端求值的映射复合，恰好得到 $\Delta$。所以常值路包含给出 $X\times X$ 上的等价。我们无须在固定两端的条件下把一条路缩成一点。

取第二个区间 $J$，先接上 $1_I$ 和 $0_J$，让 $0_I$ 和 $1_J$ 暂时空着。拼好的长区间仍然可缩，常值路给出 $X\simeq X^I\times_X X^J$。沿两条外腿求值，复合都是 $\mathrm{id}_X$。于是图 1 左边的伸展
$$
 X\xleftarrow{\ \mathrm{ev}_{0_I}\ }X^I\times_X X^J
 \xrightarrow{\ \mathrm{ev}_{1_J}\ }X
$$
等价于恒等伸展。有一进一出两个端点，这条路还可以接下去。

<figure id="trace-fig-1" class="trace-figure">
  <a href="/notebook/trace/zh/fig-01-intervals-to-circle.svg" data-trace-view="image" aria-label="放大图1 · 两段区间先接一端，再把两个自由端相认">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-01-intervals-to-circle.svg">
      <img src="/notebook/trace/zh/fig-01-intervals-to-circle.svg" alt="两段区间先接一端，再把两个自由端相认" width="824" height="270" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 1　两段路的黏合。** 蓝弧 $I$ 从上往下，橙弧 $J$ 从下往上。按上、下两个切口的顺序记录端点，读到的分别是 $(0_I,1_I)$ 与 $(1_J,0_J)$。

再把 $1_J$ 接回 $0_I$。两段路都得在上、下两个切口处相合。第二段的端点次序正好反过来，开篇中被 $\sigma\circ\Delta=\Delta$ 隐去的那次交换又出现了。按图 1 的次序把两端的取值排成 $X^2$ 中的一对，得到
$$
 X^{S^1}\simeq X^I\times_{X^2} X^J
          \simeq X\times_{X\times X}X.
$$

这次计算还告诉我们怎样把一幅图读成伸展。给图形 $W$ 标出入口 $P$ 和出口 $Q$，对 $P\to W\leftarrow Q$ 取幂，就得到 $X^P\leftarrow X^W\to X^Q$。沿公共切面黏合是同伦推出，反变的 $X^{(-)}$ 把它送到复合伸展所用的同伦拉回。不交并变成乘积，空集变成终对象。若 $\mathcal C$ 有有限极限，这些有限胞腔图形所需的幂也能用有限极限算出来。

## 切面上的正负点 {#signed-points}

在伸展范畴里，画一个三岔口也能照此取幂。若把一条线换成普通向量空间 $V$，一分为二的岔口就要我们写出 $V\to V\otimes V$。只给对偶配对，手里没有这样一项数据。我们有哪些线可以接呢？

沿图 1 右边的竖虚线切开这个圆，左半边是杯，右半边是帽。沿开篇的约定，态射从左向右合成。下方的线顺向穿过切面，这个点记作 $+$，代入 $V$。上方的线逆向穿过切面，这个点记作 $-$，代入 $V^\vee$。这样一来，杯从空切面生出一对点，给出
$$
 \operatorname{coev}_V(1)=\sum_i e^i\otimes e_i\in V^\vee\otimes V.
$$
右边的帽把这两个因子交换，再用 $\operatorname{ev}_V(v\otimes\varphi)=\varphi(v)$ 配在一起。若只把杯的一端接到帽上，留下一个输入和一个输出，沿着线走一遍就算出了三角恒等式
$$
 w\longmapsto \sum_i w\otimes e^i\otimes e_i
 \longmapsto\sum_i e^i(w)e_i=w .
$$
换一端接，得到 $\sum_i\varphi(e_i)e^i=\varphi$。两端都接上才得到标量 $\sum_i e^i(e_i)=\dim_k(V)\cdot 1_k$。

在伸展范畴里，$X$ 就是自己的对偶，正负两处都代入 $X$，很容易忽略这个区别。抹去定向就得把两种点当成同一种点，这会要求我们再给 $Y$ 一份相容的自对偶结构。在有限维向量空间上，我们可以选一个非退化对称配对，不过单凭 $V$ 还定不下这个配对。

现在把这些没有分叉的线和切面收在一起，便得到**一维有向配边范畴** $\mathcal B=\mathrm{Bord}^{\mathrm{or}}_1$。对象是有限个带正负号的点。从 $P$ 到 $Q$ 的态射是紧有向一维流形 $W$，边界识别为 $(-P)\sqcup Q$。沿边界的领圈黏合给出复合，不交并给出对称幺半结构，单位是空集。两幅图之间，与边界识别相容的保向微分同胚组成一个空间。我们保留这个空间的全部信息。若只记微分同胚类，圆转动的过程就丢了。

在 $\mathcal B$ 里，$+$ 的对偶是 $-$。杯帽给出对偶配对，它们的三角恒等式就是把弯曲的区间拉直。接上最后两个端点，我们从一个点算出一条圆
$$
 d=\dim_{\mathcal B}(+)=
 \bigl(\varnothing\xrightarrow{\ S^1\ }\varnothing\bigr).
$$
所谓把圆周放进范畴里，在这里有了具体含义。圆是单位对象的一支自态射。要把它代入别的范畴，得连同切出的点和区间一道代入。

根据[一维配边假说](https://arxiv.org/pdf/1210.0229#page=2)，在正向点处求值给出等价
$$
 \operatorname{Fun}^{\otimes}(\mathcal B,\mathcal M)^\simeq
 \xrightarrow[\sim]{\ Z\mapsto Z(+)\ }
 (\mathcal M^{\mathrm{dual}})^\simeq .
$$
给定可对偶对象 $Y$，就有了读这些图的配边函子 $Z_Y$。它把 $d$ 送到 $\dim_{\mathcal M}(Y)$，在不同切法和形变下的取值也都同伦相容。现在让图动一动。

## 单圆的自同构 {#rotation}

单圆所在的连通分支是 $B\mathrm{Diff}^+(S^1)$。记旋转群为 $\mathbb T=\mathbb R/\mathbb Z$。每个保向微分同胚 $g$ 都可以分成两步，先作一个固定 $0$ 的微分同胚，再旋转 $g(0)$。固定 $0$ 的部分有唯一的保基点提升。这个提升是实直线上的光滑函数，满足 $f(0)=0$、$f(t+1)=f(t)+1$ 及 $f'(t)>0$。插值 $f_s(t)=(1-s)f(t)+st$ 仍然满足这三个条件，因而这一部分可缩。

所以旋转子群的包含 $\mathbb T\hookrightarrow\mathrm{Diff}^+(S^1)$ 是同伦等价。把 $Z_Y$ 限制在这个分支上，得到
$$
 B\mathbb T\longrightarrow\operatorname{Map}_{\mathcal B}(\varnothing,\varnothing)
 \xrightarrow{\ Z_Y\ }\operatorname{Map}_{\mathcal M}(\mathbb 1,\mathbb 1).
$$
基点给出 $\dim(Y)$，基点处的环路群 $\Omega B\mathbb T\simeq\mathbb T$ 就作用在它上面。这里用对称幺半 $(\infty,1)$-范畴就够了。单位对象的自态射**生象**保留了自态射之间的等价和所有更高同伦（见 [Lurie，命题 4.2.1](https://www.math.ias.edu/~lurie/papers/cobordism.pdf#page=92)）。

再看伸展。前面取幂给出的配边函子在 $+$ 处取值 $X$，所以它就是 $Z_X$。取幂对参数反变，写成左作用时就要用逆旋转预合成。
$$
 (u\cdot\gamma)(z)=\gamma(u^{-1}z).
$$
取 $X=S^1$。每个旋转都能连到恒等旋转，因而它在自由环路空间上给出的映射也同伦于恒等。那么整族旋转合在一起呢？

选一条环 $\gamma_m(z)=z^m$，让 $u$ 沿正向转一圈。自由环路空间里就画出了一条以 $\gamma_m$ 为起点的闭路。我们不妨只看它在 $1$ 处的取值
$$
\mathbb T \xrightarrow{\ u\mapsto u\cdot\gamma_m\ }
\mathcal LS^1\xrightarrow{\ \mathrm{ev}_1\ }S^1,
\qquad u\longmapsto u^{-m}.
$$

<figure id="trace-fig-2" class="trace-figure">
  <a href="/notebook/trace/zh/fig-02-bordism-circle/" data-trace-view="lab" aria-label="打开交互图2 · 逆时针转动恒等环的参数，在固定的 1 处读出顺时针的轨道，将角度提升到实直线">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-02-bordism-circle.svg">
      <img src="/notebook/trace/zh/fig-02-bordism-circle.svg" alt="逆时针转动恒等环的参数，在固定的 1 处读出顺时针的轨道，将角度提升到实直线" width="835" height="234" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 2　恒等环的轨道。** 取 $u=e^{2\pi it}$。当 $t=1/4$ 时，$u$ 走到 $i$，在 $1$ 处读到的是 $-i$。在[交互图](/notebook/trace/zh/fig-02-bordism-circle/)里换成 $\gamma_2$，转过半圈时，读数已经回到了 $1$。再转半圈，它又回来了一次。

若作用能平凡化，每条这样的轨道都能缩成一点，求值以后当然也能缩成一点。图 2 里取 $m=1$，求值所得的环却绕了负一圈。在实直线上，从 $0$ 出发的提升停在了 $-1$。这里绕了负一圈的是固定在 $1$ 处读到的点。沿途每条环 $z\mapsto u^{-1}z$ 自己的绕数仍是 $1$。

## 倒走的环与泛维数 {#reversal}

还可以让一条自由环倒着走。这个操作对所有空间都自然，写成公式就是
$$
 r(\gamma)(z)=\gamma(\bar z).
$$
倒走把旋转共轭成逆旋转，$r(u\cdot\gamma)=u^{-1}\cdot r(\gamma)$。它自己却不可能同伦于某个旋转。在 $\mathcal LS^1$ 上，它把绕数 $1$ 变成 $-1$，而旋转保留绕数。

在伸展范畴里，拿来取维数的对象是空间 $X$，它的维数是自由环路空间 $\mathcal LX$。现在换到任意对称幺半 $\infty$-范畴 $\mathcal M$，取其中一个可对偶对象 $Y$。旋转已经能作用在 $\dim_{\mathcal M}(Y)$ 上。倒走也能这样推广吗？

譬如取 $Y=\mathbb Q^2$，它的维数只是离散的 $\mathbb Q$ 中的 $2$，连旋转也看不出来。单看一个值很难判断。我们要找的是一族 $\dim_{\mathcal M}(Y)$ 的自同构。它们要与可对偶对象之间的等价相容。沿对称幺半函子 $H\colon\mathcal M\to\mathcal N$ 把 $Y$ 送到 $H(Y)$ 时，相应的自同构也要从 $\dim_{\mathcal M}(Y)$ 上带到 $\dim_{\mathcal N}(H(Y))$ 上。要是这一族自同构在某个可对偶对象上的取值能决定其余所有取值，我们就只需算一次。

我们用 Peter Scholze 与 Germán Stefanich 发展的 Gestalten 理论来做这次计算。记号沿用 [Bastiaan Cnossen 为 Regensburg 讨论班整理的讲义](https://animarium.org/gestalten/)与 [Scholze 的讲义](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=5)。在绝对基底 $\mathbb P=(*,\mathsf{An},1\mathrm{Pr},\ldots)$ 上，固定 $\kappa=\aleph_1$。这里 $1\mathrm{Pr}=\mathrm{Pr}^L_\kappa$ 的对象是 $\kappa$-可表现范畴，态射保持小余极限和 $\kappa$-紧对象。

让 $R$ 遍历 Stefanich 环。从它的第一层取可对偶对象，从第零层取标量，得到两个点函子
$$
\begin{aligned}
 \mathfrak D(R)&=(R_1^{\mathrm{dual}})^\simeq,\\
 \mathbb A^1_0(R)&=R_0
   \simeq\operatorname{Map}_{R_1}(\mathbb 1,\mathbb 1).
\end{aligned}
$$
右上角的 $\simeq$ 表示取群胚核。标量在这里有乘法，尚未假定有加法。环映射 $R\to R'$ 在第一层保持对偶配对，因而先变换对象再取维数，等同于先取维数再沿 $R_0\to R'_0$ 变换。这就给出点函子间的自然变换
$$
 \dim\colon\mathfrak D\longrightarrow\mathbb A^1_0.
$$
我们已经有了旋转给出的 $\mathbb T\to\operatorname{Aut}(\dim)$。它是否给出了所有的对称？为此要在自然变换的空间中找出 $\dim$ 所在的分支，再以泛维数为基点取环路。

## 表示环与泛点 {#universal-point}

假设找到了一个 Stefanich 环 $\mathcal A$ 和一个可对偶对象 $u\in\mathcal A_1$，使得对每个测试环 $R$，在 $u$ 处求值都给出等价
$$
 \operatorname{Map}_{\mathrm{StRing}}(\mathcal A,R)
 \xrightarrow[\sim]{\ p\mapsto p_1(u)\ }\mathfrak D(R).
$$
这就说明 $\mathcal A$ 表示 $\mathfrak D$。根据 Yoneda 引理，一个自然标量函数 $a$ 连同它的全部同伦都由泛点处的取值 $a_{\mathcal A}(u)\in\mathcal A_0$ 决定。具体地，$X\in\mathfrak D(R)$ 对应分类映射 $p_X\colon\mathcal A\to R$，因此
$$
 a_R(X)\simeq(p_X)_0\bigl(a_{\mathcal A}(u)\bigr).
$$
前面的正向点 $+$ 已经有点像这个泛点了。不过，$\mathcal B$ 是小范畴，怎样借它构造 $1\mathrm{Pr}$ 中的对象呢？

把 $\mathcal B$ 放进预层范畴 $\mathcal P(\mathcal B)=\operatorname{Fun}(\mathcal B^{\mathrm{op}},\mathsf{An})$。给这个预层范畴配上 [Day 卷积](https://www.math.ias.edu/~lurie/papers/HA.pdf#page=711)，即先规定
$$
 y(P)\otimes y(Q)\simeq y(P\sqcup Q),
$$
再分变量保余极限地延拓。单位是 $y(\varnothing)$。这样一来，给出一个对称幺半函子 $\mathcal B\to R_1$，就等价于给出一个保余极限的对称幺半函子 $\mathcal P(\mathcal B)\to R_1$。

还要核对紧性。从可表预层出发，要得到预层范畴里所有的 $\kappa$-紧对象，只须取 $\kappa$-小余极限和收缩项。Day 卷积在两个可表预层上仍给出可表预层，所以保持这类紧对象。另一方面，$R_1$ 中的单位是 $\kappa$-紧的，这是因为单位函子 $\mathsf{An}\to R_1$ 保持 $\kappa$-紧对象。若 $X$ 可对偶，
$$
 \operatorname{Map}_{R_1}(X,-)
 \simeq\operatorname{Map}_{R_1}(\mathbb 1,X^\vee\otimes-)
$$
也保持 $\kappa$-滤过余极限。配边范畴中每个对象都可对偶，故延拓把可表预层送到 $\kappa$-紧对象，随之也保持所有 $\kappa$-紧对象。

取第 $j$ 层的函子有全忠实左伴随 $i_j$。令
$$
 \mathcal A=i_1\mathcal P(\mathcal B),\qquad
 u=y(+)\in\mathcal A_1.
$$
由[升阶伴随](https://animarium.org/gestalten.pdf#page=47)、预层的泛性质和一维配边假说，依次得到
$$
\begin{aligned}
 \operatorname{Map}_{\mathrm{StRing}}(\mathcal A,R)
 &\simeq\operatorname{Map}_{\mathrm{CAlg}(1\mathrm{Pr})}
   (\mathcal P(\mathcal B),R_1)\\
 &\simeq\operatorname{Fun}^\otimes(\mathcal B,R_1)^\simeq\\
 &\simeq\mathfrak D(R).
\end{aligned}
$$
第一行把环映射限制到第一层，第二行沿 $y$ 限制，最后在 $+$ 处求值，合起来恰好是 $p\mapsto p_1(u)$。[Adam Dauser 的 Oberwolfach 报告第 12 页](https://publications.mfo.de/bitstream/handle/mfo/4464/OWR_2026_37.pdf?sequence=1#page=12)也写出了中间的预层公式。

这个计算得出两件事。在 $\mathrm{Gest}=\mathrm{StRing}^{\mathrm{op}}$ 中，$\mathfrak D\simeq\operatorname{Gest}(\mathcal A)$，所以有了泛点。又因为我们造出的 $\mathcal A$ 在 $i_1$ 的本质像里，$\mathfrak D$ 在 $\mathbb P$ 上还是 $1$-仿射的。这是[定义 6.5](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=50)对表示环的额外要求。在泛点处求值只用到第一件事。

## 泛维数的自同构 {#automorphisms-of-dimension}

按同一个伴随，标量直线 $\mathbb A^1_0$ 由 $i_0\operatorname{Free}_{\mathbb E_\infty}(*)$ 表示。把自然标量函数在 $u$ 处求值，再利用对称幺半 Yoneda 嵌入的全忠实性，得到
$$
\begin{aligned}
 &\operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)\\
 &\quad\simeq\mathcal A_0\\
 &\quad\simeq\operatorname{Map}_{\mathcal P(\mathcal B)}
      (y(\varnothing),y(\varnothing))\\
 &\quad\simeq\operatorname{Map}_{\mathcal B}(\varnothing,\varnothing).
\end{aligned}
$$
右边又是我们见过的闭配边。每个紧的一维有向闭流形都是有限个圆的不交并。$m$ 个圆各自可以旋转，还可以彼此置换，所以这个空间是
$$
 \coprod_{m\geq 0}\bigl((B\mathbb T)^m\bigr)_{h\Sigma_m}
 \simeq\operatorname{Free}_{\mathbb E_\infty}(B\mathbb T).
$$
逐点乘法在这里就是不交并。图 3 中三个分支对应的函数在有理平面上分别取值 $1,2,4$。只看最后那个数 $4$，已经看不出两个圆还能互换了（闭配边的分解见 [Steinebrunner，引理 5.8](https://arxiv.org/pdf/1811.11654#page=22)）。

<figure id="trace-fig-3" class="trace-figure">
  <a href="/notebook/trace/zh/fig-03-disjoint-circles.svg" data-trace-view="image" aria-label="放大图3 · 空配边、一个圆、两个圆所给的自然函数与对称">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-03-disjoint-circles.svg">
      <img src="/notebook/trace/zh/fig-03-disjoint-circles.svg" alt="空配边、一个圆、两个圆所给的自然函数与对称" width="838" height="250" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 3　从闭配边读出自然函数。** 连通分支按圆的个数相加。除去乘法单位，只有单圆不能再拆成两个非单位分支的乘积。

在泛点上，$\dim(u)=y(d)$ 就是这个单圆。我们最初构造的作用在 $u$ 处又是什么？由于 $Z_u$ 正是 Yoneda 嵌入 $y$，这个作用就来自旋转子群的包含所诱导的映射 $B\mathbb T\to B\mathrm{Diff}^+(S^1)$。前面已证明这支映射是等价，取环路便得
$$
 \mathbb T\xrightarrow{\ \sim\ }
 \Omega_{\dim}\operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)
 =\operatorname{Aut}(\dim).
$$

**只留下取维数的运算，还能把圆周读回来吗？** 把配边图收起来，只看自然标量函数组成的乘法幺半生象 $M$。在 $\pi_0 M\simeq(\mathbb N,+)$ 里，图 3 挑出了唯一不可分解的非单位元。取回它所代表的整个分支 $M_1$，就得到了 $B\mathbb T$。维数在这个分支上给定了一个基点。沿任意 $X\in\mathfrak D(R)$ 求值，再取环路，便有
$$
 \Omega_{\dim}M_1
 \xrightarrow{\ \Omega\mathrm{ev}_X\ }
 \Omega_{\dim(X)}R_0 .
$$
左边就是我们找的圆周，右边是标量 $\dim(X)$ 的自同构群。这支映射给出了圆周作用。只留下连通分支的集合，就只能认出哪一个分支代表维数，连同这个分支里的路一起保留，才能读出作用。

这样找回的圆周还没有选定哪个方向为正。按图 2 的约定，把逆时针转动源圆定为正向，便固定了上面的识别。固定泛维数 $\dim$，要在它上面给一个随所有测试环和可对偶对象自然变化的圆周作用，就要给出一支保基点的映射 $B\mathbb T\to B\operatorname{Aut}(\dim)$。刚才算出右边也是 $B\mathbb T\simeq K(\mathbb Z,2)$。因此，这些作用组成的生象是
$$
 \operatorname{Map}_*(B\mathbb T,B\operatorname{Aut}(\dim))
 \simeq\mathbb Z.
$$
事实上，连通分支由二阶上同调 $H^2(B\mathbb T;\mathbb Z)=\mathbb Z$ 给出，高阶同伦群则由更低次的约化上同调给出，因而全都消失。整数 $k$ 对应沿 $u\mapsto u^k$ 拉回标准作用。

怎样测出 $k$？只须在伸展里取 $X=S^1$。在[图 2](/notebook/trace/zh/fig-02-bordism-circle/#action) 里选“换作用”，固定恒等环。让 $u$ 转一圈，观察它在 $1$ 处的读数。它是 $u^{-k}$，提升到实直线就从 $0$ 走到了 $-k$。这一个例子便能分辨所有的自然圆周作用。取 $k=-1$ 是反着转动一条环，环本身的绕数仍是 $1$。把环倒过来走，绕数才会变成 $-1$。由于 $\operatorname{Aut}(\dim)$ 连通，其中每个元素都保留绕数，所以倒走无法推广为泛维数的自同构。

一般的 $\mathcal M$ 为什么也能代入呢？在足够大的宇宙里取 $R=i_1\mathcal P(\mathcal M)$，对称幺半 Yoneda 嵌入把 $Y$ 送到 $y(Y)$，并把单位的自态射生象原样保留下来。

那为什么对任何 $Y$ 都有 $\dim(Y^\vee)\simeq\dim(Y)$ 呢？把圆的定向翻过来，反射确实给出从反向圆到原圆的保向同构。可它比较的是 $Y^\vee$ 与 $Y$ 两个输入的维数。若另给一个相容的对称自对偶配对，才可以用它把两端接成同一输入上的反射。伸展里的 $X$ 正有这样的配对。

还可以反过来问，只让 $0$-仿射的目标来读 $\mathfrak D$，能读到什么？给定交换幺半生象 $C$，根据伴随 $i_0\dashv(-)_0$，从 $\mathfrak D$ 到 $\operatorname{Gest}(i_0C)$ 的映射只用到 $C\to\mathcal A_0$。所以[绝对基底上的 $0$-仿射化](https://animarium.org/gestalten.pdf#page=94)是 $\operatorname{Gest}(i_0\mathcal A_0)$。在 $R$ 处求值，代入刚算出的自由交换幺半生象，便有
$$
\begin{aligned}
 \operatorname{Aff}_0(\mathfrak D)(R)
 &\simeq\operatorname{Map}_{\mathrm{CAlg}(\mathsf{An})}(\mathcal A_0,R_0)\\
 &\simeq\operatorname{Map}(B\mathbb T,R_0).
\end{aligned}
$$
于是 $\mathfrak D\to\operatorname{Aff}_0(\mathfrak D)\simeq(\mathbb A^1_0)^{B\mathbb T}$ 把每个可对偶对象送到它的维数，连同维数上的圆周作用。取 $R=i_1\mathrm{Vect}_{\mathbb Q}$，右边只是离散的 $\mathbb Q$。直线的自同构群 $\mathbb Q^\times$ 消失了。反过来，$-1$ 又没有原像。这支箭头不是等价，所以 $\mathfrak D$ 不能降到 $0$-仿射。

## 沿圆走一圈 {#universal-trace}

到这里我们只算过 $Y$ 的维数。开篇里的线性算子又该放在哪里？若 $F\colon Y\xrightarrow{\sim}Y$ 可逆，把区间两端的 $Y$ 用 $F$ 认起来，便得到圆周上的局部系统。反过来，选一个切口读出纤维，沿正向走一圈，回到切口时的平行移动就是 $F$。由于 $S^1\simeq B\mathbb Z$，这正是自由环
$$
 (\mathcal L\mathfrak D)(R)=
 \operatorname{Map}(S^1,\mathfrak D(R))
$$
中的一个点。沿环取迹便给出我们还缺的那支函数
$$
 \operatorname{tr}\colon\mathcal L\mathfrak D\longrightarrow\mathbb A^1_0,
 \qquad(Y,F)\longmapsto\operatorname{tr}(F).
$$
常值环 $c(Y)=(Y,\mathrm{id}_Y)$ 满足 $\operatorname{tr}\circ c\simeq\dim$。一般的自同态也有迹，但把它绕成局部系统用到了可逆性。

在泛点处求值，也能直接看出我们选的是哪支函数。取一个小生象 $K$，让每个配边带上一支到 $K$ 的映射，沿切面黏合时连同映射一起黏合，得到 $\mathcal B(K)$。根据[带背景的一维配边假说](https://arxiv.org/pdf/1811.11654#page=15)，在带标记的正向点处求值，就得到 $K$ 上的一族可对偶对象。沿用刚才的预层计算，$\mathfrak D^K$ 由 $i_1\mathcal P(\mathcal B(K))$ 表示。一个圆上的标记就是一条自由环 $S^1\to K$，转动源圆给出同一配边的另一种参数化。因而
$$
 \operatorname{Map}_{\mathrm{Gest}}(\mathfrak D^K,\mathbb A^1_0)
 \simeq\operatorname{Free}_{\mathbb E_\infty}
 \bigl((\mathcal LK)_{h\mathbb T}\bigr).
$$

取 $K=S^1$，画一条带标记的圆。若标记绕了 $m$ 圈，从切口出发读到的就是 $F^m$，闭合后得到 $\operatorname{tr}(F^m)$。每个整数 $m$ 都会在常值环上给出维数，所以只凭这项检验还挑不出一次迹。我们用的是恒等标记 $\mathrm{id}_{S^1}$，即沿定向走一圈。拿有理直线上乘以 $2$ 的算子来检验。正走一圈得到 $2$，倒走一圈得到 $1/2$，走两圈则得到 $4$。

若还指定了函数限制到常值族后与 $\dim$ 的识别，也就指定了忘掉标记的那个圆与 $d$ 的识别。这等于在 $(\mathcal LK)_{h\mathbb T}\to B\mathbb T$ 上取 $d$ 处的同伦纤维，留下整个 $\mathcal LK$。固定下来的是源圆的参数，环在 $K$ 里经过哪一点仍然自由。

现在可以反过来问，若要求在常值环上得到刚才认出的标准圆周作用，能从所有 $\operatorname{tr}(F^m)$ 里挑出一次迹吗？

这里有两个圆。一个是画配边的源圆，另一个是局部系统所在的参数圆。在绕数 $m$ 的分支里，只看 $\gamma_b(z)=bz^m$ 这一族就够了。在 $1$ 处求值的纤维可缩，故这一族的包含是等价，而且与两个圆的旋转相容（见 [Steinebrunner，引理 5.9](https://arxiv.org/pdf/1811.11654#page=22)）。源圆转 $u$，参数圆转 $v$，标记变成 $v\gamma_b(u^{-1}z)$，也就是
$$
 b\longmapsto vbu^{-m}.
$$
要让标记不变，须有 $v=u^m$。譬如 $m=2$ 时，让参数圆走一圈，源圆只能跟着走半圈，最后停在了 $-1$。虽然每次转动都能选一个平方根，却没法沿整圈连续地选。

把这件事写成同伦商，就能看清“随旋转不变”要求的全部相容性。先对源圆取同伦商，得到 $\operatorname{tr}(F^m)$ 所在的分支。再对参数圆取同伦商。两个圆在相位 $b$ 上传递地作用，稳定子是 $\{(u,u^m)\}$。所以这个总空间是稳定子的分类空间，投到参数圆的分类空间就是
$$
 B\mathbb T\xrightarrow{\,B(u\mapsto u^m)\,}B\mathbb T.
$$
一份同伦相容的旋转不变结构就是这支映射的同伦截面。忘掉标记只留下源圆的 $u$，所以截面在 $\pi_2$ 上给出的整数 $k$ 正是常值环上的维数作用。截面条件要求 $mk=1$。

于是，正走一圈和倒走一圈分别给出标准作用和逆作用。指定图 2 测出的标准作用 $k=1$，便只剩 $m=1$，即 $\operatorname{tr}(F)$。这时上面的映射是等价，截面组成的生象可缩。这样，一次迹随旋转的不变性与维数上的圆周作用就接起来了（见 [HSS，定理 2.14 与备注 2.17](https://arxiv.org/pdf/1511.03589#page=13)）。

## 右模范畴的维数 {#right-modules}

回到 $Y=\mathrm{Mod}_A$。把 $\mathcal M=\mathrm{Pr}^L_{\mathrm{st},\mathbb U}$ 看成更大宇宙 $\mathbb V$ 中的小范畴，取 $R=i_1\mathcal P_{\mathbb V}(\mathcal M)$。这里 $\mathcal M$ 的态射保 $\mathbb U$-小余极限。用预层把整个 $\mathcal M$ 带进来，便不用要求 $A$ 在固定的 $1\mathrm{Pr}$ 中满足额外的紧性条件。在球谱上求值给出
$$
 R_0\simeq\operatorname{Map}_{\mathcal M}(\mathrm{Sp},\mathrm{Sp})
 \xrightarrow[\sim]{\ H\mapsto H(\mathbb S)\ }\mathrm{Sp}_{\mathbb U}^\simeq .
$$
于是带作用的维数由映射 $B\mathbb T\to\mathrm{Sp}^\simeq$ 给出。

要认出这是哪一个作用，先在结合环谱与双模组成的 Morita 范畴里给正向点赋值 $A$。圆上的取值是因子化同调 $\int_{S^1}A$（见 [Lurie，例 4.2.2](https://www.math.ias.edu/~lurie/papers/cobordism.pdf#page=92)）。再按[开篇的右模约定](/zh/notes/from-trace-to-thh/#noncommutative-thh)，把 $A$ 送到 $\mathrm{Mod}_A$，把左 $A$ 右 $B$ 的双模 $P$ 送到 $M\mapsto M\otimes_A P$。相对张量积的结合律给出复合的相容性，外张量积对应模范畴的 Lurie 张量积。这就把整个配边函子送进了 $\mathcal M$。

它在 $+$ 处的取值也是 $\mathrm{Mod}_A$。由一维配边假说，两个函子在整个单圆分支上等价。再用[圆周因子化同调与循环杠的等变比较](https://arxiv.org/pdf/2302.11702#page=4)，我们在 $\operatorname{Fun}(B\mathbb T,\mathrm{Sp})$ 里得到
$$
 \dim_{\mathcal M}(\mathrm{Mod}_A)(\mathbb S)
 \simeq\int_{S^1}A
 \simeq |B^{\mathrm{cy}}_\bullet(A)|.
$$

在四段弧上算一步。把切口从 $a_0$ 之前退到 $a_3$ 之前，读到 $(a_3,a_0,a_1,a_2)$。这一步只用了谱的对称张量积。现在才把头两段合起来，得到末面
$$
 d_3(a_0,a_1,a_2,a_3)=(a_3a_0,a_1,a_2).
$$
取矩阵单位 $a_3=E_{12}$、$a_0=E_{21}$，沿圆的次序相乘得到 $E_{11}$，反过来却是 $E_{22}$。这两个矩阵的普通迹都等于 $1$，在合并相邻弧段这一步却已分得出来。沿圆挪动切口，变的是从哪里开始读，谁紧跟在谁后面始终不变。

<nav class="trace-next" aria-label="合集">
  <a href="/zh/notes/from-trace-to-thh/">上篇 · 从线性代数的迹到拓扑 Hochschild 同调与 TC</a>
  <a href="/zh/notes/from-universal-dimension-to-higher-traces/">下篇 · 从泛维数到高阶迹</a>
</nav>

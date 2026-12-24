---
title: "从高阶迹看特征标"
slug: characters-from-higher-traces
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T00:00:00+08:00
isCJKLanguage: true
math: true
traceSeries: true
draft: false
description: "从三个点的置换算起，用圆上的平行移动读出一个特征标值，用方块的迹得到整支特征标，再由环的提升计算诱导、正交性与重数。"
tags:
  - 特征标
  - 表示论
  - 高阶迹
  - Gestalten
categories:
  - 数学
ShowToc: true
TocOpen: false
comments: true
---

<nav class="trace-path" aria-label="合集">
  <a href="/zh/notes/from-the-trace/">从线性代数的迹出发</a> <span>应用篇</span>
</nav>

在[上一篇的图 4](/zh/notes/from-universal-dimension-to-higher-traces/#square)里，我们把方块的上下两条边各自闭合，得到两个迹之间的一支箭头。一个群表示的全部特征标值，能不能也写成这样一支箭头？

先从矩阵算起。把三个点编上号，让它们的置换群 $S_3$ 作用在 $V=\mathbb C^3$ 上。置换 $g$ 把第 $j$ 个基向量 $e_j$ 送到 $e_{g(j)}$。这样得到的线性算子 $\rho(g)$ 满足 $\rho(gh)=\rho(g)\rho(h)$。一般地，群同态 $\rho\colon G\to\mathrm{GL}(V)$ 叫作 $G$ 在 $V$ 上的一个**表示**。当 $V$ 有限维时，给每个 $g$ 所对应的算子取迹，就得到这个表示的**特征标**
$$
 \chi_V(g)=\operatorname{tr}(\rho(g)).
$$

置换矩阵的第 $j$ 个对角元在 $g(j)=j$ 时等于 $1$，否则为零。所以迹就是不动点的个数。恒等置换固定三个点，对换固定一个，三循环一个也不固定。往后我们都按 $e,(12),(123)$ 的顺序记这三类置换上的取值，因而 $\chi_V=(3,1,0)$。

要得到一个负数，只须从 $V$ 里拿走一条直线。置换逐点固定常值直线 $L=\mathbb C(1,1,1)$，也保持坐标和为零的平面
$$
 W=\{(x_1,x_2,x_3)\mid x_1+x_2+x_3=0\}.
$$
算出三个坐标的均值，再从每个坐标里减去这个数，所得向量就落在 $W$ 里。于是 $V=L\oplus W$。选一组与这个分解相容的基，每个置换的矩阵就分成两个对角块。从 $\chi_V$ 逐项减去 $\chi_L=(1,1,1)$，便得
$$
 \chi_W=(2,0,-1).
$$

<figure id="trace-fig-6" class="trace-figure">
  <a href="/notebook/trace/zh/fig-char-triangle-splitting.svg" data-trace-view="image" aria-label="放大图6 · 在实零和平面内，三个基向量分别减去重心，恒等、对换、三循环的迹分别是二、零、负一">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-char-triangle-splitting.svg">
      <img src="/notebook/trace/zh/fig-char-triangle-splitting.svg" alt="在实零和平面内，三个基向量分别减去重心，恒等、对换、三循环的迹分别是二、零、负一" width="794" height="313" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 6　常值直线以外的迹。** 取 $b=(e_1+e_2+e_3)/3$，三个顶点 $u_j=e_j-b$ 就落在 $W$ 中坐标全为实数的平面里。对换固定一条轴，在垂直方向上乘 $-1$，迹为零。三循环把平面转过 $120^\circ$，迹是 $2\cos(120^\circ)=-1$。

从表示算出三个数只须取迹。倒过来，单看 $(3,1,0)$，还能读出 $L$ 和 $W$ 各出现了一次吗？

## 圆上的表示 {#character-on-loops}

先看这三个数为什么只要按共轭类来记。把群 $G$ 写成只有一个对象的群胚 $BG$，箭头就是群元素。于是
$$
 \operatorname{Rep}^{\mathrm{fd}}_{\mathbb C}(G)
 \simeq\operatorname{Fun}(BG,\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C}).
$$
函子在唯一的对象上取值 $V$，在箭头 $g$ 上取值 $\rho(g)$。由于 $g$ 有逆，每个这样的函子都取值于向量空间和同构组成的群胚。两个表示之间的自然变换则可以是任意与作用相容的线性映射。

在 $BG$ 中取一条自由环。选定一个切口，沿正向走一圈，就读到一支箭头 $g$。说得精确些，$S^1\simeq B\mathbb Z$，映射 $\gamma_g\colon S^1\to BG$ 把 $1\in\mathbb Z$ 送到 $g$。沿 $\gamma_g$ 拉回这个表示，得到一个圆上的局部系统，它的纤维是 $V$，走一圈的平行移动是 $\rho(g)$。所以特征标可以看成在带 $G$-丛的有向圆上取值的函数
$$
 \mathcal L BG
 \xrightarrow{\ \mathcal L\rho\ }
 \mathcal L\bigl((\mathsf{Vect}^{\mathrm{fd}}_{\mathbb C})^\simeq\bigr)
 \xrightarrow{\ \operatorname{tr}\ }\mathbb C.
$$
第一支箭头把环送到 $(V,\rho(g))$，第二支箭头取迹，得到 $\chi_V(g)$。

在切口处用 $h$ 改换平凡化，$g$ 就变成 $hgh^{-1}$。譬如用 $(123)$ 去共轭 $(12)$，读到的是 $(23)$，迹仍是 $1$。一般地，从 $g$ 到 $g'$ 的一支同构就是满足 $hg=g'h$ 的群元素 $h$。这也就算出了整个自由环路空间
$$
 \mathcal L BG\simeq G/\!/G
 \simeq\coprod_{[g]} BC_G(g),
 \qquad C_G(g)=\{h\in G\mid hg=gh\}.
$$
这里把复数看成离散的生象，所以 $\chi_V$ 在每个共轭类上为常数。这样的函数称为**类函数**。环 $g$ 的自同构群是它的中心化子 $C_G(g)$。下面算重数时，它的阶会出现在分母上。

## 带群作用的可对偶对象 {#group-actions}

回到[第一篇](/zh/notes/the-circle-in-the-trace/#universal-trace)的 $\operatorname{tr}\colon\mathcal L\mathfrak D\to\mathbb A^1_0$。带 $G$ 作用的可对偶对象由下面的 Gestalt 分类
$$
 \mathfrak D^{BG}(R)=\operatorname{Map}(BG,\mathfrak D(R)).
$$
例如取 $R=i_1\mathsf{Vect}_{\mathbb C}$，这里读到的就是有限维复表示和它们之间的同构。一般地，给定 $X\colon BG\to\mathfrak D(R)$，把一条环 $\gamma$ 送到 $X\circ\gamma$，再代入一次泛迹。让 $X$ 也变化，便得到
$$
 \begin{aligned}
 \chi_G\colon\mathfrak D^{BG}
 &\longrightarrow(\mathbb A^1_0)^{\mathcal L BG},\\
 X&\longmapsto
 \bigl(\gamma\mapsto\operatorname{tr}(X\circ\gamma)\bigr).
 \end{aligned}
$$
这里每一步都与换测试环相容。把 $BG$ 换成任意小生象 $A$，同一公式就给出可对偶局部系统的特征标。

固定 $R$，对求值映射 $BG\times\mathfrak D^{BG}(R)\to\mathfrak D(R)$ 取自由环。现在两个变量都能沿环走一圈。让第二个变量取常值环，再接上一次迹，便回到刚才的 $\chi_G$。也可以让第二个变量沿 $X$ 的一支 $G$-等变自等价 $F$ 走一圈，同时让第一个变量沿 $g$ 走一圈。记纤维上的群作用为 $\rho_X$，这时读到的是 $F\circ\rho_X(g)$，取值随之变成 $\operatorname{tr}(F\circ\rho_X(g))$。

## 两个迹之间的特征标 {#character-square}

刚才先选了一条环，再算这条环上的特征标值。回到开头的问题，能否一次取迹就得到整支特征标？

先看这支箭头的定义域。给 $\mathcal L BG$ 的每个连通分支配一个基向量，张成的复向量空间恰好是
$$
 \mathbb C[\pi_0\mathcal L BG]
 \simeq\mathrm{HH}_0(\mathbb C[G])
 =\mathbb C[G]/[\mathbb C[G],\mathbb C[G]].
$$
右边商去的是所有 $xy-yx$ 张成的线性子空间。由双线性，只须看 $x,y$ 都是群元素的情形。这时 $xy$ 和 $yx$ 共轭。反过来，同一个共轭类里两个元素的差 $hgh^{-1}-g$ 恰好是 $h$ 与 $gh^{-1}$ 的代数交换子。因此商空间里每个共轭类恰好给出一个基向量。把每个基向量送到相应的特征标值，线性延拓便得到从这个空间到 $\mathbb C$ 的映射。

一般地，取一个可表现对称幺半 $\infty$-范畴 $\mathcal C$，其张量积对每个变量都保余极限。对生象 $K$，记 $\mathbb 1[K]=\operatorname{colim}_K\mathbb 1$。给出一支 $\mathbb 1[K]\to Y$，等价于给出一族随 $K$ 变化的 $\mathbb 1\to Y$。在刚才的例子里，$\mathbb 1[\mathcal L BG]$ 便是以共轭类为基的复向量空间。

当 $K=\mathcal L A$ 时，这个对象本身就是一个迹。在可表现 $\mathcal C$-模范畴里，让 $\mathcal C[A]$ 表示由 $A$ 自由生成的模范畴，底层可写成 $\operatorname{Fun}(A,\mathcal C)$。把开篇的伸展用 $\mathcal C[-]$ 线性化，沿左腿拉回，再沿右腿作左 Kan 延拓。两份对角的自交是 $\mathcal L A$，所以
$$
 \operatorname{Tr}_{\mathcal C}(\mathrm{id}_{\mathcal C[A]})
 \simeq\mathbb 1[\mathcal L A].
$$
这正是 [Carmeli、Cnossen、Ramzi 和 Yanovski（CCRY）的定理 4.40](https://arxiv.org/pdf/2210.17364#page=46)。

给定一族可对偶对象 $X\colon A\to\mathcal C$。每一点 $a\colon *\to A$ 给出一个生成元 $a_!\mathbb 1$。由自由性，$X$ 延拓成 $\mathcal C$-线性函子
$$
 \bar X\colon\mathcal C[A]\longrightarrow\mathcal C,
 \qquad a_!\mathbb 1\longmapsto X_a.
$$
在 $A=BG$ 的例子里，若像开篇一样用右模来写 $\mathcal C[BG]$，那么 $\bar X(M)=M\otimes_{\mathbb 1[G]}X$，这里 $X$ 带左作用。正向环 $g$ 在右正则模上给出左乘 $g$ 的映射，张量后恰好给出 $X(g)$（见 [CCRY 引理 4.49](https://arxiv.org/pdf/2210.17364#page=50)）。

一般地，$\bar X$ 的右伴随在 $a$ 处取值为 $X_a^\vee\otimes-$，因而也保余极限且 $\mathcal C$-线性。这正是[给方块取迹所需的伴随条件](https://arxiv.org/pdf/2210.17364#page=42)。

固定 $Y\in\mathcal C$。若再给一族与平行移动相容的映射 $f_a\colon X_a\to X_a\otimes Y$，便有从 $\bar X$ 到 $T_Y\bar X$ 的自然变换，其中 $T_Y=(-)\otimes Y$。取 $Y=\mathbb 1$、$f=\mathrm{id}$ 就回到最初的例子。我们用这族 $f_a$ 填上图 7 上方的方块。

<figure id="trace-fig-7" class="trace-figure">
  <a href="/notebook/trace/zh/fig-char-conjugacy-hh0.svg" data-trace-view="image" aria-label="放大图7 · 下方的方块放入一条环，上方的方块放入局部系统。沿横向取迹，先由环选定输入，再用整支特征标求值">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-char-conjugacy-hh0.svg">
      <img src="/notebook/trace/zh/fig-char-conjugacy-hh0.svg" alt="下方的方块放入一条环，上方的方块放入局部系统。沿横向取迹，先由环选定输入，再用整支特征标求值" width="838" height="472" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 7　一条环上的取值。** 从下往上读。沿横向取迹，中间一行给出 $\mathbb 1[\mathcal L A]$。下方的方块选定一条环，上方的方块给出整支特征标 $\chi_f$。

下方的方块用到一条基于 $a$ 的环 $\gamma$。让 $a_!$ 沿它走一周，便有一支自等价 $\gamma_!$。由 [CCRY 推论 5.13](https://arxiv.org/pdf/2210.17364#page=60)，下方方块的迹恰好是环 $\gamma$ 指定的 $[\gamma]\colon\mathbb 1\to\mathbb 1[\mathcal L A]$。

再看上方的方块。$T_Y$ 是单位模范畴 $\mathcal C$ 的一支自函子，它的迹就是 $Y$。所以这一步得到
$$
 \chi_f=\operatorname{Tr}_{\mathcal C}(\bar X,f)
 \colon\mathbb 1[\mathcal L A]\longrightarrow Y.
$$

也可以先把两个方块接起来，再沿横向取迹。因为 $\bar X(a_!\mathbb 1)=X_a$，沿 $\gamma$ 的移动就变成 $X(\gamma)$，接着施用 $f_a$。迹保持方块的复合，故
$$
 \chi_f\circ[\gamma]\simeq
 \operatorname{tr}\bigl(
 X_a\xrightarrow{\,X(\gamma)\,}X_a
 \xrightarrow{\,f_a\,}X_a\otimes Y
 \,\big|\, X_a\bigr).
$$
这里沿 $X_a$ 收缩，留下 $Y$。这就是 [CCRY 第 57 页的命题 5.7](https://arxiv.org/pdf/2210.17364#page=57) 所给的逐点公式。[命题 5.14](https://arxiv.org/pdf/2210.17364#page=61) 还说明这个等价随 $\gamma$ 同伦相容。因此取 $Y=\mathbb 1$、$f=\mathrm{id}$，两种构造在整族环上给出同一个特征标。

拿开头的置换表示验算。下方的方块选出对换 $(12)$ 所在共轭类的基向量，上方的方块把这个基向量送到 $1$。若先把两个方块接起来，算的就是交换前两个基向量、固定第三个基向量的算子的迹，仍是 $1$。上一篇还要对诱导出的自等价取第二次迹。这里上下两边可以不同，第一次取迹就得到了我们要的箭头。

## 诱导与环的提升 {#induction}

把局部系统从一个空间换到另一个空间，特征标怎样跟着变？给定 $q\colon A\to B$，把 $B$ 上的局部系统拉回 $A$，特征标只须沿 $\mathcal Lq$ 限制。反过来，把 $A$ 上的 $X$ 沿 $q$ 作左 Kan 延拓，得到 $q_!X$。给定底空间上的一条环，怎样计算诱导后的特征标值？

按 [CCRY 推论 4.12](https://arxiv.org/pdf/2210.17364#page=35)，延拓后的函子是 $\bar X\circ q^*$。在图 7 里，这就相当于在上方的方块之前接上限制函子 $q^*$ 给出的方块。由[诱导公式，定理 5.20](https://arxiv.org/pdf/2210.17364#page=63)，有
$$
 \chi_{q_!X}\colon
 \mathbb 1[\mathcal L B]
 \xrightarrow{\ \operatorname{Tr}_{\mathcal C}(q^*)\ }
 \mathbb 1[\mathcal L A]\xrightarrow{\ \chi_X\ }\mathbb 1.
$$
这里需要 $q^*$ 在模范畴中有右伴随。也就是说，[右 Kan 延拓 $q_*$ 要保余极限且满足投影公式](https://arxiv.org/pdf/2210.17364#page=38)。限制函子从 $\mathcal C[B]$ 映到 $\mathcal C[A]$，所以取迹以后，第一支箭头也从 $B$ 这一边指向 $A$ 这一边。拿普通复表示算一算，就能看出一条环被送到了哪里。

以下的群都取有限群。先用有限维复表示来算。给定群同态 $\phi\colon H\to G$，令 $q=B\phi$，取 $H$ 的一个表示 $X$。诱导表示是
$$
 \operatorname{Ind}_\phi X
 =\mathbb C[G]\otimes_{\mathbb C[H]}X.
$$
取 $|G|$ 份 $X$ 的直和，按 $x\in G$ 编号。让 $h\in H$ 把第 $x$ 份中的向量 $v$ 送到第 $x\phi(h)^{-1}$ 份中的 $\rho_X(h)v$。对这个作用取余不变量，恰好把相对张量积要求的两种作用认同起来。

在复数域上，可以用平均投影 $P_H=|H|^{-1}\sum_{h\in H}h$ 把余不变量认作不变量。一个向量和它的平均在商里相等，而平均固定每一个不变向量。

用同样的平均也能核对诱导公式的条件。$q$ 的同伦纤维是有限群胚 $G/\!/H$，每个分支中任一点的自同构群都同构于 $\ker\phi$。在每个分支上取极限，只须取有限群的不变量。再把这些极限作有限直积，也就是作有限直和。平均投影同张量积相容，取不变量又与取余不变量同构，因而 $q_*$ 满足上面的条件。

现在让 $g\in G$ 左乘各项的编号。这个作用与 $P_H$ 交换，所以在投影像上取它的迹，等于在整个直和上取 $gP_H$ 的迹。算第 $h$ 项时，只有满足 $gx\phi(h)^{-1}=x$ 的项回到原位。每个这样的对角块的迹都是 $\chi_X(h)$。于是
$$
 \chi_{\operatorname{Ind}_\phi X}(g)
 =\frac1{|H|}\sum_{\substack{x\in G,\ h\in H\\x^{-1}gx=\phi(h)}}\chi_X(h).
$$

当 $H\subseteq G$ 时，给定 $x$，符合条件的 $h$ 至多有一个。它存在的充要条件是 $gxH=xH$。把 $x$ 换成同一左陪集的另一个代表，$h$ 只差一次共轭，特征标值不变。一个陪集有 $|H|$ 个代表，正好抵消分母，所以上式变成
$$
 \chi_{\operatorname{Ind}_H^G X}(g)
 =\sum_{xH\,:\,gxH=xH}\chi_X(x^{-1}gx).
$$
从 $xH$ 出发把环 $g$ 提升到 $BH$，终点是 $gxH$。只有闭合的提升才留下迹。

<figure id="trace-fig-8" class="trace-figure">
  <a href="/notebook/trace/zh/fig-char-lifts.svg" data-trace-view="image" aria-label="放大图8 · 对换使两条提升交换终点，只有从第三个点出发的提升闭合。恒等有三条闭合提升，三循环没有">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-char-lifts.svg">
      <img src="/notebook/trace/zh/fig-char-lifts.svg" alt="对换使两条提升交换终点，只有从第三个点出发的提升闭合。恒等有三条闭合提升，三循环没有" width="794" height="313" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 8　从三个不同的点出发。** 取 $H\subset S_3$ 为固定 $3$ 的子群。借 $xH\mapsto x(3)$，这张三重覆盖的纤维正好是开头的三个点。对平凡表示，每条闭合提升都贡献 $1$。

所以把 $H$ 的平凡表示诱导到 $S_3$，按恒等、对换、三循环的次序数闭合提升，又得到 $(3,1,0)$。沿用图 8 的编号，这个诱导表示就是开头的置换表示。

## 正交性与重数 {#orthogonality}

再把群同态换成 $G\to\{1\}$。沿 $p\colon BG\to *$ 诱导一个表示 $Z$，得到余不变量 $Z_G\simeq Z^G$。底空间只剩一条常值环，把它代入诱导公式，得到
$$
 \dim Z^G=\frac1{|G|}\sum_{g\in G}\chi_Z(g)
 =\sum_{[g]}\frac{\chi_Z(g)}{|C_G(g)|}.
$$
最后一步把同一共轭类的 $|G|/|C_G(g)|$ 项合在了一起。这就解释了为什么要记住自由环的自同构群。从 $BG$ 推到一点，每个共轭类的权重正是相应自同构群阶数的倒数。

不可约表示 $U$ 在 $V$ 里出现了几次？我们来算 $\operatorname{Hom}_G(U,V)$ 的维数。这个映射空间正是 $Z=U^\vee\otimes V$ 的不变子空间，因为 $g$ 在一支线性映射 $T$ 上作用为 $\rho_V(g)T\rho_U(g)^{-1}$。对偶表示的迹是 $\chi_U(g^{-1})$，再乘以 $\chi_V(g)$ 就是张量积的迹。代入平均公式，便有
$$
 \begin{aligned}
 \dim\operatorname{Hom}_G(U,V)
 &=\frac1{|G|}\sum_{g\in G}\chi_U(g^{-1})\chi_V(g)\\
 &=\langle\chi_U,\chi_V\rangle_G.
 \end{aligned}
$$
有限阶复矩阵的特征值都是单位根，所以 $\chi_U(g^{-1})=\overline{\chi_U(g)}$。若 $U,V$ 都不可约，Schur 引理说左边在两者同构时为 $1$，不同构时为 $0$。这就得到了[不可约特征标的正交性](https://arxiv.org/pdf/0901.0827#page=37)。

带着这个内积再看诱导公式。固定 $h$，若 $\phi(h)$ 与 $g$ 共轭，满足 $x^{-1}gx=\phi(h)$ 的 $x$ 恰有 $|C_G(g)|$ 个。把求和按 $H$ 的共轭类整理，得到
$$
 \frac{\chi_{\operatorname{Ind}_\phi X}(g)}{|C_G(g)|}
 =\sum_{[h]\,:\,[\phi(h)]=[g]}
 \frac{\chi_X(h)}{|C_H(h)|}.
$$
把映到同一共轭类的各项按权重相加，得到的正是带权的诱导特征标值。要同 $G$ 上的 $\chi_V$ 作内积，先把上式两边取复共轭，再乘 $\chi_V(g)$，对 $[g]$ 求和。右边每个 $[h]$ 只出现一次，乘上的恰是 $\chi_V(\phi(h))$。这便得到 Frobenius 互反公式
$$
 \langle\chi_{\operatorname{Ind}_\phi X},\chi_V\rangle_G
 =\langle\chi_X,\chi_{\operatorname{Res}_\phi V}\rangle_H .
$$

回到开头。$S_3$ 三个共轭类的大小是 $1,3,2$。由 $\chi_W=(2,0,-1)$ 得到
$$
 \langle\chi_W,\chi_W\rangle=\frac{4+0+2}{6}=1.
$$
由 [Maschke 定理](https://arxiv.org/pdf/0901.0827#page=33)，有限群的有限维复表示能分解成不可约表示的直和。若 $W$ 能分成两个非零子表示的直和，投影到这两项的等变自同态就线性无关，这会使自同态空间的维数至少为 $2$，与上式矛盾。因此 $W$ 不可约。现在只用 $\chi_V=(3,1,0)$ 就能算回
$$
 \langle\chi_L,\chi_V\rangle=\frac{3+3+0}{6}=1,\qquad
 \langle\chi_W,\chi_V\rangle=\frac{6+0+0}{6}=1.
$$
一份常值直线和一份零和平面的维数相加，正好是 $\chi_V(e)=3$。我们从三个数读回了 $V\simeq L\oplus W$。

## 从重数回到对象 {#multiplicities}

对普通有限维复表示，知道每一个不可约表示的重数，就知道了这个表示的同构类。在 Gestalten 里，表示本身也可以随测试环变化。这时，什么对象扮演重数空间的角色？

前面取 $\chi_G$ 只用了对偶。现在要取直和、作平均，还得给出复线性结构。令 $\Lambda=i_1\mathsf{Vect}_{\mathbb C}$，这里用的是所有普通复向量空间。只看带有指定映射 $\Lambda\to R$ 的测试环。以下用下标 $\Lambda$ 表示换到这个基底上，幂和积都在 $\operatorname{Gest}(\Lambda)$ 上取。

把复向量空间 $U$ 在 $R_1$ 里的像记作 $U_R$。选定这个基底后，$R_1$ 就是一个普通复线性范畴。事实上，固定 $Z\in R_1$，保余极限的函子 $U\mapsto U_R\otimes Z$ 有右伴随 $[Z,-]$，故
$$
 \operatorname{Map}_{R_1}(Z,X)
 \simeq\operatorname{Map}_{\mathsf{Vect}_{\mathbb C}}
 (\mathbb C,[Z,X]).
$$
右边是一个普通向量空间的底层集合，复合对两个变量分别线性。特别地，$R_0=\operatorname{End}_{R_1}(\mathbb 1)$ 是交换复代数。

从每个不可约复表示的同构类里选一个代表，组成有限集 $I$。给定 $R_1$ 中带 $G$ 作用的可对偶对象 $X$，对每个 $U\in I$，定义相应的**重数对象**
$$
 M_U(X)=(U_R^\vee\otimes X)^G.
$$
这里取的是对角作用下的不变量。可表现范畴里的幂等元都能分裂，因而仍可取平均幂等元的像。把幂等元与它的对偶同时分裂，便知可对偶对象的收缩项仍可对偶。换测试环时，这个分裂会保留下来，因而取 $M_U$ 也与换底相容。

现在来验算求值映射
$$
 \bigoplus_{U\in I}U_R\otimes M_U(X)\longrightarrow X.
$$
先用 $\operatorname{Hom}_{R_1}(Z,-)$ 检验每个重数对象。把对偶移到映射的另一边，再取不变量，就有
$$
 \operatorname{Hom}_{R_1}(Z,M_U(X))
 \cong\operatorname{Hom}_G
 \bigl(U,\operatorname{Hom}_{R_1}(Z,X)\bigr).
$$
因此，把 $\operatorname{Hom}_{R_1}(Z,-)$ 作用在整个求值映射上，得到的正是普通复表示 $\operatorname{Hom}_{R_1}(Z,X)$ 按不可约表示的分解。即使这个向量空间是无限维的，每个向量也都落在它的有限轨道张成的有限维子表示里。对每个 $Z$ 都得到同构，所以求值映射本身就是同构。

反过来，从任意一族可对偶对象 $N_U$ 作出 $\bigoplus_U U_R\otimes N_U$，再取第 $V$ 个重数对象，Schur 引理只留下 $N_V$。

这两个构造都与换测试环相容，取群胚核后便有相对 Gestalten 的等价
$$
 \boxed{\quad(\mathfrak D_\Lambda)^{BG}
 \simeq\prod_{U\in I}\mathfrak D_\Lambda.\quad}
$$
左边给出一个带 $G$ 作用的可对偶对象，右边给出一族不带群作用的可对偶对象。比如 $R=\Lambda$ 时，$M_U(X)$ 就是通常的重数空间 $\operatorname{Hom}_G(U,X)$。

## 特征标表的两组坐标 {#character-coordinates}

从刚才那个等价的两边出发，可以把同一个函数环算两次。记 $\mathcal O_G$ 为从 $(\mathfrak D_\Lambda)^{BG}$ 到 $\mathbb A^1_{0,\Lambda}$ 的相对标量函数环。具体说来，这样一个函数给每个 $X$ 指定一个 $R_0$ 中的值，随 $\Lambda$ 上的测试环映射自然变化。

先看左边。用第一篇带标记的配边范畴 $\mathcal B(BG)$，再换到基底 $\Lambda$ 上，得到表示环
$$
 A_G=\Lambda\sqcup i_1\mathcal P(\mathcal B(BG)).
$$
由于 $i_1$ 是全忠实左伴随，保持余积，第一层就是[复向量空间值的预层范畴](https://animarium.org/gestalten.pdf#page=8)
$$
 \begin{aligned}
 (A_G)_1
 &\simeq\mathsf{Vect}_{\mathbb C}\otimes\mathcal P(\mathcal B(BG))\\
 &\simeq\operatorname{Fun}\bigl(\mathcal B(BG)^{\mathrm{op}},
 \mathsf{Vect}_{\mathbb C}\bigr).
 \end{aligned}
$$
把空集所表示的预层复线性化，就得到 Day 卷积的单位。像第一篇那样在泛点处求值，再用线性 Yoneda 引理，便有
$$
 \mathcal O_G\cong(A_G)_0
 \cong\mathbb C\bigl[\pi_0\operatorname{Map}_{\mathcal B(BG)}
 (\varnothing,\varnothing)\bigr].
$$
一个连通的闭配边是一个带 $BG$ 标记的有向圆。源圆的旋转群连通，取同伦商不改变连通分支，所以这种圆按 $G$ 的共轭类编号。乘法是不交并，一个闭配边恰好指定每种圆各有几个。于是
$$
 \mathcal O_G\cong\mathbb C[x_{[g]}\mid [g]\in\pi_0\mathcal L BG],
 \qquad x_{[g]}(X)=\chi_X(g).
$$
方括号在这里是多项式环的记号。前面 $\mathrm{HH}_0$ 的基只取一个圆，这里还可以让许多圆同时出现。

再看右边。给出一族由 $I$ 编号的可对偶对象，就是用离散生象 $I$ 代替 $BG$ 作标记。一个连通的圆只能取 $I$ 里的一种颜色 $U$。它在重数对象上的取值是 $d_U(X)=\dim M_U(X)$。所以同一计算给出 $\mathcal O_G\cong\mathbb C[d_U\mid U\in I]$。

这两组变量怎样互换？对上节的直和分解取迹。利用迹对直和可加、对张量积可乘，得到第一式。再把第一式乘以 $\chi_U(g^{-1})$，对 $g$ 取平均，由正交性得到第二式。
$$
 \begin{aligned}
 x_{[g]}&=\sum_{U\in I}\chi_U(g)\,d_U,\\
 d_U&=\frac1{|G|}\sum_{g\in G}\chi_U(g^{-1})\,x_{[g]}.
 \end{aligned}
$$
两组变量都自由生成整个多项式环，过渡公式又都是线性的。因而**特征标表就是这两组坐标之间的可逆线性变换**。特别地，不可约复表示和共轭类一样多，不可约特征标构成全体类函数的一组基。

把第二式代回第一式，比较 $x_{[h]}$ 的系数。求和中与 $h$ 共轭的项都相同，合并后的权重正是 $1/|C_G(h)|$。左边只有 $x_{[g]}$，所以这个系数在 $[h]=[g]$ 时为 $1$，其余时候为 $0$。两边乘上 $|C_G(h)|$，再用共轭元素的中心化子等阶这一点，便得到列正交性
$$
 \sum_{U\in I}\chi_U(g)\chi_U(h^{-1})
 =\begin{cases}
 |C_G(g)|,&[g]=[h],\\
 0,&[g]\ne[h].
 \end{cases}
$$
右边正好是从环 $h$ 到环 $g$ 的同构个数。再用图 8 数闭合提升的办法算一遍。取对角子群 $\Delta G\subset G\times G$，把 $(a,b)\Delta G$ 认作 $ab^{-1}$。于是 $(g,h)$ 把编号 $x$ 送到 $gxh^{-1}$，闭合的提升恰好是那些满足 $gx=xh$ 的 $x$。这就是说，列正交公式的右边就是 $\operatorname{Ind}_{\Delta G}^{G\times G}\mathbb C$ 的特征标。

还可以倒过来问，什么样的复值类函数能作特征标？类函数 $a$ 来自有限维复表示，当且仅当每个 $\langle\chi_U,a\rangle_G$ 都是非负整数。必要性已由重数公式给出。反过来，不可约特征标构成一组基，按这些重数取直和，所得表示的特征标就恰好是 $a$。比如 $S_3$ 上只在单位元取 $1$、其余地方取 $0$ 的函数，算出的平凡表示重数是 $1/6$，所以它不可能是特征标。

在 $S_3$ 里，除去 $L$ 和 $W$，还有一个由置换矩阵的行列式给出的符号表示 $\varepsilon$，它的特征标是 $(1,-1,1)$。三个共轭类，三个互不同构的不可约表示，恰好列全。用图 9 的三行便可以检验任意一组三个数。

<figure id="trace-fig-9" class="trace-figure">
  <a href="/notebook/trace/zh/fig-char-coordinates/" data-trace-view="lab" aria-label="打开交互图9 · 在三个共轭类上的取值按自同构群阶数的倒数加权，再分别与三个不可约特征标配对，恢复重数">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-char-coordinates.svg">
      <img src="/notebook/trace/zh/fig-char-coordinates.svg" alt="在三个共轭类上的取值按自同构群阶数的倒数加权，再分别与三个不可约特征标配对，恢复重数" width="882" height="275" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 9　从特征标读回重数。** 三列依次是恒等、对换和三循环。在[交互图](/notebook/trace/zh/fig-char-coordinates/)里把开头的 $(3,1,0)$ 改成 $(1,0,0)$，比较三行算出的重数。

在 $\Lambda$ 上换测试环后，特征标仍能恢复每一个 $d_U$。可要是维数认不出重数对象呢？取带通常符号规则的超向量空间和偶线性映射，让 $G$ 平凡地作用在一条偶直线与一条奇直线的直和上。奇直线同自己交换时多出一个负号，所以这个对象的维数是 $1-1=0$。它和零对象有相同的特征标，却不同构。由两组坐标的计算，所有随 $\Lambda$ 上的测试环自然变化的标量函数都分不开这两个对象。

<nav class="trace-next" aria-label="合集">
  <a href="/zh/notes/from-universal-dimension-to-higher-traces/">上篇 · 从泛维数到高阶迹</a>
  <a href="/zh/notes/from-the-trace/">返回合集</a>
</nav>

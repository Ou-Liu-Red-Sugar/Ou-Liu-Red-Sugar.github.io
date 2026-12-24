---
title: "从泛维数到高阶迹"
slug: from-universal-dimension-to-higher-traces
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T00:00:00+08:00
isCJKLanguage: true
math: true
traceSeries: true
draft: false
description: "沿环面的一个方向取迹，会留下怎样的自态射？用一个方块和一个两点集检验第二次取迹的条件，再逐层构造高阶迹。"
tags:
  - 范畴迹
  - Gestalten
  - 高阶迹
categories:
  - 数学
ShowToc: true
TocOpen: false
comments: true
---

<nav class="trace-path" aria-label="合集">
  <a href="/zh/notes/from-the-trace/">从线性代数的迹出发</a> <span>Gestalten 与迹 · 二</span>
</nav>

把自由环函子作用在[上一篇的一次迹](/zh/notes/the-circle-in-the-trace/#universal-trace)上，得到
$$
 \mathcal L\operatorname{tr}\colon
 \mathcal L^2\mathfrak D\longrightarrow\mathcal L\mathbb A^1_0.
$$
要再用一次 $\operatorname{tr}$，我们需要 $\mathcal L\mathfrak D$ 的一个点，手上却只有标量生象里的一条环。这一步该怎么接？

回想开篇的两个例子。取 $\mathbb Q^2$ 的维数，得到有理数 $2$。在一般的域里，单看这个标量，连原来的空间有几维都未必知道。譬如在特征为 $3$ 的域上，二维空间和五维空间的维数给出同一个标量。对 $\mathrm{Mod}_A$ 取维数，再在球谱上求值，得到的 $\mathrm{THH}(A)$ 本身就是一个谱。假如这个谱可对偶，那么给它一支自映射，我们便可以在 $\mathrm{Sp}$ 中再取一次迹。我们得弄清两件事。怎样让第一次取迹的结果成为一个可对偶对象？作用在这个对象上的箭头又从哪里来？

## 两个圆周 {#two-circles}

先看输入。取一个小生象 $K$，用 $c_K\colon\mathfrak D\to\mathfrak D^K$ 表示取常值族的映射。把上一篇从泛维数里认出的生象记作 $P(K)$。它的一个点由一对 $(a,\eta)$ 给出
$$
 \begin{aligned}
 a&\colon\mathfrak D^K\to\mathbb A^1_0,\\
 \eta&\colon a\circ c_K\simeq\dim.
 \end{aligned}
$$
忘掉标记后，$a$ 所对应的配边只剩一个圆。指定的 $\eta$ 把它和泛维数的圆认了起来，于是能沿这个圆读出原来的标记。换句话说，
$$
 P(K)\simeq\operatorname{Map}(S^1,K).
$$
现在用 $P(K)$ 代替 $K$，让圆上的每一点都标着一条环，便有
$$
 P(P(K))\simeq
 \operatorname{Map}\bigl(S^1_s,\operatorname{Map}(S^1_t,K)\bigr)
 \simeq\operatorname{Map}(S^1_s\times S^1_t,K).
$$
给定这样的映射 $x$，让外圈上的点 $s$ 走一周，随它走的是一整条环 $t\mapsto x(s,t)$。把 $P$ 迭代 $n$ 次，参数空间就成了 $n$ 维环面。每一圈都来自同一个泛维数问题。

再看取值。沿内圈 $t$ 取完迹，怎样让结果落在一个还能谈对偶的范畴里？不妨沿着 Stefanich 环 $R$ 往上看一层。它的第二层满足
$$
 \underline{\operatorname{End}}_{R_2}(\mathbb 1)\simeq R_1.
$$
下划线表示取充实自态射对象。这里得到的是第一层的整个对称幺半范畴。第二层的一次迹是一支从单位到单位的态射，因而能在第一层找到一个对象来表示它。反过来，第一层的哪些对象能这样读成单位的一支自态射呢？

为了用上一篇的公式回答这个问题，我们引入[移位函子](https://animarium.org/gestalten.pdf#page=48) $\sigma$。新测试环 $\sigma R$ 的第一层是把 $R_2$ 忘到 $1\mathrm{Pr}$ 所得的对称幺半 $\infty$-范畴。在这个测试环上求一次迹，记为
$$
 \begin{aligned}
 E_2(R)&=\mathfrak D(\sigma R),\qquad
 V_1(R)=\mathbb A^1_0(\sigma R),\\
 t_2(R)&=\operatorname{tr}_{\sigma R}\colon
 \mathcal L E_2(R)\longrightarrow V_1(R).
 \end{aligned}
$$
这里的 $V_1(R)$ 是新测试环的第零层，也就是上面那个充实自态射范畴的全局点生象。沿用 $\kappa=\aleph_1$，在单点生象处求值，得到
$$
 V_1(R)\simeq
 \operatorname{Map}_{1\mathrm{Pr}}(\mathsf{An},R_1)
 \simeq (R_1^\kappa)^\simeq.
$$
从 $\mathsf{An}$ 出发的保余极限函子由它在单点处的值决定。要求它还保持 $\kappa$-紧对象，就须让单点的像是 $\kappa$-紧的，这个条件也足够了。所以从单位到单位的一态射对应第一层的一个 $\kappa$-紧对象。取群胚核以后，这些对象之间的等价以及更高同伦也都留了下来。

## 第一次迹上的箭头 {#square}

取 $K=E_2(R)$，给定一支从环面到 $K$ 的映射。在外圈上选定起点，沿内圈走一遍，读到一个可对偶对象 $X$ 和它的一支自等价 $F$。随着 $s$ 走完一周，$(X,F)$ 回到自身。沿外圈的平行移动给出 $X$ 上的一支自等价 $G$。要说明 $G$ 怎样把 $F$ 带回自身，还得指定一份比较
$$
 \alpha\colon GF\xrightarrow{\sim}FG.
$$
我们把复合写成 $GF=G\circ F$。从图 4 中方块的左下角出发，先横后纵读到 $GF$，先纵后横读到 $FG$。方块里填的是从第一条路到第二条路的一份指定同伦。

<figure id="trace-fig-4" class="trace-figure">
  <a href="/notebook/trace/zh/fig-04-square-to-torus.svg" data-trace-view="image" aria-label="放大图4 · 沿横向把两条 F 边各自闭合，方块给出上下两次取值之间的箭头，再沿纵向闭合这支箭头">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-04-square-to-torus.svg">
      <img src="/notebook/trace/zh/fig-04-square-to-torus.svg" alt="沿横向把两条 F 边各自闭合，方块给出上下两次取值之间的箭头，再沿纵向闭合这支箭头" width="888" height="291" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 4　外圈的平行移动。** 先黏左右两边，蓝色的两条横边各自成为一个圆。再黏上下两端，连接这两个圆的橙色箭头也闭合起来。

记 $\operatorname{Tr}(F)=t_2(R)(X,F)$。现在把 $t_2(R)$ 作用在外圈的整条闭路上。起点的像是 $\operatorname{Tr}(F)$，闭路的像就是这个对象的一支自等价，记作 $G_\alpha$。对 $t_2$ 取自由环，得到的正是这支映射
$$
 \begin{aligned}
 \mathcal L t_2\colon\mathcal L^2 E_2&\longrightarrow\mathcal L V_1,\\
 (X,F,G,\alpha)&\longmapsto
 \bigl(\operatorname{Tr}(F),G_\alpha\bigr).
 \end{aligned}
$$
只要 $\operatorname{Tr}(F)$ 可对偶，第二次取迹就有了输入，得到的标量是 $\operatorname{tr}(G_\alpha)$。

若要把 $G_\alpha$ 算出来，可以把图 4 中间的圆筒沿接缝剪开。接缝的一边用 $G$，另一边用它的逆等价。取这个逆等价作右伴随 $G^R$，相应的单位与余单位记为 $\eta\colon\mathrm{id}\Rightarrow G^RG$ 和 $\varepsilon\colon GG^R\Rightarrow\mathrm{id}$。按照 [Hoyois、Scherotzke 和 Sibilla（HSS）的式 (2.1)](https://arxiv.org/pdf/1511.03589#page=8)，得到的复合为
$$
 \begin{aligned}
 \operatorname{Tr}(F)
 &\xrightarrow{\operatorname{Tr}(\eta F)}
 \operatorname{Tr}(G^RGF)
 \xrightarrow{\sim}\operatorname{Tr}(GFG^R)\\
 &\xrightarrow{\operatorname{Tr}(\alpha G^R)}
 \operatorname{Tr}(FGG^R)
 \xrightarrow{\operatorname{Tr}(F\varepsilon)}
 \operatorname{Tr}(F).
 \end{aligned}
$$
插入 $G^RG$ 后，沿圆挪动切口，写在最左端的 $G^R$ 就移到了最右端。借 $\alpha$ 把 $GF$ 换成 $FG$，$G$ 和 $G^R$ 就又相邻了，这回用余单位把它们消去。若把 $\alpha$ 忘掉，第三支箭头便写不出来。

## 四条恒等边 {#identity-edges}

如果 $F$ 和 $G$ 都是恒等，第三步还会改变结果吗？

取 $R=i_1\mathsf{Vect}_{\mathbb Q}$，令 $U$ 是第二层的张量单位。单位的充实自态射范畴是 $\mathsf{Vect}_{\mathbb Q}$，其中 $\mathrm{id}_U$ 对应有理直线 $\mathbb Q$。这条直线是 $\kappa$-紧的，取 $\kappa$-紧对象构成的全子范畴时，它的所有自映射都保留下来。四个角都取 $U$，四条边都取 $\mathrm{id}_U$。现在 $GF$ 和 $FG$ 都是 $\mathrm{id}_U$，从它到自身的可逆二态射恰好是有理直线上的非零数乘。取
$$
 \alpha_\lambda=\lambda\,\mathrm{id}_{\mathbb Q},
 \qquad \lambda\in\mathbb Q^\times.
$$
在标准识别下，第一步的单位、第二步的循环换位和第四步的余单位给出的都是恒等映射。只有第三步还要看 $\lambda$ 的取值。沿横向取迹得到 $\mathbb Q$，外圈在这条直线上的作用便是乘 $\lambda$。再取一次迹，就得到
$$
 \operatorname{Tr}^{(2)}(\mathrm{id}_U,\mathrm{id}_U;\alpha_\lambda)
 =\operatorname{tr}_{\mathbb Q}(\lambda\,\mathrm{id}_{\mathbb Q})
 =\lambda .
$$

<figure id="trace-fig-5" class="trace-figure">
  <a href="/notebook/trace/zh/fig-05-constant-square-lambda/" data-trace-view="lab" aria-label="打开交互图5 · 四边固定，沿两个次序比较方块的两条复合路径，交换两轴使二态射反向">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-05-constant-square-lambda.svg">
      <img src="/notebook/trace/zh/fig-05-constant-square-lambda.svg" alt="四边固定，沿两个次序比较方块的两条复合路径，交换两轴使二态射反向" width="843" height="363" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 5　方块的两条路。** 在[交互图](/notebook/trace/zh/fig-05-constant-square-lambda/)里先把 $1$ 换成 $-1$，再选 $\lambda=2$，试试交换两轴。

从 $1$ 换到 $-1$ 时，四条边都没变。单改方块中间的比较，二重迹就从 $1$ 变成了 $-1$。若把两个坐标直接对调，原来的先横后纵就成了先纵后横。按同一约定读新方块，得用反方向的比较 $\alpha_\lambda^{-1}$。取 $\lambda=\pm1$ 时看不出差别，因为这两个数都等于自己的倒数。换轴前若是 $2$，换轴后就成了 $1/2$。这也说明挪动环面上的切口跟交换两个坐标是两件不同的事。

再试试 $\lambda=0$。零映射不可逆，这个方块已经不能给出环面到 $E_2(R)$ 的映射。可是前面的四步计算并没有用到 $\alpha$ 的逆。在 [HSS 的自同态范畴](https://arxiv.org/pdf/1511.03589#page=13)里，$(U,\mathrm{id}_U)$ 就是张量单位，因而可对偶。带零比较的松交换方块 $(\mathrm{id}_U,\alpha_0)$ 仍是它的一支自态射。第一次取迹给出直线上的零映射，第二次取迹得到 $0$。

## 两点集的检验 {#trace-domain}

刚才第二次取迹用到了有理直线可对偶。换一个测试环，即使方块的四条边和中间的比较全是恒等，第一次的迹还一定可对偶吗？

取绝对基底 $\mathbb P$，它的第二层是 $1\mathrm{Pr}$，第一层是以乘积为张量积的生象范畴 $\mathsf{An}$。取 $I=\{1,2\}$，在第二层考虑
$$
 X=\mathcal P(I)\simeq\mathsf{An}\times\mathsf{An}.
$$
由[预层范畴的张量积公式](https://animarium.org/gestalten.pdf#page=8)，$X\otimes X\simeq\mathcal P(I\times I)$。因此 $X\otimes X$ 的对象可以写成一个二行二列的生象矩阵。让 $X$ 与自己配对，余求值把单点送到对角矩阵，求值取矩阵对角上两项的不交并
$$
 *\longmapsto
 \begin{pmatrix} *&\varnothing\\ \varnothing&*\end{pmatrix},
 \qquad
 (M_{ij})\longmapsto M_{11}\sqcup M_{22}.
$$
这些函子都保余极限和 $\kappa$-紧对象。取 $X$ 的一个对象 $(A_1,A_2)$。像上一篇那样留一端不接，在第 $i$ 个位置得到 $\coprod_j\delta_{ij}\times A_j\simeq A_i$，其中 $\delta_{ij}$ 是刚才那个矩阵的第 $(i,j)$ 项。换一端也一样，因而 $X$ 可对偶。若把两端都接起来，交换两个指标并不改变余求值给出的对角矩阵，故
$$
 \operatorname{Tr}(\mathrm{id}_X)\simeq *\sqcup *\simeq I.
$$

回到 $\mathsf{An}$，试着给 $I$ 找个对偶。求值只能是到单点的映射，余求值则选出一对点。在三角复合里，输入的点随着求值被送到单点，输出总是余求值选好的那个点。所以这个自映射是常值。若它同伦于恒等，原来的生象就得可缩。两点集做不到。外圈留下的确实是两点集上的恒等映射，我们却没法在 $\mathsf{An}$ 里对它再取一次迹。

怎样把这次失败的情形筛掉？第一篇已算过，可对偶对象必为 $\kappa$-紧对象，因而 $\mathfrak D\hookrightarrow V_1$ 选出一些连通分支。对自由环也能作同样的筛选。取拉回
$$
 \mathfrak U_2=
 \mathcal L^2 E_2
 \times_{\mathcal L V_1}
 \mathcal L\mathfrak D.
$$
左边用 $\mathcal L t_2$ 把方块送到第一次迹及其自等价。右边把可对偶对象上的环看作 $\kappa$-紧对象上的环。给定方块，拉回只检验 $\operatorname{Tr}(F)$ 是否可对偶。若是，就能把 $(\operatorname{Tr}(F),G_\alpha)$ 当成 $\mathcal L\mathfrak D$ 的点，接上第一篇的 $\operatorname{tr}$。我们不必给方块另选一支箭头。

把图 5 中 $\lambda=2$ 的方块代进去，沿左边算出 $(\mathbb Q,2\,\mathrm{id}_{\mathbb Q})$。有理直线可对偶，这一对正好是右边的一个点，第二次取迹得到 $2$。刚才的两点集给出 $(I,\mathrm{id}_I)$。由于 $I$ 不可对偶，右边就没有相应的点。

## Gestalten 中的逐层取迹 {#successive-traces}

沿同一次序做下去。在第 $j$ 层用 $\sigma^{j-1}R$ 作测试环，把第一篇的两个点函子和一次迹移到相应的层上，记为
$$
 \begin{aligned}
 E_j&=\mathfrak D\circ\sigma^{j-1},&
 V_j&=\mathbb A^1_0\circ\sigma^j,\\
 t_j\colon\mathcal L E_j&\longrightarrow V_{j-1},&
 t_j(R)&=\operatorname{tr}_{\sigma^{j-1}R}.
 \end{aligned}
$$
这里 $j\geq 1$，$V_0=\mathbb A^1_0$。记 $C_j(R)=(\sigma^{j-1}R)_1$。同第二层的计算一样，先取 $R_{j+1}$ 中单位的充实自态射对象 $R_j$，再取它的全局点。用[自由模与遗忘的伴随](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=26)，一步步忘到 $1\mathrm{Pr}$，便有
$$
 \begin{aligned}
 V_j(R)&\simeq\operatorname{Map}_{j\mathrm{Pr}}(\mathbb 1,R_j)\\
 &\simeq\operatorname{Map}_{1\mathrm{Pr}}(\mathsf{An},C_j(R))
 \simeq(C_j(R)^\kappa)^\simeq.
 \end{aligned}
$$
于是每一层都有 $E_j\hookrightarrow V_j$。

以 $\mathfrak U_1=\mathcal L E_1$、$T_1=t_1$ 起步。给定 $j$ 个坐标圆，先沿最内圈取迹，余下 $j-1$ 个圈保持为参数。这一步是 $\mathcal L^{j-1}t_j$。若余下各圈给出的族落在 $\mathfrak U_{j-1}$ 中，就能继续取迹。故对 $j\geq 2$，令
$$
 \begin{aligned}
 \mathfrak U_j &=
 \mathcal L^j E_j
 \times_{\mathcal L^{j-1} V_{j-1}}\mathfrak U_{j-1},\\
 T_j&=T_{j-1}\circ\operatorname{pr}_2
 \colon\mathfrak U_j\longrightarrow\mathbb A^1_0.
 \end{aligned}
$$
右边用到的是上一步的包含
$\mathfrak U_{j-1}\hookrightarrow\mathcal L^{j-1} E_{j-1}\hookrightarrow\mathcal L^{j-1} V_{j-1}$。
拉回一个由若干连通分支组成的子生象，所得的仍是若干连通分支。每一步都在重复刚才对有理直线和两点集所做的检验。

这些拉回可以直接在 Gestalten 里作。为看清这一点，记 $h_A(R)=\operatorname{Map}_{\mathrm{StRing}}(A,R)$。第一篇已经给出了 $\mathfrak D$ 的表示环。从一个点生成自由交换幺半生象，再对它应用 $i_0$，就得到 $\mathbb A^1_0$ 的表示环。先看移位怎样改变表示环。

令 $\mathbb P_k=\sigma^k\mathbb P$。由 [Scholze 的命题 6.4](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=49)，移位时若一并记下结构映射，就有等价
$$
 \bar\sigma_k\colon\mathrm{StRing}
 \xrightarrow{\sim}\mathrm{StRing}_{\mathbb P_k/}.
$$
忘掉结构映射的函子有左伴随，这个左伴随把 $A$ 送到 $\mathbb P_k\to\mathbb P_k\sqcup A$。所以 $h_A\circ\sigma^k$ 仍可表，把这支箭头沿 $\bar\sigma_k$ 的逆送回去，就得到了表示环。再对 $h_A$ 取自由环，相当于把 $A$ 换成它与生象 $S^1$ 的张量。

最后，点函子的同伦拉回由表示环的同伦推出表示。以两次取迹为例，若 $\mathcal L^2 E_2$、$\mathcal L V_1$ 和 $\mathcal L\mathfrak D$ 的表示环依次是 $A$、$B$ 和 $C$，那么拉回中的两支箭头在环上就成了 $A\leftarrow B\to C$。分别从 $A$ 和 $C$ 映到 $R$，再给出两支映射限制到 $B$ 后的认同，就得到
$$
 \operatorname{Map}_{\mathrm{StRing}}(A\sqcup_B C,R)
 \simeq\mathcal L^2 E_2(R)
 \times_{\mathcal L V_1(R)}\mathcal L\mathfrak D(R),
$$
可见 $A\sqcup_B C$ 表示的正是 $\mathfrak U_2$。同样的办法把每一次检验都写成了 Gestalten 中的拉回。

## 完全可对偶对象上的高阶迹 {#higher-trace}

有没有一类对象，只要 $n$ 维环面上的族在其中取值，我们就能把迹取到底？在第 $n$ 层取完全可对偶对象就够了。为了同 [HSS 的迭代迹](https://arxiv.org/pdf/1511.03589#page=13)作比较，我们把这里用的高阶范畴指明。

令 $\mathcal C_0(R)=R_0$。当 $j\geq1$ 时，记 $\mathcal C_j(R)$ 为从 $R_j$ 取出的对称幺半 $(\infty,j)$-范畴。对象取 $C_j(R)$ 的 $\kappa$-紧对象。给定两个对象，先取它们之间的充实态射对象。它属于 $(j-1)\mathrm{Pr}$，接着对它用同一个办法，直到第零层的生象。也就是说，每一层都取上面计算全局点时出现的 $\kappa$-紧对象。由同一个全局点公式和[充实伴随](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=27)，充实态射对象的全局点正好给出原来的映射生象。所以把 $\mathcal C_j(R)$ 忘到 $(\infty,1)$-范畴，得到的就是 $C_j(R)^\kappa$。

逐层取 $\kappa$-紧对象，为什么还能保留复合？复合与张量积由多重线性函子给出。[两个 $\kappa$-紧对象的张量积仍是 $\kappa$-紧对象](https://animarium.org/gestalten.pdf#page=8)，随后作用在张量积上的函子也保 $\kappa$-紧对象，因而每一层都能把这些运算限制到所选的对象上。将各个求值映射代入多重线性函子，再取充实伴随，就得到态射对象上的运算。复合与单位的相容性来自同一伴随（参见[充实的变换](https://arxiv.org/pdf/1312.3178#page=43)）。特别地，单位的充实自态射对象是 $R_{j-1}$，所以
$$
 \Omega\mathcal C_j(R)\simeq\mathcal C_{j-1}(R).
$$

记 $\mathfrak D_j(R)$ 为 $\mathcal C_j(R)$ 中完全可对偶对象组成的群胚核，$\mathfrak D_1=\mathfrak D$，并约定 $\mathfrak D_0=\mathbb A^1_0$。完全可对偶的条件允许我们在[有对偶和各级伴随的子范畴](https://arxiv.org/pdf/1511.03589#page=23)里计算。给定完全可对偶对象上的一支自等价，它和它的逆都在这个子范畴里。用来算迹的余求值、交换与求值也在其中。因此它们复合而成的迹就落在这个子范畴的单位自态射范畴里。在那里，原来高一阶的伴随恰好提供下一层所需的对偶和伴随。以 $j=2$ 为例，迹是一支从单位到单位的一态射，它的伴随就是它在第一层的对偶。

于是一次迹在这些点上限制为
$$
 \tau_j\colon\mathcal L\mathfrak D_j\longrightarrow\mathfrak D_{j-1}.
$$
它把环和环之间的路径一起送到下一层。例如从第三层出发，沿内圈取完迹，余下两个圆仍然给出一个方块，中间那份比较也保留了下来。若只记三支在同伦范畴里彼此交换的箭头，就无法做这件事。

这说明 $\mathcal L^n\mathfrak D_n$ 落在 $\mathfrak U_n$ 里。把 $T_n$ 限制到这些点上，便有
$$
 \begin{aligned}
 \operatorname{Tr}^{(n)}
 &=\tau_1\circ\mathcal L\tau_2\circ\cdots
   \circ\mathcal L^{n-1}\tau_n,\\
 \operatorname{Tr}^{(n)}&\colon
 \mathcal L^n\mathfrak D_n\longrightarrow\mathbb A^1_0.
 \end{aligned}
$$
这就是环面上的高阶迹。在这个范围内，每一圈的自等价都可以用逆等价作伴随。沿其余各圈作平行移动，对偶和伴随也一起移过去。这就给出了 [HSS 的迭代构造](https://arxiv.org/pdf/1511.03589#page=13)在可逆情形下所需的资料。

再看图 5 中 $\lambda=2$ 的方块。作拉回时，我们沿外圈读到有理直线上的一支自等价。HSS 把这个方块看作 $(U,\mathrm{id}_U)$ 的一支自态射，对它用四步公式，留下的正是同一支自等价，即乘以 $2$。接下来两边都在这条直线上取迹，得到 $2$。

为什么这种比较对整族都成立？按 [HSS 的定义 2.9](https://arxiv.org/pdf/1511.03589#page=12)，把一次迹限制到群胚核上，就是对泛自等价取迹。在第一篇的带标记配边里，这支泛自等价由正向走一圈给出。两边在同一泛点处取同一个圆上的值。由泛性质，随参数变化的全部高阶同伦也一致。图 4 的 $G_\alpha$ 就是其中一条路径的像。再按同一次序迭代，得到的正是 HSS 高阶迹在这些资料上的限制。图 5 中的零映射给出了超出这个范围的例子。

第一篇还算过，对源圆的旋转取同伦商后，绕数为 $1$ 的标记所在的分支可缩。这也就认出了 [HSS 定理 2.14 所用的一次迹的圆周不变结构](https://arxiv.org/pdf/1511.03589#page=14)。在逐层的拉回里，最内圈在底和 $\mathfrak U_{j-1}$ 上的作用都是平凡的。上面的不变结构正好让取迹的映射与这个作用相容。其余各圈只作参数，仍可各自旋转。逐次作带作用的拉回，就得到了 $T_n$ 在环面平移下同伦相容的不变结构。限制到完全可对偶对象上，这与 [HSS 的备注 2.16](https://arxiv.org/pdf/1511.03589#page=14) 相符。把 $2$ 变成 $1/2$ 的换轴不在这些平移里。

再看图 4。若上下两条边属于两个不同的对象，第一次取迹仍可把合适的方块送到两个迹之间的一支箭头。[应用篇](/zh/notes/characters-from-higher-traces/)里，一个表示的全部特征标值将由这样的一支箭头同时给出。

<nav class="trace-next" aria-label="合集">
  <a href="/zh/notes/the-circle-in-the-trace/">上篇 · 迹里的圆周</a>
  <a href="/zh/notes/characters-from-higher-traces/">下篇 · 从高阶迹看特征标</a>
</nav>

---
title: "从泛维数到高阶迹"
slug: from-universal-dimension-to-higher-traces
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T18:00:00+08:00
isCJKLanguage: true
math: true
traceSeries: true
draft: false
description: "把松交换方块两次封口成环面，用相对移位下的两点集反例暴露可对偶性的丢失，再对照出口逐层拉回定义域与完全可对偶对象的迹稳定性。"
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

在[开篇](/zh/notes/from-trace-to-thh/#noncommutative-thh)与[上一篇](/zh/notes/the-circle-in-the-trace/)里，我们在两类范畴中算过一次迹，落点截然不同：在普通有理向量空间范畴 $\mathsf{Vect}_{\mathbb Q}$ 里，$\mathbb Q^2$ 取完迹是一个有理数 $2$（若在特征为 $3$ 的域 $\mathbb F_3$ 上，二维空间与五维空间的维数更是合并成同一个标量 $2\in\mathbb F_3$），过程到此为止；而在可表现稳定范畴组成的 $(\infty,2)$-范畴 $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$ 里，右模范畴 $\mathrm{Mod}_A$ 取完维数并在球谱上求值，得到的 $\mathrm{THH}(A)$ 本身仍是一个**谱对象** $\mathrm{THH}(A)\in\mathrm{Sp}$。假如这个谱在 $\mathrm{Sp}$ 里也恰巧可对偶，再给它配上一支自同态，我们就能在 $\mathrm{Sp}$ 里对它取**第二次迹**。

把这件事放到一般的对称幺半 $(\infty,2)$-范畴 $\mathcal C$ 里看，就引出了**高阶迹**。设 $X\in\mathcal C$ 是 $1$-可对偶对象，$F\colon X\to X$ 是它的一支一态射。第一次取迹得到张量单位 $\mathbb 1_{\mathcal C}$ 的一支一态射，也就是低一层的**单位充实自态射 $(\infty,1)$-范畴** $\Omega\mathcal C\coloneqq\underline{\operatorname{End}}_{\mathcal C}(\mathbb 1_{\mathcal C})$ 中的一个对象，记作大写 $\operatorname{Tr}(F)\in\Omega\mathcal C$（以区别于最终落入第 $0$ 层自同态生象的 $\operatorname{tr}$）。只有站在 $\Omega\mathcal C$ 里再对它的单位对象 $\mathrm{id}_{\mathbb 1_{\mathcal C}}$ 取一次自同态生象，才会降到第 $0$ 层的二态射**自同态生象** $\Omega^2\mathcal C\coloneqq\operatorname{Map}_{\Omega\mathcal C}(\mathrm{id}_{\mathbb 1_{\mathcal C}},\mathrm{id}_{\mathbb 1_{\mathcal C}})$。要想在 $\Omega\mathcal C$ 里对 $\operatorname{Tr}(F)$ 再取一次迹落入 $\Omega^2\mathcal C$，除了要求 $\operatorname{Tr}(F)$ 自身在 $\Omega\mathcal C$ 中可对偶外，还得先回答一个问题：作用在 $\operatorname{Tr}(F)$ 身上的那支一态射从哪里来？

## 方块的两次封口与高阶迹 {#square}

[Hoyois、Scherotzke 与 Sibilla（HSS）](https://arxiv.org/pdf/1511.03589#page=8)给出的输入是一块**填有二态射的松交换方块** $(X;F,G,\alpha)$：在横边放入一态射 $F\colon X\to X$（无须可逆），在竖边给出一支拥有右伴随 $G^R$ 的一态射 $G\colon X\to X$（当 $G$ 是自等价时，可直接取逆等价 $G^R=G^{-1}$），并在方块内部指定一支比较两条复合路径的二态射（同样无须可逆）
$$
 \alpha\colon GF\Longrightarrow FG,
$$
其中复合简记为 $GF=G\circ F$：从图 4 左侧方块的左下角出发，先横后纵读到 $GF$，先纵后横读到 $FG$。

<figure id="trace-fig-4" class="trace-figure">
  <a href="/notebook/trace/zh/fig-04-square-to-torus.svg" data-trace-view="image" aria-label="放大图4 · 沿横向把两条 F 边各自闭合，方块给出上下两次取值之间的箭头，再沿纵向闭合这支箭头">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-04-square-to-torus.svg">
      <img src="/notebook/trace/zh/fig-04-square-to-torus.svg" alt="沿横向把两条 F 边各自闭合，方块给出上下两次取值之间的箭头，再沿纵向闭合这支箭头" width="888" height="291" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 4　从方块到环面的两次取迹。** 先黏合左右两条竖边（图中记作第 $2$ 层沿内圈 $t$ 取迹并保留外圈参数的 $\mathcal L t_2$），上下两条蓝色 $F$ 边各自闭合成圆 $\operatorname{Tr}(F)$，竖边 $G$ 连同 $\alpha$ 变成连接两圆的橙色箭头 $G_\alpha$；再黏合上下两端（第 $1$ 层沿外圈 $s$ 取迹 $t_1$），当边界均为等价时圆筒首尾封口成环面，算出 $\operatorname{tr}(G_\alpha)$。

{{< definition id="def-double-trace" title="松交换方块的一次诱导态射与二重迹（HSS）" >}}

设 $\mathcal C$ 是对称幺半 $(\infty,2)$-范畴，$(X;F,G,\alpha)$ 为 $1$-可对偶对象 $X\in\mathcal C$ 上的松交换方块，记伴随 $G\dashv G^R$ 的单位为 $\eta\colon\mathrm{id}_X\Rightarrow G^R G$、余单位为 $\varepsilon\colon G G^R\Rightarrow\mathrm{id}_X$。方块在第一次迹对象上诱导的一态射 $G_\alpha\colon\operatorname{Tr}(F)\to\operatorname{Tr}(F)$（见 [HSS 式 (2.1)](https://arxiv.org/pdf/1511.03589#page=8)）定义为 $\Omega\mathcal C$ 中的四步复合
$$
 \begin{aligned}
 \operatorname{Tr}(F)
 &\xrightarrow{\operatorname{Tr}(\eta F)}
 \operatorname{Tr}(G^R G F)
 \xrightarrow{\sim}
 \operatorname{Tr}(G F G^R)\\
 &\xrightarrow{\operatorname{Tr}(\alpha G^R)}
 \operatorname{Tr}(F G G^R)
 \xrightarrow{\operatorname{Tr}(F\varepsilon)}
 \operatorname{Tr}(F).
 \end{aligned}
$$
当 $\operatorname{Tr}(F)$ 在低一层充实自态射范畴 $\Omega\mathcal C$ 中可对偶时，再对 $G_\alpha$ 取一次迹，就落在第 $0$ 层的二态射自同态生象里，称为该方块的**二重迹**
$$
 \operatorname{Tr}^{(2)}(X;F,G,\alpha)
 \;\coloneqq\;\operatorname{tr}_{\Omega\mathcal C}(G_\alpha)
 \;\in\;\Omega^2\mathcal C
 \;=\;\operatorname{Map}_{\Omega\mathcal C}\bigl(\mathrm{id}_{\mathbb 1_{\mathcal C}},\mathrm{id}_{\mathbb 1_{\mathcal C}}\bigr).
$$
{{< /definition >}}

在定义式的四步复合里，先借单位 $\eta$ 插入一对 $G^R G$，再沿一次迹的圆周循环换位把左端的 $G^R$ 挪到右端；接着用方块中央的 $\alpha$ 把 $GF$ 换成 $FG$，使 $G$ 与 $G^R$ 重新相邻，最后用余单位 $\varepsilon$ 把 $G G^R$ 消去——倘若丢掉方块内部的 $\alpha$，第三支箭头便无从落笔。推广到对称幺半 $(\infty,n)$-范畴 $\mathcal C$ 时，HSS 用多重松图式族记录携带完整高阶相容资料的 $n$ 维输入，按选定方向逐层封口（$\mathcal C\leadsto\Omega\mathcal C\leadsto\cdots\leadsto\Omega^n\mathcal C$），依次给出 **$n$ 重迹** $\operatorname{Tr}^{(n)}$。

当场拿四条边全是恒等的方块试算一次，就能看清方块中央的二态射 $\alpha$ 怎样独自左右二重迹。取一座单位充实自态射范畴满足 $\Omega\mathcal C\simeq\mathsf{Vect}_{\mathbb Q}$ 的对称幺半 $(\infty,2)$-范畴（例如有理线性可表现范畴层），记其张量单位为 $U$。在 $\Omega\mathcal C\simeq\mathsf{Vect}_{\mathbb Q}$ 中，恒等一态射 $\mathrm{id}_U$ 对应一维有理直线 $\mathbb Q$。令方块四角都放 $U$，四条边都取 $F=G=\mathrm{id}_U$，此时 $GF$ 与 $FG$ 都是 $\mathrm{id}_U$，两者之间的二态射就是有理直线 $\mathbb Q$ 上的数乘映射
$$
 \alpha_\lambda\;=\;\lambda\,\mathrm{id}_{\mathbb Q},
 \qquad \lambda\in\mathbb Q.
$$
代入四步公式：第一步伴随单位、第二步循环换位与第四步伴随余单位在标准识别下全都是 $\mathbb Q$ 上的恒等映射，唯独第三步乘上了 $\lambda$。于是第一次横向封口算出直线 $\mathbb Q$ 连同其上的数乘算子 $G_{\alpha_\lambda}=\lambda\,\mathrm{id}_{\mathbb Q}$；因 $\mathbb Q$ 在 $\mathsf{Vect}_{\mathbb Q}$ 中可对偶，第二次纵向封口直接算出
$$
 \operatorname{Tr}^{(2)}(\mathrm{id}_U,\mathrm{id}_U;\alpha_\lambda)
 \;=\;\operatorname{tr}_{\mathbb Q}(\lambda\,\mathrm{id}_{\mathbb Q})
 \;=\;\lambda.
$$

<figure id="trace-fig-5" class="trace-figure">
  <a href="/notebook/trace/zh/fig-05-constant-square-lambda/" data-trace-view="lab" aria-label="打开交互图5 · 四边固定，沿两个次序比较方块的两条复合路径，交换两轴使二态射反向">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-05-constant-square-lambda.svg">
      <img src="/notebook/trace/zh/fig-05-constant-square-lambda.svg" alt="四边固定，沿两个次序比较方块的两条复合路径，交换两轴使二态射反向" width="843" height="363" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 5　四条恒等边与坐标交换。** 在[交互图](/notebook/trace/zh/fig-05-constant-square-lambda/)中依次切换 $\lambda=1,-1,2,0$，并在 $\lambda\neq 0$ 时点击交换两轴，观察诱导算子与二重迹的变化。

这一个算例把高阶迹的三项行为同时摆到了台面上：

- **高阶比较决定迹值**：把 $\lambda$ 从 $1$ 改成 $-1$，方块的四个顶点与四条边分毫未动，二重迹却从 $1$ 变成了 $-1$。只看底层同伦交换图无法区分这两个方块。

- **可逆比较下交换两轴会取逆**：当中央二态射 $\alpha$ **可逆**时（对应 $\lambda\in\mathbb Q^\times$），对调横纵两个坐标轴（图 5 右）会使原先的“先横后纵”与“先纵后横”互换位置；按同一定向约定重读对调后的方块，就得改填逆二态射 $\alpha_\lambda^{-1}=\alpha_{1/\lambda}$。取 $\lambda=\pm 1$ 时倒数仍是自身，看不出差异；取 $\lambda=2$ 时，换轴前算出 $2$，换轴后变成 $1/2$——说明在环面上平移切口与对调两个坐标轴是两件不同的事。若 $\alpha$ 不可逆，则不存在 $\alpha^{-1}$，不能按这一方式对调两轴。

- **不可逆零比较照样有 HSS 二重迹**：取 $\lambda=0$ 时，零映射 $\alpha_0=0$ 没有逆，既无法把两条复合路径等同成环面上的可逆平行移动，也无法对调两轴；可前面的四步公式从头到尾没有用到 $\alpha$ 的逆：在 [HSS 的带自同态范畴](https://arxiv.org/pdf/1511.03589#page=13)里，$(U,\mathrm{id}_U)$ 作为张量单位依然可对偶，松交换方块 $(\mathrm{id}_U,\alpha_0)$ 经第一次取迹给出零映射 $0\colon\mathbb Q\to\mathbb Q$，第二次取迹照常算出 $0$。

## 从一次泛迹往上推：环面局部系与碰壁 {#torus-local-systems}

回到图 4：只有当四条边 $F,G$ 与中央比较 $\alpha$ 全部可逆时，把方块的左右两边与上下两边分别黏合，才会拼成二维环面 $T^2=S^1_s\times S^1_t$ 上的局部系。接下来我们在 Gestalten 中借自由环函子展开的构造，首先针对这类由**可逆一态射、可逆比较同伦及完整高阶相容资料**组成的**环面局部系**。它是 HSS 一般高阶迹输入的一个特殊子类；一般的 HSS 高阶迹还允许非可逆自同态与非可逆比较二态射——图 5 中的零比较 $\alpha_0=0$ 就是一个判别样本，它能按 HSS 公式算出二重迹 $0$，却构不成环面局部系，因而不落在自由环函子刻画的环面局部系空间里。

在这个可逆环面局部系的范围内，我们在[上一篇结尾](/zh/notes/the-circle-in-the-trace/#universal-trace)已经用泛维数造出了一次泛迹
$$
 \operatorname{tr}\colon\mathcal L\mathfrak D\longrightarrow\mathbb A^1_0,
$$
能不能顺着它直接把 $n$ 维环面 $T^n=(S^1)^n$ 参数族与环面上的高阶泛迹在 Gestalten 里一并推出来？

单看参数空间，$T^n=(S^1)^n$ 的确是从泛维数里自动长出来的。回顾上一篇末尾的单圆同伦纤维：任取小生象 $K$，把满足“沿常值族 $c_K\colon\mathfrak D\to\mathfrak D^K$ 限制后与 $\dim$ 等同”的自然标量函数对 $(a,\eta)$（其中 $a\colon\mathfrak D^K\to\mathbb A^1_0$，$\eta\colon a\circ c_K\simeq\dim$）收集为生象 $\mathcal P_{\dim}(K)$。由于 $\dim\in B\mathbb T$ 落在单圆连通分支 $m=1$ 上，忘标记投射在单圆 $d$ 处的同伦纤维直接由 [Borel 纤维序列](/zh/notes/the-circle-in-the-trace/#def-borel) $\mathcal LK\to(\mathcal LK)_{h\mathbb T}\to B\mathbb T$ 给出：
$$
 \mathcal P_{\dim}(K)
 \;\simeq\;\operatorname{hofib}_d\Bigl((\mathcal LK)_{h\mathbb T}\longrightarrow B\mathbb T\Bigr)
 \;\simeq\;\operatorname{Map}(S^1,K)\;=\;\mathcal LK.
$$
小生象映射 $K\to K'$ 先反变拉回 $\mathfrak D^{K'}\to\mathfrak D^K$、再预合成到标量函数 $a$ 上，使 $\mathcal P_{\dim}\colon\mathsf{An}\to\mathsf{An}$ 成为协变自函子。把目标 $K$ 换成 $\mathcal P_{\dim}(K)$——相当于在外圈圆周 $S^1_s$ 的每一点 $s$ 上都挂一条内圈闭路 $t\mapsto x(s,t)$——迭代两次就给出环面映射空间
$$
 \mathcal P_{\dim}\bigl(\mathcal P_{\dim}(K)\bigr)
 \;\simeq\;\operatorname{Map}\bigl(S^1_s,\operatorname{Map}(S^1_t,K)\bigr)
 \;\simeq\;\operatorname{Map}(S^1_s\times S^1_t,K)
 \;=\;\mathcal L^2 K,
$$
连做 $n$ 次便得到带坐标次序的 $n$ 维环面映射空间 $\mathcal P_{\dim}^{\circ n}(K)\simeq\operatorname{Map}((S^1)^n,K)=\mathcal L^n K$。注意作为生象映射空间，$\mathcal L^n K=\operatorname{Map}((S^1)^n,K)$ 自动把 $(S^1)^n$ 各维胞腔上的全体高阶相容同伦完整打包在内，远超一幅只在普通立方体骨架上画几支交换箭头的粗略图式。

更诱人的是，$\operatorname{tr}\colon\mathcal L\mathfrak D\to\mathbb A^1_0$ 左边的 $\mathcal L=(-)^{S^1}$ 恰好就是取自由环的 $\mathrm{Gest}$ 自函子。直接对 $\operatorname{tr}$ 施用一次 $\mathcal L$，马上得到态射
$$
 \mathcal L\operatorname{tr}\colon
 \mathcal L^2\mathfrak D\longrightarrow\mathcal L\mathbb A^1_0.
$$
左边已经是环面族 $\mathcal L^2\mathfrak D=\mathfrak D^{(S^1)^2}$，右边也只剩一层 $\mathcal L$；看似只需在后面再接一次 $\operatorname{tr}$ 消掉余下的 $\mathcal L$，二重迹乃至 $n$ 重迹就能一路迭代到底。

算盘打得很顺，真要把第二个 $\operatorname{tr}$ 往 $\mathcal L\operatorname{tr}$ 后面接，链条当场断成两截：
$$
 \mathcal L^2\mathfrak D
 \xrightarrow{\;\mathcal L\operatorname{tr}\;}
 \mathcal L\mathbb A^1_0
 \quad\not\longrightarrow\quad
 \mathcal L\mathfrak D
 \xrightarrow{\;\operatorname{tr}\;}
 \mathbb A^1_0.
$$
输出与输入两端同时卡了壳：

1. **范畴层级掉到底了**：第二次调用 $\operatorname{tr}$ 需要输入落在 $\mathcal L\mathfrak D$（第 $1$ 层对称幺半范畴里可对偶对象上的闭路），而 $\mathcal L\operatorname{tr}$ 吐出的是第 $0$ 层标量生象里的闭路 $\mathcal L\mathbb A^1_0$，标量身上早已没有范畴和对偶结构可供再取一次迹。回看图 5 的输入端也一样：若只拿第 $1$ 层群胚核 $\mathfrak D(i_1\mathsf{Vect}_{\mathbb Q})$ 去接环面 $(S^1)^2$，一维有理直线 $\mathbb Q$ 的自同构群 $\mathbb Q^\times$ 只是静止群，分类空间 $B\mathbb Q^\times$ 的二阶同伦群 $\pi_2(B\mathbb Q^\times)=0$，连方块中央填的可逆二态射 $\alpha_\lambda$（$\lambda\in\mathbb Q^\times$）都装不进去；图 5 里的 $U$ 之所以能装进 $\alpha_\lambda$，全靠它原本住在**第 $2$ 层**，第一次取迹掉了一层后才落回第 $1$ 层的 $\mathsf{Vect}_{\mathbb Q}$。

2. **抬高了层级，可对偶性也未必保得住**：顺着上一条教训，要做二重迹就得往 Stefanich 环 $R=(R_0,R_1,R_2,\ldots)$ 的第 $2$ 层 $R_2$ 爬升（做 $n$ 重迹则爬到第 $n$ 层 $R_n$），靠每次取迹向下降一层。可就算把输入搬上了 $R_2$、沿内圈取完第一次迹后落回 $R_1$ 并拿到了外圈诱导的自等价，图 5 能顺利算完第二次迹还借了“有理直线 $\mathbb Q$ 在 $\mathsf{Vect}_{\mathbb Q}$ 中可对偶”的光——换作一般测试环 $R$ 与 $R_2$ 中的 $1$-可对偶对象 $X$，哪怕方块四边与中央比较全是恒等，第一次算出的迹落到 $R_1$ 里**一定还保持可对偶吗**？

## 相对移位与两点集的反例 {#trace-domain}

先在 Stefanich 环 $R=(R_0,R_1,R_2,\ldots)$ 上实际往上走一层，看清第 $2$ 层的迹到底落在哪里。在测试环 $R$ 中，第 $2$ 层张量单位的充实自态射对象由环公理锁定为第 $1$ 层范畴
$$
 \underline{\operatorname{End}}_{R_2}(\mathbb 1)\;\simeq\;R_1.
$$
为了把上一篇的一次泛迹搬到更高层使用，引入 [Scholze 命题 6.4](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=49) 与 [Cnossen 讲义第 48 页](https://animarium.org/gestalten.pdf#page=48)的**移位函子** $\sigma$。初次使用 $\sigma$ 时，需要注意基底环本身也会随移位改变：对绝对基底环 $\mathbb P=(\ast,\mathsf{An},1\mathrm{Pr},\ldots)$ 移位一次，得到新的基底环 $\sigma\mathbb P$（它的第 $0$ 层是 $(\sigma\mathbb P)_0\simeq(\mathsf{An}^\kappa)^\simeq$，第 $1$ 层是 $(\sigma\mathbb P)_1=1\mathrm{Pr}$，与原基底 $\mathbb P$ 不同），连移 $k$ 次则落到新基底环 $\sigma^k\mathbb P$ 上。对任意 $\mathbb P$-代数 $R\in\mathrm{StRing}$，向上移位 $k$ 层首先给出 $\sigma^k\mathbb P$ 上的相对代数 $\sigma^k\mathbb P\to\sigma^k R$，构成范畴等价
$$
 \bar\sigma_k\colon\mathrm{StRing}\xrightarrow{\;\sim\;}\mathrm{StRing}_{\sigma^k\mathbb P/};
$$
再沿唯一始对象态射 $\mathbb P\to\sigma^k\mathbb P$ 忘掉相对基底结构映射（即复合遗忘函子 $\mathrm{StRing}_{\sigma^k\mathbb P/}\to\mathrm{StRing}$），便得到回到原环范畴的自函子 $\sigma^k\colon\mathrm{StRing}\to\mathrm{StRing}$。特别在 $k=1$ 时，$\sigma R$ 的第 $1$ 层 $(\sigma R)_1\in\mathrm{CAlg}(1\mathrm{Pr})$ 是将 $R_2\in\mathrm{CAlg}(2\mathrm{Pr})$ 沿基底遗忘函子忘到 $1\mathrm{Pr}=\mathrm{Pr}^{\mathrm L}_\kappa$ 所得的对称幺半 $\infty$-范畴，第 $0$ 层 $(\sigma R)_0$ 则是充实自态射范畴 $R_1$ 的全局点生象。

在 $\sigma R$ 上调用上一篇的 $\mathfrak D$、$\mathbb A^1_0$ 与一次泛迹 $\operatorname{tr}$，记作
$$
 \begin{aligned}
 E_2(R)&=\mathfrak D(\sigma R),\qquad
 V_1(R)=\mathbb A^1_0(\sigma R),\\
 t_2(R)&=\operatorname{tr}_{\sigma R}\colon
 \mathcal L E_2(R)\longrightarrow V_1(R).
 \end{aligned}
$$
沿用 $\kappa=\aleph_1$，从 $1\mathrm{Pr}$ 的张量单位 $\mathsf{An}$ 映入 $R_1$ 的保余极限函子由它在单点 $\ast$ 处的取值确定；要求它同时属于 $1\mathrm{Pr}$（保持 $\kappa$-紧对象），当且仅当单点 $\ast$ 的像是 $R_1$ 中的 $\kappa$-紧对象。在单点处求值立得
$$
 V_1(R)
 \;\simeq\;\operatorname{Map}_{1\mathrm{Pr}}(\mathsf{An},R_1)
 \;\simeq\;(R_1^\kappa)^\simeq.
$$
对 $t_2$ 取一次自由环，得到的正是图 4 的第一道过渡箭头
$$
 \mathcal L t_2\colon\mathcal L^2 E_2\longrightarrow\mathcal L V_1,\qquad
 (X;F,G,\alpha)\longmapsto\bigl(\operatorname{Tr}(F),G_\alpha\bigr).
$$
这就把刚才的疑虑照得一清二楚：$\mathcal L t_2$ 保证第一次迹 $\operatorname{Tr}(F)$ 落在 $\kappa$-紧对象群胚核 $V_1(R)\simeq(R_1^\kappa)^\simeq$ 里，而下一层的迹 $t_1=\operatorname{tr}\colon\mathcal L\mathfrak D\to\mathbb A^1_0$ 只在可对偶对象子生象 $\mathfrak D(R)=(R_1^{\mathrm{dual}})^\simeq\subset V_1(R)$ 上有定义。

拿绝对基底本身 $R=\mathbb P$ 试算一个例子，就能亲眼看到第一次取迹怎样越出 $\mathfrak D$。$\mathbb P$ 的第 $2$ 层是 $1\mathrm{Pr}$（以 Lurie 张量积为幺半积，单位为 $\mathsf{An}$），第 $1$ 层是以乘积为幺半结构的生象范畴 $(\mathsf{An},\times,\ast)$。取静止两点集 $I=\{1,2\}$，在第 $2$ 层考虑生象预层范畴
$$
 X\;=\;\mathcal P(I)\;\simeq\;\mathsf{An}\times\mathsf{An}\;\in\;1\mathrm{Pr},
$$
四角全放 $X$，四条边与中央比较全取恒等。由[预层范畴的张量积公式](https://animarium.org/gestalten.pdf#page=8)，$X\otimes X\simeq\mathcal P(I\times I)$，其中的对象可以写成二行二列的生象矩阵 $(M_{ij})_{i,j\in\{1,2\}}$。让 $X$ 与自身配对，余求值把单点送到对角阵，求值取主对角线上两项的不交并：
$$
 \ast\longmapsto
 \begin{pmatrix}\ast&\varnothing\\ \varnothing&\ast\end{pmatrix},
 \qquad
 (M_{ij})\longmapsto M_{11}\sqcup M_{22}.
$$
两支函子都保持小余极限与 $\kappa$-紧对象，从而都是 $1\mathrm{Pr}$ 中的合法态射。任取 $(A_1,A_2)\in X$，留出一端自由不接，第 $i$ 个分量算出 $\coprod_{j=1}^2\delta_{ij}\times A_j\simeq A_i$（其中 $\delta_{ij}$ 为上述对角阵的第 $(i,j)$ 项），另一侧同理，故 $X\in E_2(\mathbb P)$ 确实在第 $2$ 层 $1$-可对偶。现在把两端全部接拢计算 $\operatorname{Tr}(\mathrm{id}_X)$：对调两个矩阵指标不改变对角阵 $\delta_{ij}$，求值直接把两项对角元并在一起：
$$
 \operatorname{Tr}(\mathrm{id}_X)
 \;\simeq\;\ast\sqcup\ast
 \;\simeq\;I\;=\;\{1,2\}\;\in\;\mathsf{An}.
$$
外圈方向留下的也是两点集上的恒等映射 $(I,\mathrm{id}_I)\in\mathcal L V_1(\mathbb P)$。

退回第 $1$ 层的 $(\mathsf{An},\times,\ast)$，试着给两点集 $I$ 找一个对偶对象 $I^\vee$。由于张量单位 $\ast$ 是 $\mathsf{An}$ 的终对象，任何求值映射 $\operatorname{ev}_I\colon I\times I^\vee\to\ast$ 都只能是坍缩到单点的常值映射，而余求值 $\operatorname{coev}_I\colon\ast\to I^\vee\times I$ 只是挑出一对基点 $(y_0,x_0)$。拼出三角恒等式的复合映射时，无论输入哪个点 $x\in I$，前半段配对 $(x,y_0)$ 都会被求值碾成单点 $\ast$，输出永远停在余求值选定的那一个固定点 $x_0$ 上。常值自映射要想同伦于 $\mathrm{id}_I$，生象本身就得可缩——静止两点集 $I=\{1,2\}$ 做不到这一点。于是 $I\notin\mathfrak D(\mathbb P)$：纵使第 $2$ 层输入规规矩矩 $1$-可对偶、连四边与二态射都取恒等，第一次取完迹照样掉出了可对偶对象的范围，没法在 $\mathsf{An}$ 里再取第二次迹。

## 出口逐层筛选：相对固定顺序的最大拉回域 $\mathfrak U_n$ {#successive-traces}

既然 $\mathcal L t_2\colon\mathcal L^2 E_2\to\mathcal L V_1$ 的像会越出 $\mathcal L\mathfrak D$，修通高阶迹链条的第一条路线是从固定封口次序的出口倒推：**先允许宽泛的 $1$-可对偶输入 $\mathcal L^n E_n$，在每一次取完迹后就地筛选结果是否仍可对偶**。

第一篇已经证明 $1\mathrm{Pr}$ 中幺半代数的可对偶对象自动是 $\kappa$-紧对象，而在群胚核上“可对偶”只是一项性质、不附加额外结构，故 $\mathfrak D(R)\hookrightarrow V_1(R)$ 只是挑出 $V_1(R)$ 中的若干连通分支；取自由环后 $\mathcal L\mathfrak D\hookrightarrow\mathcal L V_1$ 同样只是连通分支的包含。先看 $n=2$ 的拉回 $\mathfrak U_2\coloneqq\mathcal L^2 E_2\times_{\mathcal L V_1}\mathcal L\mathfrak D$：左腿用 $\mathcal L t_2$ 算出第一次迹及其诱导自等价 $(\operatorname{Tr}(F),G_\alpha)$，右腿是分支包含 $\mathcal L\mathfrak D\hookrightarrow\mathcal L V_1$。因为右腿不带额外纤维数据，拉回无须补选任何辅助结构，只检验按既定顺序算出的 $\operatorname{Tr}(F)$ 是否可对偶：把图 5 中 $\lambda=2$ 的方块代进去，左腿算出 $(\mathbb Q,2\,\mathrm{id}_{\mathbb Q})$，有理直线可对偶，留在 $\mathfrak U_2$ 内接 $t_1=\operatorname{tr}$ 算出 $2$；把刚才的两点集预层范畴 $\mathcal P(\{1,2\})$ 代进去，左腿算出 $(\{1,2\},\mathrm{id})$，因 $\{1,2\}$ 不可对偶，在拉回这一步被自动筛除。

{{< definition id="def-pullback-domain" title="逐层拉回定义域 $\mathfrak U_n$" >}}

对 $j\ge 1$，记底层对称幺半范畴为 $\mathcal M_j(R)\coloneqq(\sigma^{j-1}R)_1\in\mathrm{CAlg}(1\mathrm{Pr})$，定义移位点函子与单步迹
$$
 \begin{aligned}
 E_j&=\mathfrak D\circ\sigma^{j-1},\\
 V_j&=\mathbb A^1_0\circ\sigma^j,\quad V_0=\mathbb A^1_0,\\
 t_j&\colon\mathcal L E_j\longrightarrow V_{j-1},\\
 t_j(R)&=\operatorname{tr}_{\sigma^{j-1}R}.
 \end{aligned}
$$
由[自由模与遗忘函子的伴随](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=26)，各层均有全局点识别 $V_j(R)\simeq\operatorname{Map}_{j\mathrm{Pr}}(\mathbb 1,R_j)\simeq\operatorname{Map}_{1\mathrm{Pr}}(\mathsf{An},\mathcal M_j(R))\simeq(\mathcal M_j(R)^\kappa)^\simeq$ 及连通分支包含 $E_j\hookrightarrow V_j$。以 $\mathfrak U_1=\mathcal L E_1$、$T_1=t_1$ 起步，对 $j\ge 2$ 给定 $j$ 个有序坐标圆时，先沿最内圈施用 $\mathcal L^{j-1}t_j$、保留外侧 $j-1$ 个圆作参数，再沿归纳包含 $\mathfrak U_{j-1}\hookrightarrow\mathcal L^{j-1}E_{j-1}\hookrightarrow\mathcal L^{j-1}V_{j-1}$ 递归定义**逐层拉回定义域**与逐层迹
$$
 \mathfrak U_j\;\coloneqq\;
 \mathcal L^j E_j\times_{\mathcal L^{j-1}V_{j-1}}\mathfrak U_{j-1},\qquad
 T_j\;\coloneqq\;T_{j-1}\circ\operatorname{pr}_2\colon
 \mathfrak U_j\longrightarrow\mathbb A^1_0.
$$
{{< /definition >}}

这套逐层筛出的定义域 $\mathfrak U_j\hookrightarrow\mathcal L^j E_j$ 全部是可表 Gestalt。记 $h_A(R)=\operatorname{Map}_{\mathrm{StRing}}(A,R)$，$\mathfrak D$ 与 $\mathbb A^1_0$ 在第一篇中已有表示环。对移位操作，相对移位等价 $\bar\sigma_k\colon\mathrm{StRing}\xrightarrow{\sim}\mathrm{StRing}_{\sigma^k\mathbb P/}$ 与忘基底左伴随 $A\mapsto(\sigma^k\mathbb P\to\sigma^k\mathbb P\sqcup A)$ 复合后，以 $\bar\sigma_k^{-1}(\sigma^k\mathbb P\to\sigma^k\mathbb P\sqcup A)$ 给出 $h_A\circ\sigma^k$ 的表示环；对 $h_A$ 取自由环 $\mathcal L h_A$，对应将表示环 $A$ 与生象 $S^1$ 作余极限张量 $S^1\otimes A$；至于同伦拉回，若 $\mathcal L^2 E_2$、$\mathcal L V_1$ 与 $\mathcal L\mathfrak D$ 依次由环 $A,B,C$ 表示，环范畴中的同伦推出 $A\sqcup_B C$ 便满足
$$
 \operatorname{Map}_{\mathrm{StRing}}(A\sqcup_B C,R)
 \;\simeq\;\mathcal L^2 E_2(R)\times_{\mathcal L V_1(R)}\mathcal L\mathfrak D(R)
 \;=\;\mathfrak U_2(R),
$$
递推上去，每个 $\mathfrak U_n$ 都由 Stefanich 环的同伦推出精确表示。需要限定的是，$\mathfrak U_n$ 是**相对于固定逐层封口次序**筛出的最大环面拉回定义域：它既不包含 $\alpha_0=0$ 这类非环面 HSS 输入，也不自动保证对调坐标轴后仍留在域内。

## 源头一次保底：$\mathcal C_j(R)$ 与完全可对偶对象的迹稳定性 {#higher-trace}

第二条修补路线则回到最顶层入口追问：为什么刚才的 $X=\mathcal P(\{1,2\})$ 会在取完一次迹后丢掉对偶？怎样的顶层条件能在入口处一次保底，使所有坐标次序下的 $n$ 重迹都畅通无阻？

回头检查 $X=\mathcal P(\{1,2\})\in 1\mathrm{Pr}$ 的求值函子 $\operatorname{ev}_X\colon(M_{ij})\mapsto M_{11}\sqcup M_{22}$。在底层大范畴之间，它的右伴随把生象 $A\in\mathsf{An}$ 送到主对角元为 $A$、非对角元为终对象 $\ast$ 的二阶矩阵 $\begin{pmatrix}A&\ast\\ \ast&A\end{pmatrix}$；将始对象 $\varnothing$ 代入这支右伴随，非对角线上残留的 $\ast$ 使结果异于始对象，破坏了保余极限条件——换言之，$\operatorname{ev}_X$ **在 $1\mathrm{Pr}$ 内部没有右伴随**，$X$ 只是 $1$-可对偶而未达到 $2$-可对偶（对比稳定范畴层 $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$，那里的始对象与终对象重合为零谱 $0$，$\mathrm{Sp}\times\mathrm{Sp}$ 的求值右伴随在非对角元填入 $0$ 后依然保余极限，第一次迹 $\mathbb S\oplus\mathbb S$ 在 $\mathrm{Sp}$ 里也确实继续可对偶）。

要把“求值与余求值在各层内部继续拥有伴随”写严格，我们先从测试环 $R$ 的第 $j$ 层精确萃取出对称幺半 $(\infty,j)$-范畴 $\mathcal C_j(R)$ 及其完全可对偶群胚核。

{{< definition id="def-cj" title="第 $j$ 层对称幺半 $(\infty,j)$-范畴 $\mathcal C_j(R)$ 与完全可对偶群胚核 $\mathfrak D_j(R)$" >}}

对测试 Stefanich 环 $R\in\mathrm{StRing}$，按层级 $j\ge 0$ 递归构造对称幺半 $(\infty,j)$-范畴 $\mathcal C_j(R)$：

1. **对象与充实态射对象**：当 $j=0$ 时，置 $\mathcal C_0(R)\coloneqq R_0\in\mathrm{CAlg}(\mathsf{An})$。当 $j\ge 1$ 时，$\mathcal C_j(R)$ 的对象取底层范畴 $\mathcal M_j(R)=(\sigma^{j-1}R)_1\in 1\mathrm{Pr}$ 中的全体 $\kappa$-紧对象 $\mathrm{Ob}(\mathcal M_j(R)^\kappa)$（单位态射 $\mathsf{An}\to\mathcal M_j(R)$ 属于 $1\mathrm{Pr}$ 从而保 $\kappa$-紧对象，张量单位 $\mathbb 1$ 自动在列）。对任意 $X,Y\in\mathcal M_j(R)^\kappa$，将它们在 $R_j\in\mathrm{CAlg}(j\mathrm{Pr})$ 中的内部充实态射对象 $\underline{\operatorname{Hom}}_{R_j}(X,Y)\in\mathrm{Mod}_{R_{j-1}}((j-1)\mathrm{Pr})$（$j=1$ 时即 $\operatorname{Map}_{R_1}(X,Y)\in\mathsf{An}$）忘掉模结构并逐层只保留各级 $\kappa$-紧对象及其更低阶 $\kappa$-紧态射对象，即得 $(\infty,j-1)$-范畴 $\operatorname{Hom}_{\mathcal C_j(R)}(X,Y)$；忘掉不可逆高阶态射后，$\mathcal C_j(R)$ 的底层 $(\infty,1)$-范畴恰为全子范畴 $\mathcal M_j(R)^\kappa$（由[充实伴随](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=27)与全局点识别给出）。

2. **运算封闭性与层间降阶等价**：$R_j\in\mathrm{CAlg}(j\mathrm{Pr})$ 的代数乘法与内部复合态射本身属于 $j\mathrm{Pr}$ 与 $(j-1)\mathrm{Pr}$ 的态射类（由各级 $\mathrm{Pr}^{\mathrm L}_\kappa$ 归纳生成，按定义保持各级 $\kappa$-紧对象，见 [Cnossen 讲义第 8 页](https://animarium.org/gestalten.pdf#page=8)与 [Scholze 定义 2.10](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=25)），使张量积与复合在各级所选紧对象上封闭，借充实换底组装为对称幺半 $(\infty,j)$-范畴 $\mathcal C_j(R)$（参见 [Gepner–Haugseng](https://arxiv.org/pdf/1312.3178#page=43)）。由环公理 $\underline{\operatorname{End}}_{R_j}(\mathbb 1)\simeq R_{j-1}$，对单位内部自态射对象执行逐级取 $\kappa$-紧对象的工序与构造 $\mathcal C_{j-1}(R)$ 逐字重合，给出对称幺半 $(\infty,j-1)$-范畴的典范降阶等价
   $$
    \Omega\mathcal C_j(R)\;=\;\operatorname{Hom}_{\mathcal C_j(R)}(\mathbb 1,\mathbb 1)\;\simeq\;\mathcal C_{j-1}(R).
   $$
   记 $\mathfrak D_j(R)\coloneqq(\mathcal C_j(R)^{\mathrm{fd}})^\simeq$ 为 $\mathcal C_j(R)$ 中完全可对偶对象（$j$-可对偶对象）组成的群胚核生象（其中 $\mathfrak D_1=\mathfrak D$，$\mathfrak D_0=\mathbb A^1_0$）。任意环态射 $R\to R'$ 在第 $j$ 层属于 $\mathrm{CAlg}(j\mathrm{Pr})$，保持各级 $\kappa$-紧对象、对偶与各级伴随，使 $\mathcal C_j(R)$、降阶等价及 $\mathfrak D_j(R)$ 对测试环 $R$ 自然。
{{< /definition >}}

在这座 $(\infty,j)$-范畴舞台上，各阶充实层取的都是底层紧对象上的全子范畴，因此在 $\mathcal C_j(R)$ 内构造的对偶与各级伴随天然留在 $\mathcal C_j(R)$ 中。完全可对偶对象沿一次迹的遗传性由下面这条引理确立。

{{< lemma id="lem-trace-stability" title="完全可对偶对象的迹稳定性" >}}

设 $\mathcal C$ 是对称幺半 $(\infty,j)$-范畴（$j\ge 2$），$X\in\mathcal C$ 是完全可对偶对象（$j$-可对偶），且 $F\colon X\xrightarrow{\sim}X$ 是自等价。则一次迹 $\operatorname{Tr}_{\mathcal C}(F)\in\Omega\mathcal C$ 是单位充实自态射对称幺半 $(\infty,j-1)$-范畴 $\Omega\mathcal C=\underline{\operatorname{End}}_{\mathcal C}(\mathbb 1_{\mathcal C})$ 中的完全可对偶对象（$(j-1)$-可对偶）。
{{< /lemma >}}

**证明**

分四步逐级验证 $\operatorname{Tr}_{\mathcal C}(F)$ 在 $\Omega\mathcal C$ 中的对偶、三角恒等式、高阶伴随与同伦相容性：

1. **迹对象的对偶构造**：在 $\Omega\mathcal C$ 中，由 Eckmann–Hilton 互换律，幺半张量积 $A\otimes_{\Omega\mathcal C}B$ 与 $\mathcal C$ 中单位自态射的一阶复合 $A\circ B$ 典范等价，张量单位 $\mathbb 1_{\Omega\mathcal C}$ 即恒等一态射 $\mathrm{id}_{\mathbb 1_{\mathcal C}}$。记对称幺半换位为 $\beta_{X^\vee,X}\colon X^\vee\otimes X\xrightarrow{\sim}X\otimes X^\vee$，将 $A\coloneqq\operatorname{Tr}_{\mathcal C}(F)$ 展开为 $\mathcal C$ 中四支一态射的复合
   $$
    \mathbb 1_{\mathcal C}
    \xrightarrow{\;\operatorname{coev}_X\;}X^\vee\otimes X
    \xrightarrow{\;\mathrm{id}_{X^\vee}\otimes F\;}X^\vee\otimes X
    \xrightarrow{\;\beta_{X^\vee,X}\;}X\otimes X^\vee
    \xrightarrow{\;\operatorname{ev}_X\;}\mathbb 1_{\mathcal C}.
   $$
   因 $X$ 在 $\mathcal C$ 中 $j$-可对偶（$j\ge 2$），$\operatorname{coev}_X$ 与 $\operatorname{ev}_X$ 在 $\mathcal C$ 中均拥有右伴随 $(\operatorname{coev}_X)^R$ 与 $(\operatorname{ev}_X)^R$；又因 $F$ 与对称换位 $\beta_{X^\vee,X}$ 均为等价，各自的逆等价 $\mathrm{id}_{X^\vee}\otimes F^{-1}$ 与 $\beta_{X,X^\vee}$ 直接充当其右伴随。令四支右伴随反序复合为
   $$
    A^R\;\coloneqq\;(\operatorname{coev}_X)^R\circ(\mathrm{id}_{X^\vee}\otimes F^{-1})\circ\beta_{X,X^\vee}\circ(\operatorname{ev}_X)^R\colon\mathbb 1_{\mathcal C}\longrightarrow\mathbb 1_{\mathcal C}.
   $$
   对任意两对可复合伴随 $u\dashv u^R$ 与 $v\dashv v^R$，在同伦 $2$-范畴 $\mathrm{h}_2\mathcal C$ 的平面弦图（图 6 左栏）中，以弦的上下并排表示一态射复合（如上 $v$ 下 $u$ 表示 $v\circ u$，对单位自态射恰为 $\otimes_{\Omega\mathcal C}$），从左到右的拼接表示二态射复合（恰为 $\Omega\mathcal C$ 中的一态射复合）：把单步伴随单位 $\eta_u,\eta_v$ 套成双层左杯即得复合单位 $\eta_{v\circ u}$，把余单位 $\varepsilon_u,\varepsilon_v$ 套成双层右帽即得复合余单位 $\varepsilon_{v\circ u}$。沿 $A$ 的四段因子递推三次，在 $\Omega\mathcal C$ 中置对偶对象 $A^\vee\coloneqq A^R$，余求值 $\operatorname{coev}_A\coloneqq\eta_A$，求值 $\operatorname{ev}_A\coloneqq\varepsilon_A$。

<figure id="trace-fig-6" class="trace-figure">
  <a href="/notebook/trace/zh/fig-06-adjunction-zigzag.svg" data-trace-view="image" aria-label="放大图6 · 复合伴随在 2-范畴弦图中的三角恒等式：内帽先滑过内杯拉直内层，再拉直外层得恒等">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-06-adjunction-zigzag.svg">
      <img src="/notebook/trace/zh/fig-06-adjunction-zigzag.svg" alt="复合伴随在 2-范畴弦图中的三角恒等式：内帽先滑过内杯拉直内层，再拉直外层得恒等" width="888" height="302" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 6　复合伴随在 $2$-范畴弦图中的三角恒等式。** 左栏将复合单位 $\eta_{v\circ u}$ 与复合余单位 $\varepsilon_{v\circ u}$ 拼成无交叉的双层锯齿；中栏利用互换律让内帽 $\varepsilon_u$ 滑过内杯 $\eta_v$，由 $u\dashv u^R$ 先拉直蓝股 $u$；右栏再由 $v\dashv v^R$ 拉直绿股 $v$，得到并排恒等弦 $\mathrm{id}_{v\circ u}$。

2. **对偶三角恒等式**：如图 6 左栏所示，内帽 $\varepsilon_u$ 与内杯 $\eta_v$ 分别占据上下不相交的水平带，由 $2$-范畴横纵复合的互换律可将 $\varepsilon_u$ 向左滑过 $\eta_v$ 直接与外杯 $\eta_u$ 相接；先用 $u\dashv u^R$ 的三角恒等式拉直内层蓝股（图 6 中栏），再用 $v\dashv v^R$ 的三角恒等式拉直余下的外层绿股，即化为 $\mathrm{id}_{v\circ u}$（图 6 右栏）。关于右伴随 $u^R\circ v^R$ 的另一条双层锯齿对称地逐层拉直为 $\mathrm{id}_{u^R\circ v^R}$。沿四段因子递推并按上述弦图字典翻译到 $(\Omega\mathcal C,\otimes_{\Omega\mathcal C},\mathrm{id}_{\mathbb 1_{\mathcal C}})$ 中，当场给出 $(A,A^\vee,\operatorname{coev}_A,\operatorname{ev}_A)$ 在 $\Omega\mathcal C$ 中的两条对偶三角恒等式。当 $j=2$ 时，$\Omega\mathcal C$ 已是 $(\infty,1)$-范畴，命题证毕。

3. **余求值与求值的高阶伴随（$j\ge 3$）**：当 $j\ge 3$ 时，还需为 $\Omega\mathcal C$ 中的一态射 $\operatorname{coev}_A=\eta_A$ 与 $\operatorname{ev}_A=\varepsilon_A$（即 $\mathcal C$ 中的二态射）构造直至 $\Omega\mathcal C$ 第 $j-2$ 阶（对应 $\mathcal C$ 第 $j-1$ 阶）的左右伴随。由图 6 左栏可见，$\eta_A$ 与 $\varepsilon_A$ 仅在四对基本伴随的单位与余单位上下并排恒等弦（胡须复合，作为充实态射 $(\infty,j-1)$-范畴之间的函子直接保持各级伴随及其高阶单位、余单位）并从左到右拼接（同阶态射复合）而成：其中 $\operatorname{coev}_X\dashv(\operatorname{coev}_X)^R$ 与 $\operatorname{ev}_X\dashv(\operatorname{ev}_X)^R$ 的单位和余单位因 $X$ 在 $\mathcal C$ 中 $j$-可对偶，已拥有直至 $\mathcal C$ 第 $j-1$ 阶的全部左右伴随；等价 $\mathrm{id}_{X^\vee}\otimes F$ 与 $\beta_{X^\vee,X}$ 的单位和余单位均为可逆二态射，自动拥有各阶左右伴随。而在每一阶充实态射范畴内，可伴随态射从左到右的复合仍由同一幅双层杯帽图（升至第 $r$ 与 $r+1$ 阶，以反序复合右伴随）给出高阶伴随并满足三角恒等式，按阶数 $r=2,\ldots,j-1$ 归纳即知 $\operatorname{coev}_A$ 与 $\operatorname{ev}_A$ 具备直至第 $j-2$ 阶的全部左右伴随。

4. **高阶同伦相容性**：依照 [Lurie 定义 2.3.5 与命题 2.3.15](https://www.math.ias.edu/~lurie/papers/cobordism.pdf#page=24)（参见 [HSS 第 2.4 节第 23 页](https://arxiv.org/pdf/1511.03589#page=23)），在 $\mathcal C$ 中仅保留有对偶的对象以及 $1\le r\lt j$ 阶逐级拥有左右伴随的 $r$-态射，给出具完备对偶的对称幺半子 $(\infty,j)$-范畴 $\mathcal C^{\mathrm{fd}}\subset\mathcal C$（各级伴随的存在性均是对应同伦 $2$-范畴中的同伦不变条件，高阶同伦相容的伴随资料组成的纤维可缩）。前 3 步已证明 $X,X^\vee,\mathbb 1_{\mathcal C}$ 及组成 $A$ 的四支一态射均属于 $\mathcal C^{\mathrm{fd}}$，故其复合 $A=\operatorname{Tr}_{\mathcal C}(F)$ 落在 $\Omega(\mathcal C^{\mathrm{fd}})$ 内；而具完备对偶的对称幺半 $(\infty,j)$-范畴取单位充实自态射后自动成为具完备对偶的对称幺半 $(\infty,j-1)$-范畴 $\Omega(\mathcal C^{\mathrm{fd}})\subset(\Omega\mathcal C)^{\mathrm{fd}}$，从而 $A$ 在 $\Omega\mathcal C$ 中满足完全可对偶所需的全部高阶同伦相容性。$\blacksquare$

现在将引理代入 $\mathcal C=\mathcal C_j(R)$。当 $j=1$ 时直接置 $\tau_1=t_1=\operatorname{tr}\colon\mathcal L\mathfrak D\to\mathbb A^1_0$；当 $j\ge 2$ 时，因 $\mathcal C_j(R)$ 底层是全子范畴 $\mathcal M_j(R)^\kappa$，每个完全可对偶对象首先 $1$-可对偶，给出连通分支包含 $\mathfrak D_j(R)\hookrightarrow E_j(R)$，结合上述引理与层间降阶等价 $\Omega\mathcal C_j(R)\simeq\mathcal C_{j-1}(R)$，单步迹 $t_j\colon\mathcal L E_j\to V_{j-1}$ 在 $\mathcal L\mathfrak D_j$ 上自动落回下一层的完全可对偶群胚核：
$$
 \tau_j\colon\mathcal L\mathfrak D_j\longrightarrow\mathfrak D_{j-1},
$$
把环路连同环路之间的高阶路径与比较同伦一并下传。逐层复合便得到环面局部系上的 $n$ 重迹：
$$
 \operatorname{Tr}^{(n)}
 \;=\;\tau_1\circ\mathcal L\tau_2\circ\cdots\circ\mathcal L^{n-1}\tau_n\colon
 \mathcal L^n\mathfrak D_n\longrightarrow\mathbb A^1_0.
$$

把这两条修补路线摆在一起，两者的包含层次与各自职责便一目了然：

- **逐层筛选（相对固定封口顺序的最大拉回域）** $\mathfrak U_n\hookrightarrow\mathcal L^n E_n$：沿预先选定的坐标封口次序，保留每一步迹值仍可对偶的环面局部系。

- **源头保底（与封口顺序无关的充分定义域）** $\mathcal L^n\mathfrak D_n\hookrightarrow\mathfrak U_n$：顶层完全可对偶性保证每次取迹后仍留在下一层完全可对偶对象中，任意置换环面坐标轴都不会掉出定义域。

当 $n\ge 2$ 时，充分定义域到拉回定义域的包含 $\mathcal L^n\mathfrak D_n\hookrightarrow\mathfrak U_n$ **可以是严格真包含**。把前面绝对基底 $R=\mathbb P$ 上的两点集换成**三点集** $I=\{1,2,3\}$，取 $X=\mathcal P(I)\simeq\mathsf{An}^3\in E_2(\mathbb P)$：令内圈自等价 $F=w^*$ 由对换 $w=(12)\in S_3$（交换前两项、固定第 $3$ 项）诱导，外圈取 $G=\mathrm{id}_X$，中央比较取 $\alpha=\mathrm{id}$。先沿内圈对 $F=w^*$ 取迹时，$\mathrm{id}_X\otimes w^*$ 把三阶对角阵 $\mathrm{diag}(\ast,\ast,\ast)$ 的前两列互换，主对角线上只剩第 $3$ 项不动点：
$$
 \operatorname{Tr}_{1\mathrm{Pr}}(w^*)
 \;\simeq\;\varnothing\sqcup\varnothing\sqcup\ast
 \;\simeq\;\ast\;\in\;\mathsf{An}.
$$
单点 $\ast$ 正是 $(\mathsf{An},\times,\ast)$ 的张量单位，天然可对偶，故这组环面局部系**属于** $\mathfrak U_2(\mathbb P)$（第二次取迹算出 $\ast$）。然而 $\operatorname{Tr}_{1\mathrm{Pr}}(\mathrm{id}_X)\simeq\{1,2,3\}\notin\mathfrak D_1(\mathbb P)$，对照上面的迹稳定性引理可知 $X\notin\mathfrak D_2(\mathbb P)$，该点**不属于** $\mathcal L^2\mathfrak D_2(\mathbb P)$，直接证实 $\mathcal L^2\mathfrak D_2(\mathbb P)\subsetneq\mathfrak U_2(\mathbb P)$。

同一个例子还把 $\mathfrak U_n$ 对封口顺序的依赖摆在了眼前：若对这组环面局部系对调横纵两轴，改先沿 $G=\mathrm{id}_X$ 取第一次迹，算出的三点集 $\{1,2,3\}$ 不可对偶，对调后的环面映射当场掉出 $\mathfrak U_2(\mathbb P)$。$\mathfrak U_n$ 只相对于选定的逐层封口顺序最大，而 $\mathcal L^n\mathfrak D_n$ 才是对一切轴序通用的保底域。

## 与 HSS 迭代迹的整族比较及环面平移不变性 {#comparison-and-translations}

回头核对 $\mathcal L^n\mathfrak D_n$ 上复合出的 $\operatorname{Tr}^{(n)}$ 与开头 HSS 迭代高阶迹的关系。在图 5 取 $\lambda=2$ 的单个方块上，无论走拉回映射 $\mathcal L t_2$ 还是将方块视作 [HSS 自同态范畴](https://arxiv.org/pdf/1511.03589#page=13)中 $(U,\mathrm{id}_U)$ 的自态射套用四步公式，第一次取迹都给出有理直线上的数乘 $2\,\mathrm{id}_{\mathbb Q}$，第二次取迹都算出 $2$。放宽到整族环面参数 $\mathcal L^n\mathfrak D_n(R)$ 上，按 [HSS 定义 2.9](https://arxiv.org/pdf/1511.03589#page=12)，将 HSS 一次迹函子限制到完全可对偶对象的最大群胚核 $\bigl(\operatorname{Aut}(\mathcal C_j(R)^{\mathrm{fd}})\bigr)^\simeq\simeq\mathcal L\mathfrak D_j(R)$ 上，是对底层泛自等价求一次范畴迹；在[第一篇的带标记配边模型](/zh/notes/the-circle-in-the-trace/#universal-trace) $\mathcal B(S^1)$ 中，我们的单步迹 $t_j$ 同样在泛自等价处对正向绕一圈的恒等标记圆求值。两边在同一泛点处取同一条闭圆的值，由配边泛性质，诱导出的生象映射 $\mathcal L\mathfrak D_j(R)\to\mathfrak D_{j-1}(R)$ 连同随参数变化的全部高阶路径同伦（包括图 4 中外圈闭路送出的 $G_\alpha$）完全一致；沿同一次序迭代 $n$ 次，便确认 $\operatorname{Tr}^{(n)}$ 与 HSS 的 $n$ 重迹在可逆环面局部系 $\mathcal L^n\mathfrak D_n$ 上的限制逐族等价。

第一篇末尾还证明过，对源圆旋转取同伦商后，环绕数 $m=1$ 的恒等标记所在分支 $(S^1)_{h\mathbb T}\simeq\ast$ 可缩，给出一次迹随参数圆旋转的典范同伦不变结构（与 [HSS 定理 2.14](https://arxiv.org/pdf/1511.03589#page=14) 一致）。在逐层拉回 $\mathfrak U_j=\mathcal L^j E_j\times_{\mathcal L^{j-1}V_{j-1}}\mathfrak U_{j-1}$ 中，最内圈 $\mathbb T$ 在底空间 $\mathcal L^{j-1}V_{j-1}$ 与 $\mathfrak U_{j-1}$ 上作用平凡，单步迹 $t_j$ 的旋转不变结构恰好使左腿 $\mathcal L^{j-1}t_j$ 与之等变相容；外侧其余 $j-1$ 个参数圆则通过预合成同时作用在拉回图的三项上。逐层取带作用的同伦拉回，便赋予 $T_n\colon\mathfrak U_n\to\mathbb A^1_0$ 及其在 $\mathcal L^n\mathfrak D_n$ 上的限制 $\operatorname{Tr}^{(n)}$ 一套同伦相容的 **$(S^1)^n$ 环面平移不变结构**（与 [HSS 备注 2.16](https://arxiv.org/pdf/1511.03589#page=14) 相合）。环面平移只挪动各道切口的起始位置，不改变各轴定向或封口先后；把图 5 中的 $2$ 翻成 $1/2$、把三点集对换族筛出 $\mathfrak U_2(\mathbb P)$ 的坐标轴对调属于 $\mathrm{GL}_2(\mathbb Z)$ 中行列式为 $-1$ 的换基，落在环面平移群之外。

再回头看一眼图 4：倘若方块的上下两条横边分别属于两个**不同**的可对偶对象，竖向由一支带右伴随的一态射相连，沿横向取第一次迹照样能把整块方形压成两个迹对象之间的一支箭头。在[下一篇《迹与特征标》](/zh/notes/characters-from-higher-traces/)里，一个局部系在整座自由环路空间上的特征标，就将作为这样一支连接两个范畴维数的箭头一次性算出来。

<nav class="trace-next" aria-label="合集">
  <a href="/zh/notes/the-circle-in-the-trace/">上篇 · 迹里的圆周</a>
  <a href="/zh/notes/characters-from-higher-traces/">下篇 · 迹与特征标</a>
</nav>

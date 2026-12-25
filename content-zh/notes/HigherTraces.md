---
title: "从泛维数到高阶迹"
slug: from-universal-dimension-to-higher-traces
date: 2026-12-25T00:00:00+08:00
lastmod: 2026-12-25T18:00:00+08:00
isCJKLanguage: true
math: true
traceSeries: true
draft: false
description: "把松交换方块两次闭合为环面，用相对移位下的两点集反例说明一次迹未必保持可对偶性，再比较给定次序下的逐层拉回定义域与完全可对偶对象的迹稳定性。"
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

在[开篇](/zh/notes/from-trace-to-thh/#noncommutative-thh)与[上一篇](/zh/notes/the-circle-in-the-trace/)里，我们在两类范畴中算过一次迹，结果处在不同的层级：在有理向量空间范畴 $\mathsf{Vect}_{\mathbb Q}$ 里，对 $\mathbb Q^2$ 的恒等自同态取迹得到有理数 $2$，计算到此为止。换到可表现稳定范畴组成的 $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$，保留保余极限函子之间的自然变换作为二态射，将它视作对称幺半 $(\infty,2)$-范畴；此时对右模范畴 $\mathrm{Mod}_A$ 取维数并在球谱上求值，所得的 $\mathrm{THH}(A)\in\mathrm{Sp}$ 本身仍是一个**谱**。只要这个谱在 $\mathrm{Sp}$ 中可对偶，再给它配上一支自同态，就能在 $\mathrm{Sp}$ 中对它取**第二次迹**。

把这件事放到一般的对称幺半 $(\infty,2)$-范畴 $\mathcal C$ 里看，就引出了**高阶迹**。设 $X\in\mathcal C$ 是在底层 $(\infty,1)$-范畴中可对偶的对象（下称 **$1$-可对偶对象**），$F\colon X\to X$ 是它的自同态。第一次取迹得到张量单位 $\mathbb 1_{\mathcal C}$ 的自同态，记作大写 $\operatorname{Tr}(F)$。它是低一层**充实自同态 $(\infty,1)$-范畴** $\Omega\mathcal C\coloneqq\underline{\operatorname{End}}_{\mathcal C}(\mathbb 1_{\mathcal C})$ 中的对象；$\mathcal C$ 的对称幺半积限制在 $\Omega\mathcal C$ 上赋予其对称幺半结构（底层二元运算与自同态的复合等价，单位为 $\mathrm{id}_{\mathbb 1_{\mathcal C}}$）。在 $\Omega\mathcal C$ 里再取 $\mathrm{id}_{\mathbb 1_{\mathcal C}}$ 的**自同态生象**，才降到第 $0$ 层的 $\Omega^2\mathcal C\coloneqq\operatorname{Map}_{\Omega\mathcal C}(\mathrm{id}_{\mathbb 1_{\mathcal C}},\mathrm{id}_{\mathbb 1_{\mathcal C}})$（其点即 $\mathrm{id}_{\mathbb 1_{\mathcal C}}$ 的 $2$-自同态），落入第 $0$ 层的迹仍记作小写 $\operatorname{tr}$。要想在 $\Omega\mathcal C$ 里对 $\operatorname{Tr}(F)$ 再取一次迹落入 $\Omega^2\mathcal C$，除了要求 $\operatorname{Tr}(F)$ 在 $\Omega\mathcal C$ 中可对偶外，还得先回答一个问题：$\operatorname{Tr}(F)$ 上的自同态从哪里来？

## 方块的两次闭合与高阶迹 {#square}

[Hoyois、Scherotzke 与 Sibilla（HSS）](https://arxiv.org/pdf/1511.03589#page=8)给出的资料是一块**填有二态射的松交换方块** $(X;F,G,\alpha)$：横边是自同态 $F\colon X\to X$，竖边是拥有右伴随 $G^R$ 的自同态 $G\colon X\to X$（当 $G$ 是自等价时，取逆等价 $G^R=G^{-1}$ 即可），方块内部指定比较两条复合路径的二态射
$$
 \alpha\colon GF\Longrightarrow FG,
$$
其中 $F$ 与 $\alpha$ 均无须可逆，复合简记为 $GF=G\circ F$：从图 4 左侧方块的左下角出发，先横后纵读到 $GF$，先纵后横读到 $FG$。

<figure id="trace-fig-4" class="trace-figure">
  <a href="/notebook/trace/zh/fig-04-square-to-torus.svg" data-trace-view="image" aria-label="放大图 4 · 沿横向把两条 F 边各自闭合，方块给出上下两次取值之间的箭头，再沿纵向闭合这支箭头">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-04-square-to-torus.svg">
      <img src="/notebook/trace/zh/fig-04-square-to-torus.svg" alt="沿横向把两条 F 边各自闭合，方块给出上下两次取值之间的箭头，再沿纵向闭合这支箭头" width="888" height="291" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 4　从等价方块到环面的两次取迹。** 当 $F,G,\alpha$ 均为等价时，先黏合左右竖边，使上下两条 $F$ 边各自闭合成 $\operatorname{Tr}(F)$，$G$ 与 $\alpha$ 诱导出两圆之间的自同态 $G_\alpha$；再黏合圆筒的上下底圆闭合成环面 $S^1_s\times S^1_t$，算出 $\operatorname{tr}(G_\alpha)$。这两步在[第 3 节](#trace-domain)中分别对应 $\mathcal L t_2$ 与 $t_1$。

{{< definition id="def-double-trace" title="松交换方块的诱导自同态与二重迹（HSS）" >}}

设 $\mathcal C$ 是对称幺半 $(\infty,2)$-范畴，$(X;F,G,\alpha)$ 为 $1$-可对偶对象 $X\in\mathcal C$ 上的松交换方块，记伴随 $G\dashv G^R$ 的单位为 $\eta\colon\mathrm{id}_X\Rightarrow G^R G$、余单位为 $\varepsilon\colon G G^R\Rightarrow\mathrm{id}_X$。方块在一次迹 $\operatorname{Tr}(F)$ 上诱导的自同态 $G_\alpha\colon\operatorname{Tr}(F)\to\operatorname{Tr}(F)$（见 [HSS 式 (2.1)](https://arxiv.org/pdf/1511.03589#page=8)）定义为 $\Omega\mathcal C$ 中的四步复合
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
 \operatorname{Tr}(F),
 \end{aligned}
$$
其中首、中、尾三步由二态射与 $\operatorname{coev}_X$、对称换位及 $\operatorname{ev}_X$ 作胡须复合给出，第二步取底层对称幺半范畴中将 $(G^R)^\vee$ 滑过对偶配对所得的典范轮换等价 $\operatorname{Tr}(u\circ v)\simeq\operatorname{Tr}(v\circ u)$。当 $\operatorname{Tr}(F)$ 在 $\Omega\mathcal C$ 中可对偶时，再对 $G_\alpha$ 取一次迹，结果落在第 $0$ 层的自同态生象 $\Omega^2\mathcal C$ 中，称为该方块的**二重迹**
$$
 \operatorname{Tr}^{(2)}(X;F,G,\alpha)
 \;\coloneqq\;\operatorname{tr}_{\Omega\mathcal C}(G_\alpha)
 \;\in\;\Omega^2\mathcal C
 \;=\;\operatorname{Map}_{\Omega\mathcal C}\bigl(\mathrm{id}_{\mathbb 1_{\mathcal C}},\mathrm{id}_{\mathbb 1_{\mathcal C}}\bigr).
$$
{{< /definition >}}

四步复合中，轮换等价 $\operatorname{Tr}(u\circ v)\simeq\operatorname{Tr}(v\circ u)$ 对 $1$-可对偶对象之间的任意一态射 $u,v$ 均成立，不要求 $F$ 可逆或拥有伴随；右伴随 $G\dashv G^R$ 仅用于在首尾提供单位 $\eta$ 与余单位 $\varepsilon$：先插入一对 $G^R G$ 并把左端的 $G^R$ 轮换到右端，接着借方块内部的 $\alpha$ 把 $GF$ 换成 $FG$ 使 $G$ 与 $G^R$ 重新相邻，最后由 $\varepsilon$ 消去 $G G^R$。推广到对称幺半 $(\infty,n)$-范畴 $\mathcal C$ 时，HSS 用高维松交换图记录 $n$ 个方向的一态射与各阶比较资料，按选定次序逐层取迹（$\mathcal C\leadsto\Omega\mathcal C\leadsto\cdots\leadsto\Omega^n\mathcal C$），给出 **$n$ 重迹** $\operatorname{Tr}^{(n)}$。

先拿四条边全是恒等的方块试算一次，看清方块中央的二态射 $\alpha$ 怎样决定二重迹。取对称幺半 $(\infty,2)$-范畴 $\mathcal C$，使其满足 $\Omega\mathcal C\simeq\mathsf{Vect}_{\mathbb Q}$（例如有理线性可表现范畴组成的 $(\infty,2)$-范畴），记 $\mathcal C$ 的张量单位为 $U$。在 $\Omega\mathcal C\simeq\mathsf{Vect}_{\mathbb Q}$ 中，恒等自同态 $\mathrm{id}_U$ 对应一维向量空间 $\mathbb Q$。令方块四角都放 $U$，四条边都取 $F=G=\mathrm{id}_U$，此时 $GF$ 与 $FG$ 都是 $\mathrm{id}_U$，两者之间的二态射就是 $\mathbb Q$ 上的数乘映射
$$
 \alpha_\lambda\;=\;\lambda\,\mathrm{id}_{\mathbb Q},
 \qquad \lambda\in\mathbb Q.
$$
代入四步公式：第一步伴随单位、第二步轮换等价与第四步伴随余单位在典范等同下都是 $\mathbb Q$ 上的恒等映射，唯独第三步乘上了 $\lambda$。于是横向闭合给出 $\mathbb Q$ 连同其上的数乘算子 $G_{\alpha_\lambda}=\lambda\,\mathrm{id}_{\mathbb Q}$；因 $\mathbb Q$ 在 $\mathsf{Vect}_{\mathbb Q}$ 中可对偶，纵向闭合给出
$$
 \operatorname{Tr}^{(2)}(U;\mathrm{id}_U,\mathrm{id}_U,\alpha_\lambda)
 \;=\;\operatorname{tr}_{\mathsf{Vect}_{\mathbb Q}}(\lambda\,\mathrm{id}_{\mathbb Q})
 \;=\;\lambda.
$$

<figure id="trace-fig-5" class="trace-figure">
  <a href="/notebook/trace/zh/fig-05-constant-square-lambda/" data-trace-view="lab" aria-label="打开交互图 5 · 四边固定，沿两个次序比较方块的两条复合路径，交换两轴使二态射反向">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-05-constant-square-lambda.svg">
      <img src="/notebook/trace/zh/fig-05-constant-square-lambda.svg" alt="四边固定，沿两个次序比较方块的两条复合路径，交换两轴使二态射反向" width="843" height="363" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 5　四条恒等边与坐标交换。** 在[交互图](/notebook/trace/zh/fig-05-constant-square-lambda/)中依次切换 $\lambda=1,-1,2,0$，并在 $\lambda\neq 0$ 时点击交换两轴，观察诱导算子与二重迹的变化。

改变参数 $\lambda$，这个算例呈现出高阶迹的三项特征：

- **高阶比较决定迹值**：把 $\lambda$ 从 $1$ 改成 $-1$，方块的四个顶点与四条边均未改变，二重迹却从 $1$ 变成了 $-1$。只看底层同伦 $1$-范畴中方块是否交换，无法区分这两个方块。

- **可逆比较下交换两轴会取逆**：当中央二态射 $\alpha$ **可逆**时（对应 $\lambda\in\mathbb Q^\times$），对调横纵两个坐标轴（图 5 右）会使原先的“先横后纵”与“先纵后横”互换位置；按同一定向约定重读对调后的方块，就得改填逆二态射 $\alpha_\lambda^{-1}=\alpha_{1/\lambda}$。取 $\lambda=\pm 1$ 时倒数仍是自身，看不出差异；取 $\lambda=2$ 时，换轴前算出 $2$，换轴后变成 $1/2$——说明环面的平移与对调两个坐标轴是两件不同的事。若 $\alpha$ 不可逆，则不存在 $\alpha^{-1}$，不能按这一方式对调两轴。

- **零二态射仍有 HSS 二重迹**：取 $\lambda=0$ 时，零映射 $\alpha_0=0$ 没有逆，既无法把两条复合路径等同为环面上的可逆平行移动，也无法对调两轴；但 {{< thmref "def-double-trace" >}} 的四步公式并不要求 $\alpha$ 可逆，松交换方块 $(U;\mathrm{id}_U,\mathrm{id}_U,\alpha_0)$ 在 [HSS 的自同态范畴](https://arxiv.org/pdf/1511.03589#page=13)中是单位对象 $(U,\mathrm{id}_U)$ 的自同态，第一次取迹给出零映射 $0\colon\mathbb Q\to\mathbb Q$，第二次取迹得 $0$。

## 环面局部系与直接迭代的阻碍 {#torus-local-systems}

回到图 4：只有当四条边 $F,G$ 与中央比较 $\alpha$ 全部可逆时，把方块的左右两边与上下两边分别黏合，才会拼成二维环面 $T^2=S^1_s\times S^1_t$ 上的局部系。接下来我们在 Gestalten 中借自由环路函子展开的构造，就以这类**环面局部系**为对象：其中包含**自等价、可逆比较同伦以及各阶相容资料**。它是 HSS 一般高阶迹定义域的一个子类；HSS 的框架还允许非可逆自同态与非可逆比较二态射——图 5 中的 $\alpha_0=0$ 能按 HSS 公式算出二重迹 $0$，却无法黏合成环面局部系。

在可逆环面局部系的范围内，[上一篇结尾](/zh/notes/the-circle-in-the-trace/#universal-trace)已经用泛维数造出了泛迹
$$
 \operatorname{tr}\colon\mathcal L\mathfrak D\longrightarrow\mathbb A^1_0,
$$
能否在 Gestalten 中由此导出 $n$ 维环面 $T^n=(S^1)^n$ 参数族及其高阶泛迹？

参数空间 $T^n=(S^1)^n$ 本身确可由泛维数导出。回顾上一篇末尾的单圆同伦纤维：任取小生象 $K$，考虑态射 $a\colon\mathfrak D^K\to\mathbb A^1_0$，并配上一份沿常值族 $c_K\colon\mathfrak D\to\mathfrak D^K$ 限制后与泛维数的等同 $\eta\colon a\circ c_K\simeq\dim$；记这类配对 $(a,\eta)$ 组成的生象为 $\mathcal P_{\dim}(K)$。在 $\operatorname{Map}_{\mathrm{Gest}}(\mathfrak D,\mathbb A^1_0)\simeq\operatorname{Free}_{\mathbb E_\infty}(B\mathbb T)$ 中，$\dim$ 对应单圆连通分支 $B\mathbb T$ 里的基点 $d$；将忘掉 $K$-标记的投射限制在单圆分支上，它在 $d$ 处的同伦纤维由 [Borel 纤维序列](/zh/notes/the-circle-in-the-trace/#def-borel) $\mathcal L K\to(\mathcal L K)_{h\mathbb T}\to B\mathbb T$ 给出：
$$
 \mathcal P_{\dim}(K)
 \;\simeq\;\operatorname{hofib}_d\Bigl((\mathcal L K)_{h\mathbb T}\longrightarrow B\mathbb T\Bigr)
 \;\simeq\;\operatorname{Map}(S^1,K)\;=\;\mathcal L K.
$$

常值族态射 $c_K=p_K^*\colon\mathfrak D\to\mathfrak D^K$ 由投影 $p_K\colon K\to\ast$ 反变诱导。小生象之间的映射 $f\colon K\to K'$ 借拉回 $f^*\colon\mathfrak D^{K'}\to\mathfrak D^K$ 将 $a$ 送到 $a\circ f^*$，同时由 $p_{K'}\circ f\simeq p_K$ 给出同伦 $f^*\circ c_{K'}\simeq c_K$，与 $\eta$ 复合即得 $(a\circ f^*)\circ c_{K'}\simeq\dim$。换言之，$\mathcal P_{\dim}\colon\mathsf{An}\to\mathsf{An}$ 是忘掉标记的自然变换在 $\dim$ 处的同伦纤维函子；上述 Borel 纤维序列对 $K$ 自然，给出自函子等价 $\mathcal P_{\dim}\simeq\mathcal L$（且 $\mathfrak D^K$ 可表保证 $\mathcal P_{\dim}(K)$ 仍本质小）。把 $K$ 换成 $\mathcal P_{\dim}(K)$——相当于在外圈圆周 $S^1_s$ 的每一点 $s$ 上给出一条内圈闭路 $t\mapsto x(s,t)$——迭代两次得到
$$
 \mathcal P_{\dim}\bigl(\mathcal P_{\dim}(K)\bigr)
 \;\simeq\;\operatorname{Map}\bigl(S^1_s,\operatorname{Map}(S^1_t,K)\bigr)
 \;\simeq\;\operatorname{Map}(S^1_s\times S^1_t,K)
 \;=\;\mathcal L^2 K,
$$
迭代 $n$ 次便得到 $\mathcal P_{\dim}^{\circ n}(K)\simeq\operatorname{Map}((S^1)^n,K)=\mathcal L^n K$，由带有序坐标的 $n$ 维环面 $T^n=(S^1)^n$ 余表出。作为映射生象，$\mathcal L^n K$ 记录了 $(S^1)^n$ 各维胞腔上的高阶同伦及其相容关系；只在立方体骨架上画几支交换箭头，不足以保留这些信息。

另一方面，$\operatorname{tr}\colon\mathcal L\mathfrak D\to\mathbb A^1_0$ 左端的 $\mathcal L=(-)^{S^1}$ 也是 $\mathrm{Gest}$ 上的自由环路自函子。对 $\operatorname{tr}$ 施用 $\mathcal L$，得到态射
$$
 \mathcal L\operatorname{tr}\colon
 \mathcal L^2\mathfrak D\longrightarrow\mathcal L\mathbb A^1_0.
$$
左边已是环面族 $\mathcal L^2\mathfrak D=\mathfrak D^{(S^1)^2}$，右边只剩一层 $\mathcal L$；看似只需在后面再接一次 $\operatorname{tr}$ 消掉余下的 $\mathcal L$，二重迹乃至 $n$ 重迹就能一路迭代下去。

然而第二个 $\operatorname{tr}$ 的源与 $\mathcal L\operatorname{tr}$ 的目标并不相接：
$$
 \mathcal L^2\mathfrak D
 \xrightarrow{\;\mathcal L\operatorname{tr}\;}
 \mathcal L\mathbb A^1_0
 \quad\not\longrightarrow\quad
 \mathcal L\mathfrak D
 \xrightarrow{\;\operatorname{tr}\;}
 \mathbb A^1_0.
$$
这里同时遇到两重阻碍：

1. **第一次取迹已降到第 $0$ 层**：第二次取 $\operatorname{tr}$ 要求源对象落在 $\mathcal L\mathfrak D$（第 $1$ 层对称幺半范畴里可对偶对象上的闭路），而 $\mathcal L\operatorname{tr}$ 的值落在 $\mathcal L\mathbb A^1_0$ 中；$\mathbb A^1_0(R)=R_0$ 只是第 $0$ 层的生象，其中的点不再带有范畴与对偶结构，无法再取第二次迹。回看图 5 的例子也一样：若只拿第 $1$ 层群胚核 $\mathfrak D(i_1\mathsf{Vect}_{\mathbb Q})$ 去接环面 $(S^1)^2$，一维空间 $\mathbb Q$ 的自同构群 $\mathbb Q^\times$ 只是静止群，分类空间 $B\mathbb Q^\times$ 的二阶同伦群 $\pi_2(B\mathbb Q^\times)=0$，连方块中央填的非平凡可逆二态射 $\alpha_\lambda$（$\lambda\in\mathbb Q^\times\setminus\{1\}$）都容纳不下；图 5 里的 $U$ 之所以能承载 $\alpha_\lambda$，正因为它始于**第 $2$ 层**，第一次取迹下降一层后才落到第 $1$ 层的 $\mathsf{Vect}_{\mathbb Q}$。

2. **抬高起始层级未必保持可对偶性**：顺着上一条，做二重迹应当从 Stefanich 环 $R=(R_0,R_1,R_2,\ldots)$ 的第 $2$ 层 $R_2$ 起步（做 $n$ 重迹则从第 $n$ 层 $R_n$ 起步），每次取迹下降一层。即便从 $R_2$ 出发沿内层圆周取完第一次迹落回 $R_1$、并带上了外层圆周诱导的自等价，图 5 之所以能继续取第二次迹，还用到了 $\mathbb Q$ 在 $\mathsf{Vect}_{\mathbb Q}$ 中可对偶这一事实。对一般的 $R\in\mathrm{StRing}$ 与 $R_2$ 中的 $1$-可对偶对象 $X$，哪怕方块四边与中央比较全是恒等，第一次算出的迹落到 $R_1$ 里**一定还保持可对偶吗**？

## 相对移位与两点集的反例 {#trace-domain}

先在 Stefanich 环 $R=(R_0,R_1,R_2,\ldots)$ 上往上走一层，看清第 $2$ 层的迹落在哪里。按 Stefanich 环的定义，第 $2$ 层张量单位的充实自同态对象等同于第 $1$ 层范畴：
$$
 \underline{\operatorname{End}}_{R_2}(\mathbb 1)\;\simeq\;R_1.
$$
要把上一篇的泛迹搬到更高层使用，引入 [Scholze 命题 6.4](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=49) 与 [Cnossen 讲义第 48 页](https://animarium.org/gestalten.pdf#page=48)的**移位函子** $\sigma$。移位会连同基环一并改变：对绝对基环 $\mathbb P=(\ast,\mathsf{An},1\mathrm{Pr},\ldots)$ 移位一次得到新的基环 $\sigma\mathbb P$，其第 $0$ 层为 $(\sigma\mathbb P)_0\simeq(\mathsf{An}^\kappa)^\simeq$、第 $1$ 层为 $(\sigma\mathbb P)_1=1\mathrm{Pr}$，已与 $\mathbb P$ 不同；连移 $k$ 次则落到基环 $\sigma^k\mathbb P$ 上。对任意 $R\in\mathrm{StRing}$，向上移位 $k$ 层首先给出 $\sigma^k\mathbb P$-代数 $\sigma^k\mathbb P\to\sigma^k R$，构成范畴等价
$$
 \bar\sigma_k\colon\mathrm{StRing}\xrightarrow{\;\sim\;}\mathrm{StRing}_{\sigma^k\mathbb P/},
$$
再沿始对象发出的唯一态射 $\mathbb P\to\sigma^k\mathbb P$ 忘掉相对基环的结构映射（即复合遗忘函子 $\mathrm{StRing}_{\sigma^k\mathbb P/}\to\mathrm{StRing}$），就得到原环范畴上的自函子 $\sigma^k\colon\mathrm{StRing}\to\mathrm{StRing}$。

取 $k=1$，$\sigma R$ 的第 $1$ 层 $(\sigma R)_1\in\mathrm{CAlg}(1\mathrm{Pr})$ 是将 $R_2\in\mathrm{CAlg}(2\mathrm{Pr})$ 沿遗忘函子忘到 $1\mathrm{Pr}=\mathrm{Pr}^{\mathrm L}_\kappa$ 所得的对称幺半 $\infty$-范畴；至于第 $0$ 层 $(\sigma R)_0\simeq\operatorname{Map}_{(\sigma R)_1}(\mathbb 1_{R_2},\mathbb 1_{R_2})$，由 $1\mathrm{Pr}$ 单位 $\mathsf{An}$ 处的充实伴随化为 $\operatorname{Map}_{1\mathrm{Pr}}(\mathsf{An},\underline{\operatorname{End}}_{R_2}(\mathbb 1_{R_2}))\simeq\operatorname{Map}_{1\mathrm{Pr}}(\mathsf{An},R_1)$。将上一篇的 $\mathfrak D$、$\mathbb A^1_0$ 与泛迹 $\operatorname{tr}$ 施于 $\sigma R$，记作
$$
 \begin{aligned}
 E_2(R)&=\mathfrak D(\sigma R),\qquad
 V_1(R)=\mathbb A^1_0(\sigma R),\\
 t_2(R)&=\operatorname{tr}_{\sigma R}\colon
 \mathcal L E_2(R)\longrightarrow V_1(R).
 \end{aligned}
$$
沿用 $\kappa=\aleph_1$，从 $1\mathrm{Pr}$ 的张量单位 $\mathsf{An}$ 映入 $R_1$ 的保余极限函子由它在单点 $\ast$ 处的取值确定；要求它同时属于 $1\mathrm{Pr}$（保持 $\kappa$-紧对象），当且仅当单点 $\ast$ 的像是 $R_1$ 中的 $\kappa$-紧对象。在单点处求值即给出等价
$$
 V_1(R)
 \;\simeq\;\operatorname{Map}_{1\mathrm{Pr}}(\mathsf{An},R_1)
 \;\simeq\;(R_1^\kappa)^\simeq.
$$
对 $t_2$ 取一次自由环路，就在等价方块（$G^R=G^{-1}$）上给出图 4 第一步的映射
$$
 \mathcal L t_2\colon\mathcal L^2 E_2\longrightarrow\mathcal L V_1,\qquad
 (X;F,G,\alpha)\longmapsto\bigl(\operatorname{Tr}(F),G_\alpha\bigr),
$$
它与 {{< thmref "def-double-trace" >}} 中诱导自同态 $G_\alpha$ 的整族一致性留到[末节](#comparison-and-translations)核对。但 $\mathcal L t_2$ 只保证一次迹 $\operatorname{Tr}(F)$ 落在 $\kappa$-紧对象的群胚核 $V_1(R)\simeq(R_1^\kappa)^\simeq$ 里，而下一层的迹 $t_1=\operatorname{tr}\colon\mathcal L\mathfrak D\to\mathbb A^1_0$ 只定义在可对偶对象组成的子生象 $\mathfrak D(R)=(R_1^{\mathrm{dual}})^\simeq\subset V_1(R)$ 上。

拿绝对基 $R=\mathbb P$ 本身试算一个例子，就能看到一次取迹怎样越出 $\mathfrak D$。$\mathbb P$ 的第 $2$ 层是 $1\mathrm{Pr}$（以 Lurie 张量积为幺半积，单位为 $\mathsf{An}$），第 $1$ 层是以乘积为幺半结构的生象范畴 $(\mathsf{An},\times,\ast)$。取静止两点集 $I=\{1,2\}$，在第 $2$ 层考虑生象预层范畴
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
两支函子都保持小余极限与 $\kappa$-紧对象，从而都是 $1\mathrm{Pr}$ 中的态射。检验三角恒等式时留出一端自由不接，对任意 $(A_1,A_2)\in X$，第 $i$ 个分量算出 $\coprod_{j=1}^2\delta_{ij}\times A_j\simeq A_i$（其中 $\delta_{ij}$ 为上述对角阵的第 $(i,j)$ 项），另一侧同理，故 $X\in E_2(\mathbb P)$ 确实在第 $2$ 层 $1$-可对偶。

现在把两端全部接拢计算 $\operatorname{Tr}(\mathrm{id}_X)$：对调两个矩阵指标不改变对角阵 $\delta_{ij}$，求值直接把两项对角元并在一起：
$$
 \operatorname{Tr}(\mathrm{id}_X)
 \;\simeq\;\ast\sqcup\ast
 \;\simeq\;I\;=\;\{1,2\}\;\in\;\mathsf{An}.
$$
外圈方向留下的也是两点集上的恒等映射 $(I,\mathrm{id}_I)\in\mathcal L V_1(\mathbb P)$。

退回第 $1$ 层的 $(\mathsf{An},\times,\ast)$，[开篇已经证明](/zh/notes/from-trace-to-thh/#trace-in-spans)在任何乘积幺半范畴中，终对象 $\ast$ 迫使对偶三角复合经单点分解，只有可缩对象才可对偶。静止两点集 $I=\{1,2\}$ 不可缩，故 $I\notin\mathfrak D(\mathbb P)$：纵使第 $2$ 层的对象 $X$ 已 $1$-可对偶、四条边与中央比较也全取恒等，第一次取迹仍会越出可对偶对象的范围，无法在 $\mathsf{An}$ 里再取第二次迹。

## 给定次序下的逐层拉回定义域 $\mathfrak U_n$ {#successive-traces}

既然 $\mathcal L t_2\colon\mathcal L^2 E_2\to\mathcal L V_1$ 的像会越出 $\mathcal L\mathfrak D$，第一种做法是固定取迹次序，**从宽泛的 $1$-可对偶族 $\mathcal L^n E_n$ 出发，在每步取迹后沿可对偶子生象取同伦拉回**。

第一篇已经证明 $1\mathrm{Pr}$ 中幺半代数的可对偶对象都是 $\kappa$-紧对象；在群胚核上，“可对偶”是一项性质而不附加额外结构，故 $\mathfrak D(R)\hookrightarrow V_1(R)$ 是若干连通分支的包含，取自由环路后 $\mathcal L\mathfrak D\hookrightarrow\mathcal L V_1$ 依然是连通分支的包含。先在 $n=2$ 处沿这支分支包含对 $\mathcal L t_2$ 取同伦拉回：

{{< tikzcd width="275" alt="由一次迹映射与可对偶对象连通分支包含取同伦拉回定义二重迹拉回域 U_2 的交换图" >}}
\mathfrak{U}_2 \ar[r, "\operatorname{pr}_2"] \ar[d, hook, "\operatorname{pr}_1"'] \ar[dr, phantom, very near start, "\lrcorner"] & \mathcal{L}\mathfrak{D} \ar[d, hook] \ar[r, "t_1"] & \mathbb{A}^1_0 \\
\mathcal{L}^2 E_2 \ar[r, "\mathcal{L} t_2"'] & \mathcal{L} V_1 &
{{< /tikzcd >}}

右竖边的非空同伦纤维均可缩，因此拉回域 $\mathfrak U_2$ 不附加额外资料，只检验 $(\operatorname{Tr}(F),G_\alpha)$ 是否落在 $\mathcal L\mathfrak D$ 内。图 5 中 $\lambda=2$ 的方块给出可对偶的 $(\mathbb Q,2\,\mathrm{id}_{\mathbb Q})$，留在 $\mathfrak U_2$ 内并经 $t_1$ 算出 $2$；两点集预层范畴 $\mathcal P(\{1,2\})$ 给出不可对偶的 $(\{1,2\},\mathrm{id})$，因而不落在 $\mathfrak U_2$ 中。

{{< definition id="def-pullback-domain" title="逐层拉回定义域 $\mathfrak U_n$" >}}

对 $j\ge 1$，记底层对称幺半范畴为 $\mathcal M_j(R)\coloneqq(\sigma^{j-1}R)_1\in\mathrm{CAlg}(1\mathrm{Pr})$，定义移位后的点函子与各层迹
$$
 \begin{aligned}
 E_j&=\mathfrak D\circ\sigma^{j-1},\\
 V_j&=\mathbb A^1_0\circ\sigma^j,\quad V_0=\mathbb A^1_0,\\
 t_j&\colon\mathcal L E_j\longrightarrow V_{j-1},\\
 t_j(R)&=\operatorname{tr}_{\sigma^{j-1}R}.
 \end{aligned}
$$
由[自由模与遗忘函子的伴随](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=26)，各层满足 $V_j(R)\simeq\operatorname{Map}_{j\mathrm{Pr}}(\mathbb 1,R_j)\simeq\operatorname{Map}_{1\mathrm{Pr}}(\mathsf{An},\mathcal M_j(R))\simeq(\mathcal M_j(R)^\kappa)^\simeq$，且 $E_j\hookrightarrow V_j$ 均为连通分支包含。以 $\mathfrak U_1=\mathcal L E_1$、$T_1=t_1$ 起步；对 $j\ge 2$ 及选定的 $j$ 个有序坐标圆，先沿最内圈施用 $\mathcal L^{j-1}t_j$（保留外侧 $j-1$ 个圆作参数），再沿归纳定义的包含 $\mathfrak U_{j-1}\hookrightarrow\mathcal L^{j-1}E_{j-1}\hookrightarrow\mathcal L^{j-1}V_{j-1}$ 取同伦拉回，递归得到**逐层拉回定义域**与迹映射
$$
 \mathfrak U_j\;\coloneqq\;
 \mathcal L^j E_j\times_{\mathcal L^{j-1}V_{j-1}}\mathfrak U_{j-1},\qquad
 T_j\;\coloneqq\;T_{j-1}\circ\operatorname{pr}_2\colon
 \mathfrak U_j\longrightarrow\mathbb A^1_0,
$$
其中第一投影 $\operatorname{pr}_1\colon\mathfrak U_j\hookrightarrow\mathcal L^j E_j$ 继续充当下一步的连通分支包含。
{{< /definition >}}

这列逐层拉回的定义域 $\mathfrak U_j\hookrightarrow\mathcal L^j E_j$ 都是可表 Gestalt（$\mathrm{StRing}$ 中小余极限的存在性见 [Cnossen 讲义第 5.3 节](https://animarium.org/gestalten/section/stefanich-rings/spectrification-and-colimits-of-stefanich-rings/index.html)）。记 $h_S(R)=\operatorname{Map}_{\mathrm{StRing}}(S,R)$，$\mathfrak D$ 与 $\mathbb A^1_0$ 在第一篇中已有表示环。对于移位，由于 $\sigma^k$ 是相对移位等价 $\bar\sigma_k\colon\mathrm{StRing}\xrightarrow{\sim}\mathrm{StRing}_{\sigma^k\mathbb P/}$ 与忘掉基环的遗忘函子的复合，先取该遗忘函子的左伴随 $S\mapsto(\sigma^k\mathbb P\to\sigma^k\mathbb P\sqcup S)$，再接逆等价 $\bar\sigma_k^{-1}$，所得的环 $\bar\sigma_k^{-1}(\sigma^k\mathbb P\to\sigma^k\mathbb P\sqcup S)$ 就表示 $h_S\circ\sigma^k$；对 $h_S$ 取自由环路 $\mathcal L h_S$，对应将表示环 $S$ 与生象 $S^1$ 在 $\mathrm{StRing}$ 中取余幂 $S^1\odot S\coloneqq\operatorname*{colim}_{S^1}S$；至于同伦拉回，若 $\mathcal L^2 E_2$、$\mathcal L V_1$ 与 $\mathcal L\mathfrak D$ 依次由环 $A,B,C$ 表示，环范畴中的同伦推出 $A\sqcup_B C$ 便满足
$$
 \operatorname{Map}_{\mathrm{StRing}}(A\sqcup_B C,R)
 \;\simeq\;\mathcal L^2 E_2(R)\times_{\mathcal L V_1(R)}\mathcal L\mathfrak D(R)
 \;=\;\mathfrak U_2(R),
$$
递推上去，每个 $\mathfrak U_n$ 都由 Stefanich 环的同伦推出表示。

$\mathfrak U_n$ 仅**相对于选定的逐层闭合次序**最大：它不包含 $\alpha_0=0$ 这类非环面 HSS 方块，也不保证对调坐标轴后仍留在域内。

## 高阶范畴 $\mathcal C_j(R)$ 与完全可对偶对象的迹稳定性 {#higher-trace}

另一种做法是回到顶层范畴追问：为什么刚才的 $X=\mathcal P(\{1,2\})$ 会在取完一次迹后丢掉对偶？怎样的对象条件能保证任意坐标次序下的 $n$ 重迹都有定义？

回头检查 $X=\mathcal P(\{1,2\})\in 1\mathrm{Pr}$ 的求值函子 $\operatorname{ev}_X\colon(M_{ij})\mapsto M_{11}\sqcup M_{22}$。在底层大范畴之间，它的右伴随把生象 $A\in\mathsf{An}$ 送到主对角元为 $A$、非对角元为终对象 $\ast$ 的二阶矩阵 $\begin{pmatrix}A&\ast\\ \ast&A\end{pmatrix}$；将始对象 $\varnothing$ 代入这支右伴随，非对角线上残留的 $\ast$ 使结果异于始对象，破坏了保余极限条件——换言之，$\operatorname{ev}_X$ **在 $1\mathrm{Pr}$ 内部没有右伴随**，$X$ 只是 $1$-可对偶而未达到 $2$-可对偶。对比稳定情形 $\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$，在谱范畴 $\mathrm{Sp}$ 中始对象与终对象重合为零谱 $0$，$\mathrm{Sp}\times\mathrm{Sp}$ 的求值右伴随在非对角元填入 $0$ 后依然保余极限，第一次迹 $\mathbb S\oplus\mathbb S$ 在 $\mathrm{Sp}$ 里也继续可对偶。同样回到篇首的结合环谱右模范畴 $\mathrm{Mod}_A\in\mathrm{Pr}^{\mathrm L}_{\mathrm{st}}$：它总是 $1$-可对偶的，而要求其余求值与求值在内部继续拥有保余极限的右伴随（即达到 $2$-可对偶），恰等价于 $A$ 同时满足光滑与紧致（proper）条件（[HSS 命题 4.23](https://arxiv.org/pdf/1511.03589#page=23)），此时 $\mathrm{THH}(A)$ 在 $\mathrm{Sp}$ 中必为可对偶的有限谱。

要把“求值与余求值在各层内部继续拥有伴随”写严格，我们先对各层环境范畴中的对象归纳截取紧对象，从 $R\in\mathrm{StRing}$ 的第 $j$ 层取出对称幺半 $(\infty,j)$-范畴 $\mathcal C_j(R)$。

{{< definition id="def-cj" title="对称幺半 $(\infty,j)$-范畴 $\mathcal C_j(R)$ 与完全可对偶核 $\mathfrak D_j(R)$" >}}

按层级 $k\ge 0$ 对环境范畴对象 $\mathcal E\in k\mathrm{Pr}$ 递归定义 $(\infty,k)$-范畴 $\mathfrak c_k(\mathcal E)$：

1. **对象与充实态射对象**：当 $k=0$ 时，置 $\mathfrak c_0(\mathcal E)\coloneqq\mathcal E\in\mathsf{An}$。当 $k\ge 1$ 时，记 $\mathcal E_1\in 1\mathrm{Pr}$ 为 $\mathcal E$ 忘掉高阶模结构后的底层 $\kappa$-可表现范畴，取其全体 $\kappa$-紧对象 $\mathrm{Ob}(\mathcal E_1^\kappa)$ 作为 $\mathfrak c_k(\mathcal E)$ 的对象。对任意 $X,Y\in\mathcal E_1^\kappa$，取 $\mathcal E$ 在 $(k-1)\mathrm{Pr}$ 中的充实内 Hom 对象 $\underline{\operatorname{Hom}}_{\mathcal E}(X,Y)\in(k-1)\mathrm{Pr}$（当 $k=1$ 时即映射生象 $\operatorname{Map}_{\mathcal E_1}(X,Y)\in\mathsf{An}$），归纳施用 $\mathfrak c_{k-1}$ 得到 $(\infty,k-1)$-范畴 $\operatorname{Hom}_{\mathfrak c_k(\mathcal E)}(X,Y)\coloneqq\mathfrak c_{k-1}(\underline{\operatorname{Hom}}_{\mathcal E}(X,Y))$。结合[充实伴随](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=27)与上节对 $V_j(R)$ 的刻画，舍去不可逆高阶态射后，$\mathfrak c_k(\mathcal E)$ 的底层 $(\infty,1)$-范畴恰为满子范畴 $\mathcal E_1^\kappa$。

2. **对称幺半结构与层间等价**：各级 $k\mathrm{Pr}$ 的态射类由 $\mathrm{Pr}^{\mathrm L}_\kappa$ 归纳生成，按定义保持各级 $\kappa$-紧对象（见 [Cnossen 讲义第 8 页](https://animarium.org/gestalten.pdf#page=8)与 [Scholze 定义 2.10](https://people.mpim-bonn.mpg.de/scholze/Gestalten.pdf#page=25)），使内部复合落在所选紧对象子范畴内，并赋予 $\mathfrak c_k\colon k\mathrm{Pr}\to\mathsf{Cat}_{(\infty,k)}$ 松对称幺半结构（借充实基范畴变换实现，参见 [Gepner–Haugseng](https://arxiv.org/pdf/1312.3178#page=43)）。对 $R\in\mathrm{StRing}$ 与 $j\ge 0$，将 $\mathfrak c_j$ 施于交换代数 $R_j\in\mathrm{CAlg}(j\mathrm{Pr})$（单位映射 $\mathsf{An}\to(\sigma^{j-1}R)_1$ 属于 $1\mathrm{Pr}$，保证张量单位 $\mathbb 1$ 为 $\kappa$-紧对象），即得对称幺半 $(\infty,j)$-范畴 $\mathcal C_j(R)\coloneqq\mathfrak c_j(R_j)$；特别地 $\mathcal C_0(R)=R_0$。由 $\underline{\operatorname{End}}_{R_j}(\mathbb 1)\simeq R_{j-1}$ 立得对称幺半 $(\infty,j-1)$-范畴的典范等价
   $$
    \Omega\mathcal C_j(R)\;=\;\mathfrak c_{j-1}\bigl(\underline{\operatorname{End}}_{R_j}(\mathbb 1)\bigr)\;\simeq\;\mathcal C_{j-1}(R).
   $$
   对 $j\ge 1$，记 $\mathfrak D_j(R)\coloneqq(\mathcal C_j(R)^{\mathrm{fd}})^\simeq$ 为 $\mathcal C_j(R)$ 中完全可对偶对象（即 $j$-可对偶对象）组成的群胚核，并在第 $0$ 层置 $\mathfrak D_0(R)\coloneqq R_0=\mathbb A^1_0(R)$（不要求 $R_0$ 中的元素对乘法可逆）；特别地，$\mathfrak D_1=\mathfrak D$。任意环态射 $R\to R'$ 在第 $j$ 层属于 $\mathrm{CAlg}(j\mathrm{Pr})$，保持各级 $\kappa$-紧对象、对偶与各级伴随，使 $\mathcal C_j(R)$、上述层间等价及 $\mathfrak D_j(R)$ 对 $R$ 自然。
{{< /definition >}}

在 $\mathcal C_j(R)$ 中，各阶充实层取的都是紧对象组成的满子范畴，因此在 $\mathcal C_j(R)$ 内构造的对偶与各级伴随仍留在 $\mathcal C_j(R)$ 中。完全可对偶对象沿一次迹的遗传性由下面这条引理确立。

{{< lemma id="lem-trace-stability" title="完全可对偶对象的迹稳定性" >}}

设 $\mathcal C$ 是对称幺半 $(\infty,j)$-范畴（$j\ge 2$），$X\in\mathcal C$ 完全可对偶（即 $j$-可对偶），$F\colon X\xrightarrow{\sim}X$ 为自等价。记 $\Omega\mathcal C\coloneqq\underline{\operatorname{End}}_{\mathcal C}(\mathbb 1_{\mathcal C})$ 为张量单位 $\mathbb 1_{\mathcal C}$ 的充实自同态对称幺半 $(\infty,j-1)$-范畴，则一次迹 $\operatorname{Tr}_{\mathcal C}(F)$ 在 $\Omega\mathcal C$ 中完全可对偶（即 $(j-1)$-可对偶）。
{{< /lemma >}}

**证明**

分四步逐级验证 $\operatorname{Tr}_{\mathcal C}(F)$ 在 $\Omega\mathcal C$ 中的对偶、三角恒等式、高阶伴随与同伦相容性：

1. **迹对象的对偶构造**：在 $\Omega\mathcal C$ 中，由 Eckmann–Hilton 互换律，幺半张量积 $A\otimes_{\Omega\mathcal C}B$ 与 $\mathcal C$ 中单位自同态的一阶复合 $A\circ B$ 典范等价，张量单位 $\mathbb 1_{\Omega\mathcal C}$ 即恒等自同态 $\mathrm{id}_{\mathbb 1_{\mathcal C}}$。记对称幺半换位为 $\beta_{X^\vee,X}\colon X^\vee\otimes X\xrightarrow{\sim}X\otimes X^\vee$（避免与移位 $\sigma$ 混记），将 $A\coloneqq\operatorname{Tr}_{\mathcal C}(F)$ 展开为 $\mathcal C$ 中四支一态射的复合
   $$
    \mathbb 1_{\mathcal C}
    \xrightarrow{\;\operatorname{coev}_X\;}X^\vee\otimes X
    \xrightarrow{\;\mathrm{id}_{X^\vee}\otimes F\;}X^\vee\otimes X
    \xrightarrow{\;\beta_{X^\vee,X}\;}X\otimes X^\vee
    \xrightarrow{\;\operatorname{ev}_X\;}\mathbb 1_{\mathcal C}.
   $$
   因 $X$ 在 $\mathcal C$ 中 $j$-可对偶（$j\ge 2$），$\operatorname{coev}_X$ 与 $\operatorname{ev}_X$ 在 $\mathcal C$ 中均拥有右伴随 $(\operatorname{coev}_X)^R$ 与 $(\operatorname{ev}_X)^R$；又因 $F$ 与对称换位 $\beta_{X^\vee,X}$ 均为等价，以各自的逆等价 $\mathrm{id}_{X^\vee}\otimes F^{-1}$ 与 $\beta_{X,X^\vee}$ 为右伴随。令四支右伴随反序复合为
   $$
    A^R\;\coloneqq\;(\operatorname{coev}_X)^R\circ(\mathrm{id}_{X^\vee}\otimes F^{-1})\circ\beta_{X,X^\vee}\circ(\operatorname{ev}_X)^R\colon\mathbb 1_{\mathcal C}\longrightarrow\mathbb 1_{\mathcal C}.
   $$

   对任意两对可复合伴随 $u\dashv u^R$ 与 $v\dashv v^R$，按图 6 左栏在同伦 $2$-范畴 $\mathrm{h}_2\mathcal C$ 中将 $\eta_u,\eta_v$ 嵌套成复合单位 $\eta_{v\circ u}$，将 $\varepsilon_u,\varepsilon_v$ 嵌套成复合余单位 $\varepsilon_{v\circ u}$。限制到 $\mathbb 1_{\mathcal C}$ 的自同态上时，图中的上下并排 $v\circ u$ 对应张量积 $\otimes_{\Omega\mathcal C}$，从左到右的二态射复合则对应 $\Omega\mathcal C$ 中的一态射复合。对 $A$ 的四段因子递推三次得复合伴随 $A\dashv A^R$；因 $A,A^R$ 均为 $\mathbb 1_{\mathcal C}$ 的自同态，可在 $\Omega\mathcal C$ 中取对偶对象 $A^\vee\coloneqq A^R$，并置余求值 $\operatorname{coev}_A\coloneqq\eta_A\colon\mathbb 1_{\Omega\mathcal C}\to A^\vee\otimes_{\Omega\mathcal C}A$、求值 $\operatorname{ev}_A\coloneqq\varepsilon_A\colon A\otimes_{\Omega\mathcal C}A^\vee\to\mathbb 1_{\Omega\mathcal C}$。

<figure id="trace-fig-6" class="trace-figure">
  <a href="/notebook/trace/zh/fig-06-adjunction-zigzag.svg" data-trace-view="image" aria-label="放大图 6 · 复合伴随在 2-范畴弦图中的三角恒等式：内帽先滑过内杯拉直内层，再拉直外层得恒等">
    <picture>
      <source media="(max-width: 630px)" srcset="/notebook/trace/zh/compact/fig-06-adjunction-zigzag.svg">
      <img src="/notebook/trace/zh/fig-06-adjunction-zigzag.svg" alt="复合伴随在 2-范畴弦图中的三角恒等式：内帽先滑过内杯拉直内层，再拉直外层得恒等" width="888" height="302" loading="lazy" decoding="async">
    </picture>
  </a>
</figure>

**图 6　复合伴随 $(v\circ u)\dashv(u^R\circ v^R)$ 的三角恒等式。** 实线正向弦表示 $u$（蓝）与 $v$（绿），虚线反向弦表示右伴随 $u^R$ 与 $v^R$。

2. **对偶三角恒等式**：在图 6 中，内帽 $\varepsilon_u$ 与内杯 $\eta_v$ 处在上下不相交的水平带内，由 $2$-范畴的互换律可将 $\varepsilon_u$ 向左滑过 $\eta_v$ 与 $\eta_u$ 相接，再依次用 $u\dashv u^R$ 与 $v\dashv v^R$ 的三角恒等式由内向外拉直为 $\mathrm{id}_{v\circ u}$；右伴随 $u^R\circ v^R$ 的另一条三角复合对称地拉直为 $\mathrm{id}_{u^R\circ v^R}$。沿四段因子递推并按上述对应改写回 $(\Omega\mathcal C,\otimes_{\Omega\mathcal C},\mathrm{id}_{\mathbb 1_{\mathcal C}})$，即得 $(A,A^\vee,\operatorname{coev}_A,\operatorname{ev}_A)$ 的两条对偶三角恒等式。当 $j=2$ 时，$\Omega\mathcal C$ 已是 $(\infty,1)$-范畴，引理证毕。

3. **余求值与求值的高阶伴随（$j\ge 3$）**：此时 $\operatorname{coev}_A=\eta_A$ 与 $\operatorname{ev}_A=\varepsilon_A$ 作为 $\Omega\mathcal C$ 中的一态射（即 $\mathcal C$ 中的二态射），还需逐阶拥有左右伴随，即它们自身拥有左右伴随、所得伴随的单位与余单位继续拥有左右伴随，递归至 $\Omega\mathcal C$ 的第 $j-2$ 阶（对应 $\mathcal C$ 的第 $j-1$ 阶）。在图 6 左栏中，$\eta_A$ 与 $\varepsilon_A$ 是先把四对基本伴随的单位、余单位与组成 $A,A^R$ 的各段一态射作胡须复合（上下并排这些一态射的恒等弦），再从左到右合成的。由于 $X$ 在 $\mathcal C$ 中 $j$-可对偶，$\operatorname{coev}_X\dashv(\operatorname{coev}_X)^R$ 与 $\operatorname{ev}_X\dashv(\operatorname{ev}_X)^R$ 的单位和余单位已拥有直至 $\mathcal C$ 第 $j-1$ 阶的逐级左右伴随；两支等价 $\mathrm{id}_{X^\vee}\otimes F$ 与 $\beta_{X^\vee,X}$ 的单位和余单位是可逆二态射，拥有各阶左右伴随；而胡须复合作为充实态射 $(\infty,j-1)$-范畴之间的函子保持各级伴随及其单位、余单位。至于每一阶充实态射范畴内从左到右的复合，将同一套嵌套杯帽构造升至第 $r$ 阶（左右伴随均按反序复合），新产生的第 $r+1$ 阶单位与余单位仍由原单位、余单位经胡须复合与合成得到，故对 $r=2,\ldots,j-1$ 归纳即得所需的全部逐级左右伴随。

4. **高阶同伦相容性**：依照 [Lurie 定义 2.3.13、2.3.16、断言 2.3.19 与定义 2.3.21](https://www.math.ias.edu/~lurie/papers/cobordism.pdf#page=22)（另见 [HSS 备注 2.12 与第 4.4 节第 23 页](https://arxiv.org/pdf/1511.03589#page=23)及同伦相容伴随提升定理 [Riehl–Verity](https://arxiv.org/pdf/1310.8279)），对称幺半 $(\infty,j-1)$-范畴 $\Omega\mathcal C$ 的完全可对偶子范畴 $(\Omega\mathcal C)^{\mathrm{fd}}\subset\Omega\mathcal C$ 由各级同伦 $2$-范畴中的伴随存在性刻画：一旦对象的对偶以及直至第 $j-2$ 阶的逐级左右伴随在相应同伦 $2$-范畴中存在，相容的高阶伴随资料便组成可缩生象。前 3 步已为 $A=\operatorname{Tr}_{\mathcal C}(F)$ 备齐这些伴随（换个角度看，引理假设使组成 $A$ 的四支一态射均属于对复合封闭的 $\mathcal C^{\mathrm{fd}}$，故 $A\in\Omega(\mathcal C^{\mathrm{fd}})\subset(\Omega\mathcal C)^{\mathrm{fd}}$）。因此 $A$ 在 $\Omega\mathcal C$ 中完全可对偶。$\blacksquare$

现在对 $\mathcal C=\mathcal C_j(R)$ 应用上述引理。当 $j=1$ 时置 $\tau_1=t_1=\operatorname{tr}\colon\mathcal L\mathfrak D_1\to\mathbb A^1_0=\mathfrak D_0$。当 $j\ge 2$ 时，$\mathcal C_j(R)$ 的底层范畴是满子范畴 $\mathcal M_j(R)^\kappa$，每个完全可对偶对象首先 $1$-可对偶，给出连通分支包含 $\mathfrak D_j(R)\hookrightarrow E_j(R)$。结合上述引理与等价 $\Omega\mathcal C_j(R)\simeq\mathcal C_{j-1}(R)$，单步迹 $t_j\colon\mathcal L E_j\to V_{j-1}$ 限制在 $\mathcal L\mathfrak D_j$ 上就落回下一层的完全可对偶核：
$$
 \tau_j\colon\mathcal L\mathfrak D_j\longrightarrow\mathfrak D_{j-1}.
$$
这支态射把环路连同环路之间的高阶路径与比较同伦下传。逐层复合便得到环面局部系上的 $n$ 重迹：
$$
 \operatorname{Tr}^{(n)}
 \;=\;\tau_1\circ\mathcal L\tau_2\circ\cdots\circ\mathcal L^{n-1}\tau_n\colon
 \mathcal L^n\mathfrak D_n\longrightarrow\mathbb A^1_0.
$$

由拉回 $\mathfrak U_j$ 的泛性质，$\mathcal L^{j-1}\tau_j$ 与归纳包含 $\mathcal L^{j-1}\mathfrak D_{j-1}\hookrightarrow\mathfrak U_{j-1}$ 诱导出连通分支包含 $\mathcal L^j\mathfrak D_j\hookrightarrow\mathfrak U_j$，并使 $\operatorname{Tr}^{(n)}$ 与 $T_n$ 在 $\mathcal L^n\mathfrak D_n$ 上的限制一致：

{{< tikzcd width="335" alt="完全可对偶输入经迹稳定性落入下一层完全可对偶核，由拉回泛性质嵌入逐层拉回域 U_j 的交换图" >}}
\mathcal{L}^j\mathfrak{D}_j \ar[r, "\mathcal{L}^{j-1}\tau_j"] \ar[d, hook] & \mathcal{L}^{j-1}\mathfrak{D}_{j-1} \ar[d, hook] & \\
\mathfrak{U}_j \ar[r, "\operatorname{pr}_2"] \ar[d, hook, "\operatorname{pr}_1"'] \ar[dr, phantom, very near start, "\lrcorner"] & \mathfrak{U}_{j-1} \ar[d, hook] \ar[r, "T_{j-1}"] & \mathbb{A}^1_0 \\
\mathcal{L}^j E_j \ar[r, "\mathcal{L}^{j-1} t_j"'] & \mathcal{L}^{j-1} V_{j-1} &
{{< /tikzcd >}}

对照这两种环面高阶迹的定义域：

- **给定闭合顺序下的最大拉回域** $\mathfrak U_n\hookrightarrow\mathcal L^n E_n$：沿选定的坐标闭合次序，保留每一步迹值仍可对偶的环面局部系。

- **与闭合顺序无关的完全可对偶定义域** $\mathcal L^n\mathfrak D_n\hookrightarrow\mathfrak U_n$：顶层完全可对偶性保证每次取迹后仍留在下一层完全可对偶对象中，任意置换环面坐标轴都不会越出定义域。

当 $n\ge 2$ 时，包含 $\mathcal L^n\mathfrak D_n\hookrightarrow\mathfrak U_n$ **可以是严格真包含**。把前面绝对基 $R=\mathbb P$ 上的两点集换成**三点集** $I=\{1,2,3\}$，取 $X=\mathcal P(I)\simeq\mathsf{An}^3\in E_2(\mathbb P)$：令内圈自等价 $F=w^*$ 由对换 $w=(12)\in S_3$（交换前两项、固定第 $3$ 项）诱导，外圈取 $G=\mathrm{id}_X$，中央比较取 $\alpha=\mathrm{id}$。先沿内圈对 $F=w^*$ 取迹时，$\mathrm{id}_X\otimes w^*$ 把三阶对角阵 $\mathrm{diag}(\ast,\ast,\ast)$ 的前两列互换，经对称转置后主对角线上只剩第 $3$ 项不动点：
$$
 \operatorname{Tr}_{1\mathrm{Pr}}(w^*)
 \;\simeq\;\varnothing\sqcup\varnothing\sqcup\ast
 \;\simeq\;\ast\;\in\;\mathsf{An}.
$$
单点 $\ast$ 是 $(\mathsf{An},\times,\ast)$ 的张量单位从而可对偶，故这组环面局部系**属于** $\mathfrak U_2(\mathbb P)$（第二次取迹得 $\ast$）。然而 $\operatorname{Tr}_{1\mathrm{Pr}}(\mathrm{id}_X)\simeq\{1,2,3\}\notin\mathfrak D_1(\mathbb P)$，对照迹稳定性引理可知 $X\notin\mathfrak D_2(\mathbb P)$，该点**不属于** $\mathcal L^2\mathfrak D_2(\mathbb P)$，由此看到 $\mathcal L^2\mathfrak D_2(\mathbb P)\subsetneq\mathfrak U_2(\mathbb P)$。

同一个例子也展示了 $\mathfrak U_n$ 对闭合顺序的依赖：若对这组环面局部系对调横纵两轴，改先沿 $G=\mathrm{id}_X$ 取第一次迹，算出的三点集 $\{1,2,3\}$ 不可对偶，对调后的环面映射便越出 $\mathfrak U_2(\mathbb P)$。$\mathfrak U_n$ 只相对于选定的逐层闭合顺序最大，而 $\mathcal L^n\mathfrak D_n$ 是对一切坐标次序都适用的充分定义域。

## 与 HSS 迭代迹的整族比较及环面平移不变性 {#comparison-and-translations}

回头核对 $\mathcal L^n\mathfrak D_n$ 上复合出的 $\operatorname{Tr}^{(n)}$ 与开头 HSS 迭代高阶迹的关系。在图 5 取 $\lambda=2$ 的单个方块上，无论走拉回映射 $\mathcal L t_2$ 还是将方块视作 [HSS 自同态范畴](https://arxiv.org/pdf/1511.03589#page=13)中 $(U,\mathrm{id}_U)$ 的自同态套用四步公式，第一次取迹都给出 $\mathbb Q$ 上的数乘 $2\,\mathrm{id}_{\mathbb Q}$，第二次取迹都算出 $2$。

再推广到整族环面参数 $\mathcal L^n\mathfrak D_n(R)$ 上。借[第一篇的带标记一维配边模型](/zh/notes/the-circle-in-the-trace/#universal-trace) $\mathcal B(S^1)$，完全可对偶对象上自等价的群胚核由指向 $\mathcal M_j(R)$ 的对称幺半配边函子分类：
$$
 \bigl(\operatorname{Aut}(\mathcal C_j(R)^{\mathrm{fd}})\bigr)^\simeq
 \;\simeq\;\mathcal L\mathfrak D_j(R)
 \;\hookrightarrow\;\operatorname{Fun}^{\otimes}\bigl(\mathcal B(S^1),\mathcal M_j(R)\bigr)^\simeq.
$$
按 [HSS 定义 2.9](https://arxiv.org/pdf/1511.03589#page=12)，将 HSS 的一次迹函子限制到 $\mathcal L\mathfrak D_j(R)$ 上，与单步迹 $\tau_j$（即 $t_j$ 在 $\mathcal L\mathfrak D_j(R)$ 上的限制）一样，都是将对应的配边函子在同一条正向绕一圈的恒等标记闭圆 $(S^1,\mathrm{id}_{S^1})\in\operatorname{Map}_{\mathcal B(S^1)}(\varnothing,\varnothing)$ 处求值落入 $V_{j-1}(R)$。因为 $\mathfrak D_{j-1}(R)\hookrightarrow V_{j-1}(R)$ 是连通分支包含，两边诱导的生象映射 $\mathcal L\mathfrak D_j(R)\to\mathfrak D_{j-1}(R)$ 连同随参数变化的全部高阶路径同伦（包括图 4 中外圈闭路对应的诱导自同态 $G_\alpha$）完全一致；再由对称幺半函子下 $(\operatorname{Aut}(\mathcal E))^\simeq\simeq\mathcal L(\mathcal E^\simeq)$ 的自然性（[HSS 定义 2.11 与备注 2.12](https://arxiv.org/pdf/1511.03589#page=13)），沿同一次序迭代 $n$ 次即确认 $\operatorname{Tr}^{(n)}$ 与 HSS 的 $n$ 重迹在可逆环面局部系 $\mathcal L^n\mathfrak D_n$ 上的限制整族等价。

第一篇末尾还证明过，对配边圆旋转 $\mathbb T_{\mathrm{bord}}$ 取同伦商后，环绕数 $m=1$ 的泛迹所在分支 $N_1\simeq(S^1)_{h\mathbb T_{\mathrm{bord}}}\simeq\ast$ 可缩，因此参数圆作用的同伦不动点空间 $N_1^{h\mathbb T_{\mathrm{par}}}\simeq\ast$ 同样可缩，给出单步迹随参数圆旋转的典范同伦不变结构（与 [HSS 定理 2.14](https://arxiv.org/pdf/1511.03589#page=14) 一致）。记第 $j$ 步最内圈为 $\mathbb T_j$、外侧 $j-1$ 个参数圆为 $\mathbb T^{j-1}$：使 $V_{j-1}$ 带平凡 $\mathbb T_j$-作用，单步迹 $t_j\colon\mathcal L E_j\to V_{j-1}$ 便是等变范畴 $\operatorname{Fun}(B\mathbb T_j,\mathrm{Gest})$ 中的态射；在该等变范畴内施用外侧余幂 $\mathcal L^{j-1}=(-)^{\mathbb T^{j-1}}$，由 $\operatorname{Fun}(B\mathbb T^{j-1},\operatorname{Fun}(B\mathbb T_j,\mathrm{Gest}))\simeq\operatorname{Fun}(B\mathbb T^j,\mathrm{Gest})$ 使下底边 $\mathcal L^{j-1}t_j$ 带齐 $\mathbb T^j$ 各因子间的交叉同伦，再与沿投影 $\mathbb T^j\to\mathbb T^{j-1}$ 拉回的归纳包含 $\mathfrak U_{j-1}\hookrightarrow\mathcal L^{j-1}V_{j-1}$ 取 $\mathbb T^j$-等变同伦拉回，便逐层赋予 $T_n\colon\mathfrak U_n\to\mathbb A^1_0$ 及其在 $\mathcal L^n\mathfrak D_n$ 上的限制 $\operatorname{Tr}^{(n)}$ 一套**环面 $(S^1)^n$ 的同伦相容平移不变结构**（与 [HSS 备注 2.16](https://arxiv.org/pdf/1511.03589#page=14) 相合）。

环面平移只挪动各圆参数的起点，不改变各轴定向或闭合次序。至于对调两条坐标轴——它在图 5 中把迹从 $2$ 翻成 $1/2$，也使三点集对换的例子越出 $\mathfrak U_2(\mathbb P)$——那属于 $\mathrm{GL}_2(\mathbb Z)$ 中行列式为 $-1$ 的换基，落在环面平移群之外。

再回头看一眼图 4：若方块的上下两条横边分别是两个**不同** $1$-可对偶对象的自同态，竖向由带右伴随的一态射相连，沿横向取第一次迹仍然能把整块松交换方块化为两个迹对象之间的一支态射。在[下一篇《迹与特征标》](/zh/notes/characters-from-higher-traces/)里，我们从群表示的经典特征标出发，把局部系在整个自由环路空间上的特征标表为这样一支连接两个范畴维数的态射。

<nav class="trace-next" aria-label="合集">
  <a href="/zh/notes/the-circle-in-the-trace/">上篇 · 迹里的圆周</a>
  <a href="/zh/notes/characters-from-higher-traces/">下篇 · 迹与特征标</a>
</nav>

+++
order = 7
catalog_order = 457
related = ["brownian-motion", "quadratic-variation", "filtration-and-stopping-time", "martingale", "ito-lemma", "lp-spaces", "stochastic-differential-equation", "risk-neutral-measure"]
aliases = ["Itô 积分", "Itô integral"]
keywords = [
  "Itô 等距", "stochastic integral", "简单可预测过程", "伊藤积分", "Ito 积分", "Ito integral", "Itô 等距公式", "Itô isometry",
  "simple predictable process", "Wiener 积分", "Wiener integral", "Stratonovich 积分", "Stratonovich integral",
  "BDG 不等式", "Burkholder–Davis–Gundy inequalities", "鞅表示定理", "martingale representation theorem",
]
passages = [
  { url = "/notes/from-binomial-trees-to-brownian-motion/#rs-failure-and-ito-germ", order = 10 },
  { url = "/learning/stochastic.pdf#page=109", order = 119 },
  { url = "/learning/stochastic.pdf#page=110", order = 120 },
  { url = "/learning/stochastic.pdf#page=111", order = 120 },
  { url = "/learning/stochastic.pdf#page=135", order = 126, example = true },
  { url = "/learning/stochastic.pdf#page=136", order = 126, example = true },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=109"
zh = "随机过程与金融市场 PDF · 定义 4.11、4.12（简单可预测过程及其积分）"
en = "Stochastic Processes and Financial Markets PDF · Definitions 4.11 and 4.12 (simple predictable processes and their integrals)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=110"
zh = "随机过程与金融市场 PDF · 定理 4.13、4.14（Itô 等距与均方延拓）"
en = "Stochastic Processes and Financial Markets PDF · Theorems 4.13 and 4.14 (Itô isometry and extension in mean square)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=111"
zh = "随机过程与金融市场 PDF · 局部化与连续半鞅积分"
en = "Stochastic Processes and Financial Markets PDF · Localization and integration against continuous semimartingales"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=135"
zh = "随机过程与金融市场 PDF · 定义 5.11（贴现自融资交易增益）"
en = "Stochastic Processes and Financial Markets PDF · Definition 5.11 (discounted gains from self-financing trading)"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=136"
zh = "随机过程与金融市场 PDF · 鞅表示与复制持仓"
en = "Stochastic Processes and Financial Markets PDF · Martingale representation and replicating strategies"

[[sources]]
collection = "notes"
url = "/zh/notes/from-binomial-trees-to-brownian-motion/#rs-failure-and-ito-germ"
url_en = "/en/notes/from-binomial-trees-to-brownian-motion/#rs-failure-and-ito-germ"
zh = "从二叉树到 Brown 运动 · Riemann–Stieltjes 积分的失效与 Itô 公式的离散雏形"
en = "From Binomial Trees to Brownian Motion · Failure of Riemann–Stieltjes integration and the discrete germ of Itô's formula"

[[references]]
author = "Michael R. Tehranchi"
title = "Stochastic Calculus"
url = "https://www.statslab.cam.ac.uk/~mrt31/StoCal/notes.pdf"
lang = "en"
locators = [{ locator = "The predictable σ-field", page = 40 }, { locator = "Density of simple processes", page = 41 }, { locator = "Localization", page = 44 }, { locator = "Itô’s martingale representation theorem", page = 67 }]

[[references]]
author = "David Nualart"
title = "Lecture 2. Stochastic Calculus"
url = "https://www.math.drexel.edu/~song/Gene%20Golub%20Summer%20School/Nualart/Lecture-2.pdf"
lang = "en"
locators = [{ locator = "Stratonovich integral", page = 44 }]

[[references]]
author = "Partha Dey"
title = "Lecture 17. BDG Inequality"
url = "https://psdey.web.illinois.edu/MATH562FA23/lec17.pdf"
lang = "en"
locators = [{ locator = "Theorem 17.1", page = 1 }]
+++

# Itô 随机积分

要把 [[brownian-motion|Brown 运动]] $W$ 在各段时间内的增量加权求和，每段的权重最迟要在什么时候确定？构造 **Itô 积分**时，我们先让权重在每一段内保持不变。每段开始时，就得根据当时已有的信息把这一段的权重定下来。

图中上方的阶梯线表示权重过程 $H$，下方是 $W$ 的一次观测记录。我们来看从 $t_1$ 到 $t_2$ 的这一段。

![t₁ 处的实心点表示上一段的权重，空心点所在的水平线表示新权重。下方标出了同一时段两端的 Brown 运动取值及它们的差。](#fig-1)
*在 $t_1$ 处，实心点给出 $H_{t_1}=\eta_0$。此时定下的 $\eta_1$ 用于接下来的一段 $(t_1,t_2]$，所以这条线段左端画空心点。*

到了 $t_2$，用 $t_1$ 时定好的权重乘这一段的增量，就得到 $\eta_1(W_{t_2}-W_{t_1})$。把各段的乘积加起来，便是这个阶梯过程的 Itô 积分。对于一般的平方可积可预测过程，先用这样的阶梯过程逼近，再对它们的积分取均方极限。

## 定义

::: definition [简单可预测过程] {#def-simple-predictable-process}
在概率空间 $(\Omega,\mathcal F,P)$ 上给定满足通常条件的[[filtration-and-stopping-time|滤流]]（也称滤过）$(\mathcal F_t)$。取有限区间 $[0,T]$ 的确定性分割 $0=t_0<\cdots<t_m=T$。若每个 $\eta_j$ 都是平方可积的 $\mathcal F_{t_j}$-可测实随机变量，则称

$$
H_s=\sum_{j=0}^{m-1}\eta_j\mathbf1_{(t_j,t_{j+1}]}(s)
$$

为平方可积的**简单可预测过程**。
:::

::: definition [Itô 随机积分] {#def-ito-integral}
设 $W$ 是关于满足通常条件的滤流 $(\mathcal F_t)$ 的标准 Brown 运动。在 $[0,T]$ 上取确定性分割 $0=t_0<\cdots<t_m=T$。设 $H$ 是平方可积的简单可预测过程，在每段 $(t_j,t_{j+1}]$ 上取值 $\eta_j$。对 $0\le t\le T$，定义

$$
\begin{aligned}
\delta_j^t W&=W_{t\wedge t_{j+1}}-W_{t\wedge t_j},\\
I_t(H)&=\sum_{j=0}^{m-1}\eta_j\delta_j^t W.
\end{aligned}
$$

若 $t_j<t<t_{j+1}$，$\delta_j^t W$ 只计入从 $t_j$ 到 $t$ 的增量。已经结束的各段计入全部增量，尚未开始的各段贡献为零。

一般地，设 $H$ 是可预测过程，即 $H$ 在 $[0,T]\times\Omega$ 上关于所有左连续适应过程生成的 $\sigma$-代数可测。再假设

$$
\|H\|_{\mathcal L_T^2}^2
=\mathbb E\int_0^T |H_s|^2\,\mathrm ds<\infty.
$$

把这些过程组成的空间记作 $\mathcal L_T^2$。在这个空间中，关于 $\mathrm dt\otimes P$ 几乎处处相等的过程视为同一个元素。

选取平方可积的简单可预测过程 $H^{(n)}$，使 $\|H^{(n)}-H\|_{\mathcal L_T^2}\to0$。对每个 $0\le t\le T$，定义 $H$ 关于 $W$ 的 **Itô 随机积分**为以下均方极限

$$
\begin{aligned}
\int_0^t H_s\,\mathrm dW_s
&=I_t(H)\\
&=\lim_{n\to\infty}^{L^2(P)}I_t(H^{(n)}).
\end{aligned}
$$
:::

## 例子

**左端点取值的限制.** 要求权重在每段开始时就已确定，只是限制了选取权重时能用的信息。如果每段都取 $H$ 在左端点的值作为权重，分割越来越细时，所得的阶梯过程一定能在 $\mathcal L_T^2$ 中逼近 $H$ 吗？

在 $[0,1]$ 上令 $H_s=\mathbf1_{\mathbb Q}(s)$。这是确定性的可预测过程。它只在有理时刻非零，因而在 $\mathcal L_1^2$ 中与零过程代表同一个元素，Itô 积分为零。但把 $[0,1]$ 等分成 $n$ 段，每个左端点都是有理数，取出的权重全为 $1$。所得阶梯过程与 $H$ 的距离恒为 $1$，增量加权和也始终是 $W_1$。

**以 Brown 运动为被积过程.** 对 $W$ 本身，左端点取值确实给出了所需的逼近。固定 $0<t\le T$，在 $[0,t]$ 的确定性分割 $\pi$ 上，令 $H^\pi_s=W_{t_j}$，其中 $t_j<s\le t_{j+1}$。由 $\mathbb E|W_s-W_{t_j}|^2=s-t_j$ 可得

$$
\begin{aligned}
\|W-H^\pi\|_{\mathcal L_t^2}^2
&=\tfrac12\sum_j(t_{j+1}-t_j)^2\\
&\le\tfrac12 t|\pi|,
\end{aligned}
$$

其中 $|\pi|$ 是最大步长。当 $|\pi|\to0$ 时，$H^\pi$ 的积分就在均方意义下收敛到 $W$ 的积分。为求这个极限，记 $\Delta W_j=W_{t_{j+1}}-W_{t_j}$。由平方差公式，

$$
\begin{aligned}
2W_{t_j}\Delta W_j
&=W_{t_{j+1}}^2-W_{t_j}^2\\
&\quad-(\Delta W_j)^2.
\end{aligned}
$$

求和时，相邻两段在公共分点处的平方项相消，右边的平方差合计为 $W_t^2-W_0^2=W_t^2$。还要减去增量的平方和。当 $|\pi|\to0$ 时，这个平方和在均方意义下收敛到[[quadratic-variation|二次变差]] $[W]_t=t$。于是

$$
\int_0^t W_s\,\mathrm dW_s=\tfrac12(W_t^2-t).
$$

这个积分过程是均值为零的鞅。

**对称和与右端点和.** 若把权重改为两端取值的平均数，每项就比取左端点时多出 $\tfrac12(\Delta W_j)^2$。把上面的平方差公式两边除以 $2$，可以看出这一项恰好抵消了右边的修正项，因而对任意分割都有

$$
\sum_j\tfrac12(W_{t_j}+W_{t_{j+1}})\Delta W_j
=\tfrac12 W_t^2.
$$

由此得到的 Stratonovich 积分 $\int_0^t W_s\circ\mathrm dW_s=\tfrac12W_t^2$ 符合经典链式法则。它比 Itô 积分多出漂移项 $t/2$，期望为 $t/2$，因而不是鞅。若改取右端点，每项比取左端点时多出 $(\Delta W_j)^2$，极限就是 $\tfrac12(W_t^2+t)$。

一般地，设 $X$ 是关于同一滤流的连续半鞅。由于连续路径在 $[0,t]$ 上有界，可用下文的局部化方法定义 $X$ 关于 $W$ 的 Itô 积分。为了考察左端点和的极限，先把 $X$ 的取值截在 $[-n,n]$ 内。固定 $n$，由连续性和控制收敛定理，当 $|\pi|\to0$ 时，左端点阶梯过程在 $\mathcal L_t^2$ 中逼近截断后的过程，相应的和便在均方意义下收敛到它的 Itô 积分。

在 $|X|$ 首次达到或超过 $n$ 之前，截断前后的过程相同，左端点和也相同。由随机积分的停止性质，两者的 Itô 积分在这段时间内也相同。由于 $P(\sup_{0\le s\le t}|X_s|\ge n)$ 随 $n\to\infty$ 趋于零，原过程的左端点和依概率收敛到它的 Itô 积分。

再看对称和。它与左端点和之差为 $\tfrac12\sum_j\Delta X_j\Delta W_j$。当 $|\pi|\to0$ 时，这个差依概率收敛到协变差的一半，因而对称和依概率收敛到 Stratonovich 积分

$$
\begin{aligned}
\int_0^t X_s\circ\mathrm dW_s
&=\int_0^t X_s\,\mathrm dW_s\\
&\quad+\tfrac12[X,W]_t.
\end{aligned}
$$

**Wiener 积分.** 若 $h\in L^2([0,T])$ 是确定性函数，选取它的一个 Borel 可测代表，用确定性阶梯函数在 $L^2$ 中逼近它。每个近似积分是独立正态增量的线性组合。由均方收敛和方差收敛，得到

$$
\int_0^T h(s)\,\mathrm dW_s
\sim\mathcal N\!\left(0,\int_0^T h(s)^2\,\mathrm ds\right).
$$

方差为零时，积分几乎必然等于零。再看以 $W$ 本身为被积过程的 Itô 积分。对 $T>0$，它的取值随 $W_T^2$ 变化，却有下界 $-T/2$，因而不服从正态分布。

## 性质

**Itô 等距公式.** 从简单可预测过程的计算中，就能看出为什么要在每段开始时确定权重。记 $Z_j=\eta_j\Delta W_j$。给定 $\mathcal F_{t_j}$，$\eta_j$ 已知，$\Delta W_j$ 与 $\mathcal F_{t_j}$ 独立，均值为零，方差为 $\Delta t_j=t_{j+1}-t_j$。因而

$$
\begin{aligned}
\mathbb E[Z_j\mid\mathcal F_{t_j}]&=0,\\
\mathbb E[Z_j^2\mid\mathcal F_{t_j}]&=\eta_j^2\Delta t_j.
\end{aligned}
$$

若 $i<j$，到 $t_j$ 时 $Z_i$ 也已知，所以 $Z_iZ_j$ 关于 $\mathcal F_{t_j}$ 的[[conditional-expectation|条件期望]]为零。把和式的平方展开再取期望，交叉项就都消失了，得到

$$
\begin{aligned}
\mathbb E|I_T(H)|^2
&=\sum_j\mathbb E[\eta_j^2]\Delta t_j\\
&=\mathbb E\int_0^T |H_s|^2\,\mathrm ds.
\end{aligned}
$$

**均方极限与连续版本.** 把两个简单逼近过程 $H^{(n)},H^{(m)}$ 写在同一分割上，对它们的差应用等距公式，得

$$
\begin{aligned}
&\|I_T(H^{(n)})-I_T(H^{(m)})\|_2\\
&\qquad=\|H^{(n)}-H^{(m)}\|_{\mathcal L_T^2}.
\end{aligned}
$$

只要两者都逼近同一个 $H$，右边就趋于零。由 $L^2(P)$ 的[[lp-spaces|完备性]]，积分的均方极限存在，并且与逼近列的选择无关。取极限，等距公式也就对所有 $H\in\mathcal L_T^2$ 成立。

把积分上限换成 $t$，同一论证给出每个固定时刻的均方极限。要同时处理整个区间上的误差，可以用 Doob 最大不等式，详见补充。由此得到 $M_t=I_t(H)$ 的连续版本。这个版本是平方可积[[martingale|鞅]]，且

$$
\mathbb E M_t=0,\qquad
[M]_t=\int_0^t H_s^2\,\mathrm ds.
$$

**局部化.** 对可预测过程 $H$，令 $A_t=\int_0^t H_s^2\,\mathrm ds$。只要 $A_T$ 几乎必然有限，即使它的期望是无穷大，仍可借助停时来构造积分。取

$$
\tau_n=\inf\{t\in[0,T]: A_t\ge n\}\wedge T,
$$

其中 $\inf\varnothing=\infty$。由于 $A$ 连续，$A_{\tau_n}\le n$。过程 $\mathbf1_{(0,\tau_n]}$ 左连续且适应，所以 $H\mathbf1_{(0,\tau_n]}$ 属于 $\mathcal L_T^2$。记它的积分过程为 $M^{(n)}$。对 $m\ge n$，由随机积分的停止性质，

$$
M^{(m)}_{t\wedge\tau_n}=M_t^{(n)}.
$$

由于 $A_T$ 几乎必然有限，对几乎每条路径，$n$ 足够大时就有 $\tau_n=T$。又因为 $m\ge n$ 时两个积分在 $[0,\tau_n]$ 上一致，把它们拼接起来就得到 $[0,T]$ 上的连续局部鞅 $M$，仍有 $[M]_t=A_t$。

**局部鞅何时是鞅.** 设 $U$ 在 $(0,1)$ 上均匀分布，且与 $W$ 独立。为了从时刻零起就知道 $U$，取 $\sigma(U,W_s:0\le s\le t)$ 的通常增广作为滤流 $(\mathcal F_t)$。由于独立性，$W$ 关于这个滤流仍是 Brown 运动。取 $H_s=U^{-a}$，则

$$
A_T=TU^{-2a},\qquad M_t=U^{-a}W_t.
$$

取 $a=1/2$ 时，$\mathbb E[U^{-1/2}]=2$，但 $\mathbb E[U^{-1}]=\infty$。由独立性，$M_t$ 可积，且对 $s<t$，增量 $U^{-1/2}(W_t-W_s)$ 关于 $\mathcal F_s$ 的条件期望为零。此时 $M$ 是鞅，却不平方可积。改取 $a=1$，对每个 $t>0$ 都有 $\mathbb E|M_t|=\infty$，所以 $M$ 只是局部鞅。

**Burkholder–Davis–Gundy（BDG）不等式.** 怎样由 $A_T$ 估计整个区间上积分的最大绝对值？对任意从零出发的连续局部鞅 $M$ 和任意 $p>0$，有仅依赖于 $p$ 的常数 $c_p,C_p>0$，使得

$$
\begin{aligned}
&c_p\,\mathbb E\!\left([M]_T^{p/2}\right)\\
&\quad\le\mathbb E\!\left[\sup_{0\le t\le T}|M_t|^p\right]\\
&\quad\le C_p\,\mathbb E\!\left([M]_T^{p/2}\right).
\end{aligned}
$$

对上面的 Itô 积分，取 $p=1$ 可知，只要 $\mathbb E\sqrt{A_T}<\infty$，$\sup_{0\le t\le T}|M_t|$ 就可积。每个 $|M_{t\wedge\tau_n}|$ 都不超过这个上界。对停止后的鞅，在条件期望等式中用控制收敛定理令 $n\to\infty$，就得到 $M$ 是鞅。

**鞅表示定理.** 给定被积过程，我们得到了积分过程。现在给定终值 $Y$，能否找出相应的被积过程？设 $(\mathcal F_t)$ 是 $W$ 的自然滤流的通常增广。对每个 $Y\in L^2(\mathcal F_T,P)$，存在唯一的 $H\in\mathcal L_T^2$，使得

$$
\mathbb E[Y\mid\mathcal F_t]
=\mathbb E Y+\int_0^t H_s\,\mathrm dW_s.
$$

这里左边取连续版本，$H$ 的唯一性按 $\mathrm dt\otimes P$ 几乎处处相等理解。若像前例那样在时刻零就知道独立的 $U$，上式便未必成立。例如取 $Y=U$，在 $t=0$ 时，左边是 $U$，右边却是常数 $1/2$。

## 关联

**扩散项.** [[stochastic-differential-equation|随机微分方程]] $\mathrm dX_t=b_t\,\mathrm dt+\sigma_t\,\mathrm dW_t$ 的积分形式是

$$
X_t=X_0+\int_0^t b_s\,\mathrm ds+\int_0^t \sigma_s\,\mathrm dW_s.
$$

设 $X_0$ 是 $\mathcal F_0$-可测实随机变量，$b$ 渐进可测，$\sigma$ 可预测，且 $\int_0^T(|b_s|+\sigma_s^2)\,\mathrm ds<\infty$ 几乎必然成立。第一个积分在几乎每条路径上都可以按通常的时间积分来算。第二个积分是 Itô 积分，给出一个连续局部鞅。

**自融资组合.** 设市场上有一只不支付股息的股票 $S$ 和一个无风险账户 $B_t=e^{rt}$。用 $B$ 作计价单位，记贴现股价为 $\widetilde S=S/B$，贴现财富为 $\widetilde V=V/B$。假定调仓所需资金都来自组合内部，且不计交易成本。若在 $(t_j,t_{j+1}]$ 上持有 $\theta_j$ 股股票，组合在这段时间内的贴现增益就是 $\theta_j(\widetilde S_{t_{j+1}}-\widetilde S_{t_j})$。持股数正是每段开始时定下的权重。

在经典 Black–Scholes 模型中，设 $S_0>0$、$\sigma>0$。在[[risk-neutral-measure|风险中性测度]] $Q$ 下，设 $W^Q$ 是标准 Brown 运动，取其自然滤流的通常增广。对可预测持股过程 $\theta$，假定 $\theta\sigma\widetilde S\in\mathcal L_T^2(Q)$。贴现股价和自融资组合的贴现财富满足

$$
\begin{aligned}
\mathrm d\widetilde S_t&=\sigma\widetilde S_t\,\mathrm dW_t^Q,\\
\mathrm d\widetilde V_t&=\theta_t\,\mathrm d\widetilde S_t\\
&=\theta_t\sigma\widetilde S_t\,\mathrm dW_t^Q.
\end{aligned}
$$

要复制贴现到期支付 $Y\in L^2(\mathcal F_T,Q)$，先用鞅表示定理写出

$$
\begin{aligned}
\widetilde V_t
&=\mathbb E_Q[Y\mid\mathcal F_t]\\
&=\mathbb E_QY+\int_0^t\varphi_s\,\mathrm dW_s^Q.
\end{aligned}
$$

比较这两个式子可知，组合中 Brown 运动增量的权重应当等于 $\varphi_t$。每股对应的权重 $\sigma\widetilde S_t$ 始终为正，因而可以由 $\varphi_t$ 确定持股数 $\theta_t$。无风险账户每份的贴现价值为 $1$，所以余下的贴现财富就给出了账户份数 $\psi_t$。于是

$$
\begin{aligned}
\theta_t&=\frac{\varphi_t}{\sigma\widetilde S_t},\\
\psi_t&=\widetilde V_t-\theta_t\widetilde S_t.
\end{aligned}
$$

这样选取的 $\theta$ 满足 $\theta\sigma\widetilde S=\varphi\in\mathcal L_T^2(Q)$，所以组合的贴现增益也平方可积。从初始财富 $\mathbb E_Q Y$ 出发，到期恰有 $\widetilde V_T=Y$。

## 补充

### 简单过程的逼近与积分的连续版本

让 $s,t$ 遍取满足 $0\le s<t\le T$ 的时刻。可预测 $\sigma$-代数由以下两类集合生成

$$
\begin{aligned}
&(s,t]\times D,\quad D\in\mathcal F_s,\\
&\{0\}\times D,\quad D\in\mathcal F_0.
\end{aligned}
$$

这两类集合的示性函数都是左连续适应过程。反过来，对任一左连续适应过程，把 $[0,T]$ 逐次二等分，每段取左端点的值，并保留零时刻的值，就能逐点逼近原过程。因此这两类集合生成的正是可预测 $\sigma$-代数。

第二类集合的 $\mathrm dt\otimes P$ 测度为零。第一类集合的示性函数是简单可预测过程，它们的有限线性组合也可以在共同加细的分割上写成简单可预测过程。这个生成族对有限交封闭，其示性函数的线性张成空间在 $L^2$ 中的闭包包含常数。由单调类定理，这个闭包包含所有有界可预测过程。再用有界截断逼近一般的平方可积可预测过程，便得到整个 $\mathcal L_T^2$。

设简单可预测过程 $H^{(n)}$ 在 $\mathcal L_T^2$ 中收敛到 $H$，记 $I^{(n)}_t=I_t(H^{(n)})$。把任意两个时刻加入分割，再逐段取条件期望，就知道 $I^{(n)}$ 是连续平方可积鞅。由 Doob 最大不等式和 Itô 等距公式，

$$
\begin{aligned}
&\mathbb E\sup_{t\le T}|I_t^{(n)}-I_t^{(m)}|^2\\
&\qquad\le 4\|H^{(n)}-H^{(m)}\|_{\mathcal L_T^2}^2.
\end{aligned}
$$

所以积分过程在 $L^2(\Omega;C[0,T])$ 中收敛到一个连续过程 $M$。在每个固定时刻，均方极限的唯一性保证 $M_t=I_t(H)$ 几乎必然成立。两个连续版本在所有有理时刻同时相等的概率为一，由连续性就得到它们不可区分。

对简单过程，逐段用条件二阶矩公式还可知

$$
(I_t^{(n)})^2-\int_0^t(H_s^{(n)})^2\,\mathrm ds
$$

是鞅。由 Cauchy–Schwarz 不等式，两项分别在 $L^1(P)$ 中收敛到 $M_t^2$ 和 $A_t=\int_0^t H_s^2\,\mathrm ds$。在两个鞅的条件期望等式中取极限，得到 $M$ 和 $M^2-A$ 都是鞅。由于 $A$ 是从零出发的连续适应递增过程，二次变差的唯一性给出 $[M]=A$。

# Itô stochastic integral

Suppose we want a weighted sum of the increments of [[brownian-motion|Brownian motion]] $W$ over successive time intervals. When must we choose the weight for each increment? To construct the **Itô integral**, we start with weights that are constant on each interval. We must choose each weight by the start of its interval, using only the information available at that time.

The upper panel shows the step process $H$ that gives the weights. The lower panel shows observations of $W$. Consider the interval from $t_1$ to $t_2$.

![At time t₁ the filled dot marks the previous weight. The horizontal line starting with an open circle shows the new weight. The lower panel marks the difference between the two Brownian observations at the ends of the interval.](#fig-1)
*The filled dot at $t_1$ gives $H_{t_1}=\eta_0$. The weight $\eta_1$ chosen at $t_1$ applies on $(t_1,t_2]$, so its segment starts with an open circle.*

At $t_2$ we can multiply the observed increment by the weight chosen at $t_1$ to get $\eta_1(W_{t_2}-W_{t_1})$. Adding the products gives the Itô integral of the step process. We approximate a general square-integrable predictable integrand by such step processes and take the mean-square limit of their integrals.

## Definition

::: definition [Simple predictable process] {#def-simple-predictable-process}
Fix a [[filtration-and-stopping-time|filtration]] $(\mathcal F_t)$ satisfying the usual conditions on a probability space $(\Omega,\mathcal F,P)$. Let $0=t_0<\cdots<t_m=T$ be a deterministic partition of a finite interval $[0,T]$. If each $\eta_j$ is a square-integrable, $\mathcal F_{t_j}$-measurable real random variable, we call

$$
H_s=\sum_{j=0}^{m-1}\eta_j\mathbf1_{(t_j,t_{j+1}]}(s)
$$

a square-integrable **simple predictable process**.
:::

::: definition [Itô stochastic integral] {#def-ito-integral}
Let $W$ be a standard Brownian motion with respect to a filtration $(\mathcal F_t)$ satisfying the usual conditions. Fix a deterministic partition $0=t_0<\cdots<t_m=T$ of $[0,T]$. Let $H$ be a square-integrable simple predictable process with value $\eta_j$ on each interval $(t_j,t_{j+1}]$. For $0\le t\le T$, define

$$
\begin{aligned}
\delta_j^t W&=W_{t\wedge t_{j+1}}-W_{t\wedge t_j},\\
I_t(H)&=\sum_{j=0}^{m-1}\eta_j\delta_j^t W.
\end{aligned}
$$

If $t_j<t<t_{j+1}$, the increment $\delta_j^t W$ runs only from $t_j$ to $t$. We include the full increment for each completed interval and nothing for intervals that have yet to begin.

More generally, let $H$ be predictable, that is, measurable with respect to the $\sigma$-algebra on $[0,T]\times\Omega$ generated by all left-continuous adapted processes. Suppose also that

$$
\|H\|_{\mathcal L_T^2}^2
=\mathbb E\int_0^T |H_s|^2\,\mathrm ds<\infty.
$$

These processes form the space $\mathcal L_T^2$ once we identify processes that agree $\mathrm dt\otimes P$-almost everywhere.

Choose square-integrable simple predictable processes $H^{(n)}$ with $\|H^{(n)}-H\|_{\mathcal L_T^2}\to0$. For each $0\le t\le T$, the **Itô stochastic integral** of $H$ with respect to $W$ is the mean-square limit

$$
\begin{aligned}
\int_0^t H_s\,\mathrm dW_s
&=I_t(H)\\
&=\lim_{n\to\infty}^{L^2(P)}I_t(H^{(n)}).
\end{aligned}
$$
:::

## Examples

**Sampling at left endpoints.** The requirement that we choose each weight by the start of its interval limits the information we can use. If we always take the value of $H$ at the left endpoint, do the resulting step processes converge to $H$ in $\mathcal L_T^2$ as the mesh tends to zero?

On $[0,1]$ take $H_s=\mathbf1_{\mathbb Q}(s)$. This deterministic predictable process vanishes except at rational times, so it represents the zero element of $\mathcal L_1^2$ and its Itô integral is zero. Yet on any partition into $n$ equal intervals, all left endpoints are rational, so every weight is $1$. The step process stays at distance $1$ from $H$, and the weighted sum is always $W_1$.

**Brownian motion as the integrand.** For $W$ itself, left endpoints do work. Fix $0<t\le T$ and a deterministic partition $\pi$ of $[0,t]$. Set $H^\pi_s=W_{t_j}$ for $t_j<s\le t_{j+1}$. Since $\mathbb E|W_s-W_{t_j}|^2=s-t_j$,

$$
\begin{aligned}
\|W-H^\pi\|_{\mathcal L_t^2}^2
&=\tfrac12\sum_j(t_{j+1}-t_j)^2\\
&\le\tfrac12 t|\pi|,
\end{aligned}
$$

where $|\pi|$ is the mesh. Thus as $|\pi|\to0$, the integrals of $H^\pi$ converge in mean square to the integral of $W$. To compute the limit, write $\Delta W_j=W_{t_{j+1}}-W_{t_j}$ and expand the difference of squares to get

$$
\begin{aligned}
2W_{t_j}\Delta W_j
&=W_{t_{j+1}}^2-W_{t_j}^2\\
&\quad-(\Delta W_j)^2.
\end{aligned}
$$

On summing, the differences of squares telescope to $W_t^2-W_0^2=W_t^2$. We still have to subtract the sum of the squared increments. As the mesh tends to zero, this sum converges in mean square to the [[quadratic-variation|quadratic variation]] $[W]_t=t$. Hence

$$
\int_0^t W_s\,\mathrm dW_s=\tfrac12(W_t^2-t).
$$

This integral process is a martingale with mean zero.

**Symmetric and right-endpoint sums.** Averaging the two endpoint values adds $\tfrac12(\Delta W_j)^2$ to each left-endpoint term. Dividing the difference-of-squares identity above by $2$ shows that this extra term cancels the correction exactly. Hence on every partition

$$
\sum_j\tfrac12(W_{t_j}+W_{t_{j+1}})\Delta W_j
=\tfrac12 W_t^2.
$$

The resulting Stratonovich integral $\int_0^t W_s\circ\mathrm dW_s=\tfrac12 W_t^2$ obeys the classical chain rule. It differs from the Itô integral by the drift term $t/2$. Its expectation is therefore $t/2$, so it is not a martingale. Using right endpoints instead adds $(\Delta W_j)^2$ to each left-endpoint term, giving the limit $\tfrac12(W_t^2+t)$.

More generally, let $X$ be a continuous semimartingale in the same filtration. Its continuous paths are bounded on $[0,t]$, so we can define its Itô integral with respect to $W$ by localization as described below. To study the left-endpoint sums, first clip the values of $X$ to $[-n,n]$. For fixed $n$, continuity and dominated convergence show that the left-endpoint step processes converge to the clipped process in $\mathcal L_t^2$ as $|\pi|\to0$. The corresponding sums therefore converge in mean square to the Itô integral of the clipped process.

Until $|X|$ first reaches or exceeds $n$, the original and clipped processes agree, as do their left-endpoint sums. By the stopping property, their Itô integrals also agree up to that time. Since $P(\sup_{0\le s\le t}|X_s|\ge n)\to0$ as $n\to\infty$, the original left-endpoint sums converge in probability to the Itô integral of $X$.

The symmetric sum for $X$ differs from the left-endpoint sum by $\tfrac12\sum_j\Delta X_j\Delta W_j$. As $|\pi|\to0$, this difference converges in probability to half the quadratic covariation. The symmetric sums thus converge in probability to the Stratonovich integral

$$
\begin{aligned}
\int_0^t X_s\circ\mathrm dW_s
&=\int_0^t X_s\,\mathrm dW_s\\
&\quad+\tfrac12[X,W]_t.
\end{aligned}
$$

**Wiener integrals.** For a deterministic $h\in L^2([0,T])$, choose a Borel representative and approximate it in $L^2$ by deterministic step functions. Each approximating integral is a linear combination of independent normal increments. Mean-square convergence and convergence of the variances give

$$
\int_0^T h(s)\,\mathrm dW_s
\sim\mathcal N\!\left(0,\int_0^T h(s)^2\,\mathrm ds\right).
$$

Zero variance means that the integral vanishes almost surely. With $W$ itself as the integrand, the Itô integral at $T>0$ is nonconstant but bounded below by $-T/2$, so it is not normally distributed.

## Properties

**Itô isometry.** The calculation for a simple predictable process shows why we choose the weights by the start of each interval. Write $Z_j=\eta_j\Delta W_j$. Given $\mathcal F_{t_j}$ we know $\eta_j$, while $\Delta W_j$ is independent of $\mathcal F_{t_j}$ with mean zero and variance $\Delta t_j=t_{j+1}-t_j$. Thus

$$
\begin{aligned}
\mathbb E[Z_j\mid\mathcal F_{t_j}]&=0,\\
\mathbb E[Z_j^2\mid\mathcal F_{t_j}]&=\eta_j^2\Delta t_j.
\end{aligned}
$$

For $i<j$, we also know $Z_i$ by time $t_j$. The [[conditional-expectation|conditional expectation]] of $Z_iZ_j$ given $\mathcal F_{t_j}$ is therefore zero. When we square the sum and take expectations, only the diagonal terms remain. This gives

$$
\begin{aligned}
\mathbb E|I_T(H)|^2
&=\sum_j\mathbb E[\eta_j^2]\Delta t_j\\
&=\mathbb E\int_0^T |H_s|^2\,\mathrm ds.
\end{aligned}
$$

**Mean-square limits and continuous versions.** Write two simple approximations $H^{(n)},H^{(m)}$ on a common partition. Applying the isometry to their difference gives

$$
\begin{aligned}
&\|I_T(H^{(n)})-I_T(H^{(m)})\|_2\\
&\qquad=\|H^{(n)}-H^{(m)}\|_{\mathcal L_T^2}.
\end{aligned}
$$

If both approximations tend to $H$, the right-hand side tends to zero. By [[lp-spaces|completeness]] of $L^2(P)$ the integrals have a mean-square limit, independent of the choice of approximating sequence. Passing to the limit extends the isometry to every $H\in\mathcal L_T^2$.

The same argument with upper limit $t$ gives a mean-square limit at each fixed time. Doob's maximal inequality controls the error over the whole interval, as shown in the supplement. We obtain a continuous version of $M_t=I_t(H)$ that is a square-integrable [[martingale|martingale]] with

$$
\mathbb E M_t=0,\qquad
[M]_t=\int_0^t H_s^2\,\mathrm ds.
$$

**Localization.** For predictable $H$ set $A_t=\int_0^t H_s^2\,\mathrm ds$. Even when $A_T$ is finite almost surely, it may have infinite expectation. To construct the integral in this case, use the stopping times

$$
\tau_n=\inf\{t\in[0,T]: A_t\ge n\}\wedge T,
$$

with $\inf\varnothing=\infty$. Continuity of $A$ gives $A_{\tau_n}\le n$. Since $\mathbf1_{(0,\tau_n]}$ is left-continuous and adapted, $H\mathbf1_{(0,\tau_n]}$ belongs to $\mathcal L_T^2$. Denote its integral process by $M^{(n)}$. For $m\ge n$, the stopping property of the stochastic integral gives

$$
M^{(m)}_{t\wedge\tau_n}=M_t^{(n)}.
$$

On almost every path, $\tau_n=T$ for all sufficiently large $n$. The stopped integrals therefore define a continuous local martingale $M$ on $[0,T]$, still with $[M]_t=A_t$.

**When the local martingale is a martingale.** Let $U$ be uniform on $(0,1)$ and independent of $W$. Make $U$ known at time zero by taking $(\mathcal F_t)$ to be the usual augmentation of $\sigma(U,W_s:0\le s\le t)$. By independence, $W$ is still a Brownian motion in this filtration. With $H_s=U^{-a}$ we have

$$
A_T=TU^{-2a},\qquad M_t=U^{-a}W_t.
$$

For $a=1/2$, we have $\mathbb E[U^{-1/2}]=2$ but $\mathbb E[U^{-1}]=\infty$. By independence, $M_t$ is integrable and, for $s<t$, the increment $U^{-1/2}(W_t-W_s)$ has conditional mean zero given $\mathcal F_s$. Thus $M$ is a martingale but is not square-integrable. With $a=1$, we have $\mathbb E|M_t|=\infty$ at every $t>0$, so $M$ is only a local martingale.

**Burkholder–Davis–Gundy (BDG) inequalities.** How does $A_T$ control the maximum absolute value of the integral over the entire interval? For any continuous local martingale $M$ starting at zero and any $p>0$, there are constants $c_p,C_p>0$ depending only on $p$ such that

$$
\begin{aligned}
&c_p\,\mathbb E\!\left([M]_T^{p/2}\right)\\
&\quad\le\mathbb E\!\left[\sup_{0\le t\le T}|M_t|^p\right]\\
&\quad\le C_p\,\mathbb E\!\left([M]_T^{p/2}\right).
\end{aligned}
$$

For the Itô integral above, taking $p=1$ shows that $\sup_{0\le t\le T}|M_t|$ is integrable whenever $\mathbb E\sqrt{A_T}<\infty$. This supremum bounds every $|M_{t\wedge\tau_n}|$. Dominated convergence in the martingale identity for the stopped processes then shows that $M$ is a martingale.

**Martingale representation theorem.** Given the integrand, we have constructed the integral process. Given a terminal value $Y$, can we recover an integrand? Take the usual augmentation of the natural filtration of $W$. For each $Y\in L^2(\mathcal F_T,P)$ there is a unique $H\in\mathcal L_T^2$ such that

$$
\mathbb E[Y\mid\mathcal F_t]
=\mathbb E Y+\int_0^t H_s\,\mathrm dW_s.
$$

We take the continuous version of the conditional expectation. Any two such integrands agree $\mathrm dt\otimes P$-almost everywhere. If the independent variable $U$ above is known at time zero, this representation can fail. Take $Y=U$. At $t=0$ the left side is $U$, whereas the right side is the constant $1/2$.

## Connections

**Diffusion term.** The [[stochastic-differential-equation|stochastic differential equation]] $\mathrm dX_t=b_t\,\mathrm dt+\sigma_t\,\mathrm dW_t$ stands for the integral equation

$$
X_t=X_0+\int_0^t b_s\,\mathrm ds+\int_0^t \sigma_s\,\mathrm dW_s.
$$

Suppose $X_0$ is a real $\mathcal F_0$-measurable random variable, $b$ is progressively measurable, $\sigma$ is predictable, and $\int_0^T(|b_s|+\sigma_s^2)\,\mathrm ds<\infty$ almost surely. The first integral is an ordinary time integral along almost every path. The second is an Itô integral and defines a continuous local martingale.

**Self-financing portfolios.** Consider a stock $S$ paying no dividends and a money market account $B_t=e^{rt}$. In units of $B$, the discounted stock price is $\widetilde S=S/B$ and discounted wealth is $\widetilde V=V/B$. Suppose all trades are financed within the portfolio and there are no transaction costs. Holding $\theta_j$ shares over $(t_j,t_{j+1}]$ earns a discounted gain of $\theta_j(\widetilde S_{t_{j+1}}-\widetilde S_{t_j})$. The number of shares is the weight chosen by the start of each interval.

In the classical Black–Scholes model with $S_0>0$ and $\sigma>0$, let $W^Q$ be a standard Brownian motion under the [[risk-neutral-measure|risk-neutral measure]] $Q$. Take the usual augmentation of its natural filtration. Consider predictable holdings $\theta$ such that $\theta\sigma\widetilde S\in\mathcal L_T^2(Q)$. The discounted stock price and the discounted wealth of the self-financing portfolio satisfy

$$
\begin{aligned}
\mathrm d\widetilde S_t&=\sigma\widetilde S_t\,\mathrm dW_t^Q,\\
\mathrm d\widetilde V_t&=\theta_t\,\mathrm d\widetilde S_t\\
&=\theta_t\sigma\widetilde S_t\,\mathrm dW_t^Q.
\end{aligned}
$$

To replicate a discounted payoff $Y\in L^2(\mathcal F_T,Q)$, first apply the martingale representation theorem to write

$$
\begin{aligned}
\widetilde V_t
&=\mathbb E_Q[Y\mid\mathcal F_t]\\
&=\mathbb E_QY+\int_0^t\varphi_s\,\mathrm dW_s^Q.
\end{aligned}
$$

The portfolio must therefore match the weight $\varphi_t$ on the Brownian increment. Each share contributes $\sigma\widetilde S_t$ to this weight. Since the discounted stock price stays positive, this determines the number of shares $\theta_t$. Each unit of the money market account has discounted value $1$, so the remaining discounted wealth gives the number of units $\psi_t$. Thus

$$
\begin{aligned}
\theta_t&=\frac{\varphi_t}{\sigma\widetilde S_t},\\
\psi_t&=\widetilde V_t-\theta_t\widetilde S_t.
\end{aligned}
$$

With this choice, $\theta\sigma\widetilde S=\varphi$ is square-integrable under $\mathrm dt\otimes Q$, so the discounted gains are square-integrable under $Q$. Starting with initial wealth $\mathbb E_Q Y$ gives $\widetilde V_T=Y$ at maturity.

## Supplements

### Approximation by simple processes and a continuous version

Let $s,t$ range over all pairs with $0\le s<t\le T$. The predictable $\sigma$-algebra is generated by the sets

$$
\begin{aligned}
&(s,t]\times D,\quad D\in\mathcal F_s,\\
&\{0\}\times D,\quad D\in\mathcal F_0.
\end{aligned}
$$

Each of these sets has a left-continuous adapted indicator process. Conversely, we can approximate any left-continuous adapted process pointwise by sampling at the left endpoints of successive dyadic partitions and retaining its value at zero. Thus the two descriptions give the same $\sigma$-algebra.

Sets of the second kind have zero $\mathrm dt\otimes P$ measure. Indicators of sets of the first kind are simple predictable processes, as are their finite linear combinations on a common refinement. The generating family is closed under finite intersections, and the closed linear span of its indicators in $L^2$ contains the constants. By the monotone class theorem this closed span contains all bounded predictable processes. Truncation then gives all of $\mathcal L_T^2$.

Choose simple predictable processes $H^{(n)}\to H$ in $\mathcal L_T^2$ and set $I^{(n)}_t=I_t(H^{(n)})$. Inserting any two times into the partition and conditioning over successive intervals shows that $I^{(n)}$ is a continuous square-integrable martingale. Doob's maximal inequality and the Itô isometry give

$$
\begin{aligned}
&\mathbb E\sup_{t\le T}|I_t^{(n)}-I_t^{(m)}|^2\\
&\qquad\le 4\|H^{(n)}-H^{(m)}\|_{\mathcal L_T^2}^2.
\end{aligned}
$$

Thus the integral processes converge in $L^2(\Omega;C[0,T])$ to a continuous process $M$. At each fixed time, uniqueness of the mean-square limit gives $M_t=I_t(H)$ almost surely. Any two continuous versions agree simultaneously at all rational times with probability one. Continuity makes them indistinguishable.

For the simple processes the conditional second moment calculation on each interval also shows that

$$
(I_t^{(n)})^2-\int_0^t(H_s^{(n)})^2\,\mathrm ds
$$

is a martingale. By Cauchy–Schwarz the two terms converge in $L^1(P)$ to $M_t^2$ and $A_t=\int_0^t H_s^2\,\mathrm ds$, respectively. Passing to the limit in both martingale identities shows that $M$ and $M^2-A$ are martingales. Since $A$ is continuous, adapted, increasing and starts at zero, uniqueness of quadratic variation gives $[M]=A$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[>=Stealth,line join=round,line cap=round]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \fill[sea!7] (2.22,.04) rectangle (4.72,4.63);
  \foreach \x/\labelt in {0/t_0,2.22/t_1,4.72/t_2,7.13/t_3}{
    \draw[black!30,dashed] (\x,.03)--(\x,4.62);
    \node[below=2pt] at (\x,0) {$\labelt$};
  }
  \draw[black!55,->] (-.12,0)--(7.6,0) node[right] {$t$};
  \node[anchor=east,text=sea] at (-.14,3.45) {$H$};
  \foreach \xa/\xb/\y/\v in {0/2.22/3.55/0,2.22/4.72/4.09/1,4.72/7.13/3.09/2}{
    \draw[sea,line width=1.12pt] (\xa,\y)--(\xb,\y);
    \draw[sea,thick,fill=white] (\xa,\y) circle (1.90pt);
    \fill[sea] (\xb,\y) circle (2.08pt);
    \node[text=sea,above] at ({.5*(\xa+\xb)},\y) {$\eta_{\v}$};
  }
  \draw[black!28] (-.10,2.54)--(7.20,2.54);
  \node[anchor=east,text=rust] at (-.14,1.32) {$W$};
  \draw[rust!80,thick] (0,.87)--(.53,1.1)--(.77,.68)--(1.23,.92)--(1.68,.47)--(1.9,.84)--(2.22,.62);
  \draw[rust,line width=1.08pt] (2.22,.62)--(2.75,1.04)--(3.15,.90)--(3.66,1.48)--(3.88,1.31)--(4.40,1.82)--(4.72,1.62);
  \draw[rust!80,thick] (4.72,1.62)--(5.04,1.97)--(5.69,1.80)--(6.17,2.18)--(6.60,1.88)--(7.13,2.08);
  \foreach \x/\y in {2.22/.62,4.72/1.62} \fill[rust] (\x,\y) circle (1.8pt);
  \draw[rust!65,dashed] (2.22,.62)--(5.2,.62) (4.72,1.62)--(5.2,1.62);
  \draw[rust,<->,thick] (5.19,.64)--(5.19,1.60) node[midway,right=2pt] {$\Delta W_1$};
\end{tikzpicture}
```

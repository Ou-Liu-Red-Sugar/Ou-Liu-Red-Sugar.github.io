+++
order = 18
keywords = ["泛导子", "万有导子", "universal derivation", "Kahler 微分", "微分模"]
catalog_order = 101
related = ["derivation", "conormal-module", "cotangent-module", "cotangent-complex", "tangent-space"]
glossary = ["I:Kähler differentials"]

[[references]]
author = "The Stacks Project Authors"
title = "Differentials"
url = "https://stacks.math.columbia.edu/tag/00RM"
lang = "en"
locators = [{ locator = "§10.131 (Tag 00RM)" }]

[[references]]
author = "The Stacks Project Authors"
title = "Formal smoothness of fields"
url = "https://stacks.math.columbia.edu/tag/031U"
lang = "en"
locators = [{ locator = "Lemma 10.158.1 (Tag 031U)" }]

[[references]]
author = "The Stacks Project Authors"
title = "The fundamental triangle"
url = "https://stacks.math.columbia.edu/tag/08QR"
lang = "en"
locators = [{ locator = "§92.7 (Tag 08QR)" }]
+++

# Kähler 微分

设 $k$ 是域，$M$ 是多项式环 $k[t]$ 上的模。对任意 $k$-导子 $D\colon k[t]\to M$，由 Leibniz 法则有
$$
D(f(t))=f'(t)D(t).
$$
反过来，任取 $m\in M$ 作为 $D(t)$ 的值，上式就定义了一个导子。

对同一个多项式 $f$，能不能先算出微分，等选定 $D(t)$ 后再代入？取一个以 $\mathrm{d}t$ 为基的自由 $k[t]$-模，令
$$
\mathrm{d}f=f'(t)\,\mathrm{d}t.
$$
只要把 $\mathrm{d}t$ 送到 $m$，相应的线性映射就把 $\mathrm{d}f$ 送到 $D(f)$。

若给 $t$ 加上关系 $t^2=0$，情形就不同了。现在取[[dual-numbers|对偶数环]] $B=k[t]/(t^2)$，令 $M$ 为 $B$-模。任意 $k$-导子 $D\colon B\to M$ 都满足 $2tD(t)=D(t^2)=0$。因此 $\mathrm{d}t$ 也要满足 $2t\,\mathrm{d}t=0$。**Kähler 微分模**把代数中的关系转化为微分之间的线性关系。

## 定义

设 $\iota\colon A\to B$ 是交换环同态。$B$ 在 $A$ 上的 **Kähler 微分模**（也称[[cotangent-module|相对余切模]]）是由符号 $\mathrm{d}b$（$b\in B$）生成的 $B$-模 $\Omega_{B/A}$，关系为
$$
\begin{aligned}
\mathrm{d}(b+b')&=\mathrm{d}b+\mathrm{d}b',\\
\mathrm{d}(bb')&=b\,\mathrm{d}b'+b'\,\mathrm{d}b,\\
\mathrm{d}(\iota(a))&=0
\end{aligned}
$$
其中 $b,b'\in B$，$a\in A$。

## 等价刻画

按定义，$\mathrm{d}\colon B\to\Omega_{B/A}$，$b\mapsto \mathrm{d}b$ 是 $A$-[[derivation|导子]]。给定 $B$-模 $M$ 和映射 $D\colon B\to M$，什么时候能把规则 $\mathrm{d}b\mapsto D(b)$ 延拓为 $B$-线性映射？只需检验 $D$ 是否满足上面的三条关系。这恰好要求 $D$ 是 $A$-导子。

![从 B 到 M 的导子先经 d 到微分模，再沿虚线经唯一的 B 线性映射到 M。](#fig-1)
*虚线所示的映射 $\varphi$ 满足 $D=\varphi\circ \mathrm{d}$。由于 $\mathrm{d}b$ 生成微分模，$\varphi(\mathrm{d}b)=D(b)$ 唯一确定了 $\varphi$。*

正因为每个 $A$-导子都有这样的唯一分解，我们称 $\mathrm{d}$ 为**万有导子**。与 $\mathrm{d}$ 复合给出关于 $M$ 的自然同构
$$
\begin{aligned}
\operatorname{Hom}_B(\Omega_{B/A},M)&\xrightarrow{\sim}
\operatorname{Der}_A(B,M),\\
\varphi&\longmapsto\varphi\circ \mathrm{d}.
\end{aligned}
$$

## 例子

**对偶数环.** 回到 $B=k[t]/(t^2)$。对 $B$-模 $M$ 中的元素 $m$，条件 $2tm=0$ 能否保证 $D(t)=m$ 给出 $B$ 上的 $k$-导子？先在 $k[t]$ 上定义这样的导子。对任意 $g\in k[t]$，有
$$
D(gt^2)=t^2D(g)+2gtm=0,
$$
其中第一项为零是因为 $t^2M=0$。所以 $D$ 经由 $B$ 分解，微分模也只需加上这一条关系。
$$
\Omega_{B/k}\cong B\,\mathrm{d}t/(2tB\,\mathrm{d}t).
$$
若 $\operatorname{char}k\ne2$，可以约去 $2$，得到 $t\,\mathrm{d}t=0$。此时 $\Omega_{B/k}\cong k\,\mathrm{d}t$ 在 $k$ 上是一维的，在 $B$ 上不自由。若 $\operatorname{char}k=2$，关系自动成立，微分模在 $B$ 上以 $\mathrm{d}t$ 为自由基，在 $k$ 上以 $\mathrm{d}t,t\,\mathrm{d}t$ 为基。

**有限扩张的可分性.** 设 $K/F$ 是域的有限扩张。它可分当且仅当 $\Omega_{K/F}=0$。对单扩张 $K=F[u]$，这可以直接从 $u$ 的极小多项式 $f$ 看出来。和对偶数环一样，微分模只有一条关系
$$
f'(u)\,\mathrm{d}u=0.
$$
若 $f$ 可分，$f'(u)$ 在 $K$ 中可逆，于是 $\mathrm{d}u=0$。若 $f$ 不可分，则 $f'(u)=0$，此时 $\mathrm{d}u$ 是微分模的一组基。

例如，在 $\mathbb C/\mathbb R$ 中，$i^2+1=0$ 给出 $2i\,\mathrm{d}i=0$，所以 $\mathrm{d}i=0$。再看 $F=\mathbb F_p(t)$，$K=\mathbb F_p(u)$，其中 $u^p=t$。极小多项式 $T^p-t$ 的导数为零，故 $\Omega_{K/F}=K\,\mathrm{d}u$。

在第二个例子中，若继续添入 $p$ 次根，就得到无限纯不可分扩张
$$
L=\bigcup_{n\ge0}\mathbb F_p(t^{1/p^n}).
$$
每一层的元素 $a$ 在下一层都能写成 $b^p$，所以在 $\Omega_{L/F}$ 中有 $\mathrm{d}a=\mathrm{d}(b^p)=0$。于是 $\Omega_{L/F}=0$。可见去掉有限性假设后，微分模为零不能保证可分。

## 性质

**Jacobi 矩阵.** 若有多条关系，是否还只需对每一条求微分？设 $P=A[x_1,\ldots,x_n]$，$J=(f_\alpha)$，$B=P/J$。若 $g=\sum_\alpha g_\alpha f_\alpha$，则 $\mathrm{d}g$ 中的各项 $f_\alpha\,\mathrm{d}g_\alpha$ 在 $\Omega_{P/A}\otimes_P B$ 中为零，余下的是各个 $\mathrm{d}f_\alpha$ 的线性组合。因此
$$
\begin{aligned}
\Omega_{B/A}&\cong
\Big(\bigoplus_i B\,\mathrm{d}x_i\Big)\Big/\sum_\alpha B\,\mathrm{d}f_\alpha,\\
\mathrm{d}f_\alpha&=\sum_i\overline{\frac{\partial f_\alpha}{\partial x_i}}\,\mathrm{d}x_i.
\end{aligned}
$$
第二式中每个 $\mathrm{d}f_\alpha$ 的系数依次排成 Jacobi 矩阵的一行。

**对角的余法模.** 对任意 $A$-代数 $B$，也可以不选生成元，直接从乘法映射 $\mu\colon B\otimes_A B\to B$ 求微分模。取谱后，$\mu$ 对应于对角态射。记 $I_\Delta=\ker\mu$，令 $e(b)=1\otimes b-b\otimes1$。对任意 $b,c\in B$，有
$$
\begin{aligned}
e(bc)={}&(b\otimes1)e(c)+(c\otimes1)e(b)\\
&+e(b)e(c).
\end{aligned}
$$
最后一项属于 $I_\Delta^2$，所以 $b\mapsto[e(b)]$ 是 $A$-导子。它诱导映射
$$
\Omega_{B/A}\xrightarrow{\sim} I_\Delta/I_\Delta^2,
\qquad \mathrm{d}b\longmapsto[1\otimes b-b\otimes1].
$$
为构造逆映射，把 $\Omega_{B/A}$ 沿 $\mu$ 看成 $B\otimes_A B$ 上的模。规则 $b\otimes c\mapsto b\,\mathrm{d}c$ 给出到这个模的 $A$-导子。它在 $I_\Delta^2$ 上为零，因而在 $I_\Delta/I_\Delta^2$ 上诱导 $B$-线性映射，把 $[e(c)]$ 送回 $\mathrm{d}c$。

这些差 $e(c)$ 生成 $I_\Delta$。事实上，若 $\sum_i b_i\otimes c_i\in I_\Delta$，则 $\sum_i b_ic_i=0$，所以
$$
\sum_i b_i\otimes c_i=\sum_i (b_i\otimes1)e(c_i).
$$
两个复合分别固定各个 $\mathrm{d}c$ 和 $[e(c)]$，故两映射互逆。

**基变换与局部化.** 给定 $A\to A'$，令 $B'=B\otimes_A A'$。设 $M$ 是 $B'$-模。每个 $A$-导子 $D\colon B\to M$ 唯一地延拓为 $A'$-导子
$$
B'\longrightarrow M,\qquad b\otimes a'\longmapsto a'D(b).
$$
同样，若 $S$ 是 $B$ 的乘性子集，取值于 $S^{-1}B$-模的 $A$-导子可由商法则唯一地延拓到 $S^{-1}B$。由微分模的泛性质，分别得到
$$
\begin{aligned}
\Omega_{B'/A'}&\cong\Omega_{B/A}\otimes_A A',\\
\Omega_{S^{-1}B/A}&\cong S^{-1}\Omega_{B/A}.
\end{aligned}
$$

**第一基本正合列.** 设 $A\to B\xrightarrow{u} C$ 是交换环同态。要使 $C$ 上的 $A$-导子成为 $B$-导子，恰好要它在 $u(B)$ 上为零。令 $\alpha$ 把 $\mathrm{d}b\otimes1$ 送到 $\mathrm{d}(u(b))$，就得到右正合列
$$
\Omega_{B/A}\otimes_B C\xrightarrow{\alpha}
\Omega_{C/A}\longrightarrow\Omega_{C/B}\longrightarrow0.
$$
若 $u$ 是[[formal-smoothness|形式光滑]]的，$\alpha$ 还有左逆。令 $N=\Omega_{B/A}\otimes_B C$，取[[square-zero-extension|分裂平方为零扩张]] $C\oplus N\to C$。用 $b\mapsto(u(b),\mathrm{d}b\otimes1)$ 赋予 $C\oplus N$ 一个 $B$-代数结构。形式光滑性给出提升 $\sigma$，可写成 $\sigma(c)=(c,D(c))$。

![上边的映射从 B 到分裂扩张，右边的投影取第一分量。虚线是恒等映射沿该投影的提升。](#fig-lift)
*虚线与投影复合为恒等映射。左上角的三角形交换，给出 $D(u(b))=\mathrm{d}b\otimes1$。*

第二分量 $D\colon C\to N$ 是 $A$-导子，因而诱导 $C$-线性映射 $\Omega_{C/A}\to N$。在生成元 $\mathrm{d}b\otimes1$ 上计算，就知道它是 $\alpha$ 的左逆。

一般情形下 $\alpha$ 可以有非零核。例如沿 $k\to k[t]\to k$ 令 $t$ 映到零，得到 $\alpha\colon k\,\mathrm{d}t\to0$。

**余法正合列.** 若 $C=B/J$，则 $\Omega_{C/B}=0$。$\alpha$ 的核由 $\mathrm{d}f\otimes 1$（$f\in J$）生成。将 $[f]$ 送到 $\mathrm{d}f\otimes 1$，就得到从[[conormal-module|余法模]]出发的正合列
$$
J/J^2\xrightarrow{\delta}
\Omega_{B/A}\otimes_B C\xrightarrow{\alpha}
\Omega_{C/A}\longrightarrow0.
$$
在上例中，$\delta$ 把 $t$ 的类送到 $\mathrm{d}t$，是同构。若改取 $C=k[t]/(t^p)$，$k$ 的特征为 $p>0$，则 $[t^p]$ 在 $(t^p)/(t^{2p})$ 中非零，$\delta$ 却把它送到 $pt^{p-1}\mathrm{d}t=0$。

## 关联

**相对余切层.** 给定概形态射 $X\to S$，在 $S$ 中取仿射开集 $\operatorname{Spec}A$，在它的原像中取仿射开集 $\operatorname{Spec}B$。由基变换与局部化公式，各个 $\Omega_{B/A}$ 对应的层粘合成 $X$ 上的相对余切层 $\Omega^1_{X/S}$。在点 $x$ 处取纤维，再取对偶，就得到[[tangent-space|相对切空间]]。
$$
T_x(X/S)\cong
\operatorname{Hom}_{\kappa(x)}(\Omega^1_{X/S,x}\otimes_{\mathcal O_{X,x}}\kappa(x),\kappa(x)).
$$
若态射光滑，$\Omega^1_{X/S}$ 局部自由，秩等于相对维数。

**余切复形.** 对经典交换环同态 $A\to B\to C$，[[cotangent-complex|余切复形]]的传递序列为
$$
\mathbb L_{B/A}\otimes_B^{\mathbf L}C
\longrightarrow\mathbb L_{C/A}
\longrightarrow\mathbb L_{C/B}.
$$
由于 $\pi_0\mathbb L_{B/A}\cong\Omega_{B/A}$，取同伦群就能在长正合列的末段看到 $\alpha$ 及其前一条映射。

![长正合列从左上角读起。连接同态从 C 在 B 上的余切复形的第一同伦群映到纯量扩张后的微分模。](#fig-2)
*连接同态 $\partial$ 的像就是 $\ker\alpha$。*

特别地，若 $C=B/J$，则 $\pi_1\mathbb L_{C/B}\cong J/J^2$。在这个同构下，$\partial$ 就是余法映射 $\delta$。

## 补充

### Kähler 微分的余法正合列怎样证明？左端映射为何不一定是单射？

把正文中的 $A$-代数满射 $B\to C$ 改记为 $P\twoheadrightarrow B=P/J$。要证的是以下序列正合。
$$
J/J^2\xrightarrow{\delta}\Omega_{P/A}\otimes_P B
\longrightarrow\Omega_{B/A}\longrightarrow0.
$$

1. **余法映射.** 我们要定义 $B$-线性映射 $\delta\colon J/J^2\to\Omega_{P/A}\otimes_P B$，把 $[f]$ 送到 $\mathrm{d}f\otimes 1$。对 $f,g\in J$ 和 $p\in P$，由 Leibniz 法则得
$$
\begin{aligned}
\mathrm{d}(fg)\otimes1&=\mathrm{d}g\otimes\bar f+\mathrm{d}f\otimes\bar g=0,\\
\mathrm{d}(pf)\otimes1&=\mathrm{d}f\otimes\bar p+\mathrm{d}p\otimes\bar f\\
&=\bar p\,(\mathrm{d}f\otimes1).
\end{aligned}
$$
第一个等式说明映射与代表元的选择无关，第二个说明它是 $B$-线性的。

2. **右正合性.** 任取 $B$-模 $M$，对上面的序列应用 $\operatorname{Hom}_B(-,M)$。由张量积与 Hom 的伴随和微分模的泛性质，所得序列可写成
$$
0\longrightarrow\operatorname{Der}_A(B,M)\longrightarrow\operatorname{Der}_A(P,M)\xrightarrow{\;\delta^*\;}\operatorname{Hom}_B(J/J^2,M).
$$
由于 $JM=0$，任意导子 $D\in\operatorname{Der}_A(P,M)$ 在 $J^2$ 上为零，限制到 $J$ 后给出 $\delta^*(D)\colon[f]\mapsto D(f)$。而 $D$ 经由商环 $B=P/J$ 分解当且仅当 $D|_J=0$，即 $\delta^*(D)=0$。由于 $P\to B$ 是满射，分解一旦存在就唯一。因此对任意 $M$，上式在两个导子模处都正合。由 Yoneda 引理，原序列右正合。

3. **三条坐标轴的并.** 左端的映射在任意特征下都可能有非零核。设 $A$ 是非零交换环，令
$$
P=A[x,y,z],\qquad J=(xy,yz,zx),\qquad B=P/J.
$$
这三个方程定义三维仿射空间中三条坐标轴的并。取 $w=xyz$。它是 $xy$ 的倍数，所以属于 $J$。但 $J^2$ 中的非零多项式各项次数都不小于 $4$，故 $[w]\ne0$。另一方面，
$$
\delta([w])=\overline{yz}\,\mathrm{d}x+\overline{zx}\,\mathrm{d}y+\overline{xy}\,\mathrm{d}z=0,
$$
因为三个系数在 $B$ 中都为零。由于 $P$ 是多项式代数，$\mathbb L_{P/A}\otimes_P^{\mathbf L}B$ 集中在零次。由 $A\to P\to B$ 的余切复形传递序列所诱导的长正合列可得 $\pi_1\mathbb L_{B/A}\cong\ker\delta$，所以 $[w]$ 对应于一个非零同调类。光滑代数的余切复形集中在零次，因此 $B$ 在 $A$ 上不光滑。

# Kähler differentials

Let $k$ be a field and $M$ a $k[t]$-module. For any $k$-derivation $D\colon k[t]\to M$, the Leibniz rule gives
$$
D(f(t))=f'(t)D(t).
$$
Conversely, for any $m\in M$ this formula defines a derivation with $D(t)=m$.

Can we carry out the calculation for a fixed $f$ before choosing $D(t)$? Take the free $k[t]$-module on a symbol $\mathrm{d}t$ and set
$$
\mathrm{d}f=f'(t)\,\mathrm{d}t.
$$
The linear map sending $\mathrm{d}t$ to $m$ then sends $\mathrm{d}f$ to $D(f)$.

Now impose the relation $t^2=0$. Take the [[dual-numbers|ring of dual numbers]] $B=k[t]/(t^2)$ and let $M$ be a $B$-module. Every $k$-derivation $D\colon B\to M$ satisfies $2tD(t)=D(t^2)=0$, so we must impose $2t\,\mathrm{d}t=0$ as well. The **module of Kähler differentials** translates relations in the algebra into linear relations among differentials.

## Definition

Let $\iota\colon A\to B$ be a map of commutative rings. The **module of Kähler differentials** of $B$ over $A$, also called the [[cotangent-module|relative cotangent module]], is the $B$-module $\Omega_{B/A}$ generated by the symbols $\mathrm{d}b$ for $b\in B$, subject to the relations
$$
\begin{aligned}
\mathrm{d}(b+b')&=\mathrm{d}b+\mathrm{d}b',\\
\mathrm{d}(bb')&=b\,\mathrm{d}b'+b'\,\mathrm{d}b,\\
\mathrm{d}(\iota(a))&=0
\end{aligned}
$$
for $b,b'\in B$ and $a\in A$.

## Equivalent characterizations

By definition the map $\mathrm{d}\colon B\to\Omega_{B/A}$ sending $b$ to $\mathrm{d}b$ is an $A$-[[derivation|derivation]]. Let $M$ be a $B$-module and $D\colon B\to M$ a map. When does the rule $\mathrm{d}b\mapsto D(b)$ extend to a $B$-linear map? We need only check that $D$ satisfies the three defining relations. This is exactly what it means for $D$ to be an $A$-derivation.

![A derivation from B to M factors through d followed by a unique B-linear map to M.](#fig-1)
*The dashed arrow $\varphi$ satisfies $D=\varphi\circ \mathrm{d}$. Since the elements $\mathrm{d}b$ generate the module, the rule $\varphi(\mathrm{d}b)=D(b)$ determines $\varphi$ uniquely.*

This unique factorization makes $\mathrm{d}$ the **universal derivation**. Composition with $\mathrm{d}$ gives an isomorphism natural in $M$.
$$
\begin{aligned}
\operatorname{Hom}_B(\Omega_{B/A},M)&\xrightarrow{\sim}
\operatorname{Der}_A(B,M),\\
\varphi&\longmapsto\varphi\circ \mathrm{d}.
\end{aligned}
$$

## Examples

**The dual numbers.** Return to $B=k[t]/(t^2)$. For an element $m$ of a $B$-module $M$, is $2tm=0$ enough to give a $k$-derivation on $B$ with $D(t)=m$? First define $D$ on $k[t]$. For every $g\in k[t]$ we have
$$
D(gt^2)=t^2D(g)+2gtm=0,
$$
where the first term vanishes because $t^2M=0$. Thus $D$ factors through $B$ and we need only one relation for the differentials.
$$
\Omega_{B/k}\cong B\,\mathrm{d}t/(2tB\,\mathrm{d}t).
$$
If $\operatorname{char} k\ne2$, we can cancel $2$, leaving $t\,\mathrm{d}t=0$. Then $\Omega_{B/k}\cong k\,\mathrm{d}t$ has dimension one over $k$ and is not free over $B$. In characteristic $2$ the relation is automatic, so the module has basis $\mathrm{d}t$ over $B$ and basis $\mathrm{d}t,t\,\mathrm{d}t$ over $k$.

**Separability of finite extensions.** A finite field extension $K/F$ is separable if and only if $\Omega_{K/F}=0$. For a simple extension $K=F[u]$ this follows directly from the minimal polynomial $f$ of $u$. As for the dual numbers, there is only one relation,
$$
f'(u)\,\mathrm{d}u=0.
$$
If $f$ is separable, then $f'(u)$ is a unit in $K$, so $\mathrm{d}u=0$. If $f$ is inseparable, then $f'(u)=0$ and $\mathrm{d}u$ is a basis of the module.

For $\mathbb C/\mathbb R$ the equation $i^2+1=0$ gives $2i\,\mathrm{d}i=0$. Since $2i$ is a unit, $\mathrm{d}i=0$. By contrast, for $F=\mathbb F_p(t)$ and $K=\mathbb F_p(u)$ with $u^p=t$, the minimal polynomial $T^p-t$ has zero derivative, so $\Omega_{K/F}=K\,\mathrm{d}u$.

Continuing to adjoin $p$th roots in the second example gives an infinite purely inseparable extension
$$
L=\bigcup_{n\ge0}\mathbb F_p(t^{1/p^n}).
$$
Each element $a$ of a given stage has the form $b^p$ in the next stage, so $\mathrm{d}a=\mathrm{d}(b^p)=0$ in $\Omega_{L/F}$. Thus $\Omega_{L/F}=0$, showing that vanishing alone does not imply separability without the finiteness hypothesis.

## Properties

**The Jacobian matrix.** If we impose several relations, is it still enough to differentiate each one? Write $P=A[x_1,\ldots,x_n]$, $J=(f_\alpha)$ and $B=P/J$. For $g=\sum_\alpha g_\alpha f_\alpha$, the terms $f_\alpha\,\mathrm{d}g_\alpha$ in $\mathrm{d}g$ vanish in $\Omega_{P/A}\otimes_P B$. The remaining terms form a linear combination of the $\mathrm{d}f_\alpha$. Thus
$$
\begin{aligned}
\Omega_{B/A}&\cong
\Big(\bigoplus_i B\,\mathrm{d}x_i\Big)\Big/\sum_\alpha B\,\mathrm{d}f_\alpha,\\
\mathrm{d}f_\alpha&=\sum_i\overline{\frac{\partial f_\alpha}{\partial x_i}}\,\mathrm{d}x_i.
\end{aligned}
$$
The coefficients of each $\mathrm{d}f_\alpha$ in the second formula form a row of the Jacobian matrix.

**The conormal module of the diagonal.** For any $A$-algebra $B$, we can also compute $\Omega_{B/A}$ without choosing generators. The multiplication map $\mu\colon B\otimes_A B\to B$ corresponds to the diagonal on taking spectra. Put $I_\Delta=\ker\mu$ and $e(b)=1\otimes b-b\otimes1$. For $b,c\in B$ we have
$$
\begin{aligned}
e(bc)={}&(b\otimes1)e(c)+(c\otimes1)e(b)\\
&+e(b)e(c).
\end{aligned}
$$
The last term lies in $I_\Delta^2$, so $b\mapsto[e(b)]$ is an $A$-derivation. It induces a map
$$
\Omega_{B/A}\xrightarrow{\sim} I_\Delta/I_\Delta^2,
\qquad \mathrm{d}b\longmapsto[1\otimes b-b\otimes1].
$$
To construct the inverse, regard $\Omega_{B/A}$ as a $B\otimes_A B$-module via $\mu$. The rule $b\otimes c\mapsto b\,\mathrm{d}c$ defines an $A$-derivation with values in this module. It vanishes on $I_\Delta^2$ and hence induces a $B$-linear map on $I_\Delta/I_\Delta^2$ sending $[e(c)]$ back to $\mathrm{d}c$.

The differences $e(c)$ generate $I_\Delta$. Indeed, if $\sum_i b_i\otimes c_i\in I_\Delta$, then $\sum_i b_ic_i=0$, so
$$
\sum_i b_i\otimes c_i=\sum_i (b_i\otimes1)e(c_i).
$$
The two composites fix the respective generators $\mathrm{d}c$ and $[e(c)]$, so the maps are inverse to each other.

**Base change and localization.** Given $A\to A'$, put $B'=B\otimes_A A'$ and let $M$ be a $B'$-module. Every $A$-derivation $D\colon B\to M$ extends uniquely to the $A'$-derivation
$$
B'\longrightarrow M,\qquad b\otimes a'\longmapsto a'D(b).
$$
Likewise, for a multiplicative subset $S$ of $B$, any $A$-derivation on $B$ with values in an $S^{-1}B$-module extends uniquely to $S^{-1}B$ by the quotient rule. The universal property gives the respective isomorphisms
$$
\begin{aligned}
\Omega_{B'/A'}&\cong\Omega_{B/A}\otimes_A A',\\
\Omega_{S^{-1}B/A}&\cong S^{-1}\Omega_{B/A}.
\end{aligned}
$$

**First fundamental sequence.** Let $A\to B\xrightarrow{u}C$ be maps of commutative rings. An $A$-derivation on $C$ is a $B$-derivation precisely when it vanishes on $u(B)$. Taking $\alpha$ to send $\mathrm{d}b\otimes1$ to $\mathrm{d}(u(b))$ gives the right exact sequence
$$
\Omega_{B/A}\otimes_B C\xrightarrow{\alpha}
\Omega_{C/A}\longrightarrow\Omega_{C/B}\longrightarrow0.
$$
If $u$ is [[formal-smoothness|formally smooth]], then $\alpha$ has a left inverse. Set $N=\Omega_{B/A}\otimes_B C$. Give the [[square-zero-extension|split square-zero extension]] $C\oplus N\to C$ its $B$-algebra structure via $b\mapsto(u(b),\mathrm{d}b\otimes1)$. Formal smoothness gives a lift $\sigma$, which we can write as $\sigma(c)=(c,D(c))$.

![The upper map goes from B to the split extension. The projection on the right takes the first component. The dashed arrow lifts the identity through this projection.](#fig-lift)
*Composing the lift with the projection gives the identity. The upper triangle gives $D(u(b))=\mathrm{d}b\otimes1$.*

The second component $D\colon C\to N$ is an $A$-derivation. The induced $C$-linear map $\Omega_{C/A}\to N$ is a left inverse to $\alpha$, as we can check on the generators $\mathrm{d}b\otimes1$.

In general $\alpha$ can have a nonzero kernel. For $k\to k[t]\to k$ with $t\mapsto0$, the map is $\alpha\colon k\,\mathrm{d}t\to0$.

**Conormal sequence.** If $C=B/J$, then $\Omega_{C/B}=0$. The elements $\mathrm{d}f\otimes1$ for $f\in J$ generate the kernel of $\alpha$. Sending $[f]$ to $\mathrm{d}f\otimes1$ gives an exact sequence starting with the [[conormal-module|conormal module]].
$$
J/J^2\xrightarrow{\delta}
\Omega_{B/A}\otimes_B C\xrightarrow{\alpha}
\Omega_{C/A}\longrightarrow0.
$$
In the preceding example $\delta$ is an isomorphism sending the class of $t$ to $\mathrm{d}t$. If instead $C=k[t]/(t^p)$ in characteristic $p>0$, the class $[t^p]$ in $(t^p)/(t^{2p})$ is nonzero but $\delta$ sends it to $pt^{p-1}\mathrm{d}t=0$.

## Connections

**The relative cotangent sheaf.** For a morphism of schemes $X\to S$, choose an affine open $\operatorname{Spec}A$ in $S$ and an affine open $\operatorname{Spec}B$ in its inverse image. By base change and localization, the sheaves associated to the modules $\Omega_{B/A}$ glue to the relative cotangent sheaf $\Omega^1_{X/S}$ on $X$. The dual of its fiber at $x$ is the [[tangent-space|relative tangent space]].
$$
T_x(X/S)\cong
\operatorname{Hom}_{\kappa(x)}(\Omega^1_{X/S,x}\otimes_{\mathcal O_{X,x}}\kappa(x),\kappa(x)).
$$
For a smooth morphism, $\Omega^1_{X/S}$ is locally free of rank equal to the relative dimension.

**The cotangent complex.** For maps of classical commutative rings $A\to B\to C$, the transitivity sequence for the [[cotangent-complex|cotangent complex]] is
$$
\mathbb L_{B/A}\otimes_B^{\mathbf L}C
\longrightarrow\mathbb L_{C/A}
\longrightarrow\mathbb L_{C/B}.
$$
Since $\pi_0\mathbb L_{B/A}\cong\Omega_{B/A}$, the end of the long exact sequence of homotopy groups contains both $\alpha$ and the map preceding it.

![Read the long exact sequence from the upper left. The connecting map takes the first homotopy group of the relative cotangent complex to the module of differentials after extension of scalars.](#fig-2)
*The connecting map $\partial$ has image $\ker\alpha$.*

In particular, if $C=B/J$, then $\pi_1\mathbb L_{C/B}\cong J/J^2$. Under this identification $\partial$ is the conormal map $\delta$.

## Supplements

### How is the conormal exact sequence for Kähler differentials proved, and why can the first map fail to be injective?

Write $P\twoheadrightarrow B=P/J$ for the surjection of $A$-algebras denoted by $B\to C$ in the main text. We will prove that the following sequence is exact.
$$
J/J^2\xrightarrow{\delta}\Omega_{P/A}\otimes_P B
\longrightarrow\Omega_{B/A}\longrightarrow0.
$$

1. **The conormal map.** We want a $B$-linear map $\delta\colon J/J^2\to\Omega_{P/A}\otimes_P B$ sending the class of $f$ to $\mathrm{d}f\otimes 1$. For $f,g\in J$ and $p\in P$, the Leibniz rule gives
$$
\begin{aligned}
\mathrm{d}(fg)\otimes1&=\mathrm{d}g\otimes\bar f+\mathrm{d}f\otimes\bar g=0,\\
\mathrm{d}(pf)\otimes1&=\mathrm{d}f\otimes\bar p+\mathrm{d}p\otimes\bar f\\
&=\bar p\,(\mathrm{d}f\otimes1).
\end{aligned}
$$
The first identity shows that the map is well defined and the second proves $B$-linearity.

2. **Right exactness.** For any $B$-module $M$, apply $\operatorname{Hom}_B(-,M)$ to the sequence above. Tensor–Hom adjunction and the universal property of differentials identify the resulting sequence with
$$
0\longrightarrow\operatorname{Der}_A(B,M)\longrightarrow\operatorname{Der}_A(P,M)\xrightarrow{\;\delta^*\;}\operatorname{Hom}_B(J/J^2,M).
$$
Since $JM=0$, every $D\in\operatorname{Der}_A(P,M)$ vanishes on $J^2$ and induces $\delta^*(D)\colon [f]\mapsto D(f)$. This induced map is zero precisely when $D$ vanishes on $J$, that is, when it factors through $B=P/J$. Since $P\to B$ is surjective, the factorization is unique when it exists. Thus the sequence is exact at both derivation modules for every $M$. By the Yoneda lemma, the original sequence is right exact.

3. **The union of three coordinate axes.** The first map can have a nonzero kernel in any characteristic. Let $A$ be a nonzero commutative ring and set
$$
P=A[x,y,z],\qquad J=(xy,yz,zx),\qquad B=P/J.
$$
These three equations cut out the union of the coordinate axes in affine three-space. The monomial $w=xyz$ is a multiple of $xy$, so it lies in $J$. Every term of an element of $J^2$ has degree at least $4$, so $[w]\ne0$. Yet
$$
\delta([w])=\overline{yz}\,\mathrm{d}x+\overline{zx}\,\mathrm{d}y+\overline{xy}\,\mathrm{d}z=0,
$$
since all three coefficients vanish in $B$. As $P$ is a polynomial algebra, $\mathbb L_{P/A}\otimes_P^{\mathbf L}B$ is concentrated in degree zero. The long exact sequence induced by the transitivity triangle for $A\to P\to B$ identifies $\pi_1\mathbb L_{B/A}$ with $\ker\delta$, so $[w]$ defines a nonzero homology class. A smooth algebra has cotangent complex concentrated in degree zero. Thus $B$ is not smooth over $A$.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=3.0em,row sep=2.7em]
B\arrow[r,"\mathrm{d}"]\arrow[dr,"D"']&\Omega_{B/A}\arrow[d,dashed,"{\exists!\,\varphi}",teal!65!black]\\
&M
\end{tikzcd}
```

```tikz fig-lift
\begin{tikzcd}[column sep=4.8em,row sep=2.8em]
B\arrow[r,"{(u,\mathrm{d}\otimes 1)}"]\arrow[d,"u"'] & C\oplus N\arrow[d,"\mathrm{pr}_1"]\\
C\arrow[ur,dashed,"\sigma"{description},teal!65!black]\arrow[r,"\mathrm{id}_C"']&C
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=2.4em,row sep=2.4em]
\pi_1\mathbb L_{C/A}\arrow[r]&\pi_1\mathbb L_{C/B}\arrow[r,"\partial",teal!65!black]&\Omega_{B/A}\otimes_B C\arrow[d,"\alpha",red!60!black]\\
0 &\Omega_{C/B}\arrow[l] & \Omega_{C/A}\arrow[l]
\end{tikzcd}
```

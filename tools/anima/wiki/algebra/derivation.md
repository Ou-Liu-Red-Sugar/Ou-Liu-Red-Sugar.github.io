+++
order = 6
catalog_order = 360
related = ["kahler-differentials", "tangent-space", "dual-numbers", "square-zero-extension"]
keywords = ["万有导子", "泛导子", "universal derivation", "Leibniz 法则", "Leibniz rule"]
tags = ["G3VM", "GKSG", "GYW6"]
+++

# 导子

导子把多项式的求导法则推广到代数上。设 $R$ 是交换环，$f\in R[t]$。在 $R[t,\varepsilon]/(\varepsilon^2)$ 中，把 $t$ 换成 $t+\varepsilon$，按二项式定理展开，得到
$$
f(t+\varepsilon)=f(t)+f'(t)\varepsilon.
$$
对乘积 $fg$，可以先把两个因子分别展开再相乘。比较 $\varepsilon$ 的系数，得到
$$
(fg)'=fg'+gf'.
$$

右边只用到两种运算，一是把导数与多项式相乘，二是把所得的两项相加。两种运算在 $R[t]$-模里都有。既然不必把两个导数相乘，就可以让导数取值于模。

## 定义

设 $R$ 是交换环，$A$ 是交换 $R$-代数，$M$ 是 $A$-模。若 $R$-线性映射 $D\colon A\to M$ 对任意 $a,b\in A$ 满足 **Leibniz 法则**
$$
D(ab)=aD(b)+bD(a),
$$
则称 $D$ 为从 $A$ 到 $M$ 的 **$R$-导子**。全体这样的导子记作 $\operatorname{Der}_R(A,M)$。

## 例子

**多项式环.** 在 $R[t]$ 上，若 $D(t)=m$，反复用乘积法则就得到 $D(t^j)=jt^{j-1}m$，其中 $j\ge1$。对几个变元的单项式，逐个因子用同一法则，再由 $R$-线性就能算出任意多项式的导数。

具体来说，设 $A=R[t_1,\ldots,t_n]$，$M$ 是 $A$-模。若 $D(t_i)=m_i$，则
$$
D(f)=\sum_{i=1}^n\frac{\partial f}{\partial t_i}\,m_i.
$$
反过来，任取 $m_1,\ldots,m_n\in M$，右边的每一项都满足乘积法则。因此任意指定各变元的像，就得到唯一的 $R$-导子。

**对偶数环.** 若再加上关系 $t^2=0$，还能任意选择 $D(t)$ 吗？设 $k$ 是域，$A=k[t]/(t^2)$，$M$ 是 $A$-模。从 $k[t]$ 到 $M$ 的 $k$-导子能经由 $A$ 分解，当且仅当它在理想 $(t^2)$ 上为零。由于 $t^2$ 在 $M$ 上作用为零，乘积法则给出 $D(ft^2)=fD(t^2)$。因此只需检验
$$
0=D(t^2)=2tm,\qquad m=D(t).
$$

取 $M=A$，写 $m=c+dt$，则条件化为 $2c=0$。因此按 $D\mapsto D(t)$ 有
$$
\operatorname{Der}_k(A,A)\cong\begin{cases}(t),&\operatorname{char}k\ne2,\\A,&\operatorname{char}k=2.\end{cases}
$$
只有在特征 $2$ 时才能取 $D(t)=1$。

现在取 $M=k$，由商映射 $A\to A/(t)=k$ 给出 $A$ 的作用。由于 $t$ 在 $k$ 上作用为零，$2tm=0$ 自动成立。因此无论特征如何，$\operatorname{Der}_k(A,k)\cong k$。

## 性质

**常数与纯量乘法.** 取 $a=b=1$ 得 $D(1)=2D(1)$，故 $D(1)=0$。再由 $R$-线性得 $D(r\cdot1_A)=0$。导子之和仍是导子，对 $c\in A$，$(cD)(a)=cD(a)$ 也满足乘积法则。因而 $\operatorname{Der}_R(A,M)$ 是 $\operatorname{Hom}_R(A,M)$ 的 $A$-子模。

**万有导子.** [[kahler-differentials|Kähler 微分模]] $\Omega_{A/R}$ 配有 $R$-导子 $\mathrm{d}\colon A\to\Omega_{A/R}$。每个 $R$-导子 $D\colon A\to M$ 都唯一地写成 $D=u\circ \mathrm{d}$，其中 $u$ 是 $A$-线性映射。这样得到自然同构
$$
\operatorname{Hom}_A(\Omega_{A/R},M)\xrightarrow{\sim}\operatorname{Der}_R(A,M).
$$
因此 $\operatorname{Der}_R(A,-)$ 保持所有小极限，特别地，它是左正合函子。

**提升到分裂平方为零扩张.** 引言中，代入 $t+\varepsilon$ 给出了一个环同态。模去 $\varepsilon$ 后，得到的恰是 $R[t]$ 上的恒等映射。若把恒等映射换成任意 $R$-代数同态 $f\colon A\to B$，可以怎样作同样的提升？

设 $M$ 是 $B$-模，经由 $f$ 把它看作 $A$-模。仿照对偶数的乘法，在 $B\oplus M$ 中规定
$$
(b,m)(b',m')=(bb',bm'+b'm).
$$
两个来自 $M$ 的元素相乘得零。映射 $b\mapsto(b,0)$ 赋予 $B\oplus M$ 以 $B$-代数结构，投影 $\mathrm{pr}_1$ 就给出 $B$ 的[[square-zero-extension|分裂平方为零扩张]]。哪些 $R$-代数同态与这个投影复合后等于 $f$？

![虚线同态 (f, D) 与投影的复合等于从 A 到 B 的同态 f。](#fig-1)
*沿投影 $\mathrm{pr}_1$ 提升 $f$ 时，第一分量已经指定，第二分量 $D$ 待定。*

先取 $R$-线性映射 $D\colon A\to M$。映射 $a\mapsto(f(a),D(a))$ 保持乘法恰好要求
$$
D(ab)=f(a)D(b)+f(b)D(a).
$$
这正是 $R$-导子的条件。由于它还蕴含 $D(1)=0$，所得映射也保持单位元。因此 $f$ 的提升与从 $A$ 到 $M$ 的 $R$-导子一一对应。

**局部化.** 设 $S\subseteq A$ 是乘性子集，$B=S^{-1}A$，$M$ 是 $B$-模。取 $f$ 为[[ring-localization|局部化]]同态。给定 $D\in\operatorname{Der}_R(A,M)$，对应的提升把每个 $s\in S$ 送到可逆元，因为
$$
(s/1,D(s))^{-1}=(s^{-1},-s^{-2}D(s)).
$$
由局部化的泛性质，这个提升唯一地延拓为 $B\to B\oplus M$。与投影复合后得到 $B$ 的恒等映射，所以第二分量就是 $D$ 到 $B$ 的唯一延拓。用上式中的逆元计算 $a/s$ 的像，得到
$$
\widetilde D(a/s)=\frac{sD(a)-aD(s)}{s^2}.
$$

**二阶提升.** 回到任意 $R$-代数同态 $f\colon A\to B$，这次取 $M=B$。此时 $B\oplus M$ 就是[[dual-numbers|对偶数环]] $B[\varepsilon]/(\varepsilon^2)$。若把它换成 $B[\varepsilon]/(\varepsilon^3)$，两个一次项的乘积就不能再省略。若 $f+\varepsilon D_1+\varepsilon^2D_2$ 是从 $A$ 到这个环的 $R$-代数同态，比较乘积的二次项可得
$$
\begin{aligned}D_2(ab)&=f(a)D_2(b)+f(b)D_2(a)\\&\quad+D_1(a)D_1(b).\end{aligned}
$$
一阶提升未必能延续到二阶。例如取 $A=k[t]/(t^2)$，其中 $k$ 是域。令 $t\mapsto\varepsilon$ 得到同态 $A\to k[\varepsilon]/(\varepsilon^2)$。若能提升到二阶，$t$ 的像就应当是某个平方为零的 $\varepsilon+c\varepsilon^2$。但无论 $c\in k$ 怎样取，模 $\varepsilon^3$ 都有
$$
(\varepsilon+c\varepsilon^2)^2=\varepsilon^2\ne0.
$$

## 关联

**相对切空间.** 设 $X=\operatorname{Spec}A$ 是域 $k$ 上的仿射概形，$x$ 是其一点，记 $K=\kappa(x)$。在第一个图中取 $R=k$，$B=M=K$，$f\colon A\to K$ 为点 $x$ 对应的同态。它的提升取值于 $E=K[\varepsilon]/(\varepsilon^2)$。取谱后，箭头反向，提升便给出点 $x$ 的延拓 $v$。

![剩余域的谱嵌入对偶数环的谱，后者到 X 的虚线态射限制到前者等于 x。](#fig-2)
*闭浸入 $j$ 由 $\varepsilon\mapsto0$ 诱导。沿 $j$ 限制虚线所示的 $k$-态射 $v$，得到给定的点 $x$。*

这样的延拓构成[[tangent-space|相对切空间]]
$$
T_{X/k,x}\cong\operatorname{Der}_k(A,K).
$$
当 $x$ 是 $k$-有理点时，这也就是局部环的余切空间 $\mathfrak m_x/\mathfrak m_x^2$ 的对偶。若 $x$ 是仿射直线的泛点，局部环已是域 $k(t)$，故 $\mathfrak m_x=0$。但 $D(t)$ 可在 $k(t)$ 中任取，所以相对切空间在 $k(t)$ 上仍是一维的。

**平方为零扩张的分类.** 以上固定了分裂扩张，问同态如何提升。若改为固定 $A$-模 $M$，问 $A$ 有哪些以 $M$ 为核的平方为零 $R$-代数扩张，则要用到[[cotangent-complex|余切复形]] $L_{A/R}$。对每个扩张，还要给定其核与 $M$ 之间的 $A$-模同构。扩张的同构类由 $\operatorname{Ext}^1_A(L_{A/R},M)$ 分类，这里的同构在 $A$ 和 $M$ 上都诱导恒等映射。分裂扩张对应于零元。

# derivation

A derivation generalizes polynomial differentiation to algebras. For a polynomial $f(t)$ over a commutative ring $R$, substitute $t+\varepsilon$ for $t$ in $R[t,\varepsilon]/(\varepsilon^2)$. The binomial theorem gives
$$
f(t+\varepsilon)=f(t)+f'(t)\varepsilon.
$$
For a product $fg$, we can expand the factors separately and multiply. Comparing coefficients of $\varepsilon$ gives
$$
(fg)'=fg'+gf'.
$$

On the right we multiply each derivative by a polynomial and add the results. Both operations make sense in an $R[t]$-module. Since we never multiply two derivatives together, the product rule makes sense even for module-valued derivatives.

## Definition

Let $R$ be a commutative ring, $A$ a commutative $R$-algebra and $M$ an $A$-module. An $R$-linear map $D\colon A\to M$ is an **$R$-derivation** from $A$ to $M$ if it satisfies the **Leibniz rule**
$$
D(ab)=aD(b)+bD(a)
$$
for all $a,b\in A$. Write $\operatorname{Der}_R(A,M)$ for the set of these derivations.

## Examples

**Polynomial rings.** On $R[t]$, once $D(t)=m$ is fixed, repeated use of the product rule gives $D(t^j)=jt^{j-1}m$ for $j\ge 1$. Applying the rule to each factor of a monomial in several variables and using $R$-linearity then determines the derivative of every polynomial.

Explicitly, let $A=R[t_1,\ldots,t_n]$ and let $M$ be an $A$-module. If $D(t_i)=m_i$, then
$$
D(f)=\sum_{i=1}^n\frac{\partial f}{\partial t_i}\,m_i.
$$
Conversely, for any $m_1,\ldots,m_n\in M$, each summand satisfies the product rule. Thus any choice of images for the variables determines a unique $R$-derivation.

**Dual numbers.** Can we still choose $D(t)$ freely after imposing $t^2=0$? Let $k$ be a field, $A=k[t]/(t^2)$ and $M$ an $A$-module. A $k$-derivation from $k[t]$ to $M$ factors through $A$ exactly when it vanishes on the ideal $(t^2)$. Since $t^2$ acts by zero on $M$, the product rule gives $D(ft^2)=fD(t^2)$. Thus the only condition is
$$
0=D(t^2)=2tm,\qquad m=D(t).
$$

For $M=A$, write $m=c+dt$. The condition becomes $2c=0$. Thus evaluation at $t$ gives
$$
\operatorname{Der}_k(A,A)\cong\begin{cases}(t),&\operatorname{char}k\ne2,\\A,&\operatorname{char}k=2.\end{cases}
$$
Only in characteristic $2$ can we take $D(t)=1$.

Now take $M=k$ with the action induced by the quotient $A\to A/(t)=k$. Since $t$ acts by zero on $k$, the equation $2tm=0$ holds automatically. Thus $\operatorname{Der}_k(A,k)\cong k$ in every characteristic.

## Properties

**Constants and scalar multiplication.** Setting $a=b=1$ gives $D(1)=2D(1)$, hence $D(1)=0$. By $R$-linearity, $D(r\cdot1_A)=0$. Derivations are closed under addition, and for $c\in A$ the map $(cD)(a)=cD(a)$ also satisfies the product rule. Thus $\operatorname{Der}_R(A,M)$ is an $A$-submodule of $\operatorname{Hom}_R(A,M)$.

**Universal derivation.** The [[kahler-differentials|module of Kähler differentials]] $\Omega_{A/R}$ comes with an $R$-derivation $\mathrm{d}\colon A\to\Omega_{A/R}$. Each $R$-derivation $D\colon A\to M$ factors uniquely as $D=u\circ \mathrm{d}$ with $u$ an $A$-linear map. This gives a natural isomorphism
$$
\operatorname{Hom}_A(\Omega_{A/R},M)\xrightarrow{\sim}\operatorname{Der}_R(A,M).
$$
Thus $\operatorname{Der}_R(A,-)$ preserves all small limits and in particular is left exact.

**Lifting to a split square-zero extension.** Substituting $t+\varepsilon$ for $t$ in the introduction gave a ring map that reduces to the identity on $R[t]$ modulo $\varepsilon$. How can we lift an arbitrary $R$-algebra map $f\colon A\to B$ in the same way?

Let $M$ be a $B$-module, viewed as an $A$-module via $f$. Following the rule for dual numbers, define multiplication on $B\oplus M$ by
$$
(b,m)(b',m')=(bb',bm'+b'm).
$$
Products of two elements of $M$ vanish. The map $b\mapsto(b,0)$ makes $B\oplus M$ a $B$-algebra, and the projection $\mathrm{pr}_1$ gives a [[square-zero-extension|split square-zero extension]] of $B$. Which $R$-algebra maps compose with this projection to give $f$?

![The dashed map from A to B plus M followed by projection to B must equal f.](#fig-1)
*In a lift of $f$ along $\mathrm{pr}_1$, the first component is fixed and the second component $D$ remains to be determined.*

Take an $R$-linear map $D\colon A\to M$. The map $a\mapsto(f(a),D(a))$ preserves products exactly when
$$
D(ab)=f(a)D(b)+f(b)D(a).
$$
This is precisely the condition for $D$ to be an $R$-derivation. It also implies $D(1)=0$, so the map preserves the unit. Thus lifts of $f$ correspond bijectively to $R$-derivations from $A$ to $M$.

**Localization.** Let $S\subseteq A$ be a multiplicative subset, $B=S^{-1}A$ and $M$ a $B$-module. Take $f$ to be the [[ring-localization|localization]] map. Given $D\in\operatorname{Der}_R(A,M)$, the corresponding lift sends every $s\in S$ to a unit, since
$$
(s/1,D(s))^{-1}=(s^{-1},-s^{-2}D(s)).
$$
By the universal property of localization, the lift extends uniquely to a map $B\to B\oplus M$. Its composite with the projection is the identity of $B$, so its second component is the unique extension of $D$ to $B$. Using the inverse above to compute the image of $a/s$ gives
$$
\widetilde D(a/s)=\frac{sD(a)-aD(s)}{s^2}.
$$

**Second-order lifts.** Return to an arbitrary $R$-algebra map $f\colon A\to B$ and take $M=B$. Then $B\oplus M$ is the [[dual-numbers|ring of dual numbers]] $B[\varepsilon]/(\varepsilon^2)$. Passing to $B[\varepsilon]/(\varepsilon^3)$ brings in the product of two first-order terms. If $f+\varepsilon D_1+\varepsilon^2D_2$ is an $R$-algebra map from $A$ to this ring, comparison of quadratic coefficients gives
$$
\begin{aligned}D_2(ab)&=f(a)D_2(b)+f(b)D_2(a)\\&\quad+D_1(a)D_1(b).\end{aligned}
$$
A first-order lift need not extend to second order. For example, let $k$ be a field and take $A=k[t]/(t^2)$. Sending $t$ to $\varepsilon$ gives a map $A\to k[\varepsilon]/(\varepsilon^2)$. A second-order lift would have to send $t$ to a square-zero element of the form $\varepsilon+c\varepsilon^2$. But for every $c\in k$ we have
$$
(\varepsilon+c\varepsilon^2)^2=\varepsilon^2\ne0
$$
modulo $\varepsilon^3$.

## Connections

**Relative tangent spaces.** Let $x$ be a point of an affine scheme $X=\operatorname{Spec}A$ over a field $k$ and put $K=\kappa(x)$. In the first diagram take $R=k$, $B=M=K$ and let $f\colon A\to K$ be the map corresponding to $x$. A lift of $f$ takes values in $E=K[\varepsilon]/(\varepsilon^2)$. Passing to spectra reverses the arrows and turns the lift into an extension $v$ of the point $x$.

![The spectrum of the residue field embeds in the spectrum of the dual numbers. The dashed map to X restricts to x.](#fig-2)
*The closed immersion $j$ is induced by $\varepsilon\mapsto0$. Restricting the dashed $k$-morphism $v$ along $j$ recovers $x$.*

These extensions of the point form the [[tangent-space|relative tangent space]]
$$
T_{X/k,x}\cong\operatorname{Der}_k(A,K).
$$
At a $k$-rational point this is also the dual of the cotangent space $\mathfrak m_x/\mathfrak m_x^2$ of the local ring. At the generic point of the affine line, the local ring is the field $k(t)$, so $\mathfrak m_x=0$. Yet $D(t)$ can be any element of $k(t)$, and the relative tangent space is still one-dimensional over $k(t)$.

**Classifying square-zero extensions.** So far we have lifted maps to a given split extension. We can instead fix an $A$-module $M$ and ask for the square-zero $R$-algebra extensions of $A$ with kernel $M$. Each extension comes with a specified $A$-module isomorphism from its kernel to $M$. The [[cotangent-complex|cotangent complex]] $L_{A/R}$ classifies these up to isomorphism via $\operatorname{Ext}^1_A(L_{A/R},M)$. Here isomorphisms induce the identity on both $A$ and $M$. The split extension represents the zero class.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzcd}[column sep=4.0em, row sep=2.3em]
A \arrow[r, dashed, draw=teal!65!black, text=teal!65!black, "{(f,\,D)}"] \arrow[dr, "f"'] & B \oplus M \arrow[d, two heads, "{\mathrm{pr}_1}"] \\
& B
\end{tikzcd}
```

```tikz fig-2
\begin{tikzcd}[column sep=3em,row sep=2em]
\operatorname{Spec} K \arrow[r,hook,"j"] \arrow[dr,"x"'] & \operatorname{Spec} E \arrow[d,dashed,"v",draw=teal!65!black] \\
& X
\end{tikzcd}
```

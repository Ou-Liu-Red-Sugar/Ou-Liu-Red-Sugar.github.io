+++
order = 6
catalog_order = 360
related = ["kahler-differentials", "tangent-space", "dual-numbers", "square-zero-extension"]
tags = ["G3VM", "GKSG"]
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

右边只需把 $g'$ 和 $f'$ 分别与 $f$ 和 $g$ 相乘，两个导数不必彼此相乘。因此即使导数取值于模，这条乘积法则仍然有意义。

## 定义

设 $R$ 是交换环，$A$ 是交换 $R$-代数，$M$ 是 $A$-模。若 $R$-线性映射 $D\colon A\to M$ 对任意 $a,b\in A$ 满足 **Leibniz 法则**
$$
D(ab)=aD(b)+bD(a),
$$
则称 $D$ 为从 $A$ 到 $M$ 的 **$R$-导子**。全体这样的导子记作 $\operatorname{Der}_R(A,M)$。

## 例子

**多项式环.** 在 $R[t]$ 上给定 $D(t)=m$，反复用乘积法则就得到 $D(t^j)=jt^{j-1}m$，其中 $j\ge 1$。同理，在 $A=R[t_1,\ldots,t_n]$ 上任取 $m_1,\ldots,m_n\in M$，都有唯一的导子满足 $D(t_i)=m_i$，即
$$
D(f)=\sum_{i=1}^n\frac{\partial f}{\partial t_i}\,m_i.
$$
这里每一项都满足乘积法则，所以这个公式确实给出导子。

**对偶数环.** 若再加上关系 $t^2=0$，还能任意选择 $D(t)$ 吗？设 $k$ 是域，$A=k[t]/(t^2)$。从 $k[t]$ 到 $A$-模 $M$ 的 $k$-导子要经由 $A$ 分解，就要在理想 $(t^2)$ 上为零。由 $D(ft^2)=fD(t^2)+t^2D(f)$，这恰好要求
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

**万有导子.** [[kahler-differentials|Kähler 微分模]] $\Omega_{A/R}$ 配有导子 $d\colon A\to\Omega_{A/R}$，与 $d$ 复合给出自然同构
$$
\operatorname{Hom}_A(\Omega_{A/R},M)\xrightarrow{\sim}\operatorname{Der}_R(A,M).
$$
因此 $\operatorname{Der}_R(A,-)$ 保持所有小极限，特别地，它是左正合函子。

**局部化.** 设 $S\subseteq A$ 是乘性子集，$M$ 是 $S^{-1}A$-模。每个 $D\in\operatorname{Der}_R(A,M)$ 都唯一地延拓到 $S^{-1}A$。对 $s\cdot(a/s)=a$ 用乘积法则，就得到延拓的公式
$$
\widetilde D(a/s)=\frac{sD(a)-aD(s)}{s^2}.
$$

**提升到分裂平方为零扩张.** 给定交换 $R$-代数之间的同态 $f\colon A\to B$ 和 $B$-模 $M$，经由 $f$ 把 $M$ 看成 $A$-模。仿照对偶数的乘法，在 $B\oplus M$ 中规定
$$
(b,m)(b',m')=(bb',bm'+b'm).
$$
两个来自 $M$ 的元素相乘得零。沿 $b\mapsto(b,0)$ 赋予 $B\oplus M$ 以 $B$-代数结构，便得到 $B$ 的[[square-zero-extension|分裂平方为零扩张]]。

![虚线同态 (f, D) 与投影的复合等于从 A 到 B 的同态 f。](#fig-1)
*沿投影 $\mathrm{pr}_1$ 提升 $f$ 时，第一分量已经指定，第二分量 $D$ 待定。*

图中的提升必有形式 $a\mapsto(f(a),D(a))$。它保持乘法恰好要求
$$
D(ab)=f(a)D(b)+f(b)D(a).
$$
所以 $f$ 的 $R$-代数提升与从 $A$ 到 $M$ 的 $R$-导子一一对应。特别地，取 $M=B$ 就得到引言中的[[dual-numbers|对偶数环]]。

**二阶提升.** 再保留 $\varepsilon^2$ 项，两个一次项的乘积就不能省了。若 $f+\varepsilon D_1+\varepsilon^2D_2$ 是到 $B[\varepsilon]/(\varepsilon^3)$ 的 $R$-代数同态，比较乘积的二次项可得
$$
\begin{aligned}D_2(ab)&=f(a)D_2(b)+f(b)D_2(a)\\&\quad+D_1(a)D_1(b).\end{aligned}
$$
对 $A=k[t]/(t^2)$，$t\mapsto\varepsilon$ 给出到 $k[\varepsilon]/(\varepsilon^2)$ 的同态，却无法提升到二阶。因为无论 $c\in k$ 怎样取，模 $\varepsilon^3$ 都有
$$
(\varepsilon+c\varepsilon^2)^2=\varepsilon^2\ne0.
$$

## 关联

**相对切空间.** 设 $X=\operatorname{Spec}A$ 是域 $k$ 上的仿射概形，$x$ 是其一点，记 $K=\kappa(x)$。取 $B=M=K$，把 $A\to K$ 提升到 $E=K[\varepsilon]/(\varepsilon^2)$。取谱后得到下图。

![剩余域的谱嵌入对偶数环的谱，后者到 X 的虚线态射限制到前者等于 x。](#fig-2)
*取谱使箭头反向。沿 $\varepsilon\mapsto0$ 诱导的闭浸入 $j$ 限制虚线所示的 $k$-态射 $v$，得到给定的点 $x$。*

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

Each derivative on the right is multiplied by a polynomial. We never need to multiply the derivatives together, so the product rule still makes sense for derivatives taking values in a module.

## Definition

Let $R$ be a commutative ring, $A$ a commutative $R$-algebra and $M$ an $A$-module. An $R$-linear map $D\colon A\to M$ is an **$R$-derivation** from $A$ to $M$ if it satisfies the **Leibniz rule**
$$
D(ab)=aD(b)+bD(a)
$$
for all $a,b\in A$. Write $\operatorname{Der}_R(A,M)$ for the set of these derivations.

## Examples

**Polynomial rings.** On $R[t]$, once $D(t)=m$ is fixed, repeated use of the product rule gives $D(t^j)=jt^{j-1}m$ for $j\ge 1$. Likewise, for $A=R[t_1,\ldots,t_n]$, any $m_1,\ldots,m_n\in M$ determine a unique derivation with $D(t_i)=m_i$, given by
$$
D(f)=\sum_{i=1}^n\frac{\partial f}{\partial t_i}\,m_i.
$$
Each summand satisfies the product rule, so this formula does give a derivation.

**Dual numbers.** Can we still choose $D(t)$ freely after imposing $t^2=0$? Let $k$ be a field and put $A=k[t]/(t^2)$. A $k$-derivation from $k[t]$ to an $A$-module $M$ factors through $A$ exactly when it vanishes on the ideal $(t^2)$. By $D(ft^2)=fD(t^2)+t^2D(f)$ this amounts to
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

**Universal derivation.** The [[kahler-differentials|module of Kähler differentials]] $\Omega_{A/R}$ comes with a derivation $d\colon A\to\Omega_{A/R}$. Composition with $d$ gives a natural isomorphism
$$
\operatorname{Hom}_A(\Omega_{A/R},M)\xrightarrow{\sim}\operatorname{Der}_R(A,M).
$$
Thus $\operatorname{Der}_R(A,-)$ preserves all small limits and in particular is left exact.

**Localization.** Let $S\subseteq A$ be a multiplicative subset and let $M$ be an $S^{-1}A$-module. Each $D\in\operatorname{Der}_R(A,M)$ extends uniquely to $S^{-1}A$. Applying the product rule to $s\cdot(a/s)=a$ gives the formula
$$
\widetilde D(a/s)=\frac{sD(a)-aD(s)}{s^2}.
$$

**Lifting to a split square-zero extension.** Let $f\colon A\to B$ be a map of commutative $R$-algebras and $M$ a $B$-module, viewed as an $A$-module via $f$. Following the multiplication rule for dual numbers, put
$$
(b,m)(b',m')=(bb',bm'+b'm)
$$
on $B\oplus M$. Products of two elements of $M$ vanish. Giving $B\oplus M$ its $B$-algebra structure via $b\mapsto(b,0)$ yields a [[square-zero-extension|split square-zero extension]] of $B$.

![The dashed map from A to B plus M followed by projection to B must equal f.](#fig-1)
*In a lift of $f$ along $\mathrm{pr}_1$, the first component is fixed and the second component $D$ remains to be determined.*

A lift in the diagram must take the form $a\mapsto(f(a),D(a))$. It preserves products exactly when
$$
D(ab)=f(a)D(b)+f(b)D(a).
$$
Thus lifts of $f$ as an $R$-algebra map correspond bijectively to $R$-derivations from $A$ to $M$. For $M=B$ we recover the [[dual-numbers|ring of dual numbers]].

**Second-order lifts.** Keeping the terms in $\varepsilon^2$ brings in the product of two first-order terms. If $f+\varepsilon D_1+\varepsilon^2D_2$ is an $R$-algebra map into $B[\varepsilon]/(\varepsilon^3)$, comparison of quadratic coefficients gives
$$
\begin{aligned}D_2(ab)&=f(a)D_2(b)+f(b)D_2(a)\\&\quad+D_1(a)D_1(b).\end{aligned}
$$
For $A=k[t]/(t^2)$, sending $t$ to $\varepsilon$ gives a map to $k[\varepsilon]/(\varepsilon^2)$ that cannot be lifted to second order. Indeed, for every $c\in k$ we have
$$
(\varepsilon+c\varepsilon^2)^2=\varepsilon^2\ne0
$$
modulo $\varepsilon^3$.

## Connections

**Relative tangent spaces.** Let $x$ be a point of an affine scheme $X=\operatorname{Spec}A$ over a field $k$ and put $K=\kappa(x)$. Taking $B=M=K$, lift $A\to K$ to $E=K[\varepsilon]/(\varepsilon^2)$. Passing to spectra gives the following diagram.

![The spectrum of the residue field embeds in the spectrum of the dual numbers. The dashed map to X restricts to x.](#fig-2)
*Taking spectra reverses the arrows. Restricting the dashed $k$-morphism $v$ along the closed immersion $j$ induced by $\varepsilon\mapsto0$ recovers $x$.*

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

---
title: "From Beta to Conditional Expectation"
slug: from-beta-to-conditional-expectation
date: 2026-12-24T03:30:00+08:00
lastmod: 2026-12-24T03:30:00+08:00
isCJKLanguage: false
math: true
draft: false
description: "Can a portfolio with zero beta lose money whenever the market falls? Move three points to see what the regression line misses, then compare it with the mean return in each market state."
tags:
  - Beta
  - Conditional expectation
  - Least squares
  - Interactive experiments
categories:
  - Mathematics
ShowToc: true
TocOpen: false
comments: true
---

A portfolio has a beta of zero. Fit a straight line to its returns against the market’s, and the line is flat. Can the portfolio still lose money every time the market falls?

Suppose the market is equally likely to fall by $5\%$, finish flat or rise by $5\%$ this month. Our portfolio earns $4\%$ if the market finishes flat and loses $2\%$ if it moves in either direction. Once we know the market’s return for the month, we know the portfolio’s return exactly. How can beta be zero?

## The slope of the regression line {#regression-line}

Let $X$ and $Y$ be the simple monthly returns on the market and the portfolio, respectively. Assume the risk-free rate for the month is zero, so these are also excess returns. If we have to estimate $Y$ with a straight line $a+bX$, we can choose the line that minimizes the mean squared error $\mathbb E[(Y-a-bX)^2]$.

Hold the slope $b$ fixed. Moving the line up or down changes the mean of the errors but leaves their variance unchanged. The mean squared error is the variance of the errors plus the square of their mean, so we move the line until the mean error is zero. This gives $a=\mathbb E[Y]-b\mathbb E[X]$ and a mean squared error of
$$
\operatorname{Var}(Y)-2b\operatorname{Cov}(X,Y)+b^2\operatorname{Var}(X).
$$
If $X$ and $Y$ have finite second moments and $\operatorname{Var}(X)>0$, this quadratic in $b$ has a unique minimum. The slope at that minimum is the portfolio’s {{< wiki "portfolio-beta" "beta" >}}.[^beta]

$$
\beta=\frac{\operatorname{Cov}(X,Y)}{\operatorname{Var}(X)}.
$$

Write $y_-,y_0,y_+$ for the portfolio returns when the market falls, stays flat and rises. The market’s mean return is zero, so the covariance is just $\mathbb E[XY]$. A flat market has probability one third, just like each of the other two outcomes, but it contributes nothing to the product $XY$ because $X=0$. Cancel the factor of one third in the numerator and denominator to get
$$
\beta=\frac{-5\%\cdot y_-+5\%\cdot y_+}{(-5\%)^2+(5\%)^2}
=\frac{y_+-y_-}{10\%}.
$$
The portfolio loses $2\%$ at both ends. The difference is zero, so $\beta=0$. Its mean return is also zero, which puts the fitted line at zero in all three states.

The portfolio return minus the fitted value is the residual. The dashed vertical segments show the size of each residual. A point above the line has a positive residual, and a point below it has a negative one.

{{< beta-lab >}}

With “Link ends” selected, drag the left dot down. The right dot moves down by the same amount. The loss in a falling market grows and the line moves down, yet beta stays at zero. Uncheck “Link ends” and raise just the right dot. The line now slopes upward.

## Group means and conditional expectation {#conditional-means}

Select “Reset”. When the market falls by $5\%$, the line puts us at break-even and the portfolio actually loses $2\%$. Let’s change just this group. Suppose the portfolio is equally likely to lose $1\%$ or $3\%$ in a down market. The market return alone no longer tells us exactly how much we lost. If we still want a single estimate, which number minimizes the mean squared error within this group?

Measure returns in percentage points. For an estimate $c$, the mean squared error in this group is
$$
\frac{(-1-c)^2+(-3-c)^2}{2}=1+(c+2)^2.
$$
At the mean of the two returns, $c=-2$, this error reaches its minimum of $1$. The group mean is still $-2\%$, and the market states have the same probabilities as before, so neither $\mathbb E[Y]$ nor $\mathbb E[XY]$ has changed. The line still gives an estimate of zero. Substituting $c=0$ gives a mean squared error of $5$ for the same group. Both $1$ and $5$ are in squared percentage points.

Group the outcomes by market return and take the mean within each group. The three means are $-2\%,4\%,-2\%$ in a down, flat and up market, respectively. Once we know $X$, we use the corresponding mean to estimate $Y$. The resulting random variable is the {{< wiki "conditional-expectation" "conditional expectation" >}} of $Y$ given $X$, written $m(X)=\mathbb E[Y\mid X]$.

Does taking the mean in each group also minimize the overall mean squared error? Compare $m(X)$ with any square-integrable estimate $g(X)$ based on $X$ alone. We can split the error into two parts.
$$
Y-g(X)=(Y-m(X))+(m(X)-g(X)).
$$
Given $X$, the second term is fixed and the first has conditional mean zero. Their product therefore has conditional mean zero, and averaging over all market states still gives zero. When we square both sides and take expectations, the cross term drops out.
$$
\begin{aligned}
\mathbb E[(Y-g(X))^2]
&=\mathbb E[(Y-m(X))^2]\\
&\quad+\mathbb E[(m(X)-g(X))^2].
\end{aligned}
$$

The first term on the right does not depend on the choice of $g(X)$. The second is nonnegative and vanishes when $g(X)=m(X)$, so the conditional expectation minimizes the mean squared error.

Now consider the regression residual $e=Y-a-\beta X$. Substitute $a+\beta X$ for $g(X)$ in the decomposition of the error and take conditional expectations given $X$. This gives
$$
\mathbb E[e\mid X]=m(X)-(a+\beta X).
$$
The mean residual across all states is zero. Among outcomes in which the market falls by $5\%$, the mean residual is $-2\%$. The line overstates the portfolio’s mean return in that group by two percentage points.

In $L^2$, the inner product is $\langle U,V\rangle=\mathbb E[UV]$, where expectation is defined by the {{< wiki "lebesgue-integral" "Lebesgue integral" >}}. The two parts of the error are orthogonal because the expectation of their product is zero. Conditional expectation projects $Y$ orthogonally onto the closed subspace of all square-integrable functions of $X$. A straight-line fit projects $Y$ onto the plane spanned by $1$ and $X$.[^mean]

## Portfolio beta and hedging {#portfolio-hedge}

How much market exposure would we have to hedge to bring an account’s beta down to zero? For a fixed benchmark the denominator in the beta formula stays the same. The covariance in the numerator is linear in the portfolio return. If the assets have excess returns $Y_i$ and fixed beginning-of-period weights $w_i$, the same weights give the portfolio’s beta.[^portfolio]
$$
\beta\!\left(\sum_i w_iY_i\right)=\sum_i w_i\beta(Y_i).
$$

Conditional expectations given the same $X$ also add up with those weights. When we say that $m(X)$ can be nonlinear in $X$, we mean that as the market return varies, the group means need not lie on a straight line.

Suppose we start the month with 100 yuan in the portfolio above and borrow another 100 yuan at zero interest to buy an index fund returning exactly $X$. Relative to our original capital, the account earns $Y+X$. The market has a beta of $1$ against itself and our original portfolio has a beta of $0$, so the account has a beta of $1$.

At the start of the month we can keep the fund, or sell it immediately and repay the loan to bring beta back to zero. If the market falls by $5\%$ that month, the account with the fund loses 7 yuan on average, including 5 yuan on the fund. With just the original portfolio we still lose either 1 or 3 yuan, an average loss of 2 yuan.

[^beta]: [MIT 15.414, Class 11, p. 8](https://ocw.mit.edu/courses/15-414-financial-management-summer-2003/73c891e18e10fbb48a44424e81f0222f_lec11_capm.pdf#page=8) interprets beta as a regression slope. For the least-squares calculation with an intercept, see [Pishro-Nik, §9.1.6](https://www.probabilitycourse.com/chapter9/9_1_6_linear_MMSE_estimat_of_random_vars.php).

[^mean]: See [§2.4.2 of Stochastic Processes and Financial Markets](/learning/stochastic.pdf#page=64) and [Proposition 2.48](/learning/stochastic.pdf#page=66) (in Chinese) for group means and orthogonal projection. Integrability suffices to define conditional expectation. The mean squared error comparison here uses square integrability.

[^portfolio]: [MIT 15.414, Class 11, p. 22](https://ocw.mit.edu/courses/15-414-financial-management-summer-2003/73c891e18e10fbb48a44424e81f0222f_lec11_capm.pdf#page=22). The [scatterplot in Margin, Hedging and Interim Cash](/zh/notebook/settlement-margin-cash/#nb-b03-beta) (in Chinese) illustrates how to estimate stock betas against a common benchmark and calculate portfolio beta.

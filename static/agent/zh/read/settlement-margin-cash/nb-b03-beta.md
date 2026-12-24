# 市场状态、beta 与收益理解

NB-B03 · 保证金、对冲与期间现金 · 修订于 2026-12-24

这里先用 VOO 代表广泛市场，观察两只个股过去怎样随它变化。即使投入相同金额，两只股票对同一次市场涨跌的反应也可能不同。把每期股票收益减去同期无风险收益，得到股票的超额收益，再与 VOO 的同期超额收益逐期配对。下面的横轴表示 VOO，纵轴表示所选个股，每个点都对应同一天或同一周。

同频超额收益 · 历史样本

### 个股与市场的联动

股票
估计口径

![AMZN与VOO的日超额收益散点；beta约1.43，R平方约0.278](https://ou-liu-redsugar.com/notebook/portfolio-hedging/beta-default.svg?v=20261126)

历史 beta1.43

样本数250

样本内解释率 R²0.278

组合 beta0.95

AMZN 日波动率 2.18% → 抵销市场分量后 1.85%；整个组合 R² 0.600。

以上为样本内线性分解，未计交易成本，不是实际策略回测。

AMZN · 近一年日频 · 2025-09-02 至 2026-08-28

**每个点表示同一期市场与个股的超额收益，线表示该样本内的拟合结果。组合 beta 沿当前估计口径汇总，权重包含现金。**

散点中的拟合线概括了这段样本里的共同变化，斜率就是 beta。以图中的一年日频估计为例，AMZN 的 beta 约为 1.43，GOOGL 约为 1.38；它们描述样本内的线性联动，每一次实际涨跌仍会偏离这条线。

记股票和市场的超额收益分别为 \(x_i=r_i-r_f\)、\(x_m=r_m-r_f\)，则样本 beta 可以写为：

\[
\widehat\beta_i=\frac{\operatorname{Cov}(x_i,x_m)}{\operatorname{Var}(x_m)}.
\]

beta 把个股与市场的共同变化，放到市场自身波动的尺度上衡量。在这组样本里，AMZN 的估计值约为 1.43（一年日频样本的协方差约为 0.00009252，VOO 超额收益的方差约为 0.00006448，两者相除约为 1.4348；计算继续使用未取整输入）。[^beta-data]

图里使用同一截止日的三组估计：近一年日频、近两年日频和近两年周频。GOOGL 的结果依次约为 1.38、1.16 和 1.24，AMZN 则约为 1.43、1.40 和 1.49（统一截至 2026 年 8 月 28 日，保证周频区间完整，并与已发布的 Kenneth French 日频 RF 对齐。股票与 VOO 使用 Yahoo 调整收盘价计算的含分红总回报近似，日收益减同日 RF；周收益与周 RF 各自复利汇总后相减。三组分别有 250、499、104 个观察值。日频一年、两年的起始基准日分别为 2025 年 8 月 29 日、2024 年 8 月 30 日；历史收益、原始来源与计算均可下载）。改变回看窗口或采样间隔，估计出的联动关系也会有所变化。[^horizon]

接着回到整个账户，按各项资产占账户的比例加权，就能估计组合的 beta。采用一年日频结果，VOO 相对自身的 beta 为 1，现金近似取 0，计算如下：

\[
\widehat\beta_p
=\frac{71,048\times1+50,077\times1.4348+34,379\times1.3779}{200,000}
\approx0.95.
\]

注意分母是整个账户的 200,000 美元：虽然股票只占了约 77.8% 的仓位，账户的 beta 并没有停在 0.778，反而被起伏更大的 AMZN 和 GOOGL 一起推高到了 0.95 左右。

个股与 VOO 的拟合线除了斜率，还有截距；再加上每期偏离拟合线的部分，就能写出完整的回归关系：

\[
r_i-r_f=\alpha_i+\beta_i(r_m-r_f)+\varepsilon_i.
\]

alpha 是这套模型里的截距，残差 \(\varepsilon_i\) 则保留当期尚未由前两项解释的变化。在上述一年日频样本中，GOOGL 的截距约为每日 0.115%，AMZN 约为每日 −0.022%。这些数值描述的是那段历史，不能直接拿来填未来每天的收益；看到 GOOGL 跑赢以后，Agent 还要回到经营和价格资料，辨认其来源以及当前价格已经反映了多少。

若要将超额收益与整体波动一起比较，可以接回[《复利、通胀与机会成本》](https://ou-liu-redsugar.com/zh/notebook/compounding-inflation-opportunity-cost/)中的 Sharpe。同一日频口径下，用样本平均超额收益除以其标准差，AMZN 约为 0.031，GOOGL 约为 0.098；两项都是日频数值，尚未年化。beta 描述市场联动，alpha 概括模型调整后的平均表现，Sharpe 则使用总波动评价超额收益。[^performance]

beta 降低多少，还不能直接告诉我们总波动会减少多少。一年样本里，两只股票与 VOO 的回归 \(R^2\) 都在 0.28 左右，也就是这条市场回归解释了约 28% 的样本超额收益方差。即使在同一样本内按拟合结果完全抵销市场分量，仍会留下约 72% 的方差，换算成标准差，降幅大约只有 15%。所以，管理市场联动以后，个股仍可能保留相当大的波动：

市场回归能解释多少波动（一年日频样本）

市场回归解释的方差 R² 抵销市场分量减少的波动 剩余残差日波动率

同一组一年日频样本（2025 年 9 月至 2026 年 8 月）：AMZN 市场回归 R 平方 0.278，原超额收益日波动率 2.18%，抵销样本内市场分量后降至 1.85%（降约 15%）；GOOGL 市场回归 R 平方 0.288，原日波动率 2.06%，抵销后降至 1.74%（降约 15.6%）；按本例权重合成的组合 R 平方 0.600，原日波动率 0.99%，抵销后降至 0.62%（降约 36.7%）。

**方差按 R² 拆分，标准差按 √(1 − R²) 换算，因此市场只解释约三成方差时，个股残差波动率仍占原波动率的八成以上。**

整个组合还包括 VOO，各笔持仓的共同变化和残差也会在加权后合并，所以不能拿个股的 \(R^2\) 直接代替组合结果。本例按固定权重合成后，组合 \(R^2\) 约为 0.600；同样在样本内理想地抵销全部拟合市场分量，日波动率会从约 0.99% 降到 0.62%，降幅约为 36.7%（这里用本例当前权重合成历史超额收益，现金按同期 RF 计收益，再作同一样本内的含截距回归，并非固定股数在这段历史中的买入持有表现。残差标准差与原标准差之比为 \(\sqrt{1-R^2}\)。这是连续头寸、无成本下的样本内线性分解，尚未用逐期可得估计建立实际对冲回测。剩余波动可以包含公司、行业、非线性反应及噪声，单凭残差还不能分清各自的作用）。指数对冲可以管理其中的市场部分；余下的风险，还需要 Agent 回到行业需求、公司信息和市场状态中辨认。

以 AI 基础设施建设这轮行业变化为例，短期可能同时出现订单乐观、资本先付和投资者重新衡量回报的情形；长期结果则取决于设备能否投用、客户能否持续使用，以及增长能留下多少利润和现金。Agent 需要沿这些关系判断历史 beta 还能用到哪里，提出有条件的市场敏感度看法，并说明什么新证据会改变判断。增长前景和市场联动仍要分别研究，看好企业并不能直接给出一个更高或更低的 beta。

准备对冲时，还要分别写明收益采样间隔、历史估计窗口、保护期限和调整频率。本例有较长的业务持有理由，但未来一个月还希望留有 20,000 美元现金；因此，这次先为这段时间选择保护，判断哪些暴露值得保留、哪些需要减轻（收益采样间隔和对冲期限都会影响估计。这里用历史 beta 估算合约数量，一个月内的涨跌幅另行设定）。[^horizon]

[^beta-data]: [Kenneth R. French Data Library](https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html)，2026 年 8 月文件中的日频 RF；该文件将一月国库券利率折为日收益。股票总回报近似来自 Yahoo 调整收盘价，回归基准为 VOO，没有采用 French 市场因子替代 VOO。

[^horizon]: [Handa、Kothari、Wasley，1989](https://doi.org/10.1016/0304-405X%2889%2990006-8)，收益间隔与 beta；[Chen、Lee、Shrestha，2004](https://ir.lib.nycu.edu.tw/server/api/core/bitstreams/35c195a6-adc8-4e07-8f16-132758488eb9/content)，正文 363—365 页的对冲期限与估计；[Engle，Dynamic Conditional Beta](https://www.frbsf.org/wp-content/uploads/Thu_1340_Engle.pdf)，第 1—5 页的条件协方差与时变参数。

[^performance]: [CFA Institute：Portfolio Risk and Return, Part II](https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/portfolio-risk-return-part-2)，beta、Jensen alpha 与风险调整表现；[William F. Sharpe：The Sharpe Ratio](https://web.stanford.edu/~wfsharpe/art/sr/SR.htm)，同频超额收益与时间口径。

---

[原文位置](https://ou-liu-redsugar.com/zh/notebook/settlement-margin-cash/#nb-b03-beta) · [本篇全文](https://ou-liu-redsugar.com/llms/zh/notebook/settlement-margin-cash.md) · [资料与口径](https://ou-liu-redsugar.com/agent/zh/settlement-margin-cash.md)

<!-- Generated from published notebook Markdown. -->

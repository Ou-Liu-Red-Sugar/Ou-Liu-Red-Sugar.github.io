# 市值加权、等权与再平衡

NB-V01 · 指数、基金与 ETF · 修订于 2026-11-28

同样一组 S&P 500 成分股，换一套权重规则，资金去向立刻大变。按自由流通市值加权，NVDA 在 VOO 里分到最多资金；换成跟踪 S&P 500 等权指数的 Invesco S&P 500 Equal Weight ETF（RSP），在每季调整当日，NVDA 和最小成分公司各分到约 0.2%（10,000 美元里各约 20 美元）。[^sp-method]，[^equal]，[^rsp]

等权规定的是再平衡那一天的目标比例；两次调整之间，股价涨跌仍会让权重漂移。把 500 家缩成 4 只股票，在下图里切换三个阶段并拖动 A 的涨跌幅，就能亲眼看见同一组涨跌怎样拉开市值加权与等权的结果：

同一组股票 · 两种权重规则

### 从等权开始，随价格漂移，再按期调回

期间 A 的涨跌幅+40.0%

股票 A 股票 B 股票 C 股票 D

市值加权 **10,000 美元**

40.0% 30.0% 20.0% 10.0%

等权 **10,000 美元**

25.0% 25.0% 25.0% 25.0%

市值加权 · 区间收益 **0.0%**

等权 · 区间收益 **0.0%**

起点：两种方式各投入 10,000 美元。市值加权按 40% / 30% / 20% / 10% 分配，等权各占 25%。

**设定 B 下跌 10%，C 不变，D 上涨 10%；成分股数及可交易比例保持不变。四只股票用来单独观察权重机制，忽略分红、税费和交易成本。[默认情形与计算数据](https://ou-liu-red-sugar.github.io/notebook/index-funds/calculations.csv)。**

切到第 ③ 步可以看到两者的机制分叉：等权到期要卖出涨超目标的股票、补进落后的股票，把比例拉回原点（忽略费用，调整瞬间总资产不变，只改写后续权重）；市值加权则顺着股价涨跌自然浮动，不需要为了恢复比例而卖出赢家，当少数巨头持续走强时，资金会越来越向它们集中。

实际 S&P 500 等权指数在 3、6、9、12 月按季再平衡，读持仓表时要把披露日和调整节奏合起来看；而且等权压低的是最大几家公司的比重，哪个行业入选家数多，该行业总权重依然更大，并不会自动变成行业等权（指数按公司分配等权目标；同一家公司若有多个符合条件的股类，合计对应一家公司的份额。实际方法的定权参考日与生效日存在间隔，价格在此期间也会漂移；上图为单独展示漂移与调回，采用即时恢复目标比例的简化设定）。[^equal]

[^sp-method]: S&P Dow Jones Indices，[S&P U.S. Indices Methodology](https://www.spglobal.com/spdji/en/documents/methodologies/methodology-sp-us-indices.pdf)，2026 年 7 月，选样、自由流通市值加权、公司多股类及再平衡。正文只列所需条件类型。

[^equal]: S&P Dow Jones Indices，[S&P 500 Equal Weight Index](https://www.spglobal.com/spdji/en/indices/equity/sp-500-equal-weight-index/) 与[等权指数 FAQ](https://www.spglobal.com/spdji/en/education/article/sp-500-equal-weight-index-faq/)，按公司等权、季度再平衡；具体定权参考日与生效规则采用前列 2026 年 7 月方法书。

[^rsp]: Invesco，[RSP 产品资料](https://www.invesco.com/us/financial-products/etfs/product-detail?audienceType=Investor&ticker=RSP)，跟踪 S&P 500 等权指数与季度再平衡，2026-09-27 查阅。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/indices-funds-etfs/#nb-v01-weights) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/indices-funds-etfs.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/indices-funds-etfs.md)

<!-- Generated from published notebook Markdown. -->

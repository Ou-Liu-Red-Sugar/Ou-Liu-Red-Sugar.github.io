# 拆股与并股

NB-S01 · 股票、公司与股价 · 修订于 2026-11-26

股价和股数还会随着股份的划分方式一起改变。公司可以把原来的一股拆成多股，也可以把多股合成一股，分别称为拆股和并股。NVDA 在 2024 年实行了一拆十，当时的 General Electric（GE）在 2021 年实行了八合一。下图比较同一位股东在调整前后的持股：[^nvda-split]，[^ge-reverse]

调整前后的同一份持股（示意）

NVDA 一拆十之前：这位股东持有 1 股，每股价格记为 P，持仓市值为 P。

一拆十：每一股拆成十股，每股价格调整为原来的十分之一。

NVDA 一拆十之后：这位股东持有 10 股，每股价格调整为 P 的十分之一，持仓市值仍为 P；公司总股数也变为原来的十倍，持股比例不变。

GE 八合一之前：这位股东持有 8 股，每股价格记为 P，持仓市值为 8P。

八合一：每八股合成一股，每股价格调整为原来的八倍。

GE 八合一之后：这位股东持有 1 股，每股价格调整为 P 的八倍，持仓市值仍为 8P；公司总股数也变为原来的八分之一，持股比例不变。

深色部分的宽度不变：持股比例和持仓市值都不变，变的是每一股的大小。

**浅色长条代表公司全部普通股，竖线隔出一股，深色是这位股东的持股。比例为示意，不按实际股数绘制；调整生效以后，市场交易仍会使价格变化。**

以一拆十为例，股东原来持有的 1 股会变成 10 股，公司总股数也同步扩大到原来的十倍。持股比例等于持有股数除以公司总股数，分子和分母同时乘以十，比例自然不变。并股则沿相反方向调整：股东的持股数与公司总股数同比例减少，每一股所代表的份额相应扩大（这里比较拆股、并股的比例调整本身，市场交易仍会使价格变化；GE 并股后不足一股的部分，登记股东按方案取得现金替代，经纪商托管账户依其具体安排处理）。同样的公司权益，只是换了一套股份计量单位。

那为什么还要拆股呢？在今天主流美股券商普遍支持**碎股（fractional shares）**之后，单股股价高已不再像过去那样拦住小额现货买入或分批调仓。不过拆股在四类场景下仍具实质作用：一是标准股票期权每张对应 100 股，一拆十会把一手期权的名义门槛降为十分之一；二是港股、A 股、日股等按“整手”交易的市场及不支持碎股的券商与员工购股计划（NVDA 公告即提及方便员工与投资者持有）；三是像道琼斯工业平均指数（DJIA）这类按股价加权的指数，拆股降低了高价股的纳入障碍。[^nvda-split] 一般而言，拆股也有助于改善流动性，让买卖更顺畅，并减轻较大订单对价格的冲击（观察流动性是否改善，可以看买卖价差相对股价的大小、成交金额，或相同交易金额造成的价格影响；比较成交股数时，要先换到相同的股份计量单位）。[^split-liquidity]

并股的目的又有所不同。GE 此前陆续剥离了多项业务，在外股数仍维持在早年的体量上。于是公司在 2021 年实施八合一，让在外股数与转型后的公司规模和业务范围更加相称（这次并股于 7 月 30 日完成，自 8 月 2 日起按调整后的股份单位交易）。[^ge-reverse] 另一些公司则会在股价过低时借助并股提高每股报价，争取重新满足交易所的最低报价要求，以维持上市。[^reverse-purpose]

[^nvda-split]: [NVIDIA 2024 Stock Split FAQ](https://investor.nvidia.com/files/doc_downloads/2024/06/nvidia-2024-stock-split_faq_investors.pdf)，2024-06-11，第 1–2、5–10 问。

[^ge-reverse]: [GE：Reverse Stock Split Frequently Asked Questions](https://www.ge.com/sites/default/files/GE_Reverse_Stock_Split_FAQs.pdf)，2021-09-21 版本，what/why/when、持股比例与零股处理部分。

[^split-liquidity]: [Nasdaq：Analyzing the 2022 Stock Splits](https://www.nasdaq.com/articles/analyzing-the-2022-stock-splits)，Phil Mackintosh，2022-09-08，Tradability mostly improved 及后续相对价差比较。

[^reverse-purpose]: [Investor.gov：Reverse Stock Splits](https://www.investor.gov/introduction-investing/investing-basics/glossary/reverse-stock-splits)，定义及最低报价要求的用途说明。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/stocks-company-price/#nb-s01-splits) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/stocks-company-price.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/stocks-company-price.md)

<!-- Generated from published notebook Markdown. -->

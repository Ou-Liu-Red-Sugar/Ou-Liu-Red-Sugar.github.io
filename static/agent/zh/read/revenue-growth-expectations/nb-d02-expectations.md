# 增长预期与事件报价

NB-D02 · 收入增长与市场预期 · 修订于 2026-11-28

拆清公司真实的增长驱动后，下一步是把自己的判断拿去跟市场预期对表。公司指引与券商一致预期通常给一个宽泛区间；Prediction Market（预测市场）则直接把问题钉成一道是非题——单季某板块收入是否严格超过门槛——到期判 YES 付 1 美元、否则付 0，事前成交价于是标出了该合约参与者的过线把握（须留意单一财报预测市场往往成交较薄、买卖价差偏宽且参与人群偏向散户与加密用户，只宜作辅助情绪参考，不能直接等同于股票与期权机构一致预期）。[^pm]

以 Marvell（MRVL）FY2027 第一季度（截至 2026 年 5 月 2 日）数据中心收入为例。Polymarket 上线了“严格超过 18.5 亿美元”与“严格超过 19 亿美元”两道门槛合约，对照上年同季基期 14.406 亿美元，分别要求同比增速超过约 28.4% 与 31.9%。[^pm]，[^mrvl-base]

MRVL FY2027 Q1 数据中心收入门槛与事前过线把握

2026-05-26 财报前一日同一时刻 YES 历史价格

MRVL FY2027 第一季度数据中心收入两项 Polymarket 门槛合约对照：上年同季基期收入为 14.406 亿美元。门槛一为严格超过 18.5 亿美元，对应同比增长边界约 28.4%，5 月 26 日 YES 历史价格为 0.395 美元（对应约 39.5% 过线把握）；门槛二为严格超过 19 亿美元，对应同比增长边界约 31.9%，5 月 26 日 YES 历史价格为 0.185 美元（对应约 18.5% 过线把握）。两张合约为可同时成立的门槛事件，非互斥区间。

**门槛从 18.5 亿抬高 0.5 亿到 19 亿，YES 历史价格便从 0.395 美元落到 0.185 美元；两项事件可同时成立，并非互斥区间。**

这两组价格取自财报前一日同一时刻的历史成交序列，直观标出了门槛每抬高 0.5 亿美元时市场过线把握的衰减（观察时点为 2026-05-26 16:00:04 UTC 官方历史序列，未还原当时盘口买卖价差与深度，不视作可即时成交价；两道门槛可同时成立，并非互斥区间；结算按官方原始金额判定）。[^pm-history]

![2026年3月5日MRVL给出公司展望，5月26日记录数据中心收入门槛的预测市场事前价格，5月27日报告实际收入18.327亿美元，两项门槛均未超过。](https://ou-liu-red-sugar.github.io/notebook/revenue-growth/mrvl-expectations.svg?v=20261126)

**先留档事前指引与事件报价，再与财报公布后的同口径实数对照。**

5 月 27 日财报落地，MRVL 数据中心收入录得 18.327 亿美元（同比 +27.2%），距 18.5 亿仅差 0.173 亿美元，两张合约双双结为 NO。[^mrvl]27% 以上的增速本身并不慢，但在交易层面依然落在事前门槛之下。回看 3 月 5 日公司展望时，更要守住口径边界：管理层提到的约 40% 增速针对的是 FY2027 **全年**数据中心收入，24 亿美元（±5%）则是下一季**全公司**指引，哪一个都不能直接套用单季数据中心门槛。实操复核还要把并购并表范围拆清楚（本期指引与实际收入均已自收购日起并入 Celestial AI 与 XConn 两笔交易，此处同比为报告口径，尚未剥离并购贡献）。[^mrvl-outlook]

[^pm]: [Polymarket Gamma: MRVL FY2027 Q1 Data Center event and five markets](https://gamma-api.polymarket.com/events?slug=will-marvell-q1-data-center-revenue-be-above)。event id 483195；门槛合约严格超过 18.5 亿与 19 亿美元。

[^mrvl-base]: [Marvell FY2026 Q1 earnings release / 8-K Exhibit 99.1](https://investor.marvell.com/sec-filings/all-sec-filings/content/0001835632-25-000115/q126_8kx532025ex-991.htm)。FY2026 Q1 数据中心收入 14.406 亿美元。

[^pm-history]: [Official CLOB YES price history: MRVL Q1 Data Center > 1.85B / 1.9B](https://clob.polymarket.com/prices-history?market=15444808016939390136366603813937420398362508425617427546284721604674110774890&startTs=1778716800&endTs=1779926400&fidelity=60)。2026-05-26 16:00:04 UTC 历史序列 YES 价格 0.395 与 0.185 美元。

[^mrvl]: [Marvell FY2027 Q1 earnings release / 8-K Exhibit 99.1](https://investor.marvell.com/sec-filings/all-sec-filings/content/0001835632-26-000014/q127_8kx522026ex-991.htm)。截至 2026-05-02；总收入 24.18 亿（+28%），数据中心 18.327 亿（占 76%，同比 +27.2%），含 Celestial AI 与 XConn 收购。

[^mrvl-outlook]: [Marvell FY26 and Q4 FY26 Financial and Business Results](https://d1io3yog0oux5.cloudfront.net/_6b3a348c4b3086f910c6504b5c8068c0/marvell/db/3735/35341/file/2026_03_05_Marvell_Q4_FY26_financial_business_results_FINAL.pdf)。PDF pp6,13,15–16；FY2027 全年数据中心约 40% 增长展望与 Q1 全公司 24 亿（±5%）指引。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/revenue-growth-expectations/#nb-d02-expectations) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/revenue-growth-expectations.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/revenue-growth-expectations.md)

<!-- Generated from published notebook Markdown. -->

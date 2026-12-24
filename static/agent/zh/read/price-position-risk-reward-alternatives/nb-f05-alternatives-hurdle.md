# 同一笔钱的其他去处

NB-F05 · 买入价格、持有回报与替代选择 · 修订于 2026-12-24

为什么偏偏选 5%？假设这 100 美元还可以买一张两年期的零息债券，发行人约定两年后一次兑付 110.25 美元。只要发行人如约付款，持有到期就能拿到这笔钱。再看你花 100 美元买入、又以 100 美元卖出的那一股。算上分红，你虽然赚了 4 美元，两年后手里的钱却比买债券少了 6.25 美元。

如果换成 13 周的美国短期国债，第一张到期以后，离卖出股票的日子还早，这笔钱接下来怎么放？在 TreasuryDirect 上可以预先安排七次续投，连同第一期，按每期 13 周算共 104 周，约两年。后面七期的买价要等各次拍卖结束才知道，今天还不能锁定这七期的收益率。短期国债按面值或折价发行，到期按面值兑付。FRED 的 DTB3 是三个月期美国短期国债的二级市场贴现率，按面值和一年 360 天折算。算单期持有回报率时，要把面值与买价之差除以实际买价，不能把 DTB3 直接代进两年复利公式。要和持股两年比较，还得把最后一次兑付和卖出股票的日期对齐，并把每次续投剩下的现金也算进去。[^bills]，[^reinvest]

回到那张假设的两年期债券。股票卖到 106.25 美元，加上 4 美元分红，刚好赶上这张债券的到期款。要判断每股能不能分到 4 美元，可以从客户回款查起，看看公司支付经营开支、完成必要的再投资和偿还到期债务后还剩多少现金，再对照股数变化和公司的分红决定。

至于两年后有没有人肯出 106.25 美元买下这一股，我们从买入时的回报要求里找不到答案。若买家按利润给公司估价，就要看公司届时每股能赚多少，买家又愿意为每一美元利润付多少钱。下一篇[《估值分歧与证据核查》](https://ou-liu-redsugar.com/zh/notebook/counterparty-analysis-firewall/)接着看这两项判断各有什么依据。

[^bills]: TreasuryDirect，[Treasury Bills](https://treasurydirect.gov/marketable-securities/treasury-bills/) 与 [Understanding Pricing and Interest Rates](https://treasurydirect.gov/marketable-securities/understanding-pricing/)，短期国债的期限、兑付与贴现定价。FRED，[3-Month Treasury Bill Secondary Market Rate, Discount Basis（DTB3）](https://fred.stlouisfed.org/series/DTB3)。

[^reinvest]: TreasuryDirect，[Reinvesting a Marketable Security](https://treasurydirect.gov/marketable-securities/reinvesting-a-marketable-security/)，关于 13 周国债的续投安排。

---

[原文位置](https://ou-liu-redsugar.com/zh/notebook/price-position-risk-reward-alternatives/#nb-f05-alternatives-hurdle) · [本篇全文](https://ou-liu-redsugar.com/llms/zh/notebook/price-position-risk-reward-alternatives.md) · [资料与口径](https://ou-liu-redsugar.com/agent/zh/price-position-risk-reward-alternatives.md)

<!-- Generated from published notebook Markdown. -->

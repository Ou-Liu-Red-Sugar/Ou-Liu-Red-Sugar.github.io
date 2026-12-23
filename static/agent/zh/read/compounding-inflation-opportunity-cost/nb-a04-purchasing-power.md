# 净所得与实际购买力

NB-A04 · 复利、通胀与机会成本 · 修订于 2026-11-28

分红再投会扩大下一期本金，持续费用则逐年削减本金——两者的复利分叉可对照[《指数、基金与 ETF》](https://ou-liu-red-sugar.github.io/zh/notebook/indices-funds-etfs/#nb-v01-fee-gap)的费用图来看（再看一组设定：初始 10,000 美元、毛年回报 8%、每年末扣费，20 年后年费率 0.25% 约剩 44,334 美元，1% 约剩 38,122 美元，相差约 6,211 美元，按 \(10000[(1+8\%)(1-f)]^{20}\) 计算）。[^fees]

扣完费用留下名义金额后，还要折算实际能买到多少东西。物价同样在逐期复利，因此实际购买力要拿名义金额**除以**物价因子，而非简单相减：

名义涨 10%、物价涨 8%，实际购买力按除法换算

起点均设为 100 美元 · 橙虚线为涨价后的 108 美元门槛

起点均设为 100 美元：账户名义金额上涨 10% 变成 110 美元；同期一篮商品标价上涨 8% 变成 108 美元。用名义金额 110 除以涨价后标价 108，得到约 1.0185 倍，即实际购买力仅增加约 1.85%，按起点物价相当于 101.85 美元，低于直接相减 10% 减 8% 得到的 2% 粗略近似。

这里按物价换算的是最终能买到的商品数量，前面贴现则是按利率把金额换到同一时点，两者各答各的问题。开头 VOO 期末 39,747 美元除以十年 CPI-U 物价因子 1.370 得 29,011 美元（十年下来同样金额少买约 27% 的东西），把[上图切到“金额与购买力”](https://ou-liu-red-sugar.github.io/zh/notebook/compounding-inflation-opportunity-cost/#nb-a04-history)即可逐月对照；取对数后，这步除法同样化成 \(\ln(1+R)-\ln(1+\pi)\)（普通实际回报为 \((1+R)/(1+\pi)-1\)，常用的 \(R-\pi\) 是小变幅近似。图中采用美国 CPI-U 全项目未季调序列 CUUR0000SA0，2015 年 12 月 236.525、2025 年 12 月 324.054；不同消费币种和结构需相应调整；另外在应税账户里，分红与卖出利得通常按名义金额而非扣通胀后的实际增幅征税，高通胀期会进一步放大税后购买力折损）。[^cpi]

美联储追求最大就业与价格稳定，长期通胀目标为总体个人消费支出价格指数（PCE）年涨 2%：哪怕通胀回落到目标附近，正通胀仍意味着物价继续温和攀升，只是涨得慢了；而利率变动又会直接改写现金、短债与股票之间的比较（政策工具见[《美联储与货币政策》](https://ou-liu-red-sugar.github.io/zh/notebook/federal-reserve-monetary-policy/)）（美联储目标按总体 PCE 衡量，前文购买力采用 CPI-U，两者统计口径不同；长期目标也不代表每年恰好停在 2%）。[^fed]

[^fees]: SEC Investor.gov，[How Fees and Expenses Affect Your Investment Portfolio](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated)，持续费用与后续投资本金。本文金额按所列假设自行计算。

[^cpi]: BLS，[Purchasing power and constant dollars](https://www.bls.gov/cpi/factsheets/purchasing-power-constant-dollars.htm)及[CUUR0000SA0 数据](https://data.bls.gov/timeseries/CUUR0000SA0)，美国城市消费者、全项目、未季调 CPI。2015 年 12 月为 236.525，2025 年 12 月为 324.054。截至 2026-09-26 复核，本图所用未季调全项目 CPI-U 的 2025 年 10 月官方值仍缺失。BLS 为季调计算采用了 9 月与 11 月指数的几何平均估补，并补发部分非调查分项；这与发布本系列 10 月正式值有别，见[缺失数据与后续处理说明](https://www.bls.gov/cpi/additional-resources/2025-federal-government-shutdown-impact-cpi-faq.htm)第 2、3、12 项。图中虚线连接相邻已知月份，数据表中该月仍留空；[计算输入](https://ou-liu-red-sugar.github.io/notebook/compounding/voo-growth-purchasing-power.csv)。

[^fed]: Federal Reserve，[Statement on Longer-Run Goals and Monetary Policy Strategy](https://www.federalreserve.gov/monetarypolicy/files/fomc_longerrungoals.pdf)，2026-01-27 再确认；[长期 2% 通胀目标说明](https://www.federalreserve.gov/faqs/economy_14400.htm)。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/compounding-inflation-opportunity-cost/#nb-a04-purchasing-power) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/compounding-inflation-opportunity-cost.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/compounding-inflation-opportunity-cost.md)

<!-- Generated from published notebook Markdown. -->

# 真实 10-K 对照：NVDA、COST 与 MSFT 的三种资金结构

NB-E02 · 收入、回款与营运资本 · 修订于 2026-12-08

回到 FY2026 的三份 SEC 官方年报，这三种资金结构都能找到清晰映射：全速扩产 AI 算力系统的 **NVIDIA**（NVDA）、靠高周转与会员费运转的 **Costco Wholesale**（COST），以及以企业订阅预收见长的 **Microsoft**（MSFT）：

三类商业模式的真实营运资本对照（FY2026 SEC 原件）

NVIDIA（NVDA）FY2026（M 美元）：DSO 52.0 天、DIO 92.0 天、DPO 47.1 天，CCC 为 +96.9 天；应收、存货与应付三项合计净流出 −23,627，使 CFO 102,718 低于 GAAP 净利润 120,067。

Costco（COST）FY2026（M 美元）：DSO 4.3 天、DIO 25.9 天、DPO 29.3 天，传统 CCC +0.9 天、含递延会员费 3,006 M 后净 −2.6 天；营运资本合计净流入 +2,320，托起 CFO 15,817 远高于净利润 9,226。

Microsoft（MSFT）FY2026（M 美元）：DSO 82.9 天、短期预收 75.6 天（72,965 M），存货仅 1,397 M；未实现收入与经营应付变动 +14,629 抵销应收 −12,737，托起 CFO 182,935。

**点击切换三家公司。周转天数统一按期初期末平均余额 × 365 计算；数据均取自 FY2026 SEC Form 10-K。**

先看 **NVDA**，高增速为何反而让经营现金流落后净利润 **173.5 亿美元**？[^nvda-fy26] 从 Hopper 向 Blackwell 整机架爬坡时，它得先向代工封测链垫付备货、再等云客户按账期回款，近百天正周期一口气抽走了 **236.3 亿美元**现金。NVDA 靠超过 55% 的净利率扛住了这笔占资；换成净利率 8% 的普通制造厂，同样增速和账期下经营现金流早已转负。

另一端的 **COST** 走了相反的路径：门店几乎现款现结，精简单品品项（SKU）又把货架周转压得比上游账期还短，商品在结清供应商货款之前平均就已变成现金落袋，再叠加年付预收会员费，扩张期反而多吐出资金。[^cost-fy26] 这种结构在头部商超并不罕见——同为 FY2026，**Walmart**（WMT）的传统 CCC 也只有 **+3.2 天**，期末应付账款同样盖过存货（WMT FY2026 总收入 713,163 M 美元，DSO 5.4 天、DIO 39.3 天、DPO 41.5 天，期末应付账款 63,061 M 美元高出期末存货 58,851 M 美元）。[^wmt-fy26]

到了 **MSFT** 这类企业软件与云平台，实物存货几乎可以忽略，负营运资本的主力换成了**预收／未实现收入**（同一笔跨年预收合同怎样在管理账、法定合同负债与税务表里分流，见[《会计的边界、账簿流转与三地体制总图》](https://ou-liu-red-sugar.github.io/zh/accounting/accounting-boundaries-three-jurisdictions/#ac-01-direction-three-books)）。[^msft-fy26] 企业多年度合同通常在年初一次性开票收款、再随服务按月滴入利润表；只要新签预收快于当期确认，递延收入就像一座水位持续抬升的蓄水池。[^msft-10k-fy26] 在[《收入增长与市场预期》](https://ou-liu-red-sugar.github.io/zh/notebook/revenue-growth-expectations/)拆过的 **Snowflake**（SNOW）身上，这座蓄水池甚至能在利润表大额亏损时撑出充沛现金流：[^snow-fy26]

订阅预收“蓄水池”：MSFT 递延流转与 SNOW 对照（FY2026）

进水：新签预收

+194,184 M

年初开票、现金先落袋

未实现收入蓄水池

75,712 M

期初 67,265 → 期末升 · CF 净增现金 +9,361 M

出水：滴入利润表

−185,737 M

按月履约确认、不进现

SNOW FY2026：账面巨亏却有强正经营现金流（0 基线对照）

GAAP 净利润 **−13.3 亿美元**

递延收入新增现金 **+7.6 亿** 池子 33.5 亿

经营现金流 CFO **+12.2 亿美元** 含股权激励（SBC）加回

−16 亿 0 +16 亿

**点击切换 MSFT 与 SNOW 视图。新签快于确认时现金先于利润增长；新签滑坡时蓄水池反向抽血。数据来自两家 FY2026 10-K。**

不过读科技与软件大厂的营运资本时，不能把资产负债表余额直接塞进周转天数公式，得先翻开附注排掉四颗雷：应付账款里可能混着买服务器建数据中心的资本开支，DPO 突然拉长还可能是困境拖欠货款或由银行先代付货款、企业延后向银行清偿的供应链反向保理，财年末集中续约开票会暂时拉高表观 DSO，高增长公司按期末余额与均值算出的天数也会差出一大截（第一，**资本开支混入应付账款**：MSFT FY2026 期末应付账款 42,416 M 美元中，Note 6 披露有 **267 亿美元**（占 63%）属于尚未结算的服务器与数据中心固定资产采购，直接除以营业成本会算出失真的 145 天 DPO，剔除后经营性应付仅约 157 亿美元。第二，**财年末集中续约开票**：MSFT 企业客户习惯在 6 月末第四财季集中签单开票，同时推高应收（80,876 M 美元）与短期未实现收入（72,965 M 美元）；到了 FY2027 Q1（截至 2026-09-30），期末应收便回落至 62,084 M 美元，单季收回现金 **+17,104 M 美元**。第三，**高速增长下的期末与均值口径差**：NVDA FY2026 营收增 65.5%、Q4 单季达 68,127 M 美元，拿全年收入去除期末余额算出的 DSO（65.0 天）和 DIO（125.0 天）明显高于期初期末平均口径的 52.0 天与 92.0 天，横纵向比较前应先统一口径。第四，**警惕虚胖的 DPO**：若应付账款周转天数在营收停滞、流动性趋紧时骤然跳升，须核查附注供应链融资——US GAAP ASC 405-50 强制披露反向保理确认余额及年度期初期末滚动调节（rollforward），IFRS IAS 7（44H）亦强制披露期初期末余额、银行已代付份额、账期区间及非现金变动——与供应商账期条款，区分真正的上游议价力与把融资成本藏进采购价或拖欠货款的困境信号）。[^msft-q1fy27]

[^nvda-fy26]: NVIDIA Corporation，[FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm)（2026-02-25 提交，截至 2026-01-25），三张主表、MD&A（H20 45 亿美元准备及全年 72 亿美元存货与采购准备）与 Note 9（前三大直接客户占应收余额 25%、18%、13%）。

[^cost-fy26]: Costco Wholesale Corporation，[FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/909832/000090983226000093/cost-20260830.htm)（2026-10-07 提交，52 周截至 2026-08-30），Consolidated Statements of Income、Balance Sheets 与 Cash Flows。

[^wmt-fy26]: Walmart Inc.，[FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/104169/000010416926000055/wmt-20260131.htm)（2026-03-13 提交，截至 2026-01-31），Consolidated Statements of Income、Balance Sheets 与 Cash Flows。

[^msft-fy26]: Microsoft Corporation，[FY2026 Q4 及全财年业绩公告（EX-99.1）](https://www.sec.gov/Archives/edgar/data/789019/000119312526323632/msft-ex99_1.htm)（2026-07-29，截至 2026-06-30），Income Statements、Balance Sheets 与 Cash Flows Statements。

[^msft-10k-fy26]: Microsoft Corporation，[FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm)（2026-07-29 提交），Note 6（应付账款中含 267 亿美元固定资产资本开支采购）与 Note 12（未实现收入全年变动表）。

[^snow-fy26]: Snowflake Inc.，[FY2026 Q4 及全财年业绩公告（EX-99.1，截至 2026-01-31）](https://www.sec.gov/Archives/edgar/data/1640147/000162828026011631/fy2026q4earnings.htm)（2026-02-25 发布；对应经审计 Form 10-K 于 2026-03-20 提交），三张主表。

[^msft-q1fy27]: Microsoft Corporation，[FY2027 Q1 Form 10-Q](https://www.sec.gov/Archives/edgar/data/789019/000119312526436133/msft-20260930.htm)（截至 2026-09-30），Balance Sheets 与 Cash Flows Statements（应收由 80,876 降至 62,084、单季应收现金流入 +17,104 M 美元）。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/revenue-collections-working-capital/#nb-e02-real-10k) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/revenue-collections-working-capital.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/revenue-collections-working-capital.md)

<!-- Generated from published notebook Markdown. -->

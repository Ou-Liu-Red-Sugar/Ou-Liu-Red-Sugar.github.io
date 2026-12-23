# 分阶段折现率与不用价格 β 的风险系数 λ

NB-F03 · 价值构成、分阶段折现率与倍数反推 · 修订于 2026-11-29

教科书里的资本资产定价模型（CAPM）习惯拿过去两到五年的股价周收益率对大盘做回归，用算出来的历史 \(\beta\) 决定折现率。这套做法直接撞上两条硬伤：第一，一只股票刚经历非理性暴跌后价格波动率飙升，回归 \(\beta\) 会自动跳高并压低估值，而在泡沫顶峰缓步阴涨的拥挤标的反而算出极低 \(\beta\)，等于让**过去的价格波动篡改了基本面标尺**；第二，用单一固定折现率一刀切，忽略了近期短端利率与远期稳态利率的期限结构差异。

更严谨的贴现底座采用**分阶段折现率**，并用基本面三方印证的**相对风险系数 \(\lambda\)** 替代价格回归 \(\beta\)：

- **近端至稳态无风险曲线**：显式期锚定截止日美国国债曲线（`DTB3`、`DGS2`、`DGS10`），随后过渡至跨公司统一的稳态无风险率 \(r_{f,\text{ss}}\)，消除短端利率摆动造成的终值漂移。[^fred-dtb3]，[^fred-dgs10]
- **同路径指数隐含 ERP**：沿同一条无风险曲线，从 S&P 500 指数点位与前瞻分红回购现金流倒推市场隐含股权风险溢价 \(\text{ERP}\)（参考 Aswath Damodaran 求解口径），使个股与宽基指数共用同一把风险标尺。[^damodaran-erp]
- **分子分母口径对齐（APV 无杠杆资产成本 \(k_u\)）**：本篇三层模型折现的是**全企业无杠杆经营现金流（EV）**，随后再在下一篇扣除净债务；因此折现率必须与分子同属无杠杆口径——采用 **调整现值法（APV）**，以无杠杆经营风险系数 \(\lambda_u\) 得出全资产资本成本 \(k_{u,t} = r_{f,t} + \lambda_u \cdot \text{ERP}\) 折现三层经营 EV，而将利息税盾现值与财务困境成本单列核算（若企业未来杠杆率剧烈变化，则改用分阶段加权平均资本成本 WACC 或直接折现股权自由现金流 FCFE，避免拿含杠杆普通股成本 \(k_e\) 折现无杠杆 EV 导致错杀债务对应的经营资产；按 Hamada 关系，股权风险系数随杠杆放大为 \(\lambda_e \approx \lambda_u [1 + (1-\tau)D/E]\)）。
- **四维经营标定与债市收益率交叉校核（\(\lambda_u\)）**：债市收益率用于交叉校核，利差同时包含预期违约损失和风险补偿，不能直接作为普通股折现率的硬下限，也不直接主导 \(\lambda_u\)；实际标定由四项纯经营变量共同完成：① 收入周期弹性、② 含表外长期租约在内的真实经营杠杆、③ 现金流久期长度、④ 同业无杠杆风险锚，并结合债市利差（`DAAA`、`DBAA` 及公司债收益率）、同业隐含成本与经营杠杆三方校核。

分阶段折现率结构与相对风险系数 λ 三方印证（2026-11 截面）

1. 近端国债曲线（FRED）

- DTB3（3M 等价）：4.097%
- DGS2（2 年国债）：4.61%
- DGS10（10 年国债）：4.98%

匹配 1–3 年显式路径现金流期限

2. 稳态过渡＋同口径 ERP

- 统一稳态无风险率：4.1725%
- S&P 500 隐含 ERP：3.92%
- 指数稳态基准：8.0925%

个股稳态折现率 = 4.1725% + λ·3.92%

3. 债市收益率交叉校核

- Moody's Aaa（DAAA）：5.98%
- Moody's Baa（DBAA）：6.47%
- 利差同含预期违约损失与风险补偿，用于交叉校核

不机械套作普通股硬下限

相对风险系数 λ 的三方非回归印证

- ① 信用利差锚：对照 DAAA / DBAA 与公司长债利差
- ② 商业风险体检：固定成本杠杆、客户集中度与周期性
- ③ 同业基本面对照：剥离资本结构差异后的资产端风险

主线标定示例

**AMZN：λ = 0.96（稳态折现率约 7.94%）**

依据：5,780 亿云积压＋零售必需消费韧性；存续票据 5.5%–6.5%

**CAT（制造端）：λ = 1.00（稳态折现率约 8.09%）**

依据：长债利差 同期限美债收益率 + 47 bp 极稳，但资本品需求具宏观周期弹性

**点击切换折现率结构与 λ 校核。对无发债的净现金成长股或发行 0%–1% 低息可转债（内嵌转股期权压低票息）的公司，可对照同业直债曲线（DAAA／DBAA 或高收益债）叠加四维经营特征标定。**

设置 \(\lambda\) 时还需守住**风险不重复惩罚**的边界：既然公司特有的合同流失、扩产超支或地缘管制已经在前一篇的多条承压路径与显式余量里扣减了分子现金流，分母上的 \(\lambda\) 就只度量无法靠组合分散消除的宏观周期与经营杠杆敏感度，不能把同一件坏事在分子和分母里各砍一刀（至于 `DTB3` 短债报价的口径转换，沿用 \(365 \cdot d_r / (360 - 91 \cdot d_r)\) 将 4.00% 银行贴现率折算为 4.097% 票息等价收益率，与 365 天计息的 `DGS2`、`DGS10` 及 `DAAA`、`DBAA` 保持严密同口径）。[^fred-dtb3]

互动推演：折现率、增量 ROIIC 与三层价值

拖动参数观察 EV/NOPAT 与终值现值占比

近端无风险 r_f4.5%

经营风险 λ_u0.85

增量 ROIIC30%

优势期增速 g14%

竞争优势持续年限 T_c8 年

资本成本 k_u **7.83%**

再投资率 b **47%**

EV/NOPAT **25.7×**

*存量底座 44%*
      *优势再投 43%*
      *13%*

存量底座 优势再投 稳态超额

基期 10 元 EV **292.7 元**

终值现值占 EV **81%**

稳态 g / ROIIC **2.5% / 12%**

增量 ROIIC 跑赢 k_u +22.2 pp：优势再投贡献 43% EV（稳态超额 13%），隐含 25.7×；终值现值占 EV 81%，对利率与 λ_u 敏感。

**基期 NOPAT = 10 元、ERP 3.92%，按存量底座、优势期再投资与稳态超额（ROIIC 12%）拆三层；切至“早期高成长”可见 b > 100%、当期 FCF 为负仍创造正价值。**

[^fred-dtb3]: Federal Reserve Bank of St. Louis FRED，[3-Month Treasury Bill Secondary Market Rate（DTB3）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31)（2026-10-29 贴现率 4.00%，票息等价折算 4.097%）及 [2-Year Treasury Yield（DGS2，4.61%）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS2&cosd=2007-01-01&coed=2026-10-31)。

[^fred-dgs10]: Federal Reserve Bank of St. Louis FRED，[10-Year Treasury Yield（DGS10，4.98%）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS10&cosd=2007-01-01&coed=2026-10-31)，及同期 Moody's [Aaa 企业债（DAAA，5.98%）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DAAA&cosd=2007-01-01&coed=2026-10-31)与 [Baa 企业债（DBAA，6.47%）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DBAA&cosd=2007-01-01&coed=2026-10-31)收益率。

[^damodaran-erp]: Aswath Damodaran，[Implied Equity Risk Premium（November 2026）](https://pages.stern.nyu.edu/~adamodar/pc/implprem/ERPNov26.xlsx)，NYU Stern，S&P 500 指数隐含股权风险溢价（约 3.92%）求解表。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/value-composition-staged-discount-multiples/#nb-f03-staged-discount) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/value-composition-staged-discount-multiples.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/value-composition-staged-discount-multiples.md)

<!-- Generated from published notebook Markdown. -->

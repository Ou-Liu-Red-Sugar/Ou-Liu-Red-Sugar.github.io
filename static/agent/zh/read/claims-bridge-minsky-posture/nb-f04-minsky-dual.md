# 双口径 Minsky 姿态：OCF vs. 扣除 CapEx

NB-F04 · 索取权桥接、Minsky 融资姿态与普通股所得 · 修订于 2026-11-29

清算口径只是一张静态快照；大额扩产周期里，外部融资窗口决定公司能否把资产建出来。在卷四[《债务、融资与现金低谷》](https://ou-liu-red-sugar.github.io/zh/notebook/debt-financing-cash-troughs/)引入的 Minsky 三分法之上，先看一则已完全闭环的真实反例：**WeWork Inc.**（WE）在 FY2022 Form 10-K 账面背负 **16,496 M 美元**经营租赁负债、附注未折现未来最低租约更高达 **279 亿美元**，长租短收的刚性失血叠加外部融资窗口关闭，直接引爆 2023 年 11 月 Chapter 11 破产重组。[^we-10k-22]

要把这套教训量化成不误杀也不漏杀的检验工具，必须拆成**两把分工明确的标尺**（设硬性到期本息与租赁付款 \(\text{Due}_{12\text{M}} = \text{Interest} + \text{Principal}_{12\text{M}} + \text{LeaseDue}_{12\text{M}}\)）：[^minsky-1992]

- **标尺一 · 维持性刚性覆盖（防误杀可裁量扩产）**：用“经常性经营现金流 − 维持性资本开支 − 不可撤销租约及照付不议采购”除以 \(\text{Due}_{12\text{M}}\)。这一口径区分了“主动踩油门扩建短周期服务器”（如 AMZN 资本开支中近半为 4–6 年服务器，债市收紧时可主动刹车，不应机械归为被动失血）与“停扩后依然关不掉的刚性租金与本息”。
- **标尺二 · 全口径扩张资金缺口与 36 个月债墙（防漏杀表外租赁与子弹债）**：在现金流资本开支之外，同步纳入 US GAAP（ASC 842）下**不进现金流量表投资项的非现金融资租赁新增**（堵住 MSFT 表内 885.2 亿租赁与逾 3,200 亿未起租承诺在传统 Cash FCF 指标里显得过度轻松的盲区），并把视野从 12 个月拉长至 **13–36 个月集中到期的子弹债墙**、供应链反向保理（ASU 2022-04）及银行维护性财务契约提前触发风险。
- **适用边界红线**：银行（如 2023 年因长债久期错配遭挤兑的 Silicon Valley Bank）、保险公司与房地产信托（REITs）的债务与保单本身即其经营原材料，**禁止套用工业企业的 EV 净债务桥与 Minsky 覆盖倍数**，须改用监管资本充足率、资产负债久期缺口与法定偿付能力框架。

回到下文对 2026 Q3 AI 算力链的实证演示（沿用近四季利息 \(\text{Interest}\) 与 12 个月到期本金 \(\text{Principal}_{12\text{M}}\) 构成的基线口径 \(\text{Due} = \text{Interest} + \text{Principal}_{12\text{M}}\)）：

- **对冲姿态**（Hedge）：现金流足以覆盖全部利息与 12 个月到期本金，即 \(\text{Cash Flow} \ge \text{Interest} + \text{Principal}_{12\text{M}}\)。
- **投机姿态**（Speculative）：现金流够付利息，但不够还到期本金，必须借新还旧，即 \(\text{Interest} \le \text{Cash Flow} < \text{Interest} + \text{Principal}_{12\text{M}}\)。
- **庞氏姿态**（Ponzi）：现金流连当期利息都付不起，必须靠新增外部债务或增发填补利息与扩张缺口，即 \(\text{Cash Flow} < \text{Interest}\)。

AI 基建周期里的 Minsky 融资覆盖发散条形图（2026-11 截面）

← 扣 CapEx 存在现金缺口 0× 实线 · 1× 对冲虚线 内生盈余覆盖本息 →

MSFT **+7.87×** 不含非现金租约

GOOGL **+3.12×** 纯对冲区

META **+1.28×** 贴近 1× 边缘

CRWV **−1.75×** OCF 0.89× 刚性

ORCL **−2.26×** 高举债扩产

AMZN **−4.01×** 含可裁量短周期服务器 CapEx

0× 1× 对冲线

上游瓶颈卖方（表内极厚对冲，须盯表外担保）

NVDA 扣 CapEx 覆盖 **86.81×（截断示图）**

AVGO 扣 CapEx 覆盖 **7.34×（附 430 亿 SPV 兜底）**

专属金融子公司剥离（CAT 示范）

制造业主体：净债极低 · 走工业 EV 桥

Cat Financial：345.5 亿债配金融应收 · 单独估值

**以 0× 与 1× 对冲线为界横向发散：读负值时务必区分“停扩仍关不掉的刚性失血”（如 CRWV）与“可随时调降的短周期服务器扩张”（如 AMZN），读正值时则需叠加附注非现金租赁新增。**

单看经营现金流（OCF）容易产生虚假安全感，因为重资本周期里的扩产支出无法一夜归零。并列测算 OCF 与扣除资本开支（OCF − CapEx）两套口径后，分化立现：Microsoft（MSFT）、Meta Platforms（META）与芯片卖方 NVDA、AVGO 双口径均稳居对冲区；Intel（INTC）计入 10.4 亿美元资本化利息后扣 CapEx 覆盖率降至 0.62 倍的投机区；AMZN、Oracle（ORCL）与 CoreWeave（CRWV）在全额扩产口径下均出现现金缺口。这里必须加一道**净现金跑道与支出刹车门禁**，防止误杀健康高成长股：对账上握有 24–36 个月以上非受限净现金、单位经济为正且以可裁量短周期投入（研发、获客或 4–6 年服务器）为主的成长企业，即使当期 `OCF − CapEx < 利息`，遇债市收紧也可主动减速止血（如投资级且 OCF 覆盖 14.4 倍的 AMZN）；真正落入庞氏融资脆弱区的，是像 WE 或 CRWV（0.89 倍 OCF 覆盖、约 15% 无担保债收益率）那样无净现金缓冲且停扩后仍被刚性债墙与不可撤销长租锁死的借款人。

实务核表还需排掉三处口径假象：ORCL 近四季 469.4 亿美元 OCF 内含 160.0 亿美元客户押金流入，CRWV 二季报合并追索与非追索口径后的一年内到期债务实为 75.13 亿美元（高于主表简项 61.80 亿美元）[^orcl-10q-q1fy27]，[^crwv-10q-26q2]，而工业企业的金融子公司短债更需提前剥离（例如 CAT 合并报表 130.35 亿美元一年内到期债务中，有 129.99 亿美元属于 Cat Financial 滚动短债，资产端对应着 110.51 亿美元一年到期融资应收款与 157.74 亿美元投资回款；改按制造端 MP&E 自身的 5.25 亿美元利息与 0.36 亿美元到期本金核算，覆盖率即从合并层面的 1.26 倍还原为 23.59 倍强对冲）。[^cat-10q-26q3]

[^we-10k-22]: WeWork Inc.，[FY2022 Form 10-K（截至 2022-12-31）](https://www.sec.gov/Archives/edgar/data/1813756/000181375623000016/we-20221231.htm)，2023-03-29 提交，合并资产负债表经营租赁负债 16,496 M 美元、附注未折现最低租赁承诺 279 亿美元，以及 2023 年 11 月 Chapter 11 破产重组。

[^minsky-1992]: Hyman P. Minsky，[The Financial Instability Hypothesis（Working Paper No. 74）](https://www.levyinstitute.org/pubs/wp74.pdf)，Jerome Levy Economics Institute，1992 年 5 月。

[^orcl-10q-q1fy27]: Oracle Corporation，[FY2027 第一季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm)，2026-09-11 提交（截至 2026-08-31），客户存款现金流、CapEx 与未起租数据中心租约。

[^crwv-10q-26q2]: CoreWeave, Inc.，[2026 年第二季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm)，2026-08-12 提交（截至 2026-06-30），追索与非追索短期到期债务拆分、总债务与未起租租约。

[^cat-10q-26q3]: Caterpillar Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)，2026-11-04 提交（截至 2026-09-30），MP&E 与 Cat Financial 补充合并表、合同负债、质保准备、担保上限及回购授权。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/#nb-f04-minsky-dual) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/claims-bridge-minsky-posture.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/claims-bridge-minsky-posture.md)

<!-- Generated from published notebook Markdown. -->

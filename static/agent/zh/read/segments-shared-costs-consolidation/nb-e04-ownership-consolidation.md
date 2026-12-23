# 控股合并、少数股东权益与权益法

NB-E04 · 分部、共同成本与合并 · 修订于 2026-12-08

现实里的大公司很少只拥有 100% 全资子公司，账上常常同时挂着持股 5%、18%、28% 乃至 60% 的外部企业。这些公司怎么装进母公司的三张表，取决于母公司对它们有没有**控制权**或**重大影响**。先看下面这三档最常见的并账路径：

持股边界与三表并账路径：控制权决定怎么进表

资产负债表

**100% 全额并表**  · 总权益单列少数股东 NCI

利润表

**全额进营业利润**  · 底端扣 NCI 得归母净利

现金流量表

**100% 并入 CFO/CapEx**  · 向少数股东派息入融资

实例：KO 扣 NCI 30 M · GOOGL Waymo NCI 34 亿（ASC 810）

资产负债表

**收入债务不并表**  · 资产端单挂权益法投资

利润表

**营业利润下单行**  · 按持股比例认联营净利

现金流量表

**只认实收分红**  · 未收现差额从 CFO 扣回

实例：KO 联营 2,031 M vs 分红 993 M（ASC 323）

资产负债表

**完全不并表**  · 记金融投资／非上市股权

利润表

**重估进营业外**  · 市价或同轮融资涨跌入账

现金流量表

**账面重估零现金**  · 仅收息或出售变现入账

实例：GOOGL FY25 股权公允重估 +24,080 M（ASC 321）

**点击切换三类持股并账路径（ASC 810 / 323 / 321）。估值核对时，控股留意企业价值（EV）加回少数股东权益（NCI），权益法留意分红转化率，财务投资须剥离重估波动。**

先看最上档的**控股合并**。按常理猜，占一家子公司 60% 股份，似乎该按 60% 拼进收入、利润和债务；会计准则却不按比例切蛋糕。只要母公司握有控制权、能决定整家子公司怎么花钱和运营，准则就要求把子公司 **100%** 的收入、利润、现金和债务全部并进来，再在利润表最底端和净资产里，把外方合伙人的 40% 单独划出，记成**少数股东权益**（Noncontrolling Interests，简称 NCI）。理顺这一层，估值里一个常见的口径错配就一目了然：算每股收益（EPS）时，我们只能拿扣完 NCI 的**归母净利润**除以总股本；可算 EV / EBITDA 时，分母装的是子公司 100% 的盈利，市值却只买下我们手里的 60%，如果不把分子里的企业价值（EV）加上 NCI，就等于拿 60% 的标价去除 100% 的盈利，会把控股子公司众多的公司误算得格外便宜（KO FY2025 合并净利润 13,137 M 美元，底端扣减少数股东损益 30 M 美元得归母净利润 13,107 M 美元；期末总权益 34,275 M 美元中，2,106 M 美元归属少数股东、32,169 M 美元归属 KO 股东。GOOGL 控股并表的 Waymo 等实体在 2025 年底形成 34 亿美元 NCI，其中 8.41 亿美元为可赎回少数股东权益）。[^ko-10k]，[^googl-10k]

往下走一档，拿不到控制权、却靠董事会席位或深度协议具备**重大影响**（常见 20%–50%）时，就改走**权益法**。KO 在全球参股的独立装瓶商一年合起来做着 1,028 亿美元营收、背着 643 亿美元债务，全都不进 KO 的合并表，KO 只在营业利润下方按持股比例认一行**权益法投资收益**。读这一行最怕把纸面利润当成真金白银：KO 当年认了 20.3 亿美元收益，装瓶商却把一半多利润留着自己扩产，打回 KO 账户的分红只有 9.9 亿美元，没进银行卡的 10.4 亿美元得在经营现金流里扣回去。遇上体量庞大的战略联营公司，这一行还会剧烈甩动净利润——例如 **Microsoft**（MSFT）对 OpenAI 的权益法损益，两年间就从 −48 亿美元税前亏损翻成了 +65 亿美元净收益（KO 2025 年底持有 Coca-Cola Europacific Partners（CCEP）18%、Monster 21%、AC Bebidas 20%、Coca-Cola FEMSA 28%、Coca-Cola HBC 22% 与 Coca-Cola Bottlers Japan 24% 等联营股权，这些联营体全年合计净营收 102,800 M 美元、总负债 64,339 M 美元，KO 资产端仅挂 20,235 M 美元权益法投资，当年确认收益 2,031 M 美元、实收分红 993 M 美元，CFO 扣回未收现差额 1,038 M 美元；MSFT FY2026 因 OpenAI 资本重组稀释确认 65 亿美元税前权益法净收益，增厚净利润 50 亿美元、稀释 EPS 0.67 美元，而 FY2025 同口径为 −48 亿美元税前净亏损；此外，2027-01-01 生效的 IFRS 18／HKFRS 18 将统一把联营与合营企业的权益法损益划入营业利润下方的“投资”类别）。[^ko-10k]，[^msft-10k]

再往下到持股低于 20% 且没有重大影响的**财务投资**，前面 GOOGL 合并桥里的反常一幕也就解开了。这类投资既不并表，也不分享对方经营盈利，改按期末**公允价值**重估，涨跌直接记入营业利润下方的其他收益——二级市场股票随股价浮动，没有公开报价的非上市初创公司，则常在对方新一轮融资时按最新估值重算。GOOGL 2025 年手握 641 亿美元非上市股权，几家被投公司高估值融资就触发了 240.8 亿美元账面浮盈，直接把净利润推到了营业利润上方。这笔浮盈没有给银行账户带来一分经营现金，看搜索和云的真实盈利时，顺手剥离出去就行（无公开报价的非上市股权常采用成本减减值并随可观察同轮融资价格重估的替代法，即 measurement alternative；GOOGL 2025 年底按该替代法计量的非上市股权账面价值达 641 亿美元，其中 456 亿美元当年触发重估，全年在营业外其他收益录得 24,080 M 美元股权证券净收益，较 2024 年的 3,714 M 美元大增，将合并净利润推升至 132,170 M 美元，高于营业利润 129,039 M 美元；跨区对照时，US GAAP ASC 321 将股权公允变动计入净利润，IFRS 9／HKFRS 9／中国 CAS 22 则允许对非交易性权益投资做出不可撤销指定，将重估变动计入其他综合收益（FVOCI）而绕过净利润，且日后处置时累计公允变动亦不得重分类转回净利润，仅在权益内结转留存收益）。[^googl-10k]

最后补一条实务边界：20% 和 50% 只是方便判断的经验线，会计归类最终盯的是控制权与重大影响的实质。比如 KO 对 **Coca-Cola Europacific Partners**（CCEP）的持股只有 18%，没过 20% 这道线，但靠着董事会席位和装瓶体系协议实实在在握有重大影响，依然按权益法核算；反过来，只要一家公司满足**可变利益实体**（Variable Interest Entity，简称 VIE）的主要受益人条件——能主导对方最核心的经营决策并承担主要损益——哪怕投票权不到 50%，也得纳入全额控股合并（国际准则 IFRS 10 与中国大陆 CAS 33 未单设美式 VIE 轨道，统一适用“权力、可变回报及运用权力影响回报的能力”三要素控制模型。此外，母公司与权益法联营公司之间的内部交易同样须按持股比例抵销未实现利润——KO FY2025 附注 6 披露向权益法联营装瓶商净销售额达 19,044 M 美元，相关内部未实现利润已按比例剔除）。[^ko-10k]

分部怎么切、内部交易和总部开销怎么扣、不同持股比例怎样进表，把这些账一层层核清楚之后，摆在我们面前的才是真正属于母公司股东的盈利和现金底座。不过利润表上算得再干净，债务本息和刚性付款仍挂在集团层面、按日历准点扣款；下一篇[《债务、融资与现金低谷》](https://ou-liu-red-sugar.github.io/zh/notebook/debt-financing-cash-troughs/)接着看，当经营现金流碰上周期低谷或回款推迟，资产负债表上的到期结构和融资渠道能不能扛过去。

[^ko-10k]: The Coca-Cola Company，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm)，2026-02-20 提交 SEC，Item 1（2025-01-01 撤销 Global Ventures 分部）、Consolidated Statements of Income / Balance Sheets / Cash Flows、Note 6（Equity Method Investments）与 Note 20（Operating Segments）。

[^googl-10k]: Alphabet Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm)，2026-02-05 提交 SEC，Consolidated Statements of Income、Note 3（Non-marketable Equity Securities）、Note 7（Other Income (Expense), Net）、Note 10（Waymo / Noncontrolling Interests）与 Note 15（Information about Segments and Geographic Areas）。

[^msft-10k]: Microsoft Corporation，[FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm)，2026-07-29 提交 SEC，Item 7 Summary Results of Operations 与 Other Income (Expense), Net（OpenAI 权益法投资 FY2026 稀释净收益 65 亿美元、FY2025 净亏损 −48 亿美元）。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/segments-shared-costs-consolidation/#nb-e04-ownership-consolidation) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/segments-shared-costs-consolidation.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/segments-shared-costs-consolidation.md)

<!-- Generated from published notebook Markdown. -->

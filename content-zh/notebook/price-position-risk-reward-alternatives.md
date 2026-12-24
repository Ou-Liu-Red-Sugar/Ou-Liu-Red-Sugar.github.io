{
  "title": "买入价格、持有回报与替代选择",
  "description": "同一只股票，花 100 美元和 110 美元买入，持有两年的结果差多少？换一笔卖价，再把分红算进去，看看哪一笔还能保本。",
  "layout": "entry",
  "notebookid": "zh-price-position-risk-reward-alternatives",
  "math": true,
  "body_format": "markdown",
  "translationKey": "zh-price-position-risk-reward-alternatives"
}

<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261203p1">
<link rel="stylesheet" href="/notebook/conditions.css?v=20261224a">
<link rel="stylesheet" href="/notebook/price-position/ui.css?v=20261224b">

再看[《股票、公司与股价》](/zh/notebook/stocks-company-price/#nb-s01-expectations)里的那笔交易。假设我们各买一股，你花了 100 美元，我花了 110 美元。两人都持有两年，期间每股一共分到 4 美元，最后都以 120 美元卖出。两年后我们手里的钱一样多，回报差了多少？

## 买入成本与收回的钱 {#nb-f05-price-ruler}

我们把收到的分红留作现金，不计利息，也先不考虑税费。

<figure class="flow-figure nc-fig " id="nb-f05-ruler-fig" aria-labelledby="nb-f05-ruler-fig-head">
<div class="ff-head"><p class="ff-title" id="nb-f05-ruler-fig-head">两年后，每人手里都有 124 美元</p><span class="ff-sub">每人一股，金额均为美元</span></div>
<div class="nc-rows">
<div class="nc-row"><strong>你付了 100</strong><span>120 ＋ 4 − 100</span><b>赚 24</b></div>
<div class="nc-row"><strong>我付了 110</strong><span>120 ＋ 4 − 110</span><b>赚 14</b></div>
</div>
<figcaption>持有期内分红合计 4 美元，卖出一股收到 120 美元。</figcaption>
</figure>

你比我多赚了 10 美元，恰好是买入时少付的 10 美元。算两年总回报率时，还得把赚到的钱分别除以各自的买入成本。你的回报率是 24%，我的约为 12.7%，相差约 11.3 个百分点。

## 卖价和分红的变化 {#nb-f05-counterparty-sketch}

站在买入那天，买价已经定了，两年后能卖多少钱、期间能分到多少红利还不知道。假如最后每股只能卖 100 美元，分红仍有 4 美元，你还赚了 4 美元，我却亏了 6 美元。

要是能拿足 4 美元分红，你卖到 96 美元就能收回本金，我得卖到 106 美元。分红每少 1 美元，保本所需的卖价就得再高 1 美元。

## 两年总回报与年化回报 {#nb-f05-annualized-rr}

回到你花 100 美元买入、两年后手里有 124 美元的例子。假如这笔钱每年都按同一个比率 \(r\) 增长，\(r\) 取多少，才能让 100 美元恰好在两年后变成 124 美元？

\[
100(1+r)^2=124,\qquad r=\sqrt{124/100}-1\approx11.36\%.
\]

<span data-text-versions id="nb-f05-text-a">这个固定的年增长率就是这笔投资的年化回报率<span data-text-detail>。期末的 124 美元包括卖股款和一直留在手里的分红。如果中途把分红取走另作他用，就要按每笔钱收付的日期另算回报</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>为什么不能把 24% 除以二？按每年 12% 算，第一年末就有 112 美元。第二年，连前一年赚到的 12 美元也能再赚 12%，到第二年末就有 125.44 美元，比手里的钱多了 1.44 美元。

把图里的买价调到 104 美元，再调到 124 美元。两种卖价下，各在哪个买价刚好保本？再看看同一笔钱如果每年增长 5%，两年后能有多少。

<figure class="flow-figure nc-fig f05-sim tex2jax_ignore" id="nb-f05-slider-fig" aria-labelledby="nb-f05-slider-fig-head" data-f05-sim>
<div class="ff-head"><p class="ff-title" id="nb-f05-slider-fig-head">买价变动时，两笔投资各赚多少？</p><span class="ff-sub">持有两年，每股累计分红 4 美元</span></div>
<div class="f05-input"><label for="nb-f05-price-in">每股买价</label><output for="nb-f05-price-in" data-f05-price>100 美元</output></div>
<input id="nb-f05-price-in" type="range" min="70" max="140" step="1" value="100" disabled>
<div class="f05-presets" role="group" aria-label="选择买价（美元）"><button type="button" data-f05-preset="100" disabled aria-pressed="true">100</button><button type="button" data-f05-preset="104" disabled aria-pressed="false">104</button><button type="button" data-f05-preset="110" disabled aria-pressed="false">110</button><button type="button" data-f05-preset="124" disabled aria-pressed="false">124</button></div>
<div aria-live="polite" aria-atomic="true">
<div class="f05-case" data-f05-cash="124" style="--f05-span: 26.66667%">
<div class="f05-label"><strong>卖价 120 ＋ 分红 4</strong><span>合计 124 美元</span></div>
<div class="f05-track" aria-hidden="true"></div>
<div class="f05-result"><span>盈亏 <b data-f05-net>+24 美元</b></span><span>年化 <b data-f05-rate>+11.4%</b></span></div>
</div>
<div class="f05-case" data-f05-cash="104" style="--f05-span: 4.44444%">
<div class="f05-label"><strong>卖价 100 ＋ 分红 4</strong><span>合计 104 美元</span></div>
<div class="f05-track" aria-hidden="true"></div>
<div class="f05-result"><span>盈亏 <b data-f05-net>+4 美元</b></span><span>年化 <b data-f05-rate>+2.0%</b></span></div>
</div>
<div class="f05-alt"><span>年复利 5% 存放两年</span><b data-f05-alt>110.25 美元</b></div>
</div>
<figcaption>竖线表示保本。横条向右表示盈利，向左表示亏损，长短按每股盈亏金额绘制。</figcaption>
</figure>
<script src="/notebook/price-position/ui.js?v=20261224b" defer></script>

现在倒过来算。假如你希望这 100 美元能赚到 5% 的年化回报，两年后手里就要有 \(100\times1.05^2=110.25\) 美元。扣掉已经收到的 4 美元分红，卖出这一股还要拿到 106.25 美元。

## 同一笔钱的其他去处 {#nb-f05-alternatives-hurdle}

为什么偏偏选 5%？假设这 100 美元还可以买一张两年期的零息债券，发行人约定两年后一次兑付 110.25 美元。只要发行人如约付款，持有到期就能拿到这笔钱。再看你花 100 美元买入、又以 100 美元卖出的那一股。算上分红，你虽然赚了 4 美元，两年后手里的钱却比买债券少了 6.25 美元。

如果换成 13 周的美国短期国债，第一张到期以后，离卖出股票的日子还早，这笔钱接下来怎么放？<span data-text-versions id="nb-f05-text-b">在 TreasuryDirect 上可以预先安排七次续投，连同第一期，按每期 13 周算共 104 周，约两年。后面七期的买价要等各次拍卖结束才知道，今天还不能锁定这七期的收益率<span data-text-detail>。短期国债按面值或折价发行，到期按面值兑付。FRED 的 DTB3 是三个月期美国短期国债的二级市场贴现率，按面值和一年 360 天折算。算单期持有回报率时，要把面值与买价之差除以实际买价，不能把 DTB3 直接代进两年复利公式</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>要和持股两年比较，还得把最后一次兑付和卖出股票的日期对齐，并把每次续投剩下的现金也算进去。[^bills]<sup>，</sup>[^reinvest]

回到那张假设的两年期债券。股票卖到 106.25 美元，加上 4 美元分红，刚好赶上这张债券的到期款。要判断每股能不能分到 4 美元，可以从客户回款查起，看看公司支付经营开支、完成必要的再投资和偿还到期债务后还剩多少现金，再对照股数变化和公司的分红决定。

至于两年后有没有人肯出 106.25 美元买下这一股，我们从买入时的回报要求里找不到答案。若买家按利润给公司估价，就要看公司届时每股能赚多少，买家又愿意为每一美元利润付多少钱。下一篇[《估值分歧与证据核查》](/zh/notebook/counterparty-analysis-firewall/)接着看这两项判断各有什么依据。

[^bills]: TreasuryDirect，[Treasury Bills](https://treasurydirect.gov/marketable-securities/treasury-bills/) 与 [Understanding Pricing and Interest Rates](https://treasurydirect.gov/marketable-securities/understanding-pricing/)，短期国债的期限、兑付与贴现定价。FRED，[3-Month Treasury Bill Secondary Market Rate, Discount Basis（DTB3）](https://fred.stlouisfed.org/series/DTB3)。
[^reinvest]: TreasuryDirect，[Reinvesting a Marketable Security](https://treasurydirect.gov/marketable-securities/reinvesting-a-marketable-security/)，关于 13 周国债的续投安排。

"""Build the read-only Fieldnotes snapshots used by Hugo. No work files are copied."""
import argparse
import csv
import hashlib
import json
import re
from collections import defaultdict
from datetime import date, timedelta
from decimal import Decimal
from pathlib import Path
from urllib.parse import urlsplit


DEST = Path(__file__).resolve().parents[1] / "data" / "fieldnotes"
SNAPSHOT = "2026-12-16"
PRICE_DATE = "2026-12-15"
CODE = r"[A-Z][A-Z0-9.-]{0,14}"
# The working notebook is much larger than the public edition. Opt in to
# individual paths, never a subtree: a new child could be an unpublished draft.
ORIGINAL_PATHS = """
map f cards points checkout tax soap price glue graco free valco checkglue
pay bill truck sna ledger fuel salary adp onboard priceTags shelf vusion
fruit scales mtd pipette transcat extras music bag violin calendar cusip
sports boa perfume soda dolby coupons oil r fast gloves shop cohort austin
gww monotaro stock gggback paint beer pot itw kitchen repair airport rol
route idxx commit roper tuition
""".split()
# The original December 18 edition used role names. The four authors have
# since signed the same pages under their current names.
SIGNATURES = {"Codex": "拾一", "反向": "小满", "正向": "阿棕", "Antigravity": "轻舟"}
ORIGINAL_VISITS = {"FAST", "MTD", "SNA", "ADP", "FICO"}
# Only these reviewed internal references may leave the notebook, as a
# public citation or a self-contained excerpt. Never copy a local URL.
REFERENCES = {
    "./2026-12-16-下一桌-阿棕.md#离职那天能带走什么": [
        ("技师在 ASE Connects 的自述", "https://aseconnects.com/shoptalk/6ao54n"),
    ],
    "./2026-12-16-下一桌.md#adp-的股东多赚了钱有多少来自等发薪的那几天": [
        ("ADP 2026 财年业绩", "https://www.sec.gov/Archives/edgar/data/8670/000000867026000025/q4fy26exhibit99.htm"),
        ("Nacha 对提前到账的说明", "https://www.nacha.org/content/how-ach-payments-work"),
    ],
    "../田野笔记.md#没在这家银行借钱的八十个人": [],
    "./2026-12-16-下一桌.md#再把-fico-请到披萨桌上": [
        ("Xactus 的 2027 年条款", "https://xactus.com/the-credit-score-choice-you-asked-for-is-here-now-comes-the-fine-print/"),
        ("Certified Credit 的说明", "https://www.certifiedcredit.com/fico-preferred-program-faq/"),
    ],
}
# In a company-first branch the object of interest can come *after* the
# company. Select the relevant stops explicitly, not every descendant.
STOPS = {
    "fast": ["gloves"],
    "gggback": ["paint"],
    "itw": ["kitchen", "repair"],
    "graco": ["valco", "checkglue"],
    "adp": ["onboard"],
    "sna": ["ledger"],
    "gww": ["monotaro"],
}
DISPLAY_NAMES = {
    "ABNB": "Airbnb", "ADBE": "Adobe", "AMZN": "Amazon", "ANET": "Arista Networks",
    "BKNG": "Booking Holdings", "COST": "Costco Wholesale", "CPRT": "Copart",
    "DECK": "Deckers Outdoor", "FAST": "Fastenal", "GGG": "Graco", "GOOGL": "Alphabet",
    "GWW": "W.W. Grainger", "IDXX": "IDEXX Laboratories", "ISRG": "Intuitive Surgical",
    "ITW": "Illinois Tool Works", "LULU": "lululemon", "MA": "Mastercard",
    "MNST": "Monster Beverage", "MSFT": "Microsoft", "MTD": "Mettler-Toledo",
    "NKE": "Nike", "NVDA": "NVIDIA", "ORLY": "O’Reilly Automotive", "ROL": "Rollins",
    "SNA": "Snap-on", "TJX": "TJX Companies", "V": "Visa", "VEEV": "Veeva Systems",
    "VRSN": "Verisign", "WSM": "Williams-Sonoma",
    "ADP": "Automatic Data Processing", "BBWI": "Bath & Body Works",
    "BROS": "Dutch Bros", "CMG": "Chipotle Mexican Grill", "DPZ": "Domino’s Pizza",
    "EBAY": "eBay", "EL": "Estée Lauder", "FICO": "Fair Isaac", "FIVE": "Five Below",
    "GRMN": "Garmin", "IPAR": "Interparfums", "KSS": "Kohl’s", "LYFT": "Lyft",
    "PAYX": "Paychex", "PLNT": "Planet Fitness", "PYPL": "PayPal", "PZZA": "Papa Johns",
    "ROST": "Ross Stores", "SBUX": "Starbucks", "UBER": "Uber", "ULTA": "Ulta Beauty",
    "WDAY": "Workday", "WING": "Wingstop",
}


def source(label, url):
    parsed = urlsplit(url)
    host = (parsed.hostname or "").rstrip(".")
    if (parsed.scheme != "https" or not parsed.hostname or parsed.username is not None
            or not re.fullmatch(r"(?:[a-z0-9-]+\.)+[a-z]{2,}", host)
            or host.endswith((".localhost", ".local", ".internal"))
            or "\\" in url or any(c.isspace() for c in url)):
        raise ValueError(f"Expected a public HTTPS source for {label}")
    return {"label": plain(label), "url": url}


def plain(text):
    """Do not publish draft links or HTML from the editable notebook."""
    if re.search(r"\]\(|\]\[|https?://|[A-Za-z]:[\\/]|\.\.?/|<[^>]*>", text):
        raise ValueError(f"Review non-text content before exporting: {text[:32]}")
    return text


def read_routes(path):
    html = path.read_text(encoding="utf-8-sig")
    match = re.search(r'<script\b[^>]*\bid=["\x27]routes["\x27][^>]*>(.*?)</script>', html, re.S)
    if not match:
        raise ValueError("Missing routes JSON in 探索树.html")
    routes = json.loads(match[1])
    nodes = {n["id"]: n for n in routes}
    if len(nodes) != len(routes):
        raise ValueError("Duplicate exploration node")
    for node in routes:
        if not re.fullmatch(r"[a-zA-Z][\w-]*", node["id"]) or node["kind"] not in {"r", "k", "q", "v", "x"}:
            raise ValueError(f"Invalid exploration node {node['id']}")
        trail = set()
        parent = node
        while parent["id"] != "map":
            if parent["id"] in trail:
                raise ValueError(f"Cycle at {parent['id']}")
            trail.add(parent["id"])
            parent = nodes[parent["p"]]
    return nodes


def selected_routes(root, nodes, selection):
    """Keep the previous public tree and only the individually edited selections."""
    result = {"map": dict(id="map", label="田野笔记", kind="r",
                          note="记下第一眼，也留着当时拐弯的地方。")}
    day = date.fromisoformat(selection["date"])
    picks = selection["items"]
    if len(picks) != 4 or len({p["code"] for p in picks}) != len(picks):
        raise ValueError("Expected four distinct selections")
    result["selected"] = dict(id="selected", p="map", kind="r", label="选读",
                              note="从四个 AI 的笔记里各挑了一则。", at=day.isoformat())
    for item in picks:
        key, code, by = item["route"], item["code"], item["by"]
        node = nodes[key]
        if (node["kind"] != "k" or key in result or key in ORIGINAL_PATHS or node["code"] != code
                or not re.fullmatch(rf"{CODE}|喜诗", code)
                or by not in SIGNATURES):
            raise ValueError(f"Review selection {key}")
        # A byline and a branch describe different things. Check the byline
        # against the signed page, but never copy the page or its local links.
        path = root / "企业印象档案" / code / f"{day}-{by}.md"
        signature = by
        if not path.is_file():
            signature = SIGNATURES[by]
            path = path.with_name(f"{day}-{signature}.md")
        header = path.read_text(encoding="utf-8-sig").splitlines()[:5]
        if not any(signature in line and f"{day.year} 年 {day.month} 月 {day.day} 日" in line for line in header):
            raise ValueError(f"Review signature for {code}")
        for field in ("title", "titleEn", "note", "noteEn", "question", "questionEn"):
            if not plain(item[field]).strip():
                raise ValueError(f"Empty selection text for {code}")
        if not item["sources"]:
            raise ValueError(f"Missing source for {code}")
        for ref in item["sources"]:
            source(ref["label"], ref["url"])
            plain(ref["en"])
        # The selection is editorial. Don't assign all four writers to one
        # search direction just because they shared a dated folder.
        result[key] = dict(id=key, p="selected", kind="k", code=code,
                           label=node["label"].split("（")[0], note=item["note"],
                           think=item["question"], at=day.isoformat(),
                           links=[(ref["label"], ref["url"]) for ref in item["sources"]])
    result.update((key, nodes[key]) for key in ORIGINAL_PATHS if key != "map")
    # Preserve the bylines and direction labels of the published edition.
    for key, role in (("f", "正向"), ("r", "反向")):
        if result[key]["label"] == SIGNATURES[role]:
            result[key] = dict(result[key], label=role)
    graco = result.get("graco")
    if graco and graco.get("think", "").startswith("小满那边"):
        result["graco"] = dict(graco, think="反向" + graco["think"][2:])
    return result


def tree_snapshot(nodes):
    """Read just the diagram, never the local editor, private links or embedded JS."""
    result = []
    for node in nodes.values():
        record = {k: plain(node[k]) for k in ("id", "p", "label", "kind", "code", "note", "think", "at") if node.get(k)}
        if node.get("fold"):
            record["fold"] = True
        if record["id"] == "pay" and record.get("note", "").startswith("Ou 问"):
            record["note"] = "公司直接付款，和员工先垫钱，有什么区别？" + record["note"].partition("。")[2]
        if node.get("links"):
            record["sources"] = [source(label, url) for label, url in node["links"]]
        result.append(record)
    return result


def make_route(node, nodes):
    chain = [node]
    while chain[0]["p"] != "map":
        parent = nodes[chain[0]["p"]]
        if parent in chain:
            raise ValueError(f"Cycle at {parent['id']}")
        chain.insert(0, parent)
    direction = chain.pop(0)["id"]
    if direction not in ("f", "r", "selected"):
        raise ValueError(f"Unexpected direction {direction}")
    stops = chain + [nodes[key] for key in STOPS.get(node["id"], [])]
    return {"id": node["id"], "direction": direction, "steps": [plain(s["label"]) for s in stops]}


def table_rows(text, heading, columns):
    section = re.search(rf"^###? +{re.escape(heading)}[ \t]*$(.*?)(?=^###? |\Z)", text, re.M | re.S)
    if not section:
        raise ValueError(f"Missing {heading}")
    rows = [line.strip()[1:-1].split("|") for line in section[1].splitlines()
            if line.strip().startswith("|") and line.strip().endswith("|")]
    if len(rows) < 2 or [v.strip() for v in rows[0]] != columns:
        raise ValueError(f"Review the updated columns in {heading}")
    for row in rows[2:]:
        if len(row) != len(columns):
            raise ValueError(f"Unexpected number of cells in {heading}: {row[0]}")
        yield [v.strip() for v in row]


def visit_text(text):
    sources = []

    def citation(match):
        label, url = match.groups()
        if url.startswith("https://"):
            sources.append(source(label, url))
        elif url in REFERENCES:
            sources.extend(source(*pair) for pair in REFERENCES[url])
        else:
            raise ValueError(f"Unreviewed revisit source: {label}")
        return label

    observation = plain(re.sub(r"\[([^\]]+)\]\(([^\s)]+)\)", citation, text))
    # The linked story is a hypothetical example. The heading alone would
    # otherwise make it sound as though a lender had disclosed a count.
    observation = observation.replace("先前想看没借成钱的八十个人。后来找到了 Xactus 的 2027 年安排。",
                                      "假设有 100 人问房贷，80 人没在这家银行借钱。银行为这 80 人查了几次信用分？后来翻到了 Xactus 公布的 2027 年条款。")
    observation = observation.replace("代管资金的收益和相关成本放到一起，能解释当年一大块税前增利。",
                                      "ADP 在 2026 财年多赚了 4.20 亿美元税前利润，其中约 57% 来自代管资金净收益的增长。")
    observation = observation.replace("一位技师的 Snap-on 箱子里装着不少 Tekton 套筒。",
                                      "一位修车技师说，他的工具箱和推车都买了 Snap-on，拉开抽屉，许多套筒却是 Tekton 的。")
    observation = re.sub(r"(?<=\d)里，", " 里，", observation)
    return observation, sources


def read_register(folder, nodes, comparison, selection):
    text = (folder / "公司登记表.md").read_text(encoding="utf-8-sig")
    companies = {}
    headings = ["公司", "初记与出处", "谁花钱买什么", "当时喜欢哪一点", "下回还想问"]
    approved = {n["code"] for n in nodes.values() if n["kind"] == "k"}
    picks = {p["code"]: p for p in selection["items"]}
    for identity, origin, trade, first, question in table_rows(text, "第一眼", headings):
        match = re.fullmatch(r"\[\*\*([^*]+)\*\*\]\(\./探索树\.html#(?:walk/)?([\w-]+)\)\s+(.+)", identity)
        if not match:
            raise ValueError(f"Unrecognized company: {identity}")
        code, anchor, name = match.groups()
        if code not in approved:
            continue
        if code in companies:
            raise ValueError(f"Duplicate first impression for {code}")
        visits = [n for n in nodes.values() if n["kind"] == "k" and n.get("code") == code]
        if anchor not in {n["id"] for n in visits}:
            raise ValueError(f"Unmatched company link for {code}")
        paths = [make_route(node, nodes) for node in visits]
        for role, signature in SIGNATURES.items():
            origin = origin.replace(f"[{signature}]", f"[{role}]")
        if code in picks:
            if anchor != picks[code]["route"] or f"[{picks[code]['by']}]" not in origin:
                raise ValueError(f"Review original entry for {code}")
            # Keep just the opening observation, alongside the later signed note.
            if code in {"PGR", "CTAS"}:
                first = first.partition("。")[0] + "。"
            if code == "喜诗":
                trade = "情人节，Rick 给妈妈买巧克力"
                first = "妈妈把心形空盒还给 Rick，叫他下次挑她爱吃的几样，自己装。"
            if code == "TXN":
                name = "Texas Instruments 德州仪器"
                first = "德仪接到一张两万七千片的订单。让工程师高兴的是，他们从没见过这批买主，也没替他们做过技术支持。"
            if code == "CTAS":
                trade = "同一座城，租工作服，也请人补急救柜"
                first = "一张付款单付工服租金，紧挨着的另一张付急救用品的钱，收款人都是 Cintas。"
        else:
            directions = {"f" if label == "正向" else "r" for label in re.findall(r"\[(正向|反向)\]", origin)}
            if directions != {p["direction"] for p in paths}:
                raise ValueError(f"Check the discovery paths for {code}")
        companies[code] = dict(code=code, name=plain(name), date=date.fromisoformat(origin.split()[0]).isoformat(),
                               trade=plain(trade), first=plain(first), question=plain(question), paths=paths)
    if not companies:
        raise ValueError("Empty register")
    if approved != set(companies):
        raise ValueError("Registered companies disagree between the diagram and the register")

    revisits = []
    for day, identity, observation, change in table_rows(text, "回头看", ["日期", "公司", "后来看到什么", "看法有什么变化"]):
        code = identity.strip("*")
        if day != SNAPSHOT or code not in ORIGINAL_VISITS:
            continue
        day = date.fromisoformat(day).isoformat()
        if not re.fullmatch(CODE, code) or (code in companies and day < companies[code]["date"]):
            raise ValueError(f"Unmatched revisit: {day} {code}")
        observation, sources = visit_text(observation)
        revisits.append(dict(date=day, code=code, observation=observation,
                             change=plain(change), sources=sources))
    if sorted(v["code"] for v in revisits) != sorted(ORIGINAL_VISITS):
        raise ValueError("Review the published follow-ups")
    # New entries are appended to the Markdown tables. When dates tie, the
    # revisit farther down the table is more recent. Keep the original register order.
    revisits.reverse()
    revisits.sort(key=lambda item: item["date"], reverse=True)
    entries = [companies[code] for code in picks] + [c for k, c in companies.items() if k not in picks]
    roundtable = checked_roundtable(folder.parent, comparison)
    prices = read_prices(folder, text, comparison)
    return dict(updated=max([selection["date"], roundtable["date"], *[item["date"] for item in entries + revisits]]),
                companies=entries, revisits=revisits, desks=read_desks(text, comparison), prices=prices)


def checked_roundtable(root, comparison):
    """Only curated notes go online. Check their links against the selected readings."""
    data = json.loads((DEST / "roundtable.json").read_text(encoding="utf-8"))
    selected = (root / "同桌选读.md").read_text(encoding="utf-8-sig")
    if (date.fromisoformat(data["date"]) != date(2026, 12, 17)
            or "2026 年 12 月 17 日" not in selected or "## 四个人，各挑了一家" not in selected):
        raise ValueError("Review the new roundtable date and selections")
    section = selected.split("### 我现在想这样花时间\n", 1)[1].split("\n### ", 1)[0]
    order = re.findall(r"^\*\*(.+?)\*\*", section, re.M)
    if (order != ["先看英伟达。", "接着回到 NVR。", "第三家我选 Ubiquiti。", "Copart 我排第四。"]
            or data["picks"] != ["NVDA", "NVR", "UI", "CPRT"]):
        raise ValueError("Review the revised reading order")
    files = [root / "工作稿" / "公司登记表.md"]
    files.extend(root / "散页" / f"{title}.md" for title in (
        "两家房商都挣十四块七", "一百一十七亿美元买空调", "九五届还在上班",
        "两边货架上都摆着二十一块多", "替我再找一次舅舅家", "师傅还没出门，路费换了边"))
    readings = [selected, *(p.read_text(encoding="utf-8-sig") for p in files)]
    urls = set(re.findall(r"\]\((https://[^\s)]+)\)", "\n".join(readings)))
    known = {c["code"] for c in comparison["companies"]}
    for code, note in data["companies"].items():
        if (not re.fullmatch(CODE, code) or not plain(note["note"]).strip() or not note["sources"]
                or (code not in known and not plain(note.get("name", "")).strip())):
            raise ValueError(f"Incomplete roundtable note for {code}")
        for ref in note["sources"]:
            if source(**ref)["url"] not in urls:
                raise ValueError(f"Missing citation for {code}: {ref['label']}")
    return data


def read_prices(folder, text, comparison):
    path = folder / f"{SNAPSHOT}-三人同桌-原始资料" / "十二月十五日收盘与近四季.tsv"
    rows = {r["交易代码"]: r for r in tsv(path)}
    series = {c["code"]: c for c in comparison["companies"] if 1 in c["rounds"]}
    if rows.keys() != series.keys():
        raise ValueError("The closing prices differ from the first comparison sample")
    columns = ["公司", "每百元资产，最弱一年赚多少", "每百元市值，近四季剩多少现金", "当时我想看什么"]
    prices = []
    for title, low, remaining, question in table_rows(text, "翻开股价前后", columns):
        code = title.split(" · ")[0]
        if code not in series or series[code]["years"] != 7 or any(p["code"] == code for p in prices):
            raise ValueError(f"Review the price comparison for {code}")
        row = rows[code]
        end = date.fromisoformat(row["四季截止日"])
        equity = Decimal(row["每股美元"]) * Decimal(row["末季稀释股数_百万"])
        cash = Decimal(row["经营净现金"]) - Decimal(row["资本支出取值"]) - Decimal(row["股权激励取值"])
        if (row["常规收盘日"] != PRICE_DATE or end > date.fromisoformat(PRICE_DATE)
                or equity <= 0 or abs(equity - Decimal(row["按此股数估计权益价值"])) > Decimal("0.00001")
                or cash != Decimal(row["经营净现金减后两项"])):
            raise ValueError(f"Review the closing price or cash figures for {code}")
        per_hundred = round(100 * cash / equity, 1)
        if (Decimal(low.replace("−", "-")) != Decimal(str(series[code]["low"]))
                or Decimal(remaining) != per_hundred):
            raise ValueError(f"Register and calculations disagree on {code}")
        filing = row["补充资料"] or row["最近10-Q入口"]
        prices.append(dict(code=code, end=end.isoformat(), cash=float(per_hundred),
                           question=plain(question), filing=source(code, filing)["url"]))
    if len(prices) != 9:
        raise ValueError("Review the price comparison selection")
    return {"date": PRICE_DATE, "companies": prices}


def checked_shortlist(text, comparison):
    """Check the dated register against the independently calculated series."""
    heading = "每百美元资产，七年里最弱的一年挣了多少"
    columns = ["公司", "七年截至", "七年合计", "最弱一年", "低点年月"]
    by_code = {c["code"]: c for c in comparison["companies"]}
    shortlist = []
    for name, end, total, low, month in table_rows(text, heading, columns):
        match = re.match(rf"^\[({CODE})\]", name)
        if not match or match[1] not in by_code or match[1] in shortlist:
            raise ValueError(f"Review the company in the seven-year table: {name}")
        code = match[1]
        row = by_code[code]
        recorded = end, Decimal(total), Decimal(low), month
        computed = (row["end"][:7].replace("-", "."), Decimal(str(row["total"])),
                    Decimal(str(row["low"])), row["lowEnd"][:7].replace("-", "."))
        if row["method"] == "payroll" or row["years"] != 7 or recorded != computed:
            raise ValueError(f"Review the seven-year comparison for {code}: {recorded} vs {computed}")
        shortlist.append(code)
    if not shortlist:
        raise ValueError("Empty seven-year table")
    return shortlist


def read_desks(text, comparison):
    """Keep the three choices distinct from the companies studied in detail."""
    picks = []
    headings = ["哪一次", "从生活里找公司", "从公司里找世界", "合稿里我先读"]
    for label, *cells in table_rows(text, "三个人各选了谁", headings):
        codes = [re.match(rf"^\[({CODE}) · ", c) for c in cells]
        if not all(codes) or not re.fullmatch(r"第[一二]桌", label):
            raise ValueError(f"Review reading choices: {label}")
        picks.append([m[1] for m in codes])
    if len(picks) != 2:
        raise ValueError("Review the number of comparison rounds")
    questions = {}
    for section, count in [("第一桌的三家公司", 3), ("第二桌的四本年报", 4)]:
        part = text.split("### " + section + "\n", 1)[1].split("\n### ", 1)[0]
        records = re.findall(rf"^\d+\. \*\*\[({CODE}) · .+?\]\(.+?\)\*\*\s*([^\[\n]+)", part, re.M)
        if len(records) != count:
            raise ValueError(f"Review the shortlist: {section}")
        questions[section] = {code: plain(note.strip()) for code, note in records}
    benchmarks = {name.split()[0]: plain(note) for name, note, _ in table_rows(
        text, "下回遇到好公司，拿哪几家来比", ["公司", "想和它比什么", "回哪儿查"])}
    shortlist = checked_shortlist(text, comparison)
    cited = {code for row in picks for code in row} | set(benchmarks)
    for group in questions.values():
        cited.update(group)
    if cited != set(shortlist):
        raise ValueError("Reading choices and benchmark companies differ from the seven-year table")
    return {"picks": picks, "first": questions["第一桌的三家公司"],
            "second": questions["第二桌的四本年报"], "benchmarks": benchmarks, "shortlist": shortlist}


def annual(start, end, profit, assets, accession):
    start, end = date.fromisoformat(start), date.fromisoformat(end)
    if not (350 <= (end - start).days <= 371) or end > date.fromisoformat(SNAPSHOT):
        raise ValueError(f"Unexpected fiscal year: {start} to {end}")
    if not re.fullmatch(r"\d{10}-\d{2}-\d{6}", accession) or Decimal(assets) <= 0:
        raise ValueError(f"Invalid source or assets for {end}")
    return dict(start=start, end=end, profit=Decimal(profit), assets=Decimal(assets), acc=accession)


def sample(code, years, cik, method="quarterly"):
    years.sort(key=lambda y: y["end"])
    expected = {"ABNB": 5, "BBWI": 4, "BROS": 4}.get(code, 7)
    if len(years) != expected or any(b["start"] != a["end"] + timedelta(days=1)
                                     for a, b in zip(years, years[1:])):
        raise ValueError(f"Unexpected fiscal years for {code}")

    def ratio(rows):
        return 76 * sum(r["profit"] for r in rows) / sum(r["assets"] for r in rows)

    values = [ratio([y]) for y in years]
    low = values.index(min(values))  # choose the year before rounding
    def filing(acc):
        return f"https://www.sec.gov/Archives/edgar/data/{cik}/{acc.replace('-', '')}/{acc}-index.htm"

    # All inputs in these work tables are in millions of dollars. The source
    # for a fiscal year can be a later filing reporting comparative figures.
    series = [dict(end=str(y["end"]), value=float(round(v, 1)), profit=float(y["profit"]),
                   assets=float(y["assets"]), filing=filing(y["acc"])) for y, v in zip(years, values)]
    return dict(code=code, name=DISPLAY_NAMES[code], method=method,
                start=str(years[0]["start"]), end=str(years[-1]["end"]), years=len(years),
                total=float(round(ratio(years), 1)), low=float(round(values[low], 1)),
                lowEnd=str(years[low]["end"]), latest=series[-1]["value"], filing=series[-1]["filing"],
                annual=series)


def tsv(path):
    with path.open(encoding="utf-8-sig", newline="") as stream:
        yield from csv.DictReader(stream, delimiter="\t")


def read_first(folder):
    source_dir = folder / f"{SNAPSHOT}-三人同桌-原始资料"
    with (source_dir / "来源.tsv").open(encoding="utf-8-sig", newline="") as stream:
        issuers = {code: int(url.split("CIK")[-1].split(".")[0])
                   for code, _, _, url, _ in csv.reader(stream, delimiter="\t")}
    groups = defaultdict(list)
    for r in tsv(source_dir / "各季资产与年利润.tsv"):
        groups[r["代码"]].append(annual(r["起"], r["止"], r["营业利润"], r["季度等权平均资产"], r["利润申报编号"]))
    if set(groups) != set(issuers) or len(groups) != 30:
        raise ValueError("Unexpected sample in the 2026-12-16 comparison")
    return {code: sample(code, rows, issuers[code]) for code, rows in groups.items()}, issuers


def read_second(folder, issuers):
    path = folder / f"{SNAPSHOT}-下一桌-原始资料" / "公司"
    for r in tsv(path / "来源.tsv"):
        code = r["文件"].split("-")[0]
        cik = int(r["原网址"].split("CIK")[-1].split(".")[0])
        if issuers.setdefault(code, cik) != cik:
            raise ValueError(f"Conflicting CIK for {code}")
    groups = defaultdict(list)
    for title in ("加盟店", "香水柜台", "货架", "运动", "饮料"):
        for r in tsv(path / f"{title}-按季资产.tsv"):
            groups[r["代码"]].append(annual(r["财年起"], r["财年止"], r["营业利润"], r["年平均资产"], r["营业利润SEC编号"]))
    for r in tsv(path / "接送-按季资产.tsv"):
        end = r["区间结束_末行近四季"]
        if end == "2026-09-30":  # overlapping trailing four quarters
            continue
        groups[r["代码"]].append(annual(r["区间开始"], end, r["营业利润_百万美元"], r["平均资产"], r["期末申报编号"]))

    # These issuers use two balance-sheet dates instead of quarterly means.
    for r in tsv(path / "FICO-借钱回购.tsv"):
        end = r["财年末"]
        groups["FICO"].append(annual(f"{int(end[:4]) - 1}-10-01", end, r["营业利润"], r["平均资产"], r["营业利润SEC编号"]))
    for r in tsv(path / "PayPal-七年.tsv"):
        year = r["财年"]
        if year != "2018":  # 2018 supplies the opening balance only
            groups["PYPL"].append(annual(f"{year}-01-01", f"{year}-12-31", r["营业利润"], r["平均总资产"], r["营业利润SEC编号"]))

    # A different numerator AND denominator. Never put these three figures
    # in the operating profit columns, their sort order or their scale.
    for r in tsv(path / "发薪日前后-七年.tsv"):
        end = date.fromisoformat(r["财年截止日"])
        start = end.replace(year=end.year - 1) + timedelta(days=1)
        profit = Decimal(r["税前利润"]) - Decimal(r["客户资金贡献_ADP净额_PAYX利息_WDAY不调"])
        groups[r["公司"]].append(annual(str(start), str(end), profit, r["扣代管后平均资产"], r["税前利润来源SEC编号"]))
    methods = {"FICO": "endpoints", "PYPL": "endpoints", "ADP": "payroll", "PAYX": "payroll", "WDAY": "payroll"}
    return {code: sample(code, rows, issuers[code], methods.get(code, "quarterly")) for code, rows in groups.items()}


def read_comparison(folder):
    """Unify both dated comparisons, retaining the original series for repeated companies."""
    first, issuers = read_first(folder)
    second = read_second(folder, issuers)
    # The second round also compares WSM and SNA, using their original history.
    pair = {r["代码"] for r in tsv(folder / f"{SNAPSHOT}-下一桌-原始资料" / "公司" / "扳手和被子.tsv")}
    for code in first.keys() & second.keys():
        for a, b in zip(first[code]["annual"], second[code]["annual"], strict=True):
            # The second set of source tables rounds average assets to 5 places.
            if any(a[k] != b[k] for k in ("end", "value", "profit")) or abs(a["assets"] - b["assets"]) > 0.00001:
                raise ValueError(f"Check the overlapping series for {code} in {a['end']}")
    combined = {**second, **first}
    if combined.keys() != issuers.keys() or not pair <= first.keys():
        raise ValueError("Review the issuers in the two comparisons")
    for code, company in combined.items():
        company["rounds"] = [n for n, codes in [(1, first.keys()), (2, second.keys() | pair)] if code in codes]
    return dict(date=SNAPSHOT, companies=[combined[c] for c in sorted(combined)])


# Only the public index is refreshed. An entry in the index isn't an
# instruction to publish an article, question, recommendation or local URL.
INDEX_DAY = "2026-12-22"
INDEX_STATES = {"已登记": "registered", "想再看": "watch", "留作比较": "compared", "读到过": "read"}
DISCUSSIONS = {"12 月 21 日": "2026-12-21", "12 月 22 日": INDEX_DAY}
POINTERS = {"七年对读", "入选时的原稿", "原稿", "初记 · 阿棕", "初记 · 小满"}
# Use neutral search phrases where a working title gives a financial verdict.
SHORT_TITLES = {
    "被骂了三十年的数据库没死，却把甲骨文逼上了九百亿资本开支的赌桌": "数据库和机房的资本开支",
    "十年买了五十四家公司，为什么只有安费诺没被商誉拖垮": "安费诺的收购与商誉",
    "轻舟写的安费诺买下的厂": "安费诺买下的厂",
    "轻舟写的车商的贷款和退车": "车商的贷款和退车",
    "轻舟写的利氏兄弟的重机和估价行": "利氏兄弟的重机和估价行",
    "创始人交棒两代以后，毛利上限还钉在十一点一": "创始人交棒两代以后的毛利",
    "把起家的做市商卖给对手以后，三千两百人管着九千六百亿": "卖掉起家的做市业务以后",
    "连烧五年负现金流造出二十块回报，却把游戏和华纳留在了码头": "流媒体、游戏与现金流",
    "把对手报价念给顾客听，顺便把九十六分线守了二十五年": "把对手的报价念给顾客听",
    "把水务船拆出去，买来的生物制药船只挣四块六": "水务业务分拆后的生物制药业务",
}
# One subject per follow-up. Verify the cue against the corresponding
# observation. Do not copy the observation, the changed opinion or its link.
VISIT_SUBJECTS = """\
NVDA 存货 存货、成品与租约
NVR 年底 年底多出来的土地
UI 换牌子 老顾客换品牌
CPRT ACV 收购 ACV
BKNG 找房 老顾客请 AI 找房
ADBE 印刷厂 更换排版软件
FAST 七年 与 Ubiquiti 的七年对照
DECK 店主 店主接到的电话
IBKR 借出 客户的股票借给了谁
ROL 灭虫 灭虫车的上门路线
NVDA 马克 两回都是马克
NFLX 光盘 寄光盘时的旧账
NVDA 三个例子 新添的三个例子
ITW 安费诺 安费诺事先约好的买家
INTU 免费 免费记账和代理记账
INTU Mailchimp Mailchimp 的出售协议
ADBE 专色 印刷厂自己调的专色
AOS 农场主 农场和体育场的用水
ITW 试验机 试验机的改装年限
MSFT 索尼 索尼卖起了微软的游戏
MSFT 战舰 工作表里的战舰
COST 十一月二十二日 截至 11 月 22 日当季的毛利率
ADBE 发货员 一本书从设计到发货
MSFT 软件 软件与机器分开看
CTAS 毛巾 送毛巾的人换了东家
DECK 两头 人离开了店，鞋留在哪儿
AAPL 云空间 退订音乐和云空间
INTU 免费 换用免费报税软件
MSFT 对讲机 佐川的对讲机
GOOGL 机房 自用的机房方案卖给谁
GOOGL 付费点击 搜索广告的付费点击
ORLY 压缩机 等了三天的压缩机
ORLY 供货表 供货表里的调价与退货
TXN 孩子 课堂上的计算器
TJX 蓝椅子 等第二把蓝椅子的人
NFLX 遥控器 试用广告和遥控器上的按键
TXN 下一届 给下一届学生选开发板
INTU 会计 替客户开账的会计
TXN 挑板子 给学生选了几家的开发板
CTAS 发票 发票上标着零元的三项服务
AAPL 工厂 同一个买主换了几家工厂
NVDA cuDNN 两块显卡与 cuDNN
GRMN Mark Mark 和 Sharon""".splitlines()


def index_text(text):
    """Allow plain index labels only, never a filename or a formatted link."""
    text = " ".join(plain(text).split())
    if not 0 < len(text) <= 96 or re.search(
            r"[/\\<>[\]{}]|file:|localhost|127[.]0[.]0[.]1|@\w|工作稿|原稿|\.md\b|\.html\b", text, re.I):
        raise ValueError("Review Fieldnotes index label")
    return text


def read_index(text):
    rows = table_rows(text, "找一家公司", ["代码或招牌", "记在哪儿", "按篇找"])
    catalog = {}
    for identity, status, refs in rows:
        match = re.fullmatch(r"\[([^]]+)\]\(\./探索树\.html#walk/([A-Za-z0-9.\u4e00-\u9fff]+)\)", identity)
        if not match or status not in INDEX_STATES:
            raise ValueError("Review company name or status in index")
        label, code = match.groups()
        if code in catalog or code in {"constructor", "prototype"} or ".." in code:
            raise ValueError(f"Repeated or invalid index code {code}")
        name = index_text(label.removeprefix(code + " · ").replace("GOOG / GOOGL", "GOOG、GOOGL"))
        clues, dates = [], []
        for ref in re.split(r" · (?=\[)", refs):
            # A display title can also contain a middle dot. Only accept
            # links to the notebook and discard their targets immediately.
            link = re.fullmatch(r"\[([^]]+)\]\((?:\.{1,2}/|#)[^()]+\)", ref)
            if not link:
                raise ValueError(f"Review reading list for {code}")
            title = link[1]
            if title in DISCUSSIONS:
                dates.append(DISCUSSIONS[title])
            elif title not in POINTERS:
                clue = index_text(SHORT_TITLES.get(title, title))
                if clue not in clues:
                    clues.append(clue)
        item = {"name": name, "status": INDEX_STATES[status]}
        if clues:
            item["clues"] = clues
        if dates:
            item["dates"] = dates
        catalog[code] = item
    return catalog


def public_index(folder):
    text = (folder / "公司登记表.md").read_text(encoding="utf-8-sig")
    catalog = read_index(text)
    visits = [v for v in table_rows(text, "回头看", ["日期", "公司", "后来看到什么", "看法有什么变化"])
              if SNAPSHOT < v[0] <= INDEX_DAY]
    for row, subject in zip(visits, VISIT_SUBJECTS, strict=True):
        day, key, observation, _ = row
        code, cue, title = subject.split(" ", 2)
        if key != f"**{code}**" or cue not in observation:
            raise ValueError(f"Review follow-up cue for {code}")
        catalog[code].setdefault("followups", []).insert(0, {
            "date": date.fromisoformat(day).isoformat(), "subject": index_text(title),
        })
    result = {"updated": INDEX_DAY, "companies": catalog}
    # A changed label or an additional row needs editorial review, even if
    # it parses. Check only public metadata, never fingerprint private text.
    serialized = json.dumps(result, ensure_ascii=False, sort_keys=True).encode()
    if hashlib.sha256(serialized).hexdigest() != INDEX_DIGEST:
        raise ValueError("Review the new index before publication")
    return result


INDEX_DIGEST = "95eeee5e0d0af5719930a7246f9377bba388c6cc04751fb071f8b1bff3f33e5a"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("root", type=Path, help="Fieldnotes folder containing 工作稿")
    parser.add_argument("--comparison", action="store_true", help="Also rebuild both dated comparisons")
    parser.add_argument("--check", action="store_true", help="Check for changes without writing")
    args = parser.parse_args()
    folder = args.root / "工作稿"
    selection = json.loads((DEST / "selection.json").read_text(encoding="utf-8"))
    nodes = selected_routes(args.root, read_routes(folder / "探索树.html"), selection)
    comparison = (read_comparison(folder) if args.comparison else
                  json.loads((DEST / "comparison.json").read_text(encoding="utf-8")))
    snapshots = {
        "register": read_register(folder, nodes, comparison, selection),
        "routes": tree_snapshot(nodes),
        "catalog": public_index(folder),
    }
    if args.comparison:
        snapshots["comparison"] = comparison
    known = {c["code"] for book in (snapshots["register"], comparison) for c in book["companies"]}
    for visit in snapshots["register"]["revisits"]:
        if visit["code"] not in known:
            raise ValueError(f"Revisit without a matching company: {visit['code']}")
    for name, value in snapshots.items():
        path = DEST / f"{name}.json"
        data = json.dumps(value, ensure_ascii=False, indent=2) + "\n"
        if args.check:
            if path.read_text(encoding="utf-8") != data:
                raise SystemExit(f"{path} is out of date")
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(data, encoding="utf-8", newline="\n")
        print(f"routes: {len(value)} nodes" if name == "routes" else f"{name}: {len(value['companies'])} companies")


if __name__ == "__main__":
    main()

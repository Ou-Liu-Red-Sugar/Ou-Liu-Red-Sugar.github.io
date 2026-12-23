"""Check the public Fieldnotes data without access to the private notebook."""
import json
import re
import unittest
from tempfile import TemporaryDirectory
from collections import Counter, defaultdict
from datetime import date
from decimal import Decimal
from pathlib import Path
from urllib.parse import urlsplit

try:
    from .export_fieldnotes import annual, sample, visit_text, source, checked_shortlist, selected_routes, read_index
except ImportError:  # python tools/test_fieldnotes.py
    from export_fieldnotes import annual, sample, visit_text, source, checked_shortlist, selected_routes, read_index


def snapshot(name):
    root = Path(__file__).resolve().parents[1] / "data" / "fieldnotes"
    return json.loads((root / f"{name}.json").read_text(encoding="utf-8"))


class FieldnotesTests(unittest.TestCase):
    def test_register_preserves_each_discovery_path(self):
        register = snapshot("register")
        routes = snapshot("routes")
        nodes = {n["id"]: n for n in routes}
        self.assertEqual(len(nodes), len(routes))
        paths = defaultdict(set)
        for node in routes:
            if node["kind"] == "k":
                paths[node["code"]].add(node["id"])
            trail = set()
            while node["id"] != "map":
                self.assertNotIn(node["id"], trail)
                trail.add(node["id"])
                node = nodes[node["p"]]

        companies = {c["code"]: c for c in register["companies"]}
        self.assertEqual(len(companies), len(register["companies"]))
        self.assertEqual(companies.keys(), paths.keys())
        for code, company in companies.items():
            self.assertCountEqual([p["id"] for p in company["paths"]], paths[code])
        self.assertEqual(len(companies["GGG"]["paths"]), 2)
        self.assertEqual({p["direction"] for p in companies["GGG"]["paths"]}, {"f", "r"})

    def test_followups_belong_to_companies_even_without_a_first_impression(self):
        register = snapshot("register")
        first = {c["code"]: c["date"] for c in register["companies"]}
        known = set(first) | {c["code"] for c in snapshot("comparison")["companies"]}
        seen = set()
        for visit in register["revisits"]:
            code = visit["code"]
            seen.add(code)
            self.assertIn(code, known)
            self.assertTrue(visit["sources"])
            if code in first:
                self.assertLessEqual(date.fromisoformat(first[code]), date.fromisoformat(visit["date"]))
        self.assertNotIn("FICO", first)
        self.assertEqual(seen, {"MTD", "FAST", "SNA", "ADP", "FICO"})
        self.assertTrue(any("假设" in v["observation"] for v in register["revisits"] if v["code"] == "FICO"))

    def test_comparison_only_companies_have_a_clue(self):
        sample = snapshot("comparison")["companies"]
        codes = {c["code"] for c in sample}
        self.assertEqual(len(codes), len(sample))
        registered = {c["code"] for c in snapshot("register")["companies"]}
        self.assertEqual(len(codes - registered), 46)
        codes |= snapshot("roundtable")["companies"].keys()
        clues = snapshot("clues")
        for code in codes - registered:
            self.assertTrue(clues.get(code, "").strip(), code)
        self.assertEqual(len(codes - registered), 54)
        self.assertEqual(registered - codes, {"喜诗", "TXN", "CTAS", "PGR"})
        self.assertEqual(len(registered | codes), 65)
        self.assertTrue(set(snapshot("aliases")) <= codes | registered)
        topics = snapshot("topics")
        self.assertEqual(len({t["id"] for t in topics}), len(topics))
        current = set(snapshot("catalog")["companies"])
        self.assertCountEqual([code for t in topics for code in t["codes"]], current | codes | registered)
        self.assertEqual((codes | registered) - current,
                         {"CMG", "EL", "IPAR", "LYFT", "PZZA", "SBUX", "UBER", "WDAY", "WING"})
        for topic in topics:
            self.assertRegex(topic["id"], r"^[a-z-]+$")
            self.assertTrue(topic["zh"] and topic["en"])

    def test_company_index_keeps_status_separate_from_sources(self):
        book = snapshot("catalog")
        companies = book["companies"]
        self.assertEqual(book["updated"], "2026-12-22")
        self.assertEqual(len({key.casefold().replace(".", "") for key in companies}), 227)
        states = {"registered": 44, "watch": 14, "compared": 9, "read": 160}
        self.assertEqual(Counter(row["status"] for row in companies.values()), states)
        self.assertEqual({s["id"] for s in snapshot("states")}, states.keys())
        self.assertEqual(companies["RBA"]["status"], "registered")
        self.assertIn("楼门钥匙", companies["RBA"]["clues"])
        self.assertIn("撞碎保险杠以后，车开去了华沙", companies["CPRT"]["clues"])
        profiles = {row["code"] for row in snapshot("register")["companies"]}
        self.assertTrue(all(companies[key]["status"] == "registered" for key in profiles))
        clues = snapshot("clues")
        topics = Counter()
        followups = snapshot("register")["revisits"]
        revisited = {r["code"] for r in followups}
        dates = Counter()
        for code, item in companies.items():
            self.assertLessEqual(item.keys(), {"name", "status", "clues", "dates", "followups"})
            self.assertTrue(item["name"])
            self.assertTrue(item.get("clues") or code in profiles or code in clues, code)
            dates.update(item.get("dates", []))
            titles = item.get("clues", [])
            self.assertEqual(len(set(titles)), len(titles))
            topics.update(titles)
            for visit in item.get("followups", []):
                self.assertEqual(visit.keys(), {"date", "subject"})
                self.assertTrue(visit["subject"])
                self.assertLessEqual(date.fromisoformat(visit["date"]), date.fromisoformat(book["updated"]))
                followups.append(visit)
                revisited.add(code)
        self.assertEqual(dates, {"2026-12-21": 57, "2026-12-22": 14})
        self.assertEqual((len(topics), sum(n > 1 for n in topics.values())), (289, 107))
        self.assertEqual((len(revisited), len(followups)), (27, 48))

    def test_index_retains_titles_and_discards_local_references(self):
        table = ("## 找一家公司\n| 代码或招牌 | 记在哪儿 | 按篇找 |\n| --- | --- | --- |\n"
                 "| [BRK.B · Berkshire](./探索树.html#walk/BRK.B) | 读到过 | [糖盒](../散页/secret.md) |\n")
        self.assertEqual(read_index(table), {"BRK.B": {"name": "Berkshire", "status": "read", "clues": ["糖盒"]}})
        for bad in ("工作稿", "private.md", "<img>", "file:///private", "https://example.com/"):
            with self.assertRaises(ValueError):
                read_index(table.replace("糖盒", bad))
        with self.assertRaises(ValueError):
            read_index(table.replace("读到过", "未知"))
        with self.assertRaises(ValueError):
            read_index(table + table.splitlines()[-1])

    def test_roundtable_preserves_the_original_fiscal_sample(self):
        recent = snapshot("roundtable")
        ledger = snapshot("register")
        self.assertEqual(ledger["updated"], snapshot("selection")["date"])
        self.assertEqual(recent["date"], "2026-12-17")
        self.assertEqual(recent["picks"], ["NVDA", "NVR", "UI", "CPRT"])
        series = {c["code"] for c in snapshot("comparison")["companies"]}
        self.assertTrue(set(recent["picks"]) <= recent["companies"].keys())
        extra = recent["companies"].keys() - series
        self.assertEqual(extra, {"NVR", "PHM", "UI", "JPM", "LII", "WSO", "KLAC", "WINA"})
        self.assertFalse(extra & set(ledger["desks"]["shortlist"]))
        for code, record in recent["companies"].items():
            self.assertEqual(set(record), {"note", "sources", "name"} if code in extra else {"note", "sources"})
            if code in extra:
                self.assertTrue(record["name"])
            self.assertTrue(record["note"] and record["sources"])
            for item in record["sources"]:
                self.assertEqual(source(**item), item)

    def test_price_comparison_is_dated_separately(self):
        prices = snapshot("register")["prices"]
        self.assertEqual(prices["date"], "2026-12-15")
        entries = prices["companies"]
        sample = {c["code"]: c for c in snapshot("comparison")["companies"]}
        expected = {"VRSN": 3.2, "IDXX": 2.3, "FAST": 2.0, "MTD": 2.6, "MA": 2.6,
                    "LULU": 12.1, "ADBE": 10.6, "DECK": 10.2, "BKNG": 7.8}
        self.assertEqual(len(entries), len(expected))
        self.assertEqual({row["code"]: row["cash"] for row in entries}, expected)
        for row in entries:
            company = sample[row["code"]]
            self.assertEqual(company["years"], 7)
            self.assertIn(1, company["rounds"])
            self.assertLessEqual(date.fromisoformat(row["end"]), date.fromisoformat(prices["date"]))
            self.assertTrue(row["question"])
            source(row["code"], row["filing"])

    def test_dated_comparison_matches_the_annual_series(self):
        sample = snapshot("comparison")
        self.assertEqual(sample["date"], "2026-12-16")
        self.assertEqual(len(sample["companies"]), 53)
        self.assertEqual(Counter(n for c in sample["companies"] for n in c["rounds"]), {1: 30, 2: 27})
        self.assertEqual({c["code"] for c in sample["companies"] if len(c["rounds"]) == 2},
                         {"SNA", "WSM", "GOOGL", "TJX"})
        self.assertEqual({c["code"] for c in sample["companies"] if c["method"] == "payroll"},
                         {"ADP", "PAYX", "WDAY"})
        self.assertEqual({c["code"] for c in sample["companies"] if c["method"] == "endpoints"},
                         {"PYPL", "FICO"})
        for company in sample["companies"]:
            with self.subTest(code=company["code"]):
                series = company["annual"]
                years = [date.fromisoformat(r["end"]) for r in series]
                self.assertEqual(years, sorted(set(years)))
                self.assertEqual(company["years"], len(series))
                self.assertEqual(len(series), {"ABNB": 5, "BBWI": 4, "BROS": 4}.get(company["code"], 7))
                self.assertEqual(company["end"], series[-1]["end"])
                self.assertEqual(company["low"], min(r["value"] for r in series))
                self.assertIn((company["lowEnd"], company["low"]), [(r["end"], r["value"]) for r in series])
                self.assertEqual(company["latest"], series[-1]["value"])
                self.assertEqual(company["filing"], series[-1]["filing"])
                for row in series:
                    self.assertGreater(row["assets"], 0)
                    self.assertEqual(urlsplit(row["filing"]).hostname, "www.sec.gov")
                    self.assertRegex(row["filing"], r"^https://www\.sec\.gov/Archives/edgar/data/\d+/\d{18}/\d{10}-\d{2}-\d{6}-index\.htm$")
                    value = Decimal(str(row["profit"])) * 76 / Decimal(str(row["assets"]))
                    self.assertEqual(float(round(value, 1)), row["value"])
                total = sum(Decimal(str(r["profit"])) for r in series) * 76 / sum(Decimal(str(r["assets"])) for r in series)
                self.assertEqual(float(round(total, 1)), company["total"])
                self.assertLessEqual(max(years), date.fromisoformat(sample["date"]))

    def test_shortlist_matches_the_register(self):
        desks = snapshot("register")["desks"]
        self.assertEqual(desks["picks"], [["DECK", "BKNG", "DECK"], ["SNA", "FICO", "DPZ"]])
        self.assertEqual(len(desks["shortlist"]), 12)
        self.assertCountEqual(desks["shortlist"], set(sum(desks["picks"], [])) |
                              set(desks["first"]) | set(desks["second"]) | set(desks["benchmarks"]))
        companies = {c["code"]: c for c in snapshot("comparison")["companies"]}
        # Independently recorded total, minimum and month from 公司登记表.
        values = {
            "DPZ": (37.7, 35.1, "2022-01"), "FICO": (32.4, 14.8, "2020-09"),
            "WSM": (19.9, 9.4, "2020-02"), "ULTA": (17.8, 3.4, "2021-01"),
            "SNA": (12.8, 11.1, "2021-01"), "DECK": (21.7, 14.8, "2020-03"),
            "ADBE": (17.5, 12.6, "2019-11"), "BKNG": (15.3, -2.3, "2020-12"),
            "IDXX": (27.7, 24.6, "2019-12"), "FAST": (23.8, 21.7, "2020-12"),
            "MA": (25.5, 19.5, "2020-12"), "VRSN": (41.9, 32.3, "2019-12")
        }
        self.assertCountEqual(values, desks["shortlist"])
        for code, expected in values.items():
            c = companies[code]
            self.assertEqual((c["total"], c["low"], c["lowEnd"][:7]), expected, code)

    def test_export_uses_asset_weights_and_finds_low_before_rounding(self):
        rows = [annual(f"{y}-01-01", f"{y}-12-31", profit, assets, "0000000001-25-000001")
                for y, profit, assets in [(2022, "10.01", "100"), (2023, "10.00", "100"),
                                          (2024, "40", "200"), (2025, "60", "300")]]
        result = sample("BROS", rows, 1)
        self.assertEqual(result["total"], 13.0)
        self.assertEqual(result["lowEnd"], "2023-12-31")
        with self.assertRaises(ValueError):
            sample("BROS", rows[:3] + rows[:1], 1)

    def test_export_detects_disagreement_with_seven_year_table(self):
        table = """### 每百美元资产，七年里最弱的一年挣了多少
| 公司 | 七年截至 | 七年合计 | 最弱一年 | 低点年月 |
| --- | --- | --- | --- | --- |
| [DPZ](./example.md) | 2025.12 | 37.7 | 35.1 | 2022.01 |
"""
        data = snapshot("comparison")
        self.assertEqual(checked_shortlist(table, data), ["DPZ"])
        for original, changed in [("2025.12", "2026.01"), ("37.7", "37.6"),
                                  ("35.1", "35.2"), ("2022.01", "2021.12"), ("DPZ", "ADP")]:
            with self.subTest(change=changed), self.assertRaises(ValueError):
                checked_shortlist(table.replace(original, changed), data)

    def test_signed_selections_match_public_routes_and_records(self):
        edition = snapshot("selection")
        profiles = {c["code"]: c for c in snapshot("register")["companies"]}
        nodes = {n["id"]: n for n in snapshot("routes")}
        self.assertEqual({i["code"]: i["by"] for i in edition["items"]},
                         {"喜诗": "Codex", "TXN": "反向", "CTAS": "正向", "PGR": "Antigravity"})
        self.assertEqual([n["id"] for n in nodes.values() if n.get("p") == "selected"],
                         [i["route"] for i in edition["items"]])
        for item in edition["items"]:
            node = nodes[item["route"]]
            self.assertEqual(node["at"], edition["date"])
            self.assertEqual(node["code"], item["code"])
            self.assertEqual((node["note"], node["think"]), (item["note"], item["question"]))
            self.assertLessEqual(profiles[item["code"]]["date"], edition["date"])
            self.assertTrue(item["titleEn"] and item["noteEn"] and item["questionEn"])
            self.assertTrue(item["sources"] and all(s["en"] for s in item["sources"]))
            self.assertEqual(node["sources"], [source(s["label"], s["url"]) for s in item["sources"]])
        self.assertIn("未单独上市", profiles["喜诗"]["name"])

    def test_unselected_children_and_working_text_stay_offline(self):
        edition = snapshot("selection")
        nodes = {n["id"]: n for n in snapshot("routes")}
        nodes["unpublished"] = dict(id="unpublished", p="txn", kind="v", note="private draft")
        nodes["sees"]["note"] = "unpublished working text"
        with TemporaryDirectory() as tmp:
            root = Path(tmp)
            for item in edition["items"]:
                path = root / "企业印象档案" / item["code"] / f"{edition['date']}-{item['by']}.md"
                path.parent.mkdir(parents=True)
                path.write_text(f"{item['by']} · 2026 年 12 月 18 日\nprivate text", encoding="utf-8")
            published = selected_routes(root, nodes, edition)
            self.assertNotIn("unpublished", published)
            self.assertNotRegex(json.dumps(published), "private|unpublished")
            path.write_text("No author", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "signature"):
                selected_routes(root, nodes, edition)

    def test_working_links_cannot_silently_leak(self):
        for name in ("register", "routes", "comparison", "topics", "clues", "aliases", "roundtable", "selection", "catalog", "states"):
            text = json.dumps(snapshot(name), ensure_ascii=False)
            self.assertNotRegex(text, re.compile(r"工作稿|[a-z]:[\\/](?!/)|file:|localhost|127\.0\.0\.1|\]\(|\.\./|<script", re.I))
        for bad in ["../工作稿.md", "file:///F:/notes", "http://localhost/", "javascript:example",
                    "https://localhost:8080/", "https://127.0.0.1/doc", "https://notes.local/test"]:
            with self.assertRaises(ValueError):
                visit_text(f"[example]({bad})")
        with self.assertRaises(ValueError):
            source("example", "https://name@example.com/path")


if __name__ == "__main__":
    unittest.main()

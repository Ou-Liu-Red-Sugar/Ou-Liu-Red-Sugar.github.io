"""Regression tests for cold and warm validation of published site files."""
import json
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch

from check_notebook import Validator
from check_site import run


class SiteLinkChecks(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.build = self.root / "site"
        self.cache = self.root / "links.json"
        catalogue = {"subjects": [], "paths": [], "sources": []}
        self.write("notebook/catalogue.json", json.dumps(catalogue))
        self.write("data/notebook.json", json.dumps(dict(catalogue, entries=[], references={},
                                                       graph={"nodes": [], "edges": []})))
        self.write("docs/legacy-urls.json", "[]")
        for lang in ("zh", "en"):
            for page in ("notebook", "notebook/notation"):
                self.write(f"site/{lang}/{page}/index.html", "<h1>Directory</h1>")
            for name in ("index", "notation"):
                self.write(f"site/agent/{lang}/{name}.md", "Export")
        self.write("site/index.html", '<a href="/item/#part">Item</a><a href="/item/#part">Again</a>')
        self.write("site/item/index.html", '<div id="part">OK</div>')

    def write(self, name, text):
        dst = self.root / name
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.write_text(text, encoding="utf-8")

    def validate(self, use_cache=True):
        with patch("check_notebook.ROOT", self.root):
            validator = Validator(self.build, self.cache if use_cache else None)
            report = validator.run()
            return report, validator.index.hits

    def test_same_results_with_and_without_cache(self):
        uncached, _ = self.validate(False)
        cold, cold_hits = self.validate()
        warm, warm_hits = self.validate()
        self.assertTrue(uncached["passed"], uncached["errors"])
        self.assertEqual(uncached, cold)
        self.assertEqual(uncached, warm)
        self.assertEqual(cold_hits, 0)
        self.assertEqual(warm_hits, 2)
        self.assertEqual(warm["stats"]["fragment_links"], 2)

    def test_unchanged_source_rechecks_changed_and_removed_destinations(self):
        original, _ = self.validate()
        saved = self.cache.read_bytes()
        self.write("site/item/index.html", '<div id="gone">OK</div>')
        changed, hits = self.validate()
        self.assertEqual(hits, 1)
        self.assertEqual([e["code"] for e in changed["errors"]], ["MISSING_FRAGMENT"])
        (self.build / "item/index.html").unlink()
        missing, hits = self.validate()
        self.assertEqual(hits, 1)
        self.assertEqual([e["code"] for e in missing["errors"]], ["BROKEN_LOCAL_LINK"])
        self.assertEqual(self.cache.read_bytes(), saved)
        self.assertTrue(original["passed"])

    def test_link_index_obeys_template_relative_url_and_svg_rules(self):
        self.write("site/item/index.html", '<div id="part"></div><a href="next.html#f">Go</a>'
                   '<template><a href="/bad/">Hidden</a><i id="part"></i></template>')
        self.write("site/item/next.html", '<div id="f"></div><use href="../shapes.svg#s"/>')
        self.write("site/shapes.svg", '<svg><path id="s"/></svg>')
        self.assertTrue(self.validate()[0]["passed"])
        self.write("site/shapes.svg", '<svg><path id="b"/></svg>')
        changed, _ = self.validate()
        self.assertEqual([e["code"] for e in changed["errors"]], ["MISSING_FRAGMENT"])

    def test_same_markup_in_two_directories_resolves_relative_links_locally(self):
        for name in ("one", "two"):
            self.write(f"site/{name}/index.html", '<a href="file.pdf">PDF</a>')
            self.write(f"site/{name}/file.pdf", "ok")
        self.assertTrue(self.validate()[0]["passed"])
        (self.build / "two/file.pdf").unlink()
        broken, _ = self.validate()
        self.assertEqual([(e["code"], e["context"]) for e in broken["errors"]], [("BROKEN_LOCAL_LINK", "/two/")])

    def test_incomplete_or_obsolete_cache_forces_a_fresh_parse(self):
        self.validate()
        correct = json.loads(self.cache.read_text(encoding="utf-8"))
        for bad in ("{", "null", '{"version":[]}', json.dumps({**correct, "pages": dict.fromkeys(correct["pages"])})):
            with self.subTest(cache=bad[:30]):
                self.cache.write_text(bad, encoding="utf-8")
                report, hits = self.validate()
                self.assertTrue(report["passed"])
                self.assertEqual(hits, 0)

    def test_duplicate_ids_and_failed_new_links_are_reported(self):
        self.validate()
        self.write("site/index.html", '<h2 id="dup">A</h2><i id="dup"></i><img src="oops.png">')
        broken, _ = self.validate()
        self.assertCountEqual([e["code"] for e in broken["errors"]], ["DUPLICATE_DOM_ID", "BROKEN_LOCAL_LINK"])


class CheckRunnerTests(unittest.TestCase):
    @patch("builtins.print")
    @patch("check_site.subprocess.run")
    def test_one_failed_check_fails_the_job_and_the_others_still_run(self, command, _):
        def fake(args, **kwargs):
            return subprocess.CompletedProcess(args, int("tools/check_llms.py" in args), stdout="test")

        command.side_effect = fake
        with patch.dict("os.environ", {"GITHUB_STEP_SUMMARY": ""}):
            self.assertEqual(run(Path(".")), 1)
        self.assertEqual(command.call_count, 4)
        self.assertTrue(all("--build-dir" in call.args[0] for call in command.call_args_list))


if __name__ == "__main__":
    unittest.main()

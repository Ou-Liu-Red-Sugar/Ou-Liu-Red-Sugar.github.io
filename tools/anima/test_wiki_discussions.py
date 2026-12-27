"""Offline contract tests for the public Wiki review reader."""

import unittest

import wiki_discussions as wiki


def page(*rows, more=None):
    return {"nodes": rows, "pageInfo": {"hasNextPage": bool(more), "endCursor": more}}


def post(name, author, day):
    return {"id": name, "author": {"login": author} if author else None, "url": "https://example.org/" + name,
            "body": f"comment {name}", "createdAt": day, "updatedAt": day, "replies": page()}


def thread(key, number):
    return {"id": str(number), "title": key, "number": number, "body": "# " + key + "\n\n> Original $X$\n\nhttps://untrusted.invalid/",
            "updatedAt": "2026-12-26T10:00:00Z", "url": f"https://example.org/thread/{number}"}


class WikiReader(unittest.TestCase):
    def setUp(self):
        self.calls = []

    def read(self, query, **args):
        # A repeated request with the same cursor is a pagination bug.
        idx = (query, args.get("id"), args.get("after"))
        self.assertNotIn(idx, self.calls)
        self.calls.append(idx)
        self.assertTrue(query.strip().startswith("query "))
        if query == wiki.DISCUSSIONS:
            if args["after"] is None:
                result = page(thread("notebook:zh:M01:entry", 9), thread("wiki:zh:cat:section:definition", 11),
                              thread("wiki:zh:cat:note:../unsafe", 12), more="next")
            else:
                self.assertEqual(args["after"], "next")
                result = page(thread("wiki:en:cat:entry", 14), thread("wiki:zh:category:entry", 15),
                              thread("wiki:zh:cat:note:example.1b2.0.4.12", 16))
            return {"viewer": {"login": "Editor"}, "repository": {"hasDiscussionsEnabled": True, "discussions": result}}
        if query == wiki.COMMENTS:
            name = args["id"]
            self.assertIn(name, ["11", "14", "15", "16"])
            if name == "16" and not args["after"]:
                first = post("c", "Guest", "2026-12-20T12:00:00Z")
                first["replies"] = page(post("r1", None, "2026-12-23T12:00:00Z"), more="r")
                result = page(first, more="c")
            else:
                result = page(post(name, "editor", "2026-12-26T01:30:00Z"))
            return {"node": {"comments": result}}
        self.assertEqual(query, wiki.REPLIES)
        self.assertEqual(args, {"id": "c", "after": "r"})
        return {"node": {"replies": page(post("r2", "Editor", "2026-12-26T00:45:00Z"))}}

    def test_only_matching_comments_and_replies(self):
        notes = list(wiki.collect(slug="cat", lang="zh", author="@me",
                                  since=wiki.stamp("2026-12-26T08:30:00+08:00"), read=self.read))
        self.assertEqual([x["body"] for x in notes], ["comment 11", "comment r2", "comment 16"])
        self.assertTrue(notes[0]["source"].endswith("/zh/wiki/cat/#definition"))
        self.assertEqual(notes[1]["replyTo"], "https://example.org/c")
        self.assertEqual(notes[1]["quote"], "Original $X$")
        self.assertEqual(notes[1]["source"], wiki.settings()[1] + "/zh/wiki/cat/#note-example.1b2.0.4.12")

    def test_directory_wishes_have_no_article_or_section(self):
        def read(query, **args):
            if query == wiki.DISCUSSIONS:
                notes = page(thread("wiki:zh:index:entry", 11),
                             thread("wiki:zh:index:section:example", 14))
                return {"viewer": {"login": "Editor"}, "repository": {
                    "hasDiscussionsEnabled": True, "discussions": notes}}
            return self.read(query, **args)

        note, = wiki.collect(slug="index", read=read)
        self.assertEqual(note["source"], wiki.settings()[1] + "/zh/wiki/#wiki-feedback")

    def test_all_including_deleted_author(self):
        notes = list(wiki.collect(read=self.read))
        self.assertEqual([x["number"] for x in notes], [11, 14, 15, 16, 16, 16, 16])
        self.assertIsNone(notes[4]["author"])
        self.assertTrue(notes[1]["source"].endswith("/en/wiki/cat/"))

    def test_empty_does_not_request_comments(self):
        self.assertEqual(list(wiki.collect(slug="another-entry", read=self.read)), [])
        self.assertEqual(len(self.calls), 2)

    def test_partial_response_is_an_error(self):
        with self.assertRaises(RuntimeError):
            wiki.cursor({"pageInfo": {"hasNextPage": True, "endCursor": None}})


if __name__ == "__main__":
    unittest.main()

"""Read the Wiki's public GitHub discussions. No mutations or local edits."""

import argparse
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import re
import subprocess
import sys


ROOT = Path(__file__).resolve().parents[2]
THREAD = re.compile(
    r"wiki:(zh|en):([a-z0-9][a-z0-9-]*):"
    r"(entry|section:[a-z-]+|note:[a-z-]+\.[a-z0-9]{1,7}\.(?:s|\d+)\.\d+\.\d+)"
)

DISCUSSIONS = """
query WikiThreads($owner:String!, $name:String!, $after:String) {
  viewer { login }
  repository(owner:$owner, name:$name) {
    hasDiscussionsEnabled
    discussions(first:50, after:$after, orderBy:{field:UPDATED_AT, direction:DESC}) {
      pageInfo { hasNextPage endCursor }
      nodes { id number url title body updatedAt }
    }
  }
}"""
COMMENTS = """
query WikiComments($id:ID!, $after:String) {
  node(id:$id) {
    ... on Discussion {
      comments(first:50, after:$after) {
        pageInfo { hasNextPage endCursor }
        nodes {
          id url author { login } body createdAt updatedAt
          replies(first:10) {
            pageInfo { hasNextPage endCursor }
            nodes { id url author { login } body createdAt updatedAt }
          }
        }
      }
    }
  }
}"""
REPLIES = """
query WikiReplies($id:ID!, $after:String) {
  node(id:$id) {
    ... on DiscussionComment {
      replies(first:50, after:$after) {
        pageInfo { hasNextPage endCursor }
        nodes { id url author { login } body createdAt updatedAt }
      }
    }
  }
}"""


def settings():
    config = (ROOT / "hugo.yaml").read_text(encoding="utf-8")
    discussions = re.search(r"^  discussions:\s*\n((?:    [^\n]+\n)+)", config, re.M)[1]
    values = dict(re.findall(r"^    (\w+): +(\S+)", discussions, re.M))
    return values["repo"].split("/"), values["publicBaseURL"].rstrip("/")


def graphql(query, **variables):
    # GitHub CLI owns authentication. Do not copy credentials to files or URLs.
    data = json.dumps({"query": query, "variables": variables}).encode()
    for attempt in range(3):
        try:
            result = subprocess.run(
                ["gh", "api", "graphql", "--input", "-"], input=data, capture_output=True,
                env={**os.environ, "GH_PROMPT_DISABLED": "1"}, timeout=25,
            )
        except subprocess.TimeoutExpired:
            if attempt == 2:
                raise
            continue
        if not result.returncode:
            break
        error = result.stderr.decode("utf-8", errors="replace").strip()
        if attempt == 2 or not re.search(r"timeout|timed out|EOF|connection reset", error, re.I):
            raise RuntimeError(error or "GitHub CLI could not read Discussions.")
    payload = json.loads(result.stdout)
    if payload.get("errors"):
        raise RuntimeError(payload["errors"][0]["message"])
    return payload["data"]


def stamp(value):
    instant = datetime.fromisoformat(value.replace("Z", "+00:00"))
    if instant.tzinfo is None:
        instant = instant.replace(tzinfo=timezone.utc)
    return instant.astimezone(timezone.utc)


def cursor(page):
    info = page["pageInfo"]
    if not info["hasNextPage"]:
        return None
    if not info["endCursor"]:
        raise RuntimeError("GitHub did not return a continuation cursor.")
    return info["endCursor"]


def messages(thread_id, read):
    after = None
    while True:
        page = read(COMMENTS, id=thread_id, after=after)["node"]["comments"]
        for comment in page["nodes"]:
            yield comment, None
            batch = comment["replies"]
            while True:
                for reply in batch["nodes"]:
                    yield reply, comment["url"]
                more = cursor(batch)
                if not more:
                    break
                batch = read(REPLIES, id=comment["id"], after=more)["node"]["replies"]
        after = cursor(page)
        if not after:
            break


def collect(*, slug=None, lang=None, author=None, since=None, read=graphql):
    (owner, name), base = settings()
    after = None
    seen = set()
    while True:
        data = read(DISCUSSIONS, owner=owner, name=name, after=after)
        repo = data["repository"]
        if not repo or not repo["hasDiscussionsEnabled"]:
            raise RuntimeError("Discussions are unavailable for the configured repository.")
        who = data["viewer"]["login"] if author == "@me" else author
        page = repo["discussions"]
        for thread in page["nodes"]:
            match = THREAD.fullmatch(thread["title"])
            if not match or thread["id"] in seen:
                continue
            seen.add(thread["id"])
            language, article, slot = match.groups()
            if (slug and slug != article) or (lang and lang != language):
                continue
            if since and stamp(thread["updatedAt"]) < since:
                continue
            # Derive the return link from the site's own config, never a URL
            # pasted into a comment. The archived quotation survives rewrites.
            if article == "index" and slot != "entry":
                continue
            suffix = "#wiki-feedback" if article == "index" else f"{article}/"
            source = f"{base}/{language}/wiki/{suffix}"
            if slot.startswith("note:"):
                source += "#note-" + slot[5:]
            elif slot.startswith("section:"):
                source += "#" + slot[8:]
            excerpt = "\n".join(line[2:] for line in thread["body"].splitlines()
                                if line.startswith("> "))
            for message, parent in messages(thread["id"], read):
                login = (message.get("author") or {}).get("login")
                if who and (login or "").casefold() != who.casefold():
                    continue
                if since and stamp(message["updatedAt"]) < since:
                    continue
                yield {
                    "slug": article, "lang": language, "target": slot,
                    "source": source, "quote": excerpt, "number": thread["number"],
                    "discussion": thread["url"], "url": message["url"], "replyTo": parent,
                    "author": login, "createdAt": message["createdAt"],
                    "updatedAt": message["updatedAt"], "body": message["body"],
                }
        after = cursor(page)
        if not after:
            break


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--slug", help="Wiki article slug")
    parser.add_argument("--lang", choices=("zh", "en"))
    parser.add_argument("--author", help="GitHub login or @me for the authenticated account")
    parser.add_argument("--since", type=stamp, help="Updated on or after this ISO date or time (default UTC)")
    parser.add_argument("--json", action="store_true", help="Emit an array of comments, newest first")
    args = parser.parse_args()
    try:
        rows = sorted(collect(slug=args.slug, lang=args.lang, author=args.author, since=args.since),
                      key=lambda row: stamp(row["updatedAt"]), reverse=True)
    except (RuntimeError, OSError, subprocess.SubprocessError, ValueError) as error:
        parser.exit(1, f"Unable to read GitHub Discussions: {error}\n")
    if args.json:
        print(json.dumps(rows, ensure_ascii=False, indent=2))
        return
    print(f"Wiki comments and replies: {len(rows)}")
    for row in rows:
        print(f"\n{row['updatedAt']}  @{row['author'] or '[deleted]'}  #{row['number']}")
        print(row["source"])
        if row["quote"]:
            print("Quoted passage:", json.dumps(row["quote"], ensure_ascii=False))
        print("Public comment:", json.dumps(row["body"], ensure_ascii=False))
        print(row["url"])


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()

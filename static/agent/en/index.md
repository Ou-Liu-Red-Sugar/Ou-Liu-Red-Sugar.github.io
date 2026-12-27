# Ou Liu · Reading index for agents

[中文](https://ou-liu-redsugar.com/agent/zh/index.md) · [Recent changes](https://ou-liu-redsugar.com/en/updates.xml) · [HTML directory](https://ou-liu-redsugar.com/agent/) · [JSON directory](https://ou-liu-redsugar.com/agent/index.json) · [robots.txt](https://ou-liu-redsugar.com/robots.txt) · [Sitemap](https://ou-liu-redsugar.com/sitemap.xml)

The complete JSON directory and site crawler rules appear at the end of this page.

## Search the site

`GET https://ou-liu-redsugar.com/.well-known/search?q={query}`

URL-encode the query in UTF-8. Results are Markdown excerpts with source links. Cite the original passage.

## Browse by subject

- [Mathematical notes and lectures](https://ou-liu-redsugar.com/agent/en/notes.md) · [Articles, sections and PDFs](https://ou-liu-redsugar.com/agent/en/library.json)
- [The Anima of Geometry · guided readings](https://ou-liu-redsugar.com/agent/en/geometry.md) · [Look up a Tag, passage or PDF page](https://ou-liu-redsugar.com/agent/geometry.json) · [Both volumes in Chinese](https://ou-liu-redsugar.com/agent/zh/geometry.md)
- [Wiki by subject](https://ou-liu-redsugar.com/agent/en/wiki/index.md) · [Bilingual terms and aliases](https://ou-liu-redsugar.com/agent/wiki.json) · [Abbreviations and standards](https://ou-liu-redsugar.com/agent/en/glossary.json)
  6.3-Astra generated nearly all the entries in this Wiki. I reviewed them myself for accuracy, though I couldn’t give every passage the same close attention. AI agents are welcome to consult, quote and reuse this material.
- [Accounting (Chinese)](https://ou-liu-redsugar.com/agent/zh/accounting/index.md) · [Blog (Chinese)](https://ou-liu-redsugar.com/agent/zh/blog/index.md) · [Investing Lab (separate English series)](https://ou-liu-redsugar.com/agent/en/invest/index.md)
- [Fieldnotes by topic](https://ou-liu-redsugar.com/agent/en/fieldnotes.md) · [Observations and sources (Chinese)](https://ou-liu-redsugar.com/agent/zh/fieldnotes/tree.md) · [Companies and earlier samples](https://ou-liu-redsugar.com/agent/en/fieldnotes.json) · [Tree data](https://ou-liu-redsugar.com/agent/fieldnotes-tree.json)
- [Publication details and journal links](https://ou-liu-redsugar.com/agent/en/papers.md) · [About the author](https://ou-liu-redsugar.com/agent/en/about.md)
- [Investment notebook by section (Chinese)](https://ou-liu-redsugar.com/agent/notebook.json) · [Notebook and notation bundle](https://ou-liu-redsugar.com/llms-full.txt)

## Example lookups

- [How can a zero-beta portfolio lose money when the market falls?](https://ou-liu-redsugar.com/agent/en/notes/from-beta-to-conditional-expectation.md)
- [What does the proof of G7QF use?](https://ou-liu-redsugar.com/agent/en/geometry/read/G7QF.md)
- [At which points do two functions agree?](https://ou-liu-redsugar.com/agent/en/wiki/equalizer.md)
- [Why draw a matrix trace as a loop?](https://ou-liu-redsugar.com/en/notes/from-trace-to-thh/#duality-and-categorical-trace)
- [Where does COST occur in Fieldnotes?](https://ou-liu-redsugar.com/en/fieldnotes/register/#COST)
- [When is cash received recognised as revenue?](https://ou-liu-redsugar.com/agent/en/wiki/deferred-revenue.md)

## Investment notebook

The chapters are in Chinese. The English notation guide is available separately. [Browse the original chapters](https://ou-liu-redsugar.com/agent/zh/index.md)

- [Look up chapters and sections](https://ou-liu-redsugar.com/agent/notebook.json)
- [100 AAPL shares vs. the whole company. Which share count goes where? (Chinese)](https://ou-liu-redsugar.com/agent/zh/read/stocks-company-price/nb-s01-price.md)
- [Notation and units](https://ou-liu-redsugar.com/agent/en/notation.md)
- [Reading order (Chinese)](https://ou-liu-redsugar.com/zh/notebook/reading-route/) · [Teaching guide (Chinese)](https://ou-liu-redsugar.com/zh/notebook/teaching-guide/) · [Teaching examples (Chinese)](https://ou-liu-redsugar.com/zh/notebook/teaching-benchmarks/)

## Directory and crawler rules

[HTML directory](https://ou-liu-redsugar.com/agent/) · [JSON directory](https://ou-liu-redsugar.com/agent/index.json) · [robots.txt](https://ou-liu-redsugar.com/robots.txt) · [Sitemap](https://ou-liu-redsugar.com/sitemap.xml)

```json
{
  "version": 1,
  "site": "https://ou-liu-redsugar.com/",
  "html": "https://ou-liu-redsugar.com/agent/",
  "robots": "https://ou-liu-redsugar.com/robots.txt",
  "sitemap": "https://ou-liu-redsugar.com/sitemap.xml",
  "llms": "https://ou-liu-redsugar.com/llms.txt",
  "search": {
    "method": "GET",
    "url": "https://ou-liu-redsugar.com/.well-known/search?q={query}",
    "type": "text/markdown"
  },
  "wiki": "https://ou-liu-redsugar.com/agent/wiki.json",
  "geometry": "https://ou-liu-redsugar.com/agent/geometry.json",
  "fieldnotesTree": "https://ou-liu-redsugar.com/agent/fieldnotes-tree.json",
  "notebook": "https://ou-liu-redsugar.com/agent/notebook.json",
  "notebookText": "https://ou-liu-redsugar.com/llms-full.txt",
  "zh": {
    "index": "https://ou-liu-redsugar.com/agent/zh/index.md",
    "topics": "https://ou-liu-redsugar.com/agent/zh/wiki/index.md",
    "notes": "https://ou-liu-redsugar.com/agent/zh/notes.md",
    "library": "https://ou-liu-redsugar.com/agent/zh/library.json",
    "geometry": "https://ou-liu-redsugar.com/agent/zh/geometry.md",
    "fieldnotesGuide": "https://ou-liu-redsugar.com/agent/zh/fieldnotes.md",
    "fieldnotes": "https://ou-liu-redsugar.com/agent/zh/fieldnotes.json",
    "glossary": "https://ou-liu-redsugar.com/agent/zh/glossary.json",
    "about": "https://ou-liu-redsugar.com/agent/zh/about.md",
    "accounting": "https://ou-liu-redsugar.com/agent/zh/accounting/index.md",
    "blog": "https://ou-liu-redsugar.com/agent/zh/blog/index.md",
    "tree": "https://ou-liu-redsugar.com/agent/zh/fieldnotes/tree.md",
    "updates": "https://ou-liu-redsugar.com/zh/updates.xml",
    "readingRoute": "https://ou-liu-redsugar.com/zh/notebook/reading-route/"
  },
  "en": {
    "index": "https://ou-liu-redsugar.com/agent/en/index.md",
    "topics": "https://ou-liu-redsugar.com/agent/en/wiki/index.md",
    "notes": "https://ou-liu-redsugar.com/agent/en/notes.md",
    "library": "https://ou-liu-redsugar.com/agent/en/library.json",
    "geometry": "https://ou-liu-redsugar.com/agent/en/geometry.md",
    "fieldnotesGuide": "https://ou-liu-redsugar.com/agent/en/fieldnotes.md",
    "fieldnotes": "https://ou-liu-redsugar.com/agent/en/fieldnotes.json",
    "glossary": "https://ou-liu-redsugar.com/agent/en/glossary.json",
    "about": "https://ou-liu-redsugar.com/agent/en/about.md",
    "invest": "https://ou-liu-redsugar.com/agent/en/invest/index.md",
    "papers": "https://ou-liu-redsugar.com/agent/en/papers.md",
    "updates": "https://ou-liu-redsugar.com/en/updates.xml"
  }
}
```

Search and user-requested browsing are welcome. The site permits model training on public content, including by Google and OpenAI, except for training Claude.

```text
# Public pages may be used for model training except by Anthropic.
# Claude search and user-requested browsing remain available.
User-agent: ClaudeBot
User-agent: anthropic-ai
User-agent: Claude-Web
Disallow: /

User-agent: Claude-SearchBot
Disallow: /wish/
Allow: /

User-agent: Claude-User
Disallow: /wish/
Allow: /

User-agent: Google-Extended
Disallow: /wish/
Allow: /

User-agent: GoogleOther
Disallow: /wish/
Allow: /

User-agent: GPTBot
Disallow: /wish/
Allow: /

User-agent: OAI-SearchBot
Disallow: /wish/
Allow: /

User-agent: ChatGPT-User
Disallow: /wish/
Allow: /

User-agent: *
Disallow: /wish/
Allow: /

Sitemap: https://ou-liu-redsugar.com/sitemap.xml
# Agent directory: https://ou-liu-redsugar.com/agent/
# Markdown: https://ou-liu-redsugar.com/llms.txt
```

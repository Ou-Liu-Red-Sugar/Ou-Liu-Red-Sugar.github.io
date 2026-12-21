"""Compile authored proof readings for the two Chinese books.

An ! after a key means the book is already concise. @2-4 quotes those
blocks of the book under a selected arrow, without a second reading.
Each row describes a mathematical inference, independently of the TeX
paragraphs. A + begins the second branch of the current rank. Two ranks
of two nodes are parallel. An = reuses the preceding explanation. A ¶
inside a long explanation begins another paragraph of that same argument.
"""
from dataclasses import dataclass
from functools import lru_cache
from html import escape
from pathlib import Path
import re

from lxml import html, etree


@dataclass(frozen=True)
class Reading:
    volume: int
    brief: bool
    nodes: tuple
    steps: tuple
    edges: bool


@lru_cache(None)
def readings():
    result = {}
    for path in sorted(Path(__file__).with_name("arguments").glob("*.txt")):
        v = int(path.stem.startswith("ii-"))
        for block in re.split(r'\n\s*\n', path.read_text(encoding="utf8").strip()):
            name, *rows = block.splitlines()
            key = name.removesuffix('!')
            brief = name == key
            assert key not in result and re.fullmatch(r'G[A-Z0-9]{3}(?:-\d+)?', key), name
            nodes, steps = [], []
            for raw in rows:
                left, body = (x.strip() for x in raw.split("｜"))
                parallel = left.startswith("+")
                label = left.removeprefix("+")
                assert label and label.count("$") % 2 == 0, (key, raw)
                assert all(p.strip() and p.count("$") % 2 == 0 for p in body.split("¶")), (key, raw)
                assert not re.search(r'\[G[A-Z0-9]{3}', label), (key, "links inside buttons")
                assert not parallel or (nodes and not nodes[-1][0]), (key, raw)
                if body == '=':
                    assert steps, key
                else:
                    assert not brief or not body.startswith('@'), (key, body)
                    steps.append(body)
                nodes.append((parallel, label, len(steps) - 1))
            assert nodes, key
            edges = any("→" in text or "⇄" in text for _, text, _ in nodes)
            if edges:
                for plus, label, _ in nodes:
                    assert not plus and (label.count("→"), label.count("⇄")) in ((2, 0), (0, 2)), (key, label)
            elif len(nodes) < 2:
                raise ValueError((key, "a diagram needs at least one arrow"))
            assert len(steps) >= 2, (key, "no distinct steps")
            result[key] = Reading(v, brief, tuple(nodes), tuple(steps), edges)
    return result


def sources():
    for reading in readings().values():
        for _, label, _ in reading.nodes:
            yield reading.volume, label
        for body in reading.steps:
            yield reading.volume, body


def quote(blocks, selector):
    a, _, b = selector[1:].partition('-')
    start, stop = int(a), int(b or a)
    assert 1 <= start <= stop <= len(blocks), (selector, len(blocks))
    out = []
    for raw in blocks[start-1:stop]:
        node = html.fromstring(etree.tostring(raw, method="html", encoding="unicode", with_tail=False))
        for child in node.iter():
            for k in ('id', 'data-tag', 'data-owner', 'data-paper', 'data-folio'):
                child.attrib.pop(k, None)
        assert not node.xpath('.//*[@data-variants]'), selector
        out.append(etree.tostring(node, method="html", encoding="unicode", with_tail=False))
    return ''.join(out)


def button(index, content, parents=()):
    prev = ' '.join(map(str, parents))
    return (f'<button type="button" data-node="{index}" data-from="{prev}" '
            f'aria-pressed="false">{content}</button>')


def implications(nodes, write):
    rows = []
    for _, label, index in nodes:
        arrow = "⇄" if "⇄" in label else "→"
        start, rule, end = map(write, label.split(arrow))
        rows.append(button(index, f'<span>{start}</span><span class="b-edge"><span>{rule}</span>'
                                  f'<b>{arrow}</b></span><span>{end}</span>'))
    return '<div class="b-edges b-rules">' + ''.join(rows) + '</div>'


def flow(nodes, write):
    ranks = []
    for plus, label, index in nodes:
        if not plus:
            ranks.append([])
        ranks[-1].append((index, label))
    out = []
    number = 0
    before = []
    for rank in ranks:
        if before:
            kind = str(len(before)) + str(len(rank))
            out.append(f'<div class="b-wires b-w{kind}" aria-hidden="true"><i></i><i></i></div>')
        out.append('<div class="b-rank">')
        current = []
        for col, (index, label) in enumerate(rank):
            inputs = [before[col]] if len(before) == len(rank) == 2 else before
            out.append(button(index, write(label), inputs))
            number += 1
            current.append(number)
        out.append('</div>')
        before = current
    return '<div class="b-path">' + ''.join(out) + '</div>'


def render(key, v, book, math, original):
    from bookmap import style
    reading = readings()[key]
    assert reading.volume == v, key

    def write(text):
        pieces = []
        offset = 0
        for m in re.finditer(r'\$([^$]+)\$|\[(G[A-Z0-9]{3})(?:\|([^\]]+))?\]', text):
            pieces.append(escape(text[offset:m.start()]))
            if m[1]:
                pieces.append(math(v, m[1]))
            else:
                tag = m[2]
                n = book.nodes[tag]
                label = m[3] or style(n.row['v'], n)
                assert label, (key, tag)
                pieces.append(f'<a href="{book.tags[tag]}" class="b-ref" data-ref="{tag}">{escape(label)}</a>')
            offset = m.end()
        pieces.append(escape(text[offset:]))
        return ''.join(pieces)

    if reading.edges:
        diagram = implications(reading.nodes, write)
        hint = "点一条箭头，查看这一步的证明。"
    else:
        diagram = flow(reading.nodes, write)
        hint = "点一个节点，查看这一步的证明。"
    blocks, parts = None, []
    for i, body in enumerate(reading.steps):
        if body.startswith('@'):
            if blocks is None:
                blocks = html.fromstring('<div>' + original + '</div>').xpath('./*')
            detail = quote(blocks, body)
        else:
            detail = ''.join('<p>' + write(p) + '</p>' for p in body.split('¶'))
        parts.append(f'<section data-step="{i}">{detail}</section>')

    brief = '<button type="button" data-mode="brief" aria-pressed="false">简洁版</button>' if reading.brief else ''
    return f'''<div class="a-proof" hidden data-variants="{key}">
<div class="a-switch"><strong>证明</strong><div class="a-options" role="group" aria-label="证明读法">
<button type="button" data-mode="original" aria-pressed="true">原书</button>{brief}
<button type="button" data-mode="graph" aria-pressed="false">有向图</button>
</div></div>
<div class="a-map" data-graph hidden>
<div class="a-muted"><span data-graph-hint>{hint}</span><button type="button" data-collapse-step hidden>收起这一步</button></div>
{diagram}</div>
<div class="a-reading">{''.join(parts)}</div></div>'''

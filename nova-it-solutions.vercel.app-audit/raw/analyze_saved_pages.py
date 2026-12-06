from __future__ import annotations

import json
from html.parser import HTMLParser
from pathlib import Path


ROOT = Path(__file__).parent
PAGES = ROOT / "pages"


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title = False
        self.in_title = False
        self.h1_count = 0
        self.h1_text = []
        self.heading_counts = {f"h{i}": 0 for i in range(1, 7)}
        self.in_heading = None
        self.headings = []
        self.description = None
        self.robots = None
        self.canonical = None
        self.og_title = None
        self.og_description = None
        self.jsonld = 0
        self.images = 0
        self.images_missing_alt_attr = 0
        self.images_empty_alt = 0
        self.links = []
        self.text = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "title":
            self.in_title = True
        if tag in self.heading_counts:
            self.heading_counts[tag] += 1
            if tag == "h1":
                self.h1_count += 1
            self.headings.append({"level": int(tag[1]), "text": ""})
            self.in_heading = len(self.headings) - 1
        if tag == "meta":
            key = (a.get("name") or a.get("property") or "").lower()
            value = a.get("content")
            if key == "description": self.description = value
            elif key == "robots": self.robots = value
            elif key == "og:title": self.og_title = value
            elif key == "og:description": self.og_description = value
        if tag == "link" and "canonical" in (a.get("rel") or "").lower().split():
            self.canonical = a.get("href")
        if tag == "script" and a.get("type", "").lower() == "application/ld+json":
            self.jsonld += 1
        if tag == "img":
            self.images += 1
            if "alt" not in a: self.images_missing_alt_attr += 1
            elif not (a.get("alt") or "").strip(): self.images_empty_alt += 1
        if tag == "a" and a.get("href"):
            self.links.append(a["href"])

    def handle_endtag(self, tag):
        if tag == "title": self.in_title = False
        if self.in_heading is not None and tag == f"h{self.headings[self.in_heading]['level']}": self.in_heading = None

    def handle_data(self, data):
        s = " ".join(data.split())
        if not s: return
        if self.in_title: self.title = (self.title + " " + s).strip() if self.title else s
        if self.in_heading is not None:
            self.headings[self.in_heading]["text"] = (self.headings[self.in_heading]["text"] + " " + s).strip()
            if self.headings[self.in_heading]["level"] == 1: self.h1_text.append(s)
        self.text.append(s)


def headers_for(path: Path):
    p = path.with_suffix(".headers")
    if not p.exists(): return None
    for line in p.read_text(errors="replace").splitlines():
        if line.startswith("HTTP/"):
            bits = line.split()
            if len(bits) > 1:
                try: return int(bits[1])
                except ValueError: pass
    return None


records = []
for path in sorted(PAGES.glob("*.html")):
    parser = PageParser()
    html = path.read_text(errors="replace")
    parser.feed(html)
    records.append({
        "file": path.name,
        "http_status": headers_for(path),
        "title": parser.title,
        "title_len": len(parser.title or ""),
        "meta_description": parser.description,
        "description_len": len(parser.description or ""),
        "canonical": parser.canonical,
        "robots_meta": parser.robots,
        "og_title": parser.og_title,
        "og_description": parser.og_description,
        "h1_count": parser.h1_count,
        "h1_text": " ".join(parser.h1_text),
        "heading_counts": parser.heading_counts,
        "headings": parser.headings,
        "jsonld_blocks": parser.jsonld,
        "images": parser.images,
        "images_missing_alt_attr": parser.images_missing_alt_attr,
        "images_empty_alt": parser.images_empty_alt,
        "links": parser.links,
        "visible_text_sample": " ".join(parser.text)[:1200],
    })

sitemap = ROOT / "sitemap-0.xml"
summary = {
    "method": "Manual bounded fetch of every URL listed in the site's sitemap-0.xml after checking robots.txt; bundled claude-seo crawler was unavailable.",
    "pages_crawled": len(records),
    "html_pages": len(records),
    "sitemap_urls": 12,
    "crawl_complete_for_sitemap": all(r["http_status"] == 200 for r in records),
    "crawl_complete": False,
    "coverage_note": "All sitemap URLs were fetched and internal static links were enumerated; the bundled BFS crawler was unavailable, so unsitemap-linked pages and dynamic routes were not exhaustively discovered.",
    "errors_count": sum(r["http_status"] != 200 for r in records),
    "robots_status": "ok",
    "crawl_blocked_reason": None,
    "truncated": False,
    "pages": records,
}
summary["internal_links"] = sorted({
    link.split("#", 1)[0].split("?", 1)[0]
    for record in records for link in record["links"]
    if link.startswith("/") and not link.startswith("//")
})
(ROOT / "crawl-summary.json").write_text(json.dumps(summary, indent=2, ensure_ascii=False) + "\n")
(ROOT / "homepage.json").write_text(json.dumps(next((r for r in records if r["file"] == "homepage.html"), {}), indent=2, ensure_ascii=False) + "\n")
print(json.dumps({"pages_crawled": summary["pages_crawled"], "errors_count": summary["errors_count"], "internal_links": summary["internal_links"], "pages": [{k: r[k] for k in ("file", "http_status", "title", "title_len", "description_len", "h1_count", "canonical", "jsonld_blocks", "images_missing_alt_attr", "images_empty_alt")} for r in records]}, indent=2, ensure_ascii=False))

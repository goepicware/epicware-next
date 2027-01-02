"""Check that FAQPage schema matches what crawlers can read in the server HTML.

Usage: python3 -I seo/tools/faq_check.py <urls.txt> [base-url]
base-url swaps https://www.epicware.ai for e.g. http://localhost:3000.
Exits 1 if any page fails to load or has a question or answer missing from its HTML.
"""
import html
import json
import re
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor

SITE = "https://www.epicware.ai"
WORKERS = 6
TIMEOUT_S = 60
ANSWER_PREFIX = 60  # visible answers may contain links, so compare the opening only


def normalise(value):
    text = value if isinstance(value, str) else ""
    return re.sub(r"[^a-z0-9]+", "", html.unescape(re.sub(r"<[^>]+>", "", text)).lower())


def questions(node):
    if isinstance(node, list):
        for item in node:
            yield from questions(item)
    elif isinstance(node, dict):
        if node.get("@type") == "Question":
            yield node.get("name", ""), (node.get("acceptedAnswer") or {}).get("text", "")
        for item in node.values():
            yield from questions(item)


def check(url):
    try:
        request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        page = urllib.request.urlopen(request, timeout=TIMEOUT_S).read().decode("utf-8", "replace")
        blocks = re.findall(r"<script[^>]*ld\+json[^>]*>(.*?)</script>", page, re.S)
        found = [qa for block in blocks for qa in questions(json.loads(block))]
    except Exception as error:  # report the page and keep checking the rest
        return {"url": url, "error": str(error)}
    body = normalise(re.sub(r"<(script|style).*?</\1>", "", page, flags=re.S))
    return {
        "url": url,
        "total": len(found),
        "questions": [q for q, _ in found if normalise(q) not in body],
        "answers": [q for q, a in found if normalise(a)[:ANSWER_PREFIX] not in body],
    }


def main():
    urls = open(sys.argv[1], encoding="utf-8").read().split()
    base = sys.argv[2].rstrip("/") if len(sys.argv) > 2 else SITE
    with ThreadPoolExecutor(WORKERS) as pool:
        results = list(pool.map(check, [url.replace(SITE, base, 1) for url in urls]))
    errors = [r for r in results if "error" in r]
    pages = [r for r in results if r.get("total")]
    bad = [r for r in pages if r["questions"] or r["answers"]]
    for r in errors:
        print("ERROR", r["url"], r["error"])
    for r in bad:
        print(f"{r['total']} in schema, missing from HTML: {len(r['questions'])} questions, {len(r['answers'])} answers  {r['url']}")
    print(f"{len(pages)} pages with FAQ schema, {sum(r['total'] for r in pages)} questions, "
          f"{sum(len(r['answers']) for r in bad)} answers missing on {len(bad)} pages")
    sys.exit(1 if bad or errors else 0)


if __name__ == "__main__":
    main()

"""Check that every hreflang link is returned by the page it points at.

Google ignores hreflang pairs that only go one way.

Usage: python3 -I seo/tools/hreflang_check.py <urls.txt> [base-url]
base-url swaps https://www.epicware.ai for e.g. http://localhost:3000.
Exits 1 if a page fails to load or a link's target is not in urls.txt,
doesn't link back, or the page leaves itself out of its own set.
"""
import re
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor

SITE = "https://www.epicware.ai"
WORKERS = 6
TIMEOUT_S = 60


def attribute(tag, name):
    match = re.search(rf'\b{name}="([^"]*)"', tag, re.I)
    return match.group(1) if match else None


def languages(url, base):
    try:
        request = urllib.request.Request(url.replace(SITE, base, 1), headers={"User-Agent": "Mozilla/5.0"})
        page = urllib.request.urlopen(request, timeout=TIMEOUT_S).read().decode("utf-8", "replace")
    except Exception as error:  # report the page and keep checking the rest
        return url, None, str(error)
    tags = [t for t in re.findall(r"<link\b[^>]*>", page) if attribute(t, "hreflang")]
    return url, {attribute(t, "hreflang"): attribute(t, "href").rstrip("/") for t in tags}, None


def problems(url, links, pages):
    if links and url not in links.values():
        yield "not in its own set"
    for code, target in links.items():
        if target not in pages:
            yield f"{code} -> {target} is not a loaded sitemap page"
        elif url not in pages[target].values():
            yield f"{code} -> {target} doesn't link back"


def main():
    urls = [u.rstrip("/") for u in open(sys.argv[1], encoding="utf-8").read().split()]
    base = sys.argv[2].rstrip("/") if len(sys.argv) > 2 else SITE
    with ThreadPoolExecutor(WORKERS) as pool:
        results = list(pool.map(lambda url: languages(url, base), urls))
    errors = [(url, error) for url, _, error in results if error]
    pages = {url: links for url, links, error in results if not error}
    bad = [(url, p) for url, links in pages.items() for p in problems(url, links, pages)]
    for url, detail in errors + bad:
        print("PROBLEM", url, detail)
    print(f"{len(pages)} pages loaded, {sum(1 for links in pages.values() if links)} with hreflang, "
          f"{len(bad)} hreflang problems, {len(errors)} load errors")
    sys.exit(1 if bad or errors else 0)


if __name__ == "__main__":
    main()

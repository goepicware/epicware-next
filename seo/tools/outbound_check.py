"""Check the external links on every sitemap page.

Usage: python3 -I seo/tools/outbound_check.py <urls.txt> [base-url]
base-url swaps https://www.epicware.ai for e.g. http://localhost:3000.
DEAD   = 404 or 410: replace the link (exit 1).
MOVED  = lands on another URL: check the new page still supports the claim.
MANUAL = blocked, timed out or reset: open it in a browser before calling it dead.
"""
import html
import re
import subprocess
import sys
import urllib.request
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor

SITE = "https://www.epicware.ai"
IGNORED = ("epicware.ai", "wa.me/")
FALSE_404_HOSTS = ("ftc.gov",)  # answers 404 to scripts, loads in a browser
PAGE_WORKERS = 6
LINK_WORKERS = 20
TIMEOUT_S = 12
USER_AGENT = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0 Safari/537.36"


def external_links(url, base):
    request = urllib.request.Request(url.replace(SITE, base, 1), headers={"User-Agent": USER_AGENT})
    page = urllib.request.urlopen(request, timeout=60).read().decode("utf-8", "replace")
    links = {html.unescape(h) for h in re.findall(r'<a\b[^>]*href="(https?://[^"]+)"', page)}
    return url, {link for link in links if not any(part in link for part in IGNORED)}


def check(link):
    command = ["curl", "-sL", "-o", "/dev/null", "-m", str(TIMEOUT_S), "-A", USER_AGENT,
               "-w", "%{http_code} %{url_effective}", "--", link]
    code, _, final = subprocess.run(command, capture_output=True, text=True).stdout.partition(" ")
    if code in ("404", "410") and not any(host in link for host in FALSE_404_HOSTS):
        return "DEAD", code, link
    if code != "200":
        return "MANUAL", code, link
    if final.split("?")[0].rstrip("/") != link.split("?")[0].rstrip("/"):
        return "MOVED", final.split("?")[0], link
    return "OK", code, link


def main():
    urls = open(sys.argv[1], encoding="utf-8").read().split()
    base = sys.argv[2].rstrip("/") if len(sys.argv) > 2 else SITE
    sources = defaultdict(list)
    with ThreadPoolExecutor(PAGE_WORKERS) as pool:
        for url, links in pool.map(lambda u: external_links(u, base), urls):
            for link in links:
                sources[link].append(url.replace(SITE, "") or "/")
    with ThreadPoolExecutor(LINK_WORKERS) as pool:
        results = sorted(pool.map(check, sources))
    for status, detail, link in results:
        if status != "OK":
            print(status, detail, link, "| on", ", ".join(sources[link][:3]))
    dead = sum(1 for status, _, _ in results if status == "DEAD")
    print(f"{len(urls)} pages, {len(results)} external links, {dead} dead")
    sys.exit(1 if dead else 0)


if __name__ == "__main__":
    main()

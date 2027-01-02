# seo/

State for the daily SEO autopilot (scheduled task `epicware-seo-autopilot`). Read `context.md` first.

Health check:

    python3 -I seo/tools/crawl.py <urls.txt> <out.json>   # urls.txt = one sitemap URL per line
    python3 -I seo/tools/report.py <out.json>
    python3 -I seo/tools/faq_check.py <urls.txt> [http://localhost:PORT]   # FAQ schema vs server HTML
    python3 -I seo/tools/hreflang_check.py <urls.txt> [http://localhost:PORT]   # hreflang links must be returned
    python3 -I seo/tools/outbound_check.py <urls.txt> [http://localhost:PORT]   # monthly: dead external links

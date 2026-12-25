# Portfolio SEO audit

Baseline: 25 December 2026, commit `d0185a8`. This English portfolio serves international recruiters, research labs, and technical collaborators. Its primary actions are viewing a case study, opening a CV or demo, and making contact.

React/Vite prerenders the homepage, 17 projects, two certificate pages, and a separate 404. Firebase serves them on `marwane-haddane.tech`. The public sitemap lists 20 URLs. The repository contains no private application routes. Preserve numeric project URLs because they already appear in the sitemap and have been shared.

| ID | Priority | Baseline evidence | Action and status |
| --- | --- | --- | --- |
| IDX-1 | P1 | Search Console showed two indexed pages and 18 discovered but unindexed URLs. URL Inspection confirmed the homepage was indexed. The inspected WeSecure URL had no crawl record. | Improve internal discovery and verify priority pages through URL Inspection. The report is an observation of Google's last processed data. |
| NAV-1 | P1 | The homepage exposed project links in raw HTML. Project pages sampled across cybersecurity, AI agents, and agricultural AI had zero links to other project pages. The return control required JavaScript. | Implemented native anchors for returning and relevant project links in the raw HTML. Verify through the build and the rendered page. |
| TAG-1 | P1 | Priority project titles gave only the project name plus the author. The homepage title implied a finished engineering qualification while About describes a student. | Added a plain-language topic to six project titles and aligned the homepage and profile card with the visible education details. |
| UX-1 | P1 | Lighthouse mobile flagged skipped headings on Feedia and accessible names on the homepage. Feedia's first gallery screenshot was its LCP element in the live run and began loading late. | Corrected heading levels and link/button names. Eager-load the first Feedia gallery screenshot and remeasure. |
| URL-1 | P2 | HTTP and slashless project URLs return 301. The preferred HTTPS pages match their absolute canonicals. The Firebase alias returns 200 with canonical markup and a JavaScript redirect. The `www` name did not resolve in this check. | Keep canonical references on the verified apex. Firebase Hosting aliases share a site configuration, so evaluate a host-specific permanent redirect separately before changing routing. |
| BOT-1 | Pass | Live sitemap and robots.txt returned 200. Sample pages had no noindex or X-Robots-Tag. A nonexistent project returned HTTP 404 with a noindex directive. | Keep sitemap, robots, and existing URL paths. |
| CWV-1 | P2 | No real-user Core Web Vitals were reported in Search Console. A mobile lab baseline is available. | Monitor field data if it appears. Compare repeated hosted runs for transport-sensitive improvements. |

The indexing report is a lagging measure, and discovery does not establish that Google found a page worth indexing. See [Google's crawl FAQ](https://developers.google.com/search/help/crawling-index-faq) and [crawlable link guidance](https://developers.google.com/search/docs/crawling-indexing/links-crawlable).

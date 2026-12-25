# SEO validation results

## Deterministic checks

- `npm run build` passed. The build created 21 HTML pages, including the 404. Vite retained its existing warning about the Three.js chunk size.
- `npm run verify` passed for all 20 public pages, covering headings, server-rendered content, canonical tags, structured-data parsing, and local links/assets.
- `npm run lint` passed. `git diff --check` found no whitespace errors.
- Every sitemap URL on the local preview returned 200 and matched its canonical path. The 20 pages had 20 unique titles. Fifteen pages exposed a Related projects navigation in raw HTML.
- The hosted baseline returned 301 from HTTP and the sampled slashless project URL. The HTTPS homepage, robots, sitemap, and sample project pages returned 200. An unknown project returned 404.
- Search Console confirmed the WeSecure and Feedia requests entered the priority crawl queue. This verifies submission only.

## Lighthouse 12.8.2

| Page and environment | Profile | SEO | Accessibility | Performance | LCP | TBT | CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Homepage, live baseline | Mobile | 100 | 97 | 85 | 2.6 s | 400 ms | 0 |
| Homepage, local preview | Mobile | 100 | 100 | 84 | 3.4 s | 230 ms | 0 |
| Feedia, live baseline | Mobile | 100 | 97 | 79 | 4.1 s | 300 ms | 0 |
| Feedia, local preview | Mobile | 100 | 100 | 84 | 4.2 s | 170 ms | 0 |
| Feedia, local preview | Desktop | 100 | 100 | 99 | 0.9 s | 0 ms | 0 |

One headless Chrome lab run per configuration. Live and loopback serving differ, so the table cannot attribute timing differences to code. Feedia's mobile LCP remains unresolved. TBT is a lab diagnostic and field INP was unavailable. Full JSON reports are stored locally under `artifacts.local/seo-zero-to-hero/`.

## Deployment pass

The optimized build passed build, lint, and the existing 20-page verifier. The result uses two stylesheets on project detail pages versus eight on the homepage. The Feedia network log contained no GSAP, Motion, or Three.js requests. No public image files changed.

The production smoke check verified 20 sitemap URLs with 200 responses, 20 unique titles and matching canonicals, and the new links on Feedia. A nonexistent project returned 404, and the live avatar, Feedia cover, and first Feedia gallery screenshot matched their repository files byte for byte.

| Optimized local preview, mobile | SEO | Accessibility | Performance | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Homepage, first run | 100 | 100 | 46 | 6.0 s | 2,020 ms | 0 |
| Homepage, repeat | 100 | 100 | 72 | 3.3 s | 720 ms | 0 |
| Feedia | 100 | 100 | 89 | 3.5 s | 140 ms | 0 |

Feedia's earlier local run was 4.2 s LCP and 170 ms TBT. Both optimized pages passed the browser console audit in the first run. The homepage timings varied, with Google Tag Manager accounting for the largest long tasks in its slower run. This sample does not establish a homepage speedup.

| Hosted mobile audit | Performance | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: |
| Homepage, before tag scheduling | 64 | 4.0 s | 930 ms | 0 |
| Homepage, final release | 74 | 4.0 s | 450 ms | 0 |
| Feedia, before tag scheduling | 68 | 4.8 s | 560 ms | 0.018 |
| Feedia, final release | 97 | 1.9 s | 170 ms | 0 |

Both final hosted runs scored 100 in Lighthouse SEO and accessibility, passed the console audit, and downloaded the same Tag Manager container successfully. The homepage's LCP still needs work. These are individual lab runs and do not establish field performance or analytics event coverage. Visits that end before the container starts can be undercounted.

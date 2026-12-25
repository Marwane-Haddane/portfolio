# SEO implementation changelog

| ID | Change | Verification |
| --- | --- | --- |
| NAV-1 | Replaced the project return button with a link to the same section. Added contextual links to existing case studies where the relationship is useful. | Raw preview HTML exposes links on 15 project pages. The build verifier checks that their destinations exist. |
| TAG-1 | Made titles for WeSecure, Feedia, MySoil, Moru, FleetSense, and LapTab specific to their purpose. Aligned the homepage and profile card with the current engineering student status. | Validated 20 unique titles and matching canonical paths from the preview sitemap. |
| UX-1 | Fixed the heading order on detail pages, corrected accessible names on the homepage, and requested Feedia's first gallery screenshot early. | Lighthouse no longer flagged the original accessibility issues in the sampled previews. The lab runs do not establish a loading improvement. |
| IDX-1 | Confirmed WeSecure and Feedia were not indexed in URL Inspection and requested a crawl of their existing production URLs. | Search Console displayed “Indexing requested” for both. Index status remains pending. |
| PERF-1 | Split the homepage JavaScript from project detail pages. Preload the modules needed for the rendered route and send only the relevant styles on detail pages. | The built project HTML preloads its detail module and shared runtime without loading GSAP or Motion. Gallery assets, the desktop background, and the homepage's existing effects retain their original quality. |
| PERF-2 | Defer the existing Google Tag Manager container until load and idle, early interaction, or a short timeout. The existing data layer remains available from the start. | Verified that the same container loads once through all start paths and that the first data layer event is queued before load. |

The production baseline for this pass was commit `d0185a8`. The updated build was deployed to Firebase Hosting and checked on `marwane-haddane.tech`. Canonicals, host routing, project URLs, and the set of 20 sitemap entries retain their existing behavior.

For a later production rollback, restore the prior Firebase Hosting release from its history. If a source rollback is also needed, revert the eventual SEO commit so the deployment and repository stay aligned.

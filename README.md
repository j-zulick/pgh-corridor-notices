# Pittsburgh Corridor Notices v0.1.0

Check a trip between the Oakland and Schenley Park approaches to Charles Anderson Bridge on Boulevard of the Allies. Download [pgh-corridor-notices-v0.1.0.zip](https://github.com/j-zulick/pgh-corridor-notices/releases/download/v0.1.0/pgh-corridor-notices-v0.1.0.zip) from the [v0.1.0 release](https://github.com/j-zulick/pgh-corridor-notices/releases/tag/v0.1.0) and check it against [SHA256SUMS](https://github.com/j-zulick/pgh-corridor-notices/releases/download/v0.1.0/SHA256SUMS). Extract it and open `pgh-corridor-notices.html` in a browser. It runs offline with no install.

| Try | Expected result |
| --- | --- |
| Archived City notices, walking, December 4, 2026 | Unknown access. The November 2026 estimate was superseded and the snapshot lacks a current clearance. |
| Archived City notices, walking, January 20, 2025 | Historical bridge-span closure. The City’s named pedestrian detour is linked. |
| Fictional partial closure, Oakland toward Schenley Park, walking | Only the Schenley Park approach is restricted from 09:00 through 14:59 Eastern in the exercise. Reverse direction or biking returns unknown. |
| Same fictional closure, step-free travel | The listed walking detour uses stairs. No step-free route is verified. |
| Fictional conflicting notices, biking | The two overlapping instructions are shown. The detour is withheld. |

## Coverage

The City of Pittsburgh is the issuing authority for the bridge records. The [vehicle closure history](https://www.pittsburghpa.gov/News-articles/Homepage/Construction-Begins-On-Charles-Anderson-Memorial-Bridge-Rehabilitation-Project) dates the vehicle closure to February 1, 2023. The [November 2024 City update](https://engage.pittsburghpa.gov/charles-anderson-bridge/november-2024-project-update) dates the pedestrian and bike closure to November 4 and lists the pedestrian detour. The [February 2026 City update](https://engage.pittsburghpa.gov/charles-anderson-bridge/february-2026-project-update) moves the earliest possible opening to 2028. The [July 22, 2026 City update](https://engage.pittsburghpa.gov/charles-anderson-bridge/july-2026-project-update) puts deck reconstruction in spring 2028. That work milestone gives no reopening date. The freeze date for replay is July 22. Any later trip shows unknown and keeps the older notices visible for context.

The July update was opened in a browser on December 4, 2026 ET to read its date and schedule. A separate command-line request failed at DNS lookup, so there is no scripted copy. The offline release uses the dated City records and original, clearly labeled exercises. No current field or turn-by-turn step-free check was available. The modeled corridor stops at the two bridge approaches. No separate Friends of the Riverfront or water-work notice substantiated an impact within those limits.

## Verify

Run `node --test check-corridor.mjs` from this directory. Maintained refresh, deduplication, stable event IDs, change tracking and a persistent last-known snapshot depend on evidence from a first pilot review.

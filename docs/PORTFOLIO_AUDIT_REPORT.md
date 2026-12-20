# Portfolio audit report

December 20, 2026. Live site: https://lucaseguna.vercel.app/

| Release item | Result |
|---|---|
| Commit | `c5fc9b0ca4ae910b90578b0767bdf8d18fe2cdcb` |
| GitHub | Fast-forward push to `main` of `egunalucasandrei-droid/My-Portfolio-Eguna` |
| Vercel | Existing project `my-portfolio-eguna`, automatic deployment `dpl_7k5ZCC7Ew5FXaUtrW19BSyUdJKnJ`, READY |
| Lint and production build | Passed |
| Type check | None. The project is JavaScript and has no type-check script |

The brief named the repository `My-Portfolio`. GitHub returns "not found" for that name. The configured remote and the Vercel project both use `My-Portfolio-Eguna`.

## Previous assistant's work

The uncommitted files matched the deployed version plus edits to ten source files and several images.

- **Done correctly:** both new projects, the Animated Documentary category, page titles for each collection, and the copy-email timer fix.
- **Incomplete:** the HISTORY BEYOND cover was a 2.9:1 strip in a 16:9 frame, so it showed bars above and below and a small title.
- **Regression:** that cover was a 2.7 MB PNG. It raised a full desktop scroll of the homepage from 1.5 MB to 4.1 MB.
- **Left out of the release:** whitespace-only edits, an unused thumbnail, an unrelated 1.5 MB image, and earlier test evidence. These files remain in the local folder.

## HISTORY BEYOND

The cover is now the full-size banner downloaded from the official YouTube channel. The original is 2048 × 1152, the same 16:9 shape as the card, so it fills the frame without bars, stretching or cropping. It is a 118 KB WebP. On touch screens, a decorative play icon covered the tagline; it is now off for this card. The link opens the correct channel.

## NurseLy Study

The card uses the supplied description and role. Next.js, React, TypeScript and Supabase were confirmed in the application's `package.json`. The feature text follows the application's public homepage. The link opens the live application.

## Bugs fixed

| Problem | Cause | Fix |
|---|---|---|
| Page froze while scrolling past Projects on desktop | Pinning the section changed its height by 0.2 px, which triggered a rebuild of every scroll animation | Size changes under 1 px are ignored |
| The "g" in "Eguna." and "Together" was cut off | Animation masks ended above the descender | Masks extend below the line |
| Oversized card images | Two PNG covers totalled 2.4 MB | Replaced with WebP totalling 124 KB |

## Performance

Desktop, 1440 × 900, 4× CPU slowdown, nine-second scroll of the whole homepage. Old and new versions alternated over three runs.

| Measure | Before | After (local and live) |
|---|---|---|
| Longest frame | 729–917 ms | 195–250 ms |
| Blocking time, median | 1,621 ms | 186 ms |

Blocking time varies with computer load. An earlier run against the live site measured 2,041 ms, with a longest frame of 222 ms. Mobile emulation did not show the freeze before and is broadly unchanged. No animations were removed.

## Tests on the live site

- Eight pages at 1920 × 1080, 1440 × 900, 1366 × 768, 1024 × 768, 768 × 1024, 430 × 932, 390 × 844, 375 × 812 and 360 × 800: 72 checks with no overflow, clipped heading or broken image.
- 35 interactions on desktop and 35 on mobile passed: navigation, filters, all 55 top videos, collection links, back navigation, photo preview, theme, motion, copy email, resume, and the three featured project links.
- Of 50 external links, checked before release, 49 returned 200. LinkedIn returned 999, its usual response to automated requests.
- No JavaScript console errors. One network request fails, described below.

## Remaining limitations

- **Web fonts do not load.** The Google Fonts address has been malformed since December 3 and returns HTTP 400, so visitors see system fonts. Correcting it would change the typography across the site, so it awaits the owner's decision.
- The reference image for the HISTORY BEYOND card was not available. The card follows the written requirements.
- Tests used Microsoft Edge and emulated mobile screens. Safari, Firefox, physical phones, video playback on external sites and signed-in NurseLy Study pages were not tested.

## Live screenshots

![Homepage](production-audit/home-1440.webp)
![Video section with HISTORY BEYOND selected](production-audit/home-reel-1440.webp)
![Projects section with NurseLy Study selected](production-audit/home-work-1440.webp)
![Video Editing Portfolio](production-audit/videos-1440.webp)
![All Projects](production-audit/projects-1440.webp)
![Top Performing Videos](production-audit/top-performing-videos-1440.webp)
![HISTORY BEYOND card, desktop](production-audit/history-card-1440.webp)
![NurseLy Study card, desktop](production-audit/nursely-card-1440.webp)
![Homepage, mobile](production-audit/home-390.webp)
![Video section, mobile](production-audit/home-reel-390.webp)
![HISTORY BEYOND card, mobile](production-audit/history-card-390.webp)
![NurseLy Study card, mobile](production-audit/nursely-card-390.webp)

# Top Performing Videos QA

## Source and data

The December 10, 2026 workbook `TikTok Video View Counts.xlsx` contains 55 distinct TikTok IDs and a separate total row. The importer keyed the rows by the original TikTok IDs and checked each URL against its ID. There were no duplicate IDs in this copy. The workbook total is 51,679,900 public views across the 54 rows with metrics. Nine rows exceed one million views and the highest recorded count is 7.1M. The page rounds the aggregate display to 51.68M and retains the recorded values in the dataset. The original login-required Olivia Family Getaways post is included without fabricated metrics or cover.

TikTok served genuine cover images for the 54 counted posts. Those covers were converted to local WebP assets with a maximum size of 400 × 480. All 55 source URLs returned HTTP 200 in the request audit. This does not establish that every clip plays without signing in.

## Implementation

- `src/data/top-performing-videos.json` stores the original links, workbook captions and public metrics. `src/data/topPerformingVideos.js` provides the summary and shared collection metadata.
- `App.jsx`, `VideoPortfolio.jsx`, `ProjectCard.jsx`, and `TopPerformingVideos.jsx` provide the existing hash-route structure, shared cards, brand filters, and pagination at 12 videos per batch.
- `Home.jsx`, `Reel.jsx`, and `Showcase.jsx` add the collection to the existing video carousel. `Rest.jsx` and `ProfessionalSections.jsx` link the NBCN Experience and Featured Work entries to the same route.
- `TechMarquee.jsx` pauses its tween offscreen and resumes at the same phase. `useScrollChoreography.js` changes timeline highlight classes only when the highlighted index changes. Collection cards reserve image space and use lazy images and external TikTok links. There are no embedded players.

## Checks

ESLint and the production Vite build passed. This JavaScript project has no TypeScript check script.

Edge checked the local production build across the nine requested desktop, tablet, and phone viewports. The checks covered brand filtering, exact original URLs in the complete paginated list, thumbnail decoding, navigation from the video portfolio, home carousel and NBCN timeline, light mode, touch filtering, and document width. No browser console errors or failed first-party responses were observed. The marquee moved in view and paused when scrolled offscreen.

A synthetic down-and-back scroll sweep at an emulated 390 × 844 viewport measured approximately 20.7 ms median frame intervals for both the current live baseline and the local change. The 95th percentile was 90.3 ms live and 27.9 ms locally in that run. This is a headless comparison and does not establish physical-device frame rates or isolate every cause of lag.

Review URL: http://127.0.0.1:5291/#view/top-performing-videos. Screenshots are in the local temporary `portfolio-top-videos` directory. The separate production-based release copy passed ESLint, build, the nine-viewport collection matrix, and desktop and mobile section navigation before publication.

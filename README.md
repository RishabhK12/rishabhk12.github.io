# Rishabh Kapoor · Engineering portfolio

Static HTML, CSS and JavaScript. Node 20 or newer builds the site without an install step.

| Command | Result |
| --- | --- |
| `npm run dev` | Open the URL printed in the terminal. The server tries ports 4321 through 4331. Press Ctrl+C to stop. Restart after editing JS templates or data. |
| `npm run preview` | Creates an offline site. Double-click `preview/index.html` to explore it without a server. |
| `npm test` | Checks routes, anchors, motion geometry and simulation controls. |
| `npm run build` | Writes the deployment files to `dist/`. |

## Content

- Edit project stories and experience in `content.js`. The pipe character separates paragraphs within a case study. Keep all content public and review any links or benchmark changes before committing.
- Add a cropped square headshot as `public/portrait.webp` and the approved one-page resume as `public/Rishabh-Kapoor.pdf`. Each appears independently on the next build. Remove identifying image metadata and check PDF contact details before committing. Keep application materials and resume sources outside this repository.
- Edit layout and homepage text in `build.js`, project illustrations in `art.js`, and styles in `assets/site.css`. Fonts are local Latin subsets of Space Grotesk and IBM Plex Mono with their licenses.
- `assets/motion.js` samples cubic paths by distance. `assets/render.js` draws a projected six-wheel rover. `assets/sim.js` handles input, timing, and the expanded view. The field, tag patterns, readings and uncertainty are illustrative. The robot does not run the competition control stack.
- The Synesthesia demo loads an external video only after a visitor asks for playback. The offline preview opens YouTube directly.

## Deployment

For Cloudflare Pages, use the repository root, build command `npm run build`, and output directory `dist`. The intended canonical URL is `https://rishabhkapoor.me`. The build makes no DNS or hosting changes.

For GitHub Pages, select GitHub Actions as the source and run the manual workflow under Actions. It uploads only `dist/`. Use the user-site root or the custom domain. If moving permanently to a different URL, update the origin and social image URL in `build.js`. Keep only one canonical production deployment.

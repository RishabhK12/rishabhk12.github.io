# Rishabh Kapoor · Engineering portfolio

Static HTML, CSS and JavaScript. Node 20 or newer builds the site without an install step.

| Command | Result |
| --- | --- |
| `npm run dev` | Open the URL printed in the terminal. The server tries ports 4321 through 4331. After a template or content edit the server restarts automatically. Refresh the browser to see changes. Press Ctrl+C to stop. |
| `npm run preview` | Creates an offline site. Double-click `preview/index.html` to explore it without a server. |
| `npm test` | Checks routes, anchors, motion geometry and simulation controls. |
| `npm run build` | Writes the deployment files to `dist/`. |

## Content

- Edit project stories and experience in `content.js`. The pipe character separates paragraphs within a case study. Keep all content public and review any links or benchmark changes before committing.
- The homepage and About page use `assets/rishabh-kapoor.jpg`. Replace `public/Rishabh-Kapoor.pdf` with a one-page public resume when needed. Only the phone-free PDF belongs here. Keep the LaTeX source, private application materials and original photo metadata outside the repository.
- The `featured` flag controls homepage selection. Project tags drive the filters on `/projects/`. Edit the timeline and coverage links in `content.js`. The portfolio pages and case studies are included automatically in the sitemap and offline preview.
- Edit layout and homepage text in `build.js`, project illustrations in `art.js`, and styles in `assets/site.css`. Fonts are local Latin subsets of Space Grotesk and IBM Plex Mono with their licenses.
- `assets/motion.js` samples cubic paths by distance. `assets/render.js` draws a projected six-wheel rover. `assets/sim.js` handles input, timing, and the expanded view. The field, tag patterns, readings and uncertainty are illustrative. The robot does not run the competition control stack.
- The Hexam, Synesthesia and RxMind demos load an external video only after a visitor asks for playback. The offline preview opens YouTube directly.
- The four interactive case studies use `studies.js` for page content, `assets/labs.js` for build-time and browser rendering, and `assets/studies.js` for controls. Edit their styles in `assets/studies.css`. TIM lives at `/experience/tim-validator/`. Keep source briefs, raw reports and private data outside this repository. Use only public aggregates and synthetic examples in the site.

## Deployment

For Cloudflare Pages, use the repository root, build command `npm run build`, and output directory `dist`. The intended canonical URL is `https://rishabhkapoor.me`. The build makes no DNS or hosting changes.

For GitHub Pages, select GitHub Actions as the source. Pushes to `main` run the tests, build the site, and publish `dist/`. You can also run **Publish to GitHub Pages** manually under Actions. Use the user-site root or the custom domain. If moving permanently to a different URL, update the origin and social image URL in `build.js`. Keep only one canonical production deployment.

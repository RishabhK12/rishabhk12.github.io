# Rishabh Kapoor’s Engineering Portfolio

**[Visit the live portfolio at rishabhkapoor.me](https://rishabhkapoor.me/)**

I’m a computer science student at Georgia Tech. This portfolio features my work in software engineering, AI, and robotics, with project case studies and an interactive website.

## Run locally

With Node.js 20 or newer, run this from the repository root. The site has no dependencies to install.

```sh
npm run dev
```

## Update the resume

After replacing the single-page `public/Rishabh-Kapoor.pdf`, run `npm run resume` with Poppler's `pdftocairo` and `pdftohtml` installed. Commit the generated `assets/resume.svg` and `resume-links.json` alongside the PDF. The site build uses both files for the interactive preview at `/resume/`.

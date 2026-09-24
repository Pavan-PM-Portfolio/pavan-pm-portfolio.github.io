# Pavan Kumar SG — Portfolio

Cinematic product-management portfolio built with **Next.js 14 (App Router) · TypeScript · Tailwind CSS · Lenis · Framer Motion**, exported as a fully static site for **GitHub Pages**.

> Product Manager who builds enterprise workflow and case-management systems, owns the business they serve, and works hands-on across product, data, CRM, automation, and AI.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static export → ./out
npm start            # serve ./out (supports video range requests)
npm run lint && npm run typecheck
```

## Deploy to GitHub Pages

**Option A: one command**

```bash
./deploy.sh                          # pushes to github.com/Pavan-PM-Portfolio/portfolio
./deploy.sh <github-user> <repo>     # or any other account / repo
```

**Option B: by hand**

```bash
git init -b main
git add -A
git commit -m "Portfolio"
git remote add origin https://github.com/Pavan-PM-Portfolio/portfolio.git
git push -u origin main
```

Then open the repo and go to **Settings → Pages → Source → GitHub Actions**. Every push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes the site. The workflow detects the base path, so the same code works for:

- a project repo → `https://pavan-pm-portfolio.github.io/<repo>/`
- the user-site repo `pavan-pm-portfolio.github.io` → `https://pavan-pm-portfolio.github.io/`

## Résumé download

Put the PDF at `public/resume/Pavan-Kumar-SG-Resume.pdf` and push. The **Download résumé** buttons (in the hero and contact sections) only appear once that file exists, so the site never shows a dead link.

## Content

Every fact on the site lives in **`src/lib/data.ts`**, taken from the résumé only. To change copy, metrics, products or links, edit that file. Don't add anything that isn't on the résumé.

## Background video

`public/video/portfolio-background.mp4` is the main visual asset. It never autoplays. Scroll position is the timeline, so the character moves in step with the page from the first frame to the last. The cursor can nudge it about ±0.6 s either way. The video also sits on a gently floating parallax plane.

The file has been re-encoded so every frame is a keyframe (all-intra H.264, 24 fps, no audio, about 5 MB). That lets every scroll step seek straight to a frame, with no smearing or stutter. Seeks snap to whole frames and never pile up, even when you scroll fast.

If you replace the video, run `scripts/optimize-video.sh` on the new file first, so it gets the same treatment.

## Structure

```
src/
  app/            layout.tsx · page.tsx · globals.css · icon.svg
  components/     CinematicVideo · CustomCursor · Navbar · LenisProvider · Reveal · SectionHeader
    sections/     Hero · About · Products · Systems · Impact · Experience · Education
                  Certifications · Skills · AI · Contact · Footer
  fonts/          Oswald · Syne · Space Grotesk · JetBrains Mono (self-hosted woff2)
  lib/            data.ts · utils.ts · useReducedMotionSafe.ts
public/
  video/portfolio-background.mp4
  resume/         ← drop the résumé PDF here
```

Fonts are self-hosted with `next/font/local`, so they're the same Google Fonts files, but the build never has to download anything from the network.

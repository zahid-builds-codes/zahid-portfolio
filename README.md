# Zahid Sharif — Digital Marketing Portfolio

> Turning Marketing Strategy Into E-commerce Growth.

Personal portfolio of **Zahid Sharif**, a Faisalabad-based digital marketer focused on Meta Ads, TikTok advertising, Shopify and e-commerce operations.

## Tech

A fast static site with **no build step**: nothing to install.

| Part | Technology |
|---|---|
| Structure | Semantic HTML5 |
| Styling | Hand-written CSS (glassmorphism, 3D transforms, responsive) |
| Interactions | Vanilla JavaScript (scroll reveals, magnetic buttons, 3D tilt cards, timeline) |
| 3D hero | [Three.js](https://threejs.org) r149 loaded from the jsDelivr CDN |
| Fonts | Syne, Manrope, JetBrains Mono (Google Fonts) |
| Hosting | Vercel (static) |

Performance choices: no frameworks, no images to download (project artwork is inline SVG), pixel ratio capped on low-end devices, the 3D scene pauses when off-screen, and `prefers-reduced-motion` is respected.

## Files

```
index.html   page structure and all sections
data.js      ALL website content: contact details, skills, services, projects, case studies, timeline
style.css    design and responsive layout
main.js      rendering, animations and the 3D hero
404.html     custom "page not found"
favicon.svg  site icon
vercel.json  Vercel settings (clean URLs, caching)
robots.txt   search engine rules
```

## Updating the site

Almost everything you'll want to change is in **`data.js`**.

- **Add contact details:** fill in `email`, `linkedin`, `whatsapp` in the `contact` block. The contact cards and form start working automatically.
- **Add a project:** copy one object in the `projects` list, change the text, and give it a unique `id`. It appears in both *Featured Projects* and *Case Studies*.
- **Add a screenshot:** upload an image to the repo (e.g. `mooroo.jpg`) and set `image: "mooroo.jpg"` on that project.
- **Mark real work:** change `status` from `"Concept Project"` to `"Client Project"` once it's real, and replace `outcomes` with verified results only.
- **Update skills / timeline:** edit the `expertise` and `timeline` lists.

To edit on GitHub: open the file → click the ✏️ pencil → make changes → **Commit changes**. Vercel redeploys automatically within a minute.

## Run locally

Just open `index.html` in a browser. No server or install needed.

## Honesty note

Projects on this site are clearly labelled **Concept Project** or **Practice Project**. No client names, budgets, ROAS or revenue figures are claimed unless they are real and verified.

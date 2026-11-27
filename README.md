# Shadman Al Muksit’s portfolio

A freelance portfolio for data analysis, reporting, and AI-assisted business workflows. The Astro site builds four static pages, with locally hosted fonts and images. Contact buttons open an email draft. The browser sends no inquiry data to a server.

## Run locally

Use Ubuntu WSL with the Node version in `.node-version`.

```sh
npm ci
npm run dev
```

Open [the local portfolio](http://127.0.0.1:4386/). To check the production build, stop the development server, run `npm run build`, then `npm run preview`.

## Content and design

- [ProductStat Commerce](src/content/work/productstat.md) follows a synthetic return from merchandise inspection to a cash refund. The home page includes a keyboard-accessible, three-event example using the same reporting fixture.
- [EpiScope](src/content/work/episcope.md) demonstrates a district dashboard built for an academic assignment with synthetic encounters.
- [Salmonella data preparation](src/content/work/salmonella.md) uses published project audit outputs to explain missing fields in a public surveillance dataset.

Project pages are generated from Markdown in `src/content/work/`. Use an existing entry as a template and place the evidence images in `public/images/work/`. The optional mobile image and caption can highlight a readable detail. Keep synthetic data, academic work, personal contributions, and measured findings clearly identified.

The [design handoff](design/README.md) describes the typography, colors, interactions, and mobile prototype. The downloadable CV is the public edition with the phone number and street address removed.

## Cloudflare Pages

The build command is `npm run build` and the output directory is `dist`. For a Git-connected Pages project, select this repository, use `main` as the production branch, and enable preview deployments on other branches. For a direct-upload Pages project, deploy the built `dist` directory to the `preview` branch for review.

To smoke-test a deployment, open each case directly at `/work/productstat/`, `/work/episcope/`, and `/work/salmonella/`. Try the three transaction states, download the CV, and check the email draft and copy button on both desktop and mobile.

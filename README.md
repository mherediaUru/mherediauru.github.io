# Matias Heredia

Public résumé and engineering case studies, built as a static Next.js site and published with GitHub Pages.

```sh
npm ci
npm run dev
npm run build
```

The export is generated in `out`. GitHub Actions publishes it from `main`. Set the repository variable `WORKBENCH_DEMO_URL` when a hosted runtime is available.

Update the résumé with `python scripts/resume.py` after installing ReportLab. The generated PDF is served from `public/`. To test all pages and artifact links locally, install the Playwright browsers with `npx playwright install chromium firefox webkit` and run `npm run verify` after the build.

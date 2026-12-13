# deneaultlabs-site

Landing page for Deneault Labs at https://deneaultlabs.com (www redirects to it).
A React + TypeScript app built with Vite and deployed to GitHub Pages by GitHub Actions.

## Develop

```sh
npm ci
npm run dev        # http://localhost:5173
npm run build      # type-checks, then builds to dist/
npm run preview    # serves dist/
```

## Where things are

- `src/content.ts` holds all the page's words, links and certifications. Edit this for copy changes.
- `src/App.tsx` lays out the page; `src/components/` has the logo, credentials and card grid.
- `public/` is copied as is: `CNAME` (keep it), logo files.
- `.github/workflows/deploy.yml` builds every PR and deploys `main` to Pages.

## Pages settings

Settings → Pages → Source: **GitHub Actions**. Custom domain `deneaultlabs.com`, Enforce HTTPS on.
From the CLI: `gh api -X PUT repos/edeneault/deneaultlabs-site/pages -f build_type=workflow`

The OpenClaw assistant's site is edeneault/openclaw-site at https://openclaw.deneaultlabs.com.
Don't move or rename it: Google OAuth branding was verified against it.

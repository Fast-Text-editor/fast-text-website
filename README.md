# Fast Text website

The marketing site for Fast Text: a single static page with no build step and
no external assets. Everything is plain HTML, CSS and JavaScript.

```text
fast-text-website/
  index.html   # landing page
  styles.css   # design tokens, layout, responsive rules, light/dark themes
  app.js       # theme toggle, install tabs, copy button, menu, reveals
```

## Preview locally

```sh
cd fast-text-website
python3 -m http.server 8080
# open http://localhost:8080
```

Opening `index.html` directly works too, except clipboard access, which
browsers only allow in a secure context (`http://localhost` counts).

## Deploy to Vercel

The site is pure static files, so Vercel needs no build step. `vercel.json`
adds clean URLs, a couple of security headers and short-lived caching for CSS
and JS.

From the CLI:

```sh
cd fast-text-website
npx vercel          # preview deployment
npx vercel --prod   # production
```

Or import the repository in the Vercel dashboard:

- **Framework preset**: Other
- **Root directory**: the folder containing `index.html` (this directory)
- **Build command**: leave empty
- **Output directory**: leave empty (the root is served as-is)

Any other static host works too: upload the files, or serve the directory with
`python3 -m http.server`.

### Automatic deploys

Vercel's Git integration redeploys on every push to the connected branch. If
that is not set up, `.github/workflows/vercel.yml` can deploy from GitHub
Actions instead: add `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`
as repository secrets (the IDs come from `.vercel/project.json` after running
`vercel link` once).

If a deployment looks stale, check in Vercel that the project points at this
repository and the `main` branch, then press **Redeploy**; a browser hard
refresh clears cached CSS/GIFs.

## Editing

- Colors live in the `:root` custom properties at the top of `styles.css`; the
  `html[data-theme="light"]` block overrides the same names for light mode.
- The install commands are in `app.js` (`commands`) and mirrored in
  `index.html` for the initial render.
- The version and feature counts in `index.html` are plain text; update them
  when the editor moves to a new release.

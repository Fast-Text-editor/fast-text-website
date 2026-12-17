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

## Deploy

The site is deployable to any static host. For GitHub Pages:

1. Push this directory to a repository (it can live beside the editor source).
2. In **Settings → Pages**, choose the branch and the `/` or `/docs` folder.
3. Optionally add a `CNAME` file with your custom domain.

## Editing

- Colors live in the `:root` custom properties at the top of `styles.css`; the
  `html[data-theme="light"]` block overrides the same names for light mode.
- The install commands are in `app.js` (`commands`) and mirrored in
  `index.html` for the initial render.
- The version and feature counts in `index.html` are plain text; update them
  when the editor moves to a new release.

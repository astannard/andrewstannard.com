# andrewstannard.com

Personal site and blog. Markdown in, screenprinted pages out. Built with [Eleventy](https://www.11ty.dev/) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Run it locally

```sh
npm install
npm start        # http://localhost:8080, rebuilds on save
```

## Write a post

Add a markdown file to `src/posts/`. The file name becomes the URL (`/writing/<file-name>/`).

```markdown
---
title: My new post
date: 2027-01-15
category: Product        # shown as the stamp
summary: One line for lists and the feed.
---

Write in normal markdown. > quotes become pink slabs, code blocks get a Copy button.
```

Optional extras inside a post:

- `titleLines: ["First line", "second line"]` controls where the big headline breaks.
- `<p class="note">...</p>` is a handwritten margin note.
- `<figure class="full wrap"><canvas data-art="chart"></canvas></figure>` adds the halftone chart. `data-art` can be `mic`, `head`, `chart`, `gen:<number>` or `photo` with `data-src="/assets/img/file.jpg"`.

## Add a project

Add a markdown file to `src/projects/` with `title`, `order`, `status` (Live, Building, Experiment, Buried), `art` (`gen:<number>`), `summary` and `facts`. The body is the case notes page.

## Style any page on its own

Every page, post or project can set these in front matter:

```yaml
ink:                      # swap the inks for this page
  pink: "#ff5a1f"
  blue: "#00a86b"
  paper: "#f5f0e0"
styles: |                 # CSS for this page only
  .post-head h1 { transform: rotate(-2deg); }
stylesheets:              # extra CSS files from src/assets/css/
  - /assets/css/zine.css
bodyClass: zine           # class on <body>
```

Palette variables you can override: `paper`, `paper2`, `ink`, `onink`, `pink`, `blue`, plus fonts `head`, `body`, `hand`, `type`. See `src/posts/i-killed-my-favourite-feature.md` for a working example.

## Site details

Name, email, social links, bios, talk topics and the nav live in `src/_data/site.json`. Talks and appearances live in `src/_data/talks.json` and `src/_data/gigs.json`. Set `"placeholder": false` in `site.json` to hide the yellow placeholder stickers, and set `"photo": "/assets/img/me.jpg"` to halftone your own photo on the about page.

## Hosting

1. In the repository's Settings → Pages, set Source to **GitHub Actions**.
2. Push to `main`. The site builds and deploys automatically.
3. For the custom domain, add `andrewstannard.com` under Settings → Pages → Custom domain and point the DNS at GitHub Pages.

The workflow reads the Pages base path, so links work both at `astannard.github.io/andrewstannard.com/` and on the custom domain.

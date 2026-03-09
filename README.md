# ZhuMeng Guide

Static deployment-ready version of the `逐梦江湖行 2024` guide, prepared for GitHub -> Railway hosting.

## Railway

This repo is structured so Railway can serve it directly as a static site from the repository root.

Recommended deploy flow:

1. Push this repo to `main`
2. In Railway, create a new project from the GitHub repo
3. Select this repository
4. Deploy with the default static-site detection

## Notes

- The site content is served from the repo root, so `index.html` is the entry page.
- A few compatibility aliases are included for legacy CHM-export paths that would otherwise break on Linux hosting.
- The source content is an extracted static HTML guide, not a ColdFusion app.

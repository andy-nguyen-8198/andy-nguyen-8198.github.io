# andy-nguyen-8198.github.io

My personal site. Built with Next.js, Tailwind CSS, Motion and three.js, and exported as static files.

## Run it

```bash
npm install
npm run dev
```

## Change the text

Everything on the home page is in `content/site.ts`.

## Write a post

Add a file to `content/posts/`. The file name becomes the address: `my-post.md` is served at `/writing/my-post/`.

```markdown
---
title: The title
topic: AI engineering
summary: One or two sentences for the home page and search results.
date: 2026-12-29
draft: true
---

The post, in Markdown.
```

While `draft: true` is there, the post shows only in `npm run dev`. Delete that line to publish it. The Writing section stays hidden until one post is published.

## Publish

Every push to `main` deploys through `.github/workflows/deploy.yml`. In the repository settings, Pages must use "GitHub Actions" as its source.

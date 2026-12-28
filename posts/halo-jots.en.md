---
title: Sample post
description: How to add a post to Jots. Replace or delete this file when you are ready.
date: 2026-12-28
---

This is a sample post. Every post is one Markdown file in the `posts/` folder.

## Adding a post

Name it `<slug>.<language>.md`, for example `learning-podman.en.md`, and start with:

```yaml
---
title: Learning Podman
description: One sentence for the post list and search results.
date: 2026-12-28
---
```

Images go in `public/img/` and are written as `![Description](/jots/img/name.webp)`.

## Adding a translation

Create a file with the same slug and another language, for example `learning-podman.id.md`. Languages without a file are sent to Google Translate.

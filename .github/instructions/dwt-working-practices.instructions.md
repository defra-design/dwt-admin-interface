---
description: "How to behave as an AI assistant and collaborate via Git in this multi-designer repo"
applyTo: "**"
---
<!-- Generated from .cursor/rules/project/dwt-working-practices.mdc by npm run sync-rules. Edit that file, not this one. -->

# DWT working practices

Live repo, grown organically. An interaction designer and a content designer commit to it:

- Read the neighbouring pages/folders before creating or editing anything, and match their pattern even where it's not the textbook Prototype Kit way.
- Don't restructure. Never rename, move, or delete existing folders, pages, or routes as a side effect of another task — flag it and ask first.
- Prefer additive changes — new pages and versions alongside what's there. Don't edit earlier versions in place, unless explicitly asked to fix an existing page. `v4` (with 4.1 to 4.4), `v5` and `v10` are the versions tested with users.
- Work in the latest version (currently `v4`) unless told otherwise. Its layout (`layouts/v4.html`), views and `registerV4Routes()` are the ones to edit.
- Match the surrounding file's casing, spacing, and comment style rather than "correcting" it repo-wide.
- Keep scope tight — touch only the files the task needs.
- When a change affects a version's behaviour, update its `versions/vN.html` page (changes table and reason) and the date on its version card (`tested-with-users.html` or `design-and-build.html`).
- After adding a variant, run `npm run screenshots -- --new` with the prototype running, to add its screenshot (`app/assets/images/design-history/`). Run it without `--new` to retake them all after a screen changes. It needs Google Chrome, and outside the agent sandbox. Link variants straight to the screen where it opens on a first visit. If a screen only exists after a journey (such as the copy page), add `screenshotJourney` steps to the variant instead.
- When a version or Jira design reference page adds or changes a screen, add or update its variant in `app/data/design-index.js` (shown at `/design`), newest first, with a sentence on what made it different. The Design page only links out — never add screens to it.

## Git

- Always check `git status`/`git branch` first, and only commit the files the task touched.
- The interaction designer commits and pushes straight to `main`.
- The content designer works on the `content-design` branch and never commits to `main`. Their changes only reach `main` through a pull request on GitHub, which the interaction designer reviews and merges. Before starting work on `content-design`, merge the latest `main` into it so it stays up to date.
- If you don't know whose changes they are, ask before committing or pushing.
- Commit messages: short, plain-English, sentence case (e.g. "Add Create/rotate/delete API key journey to software provider detail") — not Conventional Commits.
- `routes.js`, `app/views/design-and-build.html` and `app/views/tested-with-users.html` are shared, high-traffic files — keep diffs minimal and additive there.

## Rules for VS Code

- `.cursor/rules/` is the only place to edit rules. The VS Code (GitHub Copilot) copies in `.github/instructions/` are generated from it — never edit them directly.
- After changing, adding or deleting a Cursor rule, run `npm run sync-rules` and commit both folders together.

---
description: "Project-specific notes on this repo's folder structure and what to do when creating new work"
applyTo: "**"
---
<!-- Generated from .cursor/rules/project/dwt-folder-structure.mdc by npm run sync-rules. Edit that file, not this one. -->

# DWT folder structure

The layout, new version steps and naming conventions are in `file-structure-and-versioning.instructions.md`. That file describes this repo — follow it. This file adds project-specific points only.

- Structure is by **version** (`v1`–`v4`), then by **section** (`regulators/`, `software-providers/`). There are no phase or feature hubs, and no `designs.html` pages.
- The prototype hub has these areas in its service navigation (`layouts/prototype-hub.html`): Home (`index.html`), Tested with users (`tested-with-users.html`), Design iterations (`design-and-build.html`), Concepts (`concepts.html`, the future-state concepts), As built (`as-built.html`), Jira tickets (`jira-tickets.html`) and Design history (`design.html`, with a page per screen at `/design/{id}`). The highlighted item comes from `hubSection`, set by the "Prototype hub navigation" middleware at the top of `routes.js`.
- As built (`/as-built/…`, `views/as-built/`, `layouts/as-built.html`, `registerAsBuiltRoutes()`) only has designs from Jira tickets marked Built. It is not a numbered version: when a ticket is built, add its design here in place, set its tag on `jira-tickets.html` to green "Built", and move it on `as-built.html` from "Not in this prototype yet" to "Tickets in the live version", and change "Last updated".
- Every new version needs a card at the top of `design-and-build.html`, with a short descriptive title and the version number in bold above the description, and a `versions/vN.html` page — don't leave new work unlinked. When a version is tested with users, move its card to `tested-with-users.html` and add it to `TESTED_VERSIONS` in `routes.js`.
- Shared partials are allowed but are per version, with a leading underscore (e.g. `v4/software-providers/_email-addresses.html`, included with `{% include version + "/software-providers/_email-addresses.html" %}`). Copy them into the new version rather than pointing at an older one.
- Versions intentionally duplicate near-identical pages (`v3/` and `v4/` are copies). Follow the pattern rather than unifying them, unless asked.
- `v4` (with 4.1 to 4.4), `v5` and `v10` are the versions tested with users. Treat all earlier versions as frozen.
- Links to something not built point to the `placeholder.html` page in that version's folder (only `v1` and `v2` have one, rendered by the "dead links" route in `routes.js`). Copy it into a new version if you need it. Don't use `#` or a dead link.
- `app/views/versions/vN.html` and the hub pages above extend `layouts/prototype-hub.html`, not the in-service layout.

## Creating new work

- New version → follow "Starting a new version" in the general file.
- New page in an existing version → `.html` in the relevant section folder, extending that version's layout, with `version`, `pageName` and `activeSection` set. Add its routes inside that version's `registerVNRoutes()`.
- New section → new folder inside the version, plus a navigation item in `layouts/vN.html`.
- No design yet → use the placeholder pattern above.

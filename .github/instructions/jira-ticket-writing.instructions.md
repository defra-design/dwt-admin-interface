---
description: "Writing Jira ticket text (user stories, acceptance criteria, accessibility criteria, colours, design reference pages, non-GOV.UK components). Use when asked to draft or refine Jira tickets or backlog items."
---
<!-- Generated from .cursor/rules/general/jira-ticket-writing.mdc by npm run sync-rules. Edit that file, not this one. -->

# Writing Jira tickets

Plain, specific, British English, GOV.UK style (sentence case, no jargon, no unexplained acronyms). Use synthetic data only; never real personal or business data.

If the user, the outcome or the evidence isn't known, ask the designer rather than guessing.

## Where tickets live in this prototype

- `app/views/jira-tickets.html` is the list, linked from the index page. One link per ticket.
- Each ticket has its own page: `app/views/jira-tickets/dwta-NNN.html` (URL `/jira-tickets/dwta-NNN`). It extends `layouts/prototype-hub.html` and has a back link to the list. Section headings are H2s under one H1, with the ticket ID in a `govuk-caption-l`.
- Add a link on the list page for each new ticket. Don't use in-page anchors.
- Keep the ticket text copyable into Jira: plain headings, lists and tables.

## Ticket structure

1. **Title**: short, action-led, describes the outcome (not the solution).
2. **Prototype version line**: a short paragraph directly under the H1, before the button, saying which prototype version shows a clickable flow of the ticket work, linked to the page where the flow starts. For example: `<p class="govuk-body"><strong>Clickable prototype:</strong> <a class="govuk-link" href="/v5/software-providers">Version 5</a>. Select Create new credentials.</p>`. Add a short "how to reach it" sentence if the link isn't the screen itself. Use the version whose flow matches the ticket's design reference. If no version shows it (for example out-of-scope work), say "No prototype version shows this yet." Update it when a new version changes the flow. Check `app/data/design-index.js` for entry points.
3. **Design reference button**: a secondary button under the prototype version line, "View the design reference page". Don't bury the link in a paragraph. If the ticket has several design reference pages, add one button per page, each saying which page it is (for example "View the design reference page: Send credentials").
4. **User story**
5. **Context**: what the story covers, and the reason for the change (see below).
6. **Acceptance criteria** (H2): how it behaves (Given / When / Then). Directly under Context.
7. **Design details** (H2), with these H3s, in this order. Group the content under H4s where needed (for example one H4 per page, or "How to test"):
   - **Components and patterns**
   - **Colours** (if the ticket specifies colours)
   - **Design specification**: what the page looks like (layout, content, measurements, colours). Only what has changed (see below).
   - **Accessibility specification**, with a short **How to test** list (H4)
8. **Questions for refinement** (H2): open questions only. Once a question is answered, move the answer into the acceptance criteria or the design details and remove it from here.
9. **Out of scope** (H2)

The ticket page terms are "Design specification" and "Accessibility specification". The criteria in them are still numbered, testable statements.

Tickets don't have a separate user need for now. We'll add one, and any research evidence, once we have insights.

## User stories

- Format: **As a [user], I want to [action], so that [benefit].**
- Name the user specifically (e.g. "member of Defra staff who uses the DWT admin portal", "Defra regulator"), never "the user".
- On the ticket page, bold **As a**, **I want** and **so that**, each starting on a new line (`<strong>` with `<br>`), so the story is easy to skim. Keep it as one paragraph, and don't use a list.
- The benefit must be a real user or service outcome (for example trust, speed, fewer errors), not "so that it is familiar".
- Every ticket must work on its own as a change that could go live. Don't split a journey into tickets that aren't usable alone (for example a page without the page it leads to). A large ticket is fine. Group its acceptance criteria by page or theme instead.
- Don't prescribe the design in the story.
- Reference: <https://www.gov.uk/service-manual/agile-delivery/writing-user-stories>

## Context

- Say what the story covers and why. Include the reason for the change. Keep it to a few short paragraphs.
- Leave out internal design workings (who said what, options compared, earlier versions kept) and any mention of user research. That is recorded on the version page. Add research once we have insights.
- Don't repeat what's in "Out of scope" or the acceptance criteria.
- Don't put measurements or colours here. They belong in the acceptance criteria.

## Design reference page

The design reference page is the source of truth for developers and testers.

- Build it as a subpage of the ticket, e.g. `app/views/jira-tickets/dwta-NNN/design.html` (URL `/jira-tickets/dwta-NNN/design`), as a copy of the real prototype page.
- Give it its own layout (e.g. `app/views/layouts/jira-dwta-NNN.html`), copied from the version layout. Never edit the version layout for this.
- Only include what is in scope. Remove navigation items and pages that aren't part of the ticket. Where a link must stay for the design to look right, use `#` (the one exception to the "no dead links" rule, and only on a design reference page) so nobody lands in the full prototype by accident.
- Before handing over, check the page against the design and behavioural acceptance criteria. Fetch the rendered HTML and check the landmarks, headings, page title, `alt` text and `aria-*` attributes. Report what fails.

## Design specification

Describe what the page looks like. Keep these apart from the behavioural criteria below.

- **Write criteria only for what has changed** since the version currently built. Don't describe anything unchanged.
- To find the changes cheaply, don't read both versions in full. Run a diff of the files instead (for example `diff -u app/views/vN-1/<path>/<page>.html app/views/vN/<path>/<page>.html`, plus the two layouts if the header, navigation or footer changed). Work from the diff lines only. Use `git diff` if the earlier version is in history rather than a folder.
- Which version is "built"? Ask the designer if it isn't clear. Check `app/data/design-index.js` and the version pages for hints.
- A new page has no built version, so describe the whole page.
- If nothing on a page changed, write no design specification for it. Say "No design changes" under that page.
- **Numbered** (D1, D2, ...), one visible change per criterion, a plain statement a tester can pass or fail. Group by page or area.
- Include measurements and colours (see below) and exact content when agreed (for example the footer text).
- Add "The page matches the design reference" as the last criterion.
- Avoid vague words ("easy", "intuitive", "quickly", "appropriate", "clearly").

## Acceptance criteria

- A short **numbered** list under "On every page:" (or the relevant scope). Numbered so people can refer to "AC 4".
- Behaviour only. Use **Given / When / Then**, for example "Given a user has entered an invalid email address, when they select Continue, then…". Anything about how the page looks belongs in the design specification.
- Say "user", never "person".
- One behaviour per criterion, a plain statement that a tester can pass or fail. Don't repeat "Given a user is on any page" on every line.
- Keep it simple and concise. Say what to build, not how. Don't over-specify.
- Include the exact page title when agreed.
- Avoid vague words ("easy", "intuitive", "quickly", "appropriate", "clearly").
- Include "works without JavaScript" only where the feature uses JavaScript.

### Measurements

- Specify how a size is made up, not only the result. For example: "logo 60px high with 12px padding above and below (84px in total)", not "header 84px high".
- Fixed heights can clip text when users resize or zoom (WCAG 1.4.4, 1.4.12). Composition keeps text flexible and reuses existing styles, so it avoids new custom CSS.
- If a total is approximate, say "about".
- Use GOV.UK spacing and type scale where they exist: <https://design-system.service.gov.uk/styles/spacing/>, <https://design-system.service.gov.uk/styles/headings/>.
- Give spacing as a GOV.UK spacing unit with its large-screen value, for example "spacing unit 9 (60px) between the filter and the results". Never a bare pixel value. Say which group each gap is between. See `spacing.instructions.md`.

### Colours

- Whenever a ticket specifies colour, add a **Colours** table (an H3 under Design details) before the design specification: name, value (hex, or rgba and the resulting hex), source, and what it's used for.
- Mark the source as **GOV.UK** (in <https://design-system.service.gov.uk/styles/colour/>), **GOV.UK (earlier palette)** if the value is no longer in the current palette, or **Defra** (Defra-specific).
- Refer to colours by name in the acceptance criteria (in `<code>`), for example `defra-green-dark`, so developers don't have to look the hex up elsewhere.
- Names are labels for the ticket unless the Sass defines variables. Read the values from `app/assets/sass/application.scss`. Don't guess them.
- Don't mention contrast checks or ratios. Standard design system components have already been checked.

## Accessibility specification

Include on every ticket that changes UI. Target **WCAG 2.2 AA** and the GOV.UK Service Standard (point 5).

- Numbered list. About 5 to 8 criteria, each **testable** and **specific to this feature**. Drop generic items that don't apply (for example target size or JavaScript on a static header).
- **Add the WCAG success criterion number** at the end of each, for example "(1.4.3)". Testers can look it up and it is useful assessment evidence.
- **Say exactly how it's done.** Don't rely on the design reference. For example, "the current page is shown by bold text, the `nav-current-overlay` background and a `white` bar, not by colour alone (1.4.1), and the link has `aria-current="page"` (4.1.2)".
- **Landmarks:** one banner (header), one navigation (labelled), one main and one contentinfo (footer) per page (1.3.1).
- **Decorative images:** `alt=""` (`role="presentation"` is optional). If the image is inside a link, give the link a name another way, such as visually hidden text (1.1.1, 2.4.4).
- **Headings:** one H1, in order (1.3.1, 2.4.6).
- **Page title:** unique and descriptive, page name then service name, prefixed with "Error:" on error pages (2.4.2).
- **Keyboard and focus:** every function works with a keyboard, in a logical order, with a visible focus state. Name the GOV.UK focus style, with `yellow` and `black` (2.1.1, 2.4.3, 2.4.7).
- **Colour:** don't rely on colour alone (1.4.1). Don't give contrast ratios.
- **Resize and reflow:** no horizontal scrolling at 320px wide or at 200% zoom (1.4.4, 1.4.10).
- **Forms and errors** (when relevant): labels linked to inputs, hints and errors linked with `aria-describedby`, error summary at the top with focus moved to it (3.3.1, 3.3.2, 1.3.1).
- **Dynamic updates** (when relevant): announced with `aria-live`, without moving focus unexpectedly (4.1.3).
- **Tables** (when relevant): header cells use `scope`; sort state announced (e.g. `aria-sort`); tables have a caption (1.3.1).
- **Targets and motion** (when relevant): interactive targets at least 24 by 24px (2.5.8); nothing depends on hover alone (1.4.13).

End with a **How to test** list: an automated check (axe or WAVE), keyboard only, a screen reader (NVDA or VoiceOver), and 320px wide and 200% zoom.

References: <https://design-system.service.gov.uk/accessibility/>, <https://www.w3.org/TR/WCAG22/>

### Layout pitfalls (fixed in this repo, don't reintroduce)

- The Prototype Kit already wraps the `govukHeader` and `govukFooter` blocks in `<header>` and `<footer>`. A second `<header>` or `<footer>` inside gives two banner or contentinfo landmarks. Use a `<div>` in any new layout. All current layouts do.
- The kit's default page title ends in "GOV.UK". `layouts/main.html` overrides `pageTitle` so it doesn't. `layouts/v5.html` and the design reference layouts override it again (page name, then "DWT admin portal"). Copy that when starting a new version.
- Still to fix: the index page title repeats the service name ("Waste Management Admin Portal - Waste Management Admin Portal"), and v1 to v4 layouts say "Waste management admin portal" in the header but the title uses the config name.

## Components and patterns

List only the components or patterns that this story introduces or changes, with the source, so developers know what to install and where to read guidance. Include a link to the guidance for each. Don't list ones that are unchanged, or general styles such as headings, captions and spacing. Check the live documentation for macro names and classes; do not guess.

- **GOV.UK Design System / govuk-frontend**: <https://design-system.service.gov.uk/components/>. Default choice.
- **MoJ Design System / `@ministryofjustice/frontend`**: <https://design-patterns.service.justice.gov.uk/>. MoJ publishes its own Frontend kit, built on govuk-frontend, which we can use for components GOV.UK does not offer. It is installed in this prototype (see `app/views/` for `moj*` macros and `moj-*` classes).
- **Defra patterns**: <https://digital.defra.gov.uk/design/components-and-patterns>. Check after GOV.UK and before anything bespoke.
- **Bespoke (`app-*`)**: only where nothing above fits. Note why.

For each non-GOV.UK component, add a line in the ticket:

> **[Component name]** — MoJ Design System / MoJ Frontend. Used on [page(s)]. Reason: [why GOV.UK has no equivalent]. Guidance: [link]. Needs `@ministryofjustice/frontend` (JS: [yes/no, and the no-JS fallback]).

Components used in this repo that come from MoJ (check the code for the current list): sortable table columns, pagination, filter a list, sub navigation, alert, ticket panel, add another, timeline, case list patterns.

Also flag in the ticket:

- Any JavaScript the component needs, and its behaviour without JavaScript.
- Any accessibility caveats in the MoJ guidance or known issues.
- Whether the component follows the GOV.UK rebrand (this prototype has `rebrand: false`; confirm with the team before changing it).

## When the ticket changes the prototype

- If the work changes a version's behaviour, update that version's `versions/vN.html` (changes table, reason, date), as in the working practices rule.
- Prefer fixing a fault in the working version's layout only. Say what you changed and where the same fault remains.

## Writing checks

- Is the user named specifically?
- Is the story solution-neutral, with a real benefit, and usable on its own if it went live?
- Is Context short, with no internal design workings and no mention of research?
- Do the Acceptance criteria sit directly under Context, with Design details (Components and patterns, Colours, Design specification, Accessibility specification) after them, and Questions for refinement and Out of scope last?
- Are answered questions moved out of Questions for refinement?
- Is the design specification kept separate from Given / When / Then criteria, and written only for what changed since the built version (found by diff)?
- Is every acceptance criterion numbered, short, testable by someone who didn't write it, and does it say "user" not "person"?
- Are sizes given as composition and colours given by name, with a colours table (hex and source), and no contrast ratios?
- Does each accessibility criterion say exactly how it's met and carry a WCAG number?
- Has the design reference page been checked against the criteria, and does the ticket link to it prominently?
- Are Context, Components, Colours and Out of scope each used for their own purpose, with no repetition?
- Are all non-GOV.UK components named, sourced and justified?

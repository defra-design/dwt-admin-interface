# Waste Management Admin Portal — prototype

A clickable GOV.UK prototype for user research and stakeholder demos. Version 1
uses Defra's "black branding" (department name in place of the crown — see
DEFRA/waste-organisation-frontend PR #116). Versions 2 to 4 use a custom Defra
header, service navigation and footer. There is no backend: data is mocked or
held in Prototype Kit session data on the server. **Not production code.**

Built on the [GOV.UK Prototype Kit](https://prototype-kit.service.gov.uk/docs/)
(v13) wrapping GOV.UK Frontend v6. Version 2 also uses MOJ Frontend for pagination.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

> Requires Node.js 20+ (developed on Node 22). `node_modules` is not included —
> `npm install` regenerates it from `package-lock.json`.

## Distribution

**As a source bundle (run locally):** unzip, then `npm install && npm run dev`.

**Hosting (clickable link, no install):** any Node host works. A `Procfile`
(`web: npm start`) is included for Heroku-style platforms. To stop the hosted
prototype being publicly accessible, set these environment variables on the host:

- `NODE_ENV=production`
- `PASSWORD=<a shared password>` — the kit then prompts for it before showing any page.

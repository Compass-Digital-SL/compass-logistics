# Compass Logistics

Website for Compass Logistics: freight and supply chain services for businesses. One page, plus privacy, terms and a 404 page.

Live: https://compass-logistics.vercel.app

Built with [Astro](https://astro.build) as a fully static site. There is no client framework, and the only browser code is for the menu, tracking tool, map tabs and quote form.

## Run it

Needs Node 22.12 or later.

```sh
npm install
npm run dev      # local server
npm test         # reference, form and tracking logic
npm run lint
npm run check    # types
npm run build    # writes dist/
```

## Change the content

| To change | Edit |
|---|---|
| Services: add, remove, reorder or switch off (`enabled: false`) | `src/config/services.ts` |
| Contact details, social links, page title, navigation | `src/config/site.ts` |
| Reasons, process steps, industries, FAQ | `src/config/content.ts` |
| Example map routes | `src/config/routes.ts` |
| Colours, type, spacing | `src/styles/global.css` |

A service switched off disappears from the services section, the quote form and the footer together.

Contact details set to `null` show as "To be confirmed". Only fill them with confirmed details.

## Not connected yet

The site never claims to have sent or found something it has not. Until these are connected it says so on the page.

### Connecting the quote form

Set `PUBLIC_QUOTE_ENDPOINT` in Vercel and redeploy. The form then sends a JSON `POST`:

```json
{ "service": "", "origin": "", "destination": "", "cargo": "", "weight": "", "date": "", "method": "", "notes": "", "name": "", "company": "", "email": "", "phone": "" }
```

Any 2xx answer shows "Enquiry sent". Anything else shows an error and keeps the entries. On another domain, the endpoint must allow this site through CORS.

The browser checks (required fields, a hidden field, a minimum fill time) stop simple bots only. **The endpoint must validate every field again, limit request rates and handle spam.**

### Connecting tracking

Set `PUBLIC_TRACKING_ENDPOINT` and redeploy. The page calls `GET <endpoint>?reference=CSQU3054383` and expects:

```json
{ "status": "…", "events": [{ "time": "…", "place": "…", "description": "…" }] }
```

Answer 404 when nothing matches. The response shape is checked in `src/lib/tracking.ts`, which is the only file to change for a different API. Keep API keys on the server: both settings are visible in the browser.

Today the tool checks format only. Container numbers are checked against their ISO 6346 check digit and air waybills against theirs.

## Before launch

- Confirm each service in `src/config/services.ts`.
- Add contact details in `src/config/site.ts`.
- Replace the draft text in `src/pages/privacy.astro` and `src/pages/terms.astro` with reviewed versions. The privacy page currently says nothing is sent, which stops being true once the form is connected.

## Dependency note

Astro is held at version 6 because version 7 needs Node 22.23 or later. `npm audit` lists advisories against Astro 6 that concern server rendering, view transitions and build-time image processing. This site uses none of those. Move to Astro 7 when Node is upgraded, and remove `overrides` from `package.json` at the same time.

See [DESIGN.md](DESIGN.md) for the visual system and [CREDITS.md](CREDITS.md) for photo sources.

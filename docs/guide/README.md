# Guides for travellers

Generic, so they work for any trip on Trip Planner v1.x.

| File | Use |
|---|---|
| [Trip-Planner-User-Guide.pdf](Trip-Planner-User-Guide.pdf) | 5 pages (A5): what the app does, joining with a link or starting a new trip, installing, expenses, settling up. Screens show a sample trip ("Ooty getaway"). |
| [Welcome-to-Trip-Planner.jpg](Welcome-to-Trip-Planner.jpg) | 1080×1350 welcome card for WhatsApp. Post it with a trip's invite link as the caption (step 1 says "Tap the trip link below this picture"). It also tells people without a link how to start their own trip. |

## Changing them

The sources are in [`source/`](source/): plain HTML using the DM Sans font and the
[brand colours](../brand/README.md), with phone screenshots in `source/shots/`. Render them with
Playwright's Chromium:

```js
// from the repo root: node render.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto(`file://${process.cwd()}/docs/guide/source/user-guide.html`);
  await p.pdf({ path: 'docs/guide/Trip-Planner-User-Guide.pdf', width: '148mm', height: '210mm', printBackground: true });
  await p.goto(`file://${process.cwd()}/docs/guide/source/welcome.html`);
  await p.screenshot({ path: 'docs/guide/Welcome-to-Trip-Planner.jpg', type: 'jpeg', quality: 92 });
  await b.close();
})();
```

Screenshots are 1024×2216 PNGs of a 390×844 phone screen in light mode. The newest screens
(the Expenses badge, WhatsApp share and trip recap) are drawn as illustrations in the PDF until
fresh screenshots are taken.

KITCHENOS 2.1 — STARTER PACKAGE

Files:
- index.html: responsive web app
- manifest.webmanifest: PWA install metadata
- sw.js: basic offline cache
- icon.svg: app icon

Publish:
1. In your GitHub repository, open index.html.
2. Use the pencil/Edit button, replace its entire contents with this package's index.html, then Commit changes.
3. Upload manifest.webmanifest, sw.js and icon.svg to the repository root using Add file > Upload files.
4. Wait for GitHub Pages to deploy and refresh the site.

Features:
- Ingredient-by-ingredient recipe costing
- Portion cost, gross profit and food-cost %
- Event quantity calculator with prep allowance
- Inventory with stock value
- Menu profitability overview
- English, Azerbaijani, Turkish and Russian interface labels
- Currency display selection (display formatting only; no live FX conversion)
- JSON export/import backup
- PWA manifest and service worker

IMPORTANT LIMITATIONS:
This is a front-end MVP. It stores information only in the current browser/device.
No cloud database, authentication, multi-user access, AI API, payment processing,
subscription management, accounting/tax compliance, or Play Store Android package.
Do not use it for confidential production data yet. Currency selection changes
display formatting only; it does not convert exchange rates. Validate calculations
and units before commercial use.

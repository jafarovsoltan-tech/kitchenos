KITCHENOS 3.2 — ANDROID / PLAY STORE PREPARATION

Current files
- index.html: responsive kitchen management web app
- manifest.webmanifest: install metadata for supported browsers
- sw.js: offline application shell cache
- icon.svg: application icon

Current features
- Recipe costing by ingredient, batch and portion
- Recipe food-cost percentage and gross profit estimate
- Recipe editing and deletion
- Event quantity calculator with preparation allowance
- Saved event plans with date, guest count and required quantity
- Inventory quantity and stock valuation
- Inventory product editing and confirmed deletion
- Menu profitability overview
- Azerbaijani, English, Turkish and Russian interface labels
- Currency display formatting (NOT live currency conversion)
- JSON export/import backup including saved events
- PWA install metadata and basic offline shell
- Android Capacitor project configuration targeting API 36 and automated APK/AAB build workflow
- Generated Play Store icon, feature graphic and phone screenshots
- Draft Play Store listing and in-app privacy policy
- In-app privacy policy page
- Google Play listing draft and generated store graphics/screenshots

Publish / update
1. Open the repository: https://github.com/jafarovsoltan-tech/kitchenos
2. Confirm GitHub Pages is enabled in Settings > Pages and uses the main branch / root folder.
3. Wait for the Pages deployment to complete, then open the published URL.
4. On Android Chrome, use the browser menu > Install app or Add to Home screen when offered.
5. Android build and store graphics workflows are available under GitHub > Actions.
6. The Android workflow produces a debug APK and a release AAB. Without the owner's upload-key secrets, the AAB is unsigned and cannot be submitted to Google Play.
7. See ANDROID_SIGNING_GUIDE.md and PLAY_CONSOLE_CHECKLIST.md for owner-only publication steps.

IMPORTANT — HONEST PRODUCT STATUS
This is a front-end MVP, not a production SaaS product.
Data is stored locally in the browser on the current device. Clearing browser data,
changing devices, or browser storage restrictions can make data unavailable.
JSON backups should be exported regularly and stored safely.

Not included yet
- Secure user accounts, cloud database, cross-device synchronization
- Multi-restaurant / multi-user permissions and audit history
- Supplier purchasing, invoices, barcode scanning, waste and stock movement ledger
- Real-time exchange rates, tax/accounting integrations
- AI services, payment processing, subscriptions or billing
- Signed release AAB (requires the owner's private upload keystore and Google Play Console account)

Do not store confidential customer, employee, financial or business data in this MVP.
Validate ingredient units and calculations against your own kitchen standards before
using figures for purchasing or commercial decisions. A production launch requires
backend architecture, security review, automated tests, privacy terms and operational
monitoring.

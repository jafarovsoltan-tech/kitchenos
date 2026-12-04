# KitchenOS — Apple App Store preparation

## App identity
- Product: KitchenOS
- Bundle identifier: com.kitchenos.app (draft; confirm before creating the App Store Connect record)
- Version: 3.2.0
- Platform: iOS via Capacitor
- Category suggestion: Business
- Public support email: jafarovsoltan@gmail.com

## Current iOS build status
The repository includes an automated macOS/Xcode workflow that creates the Capacitor iOS project, builds a simulator app, and creates an unsigned iOS archive.
The archive is a technical build artifact only. It is NOT a signed App Store IPA and cannot be uploaded to App Store Connect as-is.

## Owner actions required before distribution
1. Enroll in the Apple Developer Program (currently USD $99/year; local pricing/tax may vary).
2. Confirm the legal seller name and public publisher contact details; verify the support mailbox is monitored.
3. Confirm the bundle identifier com.kitchenos.app before registering it in Apple Developer.
4. Create the app record in App Store Connect.
5. Use Xcode on a Mac with the owner's Apple Developer team to configure signing, provisioning and capabilities.
6. Archive the app in Xcode and upload the signed build to App Store Connect.
7. Complete App Privacy details, age rating, category, copyright, support URL, privacy policy URL, screenshots and description.
8. Test on real iPhones and with TestFlight, then submit for App Review.

## Store listing draft

### Name
KitchenOS

### Subtitle
Kitchen costing & stock control

### Promotional text
Plan recipes, track kitchen stock and estimate event quantities in one practical workspace.

### Description
KitchenOS helps chefs and kitchen managers organize essential kitchen calculations.

- Recipe costing by ingredient, batch and portion
- Food-cost percentage and gross-profit estimates
- Inventory quantities and stock valuation
- Event quantity planning and saved event plans
- Menu profitability overview
- Manual JSON backup and restore
- Azerbaijani, English, Turkish and Russian interface labels

IMPORTANT: This version stores information locally on the device. It does not provide accounts, cloud sync, team sharing, supplier ordering, accounting integrations, live currency conversion, AI services or subscriptions. Export backups regularly. Calculations depend on the data entered and should be checked before commercial decisions.

### Keywords draft
kitchen,chef,recipe costing,food cost,inventory,stock,menu,catering,restaurant,event planning

## Privacy and review
- Privacy policy URL (after Pages deployment): https://jafarovsoltan-tech.github.io/kitchenos/privacy.html
- Support email: jafarovsoltan@gmail.com
- App Privacy answers must match the final binary and all included SDKs.
- Provide a working support URL and contact details.
- Do not claim cloud sync, analytics, AI, accounts or payments unless they are actually implemented.
- Verify current Apple review requirements before submission.

## Technical limitations
- An Apple Developer Program membership and the owner's signing credentials are required for App Store distribution.
- GitHub Actions can build an unsigned archive, but signing and final App Store upload must be performed with authorized Apple credentials.
- Never place Apple passwords, private keys or certificates in source control or chat.

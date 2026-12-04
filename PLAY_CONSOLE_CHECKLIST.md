# Google Play Console — pre-release checklist

This checklist is a preparation aid, not a declaration submitted to Google. The owner must verify every answer in Play Console against the exact binary being uploaded.

## App setup
- App name: KitchenOS
- Draft application ID: com.kitchenos.app (confirm before first release; changing it after publication is not possible)
- Suggested category: Business
- Default language: English
- Android target: API 36
- Release format: signed Android App Bundle (.aab)

## Store listing assets
- High-resolution icon: 512 × 512 PNG
- Feature graphic: 1024 × 500 PNG
- Phone screenshots: 4 portrait screenshots generated from the app
- Short and full descriptions: PLAY_STORE_LISTING.md
- Public support email: jafarovsoltan@gmail.com

## Privacy and data safety — verify before submitting
The current build stores kitchen records only in local app/browser storage. It has no user account, cloud sync, advertising or analytics SDK and does not send entered recipes, inventory or event records to a KitchenOS backend.
If that remains true in the uploaded build, review whether the Data safety form can be completed as “no data collected” and “no data shared”. Do not rely on this draft if new SDKs, cloud services or data transfers are added.
- Privacy policy URL (after Pages deployment): https://jafarovsoltan-tech.github.io/kitchenos/privacy.html
- Support contact: jafarovsoltan@gmail.com
- Ensure privacy policy wording exactly matches the final binary and Play Data safety answers.

## Other Play Console declarations
- Complete content rating questionnaire.
- Set target audience accurately; do not target children unless the app is redesigned and policy-compliant for them.
- Declare ads accurately (the current app has no ads).
- Complete app access instructions (no account/login required in this local-only build).
- Complete app category, contact email and country availability.
- Review permissions and SDK declarations from the final AAB.

## Signing and publication
- Create and safely back up an owner-controlled upload keystore.
- Add its base64 content and passwords as GitHub Actions secrets:
  ANDROID_KEYSTORE_BASE64
  ANDROID_KEYSTORE_PASSWORD
  ANDROID_KEY_ALIAS
  ANDROID_KEY_PASSWORD
- Never commit the keystore or passwords into the repository.
- Upload the signed AAB to an internal or closed testing track first.
- New personal developer accounts created after 13 November 2023 need at least 12 testers opted in continuously for 14 days before applying for production access.
- Complete Google's production-access application and wait for review.

## Still requiring the owner
- Google Play Console account and identity verification.
- Verify the public support email and provide legal publisher details where requested.
- Upload keystore generation, secure backup and GitHub secrets.
- Closed testing participants and final production release approval.

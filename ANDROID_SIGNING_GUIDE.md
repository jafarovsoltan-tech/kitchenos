# KitchenOS Android upload signing key

Google Play requires a signed Android App Bundle. Keep the upload keystore under the app owner's control and make at least two secure backups.

## 1. Generate the key on a trusted computer

Install a trusted JDK, open a terminal in a private folder, and run:

    keytool -genkeypair -v -keystore kitchenos-upload.jks -keyalg RSA -keysize 2048 -validity 10000 -alias kitchenos-upload

Choose a strong keystore password and key password. Record the alias. Do not send the passwords or keystore file in chat, email or public repositories.

## 2. Encode the keystore

On macOS/Linux:

    base64 -w 0 kitchenos-upload.jks

On Windows PowerShell:

    [Convert]::ToBase64String([IO.File]::ReadAllBytes("kitchenos-upload.jks"))

Copy the output locally. Treat it as a private key.

## 3. Add GitHub Actions secrets

Open the KitchenOS repository:
Settings → Secrets and variables → Actions → New repository secret.

Create these four secrets:
- ANDROID_KEYSTORE_BASE64 — base64 output from step 2
- ANDROID_KEYSTORE_PASSWORD — keystore password
- ANDROID_KEY_ALIAS — kitchenos-upload (or the alias you chose)
- ANDROID_KEY_PASSWORD — key password

Never add these values to source files, issues or chat.

## 4. Build the signed AAB

Open Actions → KitchenOS Android build → Run workflow, or push a code change. When all four secrets are configured, the workflow signs the release AAB and uploads it as an artifact. If the secrets are absent, the workflow can still produce a debug APK, but its release AAB is unsigned and cannot be submitted to Play Console.

## 5. Play App Signing

During the first Play Console release, enrol in Play App Signing and use this keystore as the upload key. Keep the original upload keystore and its passwords safe. Losing it can complicate future updates.

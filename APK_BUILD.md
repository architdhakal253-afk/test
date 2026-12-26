# Build the Android APK and publish the web app

The supplied CyberSaathi-debug.apk is a locally built debug app with local features. A new build bundles the current public configuration. Android Studio and a running development server are unnecessary.

## GitHub Actions

1. Confirm that you have write access to hawadai/Hydrogen and that the team has integrated this project at the repository root. The workflow is [.github/workflows/build.yml](.github/workflows/build.yml). Coordinate any existing app or workflow conflicts with the team.
2. In GitHub open Settings → Secrets and variables → Actions → Variables → New repository variable. Enter VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY separately using the Connect panel in Supabase. Leave both absent for an offline demonstration. Provider credentials and signing keys stay outside Git.
3. Enable Pages using the steps below, then push the reviewed Archit branch. The workflow runs on Archit and main pushes. A push to Archit allows an initial build while a default-branch review is pending. Manual runs become available after the workflow exists on the default branch. Open Actions → Build CyberSaathi APK and Pages → Run workflow, select Archit and run. A repository administrator may need to enable Actions.
4. Select the run → Test and build web app and APK. The job installs Node 22, Java 21 and locked npm dependencies, runs tests, builds dist, synchronizes Capacitor and runs Gradle. If it fails, expand the first red step. For a lock mismatch use npm install locally and review both package files. For compilation errors reproduce npm run build. For Gradle errors check the first cause and SDK 36 availability. The artifact step fails when app-debug.apk is missing.
5. Under Artifacts download CyberSaathi-APK and extract the ZIP. Transfer app-debug.apk to the phone. Rebuild after every app or public configuration change. [Running a workflow](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow) · [Artifacts](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/download-workflow-artifacts)

## Public GitHub Pages setup

1. In [Hydrogen → Settings → Pages](https://github.com/hawadai/Hydrogen/settings/pages), under Build and deployment choose **GitHub Actions** for Source. If the repository already hosts a different site, coordinate the site's replacement with its owner.
2. Under Settings → Environments → github-pages, check the deployment branch rules. If this environment is restricted, allow **Archit** as a deployment branch while preserving existing rules. Repository admins can configure Pages and environment access.
3. Pushes to Archit build the downloadable APK and publish the web app. Pushes to main build the APK only. Once the workflow exists on the default branch you can also use **Run workflow** and select Archit. If a previous run already built the APK while Pages was disabled, enable Pages and re-run all jobs.
4. Open **Publish GitHub Pages** in the successful run and follow the deployment link. The expected address is [https://hawadai.github.io/Hydrogen/](https://hawadai.github.io/Hydrogen/). Check it in a private browser window, load the demo image and try a QR scan. Camera access requires HTTPS and permission. Only the contents of dist are published. The APK is a separate Actions artifact.
5. For online scanners, deploy the updated Supabase functions. Their CORS list includes https://hawadai.github.io. For a custom domain update the exact origin in supabase/functions/_shared/server.ts, then redeploy. Use only public configuration in the Vite build. Sites on the same GitHub Pages origin share browser storage.

For a Pages 404 during deployment check the Pages source and repository plan. For a deployment protection error check the github-pages environment branch rules. The Android artifact remains downloadable after a successful build even if the Pages deployment fails. [GitHub Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## Android phone

Use Android 7.0 or newer with a current Android System WebView. Open the APK in Files. If prompted, allow that specific file manager to install unknown apps for this installation. Tap Install, open CyberSaathi, then revoke that install permission. Only grant camera access when scanning. Start in airplane mode to confirm the app is bundled. If Android reports an incompatible update, the debug certificate may differ across runners. Use a fresh test device or the same signing environment. Removing the old app loses local state and may lose access to the anonymous session.

## Local developer build

Install JDK 21 and Android SDK command line tools, platform 36, build-tools 35.0.0 and platform-tools. Set JAVA_HOME and ANDROID_HOME to those installation folders. Use Node 22.12+ and run these in the project root on Windows.

```powershell
npm ci
npm test
npm run build
npx cap sync android
.\android\gradlew.bat -p android :app:assembleDebug
```

The APK appears at android/app/build/outputs/apk/debug/app-debug.apk. On Linux use `cd android` then `bash gradlew :app:assembleDebug`. Debug builds are signed with temporary development keys and allow debugging. A release requires a protected signing key, a release build, versioning and a distribution review. [Capacitor environment](https://capacitorjs.com/docs/v8/getting-started/environment-setup) · [Android signing](https://developer.android.com/studio/publish/app-signing)

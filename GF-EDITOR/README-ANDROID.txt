GF EDITOR — ANDROID PROJECT

Your supplied website code has been preserved. The original HTML, CSS, JavaScript,
images, and other website assets are copied into www/ for Capacitor. The original
site files are also retained at the project root.

APP DISPLAY NAME: GF EDITOR
ANDROID APPLICATION ID: com.greenfire.gfeditor
LAUNCHER ICON SOURCE: resources/icon-only.png (your existing Green Fire logo)

BUILD STEPS (Windows)
1. Install Android Studio and make sure the Android SDK is installed.
2. Open Command Prompt in this GF-EDITOR folder.
3. Run: npm install
4. Run: npx cap add android
5. Run: npx capacitor-assets generate --android
6. Run: npx cap sync android
7. Run: npx cap open android
8. In Android Studio, wait for Gradle sync, then choose Build > Build Bundle(s) / APK(s) > Build APK(s).

The APK is normally created under:
android/app/build/outputs/apk/debug/app-debug.apk

NOTES
- Do not rename www/index.html or change the webDir setting.
- The supplied website HTML/CSS/JS was not rewritten.
- Only the web app manifest's name and short_name were changed to GF EDITOR.
- The package ID is a new identifier chosen for this app. Keep it unchanged after release.
- Android Studio/SDK is required to compile the APK locally.

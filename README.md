# DuoCall — private two-person calling starter

This project contains:
- `server/`: Node.js + Socket.IO signaling server and a simple WebRTC calling page.
- `android/`: Android Studio WebView wrapper for installing the calling page as an app.

## Important
This is source code, not a compiled APK. A working call requires deploying the signaling server over HTTPS and putting its URL in the Android app. WebRTC uses Google's public STUN server; some mobile networks require a TURN relay for reliable calls. The server is a starter and does not include account recovery, abuse moderation, or production-grade security review.

## 1) Deploy the server on Render
1. Upload the contents of `server/` to a GitHub repository (keep `package.json` and `server.js` at the repository root and `public/` as a folder).
2. In Render, create **New → Web Service** and connect that repository.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variable `ROOM_CODE` with a long private code known only to you two.
6. Deploy. Copy the HTTPS URL Render gives you.

## 2) Set the server URL in Android
Open `android/app/src/main/java/com/duocall/privatecall/MainActivity.kt`.
Replace `https://YOUR-RENDER-SERVICE.onrender.com` with your Render HTTPS URL.

## 3) Build the APK
1. Open the `android/` folder in Android Studio.
2. Let Gradle sync and install any requested Android SDK.
3. Choose **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
4. Install the resulting `app-debug.apk` on both Android phones.

Both phones open DuoCall and tap **Call** / **Answer**. Keep the app open while calling. This first version does not guarantee incoming calls when the app is force-closed or the phone is in deep sleep.

#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
BUILD_DIR="$PROJECT_DIR/build"
ANDROID_DIR="$PROJECT_DIR/android"
APP_NAME="Calculact"

for tool in node npm java; do
  if ! command -v "$tool" >/dev/null 2>&1; then
    echo "$tool is required to build the Android APK." >&2
    exit 1
  fi
done

NODE_MAJOR="$(node -p 'Number(process.versions.node.split(".")[0])')"
if (( NODE_MAJOR < 20 )); then
  echo "Node.js 20 or newer is required to build the Android app." >&2
  exit 1
fi

ANDROID_SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$HOME/Android/Sdk}}"
if [[ ! -d "$ANDROID_SDK" ]]; then
  echo "Android SDK not found. Install Android SDK Platform 35 and Build-Tools 35.0.0." >&2
  echo "Set ANDROID_HOME or ANDROID_SDK_ROOT to the SDK directory." >&2
  exit 1
fi
export ANDROID_HOME="$ANDROID_SDK"
export ANDROID_SDK_ROOT="$ANDROID_SDK"

if [[ ! -f "$ANDROID_SDK/platforms/android-35/android.jar" || ! -x "$ANDROID_SDK/build-tools/35.0.0/aapt" ]]; then
  echo "Android SDK Platform 35 and Build-Tools 35.0.0 are required." >&2
  echo "Install them with Android Studio's SDK Manager, then run this script again." >&2
  exit 1
fi

cd "$PROJECT_DIR"
npm run build

if [[ ! -d "$ANDROID_DIR" ]]; then
  npx cap add android
fi

npx @capacitor/assets generate \
  --android \
  --assetPath assets \
  --iconBackgroundColor '#15803D'
npx cap sync android

"$ANDROID_DIR/gradlew" --project-dir "$ANDROID_DIR" assembleDebug

APK_SOURCE="$ANDROID_DIR/app/build/outputs/apk/debug/app-debug.apk"
if [[ ! -f "$APK_SOURCE" ]]; then
  echo "Gradle completed without creating the expected APK: $APK_SOURCE" >&2
  exit 1
fi

mkdir -p "$BUILD_DIR"
cp "$APK_SOURCE" "$BUILD_DIR/$APP_NAME.apk"
printf 'Android APK created: %s\n' "$BUILD_DIR/$APP_NAME.apk"

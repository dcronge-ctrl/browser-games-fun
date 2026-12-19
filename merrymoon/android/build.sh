#!/usr/bin/env bash
# Builds a signed APK of the game with the plain Android SDK tools (no Gradle).
# Needs: JDK 17+, ANDROID_HOME with platforms;android-34 and build-tools;35.0.0.
# Signing key: $KEYSTORE (default android/merrymoon.keystore, created if missing; keep it
# safe and out of git, since updates must be signed with the same key).
set -euo pipefail
cd "$(dirname "$0")"
SDK=${ANDROID_HOME:?set ANDROID_HOME}
BT=$SDK/build-tools/35.0.0
JAR=$SDK/platforms/android-34/android.jar
KEYSTORE=${KEYSTORE:-merrymoon.keystore}
KS_PASS=${KS_PASS:-merrymoon}
OUT=build
VERSION=$(sed -n 's/.*android:versionName="\([^"]*\)".*/\1/p' AndroidManifest.xml)

(cd .. && npm run build)
rm -rf $OUT && mkdir -p $OUT/assets $OUT/classes $OUT/res
cp ../index.html $OUT/assets/index.html

"$BT/aapt2" compile --dir res -o $OUT/res/res.zip
"$BT/aapt2" link -o $OUT/base.apk -I "$JAR" --manifest AndroidManifest.xml -A $OUT/assets \
  --java $OUT/gen $OUT/res/res.zip --min-sdk-version 24 --target-sdk-version 34
javac -source 8 -target 8 -Xlint:-options -bootclasspath "$JAR" -d $OUT/classes \
  $(find src $OUT/gen -name '*.java')
"$BT/d8" --release --min-api 24 --lib "$JAR" --output $OUT $(find $OUT/classes -name '*.class')
(cd $OUT && cp base.apk unsigned.apk && zip -q -j unsigned.apk classes.dex)
"$BT/zipalign" -f -p 4 $OUT/unsigned.apk $OUT/aligned.apk

if [ ! -f "$KEYSTORE" ]; then
  keytool -genkeypair -keystore "$KEYSTORE" -storepass "$KS_PASS" -keypass "$KS_PASS" -alias merrymoon \
    -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Merrymoon After Hours" >/dev/null 2>&1
fi
APK=$OUT/merrymoon-after-hours-$VERSION.apk
"$BT/apksigner" sign --ks "$KEYSTORE" --ks-pass "pass:$KS_PASS" --ks-key-alias merrymoon --out "$APK" $OUT/aligned.apk
"$BT/apksigner" verify --print-certs "$APK" | head -2
echo "Built $APK ($(du -h "$APK" | cut -f1))"

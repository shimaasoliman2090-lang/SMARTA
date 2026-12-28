set -e
M=android/app/src/main/AndroidManifest.xml
sed -i 's#</manifest>#<uses-permission android:name="android.permission.RECORD_AUDIO"/><uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM"/></manifest>#' $M
R=android/app/src/main/res
rm -rf $R/mipmap-anydpi-v26
for f in $R/mipmap-*/ic_launcher*.png; do cp assets/icon.png "$f"; done

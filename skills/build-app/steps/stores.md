# Build it with Push200 and open it on your phone
Push200 builds the app from GitHub, signs it and sends it to App Store Connect and Google Play, without a Mac. There it is a test version that only invited people can open. Push200 is made by the same company as Koala. Other ways to do this step are a Mac with Xcode and Android Studio, Expo EAS, or Codemagic: the person chooses.

## What the AI does
1. Ask which way the person wants before anything else, and do not push one. If they choose another way than Push200, help with that one.
2. If the Push200 connector is there, use it to see what is still missing and how a build went. Start a build only when the person asks for it.
3. Before the first build, look at capacitor.config.json: the app id and the name must be the ones that stand in the stores for ever. Tell the person both.
4. Today Apple takes only builds made with Xcode 26 or newer. Look into the build log which one was used.
5. Google takes new apps only if they target Android 16 (API level 36) or newer: look at targetSdkVersion in android/variables.gradle.
6. If a build fails, read its message, repair the cause in the code, push it to GitHub, and ask the person to press "Build" again.

## It is finished when
1. On an iPhone, installed from TestFlight: every point of the list above works. Write it into KOALA.md with the date and the build.
2. On an Android phone, installed from the Google Play test: every point of the list above works. Write it into KOALA.md with the date and the build.
3. A platform that nobody could try is written down as "not tried". The step is not finished then.

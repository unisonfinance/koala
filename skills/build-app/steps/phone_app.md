# Turn it into a phone app
People find it in the store and it gets its own icon on the phone.

## What the AI does
1. Capacitor puts an existing web app into a phone app: npm i @capacitor/core, npm i -D @capacitor/cli, npm i @capacitor/ios, npx cap add ios, npm i @capacitor/android, npx cap add android, npx cap sync. Add only these platforms. The pages must be inside the app as built files. Capacitor says that server.url is not meant for finished apps.
2. The website with its server addresses stays on Vercel. The phone app is a second build of the same pages as plain files, made with the script in the ready-made part, and it calls the server with a pass instead of a cookie. The part says what was tested and what must be tried on a real phone.
3. Give it something a website does not have, such as notifications, the camera or working without internet. Apple turns down apps that are only a website.
4. Needed for the stores: delete my account inside the app, a privacy link inside the app, and "Sign in with Apple" or something equal if there is Google sign-in on iPhone.
5. Look now if an app with this name or id is in the person's store account already. If so, use its id. Write id, name and version into KOALA.md.
6. Push the folders of the chosen platforms to the same private GitHub repository.

## Ready-made code
Tested code for this step comes from get_code. Use it and do not write these parts anew: "phone" (The phone app: settings, its own build, and a safe way to the server).

## It is finished when
1. The phone files build and "npx cap sync" ends without an error, for each chosen platform.
2. The person has seen the id, the name and the version and said yes.
3. It was not on a phone yet, and nobody says that it works there. That comes with the next step.

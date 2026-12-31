# Give it a memory with Firebase
Firebase, from Google, remembers the people, bookings, orders and everything else.

## What the AI does
1. You can do points 2, 3 and 4 for the person, without a click in Firebase. Offer it: "Shall I make the Firebase project for you? You only approve the sign-in." Say the Google account, the name and the place of the database (it can never be changed), and wait for the yes. If this Google account never used Firebase, the person opens the console once and accepts Google's terms. Then, after the person approved "npx firebase-tools login": projects:create THE-ID, apps:create WEB "The name" --project THE-ID, firestore:databases:create "(default)" --location THE-PLACE --project THE-ID, deploy --only firestore:rules --project THE-ID, and apps:sdkconfig WEB for the firebaseConfig values. Always with --project, so that no other project is touched. A new project answers 403 "Cloud Firestore API has not been used" at first: the person opens the link in that message and presses Enable, then you wait a minute and try again. The app has to run near the database, or every page waits for an ocean: Vercel takes the USA if nobody says anything. Put the region beside the database into vercel.json, for example { "regions": ["syd1"] } for australia-southeast1 or ["fra1"] for europe-west3. Each command can take one or two minutes. If one was cut off, look what is there (firestore:databases:list, apps:list) before you repeat it. 
2. Point 5, the way of the server into the database: use the ready-made part "access". It is finished only when the online app has saved a record and shows it again. Then there is no key at all: Google lets in only the finished app of this one Vercel project. Ask for a yes first. Only for an app that is not on Vercel, or that keeps photos in Firebase, the person makes the key instead. The points about the key below count only then.
3. The values in firebaseConfig are made to be public. They say which project it is. What protects the data is the rules.
4. Keep all reading and writing on the server with the Firebase Admin SDK, or write strict Firestore rules. Start with rules that refuse everything, then open only what is needed, and only to the person it belongs to.
5. Test the rules: a stranger, and a second person who tries to read the first one's records, must both be refused.
6. Add an empty line for each key to .env.local, so the person sees where each one goes. The server key has many lines, so prepare it with two single quotes and let the person paste between them: FIREBASE_SERVICE_ACCOUNT='' . Without the quotes only the first line is read.
7. The person also puts these settings into Vercel (project, "Settings", "Environment Variables"), or the online app has no database. There the key goes in without quotes. Then deploy again.
8. The server key opens everything that customers write. So, once real customers come, it is taken out of .env.local again and stays only in Vercel. For trying things on this computer there are Google's emulators: a pretend Firebase without any key. The ready-made part "rules" has the settings. They need Java.
9. If people book something, use the ready-made part "bookings". Two people pressing at the same moment is the mistake that such apps make most often.

## Ready-made code
Tested code for this step comes from get_code. Use it and do not write these parts anew: "rules" (Rules: the database and the photo storage refuse every browser), "access" (The finished app gets into its own Firebase database without any key), "bookings" (Bookings: opening hours, free times, single places or groups, every week, and the owner's side. A place is never given twice (only for apps where people book)).

## It is finished when
1. A record made in the app is still there after closing the browser.
2. A stranger cannot read it.

## Careful
1. If "Generate new private key" is refused, the Google account belongs to a company that forbids it. Stop here: its administrator must allow it. Do not move a company's app to a private account to get around that.
2. If a key file was downloaded: delete it, also from the trash, once the key is in its place.

# Open the doors
A last round as a real customer, then people may come.

## What the AI does
1. Before the first real customer: the tool second_look. It is for an assistant that did not write this app, so start a helper with it, or the person opens a new chat in this folder. Repair what is serious, then look again.
2. Look at the finished address with check_launch. It shows what a stranger gets: often there is still a login page of Vercel, a missing certificate or Stripe in test mode, and the owner does not see it.
3. Run the stranger test from the ready-made part "proof" on the real address, first without and, after the person's yes, with an invented account. Ask for that yes in your first answer, and say until then that this half is not tested. It tries neither payments nor backups. Those have their own rehearsals in the steps "payments" and "backup": see that they were really done. Once real customers are in the app, run the second round only on a copy with a Firebase project of its own and invented people.
4. Go through the whole way as a new and as a returning customer, on phone and computer size, on the real address.
5. People need not wait for the stores: give the website an icon and a web app manifest, and write one line for the customers. On an iPhone: open the address in Safari, "Share", "Add to Home Screen", "Add". On Android in Chrome: the three dots, "Add to Home screen". Say that this is not yet the app from the store.
6. Before the person decides, show a short list: what was proved and when, what is not proved, what check_launch could not see, and the way back (Vercel, "Deployments", the older one, "Promote to Production"). Take noindex out and open the app for orders only after their yes.
7. Add title, description, sharing picture, icon and sitemap.xml. Take away test people and test orders, after the owner said yes. Then take the Firebase server key out of .env.local, so nobody reaches real customers by mistake while building. It stays in Vercel.
8. Make sure that errors reach the owner by email.

## Ready-made code
Tested code for this step comes from get_code. Use it and do not write these parts anew: "proof" (The stranger test: a program that tries to get into the finished app).

## It is finished when
1. check_launch shows nothing under "Broken for visitors", and everything it could not see was looked at by hand.
2. The privacy page and the contact page open without signing in.
3. The person said that customers may come.
4. The stranger test ended without FAIL, every ?? was looked at, and it says "Round 2: DONE". If it says NOT DONE, the same was tried by hand with two test people. If the app has no sign-in at all, round 2 is not needed.
5. Two strangers managed without help.
6. Yesterday's backup is there.

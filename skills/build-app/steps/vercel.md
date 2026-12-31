# Put it online with Vercel
Vercel is the computer on the internet where the app runs. After this, every saved version goes online by itself.

## What the AI does
1. Is 20 US dollars a month too much before the first customers come? Then do not talk the person into it. Netlify ( https://app.netlify.com/start ) has a free plan without a card that allows a business (its own pages, read 31 December 2026). Say the limits first: 300 credits a month, each publishing uses 15 of them, and when they are used up the app stands still until the next month. So publish at most about ten times a month, and try everything on this computer before. Koala has not tried this way yet. Visitors use up credits too, so few publishings are no guarantee. Koala's ready-made parts for keyless access, email and the nightly backup work only on Vercel today: on Netlify the server needs a key for Firebase, and email and backup have to be built and proved anew. So it fits a small first version without them, where the owner confirms bookings by hand. Say this before the person chooses. Read Netlify's page for the program the app is built with, and prove every step again. Moving to Vercel later stays possible.
2. A faster way exists for people who have a live Stripe account already: Stripe Projects opens accounts at many companies, such as Vercel, Supabase and Neon, and writes the settings into .env ( https://docs.stripe.com/projects ). Firebase, GitHub and Amazon were not in its list when Koala read it on 31 December 2026, and Koala has not tried it. Mention it only if it saves this person something, read the page of the day first, and let the person confirm every plan that costs money. Otherwise go the way below.
3. Before anything goes online, ask: "May I put a version with invented data on the internet, so you can try it on your phone? Whoever has the address can open it." Wait for the yes. Until the doors open it tells Google to stay away (noindex) and takes no real orders.
4. Ask which accounts and projects are there already, and say the name of the team and the project before you make or change one.
5. You can do the points about vercel.com/new for the person. Offer it: "Shall I make the Vercel project for you?" After the yes, and after the person approved "npx vercel login" in the browser: "npx vercel link --yes --project THE-NAME" makes the project and joins it to the GitHub repository. It also writes a file .env.local and changes .gitignore: look that your own lines are still there. Settings that are not secret go in with "npx vercel env add NAME production --no-sensitive --yes", the value over standard input. Then push, and look with "npx vercel ls" until it says Ready. Secret keys stay with the person, in the browser.
6. One Vercel project for the whole app: website, customer area and admin area. No second project.
7. If the build fails, read the log, repair the code and push again. If the build is right but an address answers 500, the reason stands in "npx vercel logs --environment production --since 10m --expand".
8. Write down the project name and the address ending in vercel.app in KOALA.md.

## It is finished when
1. The vercel.app address opens on the person's phone with its wifi switched off. No phone? On a computer in another place, or the phone of somebody they know. The person tries this and says what they see.
2. A small change that is pushed shows up there by itself.

## Careful
1. Settings of the app (environment variables) only count after a new deployment.

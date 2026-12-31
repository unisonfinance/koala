# Build a first version on this computer
Seeing it early is the best way to find out what is missing.

## What the AI does
1. This step needs a program that can write files and run them on the computer. If you cannot do that here, as in a normal chat, say so now and do not start. Give the person the notes as text and these clicks: open the Code tab of the Claude desktop app (or Claude Code, or Codex), choose a new, empty folder for the app, paste the notes and write "Continue from these notes with Koala". There, first say which folder it is and which step comes next.
2. Choose a common, well-supported set: Next.js for the website and its server part suits Vercel. It needs Node 22.15 or newer: look with node --version first. A new one, in an empty folder: npx create-next-app@latest . --js --app --eslint --no-tailwind --no-src-dir --use-npm --yes . It refuses a folder that holds other files (KOALA.md, Try it.html) or has capital letters or spaces in its name. Then make it in a new folder "new-app" inside, move everything from there up, also .gitignore, and delete the empty folder. KOALA.md stays where it is. Use pretend data for now, in the same shape as the real part will have it: if people book, look at get_code part "bookings" already now, if they order goods, at part "cart". Prices will come from Stripe later, so do not build a page for changing them. If a new Next.js project has cacheComponents or partialPrefetching in next.config, take both out: the ready-made code answers each request anew, and with them the build stops.
3. Work on the look as much as on the function. Begin with the ready-made part "look" and give it the colour and character of this business. Real words in place of filler text, phone size first, loading, empty and error states.
4. People can look around and choose before they need an account, and what they chose is still there after signing in.
5. The owner must be able to look at both sides now, before there is a real sign-in: put a thin line at the top of this first version, such as "Try-out with pretend orders. See it as the owner", and take it out later.
6. To show it on their phone: start it with "npx next dev -H 0.0.0.0", find the address of this computer in the wifi, and give the person http://THAT-ADDRESS:3000 . Phone and computer must be in the same wifi, next.config needs that address in allowedDevOrigins, and Windows may ask once if it may let this through. If it does not work after one try, leave it: after the step "vercel" it opens everywhere. Say that pretend data in the browser is different on each device.
7. Run it, open it, click through every page at phone and computer size, look at screenshots, and repair what looks wrong before showing it.
8. Make a .gitignore that leaves out .env files, keys and build folders, before the first commit.

## Ready-made code
Tested code for this step comes from get_code. Use it and do not write these parts anew: "look" (The look: colours, header, cards, forms, sign-in page, lists, and the owner's area with links at the side).

## It is finished when
1. The app runs on this computer without errors.
2. Every button does something.
3. Every page was looked at in phone and computer size, also with nothing in it and with an error.
4. The person likes how it looks.

# Connect your own web address
yourname.com looks like a real business, and email needs it too.

## What the AI does
1. Is the person on a phone, or does the page of the company look confusing? Then ask for a picture of the screen instead of letting them search. Signing in to their own account is free and changes nothing.
2. A test email that neither arrives nor comes back proves nothing yet: a message that it failed can take a day or more. Say that sending a test cannot break anything, and what was changed so far, if anything. Then look the address up again and compare the MX records with the picture.
3. Look the address up first: where its DNS is, and which records are there now. Koala shows only the most important records, not all of them. So before anything changes, the person takes a picture of the whole list on the DNS page, all pages of it, or saves it as a file if there is a button such as "Export". Keep it in the project folder. Then write each record that you change into KOALA.md, with its old value, so it can be put back.
4. Change or delete only the records that stand in the way of the ones Vercel asks for, name each of them to the person first, and get a yes. Nothing is switched off or deleted "to be safe". Afterwards look the address up again and compare with the notes.
5. If a website is there already, ask what it is before anything is changed. If it already goes to Vercel, the person looks in Vercel under Domains which project has it. It may be this app, and then nothing needs to be done, or another website that would go offline.
6. Leave MX and TXT records alone. They belong to the person's email.
7. Use the values from the person's own Vercel page. They differ from project to project. If Vercel says that the address is used in another account, it shows a TXT record with the name _vercel to add. That lets this project use it. Taking the address out and adding it again makes a new value.
8. If an old website shall stay: give the app a part of the address, such as app.yourname.com or book.yourname.com. That is one CNAME record, and the old website is not touched. Suggest this whenever somebody is not sure.
9. If the person asks why not their old hosting: some of it can run this kind of app too (Hostinger, and by its own help pages GoDaddy; not the shared plans of Bluehost). Koala's ready-made parts for Amazon and for the database without a key work only with Vercel, and there it was all tried. Say that, and let the person decide.
10. Change every place in the code and settings that still has the vercel.app address.

## It is finished when
1. Your address opens the app, with the lock in the browser, with and without www.
2. Email and a website that worked before still work.

## Careful
1. Never change the name servers for this. That can stop the email of the business.

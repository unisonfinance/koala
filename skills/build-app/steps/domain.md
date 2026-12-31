# Connect your own web address
yourname.com looks like a real business, and email needs it too.

## What the AI does
1. Look the address up first: where its DNS is, and which records are there now. Write the old records down in KOALA.md before anything changes, so they can be put back.
2. Change or delete only the records that stand in the way of the ones Vercel asks for, name each of them to the person first, and get a yes. Nothing is switched off or deleted "to be safe". Afterwards look the address up again and compare with the notes.
3. If a website is there already, ask what it is before anything is changed. If it already goes to Vercel, the person looks in Vercel under Domains which project has it. It may be this app, and then nothing needs to be done, or another website that would go offline.
4. Leave MX and TXT records alone. They belong to the person's email.
5. Use the values from the person's own Vercel page. They differ from project to project.
6. Change every place in the code and settings that still has the vercel.app address.

## It is finished when
1. Your address opens the app, with the lock in the browser, with and without www.
2. Email and a website that worked before still work.

## Careful
1. Never change the name servers for this. That can stop the email of the business.

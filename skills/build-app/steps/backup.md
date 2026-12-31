# Make a backup every night
If something is deleted by mistake, or somebody breaks in, you can go back to yesterday.

## What the AI does
1. The ready-made job copies the database, the sign-ins (without passwords, which Google does not hand out) and the photos to Amazon, reads the files back and compares them. "_finished.json" is written last, so a half-finished backup is recognised. Settings in the Firebase, Vercel and Stripe pages are not in it: note them in KOALA.md.
2. It starts with a Vercel cron job at 3 in the morning of the person's own time. Vercel counts in UTC.
3. Every call without the secret is refused. Vercel sends it as "Authorization: Bearer" by itself.
4. The owner gets an email if a night failed, and a second job in the morning also notices a night that never started.
5. GitHub looks from outside every morning, so a night is noticed also when Vercel or Amazon is the problem. Practise it once with a pretended failure, and go on only when the person has GitHub's email in front of them.
6. Show the date of the last backup in the admin area.
7. Practise going back with the person once: the restore script first only checks a backup, and with --into it fills an empty second Firebase project with the records, the sign-ins and the photos. The dated folders are in Amazon, "S3", the bucket from the "Outputs". Never practise in the project with the real customers. Then sign in there as a test person and open a record, and a photo if the app has photos. People with a password must press "forgot your password" once after a real restore.

## Ready-made code
Tested code for this step comes from get_code. Use it and do not write these parts anew: "backup" (Backup every night of records, sign-ins and photos, with a check the next morning).

## It is finished when
1. A folder of today is in the bucket.
2. Reading it back gave the same number of records.
3. It was put back once into an empty second project: a test person could sign in there and saw their record. As long as this was not done, write "backup made, going back not tried" and do not count the step as done.
4. Calling the job without the secret gives 401.

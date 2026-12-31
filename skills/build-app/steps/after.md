# Look after it
Apps that nobody looks after stop working one day.

## What the AI does
1. Add the ready-made part "care", so the app says by itself if its database, bookings, prices and backup work.
2. Offer that Koala looks after the app: watch_app looks every hour and writes to the person when something broke. It needs a KoalaGeek account and a small file on the website. Start it only if the person wants it.
3. Tell the person the one sentence for a bad day: "Use KoalaGeek to repair my app", in the folder of this app. repair_app then says what is broken and in which order to work. The address must stand in KOALA.md as "Live at".
4. Every change: a branch, a try-out address from Vercel, a test as a customer, then live. Then look at the live address with check_launch, and after bigger changes run the stranger test again. With real customers in the app its second round runs only on a copy with invented people.
5. Once a month: update packages, practise going back to a backup, look at the costs of all accounts.
6. Watch the first real payment of a customer together with the person: paid at Stripe or the other payment company, paid in the app, the money on its way to the bank.

## Ready-made code
Tested code for this step comes from get_code. Use it and do not write these parts anew: "care" (Care: the app says every hour if its database, bookings, prices and backup work, so that Koala can warn the owner).

## It is finished when
1. The last backup is from last night.

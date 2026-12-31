# Build your own admin area
You need a place to see customers, orders and problems, without touching code.

## What the AI does
1. Same project, own address such as /admin, built with Shell from the ready-made part "look". Only the addresses in OWNER_EMAILS get in (the ready-made sign-in says so with who.owner), and the server checks it for every request. It stays on the website and does not go into the phone app of the customers.
2. If people book: the ready-made part "bookings" brings the owner's side on the server, /api/bookings/owner.
3. Show: people, what they sent or ordered, payments, problems, settings such as opening hours. Search, and a download as a spreadsheet.
4. Ask before anything is deleted, and write down who did what.

## Ready-made code
Tested code for this step comes from get_code. Use it and do not write these parts anew: "look" (The look: colours, header, cards, forms, sign-in page, lists, and the owner's area with links at the side).

## It is finished when
1. The owner tried it with their own account and gets in. A normal customer who types the address does not.
2. It can be used on a phone.

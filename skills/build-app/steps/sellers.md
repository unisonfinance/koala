# Pay out to several sellers (Stripe Connect)
Customers pay once in your app. Each seller gets their share on their own bank account, and your part stays with you.

## What the AI does
1. Koala has no ready-made code for this step. Say so to the person. Read the pages of the day before you write it, and use the version of the interface that they show: https://docs.stripe.com/connect/marketplace and https://docs.stripe.com/connect/marketplace/tasks/create .
2. What Stripe recommended for a new marketplace on 31 December 2026: accounts of the kind v2 (/v2/core/accounts) with dashboard "express", Stripe's own sign-up page for the sellers, and "destination charges". If one basket holds things of several sellers, or money is kept until the delivery, use "separate charges and transfers" instead.
3. A seller: make the account on the server, then an account link (/v2/core/account_links) with the use case account_onboarding. The link works once and is not sent by email: a button in the app makes a new one each time. That somebody came back does not mean they are finished. Only when the capability stripe_transfers is "active" may their things be sold.
4. A sale: the normal Checkout Session, with payment_intent_data[transfer_data][destination] for the seller and payment_intent_data[application_fee_amount] for the part of the platform. Both are worked out on the server from what is saved, never from the browser.
5. Money back: the refund needs reverse_transfer=true , or the seller keeps the money and the platform pays. refund_application_fee=true gives back the part of the platform too. Use what the person decided.
6. Never store bank details or identity papers of sellers. They type them at Stripe. The app keeps only the number of their account and if they are ready.
7. Each seller sees and changes only their own things and sales. Test it with two sellers.

## It is finished when
1. With test money: a new seller signs up at Stripe and is shown as ready only after that.
2. A customer pays, the seller's share and your part are the right amounts in Stripe.
3. Money back takes the share back from the seller, as you decided.
4. A seller who is not finished cannot sell, and no seller sees another one's sales.

## Careful
1. Taking money for others can need a licence or special tax rules in some countries. Ask an accountant or lawyer in your country before real customers pay.

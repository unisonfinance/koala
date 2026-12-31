# Switch on real payments
Now real customers can pay and the money goes to your bank.

## What the AI does
1. Never ask for the live keys or read them. The person puts them in.
2. Deploy again after the keys changed, then check that the app says "live" and that a live webhook answers 200.
3. Do not pay for the person. Everything was rehearsed with test money. What was bought with test money does not count any more once the live key is in.
4. Show the person where a payment is given back in Stripe (Payments, the payment, "Refund"), and how to go back to the version before if something is wrong: in Vercel, "Deployments", the older one, "Promote to Production".

## It is finished when
1. The app says "live" and the live webhook answers 200.
2. The rehearsal with test money worked for a new and for a returning customer, with a refund.

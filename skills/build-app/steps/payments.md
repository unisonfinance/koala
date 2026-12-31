# Take payments with Stripe, in test mode
Stripe takes the cards, so card numbers never touch your app. First everything is tried with pretend money.

## What the AI does
1. STOP before anything is opened: the country of the business is not known. Ask it, then call plan_app again with country. In many countries, such as Jamaica, Nigeria or Pakistan, there is no normal Stripe account, and this step is then another one. Never suggest a false country.
2. STOP before anything is opened at Stripe: this app also goes on phones, and it is not known what people get for their money. Ask that first, and if they can also buy on a website. Then call plan_app again with sells and web_checkout. For things used inside the phone app this step may not be needed at all.
3. Say in one sentence which account fits: somebody who sells only their own things needs a normal Stripe account and no Stripe Connect. Connect is for apps where the money of one customer is shared with other sellers. If that is so here, set sellers to true in the plan first, because it changes this step.
4. First decide with the ready-made part what is sold: something a person has from then on, or something that is paid each time anew, such as a booking or a cart. The second kind needs orders, or one payment would count for all.
5. Use Stripe's own payment page (Checkout). Read prices from Stripe by lookup key, and never write them into the code. Then the owner can change a price without a programmer.
6. Work out the amount on the server, never in the browser.
7. The webhook, not the "thank you" page, decides that something is paid. Check its signature with the raw body, expect the same event twice and in the wrong order, and ask Stripe again before giving anything out.
8. With some ways of paying the money comes days later, so look at payment_status and not only at "completed".
9. The order that works: account, keys into .env.local, products, then the code. The webhook needs an address on the internet, so make it for the vercel.app address or the own address, and put its key and the secret key into Vercel for Production, as long as only test keys are used. Do not use the address of a try-out (Preview): Vercel usually asks for a sign-in there, and Stripe is turned away. To try it on this computer, Stripe's own tool does it: stripe listen --forward-to localhost:3000/api/stripe .
10. If the webhook page asks for "Thin" or "Snapshot", choose "Snapshot", unless the code was written for thin events.

## Ready-made code
Tested code for this step comes from get_code. Use it and do not write these parts anew: "payments" (Stripe: payment page, webhook, and who has paid), "cart" (A cart: several things paid in one go (only for apps that sell goods)).

## It is finished when
1. The test card 4242 4242 4242 4242, any future date and any 3 digits, pays and the app shows it as paid.
2. Closing the page right after paying changes nothing: it is still paid.
3. A refund in Stripe shows in the app.
4. Stopping the subscription ends the access at the right moment.

## Careful
1. Never type a real card in the test place.
2. If a secret key was shown to anybody or pasted into a chat: on the API keys page press the three dots next to it, then "Rotate key", let the old one end now, and use the new one.

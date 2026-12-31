# Add PayPal next to card payments
Some customers trust PayPal more than typing a card. It is a second way to pay, so do it after card payments work.

## What the AI does
1. Koala has no ready-made code for PayPal. Say so. If the country is in Stripe's list, use Stripe's way and write no code for PayPal. Write into KOALA.md which way it is, "PayPal through Stripe" or "PayPal on its own", because the live step depends on it.
2. Otherwise read the pages of the day: https://developer.paypal.com/api/orders/v2/ and the guide for the JavaScript SDK v6. The server makes the order (POST /v2/checkout/orders) and takes the money (POST /v2/checkout/orders/ID/capture). The price comes from the server. Put the number of your own order into custom_id , and a fresh PayPal-Request-Id on each kind of call, the same one if a call is repeated.
3. Paid is only a capture with the status COMPLETED and the right amount and currency. A refusal can also arrive with the answer 201. PENDING is not paid yet.
4. Check each webhook with PayPal (POST /v1/notifications/verify-webhook-signature) with the Webhook ID and the event exactly as it came. Accept only SUCCESS, and expect the same event twice.
5. Use the same orders as for Stripe, so that one order can never be paid in both ways.
6. Subscriptions are a separate thing at PayPal, with products, plans and events of their own. Suggest single payments with PayPal and subscriptions only with cards, unless the person really needs both.

## It is finished when
1. The pretend buyer pays and the app shows it as paid.
2. Closing the window before the end charges nothing.
3. Money back at PayPal shows in the app.
4. A false message to the PayPal address of the app is refused.

## Careful
1. Without a business account and PayPal's own check, money can be held back. Look at your PayPal messages before you open.

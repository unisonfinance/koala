# Send email from your own address
Confirmations, receipts and new passwords must reach people and not land in spam.

## What the AI does
1. Write the emails: confirm your address, new password, payment received, money given back, welcome as a member, payment failed with a link to change the card, membership ended, message to the owner about a new customer. Short, with the name of the business. Set the address for answers (Reply-To) to a mailbox that somebody reads.
2. Stripe can send the receipt with the tax details itself: the person switches on "Successful payments" and "Refunds" at https://dashboard.stripe.com/settings/emails . Then the app does not send a second receipt.
3. The records of an old mailbox stay as they are, also its SPF record. Amazon proves itself with its own three records (DKIM), so nothing has to be mixed.
4. Keep addresses that do not work under 2 in 100, and complaints under 1 in 1000. Amazon looks at senders who are well above that and can stop them. So send only to people who signed up, and let them confirm their address first.
5. Firebase's own emails can be replaced by your own: make the link on the server with the Admin SDK and send it with Amazon.
6. With MAIL_RULES from the Amazon stack, Amazon keeps a list of addresses that bounced or complained and delivers nothing more to them. The owner finds it in SES under "Suppression list".
7. Adverts and newsletters do not go through here. They need consent, an unsubscribe link and a separate newsletter tool of the person's choice.

## Ready-made code
Tested code for this step comes from get_code. Use it and do not write these parts anew: "email" (Email through Amazon, without any key).

## It is finished when
1. Amazon shows the domain as "Verified".
2. A test email arrives in a Gmail inbox, not in spam, and its details show SPF or DKIM and DMARC as PASS.

## Careful
1. Only one _dmarc record may exist. If there is one already, leave it.

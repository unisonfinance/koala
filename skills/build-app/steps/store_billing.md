# Selling inside the phone app
Things that are used inside a phone app follow the rules of the stores, not those of Stripe. If this is wrong, the app is turned down.

## What the AI does
1. Read the rules of the day first: https://developer.apple.com/app-store/review/guidelines/ (3.1) and https://support.google.com/googleplay/android-developer/answer/9858738 . Tell the person in three sentences what they mean for this app, in the countries where it is offered, and what you are not sure of.
2. Koala has no ready-made code for this. Say so. Use a well-kept package for Capacitor that speaks with both stores, and read its own guide. The server asks the store if something is paid. It never believes the app alone.
3. If people buy only on the website: the phone app shows no price, no button and no link to buy, unless the rules of the day allow it. What was bought opens after signing in.
4. As long as this step is open, do not go on to "Send it to the stores".

## It is finished when
1. If people buy only on the website: the rule that allows this was read, stands in KOALA.md with its date, and nothing in the phone app leads to buying.
2. If people buy in the app, on an iPhone in Apple's test place: buying opens it, renewing keeps it open, stopping closes it at the right time, and on a second phone "Restore purchases" brings it back.
3. If people buy in the app, on an Android phone as a licence tester: buying opens it, renewing keeps it open, stopping closes it at the right time, and on a second phone it is there again.

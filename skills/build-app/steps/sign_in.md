# Let people sign up and sign in
Everybody gets their own account and sees only their own things.

## What the AI does
1. The ready-made part "practice" starts the whole app on this computer with real sign-in and invented people, without any account or key. Offer it before the person opens an account at Google. What was typed in it is gone when its window is closed.
2. The ready-made part "links" is only for apps where a customer opens their own page with a private link and no password. Leave it out otherwise.
3. Build sign-up, sign-in, sign-out, "forgot your password" and "delete my account". Apple and Google both want the last one.
4. Check on the server, for every request, who is asking and if it is theirs. Hiding a button protects nothing.
5. Make people confirm their email address.
6. The admin area opens only for the addresses in OWNER_EMAILS. Put the owner's address there now.

## Ready-made code
Tested code for this step comes from get_code. Use it and do not write these parts anew: "sign_in" (Sign-in that the server checks, with sign-up, confirming, new password and deleting the account), "links" (Private links: a customer opens their own page without an account or a password (only for apps where that is enough)), "practice" (Practice: the whole app on this computer, with real sign-in and a real database that exist only here).

## It is finished when
1. A new person can sign up, sign out, sign in again and get a new password.
2. If the person wanted signing in with Google: it works on the online address too, not only on this computer.

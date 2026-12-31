# Switch on real payments
Now real customers can pay and the money goes to your bank.

## What the AI does
1. Never ask for the live keys. The person puts them in.
2. Deploy again after the keys changed. Test payments must not count any more.
3. Say "ready for the first payment", not "payments work", until the first real one went through.
4. An older version of the app in Vercel still has the test keys. Do not go back to it without looking.

## It is finished when
1. The rehearsal with pretend money worked, with money given back.
2. The app uses the live keys, and a false message is still refused.

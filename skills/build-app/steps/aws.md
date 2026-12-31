# Open an Amazon account (AWS)
Amazon sends the emails of the app and keeps the daily backup in a second place, away from Google.

## What the AI does
1. No Amazon access keys are needed. Vercel proves who it is (OIDC, see https://vercel.com/docs/oidc/aws ), and Amazon lends one role to exactly this project, only in production. The file koala-amazon.yaml makes all of it: the role, a private place for the backups with versions, and the email address. Get it with get_code, with the Vercel team, the project and the web address filled in, and save it in the project folder.
2. In Vercel the team's OIDC setting must be on "Team" issuer mode, which is the default for new teams.
3. If the stack fails with "already exists", Vercel or the email address was added to this Amazon account before: the person deletes the failed stack and creates it again with that question on "yes".
4. The three settings from "Outputs" go into Vercel for Production. None is a secret, so the person may read them to you.
5. In the code use the package @vercel/oidc-aws-credentials-provider .

## Ready-made code
Tested code for this step comes from get_code. Use it and do not write these parts anew: "amazon" (Everything at Amazon in one file).

## It is finished when
1. The stack says CREATE_COMPLETE.
2. The online app can store a test file with the role, and a try-out address cannot. Sending is tried in the email step.

## Careful
1. Never make access keys for the main ("root") user.

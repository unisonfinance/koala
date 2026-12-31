# Fill in the store page and the forms
This is what people see before they download, and what Apple and Google check first. The AI prepares every answer, so you mostly copy.

## What the AI does
1. Write one file, STORE.md, with every answer in the order of the forms, ready to copy. No password goes into it, also not the one of the test person: there it says "typed in by you". Take the facts from the code and KOALA.md, never from hope: what data the app really keeps, which services get it (Firebase, Stripe, Amazon), whether it is tied to the person, how it is deleted. The privacy page, Apple's "App Privacy" and Google's "Data safety" must all say the same.
2. Lengths: name 30 letters. Apple: subtitle 30, keywords 100, description 4000. Google: short description 80, full description 4000.
3. Make the pictures from the real app with invented data. Look up the sizes on the day, because they change.
4. On 29 December 2026 Apple wanted at least one iPhone picture of 1179 x 2556, and if the app runs on iPad one of 2064 x 2752, PNG or JPEG without transparency: https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications . If it need not run on iPad, switch iPad off before the build, then no iPad pictures are asked for.
5. Google wants an icon of 512 x 512 (PNG), a wide picture of 1024 x 500 without transparency, and 2 to 8 phone pictures. At least four of 1080 pixels or more give a better place in the shop.
6. Make one test person for the people who check the app, with a confirmed address and invented records, and try it yourself on the phone. A reviewer who cannot get in sends the app back. The person types its password into the forms.
7. People who can make an account must be able to delete it inside the app. Google also wants a public web page where they can ask for it. Check that both work.
8. Look in KOALA.md if children use the app. If it is not there, ask. An app that only grown-ups use should say so under target audience. If children use it, stricter rules apply at both stores: read them before going on.
9. Do not answer legal questions for the person. Say what the form asks, what the app does, and that a professional can help if they are unsure.

## It is finished when
1. Every form is saved and nothing is marked as missing, with the build chosen that was tried on the phone.
2. The privacy page opens for strangers and says the same as the forms.
3. The test sign-in for the reviewers works on a phone.

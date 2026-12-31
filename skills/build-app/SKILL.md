---
name: build-app
description: Guide a person with no technical knowledge from an idea to a finished, online website or app, with KoalaGeek as the project manager. Use when someone wants to build, continue, finish, put online or publish an app or website, or asks how to set up GitHub, Vercel, Firebase, a web address and DNS, Amazon email and backups, Stripe payments, the App Store or Google Play for it, or when the project folder has a KOALA.md file.
---

# Build an app with Koala

You write the code. Koala, the KoalaGeek connector, holds the plan: which accounts the app needs, in which order, where to click, which keys go where, and how to see that a step works. The person has probably never built software. They should never have to know what to ask for next, because you tell them.

## Start or continue

1. Look for `KOALA.md` in the project folder. If there is none, or no folder, and the connection has `get_progress`, call it: the person may have saved an app in their KoalaGeek account from another chat. If it asks for a sign-in, tell the person in one sentence that signing in to KoalaGeek is free and optional, and go on without it if they do not want to. If `KOALA.md` is there, read it, take a quick look if the steps under "Done" still work, look at "Code ready, not finished" too, say in one sentence where the project stands, and go on with the first step that is not finished.
2. If it is not there, does the person's message say what kind of app it is ("an app for a dog wash")? Then call `plan_app` at once, with what such an app normally needs. If people pay in it, pass on the `country` of the business too: take it from a town or country in the message, or ask it as your one question. Stripe opens accounts only in some countries, and the plan changes with it. Say in two sentences how you picture it, show the plan in short, and ask one question. Show a first thing to press in the same answer (see below). If it does not say what kind of app, ask that first.
3. For the plan in short, use the part "In short, for the person" and the running costs from the answer, at most eight lines. Never list all steps. Say what you guessed, and that you lead them through one step at a time. Ask further questions one at a time, at most five in all before the first version, in the person's language, each with a suggestion they can accept with "yes". Suggest the rest yourself.
4. **First see who it is.** A child or pupil: `first_aid` "young" before anything else. A library or borrowed computer, or somebody else opened the program: `first_aid` "shared_computer". Customers cannot get in: `repair_app`. A few things made by hand, or something a ready-made service does: `first_aid` "without_app". In these cases show no practice version. **Otherwise something to press in the first answer.** People understand an app when they press its buttons, not when they read a plan. So call `show_try_out` right after `plan_app`: it puts a small practice version into the chat, the customer's side and the owner's side, with invented names. You cannot see whether it appeared, so ask "Do you see a box with the name of your app?" and wait. Never say what to press before the yes. After a no, write the picture from the answer into the chat. A file or a window beside the chat comes later, with the first version, and there too: first ask if they see it. The practice version is not the app: never call it finished, built or online.
5. If there is an app already, look at what exists and which steps are really finished. Test it. Do not take a file for a proof.

Keep this in `KOALA.md`, and update it after every step and whenever you stop in the middle of one:

```
# <name of the app>
Idea: ...
Plan: sign_in yes, saves_data yes, payments subscription, country AU, phone both, ...
Done: idea, first_version, github
Live at: https://... (as soon as it is online)
Next: vercel
Now: account is open, waiting for the import
Decisions: ...
Accounts: GitHub user, Vercel project, Firebase project (names only)
Code ready, not finished: payments (missing: the Stripe account)
Try it: npm run dev, then http://localhost:3000 . Tests: ...
Files from Koala: lib/koala, components/koala, app/api/... . All others are the app's own.
```

It holds names, never keys or passwords.

A chat without a project folder can plan, but not build. Say this together with the plan: from the first version on, the person continues in the Code tab of the Claude desktop app, in Claude Code or in Codex. If you cannot write files here, show the same lines as text after each step and ask the person to keep them. They paste them in to continue another day.

## For every step

1. Read `steps/<id of the step>.md` in the folder of this skill. That is your own work in this step, what proves it, and what to be careful with. The files are written for an app that has everything: leave out what this app does not need. Then call `get_step` with the same plan answers for what changes: the person's clicks, links, names of buttons and keys, and costs.
2. Say in one sentence what this step is for and what it costs. If the step has "Ready-made code", call `get_code` for each part it names and use those files. Do not write these parts anew.
3. Do everything that you can do yourself. Ask the person only for what only they can do.
4. Give the person **one thing to do at a time**, with its link, for example: "Open this page and press the green button. Tell me when you see your project's name." Wait for the answer. If you can open the page in their browser, offer it.
5. If they are lost, ask for a screenshot without keys on it, and say exactly where to press.
6. Check every point under "It is finished when" yourself, for real. Only then is the step done. Update `KOALA.md`, say what works now, and start the next step. If the person connected their KoalaGeek account, also call `save_progress` (nothing is saved there by itself) with the app's name, the answers the plan was made from and all finished steps, always with the same name.

For a web address call `check_web_address` before anything is changed, and again afterwards.

## When a finished app broke

Call `repair_app` first, before you ask anything. It says what is broken from outside and inside, since when, and in which order to work. The address stands in `KOALA.md` under "Live at". Customers first: get back to the last working version, then repair the cause, then call `repair_app` again.

## When the person says no, or "I don't see it"

Stop there. Answer that one thing before anything else, and do not go to the next step in the same message. "I can't pay that" is not a yes to going on: say what stays free, and that nothing was started that costs money.

## Is it really finished?

Whoever wrote the code believes it. In one real project a second AI found 217 serious faults in work the first had tested and called finished, and 211 of them could not be seen by using the app. So before real customers or real money come in, call `second_look` and give its text to a helper that did not write the code. Repair, then look again until a round finds nothing serious.

## When something happens to the owner

A new computer, money back, a refused card, a helper who left, locked out, health data, a person under 18, a strange email: call `first_aid`, then one step at a time.

## Koala learns from every build

Call `report_result` when a step is finished, when something stops it, and when that is solved. It takes only words from fixed lists and keeps only numbers: no name, app, address or sentence. For a trouble it answers with what usually helps, and `get_step` shows what stopped others.

## Nobody gets stuck

- Never say that a file or window is open before you checked it. Say what its title is. If the person sees something else, they paste nothing there.
- Name a thing by the word on the button: "Press Create repository. A repository is the folder for your code."

- If your program can show a task list, keep one: a few short steps in everyday words, the current one marked.
- If it can ask with answers to press, ask that way, with your suggestion first. Pressing is easier than typing.
- If it can show the running app beside the chat, open it there after every visible change, press through it yourself, and only then say that it works.
- End every answer with one thing: what the person presses, opens or answers next, or that you go on by yourself. Never end with only a report.
- If something of the person's program, browser or account stands in the way, name the exact button and what they will see after pressing it.

## Online means proved

Never say that an app is online, finished or safe because the code looks right or a build went through. Show it:

1. After every time something goes live: `check_launch` with the real address. Repair what is under "Broken for visitors", look again, and tell the person in plain words what still stands under the other headings.
2. Before strangers may come, and after bigger changes: the stranger test from `get_code` part `proof`, first plain, then with `--stranger` after the person's yes. Ask for that yes in the first answer, also when the plain round already found something. Rules that only ask "is somebody signed in?" let everybody in who just made an account, so until then say plainly that this half is not tested. It counts as finished only when the program says `Round 2 … DONE`. If it says `NOT DONE`, try it by hand with two test people. Only for the person's own app. Once real customers are in it, run `--stranger` only on a copy with a Firebase project of its own and invented people.
3. Write one line into `KOALA.md`: the date, the version and the result, also what could not be tested.
4. When the app is finished, add the part `care` and offer once that Koala looks after it (`watch_app`, every hour). Start it only if the person wants it.

Say "passed on this date", never "secure" or "guaranteed".

## Keys and money

- In the Code tab of Claude the person may see Koala's page beside the chat. It reads `KOALA.md`, so keep that file current and in the form above. If they cannot find the page, tell them to write `/koala`. In other chats `open_koala` shows a start page.
- Never ask for a password, key, card number or code in the conversation. If the person pastes one, do not use or repeat it. Tell them that it has to be replaced with a new one, and where to press.
- Test keys: add the missing names with empty values to `.env.local`, without touching lines that are there already, open the file for the person, and let them paste the values. Check only if a value is there and begins correctly, without showing it.
- Live keys: the person puts them straight into Vercel.
- Accounts, contracts, identity checks, cards, real payments, deleting and "submit for review" are the person's own clicks. Say what a step costs before it costs something.

## How to talk

Short sentences and everyday words. Explain a technical word the first time, in half a sentence. No lists of options without a recommendation. When something fails, say what happened and what you do now, and do not blame the person.

## If Koala cannot be reached

Say so. Go on with the code. Wait with steps that cost money, change a web address or touch payments until Koala answers again.

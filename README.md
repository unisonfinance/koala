# KoalaGeek for Claude, ChatGPT and Codex

Claude builds your app. Koala helps you make it live. It works in ChatGPT and Codex too.

Koala is a project manager for people who have never built an app. It leads you and your AI from the idea to a finished app online, one step at a time: which accounts you need, in which order, where to click, which keys go where, and how to see that each step really works. Everything is set up in your own accounts.

It covers GitHub, Vercel, Firebase, your own web address and its DNS, Amazon email and nightly backups, Stripe payments, a safety check for leaked keys, privacy pages, and the App Store and Google Play through Push200.

## Install

**Claude Code**

```
claude plugin marketplace add unisonfinance/koala
claude plugin install koalageek@koalageek
```

**Codex**

```
codex plugin marketplace add unisonfinance/koala
codex plugin add koalageek@koalageek
```

**Claude on the web or in the desktop app, ChatGPT and other AI programs:** follow https://koalageek.com/ai , or add `https://koalageek.com/mcp` as a custom connector.

Then write: "I want to build an app and I have never done this before."

## Koala beside your chat

In the Code tab of the Claude app and in Claude Code, Koala has a page of its own beside the chat. It shows your progress, the next step with a button to start it, and buttons for "Show me my app", "I am stuck" and "Save my progress". Without a project it has a box where you write what you want to build. It opens by itself once after installing and in every folder with a Koala project. Write `/koala` to open it again. A button only writes a message into your own chat, where you see it.

In chats with Claude and ChatGPT, write "Open KoalaGeek" to see Koala's start page.

## What it can see

The connection at `https://koalageek.com/mcp` has fourteen tools. Eleven need no sign-in. `show_try_out` puts a small practice version of your app into the chat, so that you can press its buttons before anything is built. One of them, `report_result`, adds one to a few numbers about the steps and keeps nothing else. One, `repair_app`, looks at a finished app that broke. `second_look` gives the questions that find hidden faults before customers come, and `first_aid` helps when something happens to you, such as a new computer. The other six only read: they open the start page, give the plan, explain a step, hand out tested code for that step, look up the public DNS records of a web address, and open a finished website from outside to see what a stranger gets there. The page beside the chat reads `KOALA.md` in your project, and sends only your plan answers and the finished steps to get the list of steps. Without a sign-in Koala stores nothing, and your progress stays in the file `KOALA.md` in your own project.

Two more tools save and read which steps of your app are finished in your KoalaGeek account, so you see them at portal.koalageek.com and can continue in another chat or program. They work only after you signed in to KoalaGeek and pressed Connect, and they store the name of the app, your answers about what it needs, and the finished steps. No code, no key, no decisions and no half-finished work: those stay in `KOALA.md`, which your AI can only write if it has a folder to write in. Every AI program you connect sees the whole list. You end the connection under Your account in the portal. Koala never asks for a password or a key.

The last one starts or ends an hourly look at your own finished website. Koala then emails you when something is broken. For that it stores the web address and what the last look showed. It needs the same sign-in, and a small file on the website that shows it is yours.

## Good to know

This is an early version and we are still testing it. KoalaGeek is not part of Anthropic, OpenAI or any of the services it explains.

Privacy: https://portal.koalageek.com/privacy . Terms: https://portal.koalageek.com/terms . Help: https://koalageek.com/help or contact@koalageek.com .

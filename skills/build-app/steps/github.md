# Keep the code safe on GitHub
GitHub keeps every version of the code. If the computer breaks, nothing is lost, and Vercel takes the app from there.

## What the AI does
1. Check that git is there, and GitHub's own tool gh. If gh is missing, offer to install it from https://cli.github.com or use GitHub Desktop from https://desktop.github.com .
2. Start "gh auth login --web" for the person, who approves it in the browser. No access tokens in the conversation.
3. Look through what will be sent for keys and private files (the ready-made key check from get_code, part "safety", does this), say which repository it goes to, then commit and push to the private repository.

## It is finished when
1. "gh repo view" shows the repository as private.
2. The newest commit is there.
3. No .env file is in it.

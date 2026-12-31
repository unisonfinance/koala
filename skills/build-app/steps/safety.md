# Safety check
A new app is looked at by strangers and robots within hours.

## What the AI does
1. Look for keys in the code, in the whole git history and in what the browser downloads. A key that was ever pushed counts as stolen: the person makes a new one and switches the old one off. The ready-made check finds the common kinds of keys, not every secret, and it marks with ?? what it could not check. Before going live run it with --release. Switch on GitHub's own secret scanning for the repository too.
2. Try to be a bad visitor: open other people's records by changing the number in the address, send wrong amounts, call the admin area without being an admin, upload strange files.
3. Limit how often somebody can book or send a form: mayDo() in lib/koala/limit.js, from the ready-made part "sign_in". Firebase itself limits tries with a password.
4. Update packages with known holes.

## Ready-made code
Tested code for this step comes from get_code. Use it and do not write these parts anew: "safety" (A check for keys in the wrong place).

## It is finished when
1. The key check with --release ends without LOOK and without ??.
2. Every attempt above was refused.

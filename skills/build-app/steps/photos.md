# Store photos and files
Photos do not belong in the database. They get a place of their own.

## What the AI does
1. Use the ready-made part "photos" (get_code). Every photo goes through the server, which opens it, draws it again and counts how many the person has. The Storage rules of the part "rules" refuse every browser. Send them now, with the id of the project: npx firebase-tools deploy --only storage --project THE-PROJECT-ID .
2. The browser makes the photo smaller first, so it is quick on a phone. The server does not rely on that.

## It is finished when
1. A photo taken with a phone uploads and shows, also after closing the app and opening it again.
2. A very big file, and a text file whose name was changed to .jpg, are refused.
3. A second test person cannot open the photo of the first, and a signed-out browser gets nothing.

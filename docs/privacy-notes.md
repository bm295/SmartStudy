# Privacy notes

These notes describe the current prototype based on its code. They are not a published privacy policy; review them again before collecting data from real students or deploying the app.

## Information the app stores

| Information | Why it is used | Where it is stored |
| --- | --- | --- |
| Name, email, a generated user ID, role, and demo session token | To display a name and maintain the prototype's signed-in state. | Browser local storage on this device. The login is a demonstration and does not verify identity. |
| Study goal entered on the dashboard | To show the goal again when the dashboard is opened. | Browser local storage under a single shared key; it is not separated by user. |
| Practice history: question ID, topic, difficulty, whether the answer was correct, and answer time | To estimate topic mastery and choose future practice questions. | Browser local storage under a key based on the generated user ID. The selected answer itself is not stored. |

Topic mastery is calculated from the stored practice history. The current question bank is built into the app; uploading notes and generating questions are not available.

## Retention and access

- Data saved in local storage remains until it is cleared by the browser or the user; the app has no automatic expiry. Signing out removes the demo session but does not remove saved goals or practice history.
- A new demo user ID is generated on each login, so signing back in does not restore the previous user's practice history. The shared study goal can still appear to another person using the same browser and site.
- Users can remove locally saved data through their browser's site-data settings; this also clears the demo session. Clearing site data may remove other data for the same site.
- The current application code does not provide a backend for storing or syncing this study data. A hosting provider or future integration may process request data separately; review its practices before making broader claims.
- Do not enter sensitive personal information into a study goal or use real student data until access controls, data handling, and a published privacy policy are in place.

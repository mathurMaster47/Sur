# Sur 

Sur is a browser-based devotional reading library. Build a reading sequence from collections or individual stutis, then read page by page with original text, transliteration, or both.

## Library features

- Create multiple collections and assign a stuti to one or more collections.
- Organize stutis by category: Stuti, Aarti, Chalisa, Bhajan, Mantra, or Other.
- Search the library and filter it by category.
- Add private device copies of Community Library stutis to My Stutis and any personal collections.
- Share public stutis with share links, or publish them through the configured Google Apps Script endpoint.
- Keep every locally created, copied, or imported stuti in the protected “My Stutis” collection, alongside any other selected collections.
- Move stutis and collections to the device-only “Deleted Items” collection, restore them with Undo or within 30 days, and keep stutis from deleted collections in “My Stutis.”
- Share stutis through WhatsApp with a short message and compressed link; opening the link imports and opens the stuti on the recipient's device.
- Start with empty collections and save private stutis and preferences in this browser.

The app is a static client-side site. User data is stored in browser local storage; cloud publishing requires the Google Apps Script endpoint configured in `app.js`.

## Anonymous stuti views

Opening a public stuti in the reader sends one anonymous view increment for that stuti during that reader visit. The app also stores a random browser ID in local storage and sends it so the Apps Script can count one unique browser per stuti. The script stores a SHA-256 hash of that random ID rather than the ID itself. It is not a name or account, but clearing browser data or switching devices creates a new unique browser. Private stutis are not tracked; IP addresses are not used. Public stuti total and unique-browser counts appear in the Library and collection lists beside the language and page count. Requests use the existing Google Apps Script endpoint with a form-encoded `action=view` request.

To enable view counting, deploy the updated script in [`google-apps-script/Code.gs`](google-apps-script/Code.gs) as the web app used by `app.js`. The script adds a `Stuti Views` sheet with aggregate counts and a `Unique Stuti Viewers` sheet with one hashed browser ID per stuti. Replace the deployed script and create a new deployment version for the existing web app URL. Because the browser uses `no-cors`, it cannot verify whether an individual increment succeeded.

The reader has a saved “Hide top controls” option to collapse the language, add, display, and appearance controls while reading.

Collection pages have a separate saved “Hide top menu” control for the language switch, add-stuti shortcut, add-collection action, collection deletion, and Back to Home link.

The Home landing page also has a “+ Collection” action. Deleting a collection removes it from the reading sequence, while preserving its stutis in “My Stutis.” “My Stutis” and “Community Library” cannot be deleted.

Action feedback uses non-blocking toasts; destructive actions use in-app confirmation dialogs instead of browser pop-ups.

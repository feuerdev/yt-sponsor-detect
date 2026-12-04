# Privacy policy

Sponsor Skipper has no server, no analytics and no tracking. Everything it reads stays in your browser.

## What it handles

- **Captions and video IDs of the YouTube videos you open.** Sponsor Skipper reads the English captions and the ID of each video through your browser's own connection to YouTube, only to find sponsor reads. A model bundled with the extension analyses the captions on your computer. Captions are never uploaded or shared.
- **Estimates.** Finished estimates for your last 30 videos stay in Chrome's local storage, together with each video's ID, and are reused for up to 48 hours.
- **Corrections.** When you mark an estimate as "Not a sponsor", that correction stays in Chrome's local storage, under the video's ID, until you reset it.
- **Your settings.** The mode (Off, Manual or Automatic) is saved with `chrome.storage.sync`. When Chrome sync is on, Chrome syncs it between your own browsers through your Google account.
- **That you agreed.** Sponsor Skipper asks for your agreement before it reads anything on YouTube, and remembers your answer in Chrome's local storage.

Sponsor Skipper only talks to YouTube, and only from YouTube pages you open. It makes no other network requests.

## Permissions

- Access to `https://www.youtube.com/*`: to read captions and show the Skip and Undo controls on YouTube pages.
- `scripting`: to open YouTube's own transcript panel when captions can't be read directly.
- `offscreen`: to run the model in the background, outside the YouTube page.
- `storage`: for the estimates, corrections, settings and your agreement above.

## Limited Use

The use of information received by Sponsor Skipper adheres to the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), including the [Limited Use](https://developer.chrome.com/docs/webstore/program-policies/limited-use) requirements.

## Contact

Questions go to the issues of [feuerdev/yt-sponsor-detect](https://github.com/feuerdev/yt-sponsor-detect/issues).

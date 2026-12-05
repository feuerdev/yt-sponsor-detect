# Chrome Web Store listing

Everything the developer dashboard asks for, in its order. Regenerate the images with `node scripts/store-images.mjs` after `npm run build`, and look at each one.

## Package

Upload `yt-sponsor-detect-v<version>.zip` from the [latest release](https://github.com/feuerdev/yt-sponsor-detect/releases/latest).

## Store listing

**Name** (from the manifest): LocalSkip for YouTube™

**Summary** (from the manifest): Skips sponsor reads in YouTube™ videos. A local model finds them in the captions: no server, no crowdsourced database.

**Description:**

```
LocalSkip finds the sponsor reads in YouTube videos and skips them. A small model reads the video's English captions and runs on your own computer, so it works on any video with captions, including ones nobody has labelled, and nothing is uploaded.

How it works
• Skip automatically (the default): when playback reaches an estimated sponsor read, LocalSkip jumps past it. An Undo notice stays for eight seconds and takes you back to exactly where you were.
• Show Skip button: LocalSkip shows a Skip button instead and lets you decide.
• Off: LocalSkip does nothing.
Estimates appear as yellow marks on the timeline. From the popup or LocalSkip's button in the player you can pause automatic skipping for one video, watch a skipped segment, or mark an estimate as "Not a sponsor" so it isn't skipped again.

Good to know
• Videos need English speech captions. Self-promotion isn't detected.
• Estimates can include a few seconds of regular content.

Privacy
LocalSkip asks for your agreement before it reads anything. Captions are fetched by your browser from YouTube and analyzed on your computer. LocalSkip has no server, no analytics and no tracking. Estimates for your last 30 videos and your corrections stay in Chrome's local storage, and your mode setting syncs through Chrome.

LocalSkip is free and open source (GPL-3.0): https://github.com/feuerdev/yt-sponsor-detect
The bundled model is "ettin-17m-sponsor-combined-android" by CuriousDragon, CC BY-NC-SA 4.0, trained on SponsorBlock data (sponsor.ajay.app, CC BY-NC-SA 4.0).
YouTube is a trademark of Google LLC. LocalSkip is not affiliated with or endorsed by YouTube or Google.
```

**Category:** Entertainment

**Language:** English

**Store icon:** [src/icons/128.png](../src/icons/128.png)

**Screenshots** (1280×800):

1. [screenshot-1-skip.png](screenshot-1-skip.png)
2. [screenshot-2-manual.png](screenshot-2-manual.png)
3. [screenshot-3-popup.png](screenshot-3-popup.png)
4. [screenshot-4-privacy.png](screenshot-4-privacy.png)

**Small promo tile** (440×280): [promo-small.png](promo-small.png)

**Homepage URL:** https://github.com/feuerdev/yt-sponsor-detect

**Support URL:** https://github.com/feuerdev/yt-sponsor-detect/issues

## Privacy practices

**Single purpose:**

```
Finds sponsor reads in YouTube videos from their captions, with a model that runs on the user's computer, and skips them.
```

**Permission justifications:**

- Host permission `https://www.youtube.com/*`:
  ```
  Reads the English captions of the YouTube video being watched and shows the Skip and Undo controls and timeline marks in YouTube's player. LocalSkip runs on no other site.
  ```
- `scripting`:
  ```
  When captions can't be read directly, LocalSkip opens YouTube's own transcript panel on the current watch page to read them, and restores the panel afterwards.
  ```
- `offscreen`:
  ```
  Runs the bundled sponsor detection model in an offscreen document, outside the YouTube page, so analysis doesn't slow down playback.
  ```
- `storage`:
  ```
  Saves the user's mode setting (synced by Chrome), the estimates for the last 30 videos and the user's "Not a sponsor" corrections (local), and that the user agreed to the welcome page (local).
  ```

**Remote code:** No, I am not using remote code. The model and ONNX Runtime's WebAssembly are bundled in the package.

**Data usage:** tick website content (the captions LocalSkip reads) and web history (the IDs of watched videos, stored locally with their estimates and corrections). Both are only processed and stored on the user's computer, and the welcome page asks for consent before the first use. Leave every other type unticked, and tick all three certifications.

**Privacy policy URL:** https://github.com/feuerdev/yt-sponsor-detect/blob/main/PRIVACY.md

# LocalSkip

A Chrome extension that skips the sponsor reads in YouTube videos. It reads the video's English captions and runs a small sponsor detection model on your own computer, with WebGPU or on the CPU. There's no server and no crowdsourced database, so it also works on videos nobody has labelled.

## Install

Download the zip from the [latest release](https://github.com/feuerdev/yt-sponsor-detect/releases/latest) and unzip it. Open `chrome://extensions`, turn on Developer mode, click **Load unpacked** and choose the unzipped folder.

## Use

- **Automatic** (the default) skips an estimated sponsor segment when playback reaches it. An Undo notice stays for eight seconds and jumps back to exactly where you were.
- **Manual** shows a Skip button instead.
- **Off** stops detection.

The extension's popup and its button in YouTube's player controls show the current video's status, let you switch the mode, pause automatic skipping for one video, check again, watch a skipped segment, or mark an estimate as "Not a sponsor" for that video.

Estimates can include some ordinary content. Videos need English speech captions, and self-promotion isn't detected.

## Privacy

LocalSkip asks for your agreement before it reads anything on YouTube. Captions are fetched from YouTube by your browser and analyzed locally. They're never uploaded. Settings sync through Chrome. Finished estimates for the last 30 videos are kept in local storage and reused for up to 48 hours, and "Not a sponsor" corrections stay until you reset them. See the [privacy policy](PRIVACY.md).

## License

The extension's code is licensed under [GPL-3.0-only](LICENSE). The bundled Ettin model weights and the SponsorBlock-derived labels they were trained on stay under [CC BY-NC-SA 4.0](licenses/NOTICE.md), including its non-commercial condition. This project offers the extension free of charge. See the [third-party notices](licenses/NOTICE.md) and the [viewer attribution](docs/viewer-attribution.md).

Building and the evidence behind the detector are in [docs/development.md](docs/development.md).

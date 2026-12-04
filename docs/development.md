# Development

Use desktop Chrome 116+ and Node.js 24.15+.

```sh
npm ci
npm test
npm run setup
npm run build
```

`npm run setup` streams and verifies the pinned model assets from `src/model-spec.js`, and `npm run build` refuses to build without them. Load `dist/` as an unpacked extension through `chrome://extensions`. Model binaries, raw captions, browser profiles and authentication state are never committed.

The build ships only the ONNX Runtime files that `ort.webgpu.bundle.min.mjs` loads: the asyncify variant serves both the WebGPU and the CPU path.

## Live check

`node scripts/live-check.mjs <videoId> ...` loads `dist/` into Playwright's Chromium, opens each real YouTube video, waits for the extension's finished estimate and compares it with the video's SponsorBlock sponsor segments. It prints the backend, the estimates, how much of the sponsor time they cover and how many seconds of ordinary content they include. `--gpu` uses SwiftShader's software WebGPU to exercise the WebGPU path. YouTube refuses playback in this automated browser, so skipping and Undo are covered by the native browser tests: set `BENCH_CHROME` to a Chrome or Chromium binary when running `npm test`.

## Evidence and limits

The pinned Ettin INT8 detector with the Flow-derived decoder, GPU failure recovery, caption-panel recovery and the evaluation tooling in `bench/` come from the earlier benchmark work. The viewer uses provided word timestamps where available and estimated panel timing otherwise. That timing path needs its own evaluation: earlier cue-based quality measurements don't establish viewer accuracy or a bound on lost ordinary content.

[The implementation and evidence ledger](viewer-experience.md) separates source fixtures, rendered native-media checks, historical benchmark work and the remaining installed-extension, live YouTube and model checks. Synthetic detector fixtures don't prove accuracy.

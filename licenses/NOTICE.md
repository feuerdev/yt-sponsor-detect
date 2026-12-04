# Third-party notices

## Ettin model

Creator: CuriousDragon. Model/configuration: CC BY-NC-SA 4.0.

- Model: https://huggingface.co/CuriousDragon/ettin-17m-sponsor-combined-android
- Revision: `d4939256c49e92d158429a55fcf39477d003dd58`
- Model card: https://huggingface.co/CuriousDragon/ettin-17m-sponsor-combined-android/blob/d4939256c49e92d158429a55fcf39477d003dd58/README.md
- License: https://creativecommons.org/licenses/by-nc-sa/4.0/
- Base encoder: https://huggingface.co/jhu-clsp/ettin-encoder-17m (MIT).
- SponsorBlock-derived labels: https://sponsor.ajay.app (CC BY-NC-SA 4.0).

The INT8 model is the unchanged upstream quantized export. Attribution,
non-commercial and share-alike conditions apply separately to the weights.

## Flow-derived code

Author/project: seshuthota/Flow. License: GPL-3.0-only.

- Original source: https://github.com/seshuthota/Flow/tree/d3d628dfc15025b725d311c38c5891e9e2549948/ml/sponsor_detection
- Verification source: https://github.com/seshuthota/Flow-SponsorML/tree/6bfbf2b58490c22156836586f1ae27f437590154
- Port: `bench/adapters/ettin-text.mjs` (JavaScript preprocessing, BILOU/Viterbi decoding and window stitching).
- Integration modules: `src/ettin-engine.js` and `src/inference-worker.js`.
- Modified: ported to JavaScript and changed for this extension on 2026-10-09, with later changes recorded in the Git history.

Source provenance and port differences are in `bench/reference/ettin-parity.md`.
The full license is in `bench/reference/FLOW-LICENSE` and copied into extension
builds as `licenses/FLOW-GPL-3.0.txt`.

## Browser dependencies

- ONNX Runtime Web 1.29.0: Microsoft, MIT. Full license is copied to `licenses/ONNX-RUNTIME-MIT.txt` in extension builds. Source: tag `v1.29.0` of https://github.com/Microsoft/onnxruntime, the repository named by the `onnxruntime-web@1.29.0` npm package.
- Hugging Face Tokenizers 0.1.3: Hugging Face, Apache-2.0. Full license is copied to `licenses/TOKENIZERS-APACHE-2.0.txt` in extension builds. Source: tag `v0.1.3` of https://github.com/huggingface/tokenizers.js.

## Project licensing

The extension's code is GPL-3.0-only. The license text is `LICENSE` at the root
of the extension and of the repository.

The source code of each version is the Git tag `v<version>` of
https://github.com/feuerdev/yt-sponsor-detect, where `<version>` is the version
in `manifest.json`. The GitHub release of that version links to it, free of
charge.

The viewer modules adapt SponsorSkip (GPL-3.0-or-later). Their attribution is
`licenses/VIEWER-ATTRIBUTION.md` in the extension and
`docs/viewer-attribution.md` in the repository.

The bundled model weights stay under CC BY-NC-SA 4.0 with their attribution,
non-commercial and share-alike conditions. This notice does not grant
commercial rights or clear model-training-data rights.

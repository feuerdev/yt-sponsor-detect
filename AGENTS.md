# LocalSkip

A Manifest V3 Chrome extension that skips sponsor reads on YouTube with a local model. [docs/viewer-experience.md](docs/viewer-experience.md) describes the architecture and the evidence collected so far. [docs/development.md](docs/development.md) covers building.

There is no CI for PRs. The agent that implements a change verifies it before its PR is ready.

## Verification

| Change                                       | Run                                                                                                                         |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Any code                                     | `npm test`, and `npm run build` after `npm run setup`                                                                       |
| Detection or the runtime                     | also `node scripts/live-check.mjs` on a few real videos with sponsor reads (see [docs/development.md](docs/development.md)) |
| Anything a viewer sees or playback behaviour | also `npm test` with `BENCH_CHROME` set, and try it on a real YouTube video with a sponsor read                             |
| Only Markdown                                | nothing                                                                                                                     |

`npm test` runs `scripts/check.mjs`, `bench/check.mjs` and the Node tests one at a time. Tests that need a real Chrome are skipped unless `BENCH_CHROME` points to a Chrome binary. The extension version in `src/manifest.json`, `package.json` and `package-lock.json` must match.

Model binaries, raw captions, browser profiles and authentication state never go into Git.

The PR description has a Verification section: the head commit, each command with its result, and what you tried on YouTube.

## Licensing

The code is GPL-3.0-only. The bundled Ettin weights are CC BY-NC-SA 4.0, and their non-commercial condition applies to every distribution of the extension: no payments, ads, premium features or other commercial use. The extension is offered free of charge. Third-party notices are in [licenses/NOTICE.md](licenses/NOTICE.md).

## Consent

The Chrome Web Store requires consent before the extension handles user data. `src/viewer-content.js` starts nothing until `src/viewer/consent.js` reports consent, which `welcome.html` records. Installing, and updating without consent, opens that page. Keep [PRIVACY.md](PRIVACY.md) and `src/welcome.html` in line with what the code reads and stores.

## Releases

A push to `main` that changes [src/manifest.json](src/manifest.json) runs [the release workflow](.github/workflows/release.yml): if the manifest's version has no release yet, it downloads and verifies the pinned model, runs `npm test` with the native browser checks, builds, and publishes release `v<version>` with the zip to upload to the Chrome Web Store. The release's tag is the source of that version, as [licenses/NOTICE.md](licenses/NOTICE.md) promises. To release, bump the version in `src/manifest.json`, `package.json` and `package-lock.json` in a PR and merge it.

## Store

[store/LISTING.md](store/LISTING.md) holds the Chrome Web Store listing text and privacy answers. `node scripts/store-images.mjs` regenerates the store images in `store/` from the built UI after `npm run build`. Look at every image after regenerating. The icon's source is `src/icon.svg`, and `node scripts/icons.mjs` renders `src/icons/`.

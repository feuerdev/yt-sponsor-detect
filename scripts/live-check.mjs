import { chromium } from 'playwright';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const args = process.argv.slice(2);
const gpu = args.includes('--gpu');
const videos = args.filter(arg => !arg.startsWith('--'));
if (!videos.length) {
    console.error('Usage: node scripts/live-check.mjs [--gpu] <videoId> [<videoId> ...]');
    process.exit(2);
}

const dist = path.join(root, 'dist');
const context = await chromium.launchPersistentContext('', {
    channel: 'chromium',
    viewport: { width: 1280, height: 800 },
    args: [
        `--disable-extensions-except=${dist}`,
        `--load-extension=${dist}`,
        '--autoplay-policy=no-user-gesture-required',
        ...(gpu ? ['--enable-unsafe-webgpu', '--enable-unsafe-swiftshader', '--use-webgpu-adapter=swiftshader', '--use-angle=swiftshader'] : []),
    ],
});
const worker = context.serviceWorkers()[0] ?? (await context.waitForEvent('serviceworker'));
await worker.evaluate(() => chrome.storage.local.set({ consent: { version: 1 } }));

async function reference(videoId) {
    const response = await fetch(`https://sponsor.ajay.app/api/skipSegments?videoID=${videoId}&category=sponsor`);
    if (!response.ok) return [];
    return (await response.json()).map(({ segment }) => ({ start: segment[0], end: segment[1] }));
}

async function cached(videoId, timeoutMs) {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
        const entry = await worker.evaluate(async key => (await chrome.storage.local.get(key))[key], `viewer-cache:${videoId}`);
        if (entry) return entry;
        await new Promise(done => setTimeout(done, 1000));
    }
    return null;
}

function overlap(a, b) {
    return Math.max(0, Math.min(a.end, b.end) - Math.max(a.start, b.start));
}

const report = [];
try {
    const page = await context.newPage();
    for (const videoId of videos) {
        await page.goto(`https://www.youtube.com/watch?v=${videoId}`, { waitUntil: 'domcontentloaded' });
        const started = Date.now();
        const entry = await cached(videoId, 180000);
        const expected = await reference(videoId);
        const row = { videoId, reference: expected, seconds: Math.round((Date.now() - started) / 1000) };
        if (!entry) {
            row.result = 'no result within 180 s';
            console.error(JSON.stringify(row));
            report.push(row);
            continue;
        }
        row.backend = entry.diagnostics?.backend;
        row.estimates = entry.segments.map(({ start, end }) => ({ start: Math.round(start), end: Math.round(end) }));
        const covered = expected.reduce((sum, segment) => sum + entry.segments.reduce((part, estimate) => part + overlap(segment, estimate), 0), 0);
        const referenceSeconds = expected.reduce((sum, segment) => sum + segment.end - segment.start, 0);
        const estimatedSeconds = entry.segments.reduce((sum, segment) => sum + segment.end - segment.start, 0);
        row.sponsorCovered = referenceSeconds ? `${Math.round((100 * covered) / referenceSeconds)}%` : 'n/a';
        row.ordinarySkipped = Math.round(estimatedSeconds - covered);
        console.error(JSON.stringify(row));
        report.push(row);
    }
} finally {
    await context.close();
}
console.log(JSON.stringify(report, null, 2));
if (report.some(row => row.result)) process.exitCode = 1;

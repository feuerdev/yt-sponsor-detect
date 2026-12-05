import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const svg = readFileSync(`${root}src/icon.svg`, 'utf8');
const browser = await chromium.launch();
try {
    for (const size of [16, 32, 48, 128]) {
        const page = await browser.newPage({ viewport: { width: size, height: size } });
        await page.setContent(`<body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body>`);
        writeFileSync(`${root}src/icons/${size}.png`, await page.screenshot({ omitBackground: true }));
        await page.close();
    }
} finally {
    await browser.close();
}

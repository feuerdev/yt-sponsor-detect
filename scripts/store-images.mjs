import { chromium } from 'playwright';
import http from 'node:http';
import { mkdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = path.join(root, 'store');
mkdirSync(out, { recursive: true });

const types = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml', '.png': 'image/png' };
const server = http.createServer((request, response) => {
    const file = path.join(root, decodeURIComponent(new URL(request.url, 'http://local').pathname));
    if (!file.startsWith(root)) return response.writeHead(403).end();
    try {
        response.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream', 'access-control-allow-origin': '*' }).end(readFileSync(file));
    } catch {
        response.writeHead(404).end();
    }
});
await new Promise(done => server.listen(0, '127.0.0.1', done));
const base = `http://127.0.0.1:${server.address().port}`;

const fonts = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=block">';
const segment = { start: 118, end: 163, category: 'sponsor' };
const ready = { videoId: 'demo', token: 'demo', status: 'ready', mode: 'automatic', duration: 600, segments: [segment], diagnostics: { coverage: 'complete', coverageStart: 0, coverageEnd: 600, timing: 'word' } };

function playerPage(scene, headline, subline) {
    return `<!doctype html><html><head>${fonts}<link rel="stylesheet" href="${base}/dist/viewer.css"><style>
html,body{margin:0;width:1280px;height:800px;overflow:hidden}body{background:#0f1220;color:#fff;font-family:Inter,system-ui,sans-serif}
h1{margin:44px 0 6px;text-align:center;font-size:38px}p.sub{margin:0 0 26px;text-align:center;color:#b8c0d8;font-size:19px}
#movie_player{position:relative;width:1000px;height:563px;margin:0 auto;border-radius:16px;overflow:hidden;background:radial-gradient(circle at 30% 35%,#4f5d8c 0,#2a3150 45%,#161a2c 100%)}
.shape{position:absolute;border-radius:50%;filter:blur(2px);opacity:.55}.s1{width:260px;height:260px;left:120px;top:110px;background:#7c86c9}.s2{width:180px;height:180px;right:180px;top:170px;background:#c98f7c}
.shade{position:absolute;left:0;right:0;bottom:0;height:90px;background:linear-gradient(transparent,rgba(0,0,0,.65))}
.ytp-progress-bar{position:absolute;left:20px;right:20px;bottom:52px;height:5px;background:rgba(255,255,255,.3);border-radius:3px}
.played{position:absolute;left:0;top:0;bottom:0;width:31%;background:#e5e7eb;border-radius:3px}
.ytp-right-controls{position:absolute;right:16px;bottom:8px;display:flex;gap:8px;align-items:center;height:40px}
.ytp-button{width:40px;height:40px;background:none;border:0;color:#fff;padding:8px}.time{position:absolute;left:24px;bottom:18px;font-size:14px;color:#e5e7eb}
</style></head><body><h1>${headline}</h1><p class="sub">${subline}</p>
<div id="movie_player"><div class="shape s1"></div><div class="shape s2"></div><div class="shade"></div>
<div class="ytp-progress-bar"><div class="played"></div></div><span class="time">3:06 / 10:00</span>
<div class="ytp-right-controls"><button class="ytp-button ytp-settings-button" aria-label="Settings"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="1.8"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/></svg></button></div></div>
<script type="module">
import {PlayerUI} from '${base}/src/viewer/ui.js';
const scene=${JSON.stringify(scene)},segment=${JSON.stringify(segment)},ready=${JSON.stringify(ready)};
const ui=new PlayerUI(document,{behavior:()=>scene==='manual'?'manual':'automatic',timers:{setTimeout:()=>0,clearTimeout(){}}});
ui.bind(document.getElementById('movie_player'));ui.highlights([segment],ready.duration);
if(scene==='skip')ui.skipped({seconds:segment.end-segment.start,undo:()=>true});
if(scene==='manual'){ui.state({...ready,mode:'manual'});ui.suggest({segment,skip(){}});document.querySelector('.ss-control').click();document.activeElement.blur();}
window.done=true;
</script></body></html>`;
}

const chromeStub = state => `window.chrome={runtime:{getURL:p=>p,sendMessage:async()=>({state:${JSON.stringify(state)}}),onMessage:{addListener(){}}},
tabs:{create:async()=>{}},storage:{sync:{get:async()=>({viewerSchema:2,mode:'automatic'}),set:async()=>{}},local:{get:async()=>({consent:{version:1}}),set:async()=>{}},onChanged:{addListener(){}}}};`;

const browser = await chromium.launch();
try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    for (const [scene, file, headline, subline] of [
        ['skip', 'screenshot-1-skip.png', 'Sponsor reads skip themselves', 'LocalSkip finds them in the captions and jumps past. Undo is one click away.'],
        ['manual', 'screenshot-2-manual.png', 'Or decide yourself', 'Show a Skip button instead, and see every estimate on the timeline.'],
    ]) {
        await page.setContent(playerPage(scene, headline, subline));
        await page.waitForFunction(() => window.done === true);
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: path.join(out, file) });
    }

    const popup = await browser.newPage({ viewport: { width: 360, height: 640 } });
    await popup.addInitScript(chromeStub(ready));
    await popup.goto(`${base}/dist/popup.html`);
    await popup.waitForFunction(() => !document.getElementById('main').hidden && document.getElementById('segments').children.length > 0);
    const popupShot = (await popup.locator('body').screenshot()).toString('base64');
    await popup.close();
    await page.setContent(`<!doctype html><html><head>${fonts}<style>html,body{margin:0;width:1280px;height:800px;overflow:hidden}body{background:#0f1220;color:#fff;font-family:Inter,system-ui,sans-serif;display:flex;align-items:center;gap:72px;padding:0 110px;box-sizing:border-box}
div{flex:1}h1{font-size:40px;margin:0 0 14px}p{font-size:20px;color:#b8c0d8;line-height:1.5;margin:0}img{border-radius:14px;box-shadow:0 24px 70px rgba(0,0,0,.5);max-height:700px}</style></head>
<body><div><h1>Everything for the current video</h1><p>Switch between Off, a Skip button and automatic skipping, pause for one video, or mark an estimate as not a sponsor.</p></div><img src="data:image/png;base64,${popupShot}"></body></html>`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(out, 'screenshot-3-popup.png') });

    const welcome = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    await welcome.addInitScript(chromeStub(null));
    await welcome.goto(`${base}/dist/welcome.html`);
    await welcome.screenshot({ path: path.join(out, 'screenshot-4-privacy.png') });
    await welcome.close();

    const icon = readFileSync(path.join(root, 'src/icon.svg')).toString('base64');
    await page.setViewportSize({ width: 440, height: 280 });
    await page.setContent(`<!doctype html><html><head>${fonts}<style>html,body{margin:0;width:440px;height:280px;overflow:hidden}body{background:linear-gradient(135deg,#1e1b4b,#312e81);color:#fff;font-family:Inter,system-ui,sans-serif;display:flex;align-items:center;gap:18px;padding:0 30px;box-sizing:border-box}
h1{margin:0 0 6px;font-size:40px}p{margin:0;font-size:17px;color:#c7d2fe;line-height:1.35}</style></head>
<body><img src="data:image/svg+xml;base64,${icon}" width="150" height="150"><div><h1>LocalSkip</h1><p>Skips sponsor reads in YouTube videos. Runs on your computer.</p></div></body></html>`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(out, 'promo-small.png') });
} finally {
    await browser.close();
    server.close();
}

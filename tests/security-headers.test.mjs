import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const config = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
const rule = config.headers.find((entry) => entry.source === '/(.*)');
const headers = Object.fromEntries(rule.headers.map(({ key, value }) => [key, value]));

test('all routes send framing and content-type protections', () => {
    assert.equal(headers['X-Frame-Options'], 'SAMEORIGIN');
    assert.equal(headers['X-Content-Type-Options'], 'nosniff');
    assert.match(headers['Content-Security-Policy'], /frame-ancestors 'self'/);
    assert.match(headers['Strict-Transport-Security'], /^max-age=\d+$/);
});

test('CSP keeps browser tools and their real dependencies working', () => {
    const csp = headers['Content-Security-Policy'];
    // Astro islands + Vercel Analytics inline bootstrap, WASM tools (ffmpeg/ONNX/PDF).
    assert.match(csp, /script-src[^;]*'unsafe-inline'[^;]*'wasm-unsafe-eval'/);
    // Umami, OCR CDN runtime/font, background-removal models, model mirror, stock backgrounds.
    for (const host of ['umami.aixmb.cn', 'cdn.jsdelivr.net', 'huggingface.co', 'raw.githubusercontent.com', 'images.unsplash.com']) {
        assert.ok(csp.includes(host), host);
    }
    // Local file previews, downloads, workers and srcdoc print/preview frames.
    assert.match(csp, /img-src[^;]*blob:/);
    assert.match(csp, /media-src[^;]*blob:/);
    assert.match(csp, /worker-src[^;]*blob:/);
    assert.match(csp, /frame-src[^;]*blob:/);
});

test('permissions policy keeps camera, microphone and screen capture for tools', () => {
    const policy = headers['Permissions-Policy'];
    assert.match(policy, /camera=\(self\)/);
    assert.match(policy, /microphone=\(self\)/);
    assert.match(policy, /display-capture=\(self\)/);
    assert.match(policy, /geolocation=\(\)/);
});

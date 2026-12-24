// Checks what visitors, search engines and shared caches receive while the API is down,
// and that pages recover by themselves. It needs a production build and a working test API.
// Usage: npm run check:outage -- http://localhost:3001/api
import { strict as assert } from 'node:assert';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';

const api = (process.argv[2] || 'http://localhost:3001/api').replace(/\/+$/, '');
// A new base path in every run keeps earlier answers in the fetch cache out of the test.
const base = '/outage-' + Date.now() + '/api';
let mode = 'error';

const gate = createServer(async (request, response) => {
    if (mode === 'drop') return request.socket.destroy();
    if (mode === 'hang') return undefined;
    if (mode === 'error') return response.writeHead(500, { 'content-type': 'application/json' }).end('{}');
    try {
        const upstream = await fetch(api + request.url.slice(base.length));
        response.writeHead(upstream.status, { 'content-type': upstream.headers.get('content-type') ?? 'text/plain' });
        return response.end(Buffer.from(await upstream.arrayBuffer()));
    } catch {
        return response.writeHead(502).end();
    }
});
const listen = server => new Promise((resolve, reject) => {
    server.once('error', reject).listen(0, '127.0.0.1', () => resolve(server.address().port));
});

const [university, course, exam] = await Promise.all(['universities', 'courses', 'exams'].map(async section => {
    const body = await (await fetch(api + '/' + section)).json();
    const slug = (Array.isArray(body) ? body : body.data)?.[0]?.slug;
    assert.ok(slug, 'The test API has no ' + section);
    return '/' + section + '/' + slug;
}));
const pages = ['/universities', '/courses', '/exams', '/top-universities', university, course, exam];

const gatePort = await listen(gate);
const spare = createServer();
const port = await listen(spare);
await new Promise(resolve => spare.close(resolve));
const site = 'http://127.0.0.1:' + port;
const next = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', String(port)], {
    env: { ...process.env, CATALOGUE_API_URL: 'http://127.0.0.1:' + gatePort + base },
    stdio: 'ignore',
});

const get = async path => {
    const response = await fetch(site + path, { redirect: 'manual', signal: AbortSignal.timeout(60000) });
    await response.arrayBuffer();
    return { status: response.status, cache: response.headers.get('cache-control') ?? '',
        shared: response.headers.get('cdn-cache-control'), vercel: response.headers.get('vercel-cdn-cache-control') };
};
// A shared cache may not reuse this response without asking the server again.
const notReusable = ({ cache, shared }, label) => {
    assert.equal(shared, null, label + ' sends CDN-Cache-Control');
    assert.doesNotMatch(cache, /s-maxage=[1-9]|stale-while-revalidate|stale-if-error|immutable/, label + ' can be reused: ' + cache);
    assert.ok(/no-store/.test(cache) || (/max-age=0/.test(cache) && /must-revalidate/.test(cache)), label + ' needs revalidation: ' + cache);
};

try {
    for (let attempt = 0; ; attempt++) {
        assert.equal(next.exitCode, null, 'The site did not start. Run npm run build first.');
        try { await get('/robots.txt'); break; }
        catch (error) { if (attempt > 60) throw error; await new Promise(resolve => setTimeout(resolve, 500)); }
    }
    for (const [name, paths] of [['error', [...pages, '/sitemap.xml']], ['drop', [...pages, '/sitemap.xml']], ['hang', [exam]]]) {
        mode = name;
        await Promise.all(paths.map(async path => {
            const result = await get(path);
            assert.equal(result.status, 500, path + ' during "' + name + '"');
            notReusable(result, path + ' during "' + name + '"');
        }));
        const references = name === 'hang' ? null : await get('/llms.txt');
        if (references) {
            assert.equal(references.status, 503);
            notReusable(references, '/llms.txt');
        }
        console.log('API ' + name + ': ' + paths.length + ' pages return 500 and cannot be reused by a shared cache');
    }
    mode = 'ok';
    for (const path of [...pages, '/sitemap.xml', '/llms.txt']) {
        assert.equal((await get(path)).status, 200, path + ' after recovery');
    }
    for (const path of pages) {
        const result = await get(path);
        notReusable(result, path);
        assert.match(result.vercel ?? '', /^max-age=120\b/, path + ' lost its Vercel cache rule');
    }
    assert.equal((await get(exam.replace(/[^/]+$/, 'missing-performic-check'))).status, 404);
    console.log('API back: all pages return 200 on the first request');
} finally {
    next.kill();
    gate.closeAllConnections();
    gate.close();
}

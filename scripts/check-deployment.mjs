// Read-only. No sign-in, submitted forms, tokens or writes.
import { strict as assert } from 'node:assert';

const site = 'https://performic.in';
const api = (process.env.NEXT_PUBLIC_API_URL || 'https://performicserver.onrender.com/api').replace(/\/+$/, '');
const check = async (name, run) => {
    try {
        await run();
        console.log('PASS', name);
    } catch (error) {
        console.error('FAIL', name, error.cause?.code || error.message.slice(0, 160));
        process.exitCode = 1;
    }
};
const request = (url, options) => fetch(url, {
    redirect: 'manual', signal: AbortSignal.timeout(15000), ...options,
});

await check('HTTPS homepage', async () => {
    const response = await request(site);
    assert.equal(response.status, 200);
    assert.doesNotMatch(response.headers.get('x-robots-tag') || '', /noindex/i);
    const html = await response.text();
    assert.match(html, /<link rel="canonical" href="https:\/\/performic\.in\/?"/);
    assert.ok(html.includes('href="/universities/'), 'Catalogue links absent from homepage');
});

for (const source of ['http://performic.in', 'https://www.performic.in', 'http://www.performic.in']) {
    await check('Redirect from ' + source, async () => {
        const path = '/universities?stream=engineering';
        const response = await request(source + path);
        assert.ok([301, 308].includes(response.status), 'Expected permanent redirect');
        assert.equal(response.headers.get('location'), site + path);
    });
}

function checkOrigin(response) {
    if (new URL(api).origin === site) return;
    assert.equal(response.headers.get('access-control-allow-origin'), site,
        'Check CLIENT_URL on the API. Expected Access-Control-Allow-Origin for ' + site);
    assert.equal(response.headers.get('access-control-allow-credentials'), 'true');
}

await check('Public API returns JSON', async () => {
    const response = await request(api + '/courses');
    assert.equal(response.status, 200);
    assert.ok(Array.isArray(await response.json()), 'Invalid course data');
});

await check('Public review fields and exam content checks', async () => {
    for (const section of ['universities', 'courses', 'exams']) {
        const response = await request(api + '/' + section);
        assert.equal(response.status, 200);
        const rows = await response.json();
        assert.ok(Array.isArray(rows) && rows.length, 'No public records to verify for ' + section);
        for (const row of rows) {
            assert.equal(typeof row.noindex, 'boolean', section + ' is missing the noindex setting');
            for (const field of ['verified_at', 'next_review_at']) {
                assert.ok(row[field] === null || /^\d{4}-\d{2}-\d{2}$/.test(row[field]),
                    section + ' needs calendar dates for ' + field);
            }
            if (section === 'exams') assert.equal(typeof row.has_placeholder, 'boolean', 'Exam review flag missing');
        }
    }
});

await check('Browser access to public catalogue', async () => {
    const response = await request(api + '/courses', { headers: { Origin: site } });
    assert.equal(response.status, 200);
    checkOrigin(response);
});

if (new URL(api).origin !== site) {
    await check('Browser preflight for signed-in requests', async () => {
        const response = await request(api + '/courses', {
            method: 'OPTIONS',
            headers: { Origin: site, 'Access-Control-Request-Method': 'GET',
                'Access-Control-Request-Headers': 'authorization,content-type' },
        });
        checkOrigin(response);
        assert.ok(response.ok);
        assert.match(response.headers.get('access-control-allow-headers') || '', /authorization/i);
        assert.match(response.headers.get('access-control-allow-headers') || '', /content-type/i);
    });
}

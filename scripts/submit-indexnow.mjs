// Tells IndexNow engines, including Bing, that public pages changed.
// Preview: npm run indexnow
// Send:    INDEXNOW_KEY=... npm run indexnow -- --submit [/path /other-path]
const site = 'https://performic.in';
const args = process.argv.slice(2);
const key = process.env.INDEXNOW_KEY?.trim();
const chosen = args.filter(arg => arg.startsWith('/'));

const response = await fetch(site + '/sitemap.xml', { signal: AbortSignal.timeout(20000) });
if (!response.ok) throw new Error('The live sitemap returned HTTP ' + response.status);
const listed = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url.replaceAll('&amp;', '&'));
const urlList = chosen.length ? chosen.map(path => site + path) : listed;
const unknown = urlList.filter(url => !listed.includes(url));
if (unknown.length) throw new Error('Not in the sitemap: ' + unknown.join(', '));

console.log(urlList.join('\n'));
if (!args.includes('--submit')) {
    console.log('\nPreview of ' + urlList.length + ' URLs. Nothing was sent. Add --submit to send them.');
} else {
    if (!key) throw new Error('Set INDEXNOW_KEY to the same value as the live site');
    const keyLocation = site + '/indexnow.txt';
    const proof = await fetch(keyLocation, { signal: AbortSignal.timeout(20000) });
    if ((await proof.text()).trim() !== key) throw new Error(keyLocation + ' does not return this key');
    const result = await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ host: new URL(site).host, key, keyLocation, urlList }),
        signal: AbortSignal.timeout(20000),
    });
    if (!result.ok) throw new Error('IndexNow returned HTTP ' + result.status);
    console.log('\nSent ' + urlList.length + ' URLs. HTTP ' + result.status);
}

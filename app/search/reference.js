import { site } from './site';

export function reference(snapshot, lines, full = false) {
    if (!snapshot) return new Response('Catalogue temporarily unavailable', {
        status: 503, headers: { 'Cache-Control': 'no-store', 'Retry-After': '120' },
    });
    const labels = { universities: 'Universities', courses: 'Courses', exams: 'Entrance Exams' };
    const plain = text => String(text || '').trim().replace(/\s+/g, ' ').replace(/[\[\]]/g, '');
    for (const [section, rows] of Object.entries(snapshot.eligible)) {
        if (!rows.length) continue;
        const sample = !full && rows.length > 20;
        lines.push('', '## ' + labels[section] + (sample ? ' (sample)' : ''));
        for (const row of sample ? rows.slice(0, 20) : rows) {
            const extra = {
                universities: [row.location, full && row.streams?.join(', ')],
                courses: [full && plain(row.description).slice(0, 180)],
                exams: [full && row.info?.exam_full_name, full && row.exam_level, row.exam_date],
            }[section].filter(Boolean).map(plain).join(' · ');
            const link = '- [' + plain(row.name) + '](' + site + '/' + section + '/' + row.slug + ')';
            lines.push(link + (extra ? ' — ' + extra : ''));
        }
    }
    return new Response(lines.join('\n') + '\n', {
        headers: { 'X-Robots-Tag': 'noindex', 'Content-Type': 'text/plain; charset=utf-8' },
    });
}

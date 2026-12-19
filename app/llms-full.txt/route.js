import { catalogue, allUniversities, collection, validSlug } from '../search/catalogue';
import { indexable } from '../search/review';
import { brand, site } from '../search/site';

export const revalidate = 120;

export async function GET() {
    const [universities, courses, exams] = await Promise.all([
        allUniversities(), collection('courses'), collection('exams'),
    ]);

    const lines = [
        `# ${brand} — Full Catalogue Reference`,
        '',
        '> Independent college admissions and career counselling platform based in Kolkata, India. Official university fee circulars, seat matrices, and exam notices always take precedence over summaries.',
        '',
        '## Business Details',
        `- Legal / Brand Name: ${brand} (PerFormic)`,
        '- Office: 2/1, Russel St, Park Street area, Kolkata, West Bengal 700071, India',
        '- Telephone: +91 82072 83226',
        '- Email: performic45@gmail.com',
        '- Supported UI Languages: English (`/`, `/about`, `/contact`), Bengali (`/bn`, `/bn/about`, `/bn/contact`), Hindi (`/hi`, `/hi/about`, `/hi/contact`)',
        `- First Call Policy: Free initial discovery call; ongoing counselling and application management are paid services (ask for written scope, fee, and refund terms).`,
        '',
        '## Counselling & Guides',
        `- [Admission Counselling in Kolkata](${site}/admission-counselling-kolkata)`,
        `- [Admission & Exam Guides](${site}/guides)`,
        `- [WBJEE Choice Filling Guide](${site}/guides/wbjee-choice-filling) — Official sources: https://wbjeeb.nic.in/wbjee/ and https://wbjeeb.nic.in/ewbjee/`,
        `- [NEET UG Counselling Guide](${site}/guides/neet-counselling) — Official sources: https://mcc.nic.in/ and https://wbmcc.nic.in/`,
        `- [JEE Main & JoSAA Counselling Guide](${site}/guides/jee-main-josaa-counselling) — Official sources: https://josaa.nic.in/ and https://csab.nic.in/`,
        `- [College Fee Comparison Checklist](${site}/guides/college-fee-comparison) — Official sources: https://scholarships.gov.in/ and https://www.ugc.gov.in/`,
        `- [After Class 12 Career Options](${site}/guides/after-class-12-career-options)`,
        `- [Privacy Policy](${site}/privacy-policy)`,
        `- [Terms & Conditions](${site}/terms)`,
    ];

    if (Array.isArray(universities) && universities.length) {
        const eligible = universities.filter(u => validSlug(u.slug) && indexable('universities', u));
        if (eligible.length) {
            lines.push('', `## Indexed Universities (${eligible.length})`);
            for (const u of eligible) {
                const streamText = Array.isArray(u.streams) && u.streams.length ? ` | Streams: ${u.streams.join(', ')}` : '';
                const yearText = u.admission_open && u.admission_year ? ` | Admissions open (${u.admission_year})` : '';
                lines.push(`- [${u.name}](${site}/universities/${u.slug})${u.location ? ` — ${u.location}` : ''}${streamText}${yearText}`);
            }
        }
    }

    if (Array.isArray(courses) && courses.length) {
        const eligible = courses.filter(c => validSlug(c.slug) && indexable('courses', c));
        if (eligible.length) {
            lines.push('', `## Indexed Courses (${eligible.length})`);
            for (const c of eligible) {
                const desc = typeof c.description === 'string' && c.description.trim()
                    ? `: ${c.description.trim().replace(/\s+/g, ' ').slice(0, 180)}`
                    : '';
                lines.push(`- [${c.name}](${site}/courses/${c.slug})${desc}`);
            }
        }
    }

    if (Array.isArray(exams) && exams.length) {
        const examRows = [];
        for (let i = 0; i < exams.length; i += 5) {
            const batch = await Promise.all(exams.slice(i, i + 5).filter(r => validSlug(r.slug)).map(async row => {
                const { data } = await catalogue('exams/' + row.slug);
                return data?.slug && indexable('exams', data) ? data : null;
            }));
            for (const data of batch) {
                if (!data) continue;
                const meta = [data.exam_level, data.exam_date].filter(Boolean).join(' · ');
                const full = data.info?.exam_full_name ? ` — ${data.info.exam_full_name}` : '';
                examRows.push(`- [${data.name}](${site}/exams/${data.slug})${meta ? ` (${meta})` : ''}${full}`);
            }
        }
        if (examRows.length) {
            lines.push('', `## Indexed Entrance Exams (${examRows.length})`, ...examRows);
        }
    }

    return new Response(lines.join('\n') + '\n', {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
}

import { catalogue, allUniversities, collection, validSlug } from '../search/catalogue';
import { indexable } from '../search/review';
import { brand, site } from '../search/site';

export const revalidate = 120;

export async function GET() {
    const [universities, courses, exams] = await Promise.all([
        allUniversities(), collection('courses'), collection('exams'),
    ]);

    const lines = [
        `# ${brand}`,
        '',
        '> College admissions and career counselling service based near Park Street, Kolkata, India. Helps students compare Indian universities, courses, and entrance exams, and plan applications.',
        '',
        '## Office & Contact',
        '- Address: 2/1, Russel St, Park Street area, Kolkata, West Bengal 700071, India',
        '- Phone: +91 82072 83226',
        '- Email: performic45@gmail.com',
        `- Website: ${site}/`,
        '',
        '## Key Pages',
        `- [Home (English)](${site}/)`,
        `- [Home (Bengali)](${site}/bn)`,
        `- [Home (Hindi)](${site}/hi)`,
        `- [Admission Counselling in Kolkata](${site}/admission-counselling-kolkata): Discovery call, preparation checklist, cost comparison, and booking process.`,
        `- [Admission & Exam Guides](${site}/guides): Directory of independent planning guides (English, Bengali, Hindi).`,
        `- [WBJEE Choice Filling Guide](${site}/guides/wbjee-choice-filling): Official WBJEEB notice and rank-reading checklist.`,
        `- [NEET UG Counselling Guide](${site}/guides/neet-counselling): MCC AIQ vs WBMCC state quota, bond/fee checks, and document list.`,
        `- [JEE Main & JoSAA Counselling Guide](${site}/guides/jee-main-josaa-counselling): JoSAA/CSAB rules, Freeze/Float/Slide, and NIT/IIIT/GFTI comparison.`,
        `- [College Fee Comparison Checklist](${site}/guides/college-fee-comparison): Total degree cost, scholarship renewal, and loan checklist.`,
        `- [After Class 12 Career Options](${site}/guides/after-class-12-career-options): PCM, PCB, Commerce, and Humanities degree pathways.`,
        `- [Universities Directory](${site}/universities): Searchable Indian university catalogue.`,
        `- [Top Universities](${site}/top-universities): Featured campuses grouped by stream.`,
        `- [Courses Directory](${site}/courses): Browse academic courses and offering institutions.`,
        `- [Entrance Exams Directory](${site}/exams): Entrance exam overviews, timelines, and preparation sections.`,
        `- [About](${site}/about)`,
        `- [Contact](${site}/contact)`,
        `- [Full Index](${site}/llms-full.txt): Expanded markdown summary of indexed universities, courses, and exams.`,
        `- [Sitemap](${site}/sitemap.xml)`,
    ];

    if (Array.isArray(universities) && universities.length) {
        lines.push('', '## Universities (Sample)', ...universities
            .filter(u => validSlug(u.slug) && indexable('universities', u))
            .slice(0, 20)
            .map(u => `- [${u.name}](${site}/universities/${u.slug})${u.location ? ` — ${u.location}` : ''}`));
    }

    if (Array.isArray(courses) && courses.length) {
        lines.push('', '## Courses', ...courses
            .filter(c => validSlug(c.slug) && indexable('courses', c))
            .slice(0, 20)
            .map(c => `- [${c.name}](${site}/courses/${c.slug})`));
    }

    if (Array.isArray(exams) && exams.length) {
        const examRows = [];
        for (const row of exams.slice(0, 20)) {
            if (!validSlug(row.slug)) continue;
            const { data } = await catalogue('exams/' + row.slug);
            if (data?.slug && indexable('exams', data)) {
                examRows.push(`- [${data.name}](${site}/exams/${data.slug})${data.exam_date ? ` — ${data.exam_date}` : ''}`);
            }
        }
        if (examRows.length) {
            lines.push('', '## Entrance Exams', ...examRows);
        }
    }

    return new Response(lines.join('\n') + '\n', {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
}

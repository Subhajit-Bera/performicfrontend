import { guidePath, guides } from '../search/guides';
import { inventory } from '../search/inventory';
import { reference } from '../search/reference';
import { brand, site } from '../search/site';

export const dynamic = 'force-dynamic';

export async function GET() {
    const snapshot = await inventory();
    const lines = [
        `# ${brand}`,
        '',
        '> College admissions and career counselling service based near Park Street, Kolkata, India. Helps students compare Indian universities, courses, and entrance exams, and plan applications.',
        '',
        '## Office & Contact',
        '- Address: 2/1, Russel St, Park Street area, Kolkata, West Bengal 700071, India',
        '- Hours: Monday to Friday, 10:00 to 19:00 IST',
        '- Phone: +91 82072 83226',
        '- Email: performic45@gmail.com',
        `- Website: ${site}/`,
        '',
        '## Key Pages',
        `- [Home (English)](${site}/)`,
        `- [Home (Bengali)](${site}/bn)`,
        `- [Home (Hindi)](${site}/hi)`,
        `- [Admission Counselling in Kolkata](${site}/admission-counselling-kolkata): Discovery call, preparation checklist, cost comparison, and booking process.`,
        `- [Admission & Exam Guides](${site}/guides): All guides, with an index in English, Bengali and Hindi.`,
        ...guides.map(g => `- [${g.title}](${site}${guidePath(g.slug)}): ${g.note}`),
        ...(snapshot?.directories.has('/universities') ? [`- [Universities Directory](${site}/universities): Searchable Indian university catalogue.`] : []),
        ...(snapshot?.directories.has('/top-universities') ? [`- [Top Universities](${site}/top-universities): Featured campuses grouped by stream.`] : []),
        ...(snapshot?.directories.has('/courses') ? [`- [Courses Directory](${site}/courses): Browse academic courses and offering institutions.`] : []),
        ...(snapshot?.directories.has('/exams') ? [`- [Entrance Exams Directory](${site}/exams): Entrance exam overviews, timelines, and preparation sections.`] : []),
        `- [About](${site}/about)`,
        `- [Contact](${site}/contact)`,
        `- [Full Catalogue](${site}/llms-full.txt): Expanded markdown summary of available universities, courses, and exams.`,
        `- [Sitemap](${site}/sitemap.xml)`,
    ];

    return reference(snapshot, lines);
}

import { guidePath, guides } from '../search/guides';
import { inventory } from '../search/inventory';
import { reference } from '../search/reference';
import { brand, site } from '../search/site';

export const dynamic = 'force-dynamic';

export async function GET() {
    const snapshot = await inventory();
    const lines = [
        `# ${brand} — Full Catalogue Reference`,
        '',
        '> Independent college admissions and career counselling platform based in Kolkata, India. Official university fee circulars, seat matrices, and exam notices always take precedence over summaries.',
        '',
        '## Business Details',
        `- Legal / Brand Name: ${brand} (PerFormic)`,
        '- Office: 2/1, Russel St, Park Street area, Kolkata, West Bengal 700071, India',
        '- Hours: Monday to Friday, 10:00 to 19:00 IST',
        '- Telephone: +91 82072 83226',
        '- Email: performic45@gmail.com',
        '- Supported UI Languages: English (`/`, `/about`, `/contact`), Bengali (`/bn`, `/bn/about`, `/bn/contact`), Hindi (`/hi`, `/hi/about`, `/hi/contact`)',
        `- First Call Policy: Free initial discovery call; ongoing counselling and application management are paid services (ask for written scope, fee, and refund terms).`,
        '',
        '## Counselling & Guides',
        `- [Admission Counselling in Kolkata](${site}/admission-counselling-kolkata)`,
        `- [Admission & Exam Guides](${site}/guides)`,
        ...guides.map(g => `- [${g.title}](${site}${guidePath(g.slug)}): ${g.note} Updated ${g.updated}.`),
        `- [Privacy Policy](${site}/privacy-policy)`,
        `- [Terms & Conditions](${site}/terms)`,
    ];

    return reference(snapshot, lines, true);
}

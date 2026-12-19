import { brand, profiles, site } from './site';

export function JsonLd({ data }) {
    const json = JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c');
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function Organization() {
    const sameAs = Object.values(profiles).filter(value => value?.startsWith('https://'));
    return <JsonLd data={{
        '@type': 'Organization', '@id': site + '/#organization',
        name: brand, alternateName: 'PerFormic', url: site + '/', logo: site + '/Logo.png',
        telephone: '+918207283226', email: 'performic45@gmail.com',
        address: { '@type': 'PostalAddress', streetAddress: '2/1, Russel St, Park Street area',
            addressLocality: 'Kolkata', addressRegion: 'West Bengal', postalCode: '700071', addressCountry: 'IN' },
        ...(sameAs.length ? { sameAs } : {}),
    }} />;
}

export function WebSite() {
    return <JsonLd data={{
        '@type': 'WebSite', '@id': site + '/#website',
        name: brand, alternateName: 'PerFormic', url: site + '/',
        publisher: { '@id': site + '/#organization' },
        inLanguage: ['en-IN', 'bn-IN', 'hi-IN'],
        potentialAction: {
            '@type': 'SearchAction',
            target: { '@type': 'EntryPoint', urlTemplate: site + '/universities?search={search_term_string}' },
            'query-input': 'required name=search_term_string',
        },
    }} />;
}

export function UniversitySchema({ university, path }) {
    if (!university?.name) return null;
    const year = Number.parseInt(university.details?.established_year, 10);
    return <JsonLd data={{
        '@type': 'CollegeOrUniversity',
        name: university.name,
        url: site + path,
        ...(university.description ? { description: university.description } : {}),
        ...(university.image_url?.startsWith('https://') ? { image: university.image_url } : {}),
        ...(university.location ? { address: { '@type': 'PostalAddress', streetAddress: university.location, addressCountry: 'IN' } } : {}),
        ...(Number.isInteger(year) && year >= 1000 && year <= new Date().getFullYear() ? { foundingDate: String(year) } : {}),
    }} />;
}

export function CourseDirectorySchema({ course, universities = [], path }) {
    if (!course?.name) return null;
    return <JsonLd data={{
        '@type': 'CollectionPage',
        name: course.name,
        url: site + path,
        ...(course.description ? { description: course.description } : {}),
        ...(universities.length ? {
            mainEntity: {
                '@type': 'ItemList',
                numberOfItems: universities.length,
                itemListElement: universities.filter(u => u?.name && u?.slug).map((u, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    item: {
                        '@type': 'CollegeOrUniversity',
                        name: u.name,
                        url: site + '/universities/' + u.slug,
                    },
                })),
            },
        } : {}),
    }} />;
}

const MONTHS = {
    jan: '01', january: '01', feb: '02', february: '02', mar: '03', march: '03',
    apr: '04', april: '04', may: '05', jun: '06', june: '06',
    jul: '07', july: '07', aug: '08', august: '08', sep: '09', sept: '09', september: '09',
    oct: '10', october: '10', nov: '11', november: '11', dec: '12', december: '12',
};

function parseExamDateRange(raw) {
    if (typeof raw !== 'string') return null;
    const text = raw.trim();
    // Matches "May 20 - 24, 2026" or "May 20-24, 2026"
    const sameMonth = text.match(/^([A-Za-z]+)\s+(\d{1,2})\s*[-–]\s*(\d{1,2}),?\s+(\d{4})$/);
    if (sameMonth) {
        const month = MONTHS[sameMonth[1].toLowerCase()];
        if (!month) return null;
        const start = `${sameMonth[4]}-${month}-${sameMonth[2].padStart(2, '0')}`;
        const end = `${sameMonth[4]}-${month}-${sameMonth[3].padStart(2, '0')}`;
        if (Number.isFinite(Date.parse(start)) && Number.isFinite(Date.parse(end))) return { startDate: start, endDate: end };
    }
    // Matches "April 4 - 15, 2026" already handled above; single date "May 3, 2026"
    const single = text.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/);
    if (single) {
        const month = MONTHS[single[1].toLowerCase()];
        if (!month) return null;
        const start = `${single[3]}-${month}-${single[2].padStart(2, '0')}`;
        if (Number.isFinite(Date.parse(start))) return { startDate: start };
    }
    return null;
}

export function ExamSchema({ exam, path }) {
    if (!exam?.name) return null;
    const range = parseExamDateRange(exam.exam_date);
    if (!range) return null;
    return <JsonLd data={{
        '@type': 'Event',
        name: exam.name,
        url: site + path,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: { '@type': 'Place', name: 'India', address: { '@type': 'PostalAddress', addressCountry: 'IN' } },
        ...range,
        ...(exam.info?.exam_full_name ? { description: exam.info.exam_full_name } : {}),
    }} />;
}

export function Breadcrumbs({ items }) {
    return <JsonLd data={{
        '@type': 'BreadcrumbList',
        itemListElement: [['Home', '/'], ...items].map(([name, path], i) => ({
            '@type': 'ListItem', position: i + 1, name, item: site + path,
        })),
    }} />;
}

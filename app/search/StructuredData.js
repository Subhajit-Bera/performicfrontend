import { brand, profiles, site } from './site';

export function JsonLd({ data }) {
    const json = JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c');
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function Organization() {
    const sameAs = Object.values(profiles).filter(value => value?.startsWith('https://'));
    return <JsonLd data={{
        '@type': 'LocalBusiness', '@id': site + '/#organization',
        name: brand, alternateName: 'PerFormic', url: site + '/', logo: site + '/Logo.png', image: site + '/opengraph-image',
        telephone: '+918207283226', email: 'performic45@gmail.com',
        address: { '@type': 'PostalAddress', streetAddress: '2/1, Russel St, Park Street area',
            addressLocality: 'Kolkata', addressRegion: 'West Bengal', postalCode: '700071', addressCountry: 'IN' },
        hasMap: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(brand + ', 2/1 Russel Street, Kolkata 700071'),
        openingHoursSpecification: { '@type': 'OpeningHoursSpecification', opens: '10:00', closes: '19:00',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
        areaServed: [{ '@type': 'City', name: 'Kolkata' }, { '@type': 'State', name: 'West Bengal' }],
        founder: { '@type': 'Person', name: 'Mahaveer Jain' },
        ...(sameAs.length ? { sameAs } : {}),
    }} />;
}

export function WebSite() {
    return <JsonLd data={{
        '@type': 'WebSite', '@id': site + '/#website',
        name: brand, alternateName: 'PerFormic', url: site + '/',
        publisher: { '@id': site + '/#organization' },
        inLanguage: ['en-IN', 'bn-IN', 'hi-IN'],
    }} />;
}

export function UniversitySchema({ university, path }) {
    if (!university?.name) return null;
    const year = Number.parseInt(university.details?.established_year, 10);
    return <JsonLd data={{
        '@type': 'CollegeOrUniversity',
        name: university.name,
        mainEntityOfPage: site + path,
        ...(university.details?.website?.startsWith('https://') ? { url: university.details.website } : {}),
        ...(university.description ? { description: university.description } : {}),
        ...(university.image_url?.startsWith('https://') ? { image: university.image_url } : {}),
        ...(university.location ? { address: { '@type': 'PostalAddress', streetAddress: university.location, addressCountry: 'IN' } } : {}),
        ...(Number.isInteger(year) && year >= 1000 && year <= new Date().getFullYear() ? { foundingDate: String(year) } : {}),
    }} />;
}

export function CourseDirectorySchema({ course, universities = [], path }) {
    if (!course?.name) return null;
    const listed = universities.filter(u => u?.name && u?.slug);
    return <JsonLd data={{
        '@type': 'CollectionPage',
        name: course.name,
        url: site + path,
        ...(course.description ? { description: course.description } : {}),
        ...(listed.length ? {
            mainEntity: {
                '@type': 'ItemList',
                numberOfItems: listed.length,
                itemListElement: listed.map((u, i) => ({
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

// This is an overview, not a scheduled event with a confirmed venue and time.
export function ExamSchema({ exam, path }) {
    if (!exam?.name) return null;
    return <JsonLd data={{
        '@type': 'WebPage',
        name: exam.name,
        url: site + path,
        isPartOf: { '@id': site + '/#website' },
        about: { '@type': 'Thing', name: exam.name,
            ...(exam.info?.exam_full_name ? { alternateName: exam.info.exam_full_name } : {}) },
    }} />;
}

export function Article({ path, title, description, published, modified, lang = 'en' }) {
    const publisher = { '@type': 'Organization', '@id': site + '/#organization', name: brand, url: site + '/about' };
    return <JsonLd data={{
        '@type': 'Article', headline: title, description, inLanguage: lang + '-IN',
        mainEntityOfPage: site + path, image: site + '/opengraph-image',
        ...(published ? { datePublished: published } : {}), dateModified: modified,
        author: publisher, publisher,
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

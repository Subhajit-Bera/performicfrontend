import { record } from '../../../search/catalogue';
import { indexable } from '../../../search/review';
import socialImage from '../../../search/SocialImage';

const labels = {
    universities: 'University profile · Courses, fees and admissions',
    courses: 'Course overview · Compare colleges in India',
    exams: 'Entrance exam guide · Applications and preparation',
};

export async function GET(_request, { params }) {
    const { section, slug } = await params;
    if (!Object.hasOwn(labels, section)) return new Response(null, { status: 404 });
    const data = await record(section, slug);
    if (!data) return new Response(null, { status: 503, headers: { 'Cache-Control': 'no-store' } });
    if (!indexable(section, data)) return new Response(null, { status: 404 });
    const name = (data.course ?? data).name.trim();
    const image = socialImage(name.length > 96 ? name.slice(0, 93) + '…' : name, labels[section]);
    image.headers.set('Cache-Control', 'public, max-age=120, s-maxage=120');
    return image;
}

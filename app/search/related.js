import { collection } from './catalogue';
import { guidePath, relatedGuides, streamExams } from './guides';

const unique = links => [...new Map(links.map(link => [link[1], link])).values()];
const guideLinks = streams => relatedGuides(streams).map(g => [g.title, guidePath(g.slug)]);

async function examLinks(streams, except) {
    const wanted = streams.flatMap(stream => streamExams[stream] ?? []);
    const exams = await collection('exams') ?? [];
    return exams.filter(exam => wanted.includes(exam.slug) && exam.slug !== except)
        .map(exam => [exam.name, '/exams/' + exam.slug]);
}

export async function universityLinks(university) {
    const streams = university.stream_slugs ?? [];
    return [
        { key: 'courses', links: unique((university.offerings ?? []).filter(o => o.course_slug)
            .map(o => [o.course_name, '/courses/' + o.course_slug])) },
        { key: 'exams', links: await examLinks(streams) },
        { key: 'guides', links: guideLinks(streams) },
    ];
}

export async function courseLinks({ course, streams = [] }) {
    const slugs = streams.map(stream => stream.slug);
    const courses = await collection('courses') ?? [];
    return [
        { key: 'exams', links: await examLinks(slugs) },
        { key: 'guides', links: guideLinks(slugs) },
        { key: 'courses', links: courses.filter(row => row.slug !== course.slug).slice(0, 5)
            .map(row => [row.name, '/courses/' + row.slug]) },
    ];
}

export async function examPageLinks(exam) {
    const streams = Object.keys(streamExams).filter(stream => streamExams[stream].includes(exam.slug));
    const names = new Map((await collection('streams') ?? []).map(stream => [stream.slug, stream.name]));
    return [
        { key: 'colleges', links: [...streams.filter(stream => names.has(stream))
            .map(stream => [names.get(stream), '/universities?stream=' + stream]), ['All universities', '/universities']] },
        { key: 'guides', links: guideLinks(streams) },
        { key: 'exams', links: [...await examLinks(streams, exam.slug), ['All entrance exams', '/exams']] },
    ];
}

export async function streamLinks(stream) {
    return [
        { key: 'exams', links: await examLinks([stream]) },
        { key: 'guides', links: guideLinks([stream]) },
        { key: 'colleges', links: [['All universities', '/universities']] },
    ];
}

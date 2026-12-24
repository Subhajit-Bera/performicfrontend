// One list feeds the guide directory, sitemap, AI references, related links and
// article dates. Set `published` to the day each guide first goes live (YYYY-MM-DD) and
// then leave it alone. Until then no publication date is shown or sent to search engines.
// `updated` is the day the facts and sources were last checked. Change it only then.
export const guides = [
    { slug: 'wbjee-choice-filling', title: 'WBJEE choice filling guide', published: null, updated: '2026-12-24', translated: true, streams: ['engineering'],
        note: 'Round dates, rank reading with a worked example, and a checklist before locking.' },
    { slug: 'engineering-colleges-kolkata', title: 'Engineering colleges in Kolkata', published: null, updated: '2026-12-24', streams: ['engineering'],
        note: 'Fees, entrance routes and 2026 closing ranks compared, with sources.' },
    { slug: 'wbjee-vs-jee-main', title: 'WBJEE vs JEE Main', published: null, updated: '2026-12-24', streams: ['engineering'],
        note: 'Pattern, marking, colleges and counselling compared side by side.' },
    { slug: 'jee-main-josaa-counselling', title: 'JEE Main, JoSAA and CSAB counselling', published: null, updated: '2026-12-24', streams: ['engineering'],
        note: '2026 round calendar, Freeze, Float and Slide, and CSAB special rounds.' },
    { slug: 'neet-counselling', title: 'NEET UG counselling in West Bengal', published: null, updated: '2026-12-24', streams: ['medical'],
        note: 'All India quota and WBMCC state quota, 2026 round dates and documents.' },
    { slug: 'private-mbbs-fees-west-bengal', title: 'Private MBBS fees in West Bengal', published: null, updated: '2026-12-22', streams: ['medical'],
        note: '2026 fees for 16 private medical colleges, with full-course estimates.' },
    { slug: 'college-fee-comparison', title: 'College fee comparison checklist', published: null, updated: '2026-12-22', streams: ['engineering', 'medical', 'management', 'science', 'design-architecture'],
        note: 'A four-year cost worksheet, refund rules and loan questions.' },
    { slug: 'after-class-12-career-options', title: 'Career options after Class 12', published: null, updated: '2026-12-22', streams: ['science', 'design-architecture', 'management'],
        note: 'Degrees by subject group, with the entrance exam and length of each.' },
];

// A guide cannot have been changed before it was published, so the later date counts.
export const modified = ({ published, updated }) => published && published > updated ? published : updated;

export const guidePath = slug => '/guides/' + slug;
export const guideFor = path => guides.find(g => guidePath(g.slug) === path);
export const relatedGuides = streams => guides.filter(g => g.streams.some(s => streams.includes(s)));

// The exams that lead to courses in each stream.
export const streamExams = {
    engineering: ['wbjee', 'jee-mains', 'bitsat'],
    medical: ['neet'],
    management: ['cat'],
    'design-architecture': ['nid-dat'],
};

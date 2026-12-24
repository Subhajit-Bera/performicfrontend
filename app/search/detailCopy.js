// Search results cut titles at about 60 characters, so use the longest ending that fits.
const LIMIT = 60;
const BRAND = ' · PerFormic';

const fitTitle = (name, suffixes) => {
    const suffix = suffixes.find(text => (name + ' – ' + text + BRAND).length <= LIMIT) ?? suffixes.at(-1);
    return name + ' – ' + suffix;
};

export const brandedTitle = title =>
    /\bperformic$/i.test(title) || (title + BRAND).length > LIMIT + 5 ? title : title + BRAND;

export function detailCopy(section, item) {
    const [suffixes, fallbackDescription] = {
        universities: [['Courses, fees and admissions', 'Courses and fees', 'Fees'], 'Explore courses, fees and admission information for ' + item.name + (item.location ? ' in ' + item.location : '') + '.'],
        courses: [['Course overview and colleges', 'Colleges and course details', 'Colleges'], 'Explore ' + item.name + ' and compare universities offering this course in India.'],
        exams: [['Dates, pattern and syllabus', 'Dates and syllabus', 'Dates'], 'Review ' + item.name + ' exam information, application details, dates and preparation topics.'],
    }[section];
    const title = item.seo_title?.trim() || fitTitle(item.name, suffixes);
    const description = item.seo_description?.trim() || fallbackDescription;
    return { title, description };
}

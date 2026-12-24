export const site = 'https://performic.in';
export const brand = 'PerFormic Consultancy Services';
export const languages = ['en', 'bn', 'hi'];
export const translated = ['/', '/about', '/contact', '/admission-counselling-kolkata', '/guides', '/guides/wbjee-choice-filling'];
// Turn on only when every quote comes from a real family that agreed in writing.
export const showTestimonials = false;
export const profiles = {
    Facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL,
    Instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL,
    Linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL,
    Twitter: process.env.NEXT_PUBLIC_X_URL,
};

export function localPath(path, lang) {
    if (lang === 'en' || !translated.includes(path)) return path;
    return '/' + lang + (path === '/' ? '' : path);
}

export const sections = {
    universities: 'Universities',
    courses: 'Courses',
    exams: 'Entrance exams',
};

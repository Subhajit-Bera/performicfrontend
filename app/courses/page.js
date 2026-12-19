import Directory, { directoryMeta } from '../search/Directory';

export function generateMetadata() {
    return directoryMeta('courses');
}

export default function Page() {
    return <Directory section="courses" />;
}

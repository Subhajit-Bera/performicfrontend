import Directory, { directoryMeta } from '../search/Directory';

export function generateMetadata() {
    return directoryMeta('exams');
}

export default function Page() {
    return <Directory section="exams" />;
}

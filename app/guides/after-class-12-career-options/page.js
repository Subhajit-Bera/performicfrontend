import Link from 'next/link';
import Guide from '../../search/Guide';
import { pageMeta } from '../../search/metadata';

const path = '/guides/after-class-12-career-options';
const title = 'Degree and career options after Class 12 in India';
const intro = 'Narrow your Class 12 pathway by combining subject eligibility, entrance exams you are willing to prepare for, realistic college budgets, and the day-to-day work each profession involves.';
export const metadata = pageMeta(path, title, intro);

export default function Page() {
    return (
        <Guide
            path={path}
            title={title}
            intro={intro}
            questions={[
                [
                    'What are the core pathways after Class 12 Science (PCM)?',
                    'Students with Physics, Chemistry, and Mathematics typically consider B.Tech / B.E. (engineering), B.Arch (architecture), B.Sc / BS (Data Science, Computer Science, Physics, Mathematics), Aviation, Merchant Navy, or undergraduate management/design degrees via exams such as JEE Main, WBJEE, BITSAT, or CUET.',
                ],
                [
                    'What are the core pathways after Class 12 Science (PCB)?',
                    'Beyond MBBS and BDS via NEET UG, PCB students explore B.Pharm (pharmacy), B.Sc Nursing, Physiotherapy (BPT), Allied Health Sciences, Biotechnology, Genetics, Environmental Science, and Psychology — each with very different fee ranges and career timelines.',
                ],
                [
                    'What options fit Commerce and Humanities students?',
                    'Popular paths include B.Com / Honours, BBA / Integrated MBA (IPM), Economics, Chartered Accountancy / CMA / CS alongside graduation, Law (5-year integrated BA LL.B / BBA LL.B), Design (B.Des via NID DAT, UCEED, or NIFT), Journalism, and Social Sciences.',
                ],
                [
                    'How should you decide between a niche specialization and a broad degree?',
                    'Broad foundational degrees (such as Computer Science, Economics, or general B.Pharm) keep postgraduate and hiring options wider when you are still exploring. Choose a narrow specialization only after reviewing the full semester syllabus and checking how employers or regulators recognize the degree.',
                ],
            ]}
        >
            <p>
                Explore available programmes in our <Link href="/courses">Courses directory</Link>, review timelines in{' '}
                <Link href="/exams">Entrance exams</Link>, and compare campuses in the{' '}
                <Link href="/universities">University catalogue</Link>.
            </p>
            <p>
                Still unsure? <Link href="/guides/college-fee-comparison">Compare degree costs</Link> or{' '}
                <Link href="/guides">view all planning guides</Link>.
            </p>
        </Guide>
    );
}

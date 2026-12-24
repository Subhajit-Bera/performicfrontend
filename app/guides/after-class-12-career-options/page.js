import Link from 'next/link';
import Guide, { List, Table } from '../../search/Guide';
import { pageMeta } from '../../search/metadata';

const path = '/guides/after-class-12-career-options';
const title = 'What to study after Class 12: degrees and exams';
const description = 'Find degrees you can take after Class 12 with PCM, PCB, Commerce or Arts. Compare course length, entrance exams and ways to narrow your choice.';
export const metadata = pageMeta(path, title, description);

const head = ['Degree', 'Usual length', 'Common entrance route'];

export default function Page() {
    return (
        <Guide
            path={path}
            title={title}
            description={description}
            intro="Start with your Class 12 subjects, because they decide which degrees you can enter. Then remove the courses whose cost, length or entrance exam does not suit you. Most students can get from a long list to three real options this way."
            questions={[
                ['What can you study with Physics, Chemistry and Mathematics?', <>
                    <Table caption="Options with PCM" head={head} rows={[
                        ['B.Tech or B.E.', '4 years', <><Link href="/exams/wbjee">WBJEE</Link>, <Link href="/exams/jee-mains">JEE Main</Link> or <Link href="/exams/bitsat">BITSAT</Link></>],
                        ['B.Arch', '5 years', 'NATA or JEE Main Paper 2'],
                        ['B.Sc. in Physics, Mathematics, Data Science or Computer Science', '3 or 4 years', 'CUET, or Class 12 marks, depending on the university'],
                        ['Commercial pilot training', 'Often about 2 years', 'Medical fitness certificate and DGCA exams'],
                        ['Merchant navy (B.Sc. Nautical Science or Marine Engineering)', '3 or 4 years', 'IMU CET'],
                    ]} />
                </>],
                ['What can you study with Physics, Chemistry and Biology?', <>
                    <Table caption="Options with PCB" head={head} rows={[
                        ['MBBS', '5.5 years with internship', <Link key="neet" href="/exams/neet">NEET UG</Link>],
                        ['BDS', '5 years with internship', 'NEET UG'],
                        ['B.Pharm', '4 years', 'WBJEE Paper II or other state exams'],
                        ['B.Sc. Nursing', '4 years', 'State or institute exam'],
                        ['Physiotherapy (BPT)', '4 to 5 years with internship', 'State or institute process'],
                        ['Biotechnology, Microbiology or Psychology', '3 or 4 years', 'CUET, or Class 12 marks, depending on the university'],
                    ]} />
                    <p>NEET is not the only way into health care. Pharmacy, nursing, physiotherapy and laboratory courses cost much less than a private MBBS seat and start your career sooner.</p>
                </>],
                ['What can you study with Commerce or Arts?', <>
                    <Table caption="Options open to Commerce and Arts students" head={head} rows={[
                        ['B.Com. or B.A. Honours', '3 or 4 years', 'CUET, or Class 12 marks'],
                        ['BBA', '3 or 4 years', 'CUET or institute exam'],
                        ['Five-year management programme (IPM)', '5 years', 'IPMAT or JIPMAT'],
                        ['B.A. LL.B. or BBA LL.B.', '5 years', 'CLAT or other law exams'],
                        ['B.Des', '4 years', <><Link href="/exams/nid-dat">NID DAT</Link>, UCEED or the NIFT exam</>],
                        ['Chartered Accountancy', 'Depends on exam attempts and training', 'CA Foundation after Class 12'],
                    ]} />
                    <p>Law, design and IPM are open to students from any stream, including Science.</p>
                </>],
                ['How do you narrow the list?', <List key="narrow" ordered items={[
                    'Open the semester syllabus of each degree. Remove any course where most of the subjects bore you.',
                    'Write the total cost for each one. Remove what your family cannot pay without a loan that worries you.',
                    'Talk to one student in the second year and one person who has worked in the field for a few years.',
                    'Check whether the degree needs a licence or a master’s before you can work, as law, architecture and psychology often do.',
                    'Keep three options: one you hope for, one that is realistic and one that is safe.',
                ]} />],
                ['Should you choose a broad or a narrow degree?', <p key="broad">Choose the broad degree if you are unsure. Computer Science with electives in artificial intelligence keeps more doors open than a degree in one narrow tool. A narrow degree makes sense when you already know the work you want, and employers or a regulator recognise that exact title.</p>],
            ]}
            sources={[
                ['CUET UG, National Testing Agency', 'https://cuet.nta.nic.in/'],
                ['WBJEE notices, WBJEEB', 'https://wbjeeb.nic.in/wbjee/'],
                ['NEET UG, National Testing Agency', 'https://neet.nta.nic.in/'],
                ['NID admissions', 'https://admissions.nid.edu/'],
            ]}
        >
            <p>Browse <Link href="/courses">courses</Link> and <Link href="/exams">entrance exams</Link>, or <Link href="/guides/college-fee-comparison">compare the full cost of a course</Link>.</p>
        </Guide>
    );
}

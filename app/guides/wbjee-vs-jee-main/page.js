import Link from 'next/link';
import Guide, { List, Table } from '../../search/Guide';
import { pageMeta } from '../../search/metadata';

const path = '/guides/wbjee-vs-jee-main';
const title = 'WBJEE vs JEE Main: which exam should you focus on?';
const description = 'WBJEE leads to colleges in West Bengal and JEE Main to NITs and IIITs. Compare the pattern, marking, dates and counselling, and see who should take both.';
export const metadata = pageMeta(path, title, description);

export default function Page() {
    return (
        <Guide
            path={path}
            title={title}
            description={description}
            intro="Take WBJEE seriously if you want Jadavpur University or another college in West Bengal. Take JEE Main seriously if you want an NIT, an IIIT or a college outside the state. Most of the syllabus is shared, so many students in Kolkata prepare for both."
            questions={[
                ['How do the two exams compare?', <Table
                    key="compare"
                    caption="WBJEE and JEE Main side by side"
                    head={['', 'WBJEE', 'JEE Main']}
                    rows={[
                        ['Conducted by', 'WBJEEB', 'National Testing Agency'],
                        ['Leads to', 'State and private colleges in West Bengal', 'NITs, IIITs, other central institutes and JEE Advanced'],
                        ['How often', 'Once a year', 'Two sessions. The better score counts.'],
                        ['Mode', 'Pen and paper', 'Computer based'],
                        ['Questions and marks', '155 questions, 200 marks', '75 questions, 300 marks'],
                        ['Time', '4 hours across two papers', '3 hours'],
                        ['Average time per question', 'About 1.5 minutes', '2.4 minutes'],
                        ['Share of Mathematics', '100 of 200 marks', '100 of 300 marks'],
                        ['Wrong answers', 'Lose 1/4 or 1/2 mark. No loss in Category 3.', 'Lose 1 mark, including on numerical answers'],
                        ['Next exam', '2027 date not announced', '20 to 24 and 28 January 2027, then 2 to 7 April 2027'],
                        ['Counselling', 'WBJEEB, three rounds in 2026', 'JoSAA, then CSAB special rounds'],
                    ]}
                />],
                ['Which exam suits your strengths?', <>
                    <p><strong>WBJEE rewards speed and Mathematics.</strong> Half of the marks come from Mathematics, and you have about 96 seconds for each question in that paper. If you solve standard problems quickly, this helps you.</p>
                    <p><strong>JEE Main rewards depth and balance.</strong> Each subject has the same weight and you get more time per question. A weak subject costs you more here.</p>
                </>],
                ['Can a JEE Main rank get you a seat in Kolkata?', <p key="seat">Yes, in some private colleges. In 2026, up to 10% of the seats in self-financed engineering colleges in West Bengal were open to JEE Main candidates. Jadavpur University fills its engineering seats through WBJEE. See <Link href="/guides/engineering-colleges-kolkata">engineering colleges in Kolkata</Link> for fees and ranks.</p>],
                ['How should you plan if you are taking both?', <List key="plan" ordered items={[
                    'Finish the shared Class 12 syllabus first. It covers most of both papers.',
                    'Use JEE Main in January to test yourself under time pressure.',
                    'Between the board exams and WBJEE, practise full Mathematics papers of 75 questions in two hours.',
                    'Practise Category 3 questions separately. More than one option can be correct and there is no negative marking.',
                    'Keep the two counselling calendars on one page. Accepting a seat in one can mean a payment before you hear from the other.',
                ]} />],
                ['What do most families miss?', <p key="miss">The cost. A strong WBJEE rank can lead to a four-year degree that costs less than one semester at a private college. Compare the full cost of each likely seat, including hostel and travel, before you decide that a famous name is worth it. Our <Link href="/guides/college-fee-comparison">fee comparison checklist</Link> shows how.</p>],
            ]}
            sources={[
                ['WBJEE 2026 information bulletin, WBJEEB', 'https://cdnbbsr.s3waas.gov.in/s3d2a27e83d429f0dcae6b937cf440aeb1/uploads/2026/03/20260318580247296.pdf'],
                ['WBJEE 2026 counselling schedule, WBJEEB', 'https://cdnbbsr.s3waas.gov.in/s3d2a27e83d429f0dcae6b937cf440aeb1/uploads/2026/06/202606291700903463.pdf'],
                ['JEE Main 2027 information bulletin, NTA', 'https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/10/202610241890224107.pdf'],
                ['WBJEE notices, WBJEEB', 'https://wbjeeb.nic.in/wbjee/'],
                ['JEE Main notices, NTA', 'https://jeemain.nta.nic.in/'],
            ]}
        />
    );
}

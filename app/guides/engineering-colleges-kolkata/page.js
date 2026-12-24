import Link from 'next/link';
import Guide, { List, Table } from '../../search/Guide';
import { pageMeta } from '../../search/metadata';

const path = '/guides/engineering-colleges-kolkata';
const title = 'Engineering colleges in Kolkata: fees and WBJEE ranks';
const description = 'Compare engineering colleges in Kolkata by four-year fees, WBJEE 2026 closing ranks for Computer Science and entrance route, with a source for each figure.';
export const metadata = pageMeta(path, title, description);

const HERITAGE = 'https://www.heritageit.edu/PDF/Brief%20Information%20B.Tech.%202026.pdf';
const JADAVPUR_RANKS = 'https://engineering.careers360.com/articles/jadavpur-university-wbjee-2026-cutoff-ju-opening-closing-ranks-branch-wise';
const RANKS = 'https://engineering.careers360.com/articles/wbjee-or-cr-2026-college-wise-opening-closing-ranks-for-btech-admissions';

export default function Page() {
    return (
        <Guide
            path={path}
            title={title}
            description={description}
            intro="In Kolkata, a four-year B.Tech can cost from about ₹10,000 at a state university to more than ₹9 lakh at a private college, before hostel. The lower the fee, the better the WBJEE rank you usually need. This page puts both numbers side by side."
            questions={[
                ['How much does a B.Tech in Kolkata cost?', <>
                    <p>These are the listed fees for Computer Science over four years. They leave out hostel, food and travel.</p>
                    <Table
                        caption="Listed Computer Science fees for four years"
                        head={['College', 'Listed fee', 'What the figure covers']}
                        rows={[
                            [<Link key="ju" href="/universities/jadavpur-university">Jadavpur University</Link>, 'About ₹10,000 to ₹23,000', 'Published sources differ. The WBJEEB college profile gives the lower total and Careers360 the higher one. Information Technology costs about ₹1 lakh.'],
                            [<Link key="hit" href="/universities/heritage-institute-of-technology-kolkata">Heritage Institute of Technology</Link>, 'About ₹6 lakh', 'Our total from the college’s 2026-27 fee sheet. See the working below.'],
                            [<Link key="tint" href="/universities/techno-international-new-town">Techno International New Town</Link>, '₹7.65 lakh', 'Collegedunia listing, checked by them on 31 August 2026'],
                            [<Link key="iem" href="/universities/institute-of-engineering-and-management-kolkata">Institute of Engineering and Management</Link>, '₹9.66 lakh', 'The college’s own admissions page: ₹1,61,000 for the first semester and ₹1,15,000 for each of the other seven. The page does not name the academic year.'],
                        ]}
                    />
                    <h3>How we worked out the Heritage total</h3>
                    <p>The college’s 2026-27 sheet lists ₹69,500 a semester for tuition and development, and ₹1,200 a semester for exams. It also lists ₹33,700 in one-time charges, including a refundable deposit of ₹10,000.</p>
                    <p>Eight semesters cost ₹5,56,000. Exams add ₹9,600 and one-time charges add ₹33,700. The total is ₹5,99,300, or ₹5,89,300 once the deposit comes back. This assumes that the fee does not rise. The first payment at admission is ₹1,03,200.</p>
                </>],
                ['What WBJEE rank closes Computer Science?', <>
                    <p>The closing rank is the last rank that got a seat. The table shows Computer Science seats for the open category in WBJEE 2026.</p>
                    <Table
                        caption="WBJEE 2026 closing ranks for Computer Science, open category"
                        head={['College', 'Round 1', 'Round 2', 'Round 3']}
                        rows={[
                            ['Jadavpur University (home state)', '108', '137', '161'],
                            ['University of Calcutta', '816', 'Not found', '777 (home state)'],
                            ['Government College of Engineering and Ceramic Technology', '3,066', '2,602', '2,587'],
                            ['Government College of Engineering and Leather Technology', '3,895', '3,200', '2,790'],
                            ['Heritage Institute of Technology (all India)', '4,189', '3,715', '3,204'],
                        ]}
                    />
                    <p>Do not compare the Heritage row directly with the Jadavpur row. One is for the all-India quota and the other is for home-state candidates. A rank that is close to these numbers is a guide to where to apply. It is not a promise of a seat next year.</p>
                </>],
                ['Which other Jadavpur branches could you reach?', <Table
                    key="branches"
                    caption="Jadavpur University, WBJEE 2026 round 3, home state, open category"
                    head={['Branch', 'First rank', 'Last rank']}
                    rows={[
                        ['Computer Science', '141', '161'],
                        ['Information Technology', '177', '317'],
                        ['Electronics and Telecommunication', '163', '333'],
                        ['Instrumentation and Electronics', '347', '419'],
                        ['Electrical', '383', '533'],
                        ['Mechanical', '543', '739'],
                        ['Chemical', '711', '864'],
                        ['Civil', '890', '1,270'],
                    ]}
                />],
                ['Which entrance exam do you need?', <>
                    <p>WBJEE is the main route to both state and private engineering colleges in Kolkata. In 2026, up to 10% of the seats in self-financed colleges in the state were also open to candidates with a JEE Main rank.</p>
                    <p>Private colleges also have management-quota seats. Heritage lists 18 of these in Computer Science, next to 216 filled through WBJEE and JEE Main. Ask for the management-quota fee in writing, because it can differ from the regular fee.</p>
                    <p>Read <Link href="/guides/wbjee-vs-jee-main">WBJEE vs JEE Main</Link> if you are choosing where to focus.</p>
                </>],
                ['What should you ask each college?', <List key="ask" items={[
                    'What is the total for all eight semesters, and can the fee rise during the course?',
                    'What do hostel and meals cost for a full year, and is a room guaranteed?',
                    'How much is due on the day of admission, and which part is refundable?',
                    'How many students in this branch were eligible for placement last year, how many were placed, and what was the median salary?',
                    'Is the branch approved by AICTE for this academic year, and which university awards the degree?',
                ]} />],
            ]}
            sources={[
                ['Heritage Institute of Technology, B.Tech information 2026', HERITAGE],
                ['Jadavpur University branch ranks 2026, Careers360', JADAVPUR_RANKS],
                ['WBJEE 2026 opening and closing ranks, Careers360', RANKS],
                ['WBJEE 2026 round 3 ranks, Select Your University', 'https://www.selectyouruniversity.com/blog/wbjee-2026-round-3-cutoff'],
                ['Heritage WBJEE 2026 ranks, CollegeChalo', 'https://www.collegechalo.com/cutoff/wbjee/college/heritage-institute-of-technology-kolkata'],
                ['Jadavpur University college profile, WBJEEB', 'https://wbjeeb.in/assets/ALPG/SU/JADAVPUR.pdf'],
                ['Jadavpur University fees, Careers360', 'https://www.careers360.com/university/jadavpur-university-kolkata/fees'],
                ['Institute of Engineering and Management, admissions and fees', 'https://iem.edu.in/admissions/'],
                ['Techno International New Town fees, Collegedunia', 'https://collegedunia.com/college/15440-techno-international-new-town-tint-kolkata/courses-fees'],
                ['WBJEE 2026 information bulletin, WBJEEB', 'https://cdnbbsr.s3waas.gov.in/s3d2a27e83d429f0dcae6b937cf440aeb1/uploads/2026/03/20260318580247296.pdf'],
                ['Official opening and closing ranks, WBJEEB', 'https://wbjeeb.nic.in/ewbjee/'],
            ]}
        >
            <p>You can also browse the <Link href="/colleges/kolkata/engineering">engineering colleges in Kolkata that we list</Link>.</p>
        </Guide>
    );
}

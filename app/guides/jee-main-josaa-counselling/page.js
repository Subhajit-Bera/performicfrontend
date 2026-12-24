import Link from 'next/link';
import Guide, { List, Table } from '../../search/Guide';
import { pageMeta } from '../../search/metadata';

const path = '/guides/jee-main-josaa-counselling';
const title = 'JEE Main counselling: JoSAA and CSAB explained';
const description = 'See how JoSAA rounds, Freeze, Float and Slide, and CSAB special rounds work, with the full 2026 calendar and a plan for students who also have a WBJEE rank.';
export const metadata = pageMeta(path, title, description);

export default function Page() {
    return (
        <Guide
            path={path}
            title={title}
            description={description}
            intro="After JEE Main, you register once with JoSAA to compete for seats in NITs, IIITs and other central institutes. If you have no seat, or want a better one, after JoSAA ends, you register again for the CSAB special rounds."
            questions={[
                ['Which counselling fills which seats?', <Table
                    key="bodies"
                    caption="Who runs each counselling"
                    head={['Counselling', 'Seats', 'Rank used']}
                    rows={[
                        ['JoSAA, IIT seats', 'IITs', 'JEE Advanced'],
                        ['JoSAA, other seats', 'NITs, IIITs and other centrally funded institutes', 'JEE Main'],
                        ['CSAB special rounds', 'Seats left in NITs, IIITs and other centrally funded institutes', 'JEE Main'],
                        ['WBJEEB', 'Colleges in West Bengal', 'WBJEE, and JEE Main for some private-college seats'],
                    ]}
                />],
                ['What did the 2026 calendar look like?', <>
                    <p>Each round gave you only two to six days to pay and upload documents. Expect a similar pace in 2027.</p>
                    <Table
                        caption="JoSAA 2026 rounds"
                        head={['Round', 'Seat result', 'Fee deadline', 'Withdrawal window']}
                        rows={[
                            ['1', '13 June', '19 June', 'None'],
                            ['2', '23 June', '27 June', '24 to 28 June'],
                            ['3', '30 June', '2 July', '1 to 3 July'],
                            ['4', '5 July', '7 July', '6 to 8 July'],
                            ['5', '10 July', '13 July', '11 to 14 July'],
                            ['6', '16 July', '20 July', '16 to 20 July for NITs and similar institutes only'],
                        ]}
                    />
                    <p>CSAB registration opened on 28 July 2026. Choices closed on 5 August. Results came on 6 August and 12 August.</p>
                </>],
                ['What do Freeze, Float and Slide mean?', <>
                    <Table
                        caption="Your options after a seat is allotted"
                        head={['Option', 'You keep this seat', 'You can still move to']}
                        rows={[
                            ['Freeze', 'Yes', 'Nothing. You leave the later rounds.'],
                            ['Float', 'Yes, until a better one comes', 'Any higher choice at any institute'],
                            ['Slide', 'Yes, until a better one comes', 'A higher choice at the same institute only'],
                        ]}
                    />
                    <p>For example, you get Civil at NIT Durgapur. You would move for Electrical at the same college, but not for any other city. Choose Slide. If you would also move for Electrical at another NIT that is higher on your list, choose Float.</p>
                    <p>In 2026 you could change from Float to Slide or Freeze, and from Slide to Freeze, until the last round. You could not undo Freeze. When you move up, your old seat goes to someone else, so keep only choices that you would really take above your current seat.</p>
                </>],
                ['What if your marks or category papers are not ready?', <p key="papers">For the 2026 CSAB rounds, candidates needed 75% in Class 12, or 65% for SC, ST and PwD candidates, or a place in the top 20 percentile of their board. Check the same rule in the JoSAA business rules for your year. Get your category certificate in the central government format before the first round, because a state-format certificate may not be accepted.</p>],
                ['How do you handle JoSAA and WBJEE together?', <List key="both" ordered items={[
                    'Put both calendars in one list. In 2026, WBJEE round 1 results came on 7 July, between JoSAA rounds 4 and 5.',
                    'Before you accept a JoSAA seat, note the last date to withdraw and how much money you would lose.',
                    'Rank all realistic seats from both systems in one list at home. Include the four-year cost of each.',
                    'Withdraw from the seat you do not want inside the window. Do not simply stop paying.',
                ]} />],
                ['When should you use the CSAB special rounds?', <p key="csab">Use them if you have no seat, or if you are ready to give up your present seat for a better one. You must register again, because JoSAA registration does not carry over. There were two special rounds in 2026, and the ₹5,000 processing fee was not refundable. Read the refund table before you pay.</p>],
            ]}
            sources={[
                ['JoSAA 2026 schedule, NIT Meghalaya copy', 'https://www.nitm.ac.in/nitm_files/pdf/josaa-schedule-2026-6a1d4373ad1a6.pdf'],
                ['JoSAA 2026 business rules, with Freeze, Float and Slide', 'https://cdnbbsr.s3waas.gov.in/s313111c20aee51aeb480ecbd988cd8cc9/uploads/2026/06/20260601632081678.pdf'],
                ['CSAB 2026 special rounds brochure, CSAB', 'https://cdnbbsr.s3waas.gov.in/s305a70454516ecd9194c293b0e415777f/uploads/2026/06/202606031562154793.pdf'],
                ['JoSAA official website', 'https://josaa.nic.in/'],
                ['CSAB official website', 'https://csab.nic.in/'],
            ]}
        >
            <p>See the <Link href="/exams/jee-mains">JEE Main 2027 dates and pattern</Link> or plan your <Link href="/guides/wbjee-choice-filling">WBJEE choice list</Link>.</p>
        </Guide>
    );
}

import Link from 'next/link';
import Guide, { List, Table } from '../../search/Guide';
import { pageMeta } from '../../search/metadata';

const path = '/guides/college-fee-comparison';
const title = 'How to compare college fees over the full course';
const description = 'Use a four-year cost worksheet to compare colleges fairly. See a worked example, the 2026-27 refund dates and what to ask about scholarships and loans.';
export const metadata = pageMeta(path, title, description);

export default function Page() {
    return (
        <Guide
            path={path}
            title={title}
            description={description}
            intro="Compare the total for the whole course, not the tuition for one year. Add tuition, one-time charges, exam fees, hostel, meals and travel. Take off only the scholarship money that is confirmed for every year."
            questions={[
                ['What goes into the total?', <Table
                    key="items"
                    caption="Cost worksheet"
                    head={['Item', 'Multiply by', 'What to check']}
                    rows={[
                        ['Tuition and development fee', 'Number of semesters', 'Is the fee fixed for the whole course?'],
                        ['Exam and lab fees', 'Number of semesters', 'Are these inside the quoted fee?'],
                        ['Admission and registration', 'Once', 'Which part is refundable?'],
                        ['Hostel and meals', 'Number of years', 'Is it charged for 10, 11 or 12 months?'],
                        ['Travel', 'Number of years', 'Daily travel, or trips home from a hostel'],
                        ['Refundable deposit', 'Once, then take it off', 'When and how is it returned?'],
                    ]}
                />],
                ['What does a real comparison look like?', <>
                    <p>These two colleges are invented. The method is what matters.</p>
                    <Table
                        caption="Example: four-year cost of two colleges"
                        head={['Cost', 'College A, near home', 'College B, another city']}
                        rows={[
                            ['Tuition for 8 semesters', '₹5,60,000', '₹4,40,000'],
                            ['One-time charges', '₹25,000', '₹40,000'],
                            ['Exam fees', '₹10,000', '₹12,000'],
                            ['Hostel and meals for 4 years', '₹0', '₹4,00,000'],
                            ['Travel for 4 years', '₹60,000', '₹48,000'],
                            ['Total', '₹6,55,000', '₹9,40,000'],
                        ]}
                    />
                    <p>College B looks ₹1,20,000 cheaper on tuition. Over four years it costs ₹2,85,000 more.</p>
                </>],
                ['Can you get your money back if you change college?', <>
                    <p>It depends on who regulates the course and on the date you withdraw. For 2026-27, a university notice that applies both sets of rules gave these dates:</p>
                    <Table
                        caption="Refund dates for 2026-27 admissions"
                        head={['Course', 'Full refund', 'Later']}
                        rows={[
                            ['AICTE-approved, such as B.Tech and MCA', 'Until 31 July 2026', 'No refund from 1 August 2026'],
                            ['UGC-regulated, such as M.Sc. and BBA LL.B.', 'Until 30 September 2026', 'Full refund minus ₹1,000 until 31 October 2026, then none'],
                        ]}
                    />
                    <p>Seats taken through a counselling board can follow that board’s own rules. The 2027-28 dates will be different. Ask the college for its written policy before you pay, and send your withdrawal by email so that the date is on record.</p>
                </>],
                ['What should you ask about a scholarship?', <List key="scholarship" items={[
                    'Is it for the first year only or for every year?',
                    'Which marks or attendance do you need to keep it?',
                    'What do you owe if you lose it in the second year?',
                    'Can you use it together with a government scholarship?',
                    'Is it taken off the bill, or do you pay first and claim it later?',
                ]} />],
                ['How do you check an education loan?', <>
                    <p>Ask for the interest rate, the processing fee, the security needed, and the month when repayment starts. Interest usually builds up while the student is still studying.</p>
                    <p>For example, ₹5,00,000 at 10% simple interest grows by ₹50,000 a year. After a four-year course and one more year before repayment, the family owes ₹7,50,000. Compare the monthly payment with the median starting salary for that branch, not with the highest package in the brochure.</p>
                </>],
            ]}
            sources={[
                ['Refund policy for 2026-27 with AICTE and UGC dates, CUSAT', 'https://admissions.cusat.ac.in/Prospectus/revised_refund_policy_2026.pdf'],
                ['National Scholarship Portal, Government of India', 'https://scholarships.gov.in/'],
                ['University Grants Commission', 'https://www.ugc.gov.in/'],
            ]}
        >
            <p>See real figures in <Link href="/guides/engineering-colleges-kolkata">engineering colleges in Kolkata</Link> and <Link href="/guides/private-mbbs-fees-west-bengal">private MBBS fees in West Bengal</Link>.</p>
        </Guide>
    );
}

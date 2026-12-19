import Link from 'next/link';
import Guide from '../../search/Guide';
import { pageMeta } from '../../search/metadata';

const path = '/guides/college-fee-comparison';
const title = 'How to compare total college fees, scholarships and loans';
const intro = 'Advertised tuition rarely represents what a family actually spends. Use this checklist to compare colleges over the full degree duration before accepting any offer or paying an admission deposit.';
export const metadata = pageMeta(path, title, intro);

export default function Page() {
    return (
        <Guide
            path={path}
            title={title}
            intro={intro}
            questions={[
                [
                    'Which charges belong in your total degree cost calculation?',
                    'Add semester/annual tuition, one-time admission and registration fees, exam fees, lab/uniform/software charges, hostel rent, mess/food bills, electricity/laundry, daily commute or semester travel home, and health insurance. List refundable caution deposits on a separate line.',
                ],
                [
                    'What questions should you ask about scholarships?',
                    'Confirm whether a fee waiver applies for only the first year or all years, what minimum CGPA or attendance is required to renew it, and whether it stacks with government schemes (such as state merit scholarships or central portal schemes) or cancels if one criterion slips.',
                ],
                [
                    'How should families evaluate education loans?',
                    'Check the effective interest rate, moratorium period (course length plus grace period), collateral requirement, processing fee, tax treatment, and whether interest accrues simply during study. Compare realistic post-graduation starting salaries against monthly EMI before borrowing heavily.',
                ],
                [
                    'What should you confirm before paying a seat-booking deposit?',
                    'Ask for the written refund schedule by date and authority (for example, UGC/AICTE or counselling-board withdrawal rules). Keep digital receipts, offer letters, and the fee circular for the exact academic year and branch.',
                ],
            ]}
        >
            <p>
                Official references · <a href="https://scholarships.gov.in/" target="_blank" rel="noreferrer noopener">National Scholarship Portal (Government of India)</a> ·{' '}
                <a href="https://www.ugc.gov.in/" target="_blank" rel="noreferrer noopener">University Grants Commission (UGC)</a>.
            </p>
            <p>
                Compare institutions in the <Link href="/universities">university catalogue</Link> or read our{' '}
                <Link href="/admission-counselling-kolkata">counselling process overview</Link>.
            </p>
        </Guide>
    );
}

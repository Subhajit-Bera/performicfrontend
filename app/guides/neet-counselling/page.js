import Link from 'next/link';
import Guide from '../../search/Guide';
import { pageMeta } from '../../search/metadata';

const path = '/guides/neet-counselling';
const title = 'NEET UG counselling checklist: AIQ, state quota and documents';
const intro = 'Plan your MBBS and BDS counselling by separating All India Quota (MCC) rounds from your home state authority (such as WBMCC for West Bengal), verifying fee circulars, and preparing original documents before choice locking.';
export const metadata = pageMeta(path, title, intro);

export default function Page() {
    return (
        <Guide
            path={path}
            title={title}
            intro={intro}
            questions={[
                [
                    'What is the difference between MCC AIQ and state quota counselling?',
                    'The Medical Counselling Committee (MCC) handles All India Quota (AIQ) seats, central universities, AIIMS, JIPMER, and deemed universities. State counselling authorities (such as WBMCC in West Bengal) run allotments for state-quota government and private medical college seats according to state domicile and eligibility rules.',
                ],
                [
                    'What should you check in private or deemed medical fee notices?',
                    'Check whether tuition is charged per year or per semester, whether fees are revised annually, and list hostel, mess, clinical, caution deposit, NRI/management rules, and any rural service or seat-leaving bond conditions published by the institution and state fee regulatory authority.',
                ],
                [
                    'Which documents should stay ready for physical reporting?',
                    'Keep originals and self-attested copies of your NEET admit card and scorecard, Class 10 and 12 mark sheets and passing certificates, valid photo ID, domicile proof (for state quota), category/PwD certificates if applicable, provisional allotment letter, passport photos, and fee payment receipts.',
                ],
                [
                    'How should you order medical college choices?',
                    'List only colleges you are willing to join and fund for the full 5.5-year duration (including internship). Place higher-priority institutions first regardless of past closing ranks, and verify whether upgradation or forfeiture rules apply if you decline an allotted seat.',
                ],
            ]}
        >
            <p>
                Official portals · <a href="https://mcc.nic.in/" target="_blank" rel="noreferrer noopener">MCC (All India Quota &amp; Deemed)</a> ·{' '}
                <a href="https://wbmcc.nic.in/" target="_blank" rel="noreferrer noopener">WBMCC (West Bengal Medical Counselling)</a> ·{' '}
                <a href="https://exams.nta.ac.in/NEET/" target="_blank" rel="noreferrer noopener">NTA NEET Official Portal</a>.
            </p>
            <p>
                Always follow the latest official counselling bulletin for current-year schedules, eligibility, and bond rules.{' '}
                <Link href="/exams">Browse entrance exams</Link> · <Link href="/guides/college-fee-comparison">Compare total college costs</Link>.
            </p>
        </Guide>
    );
}

import Link from 'next/link';
import Guide, { List, Table } from '../../search/Guide';
import { pageMeta } from '../../search/metadata';

const path = '/guides/private-mbbs-fees-west-bengal';
const title = 'Private MBBS fees in West Bengal 2026';
const description = 'Fees for 16 private medical colleges in West Bengal for 2026: ₹2 lakh to ₹4 lakh a semester in state quota and ₹8 lakh to ₹10.94 lakh in management quota.';
export const metadata = pageMeta(path, title, description);

// Lakh rupees per semester: [college, state quota, management quota]
const FEES = [
    ['KPC Medical College, Jadavpur', 2, 8],
    ['ICARE Institute of Medical Sciences, Haldia', 2.5, 9.5],
    ['JMN Medical College, Nadia', 2.5, 9.5],
    ['Santiniketan Medical College', 2.5, 9.5],
    ['JIS School of Medical Science and Research, Howrah', 2.74, 10.85],
    ['Gouri Devi Medical College, Durgapur', 2.74, 10.94],
    ['IQ City Medical College', 2.74, 10.94],
    ['Jagannath Gupta Institute, Budge Budge', 2.74, 10.94],
    ['Jagannath Gupta Institute, North Kolkata', 2.74, 10.94],
    ['Krishnanagar Institute of Medical Science', 2.74, 10.94],
    ['Raniganj Institute of Medical Science', 2.74, 10.94],
    ['Shri Ramkrishna Institute, Durgapur', 2.74, 10.94],
    ['SKS Medical College', 2.74, 10.94],
    ['PKG Medical College', 3.75, 10],
    ['East West Institute of Medical Sciences', 4, 10],
    ['Jakir Hossain Medical College', 4, 10],
];
const SEMESTERS = 9;
const lakh = value => '₹' + value.toLocaleString('en-IN', { maximumFractionDigits: 2 }) + ' lakh';
const total = value => value * SEMESTERS >= 100
    ? '₹' + (value * SEMESTERS / 100).toFixed(2) + ' crore' : '₹' + (value * SEMESTERS).toFixed(1) + ' lakh';

export default function Page() {
    return (
        <Guide
            path={path}
            title={title}
            description={description}
            intro="For 2026 admissions, a state-quota MBBS seat at a private college in West Bengal costs ₹2 lakh to ₹4 lakh a semester. A management-quota seat costs ₹8 lakh to ₹10.94 lakh a semester. Over the full course, the management-quota fee passes ₹70 lakh at the least expensive college and is close to ₹1 crore at most of the others."
            questions={[
                ['What does each college charge?', <>
                    <Table
                        caption="Private MBBS fees in West Bengal, 2026, from lowest to highest state-quota fee"
                        head={['College', 'State quota, per semester', 'State quota, 9 semesters', 'Management quota, per semester', 'Management quota, 9 semesters']}
                        rows={FEES.map(([name, state, management]) => [name, lakh(state), total(state), lakh(management), total(management)])}
                    />
                    <p>The semester fees come from the state government’s notice of 21 August 2026, as published by Edufever. Careers360 lists the same figures for the six of these colleges it covers. The nine-semester totals are our own calculation. MBBS has four and a half years of classes and then a one-year internship. We assumed one fee for each semester of classes and no yearly increase. Ask each college how many instalments it collects.</p>
                </>],
                ['What does the fee leave out?', <List key="extra" items={[
                    'Hostel and meals for five and a half years',
                    'Caution deposit, university registration and exam fees',
                    'Books, instruments and travel',
                    'Any bank guarantee or advance payment that the college asks for',
                    'NRI-quota fees, which this table does not cover',
                ]} />],
                ['Who can get a state-quota seat?', <>
                    <p>You need to qualify in NEET UG and register with WBMCC, the state counselling committee. You choose domicile A1, A2 or B in the form and must have the matching certificate. The rules are strict about the wording of the certificate, so start early.</p>
                    <p>Management-quota seats are also filled through WBMCC counselling. Be careful if anyone offers you a direct seat for cash or says that a NEET score is not needed.</p>
                </>],
                ['How should a family use these numbers?', <List key="use" ordered items={[
                    'Write down the total you can pay over five and a half years, including living costs.',
                    'Mark every college where the state-quota total fits. Then mark where the management-quota total fits.',
                    'Check the last rank for each of those colleges in the previous year, for the same quota and category.',
                    'Ask the college in writing about the instalment dates, yearly increases, bond and refund rules.',
                    'Lock only the choices that you can pay for. An upgraded seat can carry a much higher fee.',
                ]} />],
            ]}
            sources={[
                ['West Bengal MBBS and BDS fees 2026, from memo 35(ME)/Spl./13/2026, Edufever', 'https://www.edufever.com/west-bengal-mbbs-bds-fee-structure-2026-released-state-mgmt-quota-list/'],
                ['WB NEET UG 2026 fees, Careers360', 'https://news.careers360.com/wb-neet-ug-2026-counselling-10085-mbbs-bds-list-round-1-top-fees-touch-rs-1-crore-private-medical-colleges-state-management-quota'],
                ['WBMCC official website', 'https://wbmcc.nic.in/'],
            ]}
        >
            <p>Next, read the <Link href="/guides/neet-counselling">NEET UG counselling guide for West Bengal</Link> for the round dates and document list.</p>
        </Guide>
    );
}

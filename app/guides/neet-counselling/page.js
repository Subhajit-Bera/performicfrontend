import Link from 'next/link';
import Guide, { List, Table } from '../../search/Guide';
import { pageMeta } from '../../search/metadata';

const path = '/guides/neet-counselling';
const title = 'NEET UG counselling in West Bengal: MCC and WBMCC';
const description = 'Learn which seats MCC and WBMCC fill, see the 2026 West Bengal round dates and fees, and prepare the documents you need for MBBS and BDS admission.';
export const metadata = pageMeta(path, title, description);

export default function Page() {
    return (
        <Guide
            path={path}
            title={title}
            description={description}
            intro="A NEET score alone does not give you a seat. You register separately with MCC for All India quota and deemed-university seats, and with WBMCC for West Bengal seats. You can take part in both, so prepare one budget and one set of documents."
            questions={[
                ['Which seats do MCC and WBMCC fill?', <Table
                    key="who"
                    caption="All India and West Bengal medical counselling"
                    head={['', 'MCC', 'WBMCC']}
                    rows={[
                        ['Government colleges', '15% All India quota seats in every state', '85% state-quota seats in West Bengal'],
                        ['Private colleges', 'Deemed universities across India', 'State, management and NRI quota seats in West Bengal'],
                        ['Central institutes', 'AIIMS, JIPMER and central universities', 'None'],
                        ['Do you need West Bengal domicile?', 'No', 'Yes for state-quota seats'],
                        ['Official website', <a key="mcc" href="https://mcc.nic.in/" target="_blank" rel="noreferrer noopener">mcc.nic.in</a>, <a key="wb" href="https://wbmcc.nic.in/" target="_blank" rel="noreferrer noopener">wbmcc.nic.in</a>],
                    ]}
                />],
                ['When were the 2026 rounds in West Bengal?', <>
                    <p>The 2026 calendar ran late because the NEET UG exam of 3 May was cancelled and held again on 21 June. The result came on 16 July. The 2027 dates may be earlier.</p>
                    <Table
                        caption="WBMCC NEET UG 2026 rounds"
                        head={['Round', 'Registration', 'Choice filling', 'Result', 'Reporting']}
                        rows={[
                            ['1', '13 to 23 August', '25 to 27 August', '31 August', '1, 2, 3 and 5 September'],
                            ['2', '7 to 9 September', '12 to 14 September', '15 September', 'Until 18 September'],
                            ['3', '28 to 30 September', '1 to 4 October', '8 October', '12 to 14 October'],
                        ]}
                    />
                    <p>Registration cost ₹2,000 for unreserved and OBC candidates, and ₹1,500 for SC and ST candidates. Choice filling lasted only three or four days in each round.</p>
                </>],
                ['Which documents should you prepare?', <List key="docs" items={[
                    'NEET UG admit card and scorecard',
                    'Class 10 and Class 12 mark sheets, and proof of age',
                    'West Bengal domicile certificate in format A1, A2 or B',
                    'A parent’s voter card, Aadhaar or passport, if your domicile depends on a parent',
                    'Caste, EWS or PwD certificate, if you are using one',
                    'Allotment letter and proof of every payment',
                ]} />],
                ['How should you order your choices?', <>
                    <p>Put the college you want most first, even if last year’s rank was better than yours. Then remove every seat that your family cannot pay for until the end of the course.</p>
                    <p>This matters more in medicine than in engineering. In 2026, one private college in the state charged ₹2 lakh a semester in state quota and ₹8 lakh in management quota. The same college name can appear twice in your list with a very different cost. See <Link href="/guides/private-mbbs-fees-west-bengal">private MBBS fees in West Bengal</Link>.</p>
                </>],
                ['What should you ask before you join?', <List key="ask" items={[
                    'What is the total for every instalment, and does the fee rise each year?',
                    'What do hostel and meals cost for five and a half years?',
                    'Is there a bond? What do you pay if you leave after joining?',
                    'If you accept this seat, can you still be upgraded in the next round?',
                    'If you resign, by which date, and how much money comes back?',
                ]} />],
                ['Is NEET 2027 on paper or on a computer?', <p key="mode">It was not settled when we checked on 24 December 2026. The government said in May 2026 that NEET would move to a computer-based test from 2027. Later news reports suggested that a paper exam was still possible. NTA had not published the mode or the date. Check <a href="https://neet.nta.nic.in/" target="_blank" rel="noreferrer noopener">neet.nta.nic.in</a> before you change how you practise.</p>],
            ]}
            sources={[
                ['MCC official website', 'https://mcc.nic.in/'],
                ['WBMCC official website', 'https://wbmcc.nic.in/'],
                ['West Bengal NEET counselling 2026 dates and documents, Careers360', 'https://medicine.careers360.com/articles/west-bengal-mbbs-counselling'],
                ['Later reports on the NEET 2027 mode, TrackPrep', 'https://trackprep.in/blog/neet-2027-cbt-mode'],
                ['NEET UG 2026 re-examination on 21 June, NTA notice', 'https://nta.ac.in/Download/Notice/Notice_20260516152301.pdf'],
                ['NEET UG 2026 result, NTA press release', 'https://cdnbbsr.s3waas.gov.in/s37bc1ec1d9c3426357e69acd5bf320061/uploads/2026/07/20260716477215762.pdf'],
                ['NEET UG 2026 cancelled, DD News', 'https://ddnews.gov.in/en/neet-ug-2026-cancelled-fresh-exam-to-be-held-cbi-probe-ordered/'],
                ['Computer-based NEET planned from 2027, DD News', 'https://ddnews.gov.in/en/neet-ug-re-exam-on-june-21-cbt-mode-from-next-year-dharmendra-pradhan-announces-reform-measures/'],
            ]}
        />
    );
}

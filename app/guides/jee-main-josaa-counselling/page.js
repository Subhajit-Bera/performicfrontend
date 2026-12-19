import Link from 'next/link';
import Guide from '../../search/Guide';
import { pageMeta } from '../../search/metadata';

const path = '/guides/jee-main-josaa-counselling';
const title = 'JEE Main, JoSAA and CSAB counselling planning guide';
const intro = 'Build a realistic preference list for NITs, IIITs, GFTIs, and state options by checking category-specific opening/closing ranks, verifying fee waivers, and understanding Freeze, Float, and Slide rules before round 1.';
export const metadata = pageMeta(path, title, intro);

export default function Page() {
    return (
        <Guide
            path={path}
            title={title}
            intro={intro}
            questions={[
                [
                    'When do JoSAA and CSAB apply?',
                    'JoSAA conducts the central seat allocation rounds for IITs (via JEE Advanced), NITs, IIITs, and GFTIs (via JEE Main). After JoSAA rounds finish, CSAB handles special vacant-seat rounds for NIT+, IIIT, and GFTI institutes under its published eligibility and fee rules.',
                ],
                [
                    'How should you balance branch preference against institute choice?',
                    'Compare the actual curriculum, labs, faculty, coding/core placement sectors, and location of each campus-branch pair. Do not rely on broad college brand alone or put a branch you will refuse to study above one you genuinely want.',
                ],
                [
                    'What do Freeze, Float, and Slide mean during rounds?',
                    'Freeze accepts the allotted seat and exits further upgradation. Float accepts the seat while keeping you eligible for higher preferences across institutes. Slide keeps you eligible only for higher-preference branches within the same allotted institute. Confirm the exact wording in the current-year JoSAA business rules.',
                ],
                [
                    'How should you compare fees and scholarships across NITs, IIITs, and private colleges?',
                    'Separate tuition from hostel, mess, institute deposits, and travel. Check official institute income-based tuition remission criteria (where eligible) and ask for the total 4-year cash outflow before paying any non-refundable seat acceptance fee.',
                ],
            ]}
        >
            <p>
                Official portals · <a href="https://josaa.nic.in/" target="_blank" rel="noreferrer noopener">JoSAA Business Rules &amp; OR-CR</a> ·{' '}
                <a href="https://csab.nic.in/" target="_blank" rel="noreferrer noopener">CSAB Special Rounds</a> ·{' '}
                <a href="https://jeemain.nta.nic.in/" target="_blank" rel="noreferrer noopener">NTA JEE Main</a>.
            </p>
            <p>
                Compare with <Link href="/guides/wbjee-choice-filling">WBJEE choice filling</Link>,{' '}
                <Link href="/courses">browse engineering courses</Link>, or <Link href="/universities">explore universities</Link>.
            </p>
        </Guide>
    );
}

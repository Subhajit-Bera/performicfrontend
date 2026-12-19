import Link from 'next/link';
import Guide from '../../search/Guide';
import { pageMeta } from '../../search/metadata';

const path = '/guides/wbjee-choice-filling';
const title = 'How to prepare your WBJEE choice list';
const intro = 'Start with the colleges and branches you would actually attend. Check eligibility and cost for each pair, then compare your preferences with the official seat matrix and past closing ranks.';
export const metadata = pageMeta(path, title, intro);

export default function Page() {
    return <Guide path={path} title={title} intro={intro} questions={[
        ['Which notice should I use?', 'On the WBJEEB website, select the correct year, programme and counselling round. Check the latest revised notice for eligibility, dates and instructions on saving and locking choices.'],
        ['How do I read a closing rank?', 'Match the institution, branch, quota, category and round before comparing ranks. A previous closing rank describes an earlier allotment. It cannot guarantee a seat this year.'],
        ['What might change my preference order?', 'Imagine two equally suitable courses. Campus A charges ₹90,000 in tuition and requires ₹60,000 for accommodation. Campus B costs ₹1,10,000 in tuition and ₹15,000 to commute. Before other charges, B costs ₹25,000 less for the year. These are fictional figures. Check actual fee circulars before deciding.'],
        ['What should I check before submission?', 'Confirm campus and branch names, annual and one-time costs, documents, deadlines and the order of choices. Follow the board’s current instructions and keep a copy of your confirmation.'],
    ]}>
        <p>Official sources checked 18 December 2026 · <a href="https://wbjeeb.nic.in/wbjee/">WBJEEB notices and seat matrices</a> · <a href="https://wbjeeb.nic.in/ewbjee/">Opening and closing ranks by year</a>.</p>
        <p>This independent guide provides planning help. The board publishes the rules and allotments. <Link href="/exams">Browse entrance exams</Link>.</p>
    </Guide>;
}

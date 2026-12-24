import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Breadcrumbs, Organization } from '../search/StructuredData';
import { localPath } from '../search/site';

const COPY = {
    en: {
        title: 'Admission counselling & exam guides',
        intro: 'Dates, fees, ranks and checklists for families choosing a college in West Bengal and the rest of India. Each guide lists its sources.',
        breadcrumb: 'Guides',
        readCta: 'Read guide →',
        ctaTitle: 'Need one-on-one help in Kolkata?',
        ctaBody: 'Review how our discovery call, shortlisting, and application support work.',
        ctaPrimary: 'How counselling works',
        ctaSecondary: 'Explore universities',
        guides: [
            { href: '/guides/wbjee-choice-filling', title: 'How to fill WBJEE choices', summary: 'Put your colleges in the right order, using the 2026 round dates and real closing ranks.' },
            { href: '/guides/engineering-colleges-kolkata', title: 'Engineering colleges in Kolkata', summary: 'Compare fees, closing ranks and entrance routes for the city’s best-known colleges.' },
            { href: '/guides/wbjee-vs-jee-main', title: 'WBJEE or JEE Main?', summary: 'See how the two exams differ in syllabus, marking, colleges and counselling.' },
            { href: '/guides/jee-main-josaa-counselling', title: 'JEE Main, JoSAA and CSAB counselling', summary: 'Follow the round calendar and decide when to choose Freeze, Float or Slide.' },
            { href: '/guides/neet-counselling', title: 'NEET UG counselling in West Bengal', summary: 'Learn which seats MCC and WBMCC fill, when to register and what to carry.' },
            { href: '/guides/private-mbbs-fees-west-bengal', title: 'Private MBBS fees in West Bengal', summary: 'Compare state-quota and management-quota fees at 16 private medical colleges.' },
            { href: '/guides/college-fee-comparison', title: 'Compare the full cost of a degree', summary: 'Add up all four years, and check refund dates, scholarships and loans.' },
            { href: '/guides/after-class-12-career-options', title: 'What to study after Class 12', summary: 'Find degrees that match your subjects, with the length and entrance exam for each.' },
        ],
    },
    bn: {
        title: 'ভর্তি কাউন্সেলিং ও প্রবেশিকা পরীক্ষার গাইড',
        intro: 'পশ্চিমবঙ্গ ও ভারতের অন্য রাজ্যে কলেজ বাছাইয়ের জন্য তারিখ, ফি, র‍্যাঙ্ক ও চেকলিস্ট। প্রতিটি গাইডে তথ্যসূত্র দেওয়া আছে। WBJEE গাইডটি বাংলায়, বাকিগুলি ইংরেজিতে।',
        breadcrumb: 'গাইড',
        readCta: 'গাইড পড়ুন →',
        ctaTitle: 'কলকাতায় সরাসরি পরামর্শ দরকার?',
        ctaBody: 'আমাদের ফ্রি ডিসকভারি কল, কলেজ শর্টলিস্টিং এবং আবেদন সহায়তার পদ্ধতি জানুন।',
        ctaPrimary: 'কাউন্সেলিং পদ্ধতি',
        ctaSecondary: 'বিশ্ববিদ্যালয় দেখুন',
        guides: [
            { href: '/guides/wbjee-choice-filling', title: 'WBJEE চয়েস ফিলিং কীভাবে করবেন', summary: '২০২৬ সালের রাউন্ডের তারিখ ও আসল ক্লোজিং র‍্যাঙ্ক দেখে কলেজগুলি ঠিক ক্রমে সাজান।' },
            { href: '/guides/engineering-colleges-kolkata', title: 'কলকাতার ইঞ্জিনিয়ারিং কলেজ', summary: 'পরিচিত কলেজগুলির ফি, ক্লোজিং র‍্যাঙ্ক ও ভর্তির পথ তুলনা করুন।' },
            { href: '/guides/wbjee-vs-jee-main', title: 'WBJEE নাকি JEE Main?', summary: 'সিলেবাস, নম্বর, কলেজ ও কাউন্সেলিংয়ে দুটি পরীক্ষার পার্থক্য দেখুন।' },
            { href: '/guides/jee-main-josaa-counselling', title: 'JEE Main, JoSAA ও CSAB কাউন্সেলিং', summary: 'রাউন্ডের সময়সূচি দেখুন এবং Freeze, Float বা Slide কখন বাছবেন জানুন।' },
            { href: '/guides/neet-counselling', title: 'পশ্চিমবঙ্গে NEET UG কাউন্সেলিং', summary: 'MCC ও WBMCC কোন সিট দেয়, কখন রেজিস্ট্রেশন করতে হয় এবং কী কাগজ লাগে জানুন।' },
            { href: '/guides/private-mbbs-fees-west-bengal', title: 'পশ্চিমবঙ্গে বেসরকারি MBBS-এর ফি', summary: '১৬টি বেসরকারি মেডিকেল কলেজের স্টেট ও ম্যানেজমেন্ট কোটার ফি তুলনা করুন।' },
            { href: '/guides/college-fee-comparison', title: 'পুরো কোর্সের খরচ তুলনা', summary: 'চার বছরের খরচ যোগ করুন। রিফান্ডের তারিখ, স্কলারশিপ ও ঋণের শর্তও দেখুন।' },
            { href: '/guides/after-class-12-career-options', title: 'দ্বাদশ শ্রেণির পরে কী পড়বেন', summary: 'আপনার বিষয় অনুযায়ী ডিগ্রি, কোর্সের সময় ও প্রবেশিকা পরীক্ষা দেখুন।' },
        ],
    },
    hi: {
        title: 'प्रवेश काउंसलिंग और परीक्षा गाइड',
        intro: 'पश्चिम बंगाल और भारत के अन्य राज्यों में कॉलेज चुनने के लिए तिथियां, फीस, रैंक और चेकलिस्ट। हर गाइड में स्रोत दिए गए हैं। WBJEE गाइड हिंदी में है, बाकी अंग्रेज़ी में हैं।',
        breadcrumb: 'गाइड',
        readCta: 'गाइड पढ़ें →',
        ctaTitle: 'कोलकाता में व्यक्तिगत मार्गदर्शन चाहिए?',
        ctaBody: 'हमारी डिस्कवरी कॉल, कॉलेज शॉर्टलिस्टिंग और आवेदन सहायता प्रक्रिया को जानें।',
        ctaPrimary: 'काउंसलिंग प्रक्रिया',
        ctaSecondary: 'विश्वविद्यालय देखें',
        guides: [
            { href: '/guides/wbjee-choice-filling', title: 'WBJEE चॉइस फिलिंग कैसे करें', summary: '2026 की राउंड तिथियों और असली क्लोज़िंग रैंक के आधार पर कॉलेज सही क्रम में रखें।' },
            { href: '/guides/engineering-colleges-kolkata', title: 'कोलकाता के इंजीनियरिंग कॉलेज', summary: 'प्रमुख कॉलेजों की फीस, क्लोज़िंग रैंक और प्रवेश के रास्तों की तुलना करें।' },
            { href: '/guides/wbjee-vs-jee-main', title: 'WBJEE या JEE Main?', summary: 'सिलेबस, अंकन, कॉलेज और काउंसलिंग में दोनों परीक्षाओं का अंतर देखें।' },
            { href: '/guides/jee-main-josaa-counselling', title: 'JEE Main, JoSAA और CSAB काउंसलिंग', summary: 'राउंड का कार्यक्रम देखें और जानें कि Freeze, Float या Slide कब चुनें।' },
            { href: '/guides/neet-counselling', title: 'पश्चिम बंगाल में NEET UG काउंसलिंग', summary: 'जानें कि MCC और WBMCC कौन सी सीटें देते हैं, पंजीकरण कब होता है और कौन से दस्तावेज़ चाहिए।' },
            { href: '/guides/private-mbbs-fees-west-bengal', title: 'पश्चिम बंगाल में निजी MBBS की फीस', summary: '16 निजी मेडिकल कॉलेजों में स्टेट और मैनेजमेंट कोटा की फीस की तुलना करें।' },
            { href: '/guides/college-fee-comparison', title: 'पूरे कोर्स के खर्च की तुलना', summary: 'चार साल का खर्च जोड़ें। रिफंड की तिथियां, छात्रवृत्ति और लोन की शर्तें भी देखें।' },
            { href: '/guides/after-class-12-career-options', title: 'कक्षा 12 के बाद क्या पढ़ें', summary: 'अपने विषयों के अनुसार डिग्री, कोर्स की अवधि और प्रवेश परीक्षा देखें।' },
        ],
    },
};

export default function GuidesView({ locale = 'en' }) {
    const c = COPY[locale] || COPY.en;
    return (
        <>
            <Header />
            <Organization />
            <Breadcrumbs items={[[c.breadcrumb, localPath('/guides', locale)]]} />
            <main id="main-content" className="mx-auto max-w-5xl px-5 pb-20 pt-36 sm:px-6">
                <h1 className="font-display text-display-md font-bold text-text">{c.title}</h1>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-text-secondary">{c.intro}</p>

                <div className="mt-10 grid gap-5 sm:grid-cols-2">
                    {c.guides.map((guide) => (
                        <Link
                            key={guide.href}
                            href={localPath(guide.href, locale)}
                            className="surface surface-hover flex flex-col justify-between p-6 transition-colors"
                        >
                            <div>
                                <h2 className="font-display text-xl font-bold text-text">{guide.title}</h2>
                                <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">{guide.summary}</p>
                            </div>
                            <span className="mt-5 text-sm font-semibold text-brand-600 dark:text-brand-300">{c.readCta}</span>
                        </Link>
                    ))}
                </div>

                <div className="surface mt-10 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="font-display text-lg font-bold text-text">{c.ctaTitle}</h2>
                        <p className="mt-1 text-sm text-text-secondary">{c.ctaBody}</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Link href={localPath('/admission-counselling-kolkata', locale)} className="btn-primary btn-sm">{c.ctaPrimary}</Link>
                        <Link href="/universities" className="btn-ghost btn-sm">{c.ctaSecondary}</Link>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}

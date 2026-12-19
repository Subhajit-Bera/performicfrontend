import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Breadcrumbs, Organization } from '../search/StructuredData';
import { localPath } from '../search/site';

const COPY = {
    en: {
        title: 'Admission counselling & exam guides',
        intro: 'Practical, independent planning checklists for Indian entrance counselling, choice filling, degree cost comparison, and post-Class-12 pathways.',
        breadcrumb: 'Guides',
        readCta: 'Read guide →',
        ctaTitle: 'Need one-on-one help in Kolkata?',
        ctaBody: 'Review how our discovery call, shortlisting, and application support work.',
        ctaPrimary: 'How counselling works',
        ctaSecondary: 'Explore universities',
        guides: [
            { href: '/guides/wbjee-choice-filling', title: 'WBJEE Choice Filling Guide', summary: 'How to read opening and closing ranks, check seat matrices on WBJEEB, compare annual costs, and verify preferences before locking.' },
            { href: '/guides/neet-counselling', title: 'NEET UG Counselling Guide', summary: 'Understand All India Quota (MCC) versus West Bengal state quota (WBMCC), bond and fee checks, and required verification documents.' },
            { href: '/guides/jee-main-josaa-counselling', title: 'JEE Main & JoSAA Counselling Guide', summary: 'Plan NIT, IIIT, and GFTI preferences, track JoSAA and CSAB notices, and compare total degree cost across campuses.' },
            { href: '/guides/college-fee-comparison', title: 'College Fee & Total Cost Comparison Checklist', summary: 'Compare tuition, hostel, mess, refundable deposits, scholarships, and education loan terms on an apples-to-apples basis.' },
            { href: '/guides/after-class-12-career-options', title: 'Career & Degree Options After Class 12', summary: 'Overview of Engineering, Medical, Management, Design, and Data Science routes matched with relevant courses and entrance exams.' },
        ],
    },
    bn: {
        title: 'ভর্তি কাউন্সেলিং ও প্রবেশিকা পরীক্ষার গাইড',
        intro: 'ভারতের প্রবেশিকা কাউন্সেলিং, চয়েস ফিলিং, মোট খরচ তুলনা এবং দ্বাদশ শ্রেণির পর ক্যারিয়ার পরিকল্পনার ব্যবহারিক চেকলিস্ট।',
        breadcrumb: 'গাইড',
        readCta: 'গাইড পড়ুন →',
        ctaTitle: 'কলকাতায় সরাসরি পরামর্শ দরকার?',
        ctaBody: 'আমাদের ফ্রি ডিসকভারি কল, কলেজ শর্টলিস্টিং এবং আবেদন সহায়তার পদ্ধতি জানুন।',
        ctaPrimary: 'কাউন্সেলিং পদ্ধতি',
        ctaSecondary: 'বিশ্ববিদ্যালয় দেখুন',
        guides: [
            { href: '/guides/wbjee-choice-filling', title: 'WBJEE চয়েস ফিলিং গাইড', summary: 'ওপেনিং ও ক্লোজিং র‍্যাঙ্ক দেখা, WBJEEB সিট ম্যাট্রিক্স যাচাই, বার্ষিক খরচ তুলনা এবং লক করার আগে পছন্দক্রম মিলিয়ে নেওয়ার পদ্ধতি।' },
            { href: '/guides/neet-counselling', title: 'NEET UG কাউন্সেলিং গাইড', summary: 'অল ইন্ডিয়া কোটা (MCC) বনাম পশ্চিমবঙ্গ স্টেট কোটা (WBMCC), ফি ও বন্ড যাচাই এবং প্রয়োজনীয় কাগজপত্রের তালিকা।' },
            { href: '/guides/jee-main-josaa-counselling', title: 'JEE Main ও JoSAA কাউন্সেলিং গাইড', summary: 'NIT, IIIT ও GFTI পছন্দক্রম তৈরি, JoSAA ও CSAB বিজ্ঞপ্তি দেখা এবং মোট ডিগ্রি খরচ তুলনা করার পদ্ধতি।' },
            { href: '/guides/college-fee-comparison', title: 'কলেজ ফি ও মোট খরচ তুলনা চেকলিস্ট', summary: 'টিউশন, হস্টেল, মেস, রিফান্ডেবল ডিপোজিট, স্কলারশিপ ও এডুকেশন লোনের শর্ত সঠিকভাবে তুলনা করুন।' },
            { href: '/guides/after-class-12-career-options', title: 'দ্বাদশ শ্রেণির পর ক্যারিয়ার ও কোর্স বিকল্প', summary: 'ইঞ্জিনিয়ারিং, মেডিকেল, ম্যানেজমেন্ট, ডিজাইন ও ডেটা সায়েন্সের প্রধান পথ ও প্রবেশিকা পরীক্ষাগুলোর সংক্ষিপ্ত ধারণা।' },
        ],
    },
    hi: {
        title: 'प्रवेश काउंसलिंग और परीक्षा गाइड',
        intro: 'भारतीय प्रवेश काउंसलिंग, चॉइस फिलिंग, कुल कॉलेज शुल्क की तुलना और कक्षा 12 के बाद करियर विकल्पों की व्यावहारिक चेकलिस्ट।',
        breadcrumb: 'गाइड',
        readCta: 'गाइड पढ़ें →',
        ctaTitle: 'कोलकाता में व्यक्तिगत मार्गदर्शन चाहिए?',
        ctaBody: 'हमारी डिस्कवरी कॉल, कॉलेज शॉर्टलिस्टिंग और आवेदन सहायता प्रक्रिया को जानें।',
        ctaPrimary: 'काउंसलिंग प्रक्रिया',
        ctaSecondary: 'विश्वविद्यालय देखें',
        guides: [
            { href: '/guides/wbjee-choice-filling', title: 'WBJEE चॉइस फिलिंग गाइड', summary: 'ओपनिंग/क्लोज़िंग रैंक समझें, WBJEEB सीट मैट्रिक्स जांचें, वार्षिक लागत की तुलना करें और लॉक करने से पहले प्राथमिकताएं जांचें।' },
            { href: '/guides/neet-counselling', title: 'NEET UG काउंसलिंग गाइड', summary: 'ऑल इंडिया कोटा (MCC) बनाम पश्चिम बंगाल स्टेट कोटा (WBMCC), शुल्क व बॉन्ड जांच और जरूरी दस्तावेज़।' },
            { href: '/guides/jee-main-josaa-counselling', title: 'JEE Main और JoSAA काउंसलिंग गाइड', summary: 'NIT, IIIT और GFTI प्राथमिकता क्रम, JoSAA व CSAB सूचनाएं और कुल डिग्री लागत की तुलना।' },
            { href: '/guides/college-fee-comparison', title: 'कॉलेज शुल्क और कुल खर्च तुलना चेकलिस्ट', summary: 'ट्यूशन, हॉस्टल, मेस, रिफंडेबल डिपॉज़िट, छात्रवृत्ति और एजुकेशन लोन की शर्तों की सही तुलना करें।' },
            { href: '/guides/after-class-12-career-options', title: 'कक्षा 12 के बाद करियर और डिग्री विकल्प', summary: 'इंजीनियरिंग, मेडिकल, मैनेजमेंट, डिज़ाइन और डेटा साइंस के प्रमुख मार्ग व संबंधित प्रवेश परीक्षाएं।' },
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
                            href={guide.href}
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

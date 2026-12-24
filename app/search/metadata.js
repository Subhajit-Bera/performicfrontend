import { brandedTitle, detailCopy } from './detailCopy';
import { indexable } from './review';
import { brand, languages, localPath, site, translated } from './site';

export const noIndex = { index: false, follow: true };

export function pageMeta(path, title, description, lang = 'en') {
    const canonical = site + localPath(path, lang);
    const alternates = { canonical };
    if (translated.includes(path)) {
        alternates.languages = Object.fromEntries(languages.map(code =>
            [code + '-IN', site + localPath(path, code)]));
        alternates.languages['x-default'] = site + path;
    }
    const fullTitle = brandedTitle(title);
    const images = [{ url: site + '/opengraph-image', width: 1200, height: 630, alt: 'PerFormic Consultancy Services' }];
    return {
        title: { absolute: fullTitle }, description, alternates,
        openGraph: { title: fullTitle, description, url: canonical, type: 'website',
            locale: lang + '_IN', siteName: brand, images },
        twitter: { card: 'summary_large_image', title: fullTitle, description, images: [site + '/twitter-image'] },
    };
}

const copy = {
    '/': {
        en: ['College Admissions & Career Counselling in Kolkata', 'Compare universities, courses and entrance exams in India. Get help shortlisting colleges for your scores and budget with a PerFormic counsellor.'],
        bn: ['কলকাতায় কলেজ ভর্তি ও ক্যারিয়ার কাউন্সেলিং', 'বিশ্ববিদ্যালয়, কোর্স ও প্রবেশিকা পরীক্ষা তুলনা করুন। আপনার নম্বর ও বাজেট অনুযায়ী কলেজ বাছাইয়ে পরামর্শ নিন।'],
        hi: ['कोलकाता में कॉलेज प्रवेश और करियर काउंसलिंग', 'विश्वविद्यालयों, पाठ्यक्रमों और प्रवेश परीक्षाओं की तुलना करें। अपने अंक और बजट के अनुसार कॉलेज चुनने में मदद लें।'],
    },
    '/about': {
        en: ['About our admissions counsellors', 'Learn how PerFormic helps students plan their studies, shortlist universities and manage college applications.'],
        bn: ['আমাদের সম্পর্কে', 'কলেজ বাছাই ও ভর্তির আবেদনে আমরা কীভাবে শিক্ষার্থীদের সাহায্য করি তা জানুন।'],
        hi: ['हमारे बारे में', 'जानें कि हम कॉलेज चुनने और प्रवेश के लिए आवेदन करने में छात्रों की कैसे मदद करते हैं।'],
    },
    '/contact': {
        en: ['Contact our Kolkata office', 'Find the PerFormic office near Park Street, Kolkata. Call, email or send a question about admissions and career counselling.'],
        bn: ['কলকাতা অফিসে যোগাযোগ করুন', 'ভর্তি ও ক্যারিয়ার সংক্রান্ত পরামর্শের জন্য পার্ক স্ট্রিটের কাছে আমাদের অফিসের ঠিকানা, ফোন নম্বর ও ইমেল দেখুন।'],
        hi: ['कोलकाता कार्यालय से संपर्क करें', 'प्रवेश और करियर परामर्श के लिए पार्क स्ट्रीट के पास हमारे कार्यालय का पता, फ़ोन नंबर और ईमेल देखें।'],
    },
    '/admission-counselling-kolkata': {
        en: ['College admission counselling in Kolkata', 'A PerFormic counsellor helps you compare courses and campuses against your scores, location preferences and budget, then plan your applications.'],
        bn: ['কলকাতায় কলেজ ভর্তি কাউন্সেলিং', 'আপনার নম্বর, পছন্দের শহর ও বাজেট অনুযায়ী কোর্স ও কলেজ তুলনা এবং আবেদনের পরিকল্পনায় PerFormic-এর কাউন্সেলর সাহায্য করেন।'],
        hi: ['कोलकाता में कॉलेज प्रवेश काउंसलिंग', 'PerFormic के काउंसलर आपके अंक, पसंदीदा शहर और बजट के अनुसार कोर्स व कॉलेज की तुलना और आवेदन की योजना बनाने में मदद करते हैं।'],
    },
    '/guides': {
        en: ['Admission counselling & exam guides', 'Guides to WBJEE, JEE Main and NEET counselling, college fees in West Bengal and degree choices after Class 12, with dates, tables and sources.'],
        bn: ['ভর্তি কাউন্সেলিং ও প্রবেশিকা পরীক্ষার গাইড', 'WBJEE, JEE Main ও NEET কাউন্সেলিং, পশ্চিমবঙ্গের কলেজের খরচ এবং দ্বাদশ শ্রেণির পরে কোর্স বাছাইয়ের গাইড। তারিখ, তালিকা ও তথ্যসূত্র সহ।'],
        hi: ['प्रवेश काउंसलिंग और परीक्षा गाइड', 'WBJEE, JEE Main और NEET काउंसलिंग, पश्चिम बंगाल के कॉलेजों का खर्च और कक्षा 12 के बाद कोर्स चुनने की गाइड। तिथियों, तालिकाओं और स्रोतों के साथ।'],
    },
    '/guides/wbjee-choice-filling': {
        en: ['WBJEE choice filling: how to build your list', 'Order your WBJEE choices with confidence. See the 2026 round dates, how to read closing ranks, a cost example and what to check before you lock.'],
        bn: ['WBJEE চয়েস ফিলিং: তালিকা কীভাবে তৈরি করবেন', 'WBJEE চয়েস কোন ক্রমে সাজাবেন জানুন। ২০২৬ সালের রাউন্ডের তারিখ, ক্লোজিং র‍্যাঙ্ক পড়ার নিয়ম, খরচের উদাহরণ ও লক করার আগের চেকলিস্ট দেখুন।'],
        hi: ['WBJEE चॉइस फिलिंग: अपनी सूची कैसे बनाएं', 'WBJEE के विकल्प सही क्रम में रखें। 2026 की राउंड तिथियां, क्लोज़िंग रैंक पढ़ने का तरीका, खर्च का उदाहरण और लॉक करने से पहले की चेकलिस्ट देखें।'],
    },
};

export function translatedMeta(path, lang = 'en') {
    return pageMeta(path, ...copy[path][lang], lang);
}

export function detailMeta(section, data) {
    const item = data?.course ?? data;
    const { title, description } = detailCopy(section, item);
    const meta = pageMeta('/' + section + '/' + item.slug, title, description);
    if (!indexable(section, data)) {
        meta.robots = noIndex;
    } else {
        const url = site + '/social/' + section + '/' + item.slug;
        meta.openGraph.images = [{ url, width: 1200, height: 630, alt: item.name + ' · PerFormic' }];
        meta.twitter.images = [url];
    }
    return meta;
}

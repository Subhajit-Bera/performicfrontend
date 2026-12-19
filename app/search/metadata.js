import { indexable } from './review';
import { brand, languages, localPath, site, translated, sections } from './site';

export const noIndex = { index: false, follow: true };

export function pageMeta(path, title, description, lang = 'en') {
    const canonical = site + localPath(path, lang);
    const alternates = { canonical };
    if (translated.includes(path)) {
        alternates.languages = Object.fromEntries(languages.map(code =>
            [code + '-IN', site + localPath(path, code)]));
        alternates.languages['x-default'] = site + path;
    }
    const fullTitle = title + ' · PerFormic';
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
        en: ['Admission counselling & exam guides', 'Practical, independent planning checklists for Indian entrance counselling, choice filling, degree cost comparison, and post-Class-12 pathways.'],
        bn: ['ভর্তি কাউন্সেলিং ও প্রবেশিকা পরীক্ষার গাইড', 'ভারতের প্রবেশিকা কাউন্সেলিং, চয়েস ফিলিং, মোট খরচ তুলনা এবং দ্বাদশ শ্রেণির পর ক্যারিয়ার পরিকল্পনার ব্যবহারিক চেকলিস্ট।'],
        hi: ['प्रवेश काउंसलिंग और परीक्षा गाइड', 'भारतीय प्रवेश काउंसलिंग, चॉइस फिलिंग, कुल कॉलेज शुल्क की तुलना और कक्षा 12 के बाद करियर विकल्पों की व्यावहारिक चेकलिस्ट।'],
    },
};

export function translatedMeta(path, lang = 'en') {
    return pageMeta(path, ...copy[path][lang], lang);
}

export function detailMeta(section, data) {
    const item = data?.course ?? data;
    if (!item) return { title: sections[section], robots: noIndex };
    const [suffix, fallbackDescription] = {
        universities: ['Courses, fees and admissions', 'Explore courses, fees and admission information for ' + item.name + (item.location ? ' in ' + item.location : '') + '.'],
        courses: ['Course overview and colleges', 'Explore ' + item.name + ' and compare universities offering this course in India.'],
        exams: ['Exam overview and important dates', 'Review ' + item.name + ' exam information, application details, dates and preparation topics.'],
    }[section];
    const title = item.seo_title?.trim() || (item.name + ' – ' + suffix);
    const description = item.seo_description?.trim() || fallbackDescription;
    const meta = pageMeta('/' + section + '/' + item.slug, title, description);
    if (!indexable(section, data)) meta.robots = noIndex;
    return meta;
}

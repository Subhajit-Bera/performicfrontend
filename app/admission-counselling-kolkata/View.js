import Link from 'next/link';
import Guide from '../search/Guide';
import { localPath } from '../search/site';

const COPY = {
    en: {
        title: 'College admission counselling in Kolkata',
        intro: 'A PerFormic counsellor helps you compare courses and campuses against your scores, location preferences and budget, then plan your applications.',
        questions: [
            ['Is the first call free?', 'The first discovery call is free. Ongoing counselling and application management are paid services. Ask for the scope, fee and refund terms in writing before deciding.'],
            ['What should I prepare?', 'Bring your marks or entrance rank, preferred subjects and cities, and a yearly budget including accommodation. List any deadlines you already know about.'],
            ['How should I compare costs?', 'Compare the same academic year and branch. Add tuition, compulsory charges, travel, hostel and meals. List refundable deposits separately and check which payments are due at admission.'],
            ['How do I book?', 'Sign in, complete your profile and request an appointment. You can also contact our Kolkata office if you need help before registering.'],
        ],
        contactText: 'Contact the Park Street area office',
        orCall: 'or call',
        readText: 'Read our',
        termsText: 'terms',
        exploreText: 'or explore the',
        guideText: 'admission & exam guides',
    },
    bn: {
        title: 'কলকাতায় কলেজ ভর্তি কাউন্সেলিং',
        intro: 'আপনার নম্বর, পছন্দের শহর ও বাজেট অনুযায়ী কোর্স ও কলেজ তুলনা এবং আবেদনের পরিকল্পনায় PerFormic-এর কাউন্সেলর সাহায্য করেন।',
        questions: [
            ['প্রথম কলটি কি বিনামূল্যে?', 'প্রথম ডিসকভারি কলটি বিনামূল্যে। পরবর্তী কাউন্সেলিং ও আবেদন সহায়তা পেইড পরিষেবা। সিদ্ধান্ত নেওয়ার আগে কাজের পরিসর, ফি এবং রিফান্ডের শর্ত লিখিতভাবে জেনে নিন।'],
            ['আগে থেকে কী কী সাথে রাখব?', 'আপনার নম্বর বা প্রবেশিকা র‍্যাঙ্ক, পছন্দের বিষয় ও শহর এবং থাকা-খাওয়াসহ বার্ষিক বাজেট প্রস্তুত রাখুন। জানা থাকা আবেদনের শেষ তারিখগুলোও লিখে রাখুন।'],
            ['খরচ কীভাবে তুলনা করব?', 'একই শিক্ষাবর্ষ ও ব্রাঞ্চের খরচ তুলনা করুন। টিউশন ফি, বাধ্যতামূলক চার্জ, যাতায়াত, হস্টেল ও খাবারের খরচ যোগ করুন এবং রিফান্ডেবল ডিপোজিট আলাদা রাখুন।'],
            ['সেশন কীভাবে বুক করব?', 'সাইন ইন করে প্রোফাইল সম্পূর্ণ করুন এবং অ্যাপয়েন্টমেন্টের অনুরোধ পাঠান। রেজিস্ট্রেশনের আগে সাহায্য চাইলে আমাদের কলকাতা অফিসে যোগাযোগ করতে পারেন।'],
        ],
        contactText: 'পার্ক স্ট্রিট এলাকার অফিসে যোগাযোগ করুন',
        orCall: 'অথবা কল করুন',
        readText: 'আমাদের',
        termsText: 'শর্তাবলি পড়ুন',
        exploreText: 'বা দেখুন',
        guideText: 'ভর্তি ও প্রবেশিকা গাইডসমূহ',
    },
    hi: {
        title: 'कोलकाता में कॉलेज प्रवेश काउंसलिंग',
        intro: 'PerFormic के काउंसलर आपके अंक, पसंदीदा शहर और बजट के अनुसार कोर्स व कॉलेज की तुलना और आवेदन की योजना बनाने में मदद करते हैं।',
        questions: [
            ['क्या पहली कॉल निःशुल्क है?', 'पहली डिस्कवरी कॉल निःशुल्क है। आगे की काउंसलिंग और आवेदन प्रबंधन सशुल्क सेवाएं हैं। निर्णय लेने से पहले कार्यक्षेत्र, शुल्क और रिफंड की शर्तें लिखित रूप में पूछें।'],
            ['मुझे पहले से क्या तैयार रखना चाहिए?', 'अपने अंक या प्रवेश परीक्षा रैंक, पसंदीदा विषय व शहर और आवास सहित वार्षिक बजट तैयार रखें। जो भी समयसीमा आपको पता हो, उसे लिख लें।'],
            ['कॉलेज की लागत की तुलना कैसे करें?', 'एक ही शैक्षणिक वर्ष और ब्रांच की तुलना करें। ट्यूशन, अनिवार्य शुल्क, यात्रा, हॉस्टल और भोजन जोड़ें। रिफंडेबल डिपॉज़िट को अलग लिखें।'],
            ['अपॉइंटमेंट कैसे बुक करें?', 'साइन इन करें, अपनी प्रोफ़ाइल पूरी करें और अपॉइंटमेंट का अनुरोध करें। पंजीकरण से पहले सहायता चाहिए तो हमारे कोलकाता कार्यालय से संपर्क करें।'],
        ],
        contactText: 'पार्क स्ट्रीट क्षेत्र के कार्यालय से संपर्क करें',
        orCall: 'या कॉल करें',
        readText: 'हमारी',
        termsText: 'शर्तें पढ़ें',
        exploreText: 'या देखें',
        guideText: 'प्रवेश और परीक्षा गाइड',
    },
};

export default function CounsellingView({ locale = 'en' }) {
    const c = COPY[locale] || COPY.en;
    return (
        <Guide path={localPath('/admission-counselling-kolkata', locale)} title={c.title} intro={c.intro} questions={c.questions}>
            <p><Link href={localPath('/contact', locale)}>{c.contactText}</Link> {c.orCall} <a href="tel:+918207283226">+91 82072 83226</a>.</p>
            <p>{c.readText} <Link href="/terms">{c.termsText}</Link> {c.exploreText} <Link href={localPath('/guides', locale)}>{c.guideText}</Link>.</p>
        </Guide>
    );
}

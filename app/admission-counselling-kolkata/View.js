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
            ['What will my college list include?', 'A counsellor works through your marks or rank, subjects, cities and budget with you. For each college on the list, you compare the branch, the entrance route, last year’s closing rank, the full yearly cost and the next date to act on. You decide where to apply.'],
            ['What can a counsellor not do?', 'No counsellor can promise a seat. Entrance boards and colleges allot seats by rank, quota and category. Be careful with anyone who sells a guaranteed seat or asks for cash outside the college’s own payment process.'],
            ['When can I visit or call?', 'The office is open Monday to Friday, 10 AM to 7 PM. Call before you travel, so that a counsellor is free when you arrive.'],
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
            ['আমার কলেজের তালিকায় কী থাকবে?', 'কাউন্সেলর আপনার নম্বর বা র‍্যাঙ্ক, বিষয়, শহর ও বাজেট নিয়ে আপনার সঙ্গে আলোচনা করেন। প্রতিটি কলেজের ব্রাঞ্চ, ভর্তির পথ, গত বছরের ক্লোজিং র‍্যাঙ্ক, বছরের মোট খরচ ও পরের জরুরি তারিখ মিলিয়ে দেখা হয়। কোথায় আবেদন করবেন সেই সিদ্ধান্ত আপনার।'],
            ['কাউন্সেলর কী করতে পারেন না?', 'কোনও কাউন্সেলর সিটের নিশ্চয়তা দিতে পারেন না। প্রবেশিকা বোর্ড ও কলেজ র‍্যাঙ্ক, কোটা ও ক্যাটাগরি অনুযায়ী সিট দেয়। কেউ নিশ্চিত সিট বিক্রি করতে চাইলে বা কলেজের নিজস্ব পেমেন্ট ব্যবস্থার বাইরে নগদ টাকা চাইলে সাবধান থাকুন।'],
            ['কখন আসব বা ফোন করব?', 'অফিস সোমবার থেকে শুক্রবার, সকাল ১০টা থেকে সন্ধ্যা ৭টা পর্যন্ত খোলা। আসার আগে ফোন করুন, যাতে একজন কাউন্সেলর সময় দিতে পারেন।'],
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
            ['मेरी कॉलेज सूची में क्या होगा?', 'काउंसलर आपके अंक या रैंक, विषय, शहर और बजट पर आपके साथ काम करते हैं। हर कॉलेज के लिए ब्रांच, प्रवेश का रास्ता, पिछले साल की क्लोज़िंग रैंक, साल का पूरा खर्च और अगली ज़रूरी तिथि देखी जाती है। कहां आवेदन करना है, यह निर्णय आपका है।'],
            ['काउंसलर क्या नहीं कर सकते?', 'कोई भी काउंसलर सीट का वादा नहीं कर सकता। प्रवेश बोर्ड और कॉलेज रैंक, कोटा और श्रेणी के आधार पर सीट देते हैं। कोई पक्की सीट बेचे या कॉलेज की अपनी भुगतान प्रक्रिया के बाहर नकद मांगे तो सावधान रहें।'],
            ['कब आएं या कॉल करें?', 'कार्यालय सोमवार से शुक्रवार, सुबह 10 बजे से शाम 7 बजे तक खुला है। आने से पहले कॉल करें, ताकि कोई काउंसलर आपको समय दे सके।'],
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
        <Guide path="/admission-counselling-kolkata" lang={locale} title={c.title} intro={c.intro} questions={c.questions}>
            <p><Link href={localPath('/contact', locale)}>{c.contactText}</Link> {c.orCall} <a href="tel:+918207283226">+91 82072 83226</a>.</p>
            <p>{c.readText} <Link href="/terms">{c.termsText}</Link> {c.exploreText} <Link href={localPath('/guides', locale)}>{c.guideText}</Link>.</p>
        </Guide>
    );
}

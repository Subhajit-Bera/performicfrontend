import Link from 'next/link';
import Guide, { List, Table } from '../../search/Guide';

const path = '/guides/wbjee-choice-filling';
const SOURCES = [
    'https://wbjeeb.nic.in/wbjee/',
    'https://wbjeeb.nic.in/ewbjee/',
    'https://cdnbbsr.s3waas.gov.in/s3d2a27e83d429f0dcae6b937cf440aeb1/uploads/2026/06/202606291700903463.pdf',
    'https://engineering.careers360.com/articles/jadavpur-university-wbjee-2026-cutoff-ju-opening-closing-ranks-branch-wise',
    'https://cdnbbsr.s3waas.gov.in/s3d2a27e83d429f0dcae6b937cf440aeb1/uploads/2026/06/20260629604113331.pdf',
    'https://cdnbbsr.s3waas.gov.in/s3d2a27e83d429f0dcae6b937cf440aeb1/uploads/2026/03/20260318580247296.pdf',
];

const COPY = {
    en: {
        title: 'WBJEE choice filling: how to build your list',
        intro: 'List every college and branch you would accept, with your true favourite first. The system tries your choices from the top, so a hopeful first choice does not harm the ones below it. Then check cost and closing ranks for each line before you lock.',
        when: 'When does WBJEE choice filling happen?',
        whenText: 'The 2027 dates are not out. This was the 2026 calendar, which shows how little time you get: six days to fill the first list, and three days to pay and report after rounds 2 and 3.',
        whenCaption: 'WBJEE 2026 counselling calendar',
        whenHead: ['Round', 'Register and fill choices', 'Seat result', 'Pay and report'],
        whenRows: [
            ['Round 1', '30 June to 5 July', '7 July', '7 to 11 July'],
            ['Round 2', '13 to 17 July', '21 July', '21 to 23 July'],
            ['Round 3', '24 to 26 July', '28 July', '28 to 30 July'],
        ],
        whenFee: 'Registration for counselling cost ₹500 and was not refundable. There is a separate seat acceptance fee when you take a seat.',
        rank: 'How do you read a closing rank?',
        rankText: 'The closing rank is the last rank that got that seat. Compare only rows with the same college, branch, quota, category and round.',
        rankCaption: 'Computer Science at Jadavpur University, 2026, home state, open category',
        rankHead: ['Round', 'First rank', 'Last rank'],
        rankRows: [['Round 1', '17', '108'], ['Round 2', '110', '137'], ['Round 3', '141', '161']],
        rankAfter: 'A student with rank 150 had no seat here in round 1 and had one by round 3. The movement was 53 ranks. In Civil Engineering at the same university, the last rank went the other way, from 1,570 in round 1 to 1,270 in round 3. So do not expect every branch to open up in later rounds.',
        order: 'In what order should you list your choices?',
        orderItems: [
            'Write down every college and branch you would really join. Remove any that you cannot pay for.',
            'Sort them by what you want most, not by what you expect to get.',
            'Mark each one: last year’s closing rank was better than yours, close to yours, or well behind yours.',
            'Make sure that several choices are well behind your rank. These protect you if ranks tighten.',
            'Read the list from the top. At each line, ask: “If I get this, will I be happy that I did not get the line below?” If not, swap them.',
        ],
        cost: 'How can cost change the order?',
        costText: 'Take two courses that suit you equally. Campus A charges ₹90,000 tuition and you need a room for ₹60,000. Campus B charges ₹1,10,000 tuition and you can travel from home for ₹15,000. Campus A costs ₹1,50,000 for the year. Campus B costs ₹1,25,000. The college with the higher tuition is ₹25,000 cheaper. These two campuses are invented to show the method.',
        costLink: 'Use the fee comparison checklist',
        after: 'What happens after a seat is allotted?',
        afterText: 'If you are happy with the seat, you pay the acceptance fee, report and complete admission. If you want to be considered for a higher choice, you select the upgrade option in the round where the board offers it. If you get your first choice, you must accept or leave it. Read the rule for the current round, because missing the payment date can cost you the seat.',
        docs: 'Which documents should be ready?',
        docsItems: [
            'WBJEE rank card and seat allotment letter',
            'Class 10 admit card or birth certificate, as proof of age',
            'Class 10 and Class 12 mark sheets',
            'Domicile certificate in the board’s format, for home-state seats',
            'Category, PwD or income certificate, if you are using one',
        ],
        lock: 'What should you check before you lock?',
        lockItems: [
            'The campus and branch names are right. Several colleges have similar names.',
            'You have not left out a choice that you would accept.',
            'The order is the one you agreed at home, not the order in which you typed it.',
            'You have saved the confirmation page as a file and on paper.',
        ],
        help: 'Need a second pair of eyes?', helpText: 'We can go through your list with you. The first call is free.', helpLink: 'See how counselling works',
        sources: ['Notices and seat matrices, WBJEEB', 'Official opening and closing ranks, WBJEEB', 'WBJEE 2026 counselling schedule, WBJEEB', 'Jadavpur University ranks 2026, Careers360', 'WBJEE 2026 counselling rules and documents, WBJEEB', 'WBJEE 2026 information bulletin, WBJEEB'],
    },
    bn: {
        title: 'WBJEE চয়েস ফিলিং: তালিকা কীভাবে তৈরি করবেন',
        intro: 'যে কলেজ ও ব্রাঞ্চে আপনি সত্যিই ভর্তি হবেন, সেগুলির তালিকা করুন এবং সবচেয়ে পছন্দেরটি প্রথমে রাখুন। সিস্টেম উপর থেকে নিচে আপনার চয়েস দেখে। তাই প্রথমে একটি কঠিন চয়েস রাখলে নিচের চয়েসগুলির ক্ষতি হয় না। লক করার আগে প্রতিটি চয়েসের খরচ ও ক্লোজিং র‍্যাঙ্ক মিলিয়ে নিন।',
        when: 'WBJEE চয়েস ফিলিং কখন হয়?',
        whenText: '২০২৭ সালের তারিখ এখনও ঘোষণা হয়নি। নিচে ২০২৬ সালের সময়সূচি দেওয়া হল। প্রথম তালিকার জন্য মাত্র ছয় দিন ছিল। দ্বিতীয় ও তৃতীয় রাউন্ডের পরে টাকা দেওয়া ও রিপোর্ট করার জন্য ছিল মাত্র তিন দিন।',
        whenCaption: 'WBJEE ২০২৬ কাউন্সেলিংয়ের সময়সূচি',
        whenHead: ['রাউন্ড', 'রেজিস্ট্রেশন ও চয়েস ফিলিং', 'সিটের ফল', 'টাকা দেওয়া ও রিপোর্টিং'],
        whenRows: [
            ['রাউন্ড ১', '৩০ জুন থেকে ৫ জুলাই', '৭ জুলাই', '৭ থেকে ১১ জুলাই'],
            ['রাউন্ড ২', '১৩ থেকে ১৭ জুলাই', '২১ জুলাই', '২১ থেকে ২৩ জুলাই'],
            ['রাউন্ড ৩', '২৪ থেকে ২৬ জুলাই', '২৮ জুলাই', '২৮ থেকে ৩০ জুলাই'],
        ],
        whenFee: 'কাউন্সেলিংয়ের রেজিস্ট্রেশন ফি ছিল ₹৫০০। এই টাকা ফেরত দেওয়া হয় না। সিট নিলে আলাদা সিট অ্যাকসেপ্টেন্স ফি দিতে হয়।',
        rank: 'ক্লোজিং র‍্যাঙ্ক কীভাবে পড়বেন?',
        rankText: 'যে শেষ র‍্যাঙ্কে ওই সিট দেওয়া হয়েছে, সেটিই ক্লোজিং র‍্যাঙ্ক। কলেজ, ব্রাঞ্চ, কোটা, ক্যাটাগরি ও রাউন্ড এক হলে তবেই তুলনা করুন।',
        rankCaption: 'যাদবপুর বিশ্ববিদ্যালয়, কম্পিউটার সায়েন্স, ২০২৬, হোম স্টেট, ওপেন ক্যাটাগরি',
        rankHead: ['রাউন্ড', 'প্রথম র‍্যাঙ্ক', 'শেষ র‍্যাঙ্ক'],
        rankRows: [['রাউন্ড ১', '১৭', '১০৮'], ['রাউন্ড ২', '১১০', '১৩৭'], ['রাউন্ড ৩', '১৪১', '১৬১']],
        rankAfter: '১৫০ র‍্যাঙ্কের একজন ছাত্র বা ছাত্রী এখানে প্রথম রাউন্ডে সিট পেত না, কিন্তু তৃতীয় রাউন্ডে পেত। একই বিশ্ববিদ্যালয়ের সিভিল ইঞ্জিনিয়ারিংয়ে উল্টোটা হয়েছে। সেখানে শেষ র‍্যাঙ্ক প্রথম রাউন্ডে ছিল ১,৫৭০ এবং তৃতীয় রাউন্ডে ১,২৭০। তাই পরের রাউন্ডে সব ব্রাঞ্চে সুযোগ বাড়বে, এমন ধরে নেবেন না।',
        order: 'চয়েস কোন ক্রমে সাজাবেন?',
        orderItems: [
            'যে কলেজ ও ব্রাঞ্চে সত্যিই ভর্তি হবেন সেগুলি লিখুন। যেগুলির খরচ বহন করা যাবে না সেগুলি বাদ দিন।',
            'কোনটি পাবেন মনে হচ্ছে তা দেখে নয়, কোনটি সবচেয়ে বেশি চান সেই ক্রমে সাজান।',
            'প্রতিটির পাশে লিখুন গত বছরের ক্লোজিং র‍্যাঙ্ক আপনার র‍্যাঙ্কের চেয়ে ভালো, কাছাকাছি, নাকি অনেক পিছনে।',
            'কয়েকটি চয়েস এমন রাখুন যেগুলির ক্লোজিং র‍্যাঙ্ক আপনার র‍্যাঙ্কের অনেক পিছনে।',
            'উপর থেকে তালিকাটি পড়ুন। প্রতিটি লাইনে ভাবুন, এটি পেলে নিচেরটি না পাওয়ার জন্য আফসোস হবে কি না। আফসোস হলে জায়গা বদলান।',
        ],
        cost: 'খরচের জন্য ক্রম কীভাবে বদলাতে পারে?',
        costText: 'ধরুন দুটি কোর্সই আপনার সমান পছন্দ। ক্যাম্পাস A-র টিউশন ফি ₹৯০,০০০ এবং থাকার খরচ ₹৬০,০০০। ক্যাম্পাস B-র টিউশন ফি ₹১,১০,০০০ এবং বাড়ি থেকে যাতায়াতের খরচ ₹১৫,০০০। বছরে A-র খরচ ₹১,৫০,০০০ এবং B-র খরচ ₹১,২৫,০০০। টিউশন ফি বেশি হলেও B-তে ₹২৫,০০০ কম লাগে। হিসাবটি বোঝানোর জন্য এই দুটি ক্যাম্পাস কাল্পনিক।',
        costLink: 'ফি তুলনার চেকলিস্ট দেখুন (ইংরেজিতে)',
        after: 'সিট পাওয়ার পরে কী করতে হয়?',
        afterText: 'সিট পছন্দ হলে অ্যাকসেপ্টেন্স ফি দিন, রিপোর্ট করুন এবং ভর্তি সম্পূর্ণ করুন। উপরের কোনও চয়েসের জন্য অপেক্ষা করতে চাইলে, বোর্ড যে রাউন্ডে সুযোগ দেয় সেখানে আপগ্রেডের বিকল্প বেছে নিন। প্রথম চয়েস পেলে সেটি নিতে বা ছাড়তে হয়। টাকা দেওয়ার তারিখ পেরিয়ে গেলে সিট হারাতে পারেন। তাই চলতি রাউন্ডের নিয়ম পড়ে নিন।',
        docs: 'কোন কাগজপত্র তৈরি রাখবেন?',
        docsItems: [
            'WBJEE র‍্যাঙ্ক কার্ড ও সিট অ্যালটমেন্ট লেটার',
            'বয়সের প্রমাণ হিসেবে মাধ্যমিকের অ্যাডমিট কার্ড বা জন্ম শংসাপত্র',
            'দশম ও দ্বাদশ শ্রেণির মার্কশিট',
            'হোম স্টেট সিটের জন্য বোর্ডের নির্দিষ্ট ফরম্যাটে ডোমিসাইল সার্টিফিকেট',
            'প্রযোজ্য হলে ক্যাটাগরি, PwD বা আয়ের শংসাপত্র',
        ],
        lock: 'লক করার আগে কী মিলিয়ে নেবেন?',
        lockItems: [
            'ক্যাম্পাস ও ব্রাঞ্চের নাম ঠিক আছে। কয়েকটি কলেজের নাম প্রায় একই রকম।',
            'ভর্তি হতে রাজি এমন কোনও চয়েস বাদ পড়েনি।',
            'বাড়িতে যে ক্রম ঠিক করেছিলেন, তালিকায় সেই ক্রমই আছে।',
            'কনফার্মেশন পৃষ্ঠাটি ফাইল হিসেবে এবং কাগজে ছাপিয়ে রেখেছেন।',
        ],
        help: 'তালিকাটি কাউকে দেখিয়ে নিতে চান?', helpText: 'আমরা আপনার সঙ্গে বসে তালিকাটি দেখতে পারি। প্রথম কলটি বিনামূল্যে।', helpLink: 'কাউন্সেলিং কীভাবে হয় দেখুন',
        sources: ['বিজ্ঞপ্তি ও সিট ম্যাট্রিক্স, WBJEEB', 'সরকারি ওপেনিং ও ক্লোজিং র‍্যাঙ্ক, WBJEEB', 'WBJEE ২০২৬ কাউন্সেলিংয়ের সময়সূচি, WBJEEB', 'যাদবপুর বিশ্ববিদ্যালয়ের র‍্যাঙ্ক ২০২৬, Careers360', 'WBJEE ২০২৬ কাউন্সেলিংয়ের নিয়ম ও কাগজপত্র, WBJEEB', 'WBJEE ২০২৬ ইনফরমেশন বুলেটিন, WBJEEB'],
    },
    hi: {
        title: 'WBJEE चॉइस फिलिंग: अपनी सूची कैसे बनाएं',
        intro: 'उन सभी कॉलेजों और ब्रांचों की सूची बनाएं जिनमें आप सच में प्रवेश लेंगे, और सबसे पसंदीदा को पहले रखें। सिस्टम आपके विकल्प ऊपर से नीचे देखता है। इसलिए पहले कोई कठिन विकल्प रखने से नीचे के विकल्पों को नुकसान नहीं होता। लॉक करने से पहले हर विकल्प का खर्च और क्लोज़िंग रैंक जांचें।',
        when: 'WBJEE चॉइस फिलिंग कब होती है?',
        whenText: '2027 की तिथियां अभी घोषित नहीं हुई हैं। नीचे 2026 का कार्यक्रम है। पहली सूची भरने के लिए केवल छह दिन मिले थे। दूसरे और तीसरे राउंड के बाद भुगतान और रिपोर्टिंग के लिए केवल तीन दिन थे।',
        whenCaption: 'WBJEE 2026 काउंसलिंग कार्यक्रम',
        whenHead: ['राउंड', 'पंजीकरण और चॉइस फिलिंग', 'सीट परिणाम', 'भुगतान और रिपोर्टिंग'],
        whenRows: [
            ['राउंड 1', '30 जून से 5 जुलाई', '7 जुलाई', '7 से 11 जुलाई'],
            ['राउंड 2', '13 से 17 जुलाई', '21 जुलाई', '21 से 23 जुलाई'],
            ['राउंड 3', '24 से 26 जुलाई', '28 जुलाई', '28 से 30 जुलाई'],
        ],
        whenFee: 'काउंसलिंग का पंजीकरण शुल्क ₹500 था और यह वापस नहीं होता। सीट लेने पर अलग से सीट स्वीकृति शुल्क देना होता है।',
        rank: 'क्लोज़िंग रैंक कैसे पढ़ें?',
        rankText: 'जिस आखिरी रैंक पर वह सीट मिली, वही क्लोज़िंग रैंक है। तुलना तभी करें जब कॉलेज, ब्रांच, कोटा, श्रेणी और राउंड एक जैसे हों।',
        rankCaption: 'जादवपुर विश्वविद्यालय, कंप्यूटर साइंस, 2026, होम स्टेट, ओपन श्रेणी',
        rankHead: ['राउंड', 'पहली रैंक', 'आखिरी रैंक'],
        rankRows: [['राउंड 1', '17', '108'], ['राउंड 2', '110', '137'], ['राउंड 3', '141', '161']],
        rankAfter: '150 रैंक वाले छात्र को यहां पहले राउंड में सीट नहीं मिलती, लेकिन तीसरे राउंड में मिल जाती। उसी विश्वविद्यालय की सिविल इंजीनियरिंग में उल्टा हुआ। वहां आखिरी रैंक पहले राउंड में 1,570 थी और तीसरे राउंड में 1,270। इसलिए यह न मानें कि बाद के राउंड में हर ब्रांच में मौका बढ़ेगा।',
        order: 'विकल्प किस क्रम में रखें?',
        orderItems: [
            'वे सभी कॉलेज और ब्रांच लिखें जिनमें आप सच में प्रवेश लेंगे। जिनका खर्च नहीं उठा सकते, उन्हें हटा दें।',
            'क्रम अपनी पसंद से तय करें, इस अनुमान से नहीं कि कौन सी सीट मिलेगी।',
            'हर विकल्प के आगे लिखें कि पिछले साल की क्लोज़िंग रैंक आपकी रैंक से बेहतर थी, आसपास थी या काफी पीछे थी।',
            'कुछ विकल्प ऐसे रखें जिनकी क्लोज़िंग रैंक आपकी रैंक से काफी पीछे हो।',
            'सूची को ऊपर से पढ़ें। हर विकल्प पर सोचें कि यह मिलने पर नीचे वाला न मिलने का अफसोस होगा या नहीं। अफसोस हो तो दोनों की जगह बदल दें।',
        ],
        cost: 'खर्च से क्रम कैसे बदल सकता है?',
        costText: 'मान लें कि दो कोर्स आपको बराबर पसंद हैं। कैंपस A की ट्यूशन फीस ₹90,000 है और रहने का खर्च ₹60,000 है। कैंपस B की ट्यूशन फीस ₹1,10,000 है और घर से आने-जाने का खर्च ₹15,000 है। साल भर में A का खर्च ₹1,50,000 और B का ₹1,25,000 होता है। ट्यूशन फीस ज्यादा होने पर भी B ₹25,000 सस्ता है। ये दोनों कैंपस केवल तरीका समझाने के लिए काल्पनिक हैं।',
        costLink: 'फीस तुलना चेकलिस्ट देखें (अंग्रेज़ी में)',
        after: 'सीट मिलने के बाद क्या करना होता है?',
        afterText: 'सीट पसंद हो तो स्वीकृति शुल्क दें, रिपोर्ट करें और प्रवेश पूरा करें। ऊपर के किसी विकल्प का इंतज़ार करना हो तो जिस राउंड में बोर्ड यह सुविधा दे, उसमें अपग्रेड का विकल्प चुनें। पहला विकल्प मिलने पर उसे लेना या छोड़ना होता है। भुगतान की तिथि छूटने पर सीट जा सकती है। इसलिए चालू राउंड के नियम पढ़ें।',
        docs: 'कौन से दस्तावेज़ तैयार रखें?',
        docsItems: [
            'WBJEE रैंक कार्ड और सीट आवंटन पत्र',
            'आयु के प्रमाण के लिए कक्षा 10 का एडमिट कार्ड या जन्म प्रमाणपत्र',
            'कक्षा 10 और कक्षा 12 की मार्कशीट',
            'होम स्टेट सीट के लिए बोर्ड के प्रारूप में निवास प्रमाणपत्र',
            'लागू होने पर श्रेणी, PwD या आय प्रमाणपत्र',
        ],
        lock: 'लॉक करने से पहले क्या जांचें?',
        lockItems: [
            'कैंपस और ब्रांच के नाम सही हैं। कई कॉलेजों के नाम मिलते-जुलते हैं।',
            'ऐसा कोई विकल्प नहीं छूटा जिसमें आप प्रवेश लेने को तैयार हैं।',
            'सूची का क्रम वही है जो आपने घर पर तय किया था।',
            'पुष्टि पृष्ठ को फ़ाइल के रूप में और कागज़ पर सहेज लिया है।',
        ],
        help: 'क्या सूची किसी को दिखाना चाहते हैं?', helpText: 'हम आपके साथ बैठकर सूची देख सकते हैं। पहली कॉल निःशुल्क है।', helpLink: 'काउंसलिंग कैसे होती है, देखें',
        sources: ['सूचनाएं और सीट मैट्रिक्स, WBJEEB', 'आधिकारिक ओपनिंग और क्लोज़िंग रैंक, WBJEEB', 'WBJEE 2026 काउंसलिंग कार्यक्रम, WBJEEB', 'जादवपुर विश्वविद्यालय रैंक 2026, Careers360', 'WBJEE 2026 काउंसलिंग के नियम और दस्तावेज़, WBJEEB', 'WBJEE 2026 सूचना बुलेटिन, WBJEEB'],
    },
};

export default function WbjeeGuide({ locale = 'en', description }) {
    const c = COPY[locale];
    const counselling = (locale === 'en' ? '' : '/' + locale) + '/admission-counselling-kolkata';
    return (
        <Guide
            path={path}
            lang={locale}
            title={c.title}
            description={description}
            intro={c.intro}
            questions={[
                [c.when, <><p>{c.whenText}</p><Table caption={c.whenCaption} head={c.whenHead} rows={c.whenRows} /><p>{c.whenFee}</p></>],
                [c.rank, <><p>{c.rankText}</p><Table caption={c.rankCaption} head={c.rankHead} rows={c.rankRows} /><p>{c.rankAfter}</p></>],
                [c.order, <List key="order" ordered items={c.orderItems} />],
                [c.cost, <><p>{c.costText}</p><p><Link href="/guides/college-fee-comparison">{c.costLink}</Link></p></>],
                [c.after, c.afterText],
                [c.docs, <List key="docs" items={c.docsItems} />],
                [c.lock, <List key="lock" items={c.lockItems} />],
                [c.help, <p key="help">{c.helpText} <Link href={counselling}>{c.helpLink}</Link></p>],
            ]}
            sources={c.sources.map((label, i) => [label, SOURCES[i]])}
        />
    );
}

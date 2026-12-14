// "use client";
// import React, { useState, useEffect } from 'react';
// import { useParams } from 'next/navigation';
// import Header from '../../components/Header';
// import Footer from '../../components/Footer';
// import api from '../../utils/api';
// import { Info, ClipboardList, CalendarDays, FileText, PencilRuler, CreditCard, Trophy, BookMarked, BarChart2 } from 'lucide-react';
// import Loader from '@/app/components/Loader';

// const TABS = [ "Info", "Application Form", "Important Dates", "Syllabus", "Exam Pattern", "Admit Card", "Result", "Cut Off" ];

// // Reusable component for displaying key-value pairs (defined outside)
// const InfoGrid = ({ data, title }) => (
//     <div>
//         <h3 className="text-xl font-semibold text-accent mb-4">{title}</h3>
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             {Object.entries(data).map(([key, value]) => (
//                 <div key={key} className="bg-secondary/50 p-4 rounded-lg">
//                     <p className="text-sm text-text-secondary capitalize">{key.replace(/_/g, ' ')}</p>
//                     <p className="font-bold text-text">{value}</p>
//                 </div>
//             ))}
//         </div>
//     </div>
// );

// export default function ExamDetailPage() {
//     const [exam, setExam] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const [activeTab, setActiveTab] = useState(TABS[0]);
//     const { slug } = useParams();

//     useEffect(() => {
//         if (slug) {
//             const fetchExam = async () => {
//                 try {
//                     const { data } = await api.get(`/exams/${slug}`);
//                     setExam(data);
//                 } catch (err) {
//                     setError("Exam details not found.");
//                 } finally {
//                     setLoading(false);
//                 }
//             };
//             fetchExam();
//         }
//     }, [slug]);

//     const renderTabContent = () => {
//         if (!exam) return null;
//         switch (activeTab) {
//             case "Info":
//                 return <InfoGrid data={exam.info} title={`${exam.name} Info`} />;
//             case "Application Form":
//                 return <InfoGrid data={exam.application_form} title="Application Details" />;
//             case "Important Dates":
//                 return <InfoGrid data={exam.important_dates} title="Exam Timeline" />;
//             case "Syllabus":
//                 return (
//                     <div className="space-y-6">
//                         {Object.entries(exam.syllabus).map(([subject, topics]) => (
//                             <div key={subject}>
//                                 <h3 className="text-xl font-semibold text-accent mb-2">{subject}</h3>
//                                 {topics && topics.length > 0 ? (
//                                     <ul className="list-disc list-inside text-text-secondary space-y-1">
//                                         {topics.map(topic => <li key={topic}>{topic}</li>)}
//                                     </ul>
//                                 ) : (
//                                     <p className="text-text-secondary">Details not available.</p>
//                                 )}
//                             </div>
//                         ))}
//                     </div>
//                 );
//             case "Exam Pattern":
//                 return <InfoGrid data={exam.exam_pattern} title="Exam Pattern Details" />;
//             case "Admit Card":
//                 return <p className="text-text-secondary leading-relaxed">{exam.admit_card_details}</p>;
//             case "Result":
//                 return <p className="text-text-secondary leading-relaxed">{exam.result_details}</p>;
//             case "Cut Off":
//                 return <p className="text-text-secondary leading-relaxed">{exam.cutoff_details}</p>;
//             default:
//                 return null;
//         }
//     };


//     if (loading) return <Loader/>;
//     if (error) return <div className="min-h-screen flex items-center justify-center bg-background">{error}</div>;
//     if (!exam) return null;

//     const ICONS = { "Info": <Info size={16} />, "Application Form": <CreditCard size={16} />, "Important Dates": <CalendarDays size={16} />, "Syllabus": <BookMarked size={16} />, "Exam Pattern": <PencilRuler size={16} />, "Admit Card": <FileText size={16} />, "Result": <Trophy size={16} />, "Cut Off": <BarChart2 size={16} /> };

//     return (
//         <>
//             <Header />
//             <main className="pt-20 bg-background min-h-screen">
//                 <div className="container mx-auto px-4 py-8">
//                     <div className="mb-8">
//                         <h1 className="text-4xl md:text-5xl font-bold">{exam.name}</h1>
//                         <p className="text-text-secondary mt-2">All you need to know about the {exam.name} exam.</p>
//                     </div>

//                     <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
//                         {/* Left Column: Tab Navigation */}
//                         <div className="lg:col-span-1">
//                             <div className="bg-primary p-4 rounded-xl border border-secondary sticky top-24">
//                                 <nav className="flex flex-col space-y-1">
//                                     {TABS.map(tab => (
//                                         <button key={tab} onClick={() => setActiveTab(tab)}
//                                             className={`w-full text-left px-4 py-2.5 rounded-md font-medium text-sm transition-colors flex items-center gap-3 ${activeTab === tab ? 'bg-accent text-white' : 'text-text-secondary hover:bg-secondary/50 hover:text-text'}`}>
//                                             {ICONS[tab]}
//                                             {tab}
//                                         </button>
//                                     ))}
//                                 </nav>
//                             </div>
//                         </div>

//                         {/* Right Column: Tab Content */}
//                         <div className="lg:col-span-3">
//                             <div className="bg-primary p-6 md:p-8 rounded-xl border border-secondary">
//                                 {renderTabContent()}
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </main>
//             <Footer />
//         </>
//     );
// }




"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useLanguage } from '../../context/LanguageContext';
import api from '../../utils/api';
import {
    Info, CreditCard, CalendarDays, BookMarked, PencilRuler,
    FileText, Trophy, BarChart2, ChevronDown, ArrowLeft, ExternalLink, CalendarCheck,
} from 'lucide-react';

const TABS = ["Info", "Application Form", "Important Dates", "Syllabus", "Exam Pattern", "Admit Card", "Result", "Cut Off"];

const ICONS = {
    Info: <Info size={16} className="shrink-0" />,
    "Application Form": <CreditCard size={16} className="shrink-0" />,
    "Important Dates": <CalendarDays size={16} className="shrink-0" />,
    Syllabus: <BookMarked size={16} className="shrink-0" />,
    "Exam Pattern": <PencilRuler size={16} className="shrink-0" />,
    "Admit Card": <FileText size={16} className="shrink-0" />,
    Result: <Trophy size={16} className="shrink-0" />,
    "Cut Off": <BarChart2 size={16} className="shrink-0" />,
};

const parseMaybeJson = (raw) => {
    if (raw === null || raw === undefined) return null;
    if (typeof raw !== 'string') return raw;
    const trimmed = raw.trim();
    if (!trimmed) return null;
    if (trimmed.startsWith('{') || trimmed.startsWith('[') || trimmed.startsWith('"')) {
        try {
            return JSON.parse(trimmed);
        } catch {
            return trimmed;
        }
    }
    return trimmed;
};

const formatLabel = (key) =>
    String(key || '')
        .replace(/_/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());

const isUrl = (val) => typeof val === 'string' && /^https?:\/\/\S+$/i.test(val.trim());

const formatCellValue = (val) => {
    if (val === null || val === undefined) return '';
    if (Array.isArray(val)) return val.map((item) => String(item ?? '').trim()).filter(Boolean).join(', ');
    if (typeof val === 'object') {
        return Object.entries(val)
            .filter(([, v]) => v !== null && v !== undefined && String(v).trim() !== '')
            .map(([k, v]) => `${formatLabel(k)}: ${v}`)
            .join('\n');
    }
    return String(val).trim();
};

const EmptyTabState = ({ title, message }) => (
    <div className="rounded-xl border border-dashed border-ink-600 bg-ink-700/35 p-6 text-center">
        <p className="font-display text-base font-bold text-text">{title}</p>
        <p className="mt-1.5 text-sm text-text-secondary">{message}</p>
    </div>
);

const InfoGrid = ({ data, title, emptyMessage = 'Details for this section are being updated for the current cycle.' }) => {
    const parsed = parseMaybeJson(data);

    if (typeof parsed === 'string') {
        return <ProseSection rawText={parsed} title={title} emptyMessage={emptyMessage} />;
    }

    const entries =
        parsed && typeof parsed === 'object' && !Array.isArray(parsed)
            ? Object.entries(parsed)
                .map(([key, value]) => ({ key, label: formatLabel(key), text: formatCellValue(value) }))
                .filter((item) => item.text.length > 0)
            : [];

    return (
        <div className="min-w-0">
            <h2 className="font-display text-xl font-bold text-text mb-4 break-words">{title}</h2>
            {entries.length === 0 ? (
                <EmptyTabState title={title} message={emptyMessage} />
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {entries.map((entry) => (
                        <div key={entry.key} className="min-w-0 overflow-hidden rounded-xl border border-ink-600 bg-ink-700/50 p-4">
                            <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary break-words">
                                {entry.label}
                            </p>
                            {isUrl(entry.text) ? (
                                <a
                                    href={entry.text}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-1.5 inline-flex max-w-full items-center gap-1.5 font-semibold text-sm text-brand-600 dark:text-brand-300 hover:underline break-all"
                                >
                                    <span>{entry.text}</span>
                                    <ExternalLink size={14} className="shrink-0" />
                                </a>
                            ) : (
                                <p className="mt-1.5 font-semibold text-sm sm:text-base text-text break-words [overflow-wrap:anywhere] whitespace-pre-line">
                                    {entry.text}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const SyllabusSection = ({ rawSyllabus, examName }) => {
    const parsed = parseMaybeJson(rawSyllabus);

    if (!parsed) {
        return <EmptyTabState title={`${examName} Syllabus`} message="Syllabus topics for this exam are being updated for the 2026 cycle." />;
    }

    if (typeof parsed === 'string') {
        return <ProseSection rawText={parsed} title={`${examName} Syllabus`} emptyMessage="Syllabus topics are being updated." />;
    }

    if (Array.isArray(parsed)) {
        const items = parsed.map((t) => String(t ?? '').trim()).filter(Boolean);
        return items.length > 0 ? (
            <div className="min-w-0">
                <h2 className="font-display text-xl font-bold text-text mb-4 break-words">{examName} Syllabus</h2>
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-text-secondary">
                    {items.map((topic, idx) => (
                        <li key={idx} className="break-words [overflow-wrap:anywhere]">{topic}</li>
                    ))}
                </ul>
            </div>
        ) : (
            <EmptyTabState title={`${examName} Syllabus`} message="Syllabus topics for this exam are being updated for the 2026 cycle." />
        );
    }

    const subjects = Object.entries(parsed || {})
        .map(([subject, rawTopics]) => {
            const topicList = Array.isArray(rawTopics)
                ? rawTopics.map((t) => String(t ?? '').trim()).filter(Boolean)
                : typeof rawTopics === 'string'
                    ? rawTopics.split(',').map((t) => t.trim()).filter(Boolean)
                    : [];
            return { subject, topicList };
        })
        .filter((item) => item.topicList.length > 0);

    return (
        <div className="min-w-0">
            <h2 className="font-display text-xl font-bold text-text mb-4 break-words">{examName} Syllabus</h2>
            {subjects.length === 0 ? (
                <EmptyTabState title="Syllabus" message="Subject-wise syllabus topics will be updated soon." />
            ) : (
                <div className="space-y-4">
                    {subjects.map(({ subject, topicList }) => (
                        <div key={subject} className="min-w-0 overflow-hidden rounded-xl border border-ink-600 bg-ink-700/40 p-4 sm:p-5">
                            <h3 className="font-display text-lg font-bold text-brand-600 dark:text-brand-300 mb-3 break-words">
                                {subject}
                            </h3>
                            <ul className="list-disc pl-5 space-y-1.5 text-sm text-text-secondary">
                                {topicList.map((topic, i) => (
                                    <li key={`${subject}-${i}`} className="break-words [overflow-wrap:anywhere]">
                                        {topic}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const ProseSection = ({ rawText, title, emptyMessage }) => {
    const parsed = parseMaybeJson(rawText);

    if (!parsed) {
        return (
            <div className="min-w-0">
                <h2 className="font-display text-xl font-bold text-text mb-4 break-words">{title}</h2>
                <EmptyTabState title={title} message={emptyMessage} />
            </div>
        );
    }

    if (typeof parsed === 'object' && !Array.isArray(parsed)) {
        return <InfoGrid data={parsed} title={title} emptyMessage={emptyMessage} />;
    }

    const displayText = Array.isArray(parsed)
        ? parsed.map((v) => String(v ?? '').trim()).filter(Boolean).join(', ')
        : String(parsed).trim();

    if (!displayText) {
        return (
            <div className="min-w-0">
                <h2 className="font-display text-xl font-bold text-text mb-4 break-words">{title}</h2>
                <EmptyTabState title={title} message={emptyMessage} />
            </div>
        );
    }

    return (
        <div className="min-w-0 overflow-hidden">
            <h2 className="font-display text-xl font-bold text-text mb-4 break-words">{title}</h2>
            <div className="min-w-0 overflow-hidden rounded-xl border border-ink-600 bg-ink-700/40 p-4 sm:p-5">
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed break-words [overflow-wrap:anywhere] whitespace-pre-line">
                    {displayText}
                </p>
            </div>
        </div>
    );
};

export default function ExamDetailPage() {
    const { t } = useLanguage();
    const [exam, setExam] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState(TABS[0]);
    const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
    const { slug } = useParams();

    useEffect(() => {
        if (!slug) return;
        let alive = true;
        api.get(`/exams/${slug}`)
            .then((res) => {
                if (!alive) return;
                setExam(res.data);
                setError(null);
            })
            .catch(() => {
                if (alive) setError(t('examDetail.notFound'));
            })
            .finally(() => {
                if (alive) setLoading(false);
            });
        return () => { alive = false; };
    }, [slug, t]);

    const renderTabContent = () => {
        if (!exam) return null;
        switch (activeTab) {
            case "Info":
                return (
                    <InfoGrid
                        data={exam.info}
                        title={t('examDetail.infoTitle', { name: exam.name })}
                        emptyMessage="Overview information for this exam is being updated."
                    />
                );
            case "Application Form":
                return (
                    <InfoGrid
                        data={exam.application_form}
                        title={t('examDetail.appTitle')}
                        emptyMessage="Application form dates and fee details have not been published yet."
                    />
                );
            case "Important Dates":
                return (
                    <InfoGrid
                        data={exam.important_dates}
                        title={t('examDetail.timelineTitle')}
                        emptyMessage="Official registration, admit card and result dates will appear here once announced."
                    />
                );
            case "Syllabus":
                return <SyllabusSection rawSyllabus={exam.syllabus} examName={exam.name} />;
            case "Exam Pattern":
                return (
                    <InfoGrid
                        data={exam.exam_pattern}
                        title={t('examDetail.patternTitle')}
                        emptyMessage="Marking scheme and paper structure details are being updated."
                    />
                );
            case "Admit Card":
                return (
                    <ProseSection
                        rawText={exam.admit_card_details}
                        title={t('examDetail.admitCardTitle')}
                        emptyMessage="Admit card download instructions will be updated ahead of the release window."
                    />
                );
            case "Result":
                return (
                    <ProseSection
                        rawText={exam.result_details}
                        title={t('examDetail.resultTitle')}
                        emptyMessage="Result checking and scorecard guidelines will be published closer to declaration."
                    />
                );
            case "Cut Off":
                return (
                    <ProseSection
                        rawText={exam.cutoff_details}
                        title={t('examDetail.cutoffTitle')}
                        emptyMessage="Category-wise qualifying cutoffs and rank trends are being compiled."
                    />
                );
            default:
                return null;
        }
    };

    if (loading) {
        return (
            <>
                <Header />
                <main className="pt-24 bg-background min-h-screen overflow-x-hidden">
                    <div className="container mx-auto px-4 sm:px-6 py-8 md:py-12 space-y-8 animate-pulse">
                        <div className="space-y-3">
                            <div className="h-4 w-32 rounded bg-ink-700" />
                            <div className="h-10 md:h-12 w-2/3 max-w-md rounded bg-ink-700" />
                            <div className="h-4 w-1/2 max-w-xs rounded bg-ink-700/70" />
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
                            <div className="surface hidden lg:block lg:col-span-1 h-72 p-4 space-y-2.5">
                                {[0, 1, 2, 3, 4, 5].map((i) => (
                                    <div key={i} className="h-9 rounded-lg bg-ink-700/70" />
                                ))}
                            </div>
                            <div className="surface lg:col-span-3 p-6 space-y-4">
                                <div className="h-6 w-48 rounded bg-ink-700" />
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[0, 1, 2, 3].map((i) => (
                                        <div key={i} className="h-24 rounded-xl bg-ink-700/60" />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    if (error || !exam) {
        return (
            <>
                <Header />
                <main className="pt-24 bg-background min-h-screen overflow-x-hidden flex items-center justify-center px-4">
                    <div className="surface max-w-md w-full p-8 text-center">
                        <h1 className="font-display text-2xl font-bold text-text">{error || t('examDetail.notFound')}</h1>
                        <p className="mt-2 text-sm text-text-secondary">
                            {t('examDetail.notFoundBody')}
                        </p>
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                            <Link href="/#exams" className="btn-primary btn-sm">{t('examDetail.backToExams')}</Link>
                            <Link href="/universities" className="btn-ghost btn-sm">{t('examDetail.browseUniversities')}</Link>
                        </div>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    const tabLabel = (tab) => {
        switch (tab) {
            case 'Info': return t('examDetail.tabInfo');
            case 'Application Form': return t('examDetail.tabApplicationForm');
            case 'Important Dates': return t('examDetail.tabImportantDates');
            case 'Syllabus': return t('examDetail.tabSyllabus');
            case 'Exam Pattern': return t('examDetail.tabExamPattern');
            case 'Admit Card': return t('examDetail.tabAdmitCard');
            case 'Result': return t('examDetail.tabResult');
            case 'Cut Off': return t('examDetail.tabCutOff');
            default: return tab;
        }
    };

    return (
        <>
            <Header />
            <main className="pt-24 bg-background min-h-screen overflow-x-hidden">
                <div className="container mx-auto px-4 sm:px-6 py-8 md:py-12">
                    <div className="mb-8 min-w-0">
                        <Link
                            href="/#exams"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-text transition-colors mb-4"
                        >
                            <ArrowLeft size={16} /> {t('examDetail.backToExams')}
                        </Link>
                        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-text break-words [overflow-wrap:anywhere]">
                            {exam.name}
                        </h1>
                        <p className="text-sm sm:text-base text-text-secondary mt-2 break-words">
                            {exam.info?.exam_full_name || t('examDetail.overviewSub', { name: exam.name })}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-2.5">
                            {exam.exam_level && <span className="chip whitespace-nowrap">{exam.exam_level}</span>}
                            {exam.exam_date && (
                                <span className="chip whitespace-nowrap text-[#C2590F] dark:text-amber-400">
                                    <CalendarDays size={13} className="shrink-0" /> {exam.exam_date}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Mobile Dropdown Navigation */}
                    <div className="lg:hidden mb-5">
                        <button
                            type="button"
                            onClick={() => setIsMobileDropdownOpen((o) => !o)}
                            aria-expanded={isMobileDropdownOpen}
                            className={`surface flex w-full items-center justify-between px-4 py-3.5 text-left transition-colors ${isMobileDropdownOpen ? '!rounded-b-none' : ''}`}
                        >
                            <span className="flex items-center gap-2.5 font-semibold text-sm text-text">
                                {ICONS[activeTab]}
                                <span>{tabLabel(activeTab)}</span>
                            </span>
                            <ChevronDown size={18} className={`shrink-0 text-text-secondary transition-transform duration-200 ${isMobileDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>
                        {isMobileDropdownOpen && (
                            <div className="surface !rounded-t-none border-t-0 overflow-hidden">
                                <nav className="flex flex-col divide-y divide-ink-600/60" aria-label="Exam sections">
                                    {TABS.map((tab) => (
                                        <button
                                            key={tab}
                                            type="button"
                                            onClick={() => {
                                                setActiveTab(tab);
                                                setIsMobileDropdownOpen(false);
                                            }}
                                            className={`w-full text-left px-4 py-3 font-medium text-sm transition-colors flex items-center gap-3 ${
                                                activeTab === tab
                                                    ? 'bg-[#0B417A] dark:bg-brand-500 text-white'
                                                    : 'text-text-secondary hover:bg-ink-700/60 hover:text-text'
                                            }`}
                                        >
                                            {ICONS[tab]}
                                            <span className="truncate">{tabLabel(tab)}</span>
                                        </button>
                                    ))}
                                </nav>
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
                        {/* Desktop Sidebar Navigation */}
                        <div className="hidden lg:block lg:col-span-1 min-w-0">
                            <div className="surface p-3.5 sticky top-28 space-y-4">
                                <nav className="flex flex-col space-y-1" aria-label="Exam sections">
                                    {TABS.map((tab) => (
                                        <button
                                            key={tab}
                                            type="button"
                                            onClick={() => setActiveTab(tab)}
                                            className={`w-full text-left px-3.5 py-2.5 rounded-lg font-medium text-sm transition-colors flex items-center gap-3 ${
                                                activeTab === tab
                                                    ? 'bg-[#0B417A] dark:bg-brand-500 text-white shadow-xs'
                                                    : 'text-text-secondary hover:bg-ink-700/70 hover:text-text'
                                            }`}
                                        >
                                            {ICONS[tab]}
                                            <span className="truncate">{tabLabel(tab)}</span>
                                        </button>
                                    ))}
                                </nav>
                                <div className="border-t border-ink-600 pt-3.5">
                                    <Link href="/book-appointment" className="btn-ghost btn-sm w-full">
                                        <CalendarCheck size={15} /> {t('examDetail.bookCounselling')}
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Content Area */}
                        <div className="lg:col-span-3 min-w-0">
                            <div className="surface min-w-0 overflow-hidden p-5 sm:p-6 md:p-8">
                                {renderTabContent()}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
"use client";
import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import api from '../../utils/api';
import Image from 'next/image';
import { MapPin, Building, Award, Ruler, BookOpen, Briefcase, Sparkles, CheckCircle, GraduationCap } from 'lucide-react';
import { DetailPageSkeleton } from '@/app/components/Skeleton';
import CampusGallery from '../../components/CampusGallery';
import { ApplyCourseModal, useUniversityApply } from '../../components/ApplyCourseModal';
import { useLanguage } from '../../context/LanguageContext';
import { isR2AssetUrl } from '../../utils/media';

const DetailItem = ({ icon, label, value }) => (
    <div className="flex min-w-0 items-start gap-3">
        <div className="flex-shrink-0 bg-ink-700/70 border border-ink-600 p-2 rounded-lg mt-0.5">{icon}</div>
        <div className="min-w-0">
            <p className="text-sm text-text-secondary">{label}</p>
            <p className="font-semibold text-text break-words">{value}</p>
        </div>
    </div>
);

const buildCourseRows = (university) => {
    const offerings = Array.isArray(university?.offerings) ? university.offerings : [];
    const coursesAndFees = Array.isArray(university?.courses_and_fees) ? university.courses_and_fees : [];

    if (coursesAndFees.length > 0) {
        return coursesAndFees.map((row) => {
            const courseName = String(row?.course || row?.course_name || row?.name || '').trim();
            const matchedOffering = offerings.find(
                (o) => String(o?.course_name || '').trim().toLowerCase() === courseName.toLowerCase()
            );
            const duration = String(row?.duration || matchedOffering?.duration || '').trim() || 'N/A';
            const rawFee =
                row?.fees_per_year ||
                row?.fees ||
                row?.fee_display ||
                matchedOffering?.fee_display ||
                (matchedOffering?.fee_amount ? `Rs ${matchedOffering.fee_amount}` : '');
            const feesPerYear = String(rawFee || '').trim() || 'On Request';

            return {
                courseName: courseName || 'N/A',
                duration,
                feesPerYear,
            };
        });
    }

    return offerings.map((o) => ({
        courseName: String(o?.course_name || '').trim() || 'N/A',
        duration: String(o?.duration || '').trim() || 'N/A',
        feesPerYear:
            String(o?.fee_display || (o?.fee_amount ? `Rs ${o.fee_amount}` : '') || '').trim() || 'On Request',
    }));
};

const CoursesTable = ({ rows, t }) => (
    <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
            <thead>
                <tr className="bg-ink-700/70 border-b border-ink-600">
                    <th className="p-3 font-semibold text-sm text-text">{t('uniDetail.colCourseName')}</th>
                    <th className="p-3 font-semibold text-sm text-text whitespace-nowrap">{t('uniDetail.colDuration')}</th>
                    <th className="p-3 font-semibold text-sm text-text whitespace-nowrap">{t('uniDetail.colFeesPerYear')}</th>
                </tr>
            </thead>
            <tbody>
                {rows.length > 0 ? (
                    rows.map((row, index) => (
                        <tr key={`${row.courseName}-${index}`} className="border-b border-ink-600/80 last:border-b-0">
                            <td className="p-3 text-sm font-medium text-text break-words">{row.courseName}</td>
                            <td className="p-3 text-sm text-text-secondary whitespace-nowrap">{row.duration}</td>
                            <td className="p-3 text-sm text-text-secondary whitespace-nowrap">
                                {row.feesPerYear === 'On Request' ? t('uniDetail.onRequest') : row.feesPerYear}
                            </td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan={3} className="p-4 text-center text-sm text-text-secondary">
                            {t('uniDetail.noCourses')}
                        </td>
                    </tr>
                )}
            </tbody>
        </table>
    </div>
);

export default function UniversityDetailPage({ initial, children }) {
    const { t, translateLabel } = useLanguage();
    const [university, setUniversity] = useState(initial);
    const [loading, setLoading] = useState(!initial);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState('Courses');
    const { slug } = useParams();
    const { handleApplyClick, preparing, modalProps } = useUniversityApply(university);

    useEffect(() => {
        if (initial) return;
        if (slug) {
            api.get(`/universities/${slug}`)
                .then(res => setUniversity(res.data))
                .catch(() => setError(t('uniDetail.notFound')))
                .finally(() => setLoading(false));
        }
    }, [initial, slug, t]);

    if (loading) {
        return (
            <>
                <Header />
                <main className="pt-20 bg-background min-h-screen">
                    <DetailPageSkeleton />
                </main>
                <Footer />
            </>
        );
    }
    if (error) return <div className="min-h-screen flex items-center justify-center bg-background">{error}</div>;
    if (!university) return null;

    const canApply = university.admission_open !== false;
    const placements = university.placements ?? {};
    const hasPlacements = Boolean(placements.highest_package || placements.average_package || placements.top_recruiters?.some(Boolean));

    return (
        <>
            <Header />
            <main className="pt-20 bg-background min-h-screen">
                <div className="container mx-auto px-4 py-8">
                    {/* --- Header Section --- */}
                    <div className="relative w-full h-64 md:h-80 rounded-xl overflow-hidden mb-8">
                        {university.image_url
                            ? <Image sizes="100vw" src={university.image_url} alt={university.name} fill unoptimized={isR2AssetUrl(university.image_url)} style={{ objectFit: 'cover' }} priority />
                            : <div className="absolute inset-0 bg-[#0B417A]" />}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div>
                        
                        {university.admission_open && (
                            <div className="absolute top-4 left-4 bg-[#9F1239] text-white text-xs sm:text-sm font-bold px-3 py-1 rounded-md shadow-sm uppercase tracking-wider">
                                {t('card.admissionOpen', { year: university.admission_year })}
                            </div>
                        )}
                        
                        <div className="absolute bottom-6 left-6 text-white max-w-[calc(100%-3rem)] md:max-w-[calc(100%-180px)]">
                            <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold">{university.name}</h1>
                            <p className="flex items-center gap-2 mt-2 text-sm sm:text-base text-white/90"><MapPin size={18} /> {university.location}</p>
                        </div>
                        
                        {canApply && <div className="absolute top-4 right-4 hidden md:block">
                             <button onClick={handleApplyClick} disabled={preparing} className="btn-primary btn-lg shadow-sm disabled:opacity-60">
                                {preparing ? t('uniDetail.checkingCourses') : t('uniDetail.applyNow')}
                            </button>
                        </div>}
                    </div>
                     {/* Mobile Apply Button */}
                    {canApply && <div className="md:hidden mb-8 flex justify-center">
                        <button onClick={handleApplyClick} disabled={preparing} className="btn-primary btn-md w-full disabled:opacity-60">
                            {preparing ? t('uniDetail.checkingCourses') : t('uniDetail.applyNow')}
                        </button>
                    </div>}

                    {/* --- Main Content Grid --- */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 min-w-0 space-y-8">
                            <div className="surface p-6">
                                <h2 className="text-2xl font-bold mb-4">{t('uniDetail.aboutTitle', { name: university.name })}</h2>
                                <p className="text-text-secondary leading-relaxed">{university.description}</p>
                            </div>

                            <div className="surface p-6">
                                <h2 className="text-2xl font-bold mb-6">{t('uniDetail.detailsTitle')}</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
                                    {university.details?.established_year && <DetailItem icon={<Award size={22} className="text-accent" />} label={t('uniDetail.establishedYear')} value={university.details?.established_year} />}
                                    {university.details?.university_type && <DetailItem icon={<Building size={22} className="text-accent" />} label={t('uniDetail.universityType')} value={university.details?.university_type} />}
                                    {university.details?.accredited_by && <DetailItem icon={<CheckCircle size={22} className="text-accent" />} label={t('uniDetail.accreditedBy')} value={university.details?.accredited_by} />}
                                    {university.details?.campus_size_acres && <DetailItem icon={<Ruler size={22} className="text-accent" />} label={t('uniDetail.campusSize')} value={t('uniDetail.acres', { count: university.details.campus_size_acres })} />}
                                </div>
                            </div>
                            
                            <div className="surface overflow-hidden">
                                <div className="flex border-b border-ink-600 overflow-x-auto" role="tablist" aria-label="University sections">
                                    <button
                                        id="uni-tab-courses"
                                        type="button"
                                        role="tab"
                                        aria-selected={activeTab === 'Courses'}
                                        aria-controls="uni-panel-courses"
                                        onClick={() => setActiveTab('Courses')}
                                        className={`py-3.5 px-5 sm:px-6 text-sm sm:text-base font-semibold whitespace-nowrap transition-colors ${activeTab === 'Courses' ? 'text-accent border-b-2 border-accent' : 'text-text-secondary hover:text-text'}`}
                                    >
                                        <BookOpen className="inline-block mr-2" size={18} /> {t('uniDetail.tabCourses')}
                                    </button>
                                    {hasPlacements && <button
                                        id="uni-tab-placements"
                                        type="button"
                                        role="tab"
                                        aria-selected={activeTab === 'Placements'}
                                        aria-controls="uni-panel-placements"
                                        onClick={() => setActiveTab('Placements')}
                                        className={`py-3.5 px-5 sm:px-6 text-sm sm:text-base font-semibold whitespace-nowrap transition-colors ${activeTab === 'Placements' ? 'text-accent border-b-2 border-accent' : 'text-text-secondary hover:text-text'}`}
                                    >
                                        <Briefcase className="inline-block mr-2" size={18} /> {t('uniDetail.tabPlacements')}
                                    </button>}
                                </div>
                                <div className="p-4 sm:p-6">
                                    <div id="uni-panel-courses" role="tabpanel" aria-labelledby="uni-tab-courses" hidden={activeTab !== 'Courses'}>
                                        <CoursesTable rows={buildCourseRows(university)} t={t} />
                                    </div>
                                    {hasPlacements && <div id="uni-panel-placements" role="tabpanel" aria-labelledby="uni-tab-placements" hidden={activeTab !== 'Placements'}>
                                        <div className="space-y-4">
                                            <h3 className="text-xl font-bold">{t('uniDetail.placementTitle')}</h3>
                                            <p><strong>{t('uniDetail.highestPackage')}</strong> <span className="text-text-secondary">{university.placements?.highest_package || 'N/A'}</span></p>
                                            <p><strong>{t('uniDetail.averagePackage')}</strong> <span className="text-text-secondary">{university.placements?.average_package || 'N/A'}</span></p>
                                            <div>
                                                <strong>{t('uniDetail.topRecruiters')}</strong>
                                                {Array.isArray(university.placements?.top_recruiters) && university.placements.top_recruiters.filter(Boolean).length > 0 ? (
                                                    <div className="flex flex-wrap gap-2 mt-2">
                                                        {university.placements.top_recruiters.filter(Boolean).map((r, i) => (
                                                            <span key={`${r}-${i}`} className="bg-secondary text-xs font-semibold px-2 py-1 rounded">{r}</span>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <span className="ml-1.5 text-text-secondary">N/A</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>}
                                </div>
                            </div>

                            <CampusGallery
                                galleryImages={university.gallery_images || university.details?.gallery_images || []}
                                heroImage={university.image_url}
                                universityName={university.name}
                            />
                        </div>
                        <div className="lg:col-span-1 min-w-0 space-y-8">
                            <div className="surface p-6">
                                <h3 className="text-xl font-bold mb-4">{t('uniDetail.availableTitle')}</h3>
                                <div className="space-y-4">
                                    <div>
                                        <h4 className="font-semibold text-text mb-2 flex items-center gap-2"><GraduationCap size={18} className="text-accent" /> {t('uniDetail.streamsTitle')}</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {university.streams && university.streams.map(stream => (
                                                <span key={stream} className="bg-secondary text-xs font-semibold px-2 py-1 rounded">{translateLabel('stream', stream)}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-text mb-2 flex items-center gap-2"><BookOpen size={18} className="text-accent" /> {t('uniDetail.topCoursesTitle')}</h4>
                                        <ul className="space-y-1">
                                            {buildCourseRows(university).slice(0, 5).map((c, i) => (
                                                <li key={`${c.courseName}-${i}`} className="text-sm text-text-secondary">{c.courseName}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            {university.facilities?.length > 0 && <div className="surface p-6">
                                <h3 className="text-xl font-bold mb-4"><Sparkles size={20} className="inline-block mr-2 text-accent" /> {t('uniDetail.facilitiesTitle')}</h3>
                                <ul className="space-y-2">
                                    {university.facilities.map(facility => (
                                        <li key={facility} className="flex items-center gap-2 text-text-secondary text-sm">
                                            <CheckCircle size={16} className="text-accent" /> {facility}
                                        </li>
                                    ))}
                                </ul>
                            </div>}
                        </div>
                    </div>
                    {children}
                </div>
            </main>
            <Footer />
            <ApplyCourseModal {...modalProps} />
        </>
    );
}
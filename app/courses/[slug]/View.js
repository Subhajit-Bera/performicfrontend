"use client";
import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import UniversityCard from '../../components/UniversityCard';
import { GridCardsSkeleton } from '../../components/Skeleton';
import { useLanguage } from '../../context/LanguageContext';
import api from '../../utils/api';

export default function CourseDetailPage({ initial, children }) {
    const { t } = useLanguage();
    const [course, setCourse] = useState(initial?.course);
    const [universities, setUniversities] = useState(initial?.universities ?? []);
    const [loading, setLoading] = useState(!initial);
    const { slug } = useParams();

    useEffect(() => {
        if (initial) return;
        if (slug) {
            api.get(`/courses/${slug}`)
                .then(res => {
                    setCourse(res.data.course);
                    setUniversities(res.data.universities);
                })
                .catch(err => console.error(err))
                .finally(() => setLoading(false));
        }
    }, [initial, slug]);

    if (loading) {
        return (
            <>
                <Header />
                <main className="pt-24 bg-background min-h-screen">
                    <div className="container mx-auto px-6 py-12">
                        <div className="bg-primary p-8 rounded-xl border border-secondary mb-12 space-y-4 animate-pulse">
                            <div className="h-10 w-2/3 max-w-md rounded bg-secondary/70" />
                            <div className="h-4 w-full max-w-2xl rounded bg-secondary/50" />
                            <div className="h-4 w-4/5 max-w-xl rounded bg-secondary/40" />
                        </div>
                        <div className="h-8 w-60 rounded bg-ink-700 animate-pulse mb-8" />
                        <GridCardsSkeleton count={4} className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8" />
                    </div>
                </main>
                <Footer />
            </>
        );
    }
    if (!course) return <div className="min-h-screen flex items-center justify-center">{t('courseDetail.notFound')}</div>;

    return (
        <>
            <Header />
            <main className="pt-24 bg-background min-h-screen">
                <div className="container mx-auto px-6 py-12">
                    <div className="bg-primary p-8 rounded-xl border border-secondary mb-12">
                        <h1 className="text-4xl font-bold mb-4">{course.name}</h1>
                        <p className="text-text-secondary">{course.description}</p>
                    </div>
                    
                    <h2 className="text-3xl font-bold mb-8">{t('courseDetail.offeringTitle', { name: course.name })}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {universities.map(uni => (
                            <UniversityCard key={uni.id} university={uni} />
                        ))}
                    </div>
                    {children}
                </div>
            </main>
            <Footer />
        </>
    );
}

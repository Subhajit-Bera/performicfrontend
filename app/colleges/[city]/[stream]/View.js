"use client";
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import UniversityCard from '../../../components/UniversityCard';
import { useLanguage } from '../../../context/LanguageContext';

export default function CollegeListPage({ universities, rawCity, rawStream, children }) {
    const { t, translateLabel } = useLanguage();
    const title = t('cityStream.heading', { stream: translateLabel('stream', rawStream), city: rawCity });
    return (
        <>
            <Header />
            <main className="pt-24 bg-background min-h-screen">
                <div className="container mx-auto px-6 py-12">
                    <h1 className="text-3xl sm:text-4xl font-bold">{title}</h1>
                    <p className="mb-8 mt-4 max-w-3xl text-text-secondary">{t('cityStream.intro', { stream: translateLabel('stream', rawStream), city: rawCity })}</p>
                    <h2 className="sr-only">{t('related.colleges')}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {universities.length > 0 ? (
                                universities.map(uni => <UniversityCard key={uni.id} university={uni} />)
                            ) : (
                                <p className="col-span-full text-center text-text-secondary py-10">{t('cityStream.noneFound')}</p>
                            )}
                        </div>
                    {children}
                </div>
            </main>
            <Footer />
        </>
    );
}
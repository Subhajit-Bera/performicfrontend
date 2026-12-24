"use client";
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useLanguage } from '../context/LanguageContext';

const PolicySection = ({ title, id, children }) => (
    <section id={id} className="mb-8 scroll-mt-28">
        <h2 className="text-2xl font-bold mb-3">{title}</h2>
        <div className="space-y-3 text-text-secondary leading-relaxed">{children}</div>
    </section>
);

export default function TermsAndConditionsPage() {
    const { t } = useLanguage();
    return (
        <>
            <Header />
            <main className="pt-24 bg-background min-h-screen">
                <div className="container mx-auto px-6 py-16 max-w-4xl">
                    <h1 className="text-4xl font-extrabold mb-8">{t('legal.termsTitle')}</h1>
                    <p className="text-text-secondary mb-8">{t('legal.lastUpdated')}</p>

                    <PolicySection title={t('legal.t1Title')}>
                        <p>{t('legal.t1Body')}</p>
                    </PolicySection>

                    <PolicySection title={t('legal.t2Title')}>
                        <p>{t('legal.t2Body')}</p>
                    </PolicySection>

                    <PolicySection title={t('legal.t3Title')}>
                        <p>{t('legal.t3Body')}</p>
                    </PolicySection>

                    <PolicySection title={t('legal.t4Title')}>
                        <p>{t('legal.t4Body')}</p>
                    </PolicySection>

                    <PolicySection title={t('legal.t5Title')}>
                        <p>{t('legal.t5Body')}</p>
                    </PolicySection>

                    <PolicySection title={t('legal.t6Title')} id="refunds">
                        <p>{t('legal.t6Body1')}</p>
                        <p>{t('legal.t6Body2')}</p>
                    </PolicySection>
                </div>
            </main>
            <Footer />
        </>
    );
}

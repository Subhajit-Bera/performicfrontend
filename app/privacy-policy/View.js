"use client";
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ConsentReset } from '../search/Analytics';
import { useLanguage } from '../context/LanguageContext';

const PolicySection = ({ title, children }) => (
    <section className="mb-8">
        <h2 className="text-2xl font-bold mb-3">{title}</h2>
        <div className="space-y-3 text-text-secondary leading-relaxed">{children}</div>
    </section>
);

export default function PrivacyPolicyPage() {
    const { t } = useLanguage();
    return (
        <>
            <Header />
            <main className="pt-24 bg-background min-h-screen">
                <div className="container mx-auto px-6 py-16 max-w-4xl">
                    <h1 className="text-4xl font-extrabold mb-8">{t('legal.privacyTitle')}</h1>
                    <p className="text-text-secondary mb-8">{t('legal.lastUpdated')}</p>

                    <PolicySection title={t('legal.p1Title')}>
                        <p>{t('legal.p1Body')}</p>
                    </PolicySection>

                    <PolicySection title={t('legal.p2Title')}>
                        <p>{t('legal.p2Body1')}</p>
                        <p>{t('legal.p2Body2')}</p>
                    </PolicySection>

                    <PolicySection title={t('legal.p3Title')}>
                        <p>{t('legal.p3Body')}</p>
                    </PolicySection>

                    <PolicySection title={t('legal.p4Title')}>
                        <p>{t('legal.p4Body')}</p>
                    </PolicySection>

                    <PolicySection title={t('legal.p6Title')}>
                        <p>{t('legal.p6Body')}</p>
                        <ConsentReset label={t('legal.p6Change')} />
                    </PolicySection>

                    <PolicySection title={t('legal.p5Title')}>
                        <p>
                            {t('legal.p5BodyBefore')}{' '}
                            <a href="mailto:performic45@gmail.com" className="text-accent hover:underline">performic45@gmail.com</a>{' '}
                            {t('legal.p5BodyAfter')}
                        </p>
                    </PolicySection>
                </div>
            </main>
            <Footer />
        </>
    );
}

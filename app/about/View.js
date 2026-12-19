"use client";
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Target, Flag, UserCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const StatCard = ({ icon, title, children }) => (
    <motion.div
        className="surface surface-hover p-8 text-center"
        whileHover={{ y: -4 }}
    >
        <div className="flex justify-center mb-4 text-accent">{icon}</div>
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        <p className="text-text-secondary">{children}</p>
    </motion.div>
);

export default function AboutUsPage() {
    const { t } = useLanguage();
    return (
        <>
            <Header />
            <main className="pt-24 bg-background min-h-screen">
                <div className="container mx-auto px-6 py-16">
                    <motion.div
                        className="text-center mb-16"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-5xl font-extrabold mb-4">{t('about.title')}</h1>
                        <p className="text-lg text-text-secondary max-w-3xl mx-auto">
                            {t('about.subtitle')}
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8 mb-20">
                        <StatCard icon={<Target size={40} />} title={t('about.visionTitle')}>
                            {t('about.visionBody')}
                        </StatCard>
                        <StatCard icon={<Flag size={40} />} title={t('about.missionTitle')}>
                            {t('about.missionBody')}
                        </StatCard>
                        <StatCard icon={<UserCircle size={40} />} title={t('about.founderTitle')}>
                            {t('about.founderBody')}
                        </StatCard>
                    </div>

                    <div className="flex flex-col md:flex-row items-center gap-12 bg-primary p-8 md:p-12 rounded-xl border border-secondary">
                        <motion.div
                            className="w-full md:w-1/2"
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-4xl font-bold mb-4">{t('about.approachTitle')}</h2>
                            <p className="text-text-secondary leading-relaxed">
                                {t('about.approachBody')}
                            </p>
                        </motion.div>
                        <motion.div
                            className="w-full md:w-1/2"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{ duration: 0.6 }}
                        >
                            <Image
                                src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop"
                                alt="Team working collaboratively"
                                width={600}
                                height={400}
                                className="rounded-lg shadow-lg"
                            />
                        </motion.div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
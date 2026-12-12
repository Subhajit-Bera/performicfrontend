"use client";
import React from 'react';
import Link from 'next/link';
import { CalendarCheck, ArrowRight, PhoneCall, Clock3 } from 'lucide-react';
import { Reveal } from './ui';

export default function CtaBand() {
    return (
        <section className="relative px-5 py-10 sm:px-6 md:py-16">
            <Reveal className="container mx-auto">
                <div className="relative overflow-hidden rounded-2xl bg-[#0B3563] dark:bg-[#132238] border border-[#0B417A] px-6 py-12 shadow-lift md:px-14 md:py-16">
                    <div className="relative grid items-center gap-10 lg:grid-cols-12">
                        <div className="lg:col-span-8">
                            <span className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                                <Clock3 size={13} /> Replies within 4 working hours
                            </span>
                            <h2 className="mt-5 text-display-lg font-extrabold text-white">
                                The 2026 intake is open.{' '}
                                <span className="font-editorial italic font-normal text-amber-300">Your seat is not reserved yet.</span>
                            </h2>
                            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85">
                                Book a free discovery call and leave with a written shortlist — three to five campuses,
                                full fee sheets, and the exact deadlines you need to hit.
                            </p>
                        </div>
                        <div className="flex flex-col gap-3 lg:col-span-4">
                            <Link href="/book-appointment" className="btn btn-lg w-full bg-white text-[#0B3563] hover:bg-slate-100 shadow-sm">
                                <CalendarCheck size={18} /> Book free counselling
                            </Link>
                            <Link href="/universities" className="btn btn-lg w-full border border-white/25 bg-white/10 text-white transition-colors duration-200 hover:bg-white/20">
                                Browse universities <ArrowRight size={17} />
                            </Link>
                            <a href="tel:+918207283226" className="flex items-center justify-center gap-2 py-1 text-sm font-semibold text-white/85 transition-colors hover:text-white">
                                <PhoneCall size={15} /> +91 82072 83226
                            </a>
                        </div>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}
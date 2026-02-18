import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function CTA() {
    const { t } = useLanguage();

    return (
        <section className="py-24 bg-background-dark text-white relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                    {t.cta.title}
                </h2>
                <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
                    {t.cta.desc}
                </p>

                <button className="px-10 py-4 bg-primary hover:bg-blue-600 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all transform hover:-translate-y-1">
                    {t.cta.button}
                </button>
            </div>

            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-64 bg-primary/20 blur-[100px] rounded-full pointing-events-none"></div>
        </section>
    );
}

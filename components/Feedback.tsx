import React from 'react';
import { UploadCloud, MessageCircle, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Feedback() {
    const { t } = useLanguage();

    const icons = [UploadCloud, MessageCircle, TrendingUp];

    return (
        <section id="feedback" className="py-24 bg-primary text-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">

                <div className="mb-16">
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                        {t.feedback.title}
                    </h2>
                    <p className="text-blue-100 text-lg max-w-2xl mx-auto">
                        {t.feedback.desc}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">

                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-blue-400/30 w-2/3 mx-auto"></div>

                    {t.feedback.steps.map((step, index) => {
                        const Icon = icons[index];
                        return (
                            <div key={index} className="relative flex flex-col items-center">
                                <div className="w-24 h-24 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mb-6 relative z-10 border border-white/20">
                                    <Icon className="w-10 h-10 text-white" />
                                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white text-primary rounded-full flex items-center justify-center font-bold shadow-lg">
                                        {index + 1}
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                <p className="text-blue-100 text-sm leading-relaxed max-w-xs">
                                    {step.desc}
                                </p>
                            </div>
                        );
                    })}
                </div>

            </div>

            {/* Decorative Background */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
                <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-50"></div>
                <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-50"></div>
            </div>
        </section>
    );
}

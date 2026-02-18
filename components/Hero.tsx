import React from 'react';
import { ArrowRight, PlayCircle, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
    const { t } = useLanguage();

    return (
        <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                {/* Text Content */}
                <div className="flex-1 text-center lg:text-left space-y-8">
                    <div className="space-y-4">
                        <span className="text-primary font-bold tracking-wider text-sm uppercase">{t.hero.tag}</span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-text-main leading-tight">
                            {t.hero.title}
                        </h1>
                        <p className="text-lg md:text-xl text-text-muted leading-relaxed max-w-2xl mx-auto lg:mx-0">
                            {t.hero.subtitle}
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                        <button className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-blue-700 text-white rounded-xl font-bold text-lg transition-all shadow-xl shadow-blue-500/20 hover:shadow-blue-500/40 flex items-center justify-center gap-2 group">
                            {t.hero.start}
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-gray-100 hover:border-gray-200 text-text-main rounded-xl font-bold text-lg transition-all hover:bg-gray-50 flex items-center justify-center gap-2">
                            <PlayCircle className="w-5 h-5 text-gray-400" />
                            {t.hero.sample}
                        </button>
                    </div>
                </div>

                {/* Hero Image */}
                <div className="flex-1 relative w-full max-w-lg lg:max-w-none">
                    <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-secondary/30">
                        <img
                            src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80"
                            alt="Student studying"
                            className="object-cover w-full h-full mix-blend-overlay opacity-90"
                        />

                        {/* Overlay Badge */}
                        <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-white/50 flex items-center gap-3 max-w-xs animate-bounce-slow">
                            <div className="bg-green-100 p-2 rounded-full">
                                <ShieldCheck className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                                <p className="text-xs text-text-muted font-medium">Curriculum</p>
                                <p className="text-sm font-bold text-text-main">{t.hero.verified}</p>
                            </div>
                        </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute -z-10 top-10 -right-10 w-32 h-32 bg-yellow-200 rounded-full blur-3xl opacity-50"></div>
                    <div className="absolute -z-10 -bottom-10 -left-10 w-40 h-40 bg-blue-200 rounded-full blur-3xl opacity-50"></div>
                </div>

            </div>
        </section>
    );
}

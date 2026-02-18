import React from 'react';
import {
    Lightbulb,
    Users,
    Palette,
    Calculator,
    Microscope,
    Languages
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const icons = [Lightbulb, Users, Palette, Calculator, Microscope, Languages];

export default function Curriculum() {
    const { t } = useLanguage();

    return (
        <section id="curriculum" className="py-24 bg-white relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-primary font-bold tracking-wider text-sm uppercase block mb-2">
                        {t.curriculum.tag}
                    </span>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-text-main mb-4">
                        {t.curriculum.title}
                    </h2>
                    <p className="text-text-muted max-w-2xl mx-auto">
                        {t.curriculum.desc}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {t.curriculum.subjects.map((subject, index) => {
                        const Icon = icons[index];
                        return (
                            <div
                                key={index}
                                className="group p-8 rounded-2xl border border-gray-100 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 bg-white"
                            >
                                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                    <Icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold text-text-main mb-3">
                                    {subject.title}
                                </h3>
                                <p className="text-text-muted leading-relaxed">
                                    {subject.desc}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Decorative Dots */}
            <div className="absolute top-10 left-10 opacity-20 hidden lg:block">
                <div className="w-24 h-24 bg-[radial-gradient(#2563ea_2px,transparent_2px)] [background-size:16px_16px]"></div>
            </div>
        </section>
    );
}

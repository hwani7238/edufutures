import React from 'react';
import { Tablet, BookOpen, CheckCircle, Truck, Printer } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Features() {
    const { t } = useLanguage();

    return (
        <div id="materials" className="space-y-0">

            {/* Feature 1: Digital Learning */}
            <section className="py-24 bg-secondary/30 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center gap-16">

                        {/* Image Side */}
                        <div className="flex-1 order-2 lg:order-1 relative">
                            <div className="absolute inset-0 bg-blue-200 rounded-3xl rotate-3 transform scale-95 blur-2xl opacity-40"></div>
                            <img
                                src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80"
                                alt="Digital Learning on Tablet"
                                className="relative rounded-2xl shadow-2xl w-full max-w-lg mx-auto transform -rotate-2 hover:rotate-0 transition-transform duration-500"
                            />
                            <div className="absolute top-6 right-6 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg z-10">
                                {t.features.digital.badge}
                            </div>
                        </div>

                        {/* Text Side */}
                        <div className="flex-1 order-1 lg:order-2 space-y-6">
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-text-main">
                                {t.features.digital.title}
                            </h2>
                            <p className="text-text-muted text-lg leading-relaxed">
                                {t.features.digital.desc}
                            </p>

                            <ul className="space-y-4 pt-4">
                                {t.features.digital.list.map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                                        <span className="text-text-main font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className="mt-8 bg-primary hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold shadow-lg shadow-blue-500/20 transition-all">
                                {t.features.digital.cta}
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Feature 2: Physical Delivery */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center gap-16">

                        {/* Text Side */}
                        <div className="flex-1 space-y-6">
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-text-main">
                                {t.features.physical.title}
                            </h2>
                            <p className="text-text-muted text-lg leading-relaxed">
                                {t.features.physical.desc}
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                                    <Truck className="w-8 h-8 text-primary mb-3" />
                                    <h4 className="font-bold text-text-main">{t.features.physical.fast}</h4>
                                    <p className="text-sm text-text-muted">{t.features.physical.fastDesc}</p>
                                </div>
                                <div className="p-4 bg-accent/30 rounded-xl border border-orange-100">
                                    <Printer className="w-8 h-8 text-orange-600 mb-3" />
                                    <h4 className="font-bold text-text-main">{t.features.physical.print}</h4>
                                    <p className="text-sm text-text-muted">{t.features.physical.printDesc}</p>
                                </div>
                            </div>

                            <button className="mt-8 bg-primary hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold shadow-lg shadow-blue-500/20 transition-all">
                                {t.features.physical.cta}
                            </button>
                        </div>

                        {/* Image Side */}
                        <div className="flex-1 relative">
                            <div className="absolute inset-0 bg-accent rounded-full blur-3xl opacity-30 transform scale-75"></div>
                            <img
                                src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80"
                                alt="Stack of Workbooks"
                                className="relative rounded-2xl shadow-xl w-full max-w-lg mx-auto"
                            />
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
}

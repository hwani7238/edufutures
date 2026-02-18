import React from 'react';
import { Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const testimonialsData = [
    {
        avatar: "https://randomuser.me/api/portraits/women/1.jpg"
    },
    {
        avatar: "https://randomuser.me/api/portraits/men/2.jpg"
    },
    {
        avatar: "https://randomuser.me/api/portraits/women/3.jpg"
    }
];

export default function Testimonials() {
    const { t } = useLanguage();

    return (
        <section className="py-24 bg-background-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-text-main mb-4">
                        {t.testimonials.title}
                    </h2>
                    <p className="text-text-muted">
                        {t.testimonials.desc}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {t.testimonials.reviews.map((review, i) => (
                        <div key={i} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col h-full hover:-translate-y-1 transition-transform duration-300">
                            <div className="flex gap-1 text-yellow-400 mb-6">
                                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                            </div>

                            <p className="text-text-main italic text-lg mb-8 flex-grow">
                                "{review.text}"
                            </p>

                            <div className="flex items-center gap-4">
                                <img
                                    src={testimonialsData[i].avatar}
                                    alt="Reviewer"
                                    className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                                />
                                <div>
                                    <h4 className="font-bold text-text-main text-sm">Parent</h4>
                                    <p className="text-xs text-text-muted uppercase tracking-wide">{review.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

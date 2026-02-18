import React from 'react';
import { Youtube, Facebook, Disc } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="bg-white border-t border-gray-100 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-10">

                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-6 h-6 bg-primary rounded-md transform rotate-3"></div>
                            <span className="font-display font-bold text-lg text-text-main">EduFuture</span>
                        </div>
                        <p className="text-text-muted text-sm leading-relaxed">
                            {t.footer.tagline}
                        </p>
                    </div>

                    {/* Links Column 1 */}
                    <div>
                        <h4 className="font-bold text-text-main mb-4">{t.footer.links1}</h4>
                        <ul className="space-y-2 text-sm text-text-muted">
                            <li><a href="#" className="hover:text-primary transition-colors">Curriculum</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">PDF Library</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Euro Handbook</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Physical Books</a></li>
                        </ul>
                    </div>

                    {/* Links Column 2 */}
                    <div>
                        <h4 className="font-bold text-text-main mb-4">{t.footer.links2}</h4>
                        <ul className="space-y-2 text-sm text-text-muted">
                            <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Shipping Policy</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>

                    {/* Socials */}
                    <div>
                        <h4 className="font-bold text-text-main mb-4">{t.footer.connect}</h4>
                        <div className="flex gap-4">
                            <a href="#" className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-text-muted hover:bg-primary hover:text-white transition-all">
                                <Youtube size={16} />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-text-muted hover:bg-primary hover:text-white transition-all">
                                <Facebook size={16} />
                            </a>
                            <a href="#" className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-text-muted hover:bg-primary hover:text-white transition-all">
                                <Disc size={16} />
                            </a>
                        </div>
                        <p className="text-xs text-text-muted mt-6">
                            {t.footer.copyright}
                        </p>
                    </div>

                </div>
            </div>
        </footer>
    );
}

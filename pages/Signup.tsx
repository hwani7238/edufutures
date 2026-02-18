import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Lock } from 'lucide-react';

export default function Signup() {
    const { t } = useLanguage();

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />

            <div className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-xl w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl">
                    <div className="text-center">
                        <h2 className="text-3xl font-display font-bold text-gray-900">
                            {t.auth.signupTitle}
                        </h2>
                        <p className="mt-2 text-sm text-gray-600">
                            {t.auth.signupDesc}
                        </p>
                    </div>

                    <form className="mt-8 space-y-6" action="#" method="POST">
                        {/* Account Info */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-bold text-gray-900 border-b pb-2">Account Details</h3>
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">{t.auth.name}</label>
                                <input id="name" name="name" type="text" autoComplete="name" required className="appearance-none block w-full px-4 py-3 border border-gray-300 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
                            </div>
                            <div>
                                <label htmlFor="email-address" className="block text-sm font-medium text-gray-700 mb-1">{t.auth.email}</label>
                                <input id="email-address" name="email" type="email" autoComplete="email" required className="appearance-none block w-full px-4 py-3 border border-gray-300 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
                            </div>
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">{t.auth.password}</label>
                                <input id="password" name="password" type="password" autoComplete="new-password" required className="appearance-none block w-full px-4 py-3 border border-gray-300 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
                            </div>
                        </div>

                        {/* Payment Info */}
                        <div className="space-y-4 pt-4">
                            <h3 className="text-lg font-bold text-gray-900 border-b pb-2 flex items-center justify-between">
                                {t.auth.paymentTitle}
                                <div className="flex items-center gap-1 text-green-600 text-xs font-normal bg-green-50 px-2 py-1 rounded-full">
                                    <Lock size={12} />
                                    {t.auth.secure}
                                </div>
                            </h3>

                            <div>
                                <label htmlFor="card-number" className="block text-sm font-medium text-gray-700 mb-1">{t.auth.cardNumber}</label>
                                <div className="relative">
                                    <input id="card-number" name="card-number" type="text" autoComplete="cc-number" placeholder="0000 0000 0000 0000" required className="appearance-none block w-full px-4 py-3 border border-gray-300 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
                                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                        <svg className="h-6 w-6 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label htmlFor="expiry" className="block text-sm font-medium text-gray-700 mb-1">{t.auth.expiry}</label>
                                    <input id="expiry" name="expiry" type="text" autoComplete="cc-exp" placeholder="MM/YY" required className="appearance-none block w-full px-4 py-3 border border-gray-300 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
                                </div>
                                <div className="flex-1">
                                    <label htmlFor="cvc" className="block text-sm font-medium text-gray-700 mb-1">{t.auth.cvc}</label>
                                    <input id="cvc" name="cvc" type="text" autoComplete="cc-csc" placeholder="123" required className="appearance-none block w-full px-4 py-3 border border-gray-300 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
                                </div>
                            </div>
                        </div>

                        <div className="pt-4">
                            <button type="submit" className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-lg font-bold rounded-xl text-white bg-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all shadow-lg shadow-blue-500/30">
                                {t.auth.submit}
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <Footer />
        </div>
    );
}

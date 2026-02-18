import React from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center transform rotate-3">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <span className="font-display font-bold text-xl text-text-main tracking-tight">EduFuture</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {t.nav.items.map((item: string, index: number) => (
              <a
                key={index}
                href={`#section-${index}`}
                className="text-text-muted hover:text-primary font-medium transition-colors duration-200"
              >
                {item}
              </a>
            ))}

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-lg transition-colors border border-gray-200"
              title={language === 'en' ? "Switch to Korean" : "영어로 전환"}
            >
              {language === 'en' ? '🇰🇷' : '🇺🇸'}
            </button>

            <Link to="/login" className="bg-primary hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40">
              {t.nav.login}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-lg transition-colors border border-gray-200"
            >
              {language === 'en' ? '🇰🇷' : '🇺🇸'}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-text-main hover:text-primary transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-white border-b border-gray-100 shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {t.nav.items.map((item: string, index: number) => (
              <a
                key={index}
                href={`#section-${index}`}
                className="block px-3 py-3 text-text-main hover:text-primary hover:bg-secondary/50 rounded-lg font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <Link to="/login" className="block text-center w-full mt-4 bg-primary text-white px-6 py-3 rounded-lg font-semibold shadow-lg shadow-blue-500/20" onClick={() => setIsOpen(false)}>
              {t.nav.login}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

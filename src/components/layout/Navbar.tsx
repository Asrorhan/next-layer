import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const languages = [
  { code: 'en', label: 'EN' },
  { code: 'lv', label: 'LV' },
  { code: 'ru', label: 'RU' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.services'), path: '/services' },
    { name: t('nav.portfolio'), path: '/portfolio' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  const changeLanguage = (code: string) => {
    i18n.changeLanguage(code);
    localStorage.setItem('nextlayer_lang', code);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#09090B]/90 backdrop-blur-md border-b border-[#E2B86B]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-linear-to-br from-[#E2B86B] to-[#B8893D] flex items-center justify-center text-[#09090B] font-black text-lg tracking-tighter shadow-md shadow-[#E2B86B]/20">
            V
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold text-white tracking-wider leading-none">
              VLADA
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#E2B86B] mt-0.5">
              Digital Studio
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#E2B86B] font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Language Switcher + CTA */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-1 text-xs font-semibold">
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => changeLanguage(lang.code)}
                className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                  i18n.language === lang.code
                    ? 'bg-[#E2B86B] text-[#09090B]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          <Link
            to="/contact"
            className="bg-[#E2B86B] hover:bg-[#d4a654] text-[#09090B] px-5 py-2.5 rounded-lg text-sm font-bold transition-colors shadow-sm"
          >
            {t('nav.quote')}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-zinc-300 hover:text-[#E2B86B]"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-[#0E0E11] border-b border-[#E2B86B]/15 px-4 pt-2 pb-6 space-y-3">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block py-2 text-base font-medium ${
                  isActive ? 'text-[#E2B86B] font-semibold' : 'text-zinc-300'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          {/* Mobile Language Switcher */}
          <div className="flex items-center gap-2 pt-2">
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => changeLanguage(lang.code)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold border ${
                  i18n.language === lang.code
                    ? 'bg-[#E2B86B] text-[#09090B] border-[#E2B86B]'
                    : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center bg-[#E2B86B] text-[#09090B] py-2.5 rounded-lg text-sm font-bold mt-4"
          >
            {t('nav.quote')}
          </Link>
        </div>
      )}
    </header>
  );
}
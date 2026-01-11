'use client';

import { useLanguage } from '../contexts/LanguageContext';

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'mn' : 'en');
  };

  return (
    <button
      onClick={toggleLanguage}
      className="w-10 h-10 rounded-full bg-[#0077BE] hover:bg-[#005a94] text-white font-semibold flex items-center justify-center transition-colors text-sm"
      title={language === 'en' ? 'Монгол хэл рүү шилжих' : 'Switch to English'}
    >
      {language === 'en' ? 'EN' : 'MN'}
    </button>
  );
}


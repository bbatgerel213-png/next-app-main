'use client';

import { useLanguage } from '../contexts/LanguageContext';

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const next = language === 'en' ? 'mn' : 'en';

  return (
    <button
      type="button"
      onClick={() => setLanguage(next)}
      className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-white/90 hover:bg-white/10 transition"
      aria-label={`Switch language to ${next.toUpperCase()}`}
    >
      {language.toUpperCase()}
    </button>
  );
}

'use client';

import Link from 'next/link';
import Navigation from './components/Navigation';
import { useLanguage } from './contexts/LanguageContext';

export default function Home() {
  const { t } = useLanguage();
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Video Background - black for now */}
      <div className="absolute inset-0 bg-black z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-50"
        >
          {/* Placeholder - you can add a video source later */}
        </video>
      </div>

      {/* Navigation */}
      <Navigation />

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6">
        <h1 className="text-5xl md:text-7xl font-bold text-center mb-6 bg-gradient-to-r from-white to-[#4da8d9] bg-clip-text text-transparent">
          {t('home.title')}
        </h1>
        
        <p className="text-white text-lg md:text-xl text-center max-w-2xl mb-8">
          {t('home.subtitle')}
        </p>

        <Link
          href="/free-trial"
          className="px-8 py-4 bg-gradient-to-r from-[#0077BE] to-[#4da8d9] text-white font-semibold rounded-lg hover:from-[#005a94] hover:to-[#0077BE] transition-all transform hover:scale-105 shadow-lg shadow-[#0077BE]/30"
        >
          {t('home.cta')}
        </Link>
      </div>
    </main>
  );
}

'use client';

import Link from 'next/link';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSelector from './LanguageSelector';

export default function Navigation() {
  const { t } = useLanguage();
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0f1a]/30 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-gray-100 hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 bg-[#0077BE] rounded flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
            </svg>
          </div>
          <span className="text-xl font-bold">Astro AI</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/image-to-video" className="text-gray-200 hover:text-[#4da8d9] transition-colors">
            {t('nav.imageToVideo')}
          </Link>
          <Link href="/text-to-video" className="text-gray-200 hover:text-[#4da8d9] transition-colors">
            {t('nav.textToVideo')}
          </Link>
          <Link href="/video-to-video" className="text-gray-200 hover:text-[#4da8d9] transition-colors">
            {t('nav.videoToVideo')}
          </Link>
          <Link href="/ai-effect" className="text-gray-200 hover:text-[#4da8d9] transition-colors">
            {t('nav.aiEffect')}
          </Link>
          <Link href="/my-assets" className="text-gray-200 hover:text-[#4da8d9] transition-colors">
            {t('nav.myAssets')}
          </Link>
          <Link href="/pricing" className="text-gray-200 hover:text-[#4da8d9] transition-colors">
            {t('nav.pricing')}
          </Link>
        </div>
          
        {/* Right side icons */}
        <div className="flex items-center gap-4">
          <button className="text-gray-200 hover:text-[#4da8d9] transition-colors hidden md:block">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
          <Link href="/free-trial" className="flex items-center gap-2 text-gray-200 hover:text-[#4da8d9] transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="hidden md:inline">{t('nav.freeTrialBadge')}</span>
          </Link>
          <LanguageSelector />
          <Link href="/my-account" className="w-10 h-10 bg-[#0077BE] rounded-full flex items-center justify-center text-white font-bold hover:bg-[#005a94] transition-colors">
            b
          </Link>
        </div>
      </div>
    </nav>
  );
}


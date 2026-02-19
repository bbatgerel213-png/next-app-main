'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSelector from './LanguageSelector';

const NAV_ITEMS = [
  { href: '/text-to-video', key: 'nav.textToVideo' },
  { href: '/image-to-video', key: 'nav.imageToVideo' },
  { href: '/text-to-image', key: 'nav.textToImage' },
  { href: '/video-to-video', key: 'nav.videoToVideo' },
  { href: '/ai-effect', key: 'nav.aiEffect' },
  { href: '/my-assets', key: 'nav.myAssets' },
] as const;

export default function Navigation() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  const linkClass = (active: boolean) =>
    [
      'rounded-lg px-3 py-2 text-sm transition',
      active
        ? 'bg-white/10 text-white'
        : 'text-white/70 hover:text-white hover:bg-white/5',
    ].join(' ');

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-white/10 bg-[#05070F]/80 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <Link href="/" className="flex shrink-0 items-center gap-2 font-semibold tracking-tight">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-violet-400/20 ring-1 ring-white/10">
                  ✦
                </span>
                <span className="text-white">Astro AI</span>
              </Link>

              <nav className="ml-6 hidden min-w-0 items-center gap-1 lg:flex">
                {NAV_ITEMS.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link key={item.href} href={item.href} className={linkClass(active)}>
                      {t(item.key)}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80 sm:inline-flex">
                {t('nav.freeTrialBadge')}
              </span>

              <LanguageSelector />

              <Link
                href="/pricing"
                className="hidden items-center justify-center rounded-lg bg-white px-3 py-2 text-sm font-medium text-black hover:bg-white/90 transition sm:inline-flex"
              >
                {t('nav.pricing')}
              </Link>

              <button
                type="button"
                className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-white/90 hover:bg-white/10 transition lg:hidden"
                onClick={() => setOpen((v) => !v)}
                aria-label="Toggle menu"
                aria-expanded={open}
              >
                <span className="text-lg leading-none">{open ? '✕' : '☰'}</span>
              </button>
            </div>
          </div>
        </div>

        {open && (
          <div className="lg:hidden border-t border-white/10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3">
              <nav className="grid gap-1">
                {NAV_ITEMS.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={linkClass(active)}
                      onClick={() => setOpen(false)}
                    >
                      {t(item.key)}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
                  {t('nav.freeTrialBadge')}
                </span>

                <Link
                  href="/pricing"
                  className="rounded-lg bg-white px-3 py-2 text-sm font-medium text-black hover:bg-white/90 transition"
                  onClick={() => setOpen(false)}
                >
                  {t('nav.pricing')}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

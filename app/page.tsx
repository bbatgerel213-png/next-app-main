'use client';

import Link from 'next/link';
import Navigation from './components/Navigation';
import { useLanguage } from './contexts/LanguageContext';

export default function Home() {
  const { t } = useLanguage();

  const modes = [
    {
      href: '/text-to-video',
      title: t('nav.textToVideo'),
      desc: 'Turn a prompt into a short cinematic clip.',
      icon: '✍️',
    },
    {
      href: '/image-to-video',
      title: t('nav.imageToVideo'),
      desc: 'Animate a still image with natural motion.',
      icon: '🖼️',
    },
    {
      href: '/text-to-image',
      title: t('nav.textToImage'),
      desc: 'Generate keyframes, posters, and concepts.',
      icon: '🎨',
    },
    {
      href: '/video-to-video',
      title: t('nav.videoToVideo'),
      desc: 'Restyle or extend an existing clip.',
      icon: '🎬',
    },
    {
      href: '/ai-effect',
      title: t('nav.aiEffect'),
      desc: 'Apply effects for a new look instantly.',
      icon: '✨',
    },
    {
      href: '/my-assets',
      title: t('nav.myAssets'),
      desc: 'Keep every render organized in one place.',
      icon: '🗂️',
    },
  ];

  const faqs = [
    {
      q: 'What is Astro AI?',
      a: 'Astro AI is your all‑in‑one creative studio for generating videos and images from prompts and media.',
    },
    {
      q: 'Do I need editing skills?',
      a: 'No. Start with a simple prompt, pick settings, and generate. You can iterate quickly without a complex editor.',
    },
    {
      q: 'Can I use it on mobile?',
      a: 'Yes—this layout is built mobile‑first (no collapsing menus or overflowing panels).',
    },
  ];

  return (
    <div className="min-h-screen bg-[#05070F] text-white">
      {/* Background aurora */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute top-24 -left-24 h-[420px] w-[420px] rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute top-32 -right-24 h-[420px] w-[420px] rounded-full bg-violet-400/10 blur-3xl" />
      </div>

      <Navigation />

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-12 sm:pt-16 sm:pb-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {t('nav.freeTrialBadge')} • No credit card required
              </div>

              <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                {t('home.title')}
              </h1>

              <p className="mt-4 text-pretty whitespace-pre-line text-base text-white/70 sm:text-lg">
                {t('home.subtitle')}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/text-to-video"
                  className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-white/90 transition"
                >
                  {t('home.cta')}
                </Link>

                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center rounded-xl border border-white/12 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
                >
                  See pricing
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-sm text-white/60">Modes</div>
                  <div className="mt-1 text-xl font-semibold">5+</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-sm text-white/60">UI Languages</div>
                  <div className="mt-1 text-xl font-semibold">EN / MN</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-sm text-white/60">Workflow</div>
                  <div className="mt-1 text-xl font-semibold">Prompt → Render</div>
                </div>
              </div>
            </div>

            {/* Demo card */}
            <div className="min-w-0">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 sm:p-5 backdrop-blur">
                <div className="aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/0">
                  <div className="flex h-full w-full items-center justify-center text-white/60">
                    <span className="text-sm">Demo preview (drop a video later)</span>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-white/10 bg-[#05070F]/60 p-4">
                  <div className="text-xs font-medium text-white/60">Try a prompt</div>
                  <div className="mt-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80">
                    “A neon-lit city street at night, cinematic camera move, rain reflections…”
                  </div>

                  <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                    <Link
                      href="/text-to-video"
                      className="inline-flex flex-1 items-center justify-center rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-black hover:bg-white/90 transition"
                    >
                      Generate
                    </Link>
                    <Link
                      href="/image-to-video"
                      className="inline-flex flex-1 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition"
                    >
                      Animate an image
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Modes */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Everything you need to create</h2>
              <p className="mt-2 text-white/60">Pick a mode and start generating in seconds.</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modes.map((m) => (
              <Link
                key={m.href}
                href={m.href}
                className="group rounded-3xl border border-white/10 bg-white/5 p-5 hover:bg-white/7 transition"
              >
                <div className="flex items-start gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10 text-xl">
                    {m.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold">{m.title}</h3>
                      <span className="text-white/30 transition group-hover:translate-x-0.5">→</span>
                    </div>
                    <p className="mt-1 text-sm text-white/60">{m.desc}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="border-t border-white/10 bg-white/[0.02]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
            <h2 className="text-2xl font-semibold tracking-tight">How it works</h2>
            <div className="mt-6 grid gap-4 lg:grid-cols-3">
              {[
                { n: '01', t: 'Choose a mode', d: 'Text→Video, Image→Video, Video→Video and more.' },
                { n: '02', t: 'Describe your idea', d: 'Prompt, upload an image, or drop a clip.' },
                { n: '03', t: 'Generate & iterate', d: 'Adjust settings and refine until it’s perfect.' },
              ].map((s) => (
                <div key={s.n} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <div className="text-xs font-semibold text-white/50">{s.n}</div>
                  <div className="mt-2 text-lg font-semibold">{s.t}</div>
                  <p className="mt-2 text-sm text-white/60">{s.d}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 to-violet-400/10 p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-xl font-semibold">Start creating with Astro AI</div>
                  <p className="mt-1 text-white/60">Fast workflow. Clean UI. Built for every screen size.</p>
                </div>
                <Link
                  href="/text-to-video"
                  className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-white/90 transition"
                >
                  {t('home.cta')}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl font-semibold tracking-tight">FAQ</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="text-base font-semibold">{f.q}</div>
                <p className="mt-2 text-sm text-white/60">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 text-sm text-white/60">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>© {new Date().getFullYear()} Astro AI</div>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              <Link href="/pricing" className="hover:text-white transition">
                Pricing
              </Link>
              <Link href="/my-assets" className="hover:text-white transition">
                My Assets
              </Link>
              <Link href="/text-to-video" className="hover:text-white transition">
                Start creating
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

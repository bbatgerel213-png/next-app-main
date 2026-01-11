'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../contexts/LanguageContext';

export default function PricingPage() {
  const { t } = useLanguage();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: '/month',
      credits: 10,
      features: [
        '10 credits per month',
        'Basic video generation',
        '720P resolution',
        'Standard support',
      ],
      popular: false,
    },
    {
      id: 'starter',
      name: 'Starter',
      price: '$9.99',
      period: '/month',
      credits: 100,
      features: [
        '100 credits per month',
        'All video generation models',
        '1080P resolution',
        'Priority support',
        'Commercial license',
      ],
      popular: true,
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$29.99',
      period: '/month',
      credits: 500,
      features: [
        '500 credits per month',
        'All features unlocked',
        '4K resolution',
        'Priority support',
        'Commercial license',
        'API access',
        'Custom models',
      ],
      popular: false,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      credits: 'Unlimited',
      features: [
        'Unlimited credits',
        'All features unlocked',
        '4K resolution',
        'Dedicated support',
        'Commercial license',
        'API access',
        'Custom models',
        'Custom integrations',
        'SLA guarantee',
      ],
      popular: false,
    },
  ];

  const creditPackages = [
    { credits: 50, price: 4.99, bonus: 0 },
    { credits: 100, price: 8.99, bonus: 10, popular: true },
    { credits: 250, price: 19.99, bonus: 50 },
    { credits: 500, price: 34.99, bonus: 150 },
    { credits: 1000, price: 59.99, bonus: 400 },
  ];

  return (
    <main className="relative min-h-screen bg-black text-white flex">
      {/* Left Vertical Menu Sidebar */}
      <aside className="w-20 bg-black border-r border-[#2a2a2a] h-screen flex flex-col items-center py-4">
        {/* Top Section - Back button and logo */}
        <div className="mb-6 space-y-3">
          <button className="w-10 h-10 bg-[#2a2a2a] rounded-lg flex items-center justify-center text-white hover:bg-[#3a3a3a] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 via-orange-500 to-pink-500 rounded-lg"></div>
          <div className="w-8 h-4 bg-white/10 rounded"></div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 flex flex-col gap-3">
          <Link
            href="/image-to-video"
            className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors group"
          >
            <svg className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs text-gray-400 group-hover:text-white transition-colors text-center">{t('nav.imageToVideo')}</span>
          </Link>

          <Link
            href="/text-to-video"
            className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors group"
          >
            <svg className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
            </svg>
            <span className="text-xs text-gray-400 group-hover:text-white transition-colors text-center">{t('nav.textToVideo')}</span>
          </Link>

          <Link
            href="/text-to-image"
            className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors group"
          >
            <svg className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs text-gray-400 group-hover:text-white transition-colors text-center">{t('nav.textToImage')}</span>
          </Link>

          <Link
            href="/video-to-video"
            className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors group"
          >
            <svg className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            <span className="text-xs text-gray-400 group-hover:text-white transition-colors text-center">{t('nav.videoToVideo')}</span>
          </Link>

          <Link
            href="/my-assets"
            className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors group"
          >
            <svg className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
            <span className="text-xs text-gray-400 group-hover:text-white transition-colors text-center">{t('nav.myAssets')}</span>
          </Link>

          <Link
            href="/pricing"
            className="flex flex-col items-center gap-1 p-2 rounded-lg bg-[#1a1a1a] group"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-xs text-white text-center">{t('nav.pricing')}</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col bg-black overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-[#2a2a2a]">
          <h1 className="text-2xl font-bold text-white mb-2">Pricing</h1>
          <p className="text-gray-400 text-sm">Choose the perfect plan for your video creation needs</p>
        </div>

        {/* Pricing Plans */}
        <div className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Subscription Plans */}
            <div className="mb-12">
              <h2 className="text-xl font-bold text-white mb-6">Subscription Plans</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`relative bg-[#1a1a1a] border rounded-lg p-6 transition-all hover:border-[#0077BE] ${
                      plan.popular
                        ? 'border-[#0077BE] border-2 shadow-lg shadow-[#0077BE]/20'
                        : 'border-[#2a2a2a]'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0077BE] text-white text-xs font-semibold px-3 py-1 rounded-full">
                        Most Popular
                      </div>
                    )}
                    
                    <div className="mb-4">
                      <h3 className="text-lg font-bold text-white mb-2">{plan.name}</h3>
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-white">{plan.price}</span>
                        {plan.period && <span className="text-gray-400 text-sm">{plan.period}</span>}
                      </div>
                      <p className="text-sm text-gray-400 mt-2">
                        {typeof plan.credits === 'number' ? `${plan.credits} credits` : plan.credits}
                      </p>
                    </div>

                    <ul className="space-y-2 mb-6">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-300">
                          <svg className="w-4 h-4 text-[#0077BE] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => setSelectedPlan(plan.id)}
                      className={`w-full py-2.5 rounded-lg font-medium transition-colors ${
                        plan.popular
                          ? 'bg-[#0077BE] hover:bg-[#005a94] text-white'
                          : 'bg-[#2a2a2a] hover:bg-[#3a3a3a] text-white'
                      }`}
                    >
                      {plan.id === 'enterprise' ? 'Contact Sales' : 'Get Started'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Credit Packages */}
            <div>
              <h2 className="text-xl font-bold text-white mb-6">Credit Packages</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {creditPackages.map((pkg) => (
                  <div
                    key={pkg.credits}
                    className={`relative bg-[#1a1a1a] border rounded-lg p-4 transition-all hover:border-[#0077BE] ${
                      pkg.popular
                        ? 'border-[#0077BE] border-2'
                        : 'border-[#2a2a2a]'
                    }`}
                  >
                    {pkg.popular && (
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-yellow-500 text-black text-xs font-semibold px-2 py-0.5 rounded-full">
                        Best Value
                      </div>
                    )}
                    
                    <div className="text-center mb-4">
                      <div className="text-2xl font-bold text-white mb-1">{pkg.credits}</div>
                      <div className="text-sm text-gray-400">Credits</div>
                      {pkg.bonus > 0 && (
                        <div className="text-xs text-green-400 mt-1">+{pkg.bonus} bonus</div>
                      )}
                      <div className="text-lg font-bold text-white mt-3">${pkg.price}</div>
                    </div>

                    <button className="w-full bg-[#2a2a2a] hover:bg-[#3a3a3a] text-white py-2 rounded-lg font-medium transition-colors text-sm">
                      Buy Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

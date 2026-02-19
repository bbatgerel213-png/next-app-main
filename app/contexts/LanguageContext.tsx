'use client';

import React, { createContext, useContext, useMemo, useState, ReactNode } from 'react';

type Language = 'en' | 'mn';

type Vars = Record<string, string | number>;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, vars?: Vars) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    // NAV
    'nav.imageToVideo': 'Image to Video',
    'nav.textToVideo': 'Text to Video',
    'nav.textToImage': 'Text to Image',
    'nav.videoToVideo': 'Video to Video',
    'nav.aiEffect': 'AI Effect',
    'nav.myAssets': 'My Assets',
    'nav.pricing': 'Pricing',
    'nav.freeTrial': 'Free Trial',
    'nav.myAccount': 'My Account',
    'nav.freeTrialBadge': '{{count}} | Free Trial',

    // HOME
    'home.title': 'Free AI Video Generator: Create Amazing Videos with AI',
    'home.subtitle':
      'Turn your text, images, or video prompts into high-quality videos with simple prompts. No technical skills required.',
    'home.cta': 'Try Astro AI',

    // COMMON UI
    'common.model': 'Model',
    'common.audio': 'Audio',
    'common.new': 'New',
    'common.multiShot': 'Multi-Shot',
    'common.duration': 'Duration',
    'common.resolution': 'Resolution',
    'common.previewMode': 'Preview Mode',
    'common.aspectRatio': 'Aspect Ratio',
    'common.viewAll': 'View all',
    'common.style': 'Style',
    'common.prompt': 'Prompt',
    'common.aiPrompt': 'AI Prompt',
    'common.selectAsset': 'Select asset',
    'common.create': 'Create',
    'common.createWithCredits': 'Create {{count}}',
    'common.sampleVideo': 'Sample Video',
    'common.noImageUploaded': 'No image uploaded',
    'common.noVideoUploaded': 'No video uploaded',
    'common.imageNotFound': 'Image Not Found',
    'common.videoNotFound': 'Video Not Found',
    'common.startFirstImage': 'Start creating your first image',
    'common.startFirstVideo': 'Start creating your first video',
    'common.freeTrialLeft': '{{count}} Free Trial Left',
    'common.download': 'Download',
    'common.share': 'Share',
    'common.buyNow': 'Buy Now',
    'common.mostPopular': 'Most Popular',
    'common.bestValue': 'Best Value',
    'common.getStarted': 'Get Started',
    'common.contactSales': 'Contact Sales',
    'common.creditsLabel': 'Credits',
    'common.creditsCount': '{{count}} credits',
    'common.bonusPlus': '+{{count}} bonus',

    // TEXT → VIDEO
    'textToVideo.promptPlaceholder': 'Describe the content you want to create',
    'textToVideo.durationPlaceholder': '5s',

    // IMAGE → VIDEO
    'imageToVideo.title': 'Image to Video AI',
    'imageToVideo.tab.startImage': 'Start Image',
    'imageToVideo.tab.betweenImages': 'Between Images',
    'imageToVideo.tab.referenceImages': 'Reference Images',
    'imageToVideo.uploadHint': 'Click or drop an image to upload',
    'imageToVideo.describeLabel': 'Describe the video content generated from this image',
    'imageToVideo.enterDescription': 'Enter description...',
    'imageToVideo.enterAiPrompt': 'Enter AI prompt...',

    // VIDEO → VIDEO
    'videoToVideo.title': 'Video to Video',
    'videoToVideo.tab.restyle': 'Restyle Video',
    'videoToVideo.tab.extend': 'Extend Video',
    'videoToVideo.uploadHint': 'Upload the MP4 or MOV format',
    'videoToVideo.uploadLimit': '(<30 seconds, <50M)',

    // TEXT → IMAGE
    'textToImage.tab.parameter': 'Parameter',
    'textToImage.tab.creativeCompanion': 'Creative Companion',
    'textToImage.createCount': 'Create Count',
    'textToImage.content.video': 'Video',
    'textToImage.content.image': 'Image',
    'textToImage.promptPlaceholder':
      'Describe the image you want to create, e.g. a perfume product poster, premium look',

    // MY ASSETS
    'myAssets.title': 'My Assets',
    'myAssets.searchPlaceholder': 'Search assets...',
    'myAssets.filter.all': 'All',
    'myAssets.filter.videos': 'Videos',
    'myAssets.filter.images': 'Images',
    'myAssets.filter.templates': 'Templates',
    'myAssets.noneTitle': 'No assets found',
    'myAssets.noneSubtitle': 'Try adjusting your filters or search query',
    'myAssets.type.video': 'video',
    'myAssets.type.image': 'image',
    'myAssets.type.template': 'template',

    // PRICING
    'pricing.title': 'Pricing',
    'pricing.subtitle': 'Choose the perfect plan for your video creation needs',
    'pricing.subscriptionPlans': 'Subscription Plans',
    'pricing.creditPackages': 'Credit Packages',
    'pricing.perMonth': '/month',
    'pricing.priceCustom': 'Custom',
    'pricing.unlimited': 'Unlimited',
    'pricing.plan.free': 'Free',
    'pricing.plan.starter': 'Starter',
    'pricing.plan.pro': 'Pro',
    'pricing.plan.enterprise': 'Enterprise',
    'pricing.features.creditsPerMonth': '{{count}} credits per month',
    'pricing.features.basicVideo': 'Basic video generation',
    'pricing.features.allModels': 'All video generation models',
    'pricing.features.allUnlocked': 'All features unlocked',
    'pricing.features.res720': '720P resolution',
    'pricing.features.res1080': '1080P resolution',
    'pricing.features.res4k': '4K resolution',
    'pricing.features.standardSupport': 'Standard support',
    'pricing.features.prioritySupport': 'Priority support',
    'pricing.features.dedicatedSupport': 'Dedicated support',
    'pricing.features.commercial': 'Commercial license',
    'pricing.features.api': 'API access',
    'pricing.features.customModels': 'Custom models',
    'pricing.features.customIntegrations': 'Custom integrations',
    'pricing.features.sla': 'SLA guarantee',

    // SIMPLE PAGES
    'aiEffect.title': 'AI Effect',
    'aiEffect.subtitle': 'Apply stunning AI effects to your videos.',
    'freeTrial.title': 'Free Trial',
    'freeTrial.subtitle': 'Start your free trial and create amazing videos today!',
    'myAccount.title': 'My Account',
    'myAccount.subtitle': 'Manage your account settings and preferences.',
  },

  mn: {
    // NAV
    'nav.imageToVideo': 'Зургаас видео',
    'nav.textToVideo': 'Текстээс видео',
    'nav.textToImage': 'Текстээс зураг',
    'nav.videoToVideo': 'Видеогоос видео',
    'nav.aiEffect': 'AI эффект',
    'nav.myAssets': 'Миний бүтээлүүд',
    'nav.pricing': 'Үнэ',
    'nav.freeTrial': 'Үнэгүй туршилт',
    'nav.myAccount': 'Миний бүртгэл',
    'nav.freeTrialBadge': '{{count}} | Үнэгүй туршилт',

    // HOME
    'home.title': 'Үнэгүй AI видео үүсгэгч — AI ашиглан гайхалтай видео бүтээгээрэй',
    'home.subtitle':
      'Текст, зураг эсвэл видео “prompt”-оо хэдхэн өгүүлбэрээр бичээд өндөр чанартай видео болгоорой. Техникийн мэдлэг шаардлагагүй.',
    'home.cta': 'Astro AI-г туршиж үзэх',

    // COMMON UI
    'common.model': 'Загвар',
    'common.audio': 'Дуу (аудио)',
    'common.new': 'Шинэ',
    'common.multiShot': 'Олон кадр',
    'common.duration': 'Үргэлжлэх хугацаа',
    'common.resolution': 'Нягтрал',
    'common.previewMode': 'Урьдчилан харах горим',
    'common.aspectRatio': 'Харьцаа',
    'common.viewAll': 'Бүгдийг харах',
    'common.style': 'Хэв маяг',
    'common.prompt': 'Заавар',
    'common.aiPrompt': 'AI заавар',
    'common.selectAsset': 'Файл сонгох',
    'common.create': 'Үүсгэх',
    'common.createWithCredits': 'Үүсгэх {{count}}',
    'common.sampleVideo': 'Жишээ видео',
    'common.noImageUploaded': 'Зураг оруулаагүй байна',
    'common.noVideoUploaded': 'Видео оруулаагүй байна',
    'common.imageNotFound': 'Зураг олдсонгүй',
    'common.videoNotFound': 'Видео олдсонгүй',
    'common.startFirstImage': 'Анхны зургаа үүсгэж эхлээрэй',
    'common.startFirstVideo': 'Анхны видеогоо үүсгэж эхлээрэй',
    'common.freeTrialLeft': 'Үнэгүй туршилт {{count}} үлдлээ',
    'common.download': 'Татах',
    'common.share': 'Хуваалцах',
    'common.buyNow': 'Худалдаж авах',
    'common.mostPopular': 'Хамгийн түгээмэл',
    'common.bestValue': 'Хамгийн ашигтай',
    'common.getStarted': 'Эхлэх',
    'common.contactSales': 'Борлуулалттай холбогдох',
    'common.creditsLabel': 'Кредит',
    'common.creditsCount': '{{count}} кредит',
    'common.bonusPlus': '+{{count}} бонус',

    // TEXT → VIDEO
    'textToVideo.promptPlaceholder': 'Үүсгэх видеогоо тайлбарлаарай',
    'textToVideo.durationPlaceholder': '5с',

    // IMAGE → VIDEO
    'imageToVideo.title': 'Зургаас видео (AI)',
    'imageToVideo.tab.startImage': 'Эхлэх зураг',
    'imageToVideo.tab.betweenImages': 'Зургийн хооронд',
    'imageToVideo.tab.referenceImages': 'Лавлагаа зураг',
    'imageToVideo.uploadHint': 'Зураг сонгох эсвэл чирж оруулна уу',
    'imageToVideo.describeLabel': 'Энэ зургаас үүсэх видеоны агуулгыг тайлбарлаарай',
    'imageToVideo.enterDescription': 'Тайлбар бичнэ үү…',
    'imageToVideo.enterAiPrompt': 'AI заавар оруулна уу…',

    // VIDEO → VIDEO
    'videoToVideo.title': 'Видеогоос видео',
    'videoToVideo.tab.restyle': 'Хэв маяг өөрчлөх',
    'videoToVideo.tab.extend': 'Видеог уртасгах',
    'videoToVideo.uploadHint': 'MP4 эсвэл MOV форматаар оруулна уу',
    'videoToVideo.uploadLimit': '(30 секундээс бага, 50МБ-аас бага)',

    // TEXT → IMAGE
    'textToImage.tab.parameter': 'Тохиргоо',
    'textToImage.tab.creativeCompanion': 'Бүтээлч туслах',
    'textToImage.createCount': 'Үүсгэх тоо',
    'textToImage.content.video': 'Видео',
    'textToImage.content.image': 'Зураг',
    'textToImage.promptPlaceholder':
      'Үүсгэх зурагаа тайлбарлаарай. Ж: сүрчигний постер, премиум хэв маяг',

    // MY ASSETS
    'myAssets.title': 'Миний бүтээлүүд',
    'myAssets.searchPlaceholder': 'Файл хайх…',
    'myAssets.filter.all': 'Бүгд',
    'myAssets.filter.videos': 'Видео',
    'myAssets.filter.images': 'Зураг',
    'myAssets.filter.templates': 'Загвар',
    'myAssets.noneTitle': 'Файл олдсонгүй',
    'myAssets.noneSubtitle': 'Шүүлтүүр эсвэл хайлтаа өөрчилж үзээрэй',
    'myAssets.type.video': 'видео',
    'myAssets.type.image': 'зураг',
    'myAssets.type.template': 'загвар',

    // PRICING
    'pricing.title': 'Үнийн багцууд',
    'pricing.subtitle': 'Видео бүтээлдээ тохирох багцыг сонгоорой',
    'pricing.subscriptionPlans': 'Сарын эрхийн багцууд',
    'pricing.creditPackages': 'Кредитийн багцууд',
    'pricing.perMonth': '/сар',
    'pricing.priceCustom': 'Тохиролцоно',
    'pricing.unlimited': 'Хязгааргүй',
    'pricing.plan.free': 'Үнэгүй',
    'pricing.plan.starter': 'Эхлэл',
    'pricing.plan.pro': 'Мэргэжлийн',
    'pricing.plan.enterprise': 'Байгууллага',
    'pricing.features.creditsPerMonth': 'Сард {{count}} кредит',
    'pricing.features.basicVideo': 'Энгийн видео үүсгэлт',
    'pricing.features.allModels': 'Бүх видео үүсгэх загварууд',
    'pricing.features.allUnlocked': 'Бүх боломж нээгдэнэ',
    'pricing.features.res720': '720P нягтрал',
    'pricing.features.res1080': '1080P нягтрал',
    'pricing.features.res4k': '4K нягтрал',
    'pricing.features.standardSupport': 'Стандарт тусламж',
    'pricing.features.prioritySupport': 'Давуу эрхтэй тусламж',
    'pricing.features.dedicatedSupport': 'Тусгайлсан тусламж',
    'pricing.features.commercial': 'Арилжааны лиценз',
    'pricing.features.api': 'API ашиглалт',
    'pricing.features.customModels': 'Тусгай загварууд',
    'pricing.features.customIntegrations': 'Тусгай холболтууд',
    'pricing.features.sla': 'SLA баталгаа',

    // SIMPLE PAGES
    'aiEffect.title': 'AI эффект',
    'aiEffect.subtitle': 'Видеондоо гайхалтай AI эффект нэмээрэй.',
    'freeTrial.title': 'Үнэгүй туршилт',
    'freeTrial.subtitle': 'Өнөөдөр үнэгүй туршилтаа эхлүүлээд гайхалтай видео бүтээгээрэй!',
    'myAccount.title': 'Миний бүртгэл',
    'myAccount.subtitle': 'Бүртгэлийн тохиргоо, сонголтоо удирдах.',
  },
};

function interpolate(template: string, vars?: Vars) {
  if (!vars) return template;
  return template.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k) => String(vars[k] ?? `{{${k}}}`));
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = useMemo(() => {
    return (key: string, vars?: Vars) => {
      const value =
        translations[language]?.[key] ??
        translations.en?.[key] ?? // fallback to EN if MN missing
        key;
      return interpolate(value, vars);
    };
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
}

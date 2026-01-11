'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'mn';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const translations: Record<Language, Record<string, string>> = {
    en: {
      // Navigation
      'nav.imageToVideo': 'Image to Video',
      'nav.textToVideo': 'Text to Video',
      'nav.textToImage': 'Text to Image',
      'nav.videoToVideo': 'Video to Video',
      'nav.aiEffect': 'AI Effect',
      'nav.myAssets': 'My Assets',
      'nav.pricing': 'Pricing',
      'nav.freeTrial': 'Free Trial',
      'nav.myAccount': 'My Account',
      'nav.freeTrialBadge': '10 | Free Trial',
      'nav.freeTrialBadgeZero': '0 | Free Trial',
      
      // Home Page
      'home.title': 'Free AI Video Generator: Create Amazing Videos with AI',
      'home.subtitle': 'Turn your text, images, or video prompts into high-quality videos in simple prompts. No technical skills required.',
      'home.cta': 'Try Astro AI',
      
      // Text to Video Page
      'textToVideo.title': 'Text to Video AI',
      'textToVideo.description': 'Please describe the video content. Master model supports audio generation, you can add sounds or dialogue to your prompt',
      'textToVideo.placeholder': 'Describe your video...',
      'textToVideo.create': 'Create',
      'textToVideo.createWithAgent': 'Create with Agent',
      'textToVideo.explore': 'Explore',
      'textToVideo.myAssets': 'My Assets',
      'textToVideo.creationTools': 'CREATION TOOLS',
      'textToVideo.imageToVideo': 'Image to Video',
      'textToVideo.textToVideo': 'Text to Video',
      'textToVideo.audio': 'Audio',
      'textToVideo.aiImage': 'AI Image',
      'textToVideo.aiAvatar': 'AI Avatar',
      'textToVideo.aiVideoEditor': 'AI Video Editor',
      'textToVideo.aiMusic': 'AI Music',
      'textToVideo.textToSpeech': 'Text To Speech',
      'textToVideo.more': 'More',
      'textToVideo.workflows': 'WORKFLOWS',
      'textToVideo.adAi': 'AD AI Ad',
      'textToVideo.videoCloneAi': 'Video Clone AI',
      'textToVideo.beta': 'Beta',
      'textToVideo.limitedTime': 'Limited Time',
      'textToVideo.historySection': 'History section - implement as needed',
      'textToVideo.pricing': 'PRICING',
      'textToVideo.credits': 'Credits',
      'textToVideo.buyCredits': 'Buy Credits',
    },
    mn: {
      // Navigation
      'nav.imageToVideo': 'Зураг-Видео',
      'nav.textToVideo': 'Текст-Видео',
      'nav.textToImage': 'Текст-Зураг',
      'nav.videoToVideo': 'Видео-Видео',
      'nav.aiEffect': 'AI Эффект',
      'nav.myAssets': 'Миний Хөрөнгө',
      'nav.pricing': 'Үнэ',
      'nav.freeTrial': 'Үнэгүй Туршилт',
      'nav.myAccount': 'Миний Данс',
      'nav.freeTrialBadge': '10 | Үнэгүй Туршилт',
      'nav.freeTrialBadgeZero': '0 | Үнэгүй Туршилт',
      
      // Home Page
      'home.title': 'Үнэгүй AI Видео Үүсгэгч: AI-аар Гайхалтай Видео Үүсгэх',
      'home.subtitle': 'Таны текст, зураг эсвэл видеоны удирдамжийг энгийн удирдамжаар өндөр чанартай видеонд хувирга. Техникийн ур чадвар шаардлагагүй.',
      'home.cta': 'Astro AI Туршиж Үзэх',
      
      // Text to Video Page
      'textToVideo.title': 'Текст-Видео AI',
      'textToVideo.description': 'Видеоны агуулгыг тайлбарлана уу. Мастер загвар аудио үүсгэх боломжтой, та удирдамжид дуу эсвэл яриа нэмж болно',
      'textToVideo.placeholder': 'Видеогоо тайлбарлана уу...',
      'textToVideo.create': 'Үүсгэх',
      'textToVideo.createWithAgent': 'Агентаар Үүсгэх',
      'textToVideo.explore': 'Судлах',
      'textToVideo.myAssets': 'Миний Хөрөнгө',
      'textToVideo.creationTools': 'ҮҮСГЭЛТИЙН БАГАЖУУД',
      'textToVideo.imageToVideo': 'Зураг-Видео',
      'textToVideo.textToVideo': 'Текст-Видео',
      'textToVideo.audio': 'Дуу',
      'textToVideo.aiImage': 'AI Зураг',
      'textToVideo.aiAvatar': 'AI Аватар',
      'textToVideo.aiVideoEditor': 'AI Видео Засварлагч',
      'textToVideo.aiMusic': 'AI Хөгжим',
      'textToVideo.textToSpeech': 'Текст-Хэл',
      'textToVideo.more': 'Бусад',
      'textToVideo.workflows': 'АЖЛЫН УРСГАЛУУД',
      'textToVideo.adAi': 'Зар AI',
      'textToVideo.videoCloneAi': 'Видео Клон AI',
      'textToVideo.beta': 'Бета',
      'textToVideo.limitedTime': 'Хязгаарлагдсан Цаг',
      'textToVideo.historySection': 'Түүх хэсэг - шаардлагатай бол хэрэгжүүлнэ',
      'textToVideo.pricing': 'ҮНЭ',
      'textToVideo.credits': 'Кредит',
      'textToVideo.buyCredits': 'Кредит Авах',
    },
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}


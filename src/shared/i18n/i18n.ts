import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import enTranslations from './locales/en.json'
import zhTranslations from './locales/zh.json'

// 默认语言
export const DEFAULT_LANGUAGE = 'zh-CN'

export type Language = 'en-US' | 'zh-CN'

// 语言显示名称
export const LANGUAGE_NAMES: Record<Language, string> = {
  'zh-CN': '中文',
  'en-US': 'English',
}

// 支持的语言列表
export const SUPPORTED_LANGUAGES: Language[] = ['zh-CN', 'en-US']

// 初始化 i18next
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      'en-US': {
        translation: enTranslations,
      },
      'zh-CN': {
        translation: zhTranslations,
      },
    },
    lng: DEFAULT_LANGUAGE,
    fallbackLng: 'en-US',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  })

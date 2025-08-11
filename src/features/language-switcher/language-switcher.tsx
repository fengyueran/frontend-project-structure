import { useTranslation } from 'react-i18next'
import styles from './language-switcher.module.css'

import { SUPPORTED_LANGUAGES, LANGUAGE_NAMES } from '@/shared/i18n'
import type { Language } from '@/shared/i18n'

export function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const language = i18n.language as Language

  const toggleLanguage = () => {
    const currentIndex = SUPPORTED_LANGUAGES.indexOf(language)
    const nextIndex = (currentIndex + 1) % SUPPORTED_LANGUAGES.length
    i18n.changeLanguage(SUPPORTED_LANGUAGES[nextIndex])
  }

  const getLanguageName = (lang: Language) => {
    return LANGUAGE_NAMES[lang] || lang
  }

  return (
    <button
      className={styles.languageSwitcher}
      onClick={toggleLanguage}
      title={`切换到 ${getLanguageName(language === 'zh-CN' ? 'en-US' : 'zh-CN')}`}
    >
      {language === 'zh-CN' ? 'EN' : '中'}
    </button>
  )
}

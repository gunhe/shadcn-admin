import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import en_US from './lang/en_US'
import zh_CN from './lang/zh_CN'

export enum LocalEnum {
  en_US = 'en_US',
  zh_CN = 'zh_CN',
}

const storedLng =
  typeof window !== 'undefined' ? localStorage.getItem('i18nextLng') : null
const defaultLng = storedLng || LocalEnum.zh_CN

if (typeof document !== 'undefined') {
  document.documentElement.lang = defaultLng
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: import.meta.env.DEV,
    lng: defaultLng,
    fallbackLng: LocalEnum.en_US,
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
    resources: {
      en_US,
      zh_CN,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  })

export const { t } = i18n
export default i18n

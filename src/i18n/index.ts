import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
// import LanguageDetector from 'i18next-browser-languagedetector';
// Nếu muốn load từ file JSON trong code thay vì backend thì có thể import trực tiếp
import enHome from './locales/en/home.json';
import enSettingsModal from './locales/en/settings-modal.json';
import enMainLayout from './locales/en/main-layout.json';
import enInfoModal from './locales/en/info-modal.json';
import enAboutMe from './locales/en/about-me.json';

import viHome from './locales/vi/home.json';
import viSettingsModal from './locales/vi/settings-modal.json';
import viMainLayout from './locales/vi/main-layout.json';
import viInfoModal from './locales/vi/info-modal.json';
import viAboutMe from './locales/vi/about-me.json';

import jaHome from './locales/ja/home.json';
import jaSettingsModal from './locales/ja/settings-modal.json';
import jaMainLayout from './locales/ja/main-layout.json';
import jaInfoModal from './locales/ja/info-modal.json';
import jaAboutMe from './locales/ja/about-me.json';

i18n
  // .use(LanguageDetector) // tự detect ngôn ngữ trình duyệt
  .use(initReactI18next)
  .init({
    // fallbackLng: 'en', // ngôn ngữ mặc định
    // debug: true,
    interpolation: {
      escapeValue: false, // react đã chống XSS rồi
    },
    // ns: ['home', 'setting-modal', 'main-layout'],
    resources: {
      en: {
        home: enHome,
        'setting-modal': enSettingsModal,
        'main-layout': enMainLayout,
        'info-modal': enInfoModal,
        'about-me': enAboutMe,
      },
      vi: {
        home: viHome,
        'setting-modal': viSettingsModal,
        'main-layout': viMainLayout,
        'info-modal': viInfoModal,
        'about-me': viAboutMe,
      },
      ja: {
        home: jaHome,
        'setting-modal': jaSettingsModal,
        'main-layout': jaMainLayout,
        'info-modal': jaInfoModal,
        'about-me': jaAboutMe,
      },
    },
  });

export default i18n;

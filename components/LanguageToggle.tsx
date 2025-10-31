import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

const LanguageToggle: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="absolute top-6 right-6 bg-black bg-opacity-50 text-white px-4 py-2 rounded-lg backdrop-blur-sm border border-yellow-300/30 hover:bg-yellow-300/20 transition-colors z-20"
      aria-label={`Switch to ${language === 'en' ? 'Kannada' : 'English'}`}
    >
      {translations[language].languageButton}
    </button>
  );
};

export default LanguageToggle;

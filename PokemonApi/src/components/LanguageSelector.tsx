import React from 'react';
import { useLocale } from '../context/LocaleContext';

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage } = useLocale();

  return (
    <select value={language} onChange={(e) => setLanguage(e.target.value)}>
      <option value="fr">Français</option>
      <option value="en">English</option>
      <option value="ja">日本語</option>
      <option value="it">Italiano</option>
      <option value="es">Español</option>
      <option value="de">Deutsch</option>
      <option value="ko">한국어</option>
    </select>
  );
};

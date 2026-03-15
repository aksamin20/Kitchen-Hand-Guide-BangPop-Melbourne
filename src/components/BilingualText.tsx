import React from 'react';
import { useSettings } from '../context/SettingsContext';
import { BilingualText as BilingualTextType } from '../data/content';

interface Props {
  text: BilingualTextType;
  className?: string;
  thaiClassName?: string;
  englishClassName?: string;
}

export const BilingualText: React.FC<Props> = ({ text, className = '', thaiClassName = '', englishClassName = '' }) => {
  const { language, viewMode } = useSettings();

  if (viewMode === 'dual') {
    return (
      <div className={`flex flex-col gap-1 ${className}`}>
        <span className={`text-gray-900 font-medium leading-snug ${thaiClassName}`}>{text.th}</span>
        <span className={`text-gray-600 text-sm leading-snug ${englishClassName}`}>{text.en}</span>
      </div>
    );
  }

  return (
    <span className={`text-gray-900 leading-snug ${className} ${language === 'th' ? thaiClassName : englishClassName}`}>
      {language === 'th' ? text.th : text.en}
    </span>
  );
};

import React from 'react';
import { AlertCircle, Clock, CheckCircle, PlayCircle, AlertTriangle, Coffee, Moon } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { PriorityType } from '../data/content';

interface Props {
  priority: PriorityType;
}

export const PriorityBadge: React.FC<Props> = ({ priority }) => {
  const { language } = useSettings();

  switch (priority) {
    case 'do-first':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium bg-rose-100 text-rose-700 border border-rose-200 shrink-0 print:border-gray-400 print:bg-transparent print:text-black">
          <PlayCircle className="w-3 h-3" />
          {language === 'th' ? 'ทำก่อน' : 'Do First'}
        </span>
      );
    case 'important':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium bg-amber-100 text-amber-700 border border-amber-200 shrink-0 print:border-gray-400 print:bg-transparent print:text-black">
          <AlertTriangle className="w-3 h-3" />
          {language === 'th' ? 'สำคัญ' : 'Important'}
        </span>
      );
    case 'if-free':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-700 border border-blue-200 shrink-0 print:border-gray-400 print:bg-transparent print:text-black">
          <Coffee className="w-3 h-3" />
          {language === 'th' ? 'ถ้าว่าง' : 'If Free'}
        </span>
      );
    case 'before-finish':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium bg-indigo-100 text-indigo-700 border border-indigo-200 shrink-0 print:border-gray-400 print:bg-transparent print:text-black">
          <Moon className="w-3 h-3" />
          {language === 'th' ? 'ก่อนกลับ' : 'Before Finish'}
        </span>
      );
    default:
      return null;
  }
};

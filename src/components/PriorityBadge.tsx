import React from 'react';
import { AlertCircle, Clock, CheckCircle } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

interface Props {
  priority: 'urgent' | 'routine' | 'closing';
}

export const PriorityBadge: React.FC<Props> = ({ priority }) => {
  const { language } = useSettings();

  if (priority === 'urgent') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium bg-red-100 text-red-700 border border-red-200 shrink-0">
        <AlertCircle className="w-3 h-3" />
        {language === 'th' ? 'ด่วน' : 'Urgent'}
      </span>
    );
  }

  if (priority === 'closing') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium bg-indigo-100 text-indigo-700 border border-indigo-200 shrink-0">
        <Clock className="w-3 h-3" />
        {language === 'th' ? 'ปิดร้าน' : 'Closing'}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium bg-emerald-100 text-emerald-700 border border-emerald-200 shrink-0">
      <CheckCircle className="w-3 h-3" />
      {language === 'th' ? 'ประจำ' : 'Routine'}
    </span>
  );
};

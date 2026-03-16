import React, { useState, useEffect } from 'react';
import { TaskItem } from '../data/content';
import { BilingualText } from './BilingualText';
import { PriorityBadge } from './PriorityBadge';
import { Check } from 'lucide-react';

interface Props {
  items: TaskItem[];
  sectionId: string;
}

export const Checklist: React.FC<Props> = ({ items, sectionId }) => {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const saved = localStorage.getItem(`checklist_${sectionId}`);
    if (saved) {
      try {
        setChecked(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse checklist state', e);
      }
    }
  }, [sectionId]);

  const toggle = (id: string) => {
    const newChecked = { ...checked, [id]: !checked[id] };
    setChecked(newChecked);
    localStorage.setItem(`checklist_${sectionId}`, JSON.stringify(newChecked));
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <ul className="space-y-3 print:space-y-1">
      {items.map((item) => {
        const isChecked = !!checked[item.id];
        return (
          <li 
            key={item.id} 
            className={`flex items-start gap-3 p-3 rounded-lg border transition-colors cursor-pointer print:p-1 print:border-none print:break-inside-avoid ${
              isChecked ? 'bg-gray-50 border-gray-200 opacity-70 print:opacity-100 print:bg-transparent' : 'bg-white border-gray-100 shadow-sm hover:border-gray-300 print:shadow-none'
            }`}
            onClick={() => toggle(item.id)}
          >
            <button 
              className={`mt-0.5 shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors print:border-gray-400 print:bg-transparent ${
                isChecked ? 'bg-emerald-500 border-emerald-500 text-white print:text-black' : 'border-gray-300 text-transparent hover:border-emerald-400'
              }`}
              aria-label="Toggle task"
            >
              <Check className={`w-4 h-4 ${isChecked ? 'block' : 'hidden print:hidden'}`} />
            </button>
            <div className="flex-1 min-w-0">
              <div className={`transition-all ${isChecked ? 'line-through text-gray-400 print:text-black print:no-underline' : 'print:text-black'}`}>
                <BilingualText text={item.text} className="print:text-sm" />
              </div>
            </div>
            {item.priority && (
              <div className={`shrink-0 ml-2 ${isChecked ? 'hidden print:block' : ''}`}>
                <PriorityBadge priority={item.priority} />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
};

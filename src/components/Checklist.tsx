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

  return (
    <ul className="space-y-3">
      {items.map((item) => {
        const isChecked = !!checked[item.id];
        return (
          <li 
            key={item.id} 
            className={`flex items-start gap-3 p-3 rounded-lg border transition-colors cursor-pointer ${
              isChecked ? 'bg-gray-50 border-gray-200 opacity-70' : 'bg-white border-gray-100 shadow-sm hover:border-gray-300'
            }`}
            onClick={() => toggle(item.id)}
          >
            <button 
              className={`mt-0.5 shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                isChecked ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-300 text-transparent hover:border-emerald-400'
              }`}
              aria-label="Toggle task"
            >
              <Check className="w-4 h-4" />
            </button>
            <div className="flex-1 min-w-0">
              <div className={`transition-all ${isChecked ? 'line-through text-gray-400' : ''}`}>
                <BilingualText text={item.text} />
              </div>
            </div>
            {item.priority && !isChecked && (
              <div className="shrink-0 ml-2">
                <PriorityBadge priority={item.priority} />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
};

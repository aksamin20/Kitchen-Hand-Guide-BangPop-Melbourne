import React, { useState } from 'react';
import { Section } from '../data/content';
import { BilingualText } from './BilingualText';
import { Checklist } from './Checklist';
import { ChevronDown, ChevronUp, ClipboardList, Star, ListOrdered, Sun, Moon, CheckSquare, AlertTriangle } from 'lucide-react';

interface Props {
  section: Section;
  defaultOpen?: boolean;
}

const iconMap: Record<string, React.ReactNode> = {
  'clipboard-list': <ClipboardList className="w-5 h-5" />,
  'star': <Star className="w-5 h-5" />,
  'list-ordered': <ListOrdered className="w-5 h-5" />,
  'sun': <Sun className="w-5 h-5" />,
  'moon': <Moon className="w-5 h-5" />,
  'check-square': <CheckSquare className="w-5 h-5" />,
  'alert-triangle': <AlertTriangle className="w-5 h-5" />
};

export const SectionCard: React.FC<Props> = ({ section, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div id={section.id} className="mb-6 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden scroll-mt-24">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-emerald-500"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3">
          {section.icon && iconMap[section.icon] && (
            <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg shrink-0">
              {iconMap[section.icon]}
            </div>
          )}
          <h2 className="text-xl font-semibold text-gray-900">
            <BilingualText text={section.title} className="text-xl" />
          </h2>
        </div>
        <div className="p-1 text-gray-400 shrink-0">
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>

      {isOpen && (
        <div className="p-5 pt-0 border-t border-gray-50 bg-gray-50/50">
          {section.intro && (
            <div className="mb-6 p-4 bg-blue-50 text-blue-800 rounded-xl border border-blue-100">
              <BilingualText text={section.intro} className="whitespace-pre-wrap" />
            </div>
          )}

          {section.items && (
            <div className="mt-4">
              <Checklist items={section.items} sectionId={section.id} />
            </div>
          )}

          {section.subsections && (
            <div className="mt-6 space-y-8">
              {section.subsections.map((sub, idx) => (
                <div key={idx} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                  <h3 className="text-lg font-medium text-gray-800 mb-4 pb-2 border-b border-gray-100">
                    <BilingualText text={sub.title} />
                  </h3>
                  <Checklist items={sub.items} sectionId={`${section.id}-sub-${idx}`} />
                </div>
              ))}
            </div>
          )}

          {section.note && (
            <div className="mt-6 p-4 bg-amber-50 text-amber-800 rounded-xl border border-amber-100 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
              <BilingualText text={section.note} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

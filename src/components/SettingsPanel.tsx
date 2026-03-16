import React from 'react';
import { useSettings } from '../context/SettingsContext';
import { Globe, LayoutTemplate } from 'lucide-react';

export const SettingsPanel: React.FC = () => {
  const { language, setLanguage, viewMode, setViewMode } = useSettings();

  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-8 flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
        {/* Language Toggle */}
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="flex items-center gap-2 text-gray-500 shrink-0">
            <Globe className="w-4 h-4" />
            <span className="text-sm font-medium uppercase tracking-wider">Language</span>
          </div>
          <div className="flex bg-gray-100 p-1 rounded-lg w-full sm:w-auto">
            <button
              onClick={() => setLanguage('th')}
              className={`flex-1 sm:flex-none px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                language === 'th' ? 'bg-white text-emerald-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              ไทย
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`flex-1 sm:flex-none px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                language === 'en' ? 'bg-white text-emerald-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              English
            </button>
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="flex items-center gap-2 text-gray-500 shrink-0">
            <LayoutTemplate className="w-4 h-4" />
            <span className="text-sm font-medium uppercase tracking-wider">View</span>
          </div>
          <div className="flex bg-gray-100 p-1 rounded-lg w-full sm:w-auto">
            <button
              onClick={() => setViewMode('single')}
              className={`flex-1 sm:flex-none px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                viewMode === 'single' ? 'bg-white text-emerald-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Single
            </button>
            <button
              onClick={() => setViewMode('dual')}
              className={`flex-1 sm:flex-none px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                viewMode === 'dual' ? 'bg-white text-emerald-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Dual (TH+EN)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

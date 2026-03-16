import React, { useState, useEffect } from 'react';
import { appContent } from './data/content';
import { BilingualText } from './components/BilingualText';
import { SectionCard } from './components/SectionCard';
import { SettingsPanel } from './components/SettingsPanel';
import { SettingsProvider } from './context/SettingsContext';
import { Menu, X, Utensils, ArrowUpCircle, Printer } from 'lucide-react';

const MainApp = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsSidebarOpen(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col md:flex-row print:bg-white print:text-black">
      
      {/* Mobile Header */}
      <header className="md:hidden sticky top-0 z-40 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between shadow-sm print:hidden">
        <div className="flex items-center gap-2 text-emerald-700">
          <Utensils className="w-6 h-6" />
          <span className="font-bold text-lg tracking-tight">BangPop KH</span>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={handlePrint}
            className="p-2 text-slate-600 hover:text-emerald-700 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Print guide"
          >
            <Printer className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 -mr-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed md:sticky top-0 left-0 z-30 h-screen w-72 bg-white border-r border-slate-200 shadow-xl md:shadow-none
        transform transition-transform duration-300 ease-in-out flex flex-col print:hidden
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="hidden md:flex items-center justify-between px-6 py-8 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-100 p-2.5 rounded-xl text-emerald-700">
              <Utensils className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-xl leading-tight text-slate-900">BangPop</h1>
              <p className="text-xs font-semibold text-emerald-600 uppercase tracking-widest">Training Guide</p>
            </div>
          </div>
          <button 
            onClick={handlePrint}
            className="p-2 text-slate-400 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors"
            title="Print Quick Reference"
          >
            <Printer className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-3">Contents</div>
          {appContent.sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
            >
              <BilingualText text={section.title} />
            </button>
          ))}
        </nav>
        
        <div className="p-4 border-t border-slate-100 bg-slate-50">
          <p className="text-xs text-slate-500 text-center">
            Kitchen Hand Guide v1.0
          </p>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-20 md:hidden print:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8 md:py-12 md:px-8 lg:px-12 print:p-0 print:max-w-none">
        
        <div className="mb-10 text-center md:text-left print:mb-6">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-3 print:text-2xl">
            <BilingualText text={appContent.title} />
          </h1>
          <p className="text-lg text-emerald-600 font-medium print:text-sm">
            <BilingualText text={appContent.subtitle} />
          </p>
        </div>

        <div className="print:hidden">
          <SettingsPanel />
        </div>

        <div className="mb-12 p-6 bg-white rounded-2xl shadow-sm border border-slate-100 text-slate-700 leading-relaxed print:hidden">
          <BilingualText text={appContent.intro} className="whitespace-pre-wrap text-lg" />
        </div>

        <div className="space-y-6 print:space-y-4">
          {appContent.sections.map((section, index) => (
            <SectionCard 
              key={section.id} 
              section={section} 
              defaultOpen={index === 0} // Open the first section by default
            />
          ))}
        </div>

        {/* Scroll to top button */}
        <button
          onClick={scrollToTop}
          className={`fixed bottom-6 right-6 p-3 bg-emerald-600 text-white rounded-full shadow-lg hover:bg-emerald-700 hover:scale-105 transition-all z-40 print:hidden ${
            showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
          }`}
          aria-label="Scroll to top"
        >
          <ArrowUpCircle className="w-6 h-6" />
        </button>

      </main>
    </div>
  );
};

export default function App() {
  return (
    <SettingsProvider>
      <MainApp />
    </SettingsProvider>
  );
}

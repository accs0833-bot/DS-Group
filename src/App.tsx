/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PMSProvider, usePMS } from './context/PMSContext';
import MarketingPortal from './components/MarketingPortal';
import BookingPortal from './components/BookingPortal';
import DashboardPortal from './components/DashboardPortal';
import WordPressHub from './components/WordPressHub';
import { Globe, Layout, ShieldCheck, Database, Sliders, Smartphone, Languages } from 'lucide-react';

type AppTab = 'marketing' | 'booking' | 'pms' | 'wordpress';

const pmsHashRoutes: Record<string, 'staff'> = {
  'app-stafflist': 'staff'
};

const getHashRoute = () => {
  if (typeof window === 'undefined') {
    return null;
  }

  return pmsHashRoutes[window.location.hash.replace('#', '')] || null;
};

function DashboardAppControl() {
  const [currentTab, setCurrentTab] = useState<AppTab>(() => (getHashRoute() ? 'pms' : 'marketing'));
  const [initialDashboardTab, setInitialDashboardTab] = useState<'staff' | undefined>(() => getHashRoute() || undefined);
  const { language, setLanguage } = usePMS();

  React.useEffect(() => {
    const handleHashChange = () => {
      const pmsTab = getHashRoute();
      if (pmsTab) {
        setInitialDashboardTab(pmsTab);
        setCurrentTab('pms');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      
      {/* Global Brand Control Header Pin */}
      <header className="sticky top-0 z-50 bg-[#1e293b] text-white shadow-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center justify-between w-full md:w-auto gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-600 p-2 rounded-lg text-white font-bold tracking-tight inline-flex items-center shadow-inner">
                DS
              </div>
              <div>
                <span className="font-heading font-bold text-lg tracking-tight flex items-center gap-1.5">
                  DS Group <span className="bg-emerald-500/20 text-emerald-400 text-[9px] font-bold py-0.5 px-2 rounded-full uppercase">SaaS Engine</span>
                </span>
                <p className="text-[10px] text-slate-400">Hotel Property Management (PMS) & Online Booking Software</p>
              </div>
            </div>

            {/* Mobile language switch inside brand area to save space */}
            <div className="flex md:hidden items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg p-1 text-[10px]">
              <Languages className="w-3 h-3 text-emerald-400 mr-1" />
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-1.5 py-0.5 rounded font-bold transition-all ${
                  language === 'en' ? 'bg-emerald-600 text-white' : 'text-slate-400'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                className={`px-1.5 py-0.5 rounded font-bold transition-all ${
                  language === 'hi' ? 'bg-emerald-600 text-white' : 'text-slate-400'
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-3">
            {/* Tab buttons to switch views */}
            <nav className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg p-1 text-xs">
              {[
                { 
                  id: 'marketing', 
                  label: language === 'hi' ? 'B2B वेबसाइट' : 'B2B Website', 
                  icon: <Globe className="w-3.5 h-3.5" /> 
                },
                { 
                  id: 'booking', 
                  label: language === 'hi' ? 'डायरेक्ट बुकिंग इंजन' : 'Direct Booking', 
                  icon: <Smartphone className="w-3.5 h-3.5" /> 
                },
                { 
                  id: 'pms', 
                  label: language === 'hi' ? 'पीएमएस एडमिन' : 'PMS Admin Dashboard', 
                  icon: <Layout className="w-3.5 h-3.5" /> 
                },
                { 
                  id: 'wordpress', 
                  label: language === 'hi' ? 'वर्डप्रेस हब' : 'WordPress Hub', 
                  icon: <Database className="w-3.5 h-3.5" /> 
                }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCurrentTab(tab.id as AppTab)}
                  className={`py-1.5 px-3 rounded-md font-semibold transition flex items-center gap-1.5 ${
                    currentTab === tab.id 
                      ? 'bg-emerald-600 text-white shadow-sm' 
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tab.icon}
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </nav>

            {/* Desktop language Switcher */}
            <div className="hidden md:flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg p-1 text-xs">
              <Languages className="w-3.5 h-3.5 text-slate-400 mx-1.5" />
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 rounded-md font-bold transition-all text-[11px] ${
                  language === 'en' 
                    ? 'bg-emerald-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                className={`px-2.5 py-1 rounded-md font-bold transition-all text-[11px] ${
                  language === 'hi' 
                    ? 'bg-emerald-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main viewport Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-8">
        {currentTab === 'marketing' && (
          <MarketingPortal onOnboardComplete={() => setCurrentTab('pms')} />
        )}
        {currentTab === 'booking' && (
          <BookingPortal />
        )}
        {currentTab === 'pms' && (
          <DashboardPortal initialTab={initialDashboardTab} />
        )}
        {currentTab === 'wordpress' && (
          <WordPressHub />
        )}
      </main>

      {/* Global responsive footer branding */}
      <footer className="bg-slate-900 text-slate-400 py-6 border-t border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="space-y-1">
            <span className="font-bold text-white text-sm">DS Group™ Ltd.</span>
            <p className="text-slate-500 leading-none">Cloud based automated hotel PMS & HMS framework.</p>
          </div>
          <div className="flex gap-4 text-slate-500 text-[10px]">
            <span>Digital Personal Data Protection (DPDP) 2023 Compliant</span>
            <span>•</span>
            <span>UIDAI Paperless eKYC Sandbox ready</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default function App() {
  return (
    <PMSProvider>
      <DashboardAppControl />
    </PMSProvider>
  );
}

import React, { useState } from 'react';
import { BookOpen, House, Info, MapPin, Plus, Shield, UserRound } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

const mobileNavigation = [
  { view: 'home', label: 'Home', compactLabel: 'Home', icon: House },
  { view: 'courses', label: 'Programs', compactLabel: 'Programs', icon: BookOpen },
  { view: 'about', label: 'About', compactLabel: 'About', icon: Info },
  { view: 'enroll', label: 'Enroll', compactLabel: 'Enroll', icon: Plus },
  { view: 'contact', label: 'Contact & Location', compactLabel: 'Location', icon: MapPin },
  { view: 'dashboard', label: 'Student Portal', compactLabel: 'Portal', icon: UserRound },
  { view: 'admin', label: 'Staff', compactLabel: 'Staff', icon: Shield }
];

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView
}) => {
  const navigateTo = (view: string) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md text-neutral-900 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => navigateTo('home')}
            >
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-blue-200 bg-white p-0.5 shadow-sm">
                <img src="/assets/handlers-academy/handlers-academy-logo.jpg" alt="Handlers Academy Logo" className="h-full w-full object-contain" />
              </div>
              <div>
                <span className="font-semibold text-base tracking-tight text-neutral-900 block">
                  Handlers Academy
                </span>
                <span className="text-[9px] tracking-widest text-neutral-500 uppercase font-medium block">
                  create · practice · grow
                </span>
              </div>
            </div>

            <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-8 text-xs font-medium text-neutral-600">
              <button
                onClick={() => navigateTo('home')}
                className={`transition-colors hover:text-neutral-900 ${currentView === 'home' ? 'text-neutral-900 font-semibold' : ''}`}
              >
                Home
              </button>
              <button
                onClick={() => navigateTo('courses')}
                className={`transition-colors hover:text-neutral-900 ${currentView === 'courses' ? 'text-neutral-900 font-semibold' : ''}`}
              >
                Programs
              </button>
              <button
                onClick={() => navigateTo('about')}
                className={`transition-colors hover:text-neutral-900 ${currentView === 'about' ? 'text-neutral-900 font-semibold' : ''}`}
              >
                About
              </button>
              <button
                onClick={() => navigateTo('contact')}
                className={`transition-colors hover:text-neutral-900 ${currentView === 'contact' ? 'text-neutral-900 font-semibold' : ''}`}
              >
                Contact & Location
              </button>
              <button
                onClick={() => navigateTo('enroll')}
                className={`transition-colors hover:text-neutral-900 ${currentView === 'enroll' ? 'text-neutral-900 font-semibold' : ''}`}
              >
                Enroll
              </button>
              <button
                onClick={() => navigateTo('dashboard')}
                className={`transition-colors hover:text-neutral-900 flex items-center gap-1.5 ${currentView === 'dashboard' ? 'text-neutral-900 font-semibold' : ''}`}
              >
                <UserRound className="w-3.5 h-3.5" />
                Student Portal
              </button>
              <button
                onClick={() => navigateTo('admin')}
                className={`transition-colors hover:text-neutral-900 flex items-center gap-1.5 ${currentView === 'admin' ? 'text-neutral-900 font-semibold' : ''}`}
              >
                <Shield className="w-3.5 h-3.5 text-neutral-500" />
                Staff
              </button>
            </nav>

            <div className="hidden lg:flex items-center gap-4">
              <button
                type="button"
                onClick={() => navigateTo('enroll')}
                className="min-h-11 rounded-full bg-[#2563EB] px-4 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#1D4ED8]"
              >
                2027 Admissions
              </button>
            </div>

            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => navigateTo('enroll')}
                className="min-h-11 rounded-full bg-[#2563EB] px-4 text-xs font-semibold text-white"
              >
                Enroll
              </button>
            </div>
          </div>
        </div>
      </header>

      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[60] lg:hidden rounded-[1.75rem] border border-white/70 bg-white/65 p-2 shadow-[0_12px_40px_rgba(15,23,42,0.18)] ring-1 ring-black/5 backdrop-blur-2xl"
      >
        <div className="w-full overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          <div className="grid min-w-[308px] w-full grid-cols-7 gap-1">
          {mobileNavigation.map(({ view, label, compactLabel, icon: Icon }) => {
            const isActive = currentView === view;
            const isEnroll = view === 'enroll';

            return (
              <button
                key={view}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                aria-label={label}
                title={label}
                onClick={() => navigateTo(view)}
                className={`flex min-h-14 min-w-[44px] flex-col items-center justify-center gap-1 rounded-2xl px-0.5 py-1.5 text-[9px] font-medium leading-tight transition-all ${
                  isActive ? 'bg-white/90 text-slate-950 shadow-sm ring-1 ring-white' : 'text-slate-600 hover:bg-white/50'
                }`}
              >
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-all ${
                    isEnroll
                      ? 'bg-blue-600 text-white shadow-md'
                      : isActive
                        ? 'text-slate-950'
                        : 'text-slate-500'
                  }`}
                >
                  <Icon className={isEnroll ? 'h-5 w-5' : 'h-4 w-4'} strokeWidth={isActive ? 2 : 1.7} />
                </span>
                <span className="w-full truncate text-center sm:hidden">{compactLabel}</span>
                <span className="hidden w-full break-words text-center sm:block">{label}</span>
              </button>
            );
          })}
          </div>
        </div>
      </nav>
    </>
  );
};

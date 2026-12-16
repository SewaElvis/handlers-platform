import React, { useState } from 'react';
import { Menu, X, User, Shield } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  selectedCourseSlug?: string | null;
  setSelectedCourseSlug: (slug: string | null) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  setSelectedCourseSlug
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigateTo = (view: string) => {
    setSelectedCourseSlug(null);
    setCurrentView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md text-neutral-900 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => navigateTo('home')}
          >
            <div className="w-9 h-9 rounded-xl bg-neutral-100 p-1 flex items-center justify-center overflow-hidden border border-neutral-200">
              <img src="/assets/aistudio/image_eafeb92b.png" alt="Handlers Academy Logo" className="w-full h-full object-contain" />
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

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-medium text-neutral-600">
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
              <User className="w-3.5 h-3.5" />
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

          {/* Right Enroll CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => navigateTo('enroll')}
              className="bg-black text-white hover:bg-neutral-800 font-semibold px-4 py-2 rounded-full text-xs transition-all shadow-sm"
            >
              2027 Admissions
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={() => navigateTo('enroll')}
              className="bg-black text-white text-xs font-semibold px-3 py-1.5 rounded-full"
            >
              Enroll
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-neutral-100 text-neutral-900"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-neutral-200 px-6 py-6 space-y-4">
          <button onClick={() => navigateTo('home')} className="block w-full text-left py-2 text-sm text-neutral-800">Home</button>
          <button onClick={() => navigateTo('courses')} className="block w-full text-left py-2 text-sm text-neutral-800">Programs</button>
          <button onClick={() => navigateTo('about')} className="block w-full text-left py-2 text-sm text-neutral-800">About</button>
          <button onClick={() => navigateTo('contact')} className="block w-full text-left py-2 text-sm text-neutral-800">Contact & Location</button>
          <button onClick={() => navigateTo('enroll')} className="block w-full text-left py-2 text-sm font-semibold text-neutral-900">Enroll</button>
          <button onClick={() => navigateTo('dashboard')} className="block w-full text-left py-2 text-sm text-neutral-800 flex items-center gap-2"><User className="w-4 h-4" /> Student Portal</button>
          <button onClick={() => navigateTo('admin')} className="block w-full text-left py-2 text-sm text-neutral-800 flex items-center gap-2"><Shield className="w-4 h-4" /> Staff Portal</button>
        </div>
      )}
    </header>
  );
};

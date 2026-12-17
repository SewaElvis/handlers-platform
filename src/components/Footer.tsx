import React from 'react';
import { Phone, Mail, MapPin, Download } from 'lucide-react';

interface FooterProps {
  setCurrentView: (view: string) => void;
  onInstallApp: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentView, onInstallApp }) => {
  const navigateTo = (view: string) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#102743] text-neutral-300 border-t border-blue-950 pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-white/40 bg-white p-0.5">
                <img src="/assets/handlers-academy/handlers-academy-logo.jpg" alt="Handlers Academy Logo" className="h-full w-full object-contain" />
              </div>
              <div>
                <span className="font-semibold text-base text-white block">
                  Handlers Academy
                </span>
                <span className="text-[9px] tracking-widest text-neutral-400 uppercase font-medium block">
                  create · practice · grow
                </span>
              </div>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed pr-4">
              Kazo, Wakiso’s premier practical training academy empowering the next generation of digital creators, software engineers, and home adulthood digital learners. Admissions for 2027 are open.
            </p>
            <div className="space-y-2 pt-2 text-xs text-neutral-300">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-white shrink-0" />
                <span>Kazo, Wakiso, Uganda</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-white shrink-0" />
                <span>+256 743 160506 / +256 772 123456</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-white shrink-0" />
                <span>handlers927@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><button onClick={() => navigateTo('home')} className="hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => navigateTo('courses')} className="hover:text-white transition-colors">Programs</button></li>
              <li><button onClick={() => navigateTo('about')} className="hover:text-white transition-colors">About</button></li>
              <li><button onClick={() => navigateTo('contact')} className="hover:text-white transition-colors">Contact & Location</button></li>
              <li><button onClick={() => navigateTo('enroll')} className="hover:text-white transition-colors">Enroll</button></li>
            </ul>
          </div>

          {/* Programs */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase">
              2027 Programs
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><button onClick={() => navigateTo('courses')} className="hover:text-white transition-colors text-left">Photography & Videography</button></li>
              <li><button onClick={() => navigateTo('courses')} className="hover:text-white transition-colors text-left">Content Creation & Social Media</button></li>
              <li><button onClick={() => navigateTo('courses')} className="hover:text-white transition-colors text-left">Web & App Development</button></li>
              <li><button onClick={() => navigateTo('courses')} className="hover:text-white transition-colors text-left">Home Adulthood Digital Training</button></li>
              <li><button onClick={() => navigateTo('courses')} className="hover:text-white transition-colors text-left">Microsoft Apps & Public Speaking</button></li>
              <li><button onClick={() => navigateTo('courses')} className="hover:text-white transition-colors text-left">Advanced AI Daily Use & Prompting</button></li>
            </ul>
          </div>

          {/* Admissions */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase">
              Admissions
            </h4>
            <p className="text-xs text-neutral-400">
              Secure your spot for the February 2027 intake. Limited seats per cohort.
            </p>
            <div className="space-y-2">
              <button
                onClick={() => navigateTo('enroll')}
                className="min-h-11 w-full rounded-xl bg-yellow-400 px-4 text-center text-xs font-semibold text-[#102743] transition-all hover:bg-yellow-300"
              >
                Apply for 2027
              </button>
              <button
                type="button"
                onClick={onInstallApp}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-neutral-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/10 md:hidden"
              >
                <Download className="h-4 w-4" />
                Download App
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="border-t border-neutral-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <p>© {new Date().getFullYear()} Handlers Academy (Kazo, Wakiso, Uganda). All rights reserved.</p>
          <div className="flex items-center gap-1.5 text-neutral-400">
            <span>Crafted by Else tech space</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

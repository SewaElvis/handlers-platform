import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

interface FooterProps {
  setCurrentView: (view: string) => void;
  setSelectedCourseSlug: (slug: string | null) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentView, setSelectedCourseSlug }) => {
  const navigateTo = (view: string) => {
    setSelectedCourseSlug(null);
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-950 text-neutral-400 border-t border-neutral-800 pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/10 p-1 flex items-center justify-center overflow-hidden border border-white/20">
                <img src="/assets/aistudio/image_eafeb92b.png" alt="Handlers Academy Logo" className="w-full h-full object-contain" />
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
                className="w-full bg-white hover:bg-neutral-200 text-black font-semibold py-2.5 px-4 rounded-xl text-xs transition-all text-center block"
              >
                Apply for 2027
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

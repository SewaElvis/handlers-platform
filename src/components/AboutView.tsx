import React from 'react';
import { INITIAL_FACULTY } from '../data/initialData';

export const AboutView: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F0F6FC] text-slate-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Mission with AI / Claude / GPT Concept Background Banner */}
        <div className="relative rounded-3xl overflow-hidden shadow-sm border border-blue-100 p-8 sm:p-14 bg-neutral-900 text-white">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1600&q=80"
              alt="AI and modern tech concepts"
              className="w-full h-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
          </div>

          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#F5C518] bg-black/40 px-3.5 py-1 rounded-full border border-white/20">
              About Handlers Academy
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Create · Practice · Grow
            </h1>
            <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed">
              Handlers Academy bridges the digital skills gap across Uganda through practical, project-based training. Empowering the next generation with advanced AI prompts, software engineering, and modern digital creation tools.
            </p>
          </div>
        </div>

        {/* Leadership & Faculty */}
        <div className="space-y-12 pt-10 border-t border-slate-200">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-800">Leadership & Experts</span>
            <h2 className="text-3xl font-bold text-slate-900">Meet Our Founders & Faculty</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {INITIAL_FACULTY.map((fac) => (
              <div key={fac.id} className="bg-white rounded-3xl overflow-hidden border border-blue-100 p-8 space-y-6 shadow-sm">
                <div className="h-64 rounded-2xl overflow-hidden bg-slate-100">
                  <img src={fac.avatar} alt={fac.name} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-slate-900 text-xl">{fac.name}</h3>
                  <span className="text-xs text-blue-800 block font-semibold uppercase tracking-wider">{fac.role}</span>
                  <p className="text-xs text-slate-600 leading-relaxed pt-2">{fac.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

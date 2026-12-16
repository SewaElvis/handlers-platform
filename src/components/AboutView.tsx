import React from 'react';
import { INITIAL_FACULTY } from '../data/initialData';

export const AboutView: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F0F6FC] text-slate-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-800 bg-blue-100 px-4 py-1 rounded-full border border-blue-200">
              About Handlers Academy
            </span>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-slate-900">
              Create · Practice · Grow
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-light">
              Handlers Academy was founded to bridge the digital skills gap across Uganda through uncompromisingly practical, project-based education. From cinematic production and software engineering to home adulthood digital training, Microsoft applications, and public speaking, our programs deliver real-world mastery.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-blue-100 bg-white shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80"
                alt="Students collaborating"
                className="w-full h-[350px] object-cover"
              />
            </div>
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

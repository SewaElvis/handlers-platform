import React, { useEffect, useState } from 'react';
import { INITIAL_FACULTY } from '../data/initialData';
import { X, UserRound } from 'lucide-react';

export const AboutView: React.FC = () => {
  const [selectedFaculty, setSelectedFaculty] = useState<(typeof INITIAL_FACULTY)[number] | null>(null);

  useEffect(() => {
    if (!selectedFaculty) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedFaculty(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [selectedFaculty]);

  return (
    <div className="min-h-screen text-slate-900 py-10 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        <div className="max-w-2xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-800">
              About Handlers Academy
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">
              Create · Practice · Grow
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Handlers Academy bridges the digital skills gap across Uganda through practical, project-based training. Empowering the next generation with advanced AI prompts, software engineering, and modern digital creation tools.
            </p>
        </div>

        {/* Leadership & Faculty */}
        <div className="space-y-12 pt-10 border-t border-slate-200">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-800">Leadership & Experts</span>
            <h2 className="text-3xl font-bold text-slate-900">Meet Our Founders & Faculty</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {INITIAL_FACULTY.map((fac) => (
              <article key={fac.id} className="bg-white rounded-3xl overflow-hidden border border-blue-100 p-5 sm:p-8 space-y-6 shadow-sm">
                {fac.avatar ? (
                  <button
                    type="button"
                    onClick={() => setSelectedFaculty(fac)}
                    aria-label={`View ${fac.name}'s photo`}
                    className="group block w-full overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500"
                  >
                    <img
                      src={fac.avatar}
                      alt={fac.name}
                      loading="lazy"
                      className="h-64 w-full bg-slate-100 object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>
                ) : (
                  <div aria-label={`${fac.name} avatar unavailable`} className="flex h-64 w-full items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                    <UserRound className="h-16 w-16" strokeWidth={1.2} />
                  </div>
                )}
                <div className="space-y-2">
                  <h3 className="font-bold text-slate-900 text-xl">{fac.name}</h3>
                  <span className="text-xs text-blue-800 block font-semibold uppercase tracking-wider">{fac.role}</span>
                  <p className="text-xs text-slate-600 leading-relaxed pt-2">{fac.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

      </div>
      {selectedFaculty && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/80 p-4"
          onClick={() => setSelectedFaculty(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedFaculty.name} photo`}
            className="relative max-h-[90vh] max-w-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedFaculty(null)}
              aria-label="Close photo"
              className="absolute -right-3 -top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selectedFaculty.avatar}
              alt={selectedFaculty.name}
              className="max-h-[90vh] max-w-full rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};

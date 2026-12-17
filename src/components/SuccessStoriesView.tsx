import React from 'react';
import { getStoredTestimonials } from '../services/storage';
import { Quote } from 'lucide-react';

interface SuccessStoriesProps {
  setCurrentView: (view: string) => void;
}

export const SuccessStoriesView: React.FC<SuccessStoriesProps> = ({ setCurrentView }) => {
  const testimonials = getStoredTestimonials();

  return (
    <div className="min-h-screen bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-medium uppercase tracking-widest text-neutral-400 bg-white/10 px-4 py-1 rounded-full border border-white/10">
            Success Stories
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-white">
            Alumni Outcomes
          </h1>
          <p className="text-neutral-400 text-sm">
            See where Handlers Academy training takes our graduates across Kampala and East Africa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-neutral-900/60 backdrop-blur-2xl p-8 rounded-3xl border border-white/10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <Quote className="w-6 h-6 text-neutral-500" />
                <h3 className="font-semibold text-white text-base">"{t.quote}"</h3>
                <p className="text-neutral-400 text-xs leading-relaxed">{t.story}</p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xs font-semibold text-white">
                  {t.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <h4 className="font-semibold text-xs text-white">{t.name}</h4>
                  <span className="text-[10px] text-neutral-400 block">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

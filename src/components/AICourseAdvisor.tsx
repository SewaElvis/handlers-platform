import React, { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface AICourseAdvisorProps {
  setCurrentView: (view: string) => void;
  onSelectCourse: (courseSlug: string) => void;
}

export const AICourseAdvisor: React.FC<AICourseAdvisorProps> = ({ setCurrentView }) => {
  const [goals, setGoals] = useState<string>('');
  const [experience, setExperience] = useState<string>('Complete Beginner');
  const [loading, setLoading] = useState<boolean>(false);
  const [advice, setAdvice] = useState<string | null>(null);

  const handleGetAdvice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goals.trim()) return;

    setLoading(true);
    setAdvice(null);

    try {
      const res = await fetch('/api/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goals, experience })
      });
      const data = await res.json();
      setAdvice(data.recommendation);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      setAdvice("Based on your goals, we recommend exploring our Photography, Content Creation, or Web Development programs for 2027!");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center space-y-3">
          <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-1.5 rounded-full text-xs font-medium text-neutral-300">
            <Sparkles className="w-3.5 h-3.5 text-white" />
            AI Career & Course Guidance
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-white">
            Find Your 2027 Path with AI
          </h1>
          <p className="text-neutral-400 text-sm max-w-lg mx-auto">
            Tell us your aspirations, and our intelligent advisor will recommend the ideal Handlers Academy program.
          </p>
        </div>

        <div className="bg-neutral-900/70 backdrop-blur-3xl border border-white/15 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6">
          <form onSubmit={handleGetAdvice} className="space-y-5">
            
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-neutral-300 uppercase tracking-wider">
                What are your career goals for 2027? *
              </label>
              <textarea
                rows={4}
                required
                placeholder="e.g. I want to build web apps, launch a media agency, or learn assistive tech..."
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                className="w-full p-4 bg-black/60 border border-white/15 rounded-2xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-white resize-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-neutral-300 uppercase tracking-wider">
                Experience Level
              </label>
              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full p-3.5 bg-black/60 border border-white/15 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-white"
              >
                <option value="Complete Beginner" className="bg-neutral-900">Complete Beginner</option>
                <option value="Some Experience" className="bg-neutral-900">Some Experience</option>
                <option value="Intermediate" className="bg-neutral-900">Intermediate</option>
                <option value="Advanced Professional" className="bg-neutral-900">Advanced Professional</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white hover:bg-neutral-200 text-black font-semibold py-4 rounded-xl text-sm transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin text-black" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-black" />
                  <span>Generate AI Recommendation</span>
                </>
              )}
            </button>

          </form>

          {advice && (
            <div className="bg-black/80 border border-white/20 p-8 rounded-2xl space-y-6 shadow-xl animate-fade-in">
              <div className="text-xs font-medium uppercase tracking-wider text-neutral-400 border-b border-white/10 pb-3">
                Recommendation
              </div>
              <div className="text-sm text-neutral-300 leading-relaxed space-y-3">
                {advice.split('\n').map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10 flex gap-3">
                <button
                  onClick={() => {
                    setCurrentView('enroll');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-white hover:bg-neutral-200 text-black font-semibold py-3 px-6 rounded-xl text-xs flex items-center gap-2"
                >
                  <span>Proceed to Enrollment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

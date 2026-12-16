import React from 'react';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { getStoredCourses, getStoredTestimonials } from '../services/storage';

interface HomeViewProps {
  setCurrentView: (view: string) => void;
  setSelectedCourseSlug: (slug: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ setCurrentView, setSelectedCourseSlug }) => {
  const courses = getStoredCourses();
  const testimonials = getStoredTestimonials();

  const handleCourseClick = (slug: string) => {
    setSelectedCourseSlug(slug);
    setCurrentView('courses');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center text-center px-4 overflow-hidden bg-black py-24">
        {/* Subtle background gradient / image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1600&q=80"
            alt="Handlers Academy Kampala"
            className="w-full h-full object-cover opacity-20 filter grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-black"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-xs font-medium text-neutral-300">
            <Sparkles className="w-3.5 h-3.5 text-white" />
            Admissions Open for February 2027 • Kampala, Uganda
          </div>

          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-white">
            Create. Practice. Grow.
          </h1>

          <p className="text-lg sm:text-xl text-neutral-400 max-w-2xl mx-auto font-light leading-relaxed">
            Practical digital skills training engineered for the future of tech, media, and home adulthood innovation in East Africa.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => {
                setCurrentView('enroll');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto bg-white hover:bg-neutral-200 text-black font-semibold px-8 py-4 rounded-full transition-all text-sm shadow-lg flex items-center justify-center gap-2"
            >
              <span>Apply for 2027</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setCurrentView('courses');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto bg-neutral-900/80 hover:bg-neutral-800 text-white font-medium px-8 py-4 rounded-full backdrop-blur-xl transition-all text-sm border border-white/10 flex items-center justify-center gap-2"
            >
              Explore Programs
            </button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-16 border-t border-white/10 max-w-lg mx-auto text-center">
            <div>
              <div className="text-2xl sm:text-3xl font-semibold text-white">5+</div>
              <div className="text-xs text-neutral-400 mt-1">Core Disciplines</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-semibold text-white">Kampala</div>
              <div className="text-xs text-neutral-400 mt-1">Main Campus</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-semibold text-white">100%</div>
              <div className="text-xs text-neutral-400 mt-1">Project-Based</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Programs Apple Grid */}
      <section className="py-28 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">2027 Curriculum</span>
              <h2 className="text-3xl sm:text-4xl font-semibold text-white">Featured Programs</h2>
            </div>
            <button
              onClick={() => {
                setCurrentView('courses');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs font-medium text-neutral-300 hover:text-white flex items-center gap-1"
            >
              View All Programs →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.slice(0, 3).map((course) => (
              <div
                key={course.id}
                onClick={() => handleCourseClick(course.slug)}
                className="bg-neutral-900/60 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden p-8 hover:border-white/30 transition-all cursor-pointer flex flex-col justify-between space-y-8 group"
              >
                <div className="space-y-4">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400 bg-white/10 px-3 py-1 rounded-full">
                    {course.category}
                  </span>
                  <h3 className="text-xl font-semibold text-white group-hover:text-neutral-200 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {course.tagline}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-neutral-400">{course.duration}</span>
                  <span className="font-semibold text-white">UGX {course.packages[0].priceUGX.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Apple Glass Card */}
      <section className="py-28 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">Success Stories</span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white">Voices from our Alumni</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.slice(0, 3).map((t) => (
              <div key={t.id} className="bg-neutral-950/80 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl space-y-6 flex flex-col justify-between">
                <p className="text-sm text-neutral-300 italic leading-relaxed">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover filter grayscale" />
                  <div>
                    <h4 className="font-semibold text-xs text-white">{t.name}</h4>
                    <span className="text-[10px] text-neutral-400 block">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

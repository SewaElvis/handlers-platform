import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { getStoredCourses } from '../services/storage';

interface HomeViewProps {
  setCurrentView: (view: string) => void;
  setSelectedCourseSlug: (slug: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ setCurrentView, setSelectedCourseSlug }) => {
  const courses = getStoredCourses();

  const handleCourseClick = (slug: string) => {
    setSelectedCourseSlug(slug);
    setCurrentView('courses');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F0F6FC] text-slate-900 selection:bg-blue-600 selection:text-white">
      
      {/* Hero Section with Developer Laptop Background */}
      <section className="relative min-h-[85vh] flex items-center justify-center text-center px-4 overflow-hidden py-24">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1600&q=80"
            alt="Developer laptop workspace"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#F0F6FC]/60 via-[#F0F6FC]/90 to-[#F0F6FC]"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          <div className="inline-flex items-center gap-2 bg-blue-100/90 border border-blue-200 px-4 py-1.5 rounded-full text-xs font-semibold text-blue-900 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-blue-700" />
            January 2027 Intake Open • Kazo, Wakiso, Uganda
          </div>

          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-slate-900">
            Create · Practice · Grow
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
            Practical digital skills training engineered for the future of tech, media, and home adulthood innovation in Uganda.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => {
                setCurrentView('enroll');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto bg-[#0A1F44] hover:bg-[#0D2A5C] text-white font-semibold px-8 py-4 rounded-full transition-all text-sm shadow-md flex items-center justify-center gap-2"
            >
              <span>Apply for January 2027</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setCurrentView('courses');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-800 font-medium px-8 py-4 rounded-full shadow-sm transition-all text-sm border border-slate-200 flex items-center justify-center gap-2"
            >
              Explore Programs
            </button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-16 border-t border-blue-200/60 max-w-lg mx-auto text-center">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#0A1F44]">6+</div>
              <div className="text-xs text-slate-500 mt-1">Core Programs</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#0A1F44]">Kazo</div>
              <div className="text-xs text-slate-500 mt-1">Wakiso Campus</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#0A1F44]">100%</div>
              <div className="text-xs text-slate-500 mt-1">Practical Labs</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Programs Grid */}
      <section className="py-24 bg-white border-t border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">January 2027 Curriculum</span>
              <h2 className="text-3xl font-bold text-slate-900">Featured Programs</h2>
            </div>
            <button
              onClick={() => {
                setCurrentView('courses');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-xs font-semibold text-blue-700 hover:text-blue-900 flex items-center gap-1"
            >
              View All Programs →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.slice(0, 3).map((course) => (
              <div
                key={course.id}
                onClick={() => handleCourseClick(course.slug)}
                className="bg-[#F8FBFF] border border-blue-100 rounded-3xl overflow-hidden p-8 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-8 group"
              >
                <div className="space-y-4">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-800 bg-blue-100 px-3 py-1 rounded-full">
                    {course.category}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {course.tagline}
                  </p>
                </div>

                <div className="pt-6 border-t border-blue-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">{course.duration}</span>
                  <span className="font-semibold text-blue-800">Negotiable Tuition</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

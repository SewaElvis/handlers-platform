import React, { useState } from 'react';
import { getStoredCourses } from '../services/storage';
import { Course, CoursePackage } from '../types';
import { Search, ArrowLeft, CheckCircle2 } from 'lucide-react';

interface CoursesViewProps {
  selectedCourseSlug: string | null;
  setSelectedCourseSlug: (slug: string | null) => void;
  setCurrentView: (view: string) => void;
  onSelectCourseAndPackage: (courseId: string, packageName: string) => void;
}

export const CoursesView: React.FC<CoursesViewProps> = ({
  selectedCourseSlug,
  setSelectedCourseSlug,
  setCurrentView,
  onSelectCourseAndPackage
}) => {
  const courses = getStoredCourses();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const selectedCourse = courses.find(c => c.slug === selectedCourseSlug);
  const categories = ['All', 'Creative', 'Tech', 'AI', 'Specialized'];

  const filteredCourses = courses.filter(c => {
    const matchesCat = selectedCategory === 'All' || c.category === selectedCategory;
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  if (selectedCourse) {
    return (
      <div className="min-h-screen bg-[#F0F6FC] text-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <button
            onClick={() => setSelectedCourseSlug(null)}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 hover:text-slate-900 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Programs
          </button>

          {/* Hero Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white border border-blue-100 rounded-3xl p-8 lg:p-12 shadow-sm">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-blue-100 text-blue-900 text-[10px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                  {selectedCourse.category}
                </span>
                <span className="bg-slate-100 text-slate-700 text-[10px] font-semibold px-3 py-1 rounded-full">
                  {selectedCourse.format}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">
                {selectedCourse.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {selectedCourse.tagline}
              </p>

              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-slate-200 text-xs">
                <div>
                  <span className="text-slate-400 block">Duration</span>
                  <span className="font-semibold text-slate-900">{selectedCourse.duration}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Level</span>
                  <span className="font-semibold text-slate-900">{selectedCourse.level}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Location</span>
                  <span className="font-semibold text-slate-900">Kazo, Wakiso / Online</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="w-full h-64 lg:h-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                <img src={selectedCourse.image} alt={selectedCourse.title} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          {/* Details & Packages Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            <div className="lg:col-span-8 space-y-10">
              <div className="bg-white border border-blue-100 p-8 rounded-3xl shadow-sm space-y-4">
                <h3 className="text-xl font-bold text-slate-900">About This Program</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {selectedCourse.fullDescription}
                </p>
              </div>

              <div className="bg-white border border-blue-100 p-8 rounded-3xl shadow-sm space-y-6">
                <h3 className="text-xl font-bold text-slate-900">What You Will Master</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedCourse.learningOutcomes.map((outcome, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-[#F8FBFF] p-4 rounded-2xl border border-blue-100">
                      <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-700 font-medium">{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Packages */}
            <div className="lg:col-span-4 space-y-6">
              <div className="sticky top-24 bg-white rounded-3xl border border-blue-100 p-6 shadow-sm space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <span className="text-[10px] font-semibold text-blue-700 uppercase tracking-widest block">January 2027 Admissions</span>
                  <h3 className="text-xl font-bold text-slate-900 mt-1">Select Package Tier</h3>
                  <p className="text-[11px] text-slate-500 mt-1">Tuition fees are negotiated during registration.</p>
                </div>

                <div className="space-y-4">
                  {selectedCourse.packages.map((pkg: CoursePackage) => (
                    <div
                      key={pkg.id}
                      className="border border-slate-200 rounded-2xl p-5 bg-[#F8FBFF] space-y-4 hover:border-blue-300 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 text-base">{pkg.name}</span>
                        <span className="text-blue-700 font-semibold text-xs">Negotiable in Registration</span>
                      </div>

                      <p className="text-xs text-slate-600">{pkg.description}</p>

                      <button
                        onClick={() => {
                          onSelectCourseAndPackage(selectedCourse.id, pkg.name);
                          setCurrentView('enroll');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full bg-[#0A1F44] hover:bg-[#0D2A5C] text-white font-semibold py-3 rounded-xl text-xs transition-all shadow-sm"
                      >
                        Enroll in {pkg.name}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F0F6FC] text-slate-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Camera & Videography Equipment Header Banner */}
        <div className="relative rounded-3xl overflow-hidden shadow-sm border border-blue-100 p-8 sm:p-12 bg-neutral-900 text-white">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1600&q=80"
              alt="Professional camera equipment"
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
          </div>

          <div className="relative z-10 max-w-xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#F5C518] bg-black/40 px-3.5 py-1 rounded-full border border-white/20">
              Programs & Equipment
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Practical Training for January 2027
            </h1>
            <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed">
              Equipping you with professional cameras, studio lighting, coding tools, and media workflows. Tuition fees are negotiated during registration.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-blue-100 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#0A1F44] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search programs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              onClick={() => setSelectedCourseSlug(course.slug)}
              className="bg-white rounded-3xl overflow-hidden border border-blue-100 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group shadow-sm"
            >
              <div className="h-52 overflow-hidden bg-slate-100">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-800 bg-blue-100 px-2.5 py-1 rounded-full">
                    {course.category}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2">
                    {course.tagline}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">{course.duration}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectCourseAndPackage(course.id, 'Professional');
                      setCurrentView('enroll');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="bg-[#0A1F44] hover:bg-[#0D2A5C] text-white font-semibold px-5 py-2.5 rounded-xl transition-all shadow-sm"
                  >
                    Enroll
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

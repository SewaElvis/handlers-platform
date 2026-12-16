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
      <div className="min-h-screen bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <button
            onClick={() => setSelectedCourseSlug(null)}
            className="inline-flex items-center gap-2 text-xs font-medium text-neutral-300 hover:text-white bg-neutral-900 px-4 py-2 rounded-full border border-white/10"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Programs
          </button>

          {/* Hero Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-neutral-900/80 backdrop-blur-3xl border border-white/15 rounded-3xl p-8 lg:p-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-white/10 text-white text-[10px] font-medium px-3 py-1 rounded-full uppercase tracking-wider">
                  {selectedCourse.category}
                </span>
                <span className="bg-white/10 text-neutral-300 text-[10px] font-medium px-3 py-1 rounded-full">
                  {selectedCourse.format}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
                {selectedCourse.title}
              </h1>

              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                {selectedCourse.tagline}
              </p>

              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-white/10 text-xs">
                <div>
                  <span className="text-neutral-500 block">Duration</span>
                  <span className="font-semibold text-white">{selectedCourse.duration}</span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Level</span>
                  <span className="font-semibold text-white">{selectedCourse.level}</span>
                </div>
                <div>
                  <span className="text-neutral-500 block">Location</span>
                  <span className="font-semibold text-white">Kazo, Wakiso / Online</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="w-full h-64 lg:h-full rounded-2xl overflow-hidden border border-white/15">
                <img src={selectedCourse.image} alt={selectedCourse.title} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          {/* Details & Packages Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            <div className="lg:col-span-8 space-y-10">
              <div className="bg-neutral-900/60 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl space-y-4">
                <h3 className="text-xl font-semibold text-white">About This Program</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {selectedCourse.fullDescription}
                </p>
              </div>

              <div className="bg-neutral-900/60 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl space-y-6">
                <h3 className="text-xl font-semibold text-white">What You Will Master</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedCourse.learningOutcomes.map((outcome, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-black/40 p-4 rounded-2xl border border-white/10">
                      <CheckCircle2 className="w-4 h-4 text-neutral-300 shrink-0 mt-0.5" />
                      <span className="text-xs text-neutral-300 font-medium">{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Packages */}
            <div className="lg:col-span-4 space-y-6">
              <div className="sticky top-24 bg-neutral-900/80 backdrop-blur-3xl rounded-3xl border border-white/15 p-6 space-y-6">
                <div className="border-b border-white/10 pb-4">
                  <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest block">2027 Admissions</span>
                  <h3 className="text-xl font-semibold text-white mt-1">Select Package Tier</h3>
                  <p className="text-[11px] text-neutral-500 mt-1">Tuition fees are negotiated during registration.</p>
                </div>

                <div className="space-y-4">
                  {selectedCourse.packages.map((pkg: CoursePackage) => (
                    <div
                      key={pkg.id}
                      className="border border-white/15 rounded-2xl p-5 bg-black/40 space-y-4 hover:border-white/40 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-white text-base">{pkg.name}</span>
                        <span className="text-neutral-400 text-xs">Flexible / Negotiable</span>
                      </div>

                      <p className="text-xs text-neutral-400">{pkg.description}</p>

                      <button
                        onClick={() => {
                          onSelectCourseAndPackage(selectedCourse.id, pkg.name);
                          setCurrentView('enroll');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full bg-white hover:bg-neutral-200 text-black font-semibold py-3 rounded-xl text-xs transition-all shadow-sm"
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
    <div className="min-h-screen bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-medium uppercase tracking-widest text-neutral-400 bg-white/10 px-4 py-1 rounded-full border border-white/10">
            Programs
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-white">
            Practical Digital Training for 2027
          </h1>
          <p className="text-neutral-400 text-sm">
            Choose your discipline. Tuition fees are negotiated during registration.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-neutral-900/60 backdrop-blur-2xl p-4 rounded-2xl border border-white/10">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-white text-black font-semibold'
                    : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-neutral-500" />
            <input
              type="text"
              placeholder="Search programs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-black/60 border border-white/15 rounded-xl text-xs text-white placeholder-neutral-600 focus:outline-none focus:ring-1 focus:ring-white"
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              onClick={() => setSelectedCourseSlug(course.slug)}
              className="bg-neutral-900/60 backdrop-blur-2xl rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div className="h-52 overflow-hidden bg-neutral-900">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] font-medium uppercase tracking-wider text-neutral-400 bg-white/10 px-2.5 py-1 rounded-full">
                    {course.category}
                  </span>
                  <h3 className="text-xl font-semibold text-white group-hover:text-neutral-200 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-xs text-neutral-400 line-clamp-2">
                    {course.tagline}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-neutral-400">{course.duration}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectCourseAndPackage(course.id, 'Professional');
                      setCurrentView('enroll');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="bg-white hover:bg-neutral-200 text-black font-semibold px-4 py-2 rounded-xl transition-all"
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

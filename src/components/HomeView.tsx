import React from 'react';
import { ArrowRight } from 'lucide-react';
import { getStoredCourses } from '../services/storage';

interface HomeViewProps {
  setCurrentView: (view: string) => void;
  setSelectedCourseSlug: (slug: string) => void;
}

interface GalleryImage {
  src: string;
  alt: string;
  actionLabel: string;
  courseSlug?: string;
  view?: string;
}

const galleryImages: GalleryImage[] = [
  {
    src: '/assets/handlers-academy/download (5).jpg',
    alt: 'Laptop and monitor setup for practical technology training',
    actionLabel: 'Explore web and app development',
    courseSlug: 'web-app-development'
  },
  {
    src: '/assets/handlers-academy/Canon EOS R6 Mark II – Precision, Depth.jpg',
    alt: 'Canon EOS R6 Mark II camera',
    actionLabel: 'Explore photography and videography',
    courseSlug: 'photography-videography'
  },
  {
    src: '/assets/handlers-academy/landscape-photography.jpg',
    alt: 'Camera photographing a wide Ugandan landscape',
    actionLabel: 'Explore photography and videography',
    courseSlug: 'photography-videography'
  },
  {
    src: '/assets/handlers-academy/SONY FX30 📷.jpg',
    alt: 'Video editing setup and professional camera equipment',
    actionLabel: 'Explore photography and videography',
    courseSlug: 'photography-videography'
  },
  {
    src: '/assets/handlers-academy/computer-science-student.jpg',
    alt: 'Laptop showing a software development workspace',
    actionLabel: 'Explore web and app development',
    courseSlug: 'web-app-development'
  },
  {
    src: '/assets/handlers-academy/download (3).jpg',
    alt: 'Canon camera with lens on a clean studio background',
    actionLabel: 'Explore photography and videography',
    courseSlug: 'photography-videography'
  },
  {
    src: '/assets/handlers-academy/10 Benefits of Social Media Marketing for Business Growth (2).jpg',
    alt: 'Social media platform icons',
    actionLabel: 'Explore content creation and social media',
    courseSlug: 'content-creation-social-media'
  },
  {
    src: '/assets/handlers-academy/poster design work.jpg',
    alt: 'Digital design projects displayed on a workstation',
    actionLabel: 'Explore Microsoft applications training',
    courseSlug: 'microsoft-applications-training'
  },
  {
    src: '/assets/handlers-academy/download (4).jpg',
    alt: 'Modern computer workstation for digital skills practice',
    actionLabel: 'Explore web and app development',
    courseSlug: 'web-app-development'
  },
  {
    src: '/assets/handlers-academy/A look back at the final touches on Monza—project complete! (1).jpg',
    alt: 'Creative design work in progress on a computer',
    actionLabel: 'Explore digital marketing and public speaking',
    courseSlug: 'digital-marketing-public-speaking'
  },
  {
    src: '/assets/handlers-academy/Tired of Transcription Slowdowns_.jpg',
    alt: 'Close-up of a laptop keyboard',
    actionLabel: 'Explore advanced digital skills',
    courseSlug: 'advanced-ai-daily-use-prompting'
  },
  {
    src: '/assets/handlers-academy/faculty-1.jpeg',
    alt: 'Handlers Academy faculty member Sewankambo Elvis',
    actionLabel: 'Meet the Handlers Academy faculty',
    view: 'about'
  },
  {
    src: '/assets/handlers-academy/faculty-2.jpeg',
    alt: 'Handlers Academy faculty member Malik Abel',
    actionLabel: 'Meet the Handlers Academy faculty',
    view: 'about'
  }
];

export const HomeView: React.FC<HomeViewProps> = ({ setCurrentView, setSelectedCourseSlug }) => {
  const courses = getStoredCourses();

  const handleCourseClick = (slug: string) => {
    setSelectedCourseSlug(slug);
    setCurrentView('courses');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGalleryImageClick = (image: GalleryImage) => {
    if (image.courseSlug) {
      handleCourseClick(image.courseSlug);
      return;
    }

    setCurrentView(image.view || 'courses');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen text-slate-900 selection:bg-blue-600 selection:text-white">
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <div className="mx-auto max-w-4xl space-y-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-100/90 px-4 py-1.5 text-xs font-semibold text-blue-900 shadow-sm">
              January 2027 Intake Open • Kazo, Wakiso, Uganda
            </div>

            <h1 className="home-title" aria-label="Create · Practice · Grow">
              <span className="home-title-block">Create</span>
              <span className="home-title-line">
                <span>Practice · Grow</span>
                <span className="home-title-underline" aria-hidden="true" />
              </span>
            </h1>

            <p className="mx-auto max-w-2xl text-base font-light leading-relaxed text-slate-600 sm:text-xl">
              Practical digital skills training engineered for the future of tech, media, and home adulthood innovation in Uganda.
            </p>

            <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row sm:gap-4">
              <button
                onClick={() => {
                  setCurrentView('enroll');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#1D4ED8] sm:w-auto sm:px-8"
              >
                <span>Apply for January 2027</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setCurrentView('courses');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-12 w-full rounded-full border border-slate-200 bg-white px-6 text-sm font-medium text-slate-800 shadow-sm transition-all hover:bg-slate-50 sm:w-auto sm:px-8"
              >
                Explore Programs
              </button>
            </div>

          </div>

          <ul className="home-gallery-track mx-auto mt-6 max-w-[90rem]" aria-label="Handlers Academy photo gallery">
            {galleryImages.map((image, index) => (
              <li className="home-gallery-item" key={image.src}>
                <button
                  type="button"
                  onClick={() => handleGalleryImageClick(image)}
                  aria-label={image.actionLabel}
                  className="home-gallery-card group"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading={index < 4 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </button>
              </li>
            ))}
          </ul>

          <div className="mx-auto grid max-w-lg grid-cols-3 gap-3 border-t border-blue-200/60 pt-8 text-center sm:gap-8 sm:pt-12">
            <div>
              <div className="text-2xl font-bold text-[#2563EB] sm:text-3xl">7+</div>
              <div className="mt-1 text-xs text-slate-500">Core Programs</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#2563EB] sm:text-3xl">Kazo</div>
              <div className="mt-1 text-xs text-slate-500">Wakiso Campus</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#2563EB] sm:text-3xl">100%</div>
              <div className="mt-1 text-xs text-slate-500">Practical Labs</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Programs Grid */}
      <section className="border-t border-slate-100 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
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
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleCourseClick(course.slug);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`View ${course.title} program`}
                className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-sm transition-all hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500"
              >
                <img src={course.image} alt={`${course.title} course`} loading="lazy" className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="p-8 space-y-4">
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

                <div className="mx-8 mb-8 pt-6 border-t border-blue-100 flex items-center justify-between text-xs">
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

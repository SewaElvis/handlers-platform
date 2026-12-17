/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { CoursesView } from './components/CoursesView';
import { EnrollmentView } from './components/EnrollmentView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { StudentDashboard } from './components/StudentDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { AIAssistantButton } from './components/AIAssistantButton';
import { getStoredCourses } from './services/storage';
import { Download, MessageCircle, X } from 'lucide-react';

interface DeferredInstallPrompt extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

const routePaths: Record<string, string> = {
  home: '/',
  courses: '/programs',
  about: '/about',
  contact: '/contact',
  enroll: '/enroll',
  dashboard: '/student-portal',
  admin: '/staff'
};

const getRoute = (pathname: string) => {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const courseMatch = normalizedPath.match(/^\/programs\/([^/]+)$/);

  if (courseMatch) {
    return { view: 'courses', courseSlug: decodeURIComponent(courseMatch[1]) };
  }

  const view = Object.entries(routePaths).find(([, path]) => path === normalizedPath)?.[0];
  return { view: view || 'notFound', courseSlug: null };
};

const getEnrollmentSelection = (search: string) => {
  const params = new URLSearchParams(search);
  return {
    courseId: params.get('course'),
    packageName: params.get('package')
  };
};

export default function App() {
  const [location, setLocation] = useState(() => `${window.location.pathname}${window.location.search}`);
  const locationRef = useRef(location);
  const pendingEnrollmentRef = useRef<{ courseId: string; packageName: string } | null>(null);
  const initialSelection = getEnrollmentSelection(window.location.search);
  const [preselectedCourseId, setPreselectedCourseId] = useState<string | null>(initialSelection.courseId);
  const [preselectedPackageName, setPreselectedPackageName] = useState<string | null>(initialSelection.packageName);
  const [installNoticeVisible, setInstallNoticeVisible] = useState(false);
  const [installMessage, setInstallMessage] = useState('Install Handlers Academy on your device.');
  const installPromptRef = useRef<DeferredInstallPrompt | null>(null);
  const installNoticeTimerRef = useRef<number | null>(null);

  const showInstallNotice = useCallback((message?: string) => {
    if (message) setInstallMessage(message);
    setInstallNoticeVisible(true);
    if (installNoticeTimerRef.current !== null) {
      window.clearTimeout(installNoticeTimerRef.current);
    }
    installNoticeTimerRef.current = window.setTimeout(() => {
      setInstallNoticeVisible(false);
      installNoticeTimerRef.current = null;
    }, 5000);
  }, []);

  const handleInstallApp = useCallback(async () => {
    const installPrompt = installPromptRef.current;
    if (!installPrompt) {
      showInstallNotice('In Chrome, open the menu and choose “Install app” or “Add to Home screen”.');
      return;
    }

    installPromptRef.current = null;
    try {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setInstallNoticeVisible(false);
      }
    } catch (error) {
      console.error('Unable to open the app install prompt.', error);
      showInstallNotice('To install, open the browser menu and choose “Install app”.');
    }
  }, [showInstallNotice]);

  const { view: currentView, courseSlug: selectedCourseSlug } = getRoute(new URL(location, window.location.origin).pathname);

  const navigateToPath = (path: string) => {
    const currentPath = `${window.location.pathname}${window.location.search}`;
    if (path !== currentPath) {
      window.history.pushState(null, '', path);
    }

    locationRef.current = path;
    setLocation(path);
    const selection = getEnrollmentSelection(new URL(path, window.location.origin).search);
    setPreselectedCourseId(selection.courseId);
    setPreselectedPackageName(selection.packageName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const setCurrentView = (view: string) => {
    if (view === 'courses') {
      const currentRoute = getRoute(new URL(locationRef.current, window.location.origin).pathname);
      navigateToPath(currentRoute.courseSlug
        ? `/programs/${encodeURIComponent(currentRoute.courseSlug)}`
        : routePaths.courses);
      return;
    }

    if (view === 'enroll' && pendingEnrollmentRef.current) {
      const params = new URLSearchParams({
        course: pendingEnrollmentRef.current.courseId,
        package: pendingEnrollmentRef.current.packageName
      });
      pendingEnrollmentRef.current = null;
      navigateToPath(`${routePaths.enroll}?${params.toString()}`);
      return;
    }

    navigateToPath(routePaths[view] || `/${view}`);
  };

  const setSelectedCourseSlug = (slug: string | null) => {
    const currentRoute = getRoute(new URL(locationRef.current, window.location.origin).pathname);
    if (slug) {
      navigateToPath(`/programs/${encodeURIComponent(slug)}`);
    } else if (currentRoute.courseSlug) {
      navigateToPath(routePaths.courses);
    }
  };

  const handleSelectCourseAndPackage = (courseId: string, packageName: string) => {
    setPreselectedCourseId(courseId);
    setPreselectedPackageName(packageName);
    pendingEnrollmentRef.current = { courseId, packageName };
  };

  useEffect(() => {
    const handlePopState = () => {
      const nextLocation = `${window.location.pathname}${window.location.search}`;
      locationRef.current = nextLocation;
      setLocation(nextLocation);
      const selection = getEnrollmentSelection(window.location.search);
      setPreselectedCourseId(selection.courseId);
      setPreselectedPackageName(selection.packageName);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch((error: unknown) => {
        console.error('Unable to register the app service worker.', error);
      });
    }

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      installPromptRef.current = event as DeferredInstallPrompt;
    };
    const handleAppInstalled = () => {
      installPromptRef.current = null;
      setInstallNoticeVisible(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    const isSmallAndroid = window.matchMedia('(max-width: 767px)').matches
      && /Android/i.test(navigator.userAgent);
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches
      || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    const noticeWasShown = sessionStorage.getItem('handlers-install-notice-shown') === 'true';

    if (isSmallAndroid && !isStandalone && !noticeWasShown) {
      sessionStorage.setItem('handlers-install-notice-shown', 'true');
      const showTimer = window.setTimeout(() => showInstallNotice(), 700);
      return () => {
        window.clearTimeout(showTimer);
        window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
        window.removeEventListener('appinstalled', handleAppInstalled);
        if (installNoticeTimerRef.current !== null) window.clearTimeout(installNoticeTimerRef.current);
      };
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      if (installNoticeTimerRef.current !== null) window.clearTimeout(installNoticeTimerRef.current);
    };
  }, [showInstallNotice]);

  useEffect(() => {
    const course = selectedCourseSlug
      ? getStoredCourses().find((item) => item.slug === selectedCourseSlug)
      : undefined;
    const pageTitles: Record<string, string> = {
      home: 'Handlers Academy | Practical Digital Skills Training in Uganda',
      courses: course ? `${course.title} | Handlers Academy` : 'Programs | Handlers Academy',
      about: 'About Handlers Academy',
      contact: 'Contact & Location | Handlers Academy',
      enroll: 'Enroll | Handlers Academy',
      dashboard: 'Student Portal | Handlers Academy',
      admin: 'Staff Portal | Handlers Academy',
      notFound: 'Page Not Found | Handlers Academy'
    };
    document.title = pageTitles[currentView] || pageTitles.notFound;
  }, [currentView, selectedCourseSlug]);

  return (
    <div className="relative isolate min-h-screen font-sans text-slate-900 selection:bg-blue-600 selection:text-white">
      <div className="relative z-10 flex min-h-screen flex-col pb-24 lg:pb-0">
        <Navbar
          currentView={currentView}
          setCurrentView={setCurrentView}
        />
        <a
          href="/enroll"
          onClick={(event) => {
            event.preventDefault();
            setCurrentView('enroll');
          }}
          className="admissions-marquee block h-10 overflow-hidden bg-[#2563EB] text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
          aria-label="Apply now for the January 2027 intake"
        >
          <span className="admissions-marquee-track flex h-full w-max items-center">
            {[0, 1, 2, 3].map((item) => (
              <span key={item} aria-hidden={item > 0} className="px-8 text-xs font-semibold tracking-wide">
                Admissions open — Apply now for January 2027 · Kazo, Wakiso
                <span className="mx-6 text-white/75">✦</span>
              </span>
            ))}
          </span>
        </a>

        <main className="flex-1">
          {currentView === 'home' && (
            <HomeView
              setCurrentView={setCurrentView}
              setSelectedCourseSlug={setSelectedCourseSlug}
            />
          )}

          {currentView === 'courses' && (
            <CoursesView
              selectedCourseSlug={selectedCourseSlug}
              setSelectedCourseSlug={setSelectedCourseSlug}
              setCurrentView={setCurrentView}
              onSelectCourseAndPackage={handleSelectCourseAndPackage}
            />
          )}

          {currentView === 'enroll' && (
            <EnrollmentView
              preselectedCourseId={preselectedCourseId}
              preselectedPackageName={preselectedPackageName}
              setCurrentView={setCurrentView}
            />
          )}

          {currentView === 'about' && <AboutView />}
          {currentView === 'contact' && <ContactView />}
          {currentView === 'dashboard' && <StudentDashboard setCurrentView={setCurrentView} />}
          {currentView === 'admin' && <AdminDashboard />}
          {currentView === 'notFound' && (
            <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
              <h1 className="text-3xl font-bold text-slate-900">Page not found</h1>
              <p className="text-sm text-slate-600">The page you’re looking for doesn’t exist.</p>
              <button
                onClick={() => setCurrentView('home')}
                className="rounded-full bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white"
              >
                Back to Home
              </button>
            </section>
          )}
        </main>

        <Footer
          setCurrentView={setCurrentView}
          onInstallApp={handleInstallApp}
        />
      </div>
      <a
        href="https://wa.me/256743160506?text=Hello%20Handlers%20Academy"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Handlers Academy on WhatsApp"
        className="fixed bottom-24 right-4 z-[55] flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 sm:h-12 sm:w-auto sm:gap-2 sm:px-4 lg:bottom-6 lg:right-6"
      >
        <MessageCircle className="h-5 w-5 shrink-0" />
        <span className="hidden text-xs font-semibold sm:inline">WhatsApp</span>
      </a>
      <AIAssistantButton setCurrentView={setCurrentView} />
      {installNoticeVisible && (
        <div
          role="status"
          className="fixed inset-x-3 top-28 z-[75] mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl md:hidden"
        >
          <Download className="h-5 w-5 shrink-0 text-blue-800" />
          <p className="flex-1 text-xs font-medium leading-relaxed text-slate-700">{installMessage}</p>
          <button
            type="button"
            onClick={handleInstallApp}
            className="min-h-11 shrink-0 rounded-xl bg-[#2563EB] px-3 text-xs font-semibold text-white"
          >
            Install
          </button>
          <button
            type="button"
            aria-label="Dismiss install notice"
            onClick={() => setInstallNoticeVisible(false)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

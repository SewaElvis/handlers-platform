/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { CoursesView } from './components/CoursesView';
import { EnrollmentView } from './components/EnrollmentView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { StudentDashboard } from './components/StudentDashboard';
import { AdminDashboard } from './components/AdminDashboard';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedCourseSlug, setSelectedCourseSlug] = useState<string | null>(null);
  const [preselectedCourseId, setPreselectedCourseId] = useState<string | null>(null);
  const [preselectedPackageName, setPreselectedPackageName] = useState<string | null>(null);

  const handleSelectCourseAndPackage = (courseId: string, packageName: string) => {
    setPreselectedCourseId(courseId);
    setPreselectedPackageName(packageName);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F0F6FC] font-sans text-slate-900 selection:bg-blue-600 selection:text-white">
      
      {/* White Navigation Bar */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        selectedCourseSlug={selectedCourseSlug}
        setSelectedCourseSlug={setSelectedCourseSlug}
      />

      {/* Main Content Router */}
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

        {currentView === 'about' && (
          <AboutView />
        )}

        {currentView === 'contact' && (
          <ContactView />
        )}

        {currentView === 'dashboard' && (
          <StudentDashboard
            setCurrentView={setCurrentView}
          />
        )}

        {currentView === 'admin' && (
          <AdminDashboard />
        )}
      </main>

      {/* Footer */}
      <Footer
        setCurrentView={setCurrentView}
        setSelectedCourseSlug={setSelectedCourseSlug}
      />

    </div>
  );
}

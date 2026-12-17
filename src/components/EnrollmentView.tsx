import React, { useEffect, useState } from 'react';
import { getStoredCourses } from '../services/storage';
import { createEnrollment } from '../services/enrollments';
import { auth } from '../services/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { Course, Enrollment, CourseFormat } from '../types';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface EnrollmentViewProps {
  preselectedCourseId?: string | null;
  preselectedPackageName?: string | null;
  setCurrentView: (view: string) => void;
}

export const EnrollmentView: React.FC<EnrollmentViewProps> = ({
  preselectedCourseId,
  preselectedPackageName,
  setCurrentView
}) => {
  const courses = getStoredCourses();

  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>(auth.currentUser?.email || '');
  const [courseId, setCourseId] = useState<string>(preselectedCourseId || courses[0]?.id || '');
  const [packageName, setPackageName] = useState<string>(preselectedPackageName || 'Professional');
  const [studyMode, setStudyMode] = useState<CourseFormat>('Hybrid');
  const [experienceNotes, setExperienceNotes] = useState<string>('');
  const [consent, setConsent] = useState<boolean>(false);

  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successEnrollment, setSuccessEnrollment] = useState<Enrollment | null>(null);

  const currentCourse = courses.find(c => c.id === courseId) || courses[0];
  const currentPackage = currentCourse?.packages.find(p => p.name === packageName) || currentCourse?.packages[1] || currentCourse?.packages[0];

  useEffect(() => onAuthStateChanged(auth, (user) => {
    if (user?.email) setEmail((currentEmail) => currentEmail || user.email || '');
    if (user?.displayName) setFullName((currentName) => currentName || user.displayName || '');
  }), []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setErrorMsg('Please agree to be contacted regarding your registration.');
      return;
    }
    setLoading(true);
    setErrorMsg('');

    try {
      const newEnrollment = await createEnrollment({
        courseId: currentCourse.id,
        courseTitle: currentCourse.title,
        packageName: currentPackage.name,
        priceUGX: 0, // negotiated
        fullName,
        phone,
        email,
        location: 'Kazo, Wakiso, Uganda',
        educationLevel: 'Standard',
        experienceLevel: experienceNotes ? 'Some Experience' : 'Complete Beginner',
        cohort: 'Cohort 1 - January 2027',
        paymentOption: 'Negotiated Tuition',
        notes: experienceNotes
      });

      setLoading(false);
      setSuccessEnrollment(newEnrollment);

      confetti({ particleCount: 60, spread: 50, origin: { y: 0.6 } });
    } catch (err) {
      setLoading(false);
      setErrorMsg(err instanceof Error ? `Failed to submit registration: ${err.message}` : 'Failed to submit registration. Please try again.');
    }
  };

  if (successEnrollment) {
    return (
      <div className="flex min-h-[85vh] items-center justify-center px-4 py-8 text-slate-900 sm:py-16">
        <div className="w-full max-w-md space-y-6 rounded-2xl border border-blue-100 bg-white p-5 text-center shadow-xl sm:rounded-3xl sm:p-10">
          <div className="w-16 h-16 bg-blue-100 text-blue-900 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8 stroke-[2]" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-slate-900">Registration Received</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Thank you, <span className="font-semibold text-slate-900">{successEnrollment.fullName}</span>. Your registration for <span className="font-semibold text-slate-900">{successEnrollment.courseTitle}</span> has been submitted for staff review.
            </p>
          </div>

          <div className="bg-[#F8FBFF] border border-blue-100 rounded-2xl p-5 text-left space-y-2 text-xs">
            <div className="flex justify-between text-slate-500">
              <span>Reference Number:</span>
              <span className="font-mono font-bold text-slate-900">{successEnrollment.referenceNo}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Package & Mode:</span>
              <span className="font-semibold text-slate-900">{successEnrollment.packageName} • {studyMode}</span>
            </div>
          </div>

          <p className="text-xs text-slate-500">
            We’ll contact you within 24–48 hours to confirm your place and discuss tuition negotiation for the January 2027 intake.
          </p>

          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => {
                setCurrentView('dashboard');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-12 w-full rounded-xl bg-[#2563EB] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              Go to Student Portal
            </button>
            <button
              onClick={() => setSuccessEnrollment(null)}
              className="min-h-12 w-full rounded-xl bg-slate-100 px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200"
            >
              Submit Another Registration
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-3 py-8 text-slate-900 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-xl space-y-6 sm:space-y-10">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-blue-800 bg-blue-100 px-4 py-1 rounded-full border border-blue-200">
            create · practice · grow
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Enroll at Handlers Academy
          </h1>
          <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
            Admissions for the January 2027 academic intake in Kazo, Wakiso are open. Tuition fees are negotiated during registration.
          </p>
        </div>

        {/* Glass Form Card */}
        <div className="space-y-5 rounded-2xl border border-blue-100 bg-white p-4 shadow-xl sm:space-y-6 sm:rounded-3xl sm:p-8 lg:p-10">
          
          {errorMsg && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3.5 rounded-xl text-xs font-medium">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. David Mukasa"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="min-h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 placeholder-slate-400 transition-all focus:outline-none focus:ring-2 focus:ring-blue-600 sm:text-sm"
              />
            </div>

            {/* Phone / WhatsApp */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Phone / WhatsApp Number *
              </label>
              <input
                type="tel"
                required
                placeholder="e.g. +256 743 160506"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="min-h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 placeholder-slate-400 transition-all focus:outline-none focus:ring-2 focus:ring-blue-600 sm:text-sm"
              />
            </div>

            {/* Email Address */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Email Address *
              </label>
              <input
                type="email"
                required
                placeholder="e.g. david.m@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="min-h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 placeholder-slate-400 transition-all focus:outline-none focus:ring-2 focus:ring-blue-600 sm:text-sm"
              />
            </div>

            {/* Preferred Course */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Preferred Course *
              </label>
              <select
                value={courseId}
                onChange={(e) => setCourseId(e.target.value)}
                className="min-h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base font-semibold text-slate-900 transition-all focus:outline-none focus:ring-2 focus:ring-blue-600 sm:text-sm"
              >
                {courses.map((c: Course) => (
                  <option key={c.id} value={c.id} className="bg-white text-slate-900">
                    {c.title} ({c.duration})
                  </option>
                ))}
              </select>
            </div>

            {/* Preferred Package */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Preferred Package Tier *
              </label>
              <div className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-3 sm:gap-3">
                {['Foundation', 'Professional', 'Mastery'].map((pkg) => (
                  <button
                    key={pkg}
                    type="button"
                    onClick={() => setPackageName(pkg)}
                    className={`min-h-12 rounded-xl border px-3 py-2 text-xs font-semibold leading-tight transition-all ${
                      packageName === pkg
                        ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {pkg}
                  </button>
                ))}
              </div>
            </div>

            {/* Preferred Study Mode */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Preferred Study Mode *
              </label>
              <div className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-3 sm:gap-3">
                {(['Online', 'In-person (Kazo, Wakiso)', 'Hybrid'] as CourseFormat[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setStudyMode(mode)}
                    className={`min-h-12 rounded-xl border px-3 py-2 text-xs font-semibold leading-tight transition-all ${
                      studyMode === mode
                        ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Previous Experience or Notes */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Experience, Goals or Tuition Negotiation Notes (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Mention your background or any questions about tuition negotiation..."
                value={experienceNotes}
                onChange={(e) => setExperienceNotes(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 placeholder-slate-400 transition-all focus:outline-none focus:ring-2 focus:ring-blue-600 sm:text-sm"
              ></textarea>
            </div>

            {/* Consent Checkbox */}
            <div className="flex items-start gap-3 pt-2">
              <input
                type="checkbox"
                id="consent"
                required
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
              />
              <label htmlFor="consent" className="text-xs text-slate-600 leading-relaxed cursor-pointer">
                I agree to be contacted by Handlers Academy regarding my registration and admission updates for January 2027.
              </label>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#1D4ED8]"
              >
                {loading ? 'Submitting Registration...' : 'Submit Registration'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </form>

          <div className="text-center pt-2 border-t border-slate-200">
            <p className="text-xs text-slate-500">
              We’ll contact you within 24–48 hours to confirm your place and discuss tuition.
            </p>
          </div>

        </div>

        {/* Contact info footer */}
        <div className="text-center space-y-1 text-xs text-slate-500">
          <p>Handlers Academy • Kazo, Wakiso, Uganda</p>
          <p>Phone: +256 743 160506 | Email: handlers927@gmail.com</p>
        </div>

      </div>
    </div>
  );
};

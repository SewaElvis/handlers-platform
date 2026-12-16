import React, { useState } from 'react';
import { getStoredCourses, addEnrollment } from '../services/storage';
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
  const [email, setEmail] = useState<string>('');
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setErrorMsg('Please agree to be contacted regarding your registration.');
      return;
    }
    setLoading(true);
    setErrorMsg('');

    try {
      const newEnrollment = addEnrollment({
        courseId: currentCourse.id,
        courseTitle: currentCourse.title,
        packageName: currentPackage.name,
        priceUGX: currentPackage.priceUGX,
        fullName,
        phone,
        email,
        location: 'Kampala, Uganda',
        educationLevel: 'Standard',
        experienceLevel: experienceNotes ? 'Some Experience' : 'Complete Beginner',
        cohort: 'Cohort 1 - February 2027',
        paymentOption: '50% Deposit',
        notes: experienceNotes
      });

      const formData = new FormData();
      formData.append('access_key', 'aec7ef37-e6b3-47dd-a701-7d798d727686');
      formData.append('subject', `Handlers Academy 2027 Registration: ${currentCourse.title}`);
      formData.append('name', fullName);
      formData.append('email', email);
      formData.append('phone', phone);
      formData.append('message', `Course: ${currentCourse.title}\nPackage: ${packageName}\nStudy Mode: ${studyMode}\nNotes: ${experienceNotes}\nRef: ${newEnrollment.referenceNo}`);

      fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData }).catch(() => {});

      setLoading(false);
      setSuccessEnrollment(newEnrollment);

      confetti({ particleCount: 60, spread: 50, origin: { y: 0.6 } });
    } catch (err) {
      setLoading(false);
      setErrorMsg('Failed to submit registration. Please try again.');
    }
  };

  if (successEnrollment) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center py-16 px-4 bg-black text-white">
        <div className="max-w-md w-full bg-neutral-900/80 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 bg-white/10 text-white rounded-full flex items-center justify-center mx-auto border border-white/20">
            <CheckCircle2 className="w-8 h-8 stroke-[1.5]" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-white">Registration Received</h2>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Thank you, <span className="font-semibold text-white">{successEnrollment.fullName}</span>. Your registration for <span className="font-semibold text-white">{successEnrollment.courseTitle}</span> has been securely recorded.
            </p>
          </div>

          <div className="bg-black/60 border border-white/10 rounded-2xl p-5 text-left space-y-2 text-xs">
            <div className="flex justify-between text-neutral-400">
              <span>Reference Number:</span>
              <span className="font-mono font-bold text-white">{successEnrollment.referenceNo}</span>
            </div>
            <div className="flex justify-between text-neutral-400">
              <span>Package & Mode:</span>
              <span className="font-semibold text-white">{successEnrollment.packageName} • {studyMode}</span>
            </div>
          </div>

          <p className="text-xs text-neutral-500">
            We’ll contact you within 24–48 hours to confirm your place for the 2027 intake.
          </p>

          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => {
                setCurrentView('dashboard');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full bg-white hover:bg-neutral-200 text-black font-semibold py-3 rounded-xl text-xs transition-colors"
            >
              Go to Student Portal
            </button>
            <button
              onClick={() => setSuccessEnrollment(null)}
              className="w-full bg-neutral-800 hover:bg-neutral-700 text-white font-semibold py-2.5 rounded-xl text-xs transition-colors"
            >
              Submit Another Registration
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-black text-white">
      <div className="max-w-xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="inline-block text-[11px] font-medium uppercase tracking-widest text-neutral-400 bg-white/10 px-4 py-1 rounded-full border border-white/10">
            create · practice · grow
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-white">
            Enroll at Handlers Academy
          </h1>
          <p className="text-neutral-400 text-sm max-w-md mx-auto leading-relaxed">
            Admissions for the 2027 academic intake are officially open in Kampala.
          </p>
        </div>

        {/* Glass Form Card */}
        <div className="bg-neutral-900/70 backdrop-blur-3xl border border-white/15 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6">
          
          {errorMsg && (
            <div className="bg-neutral-800 border border-neutral-700 text-neutral-200 p-3.5 rounded-xl text-xs font-medium">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-neutral-300 uppercase tracking-wider">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. David Mukasa"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-3 bg-black/60 border border-white/15 rounded-xl text-sm text-white placeholder-neutral-600 focus:outline-none focus:ring-1 focus:ring-white transition-all"
              />
            </div>

            {/* Phone / WhatsApp */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-neutral-300 uppercase tracking-wider">
                Phone / WhatsApp Number *
              </label>
              <input
                type="tel"
                required
                placeholder="e.g. +256 743 160506"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 bg-black/60 border border-white/15 rounded-xl text-sm text-white placeholder-neutral-600 focus:outline-none focus:ring-1 focus:ring-white transition-all"
              />
            </div>

            {/* Email Address */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-neutral-300 uppercase tracking-wider">
                Email Address *
              </label>
              <input
                type="email"
                required
                placeholder="e.g. david.m@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-black/60 border border-white/15 rounded-xl text-sm text-white placeholder-neutral-600 focus:outline-none focus:ring-1 focus:ring-white transition-all"
              />
            </div>

            {/* Preferred Course */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-neutral-300 uppercase tracking-wider">
                Preferred Course *
              </label>
              <select
                value={courseId}
                onChange={(e) => setCourseId(e.target.value)}
                className="w-full px-4 py-3 bg-black/60 border border-white/15 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-white transition-all font-medium"
              >
                {courses.map((c: Course) => (
                  <option key={c.id} value={c.id} className="bg-neutral-900 text-white">
                    {c.title} ({c.duration})
                  </option>
                ))}
              </select>
            </div>

            {/* Preferred Package */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-neutral-300 uppercase tracking-wider">
                Preferred Package Tier *
              </label>
              <div className="grid grid-cols-3 gap-3">
                {['Foundation', 'Professional', 'Mastery'].map((pkg) => (
                  <button
                    key={pkg}
                    type="button"
                    onClick={() => setPackageName(pkg)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-medium transition-all border ${
                      packageName === pkg
                        ? 'bg-white text-black border-white shadow-sm'
                        : 'bg-black/60 text-neutral-300 border-white/15 hover:bg-neutral-800'
                    }`}
                  >
                    {pkg}
                  </button>
                ))}
              </div>
            </div>

            {/* Preferred Study Mode */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-neutral-300 uppercase tracking-wider">
                Preferred Study Mode *
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(['Online', 'In-person (Kampala)', 'Hybrid'] as CourseFormat[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setStudyMode(mode)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-medium transition-all border ${
                      studyMode === mode
                        ? 'bg-white text-black border-white shadow-sm'
                        : 'bg-black/60 text-neutral-300 border-white/15 hover:bg-neutral-800'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Previous Experience or Notes */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-neutral-300 uppercase tracking-wider">
                Previous Experience or Notes (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Tell us briefly about your background or any specific learning goals..."
                value={experienceNotes}
                onChange={(e) => setExperienceNotes(e.target.value)}
                className="w-full px-4 py-3 bg-black/60 border border-white/15 rounded-xl text-sm text-white placeholder-neutral-600 focus:outline-none focus:ring-1 focus:ring-white transition-all resize-none"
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
                className="mt-1 w-4 h-4 rounded border-neutral-700 bg-black text-white focus:ring-0"
              />
              <label htmlFor="consent" className="text-xs text-neutral-400 leading-relaxed cursor-pointer">
                I agree to be contacted by Handlers Academy regarding my registration and admission updates for 2027.
              </label>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-white hover:bg-neutral-200 text-black font-semibold py-4 rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                {loading ? 'Submitting Registration...' : 'Submit Registration'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </form>

          <div className="text-center pt-2 border-t border-white/10">
            <p className="text-xs text-neutral-500">
              We’ll contact you within 24–48 hours to confirm your place.
            </p>
          </div>

        </div>

        {/* Contact info footer */}
        <div className="text-center space-y-1 text-xs text-neutral-500">
          <p>Handlers Academy • Kampala, Uganda</p>
          <p>Phone: +256 743 160506 | Email: handlers927@gmail.com</p>
        </div>

      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { subscribeToStudentEnrollments } from '../services/enrollments';
import { Enrollment } from '../types';
import { User, LogOut } from 'lucide-react';
import { auth, getAccountRole } from '../services/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut, type User as FirebaseUser } from 'firebase/auth';

interface StudentDashboardProps {
  setCurrentView: (view: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ setCurrentView }) => {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(auth.currentUser);
  const [hasStudentRole, setHasStudentRole] = useState<boolean>(false);
  const [checkingRole, setCheckingRole] = useState<boolean>(true);
  const [isSignUp, setIsSignUp] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [enrollmentsLoading, setEnrollmentsLoading] = useState<boolean>(false);
  const [enrollmentError, setEnrollmentError] = useState<string>('');

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setCheckingRole(true);
      setHasStudentRole(false);
      setAuthError('');

      if (!user) {
        setCheckingRole(false);
        return;
      }

      getAccountRole(user).then((role) => {
        if (auth.currentUser?.uid === user.uid) setHasStudentRole(role === 'student');
      }).catch((err: unknown) => {
        if (auth.currentUser?.uid === user.uid) {
          setAuthError(err instanceof Error ? err.message : 'Unable to verify student access.');
        }
      }).finally(() => {
        if (auth.currentUser?.uid === user.uid) setCheckingRole(false);
      });
    });
    return () => unsubscribe();
  }, []);

  React.useEffect(() => {
    if (!currentUser?.email || !hasStudentRole) {
      setEnrollments([]);
      setEnrollmentsLoading(false);
      return;
    }

    setEnrollmentsLoading(true);
    setEnrollmentError('');
    return subscribeToStudentEnrollments(currentUser.email, (studentEnrollments) => {
      setEnrollments(studentEnrollments);
      setEnrollmentsLoading(false);
    }, (err) => {
      setEnrollmentError(err.message);
      setEnrollmentsLoading(false);
    });
  }, [currentUser?.email, hasStudentRole]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setAuthError('');
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      setLoading(false);
    } catch (err: any) {
      setLoading(false);
      setAuthError(err.message || 'Authentication failed.');
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setAuthError('');
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      setLoading(false);
    } catch (err: any) {
      setLoading(false);
      setAuthError(err.message || 'Google sign-in failed.');
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  if (checkingRole) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center px-4 text-slate-900">
        <p className="text-sm font-medium">Checking account access...</p>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="auth-page-background min-h-[85vh] flex items-center justify-center py-20 px-4 text-slate-900">
        <div className="max-w-md w-full bg-white border border-blue-100 rounded-3xl p-8 sm:p-10 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-xl bg-[#2563EB] text-white flex items-center justify-center mx-auto shadow-sm">
              <User className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Student Portal</h2>
            <p className="text-xs text-slate-500">
              {isSignUp ? 'Create your student account' : 'Sign in to access your enrollment'}
            </p>
          </div>

          {authError && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3 rounded-xl text-xs font-medium">
              {authError}
            </div>
          )}

          {/* Google Sign In Button */}
          <button
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full bg-white hover:bg-slate-50 text-slate-800 font-semibold py-3.5 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-3 border border-slate-200 shadow-sm"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
            </svg>
            <span>Continue with Google</span>
          </button>

          <div className="flex items-center gap-4 text-slate-400 text-xs my-2">
            <div className="flex-1 h-px bg-slate-200"></div>
            <span>or email</span>
            <div className="flex-1 h-px bg-slate-200"></div>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700 uppercase">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700 uppercase">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-3.5 rounded-xl text-xs transition-all shadow-sm"
            >
              {loading ? 'Please wait...' : isSignUp ? 'Sign Up with Email' : 'Sign In with Email'}
            </button>
          </form>

          <div className="text-center pt-2 border-t border-slate-200">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-xs text-blue-800 font-semibold hover:underline"
            >
              {isSignUp ? 'Already have an account? Sign In' : 'Need a student account? Sign Up'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!hasStudentRole) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center py-20 px-4 text-slate-900">
        <div className="max-w-md w-full bg-white border border-blue-100 rounded-3xl p-8 shadow-xl space-y-5 text-center">
          <User className="w-10 h-10 text-rose-600 mx-auto" />
          <h2 className="text-xl font-bold">Student access required</h2>
          <p className="text-sm text-slate-600">
            This account is not assigned the student role.
          </p>
          {authError && <p className="text-xs text-rose-700">{authError}</p>}
          <button
            onClick={handleLogout}
            className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-5 py-3 rounded-xl text-xs transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 text-slate-900">
      <div className="max-w-4xl mx-auto space-y-10">
        
        <div className="bg-white border border-blue-100 rounded-3xl p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs text-blue-800 font-semibold uppercase tracking-wider">Student Account</span>
            <h1 className="text-xl font-bold text-slate-900">{currentUser.email}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentView('enroll')}
              className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-4 py-2 rounded-xl text-xs transition-colors"
            >
              New Registration
            </button>
            <button
              onClick={handleLogout}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-4 py-2 rounded-xl text-xs transition-colors flex items-center gap-2"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        <div className="bg-white border border-blue-100 rounded-3xl p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <h3 className="text-lg font-bold text-slate-900">Your Registrations</h3>
            <p className="text-xs text-slate-500">Staff decisions appear here as soon as they are updated.</p>
          </div>

          {enrollmentError && (
            <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
              Unable to load your registrations: {enrollmentError}
            </p>
          )}

          {enrollmentsLoading ? (
            <p className="text-sm text-slate-500">Loading your registrations...</p>
          ) : enrollments.length ? (
            <div className="space-y-4">
              {enrollments.map((enrollment) => (
                <article key={enrollment.id} className="rounded-2xl border border-blue-100 bg-[#F8FBFF] p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900">{enrollment.courseTitle}</h4>
                      <p className="mt-1 text-xs text-slate-600">
                        {enrollment.packageName} package · Reference {enrollment.referenceNo}
                      </p>
                    </div>
                    <span className="w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold capitalize text-blue-900">
                      {enrollment.status}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="space-y-4 text-sm text-slate-600">
              <p>No registration was found for this account email.</p>
              <button
                onClick={() => setCurrentView('enroll')}
                className="rounded-xl bg-[#2563EB] px-5 py-3 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
              >
                Start a Registration
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

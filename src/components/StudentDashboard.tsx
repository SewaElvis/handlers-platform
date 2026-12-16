import React, { useState } from 'react';
import { getStoredEnrollments } from '../services/storage';
import { Enrollment } from '../types';
import { User, BookOpen, Award, LogOut } from 'lucide-react';
import { auth } from '../services/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from 'firebase/auth';

interface StudentDashboardProps {
  setCurrentView: (view: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ setCurrentView }) => {
  const [currentUser, setCurrentUser] = useState<any>(auth.currentUser);
  const [isSignUp, setIsSignUp] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const allEnrollments = getStoredEnrollments();
  const [activeEnrollment] = useState<Enrollment | null>(allEnrollments[0] || null);

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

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

  if (!currentUser) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center py-20 px-4 bg-black text-white">
        <div className="max-w-md w-full bg-neutral-900/85 backdrop-blur-3xl border border-white/15 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-xl bg-white/10 text-white flex items-center justify-center mx-auto border border-white/20">
              <User className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-semibold text-white">Student Portal</h2>
            <p className="text-xs text-neutral-400">
              {isSignUp ? 'Create your student account' : 'Sign in to access your enrollment'}
            </p>
          </div>

          {authError && (
            <div className="bg-neutral-800 border border-neutral-700 text-neutral-200 p-3 rounded-xl text-xs">
              {authError}
            </div>
          )}

          {/* Google Sign In Button */}
          <button
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full bg-white hover:bg-neutral-200 text-black font-semibold py-3.5 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-3 shadow-sm"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
            </svg>
            <span>Continue with Google</span>
          </button>

          <div className="flex items-center gap-4 text-neutral-500 text-xs my-2">
            <div className="flex-1 h-px bg-white/10"></div>
            <span>or email</span>
            <div className="flex-1 h-px bg-white/10"></div>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            <div className="space-y-1">
              <label className="block text-xs text-neutral-400 uppercase">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-black/60 border border-white/15 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-white"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs text-neutral-400 uppercase">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-black/60 border border-white/15 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-white"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-neutral-800 hover:bg-neutral-700 text-white font-semibold py-3.5 rounded-xl text-xs transition-all border border-white/10"
            >
              {loading ? 'Please wait...' : isSignUp ? 'Sign Up with Email' : 'Sign In with Email'}
            </button>
          </form>

          <div className="text-center pt-2 border-t border-white/10">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-xs text-neutral-300 hover:text-white"
            >
              {isSignUp ? 'Already have an account? Sign In' : 'Need a student account? Sign Up'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-black text-white">
      <div className="max-w-4xl mx-auto space-y-10">
        
        <div className="bg-neutral-900/70 backdrop-blur-3xl border border-white/15 rounded-3xl p-8 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs text-neutral-400 uppercase tracking-wider">Student Account</span>
            <h1 className="text-xl font-semibold text-white">{currentUser.email}</h1>
          </div>
          <button
            onClick={handleLogout}
            className="bg-neutral-800 hover:bg-neutral-700 text-white font-medium px-4 py-2 rounded-xl text-xs transition-colors self-start flex items-center gap-2"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>

        <div className="bg-neutral-900/70 backdrop-blur-3xl border border-white/15 rounded-3xl p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h3 className="text-lg font-semibold text-white">2027 Enrollment Status</h3>
              <p className="text-xs text-neutral-400">Reference: {activeEnrollment?.referenceNo}</p>
            </div>
            <span className="bg-white/10 text-white font-semibold px-3 py-1 rounded-full text-xs border border-white/20">
              Confirmed
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="bg-black/40 p-4 rounded-2xl border border-white/10">
              <span className="text-xs text-neutral-500 block">Enrolled Program</span>
              <span className="font-semibold text-white text-base">{activeEnrollment?.courseTitle}</span>
            </div>
            <div className="bg-black/40 p-4 rounded-2xl border border-white/10">
              <span className="text-xs text-neutral-500 block">Package Tier</span>
              <span className="font-semibold text-white text-base">{activeEnrollment?.packageName}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

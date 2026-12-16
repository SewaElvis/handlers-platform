import React, { useState } from 'react';
import { getStoredEnrollments, updateEnrollmentStatus, getStoredCourses } from '../services/storage';
import { Enrollment, Course } from '../types';
import { Shield, Search, Download, LogOut } from 'lucide-react';
import { auth } from '../services/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from 'firebase/auth';

export const AdminDashboard: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<any>(auth.currentUser);
  const [isSignUp, setIsSignUp] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const [enrollments, setEnrollments] = useState<Enrollment[]>(getStoredEnrollments());
  const [courses] = useState<Course[]>(getStoredCourses());
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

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
      setAuthError(err.message || 'Staff authentication failed.');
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

  const filteredEnrollments = enrollments.filter(en => {
    const matchesStatus = statusFilter === 'all' || en.status === statusFilter;
    const matchesQuery = en.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         en.referenceNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         en.courseTitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  const totalEnrollmentsCount = enrollments.length;
  const paidEnrollmentsCount = enrollments.filter(en => en.status === 'paid' || en.status === 'confirmed').length;

  const handleStatusChange = (id: string, newStatus: Enrollment['status']) => {
    const updated = updateEnrollmentStatus(id, newStatus);
    setEnrollments(updated);
  };

  const exportCSV = () => {
    const headers = ['Reference', 'Name', 'Phone', 'Email', 'Course', 'Package', 'Status', 'Date'];
    const rows = enrollments.map(en => [
      en.referenceNo,
      en.fullName,
      en.phone,
      en.email,
      en.courseTitle,
      en.packageName,
      en.status,
      en.createdAt
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `handlers_academy_staff_export.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!currentUser) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center py-20 px-4 bg-[#F0F6FC] text-slate-900">
        <div className="max-w-md w-full bg-white border border-blue-100 rounded-3xl p-8 sm:p-10 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-xl bg-[#0A1F44] text-white flex items-center justify-center mx-auto shadow-sm">
              <Shield className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Staff Portal</h2>
            <p className="text-xs text-slate-500">
              {isSignUp ? 'Create staff account' : 'Sign in to access management'}
            </p>
          </div>

          {authError && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3 rounded-xl text-xs font-medium">
              {authError}
            </div>
          )}

          {/* Google Sign In */}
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
            <span>Staff Continue with Google</span>
          </button>

          <div className="flex items-center gap-4 text-slate-400 text-xs my-2">
            <div className="flex-1 h-px bg-slate-200"></div>
            <span>or email</span>
            <div className="flex-1 h-px bg-slate-200"></div>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700 uppercase">Staff Email</label>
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
              className="w-full bg-[#0A1F44] hover:bg-[#0D2A5C] text-white font-semibold py-3.5 rounded-xl text-xs transition-all shadow-sm"
            >
              {loading ? 'Please wait...' : isSignUp ? 'Create Staff Account' : 'Sign In with Email'}
            </button>
          </form>

          <div className="text-center pt-2 border-t border-slate-200">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-xs text-blue-800 font-semibold hover:underline"
            >
              {isSignUp ? 'Already have credentials? Sign In' : 'Need staff registration? Sign Up'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-[#F0F6FC] text-slate-900">
      <div className="max-w-7xl mx-auto space-y-10">
        
        <div className="bg-white border border-blue-100 rounded-3xl p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="bg-blue-100 text-blue-900 text-[10px] font-semibold px-3 py-1 rounded-full uppercase">
              Staff Portal ({currentUser.email})
            </span>
            <h1 className="text-3xl font-bold text-slate-900">Handlers Academy Management</h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={exportCSV}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 border border-slate-200 transition-colors"
            >
              <Download className="w-4 h-4 text-blue-700" />
              Export CSV
            </button>
            <button
              onClick={handleLogout}
              className="bg-[#0A1F44] hover:bg-[#0D2A5C] text-white font-medium px-4 py-2.5 rounded-xl text-xs transition-colors flex items-center gap-2 shadow-sm"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-blue-100 shadow-sm space-y-1">
            <span className="text-xs text-slate-500 font-semibold uppercase">Total Enrollments</span>
            <div className="text-3xl font-bold text-slate-900">{totalEnrollmentsCount}</div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-blue-100 shadow-sm space-y-1">
            <span className="text-xs text-slate-500 font-semibold uppercase">Confirmed Registrations</span>
            <div className="text-3xl font-bold text-blue-700">{paidEnrollmentsCount}</div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-blue-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search applicants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full sm:w-auto p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="paid">Paid</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="bg-white rounded-3xl border border-blue-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase border-b border-slate-200">
                  <th className="p-4">Reference & Student</th>
                  <th className="p-4">Program & Package</th>
                  <th className="p-4">Contact</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredEnrollments.map((en) => (
                  <tr key={en.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4">
                      <span className="font-mono text-slate-400 block">{en.referenceNo}</span>
                      <span className="font-bold text-slate-900 text-sm block mt-0.5">{en.fullName}</span>
                    </td>
                    <td className="p-4">
                      <span className="font-bold text-slate-900 block">{en.courseTitle}</span>
                      <span className="text-slate-500 block">{en.packageName} Tier</span>
                    </td>
                    <td className="p-4 space-y-0.5">
                      <span className="block text-slate-800">{en.phone}</span>
                      <span className="block text-slate-500">{en.email}</span>
                    </td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase bg-blue-100 text-blue-900">
                        {en.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <select
                        value={en.status}
                        onChange={(e) => handleStatusChange(en.id, e.target.value as any)}
                        className="p-1.5 bg-slate-100 border border-slate-200 rounded-lg text-xs font-semibold text-slate-900"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="paid">Paid</option>
                        <option value="completed">Completed</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

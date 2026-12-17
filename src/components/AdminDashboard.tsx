import React, { useState } from 'react';
import { getStoredCourses } from '../services/storage';
import { subscribeToStaffEnrollments, updateEnrollmentStatus } from '../services/enrollments';
import { Enrollment, Course } from '../types';
import { Shield, Search, Download, LogOut } from 'lucide-react';
import { staffAuth, staffDb } from '../services/firebase';
import { signInWithEmailAndPassword, onAuthStateChanged, signOut, type User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

export const AdminDashboard: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(staffAuth.currentUser);
  const [hasStaffAccess, setHasStaffAccess] = useState<boolean>(false);
  const [checkingStaffAccess, setCheckingStaffAccess] = useState<boolean>(true);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [courses] = useState<Course[]>(getStoredCourses());
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [updatingEnrollmentId, setUpdatingEnrollmentId] = useState<string | null>(null);

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(staffAuth, (user) => {
      setCurrentUser(user);
      setAuthError('');
    });
    return () => unsubscribe();
  }, []);

  React.useEffect(() => {
    if (!currentUser || !currentUser.providerData.some((provider) => provider.providerId === 'password')) {
      setHasStaffAccess(false);
      setCheckingStaffAccess(false);
      setEnrollments([]);
      return;
    }

    let active = true;
    setHasStaffAccess(false);
    setCheckingStaffAccess(true);
    setEnrollments([]);
    getDoc(doc(staffDb, 'staff', currentUser.uid)).then((staffRecord) => {
      if (active) setHasStaffAccess(staffRecord.exists() && staffRecord.data().active === true);
    }).catch((err: unknown) => {
      if (active) {
        setHasStaffAccess(false);
        setAuthError(err instanceof Error ? err.message : 'Unable to verify staff access.');
      }
    }).finally(() => {
      if (active) setCheckingStaffAccess(false);
    });

    return () => { active = false; };
  }, [currentUser]);

  React.useEffect(() => {
    if (!currentUser || !hasStaffAccess) {
      setEnrollments([]);
      return;
    }

    return subscribeToStaffEnrollments(setEnrollments, (err) => {
      setAuthError(`Unable to load registrations: ${err.message}`);
    });
  }, [currentUser, hasStaffAccess]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setAuthError('');
    try {
      await signInWithEmailAndPassword(staffAuth, email, password);
      setLoading(false);
    } catch (err: any) {
      setLoading(false);
      setAuthError(err.message || 'Staff authentication failed.');
    }
  };

  const handleLogout = async () => {
    await signOut(staffAuth);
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

  const handleStatusChange = async (id: string, newStatus: Enrollment['status']) => {
    setUpdatingEnrollmentId(id);
    setAuthError('');
    try {
      await updateEnrollmentStatus(id, newStatus);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to update registration status.');
    } finally {
      setUpdatingEnrollmentId(null);
    }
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
      <div className="auth-page-background min-h-[85vh] flex items-center justify-center py-20 px-4 text-slate-900">
        <div className="max-w-md w-full bg-white border border-blue-100 rounded-3xl p-8 sm:p-10 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-xl bg-[#2563EB] text-white flex items-center justify-center mx-auto shadow-sm">
              <Shield className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">Staff Portal</h2>
            <p className="text-xs text-slate-500">
              Sign in with your Firebase staff email and password
            </p>
          </div>

          {authError && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 p-3 rounded-xl text-xs font-medium">
              {authError}
            </div>
          )}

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
              className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-3.5 rounded-xl text-xs transition-all shadow-sm"
            >
              {loading ? 'Please wait...' : 'Sign In with Email'}
            </button>
          </form>

          <p className="border-t border-slate-200 pt-4 text-center text-xs text-slate-500">
            Staff accounts are managed in Firebase Authentication and must be granted access by an administrator.
          </p>
        </div>
      </div>
    );
  }

  if (checkingStaffAccess) {
    return (
      <div className="auth-page-background min-h-[85vh] flex items-center justify-center px-4 text-slate-900">
        <p className="rounded-2xl bg-white/90 px-6 py-4 text-sm font-medium shadow">Checking staff access...</p>
      </div>
    );
  }

  const hasEmailPasswordProvider = currentUser.providerData.some(
    (provider) => provider.providerId === 'password'
  );

  if (!hasEmailPasswordProvider || !hasStaffAccess) {
    return (
      <div className="auth-page-background min-h-[85vh] flex items-center justify-center py-20 px-4 text-slate-900">
        <div className="max-w-md w-full bg-white border border-blue-100 rounded-3xl p-8 sm:p-10 shadow-xl space-y-5 text-center">
          <Shield className="w-10 h-10 text-rose-600 mx-auto" />
          <h2 className="text-xl font-bold">{hasEmailPasswordProvider ? 'Staff access not enabled' : 'Email and password required'}</h2>
          <p className="text-sm text-slate-600">
            {hasEmailPasswordProvider
              ? 'Add an active staff record for this Firebase user to grant access.'
              : 'Staff access requires a Firebase email and password account.'}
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
              className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-medium px-4 py-2.5 rounded-xl text-xs transition-colors flex items-center gap-2 shadow-sm"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {authError && (
          <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
            {authError}
          </div>
        )}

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
                        disabled={updatingEnrollmentId === en.id}
                        onChange={(e) => handleStatusChange(en.id, e.target.value as Enrollment['status'])}
                        aria-label={`Update status for ${en.fullName}`}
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
                {!filteredEnrollments.length && (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-sm text-slate-500">
                      No registrations match the selected filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

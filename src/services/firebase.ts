import { initializeApp, getApps } from 'firebase/app';
import { getAuth, type User } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

export type AccountRole = 'staff' | 'student';

export const getAccountRole = async (user: User): Promise<AccountRole | null> => {
  const { claims } = await user.getIdTokenResult(true);

  if (claims.role === 'staff' || claims.role === 'admin' || claims.admin === true) {
    return 'staff';
  }

  if (claims.role === undefined || claims.role === 'student') {
    return 'student';
  }

  return null;
};

const firebaseConfig = {
  apiKey: "AIzaSyABtl4f26kOTebLmv3jRgekT_7WzvmkjwE",
  authDomain: "handlers-academy-platform.firebaseapp.com",
  projectId: "handlers-academy-platform",
  storageBucket: "handlers-academy-platform.firebasestorage.app",
  messagingSenderId: "900398577773",
  appId: "1:900398577773:web:ca7ad89ceeb69efbada764",
  measurementId: "G-ZZ97DD49HZ"
};

export const app = getApps().find((firebaseApp) => firebaseApp.name === '[DEFAULT]')
  || initializeApp(firebaseConfig);
const staffApp = getApps().find((firebaseApp) => firebaseApp.name === 'handlers-academy-staff')
  || initializeApp(firebaseConfig, 'handlers-academy-staff');
export const auth = getAuth(app);
export const staffAuth = getAuth(staffApp);
export const db = getFirestore(app);
export const staffDb = getFirestore(staffApp);

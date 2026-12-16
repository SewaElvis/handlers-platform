import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyABtl4f26kOTebLmv3jRgekT_7WzvmkjwE",
  authDomain: "handlers-academy-platform.firebaseapp.com",
  projectId: "handlers-academy-platform",
  storageBucket: "handlers-academy-platform.firebasestorage.app",
  messagingSenderId: "900398577773",
  appId: "1:900398577773:web:ca7ad89ceeb69efbada764",
  measurementId: "G-ZZ97DD49HZ"
};

export const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);
export const db = getFirestore(app);

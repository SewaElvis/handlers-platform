import {
  collection,
  doc,
  onSnapshot,
  query,
  setDoc,
  updateDoc,
  where,
  type Unsubscribe
} from 'firebase/firestore';
import { db, staffDb } from './firebase';
import { Enrollment, EnrollmentStatus } from '../types';

const ENROLLMENTS_COLLECTION = 'enrollments';

type NewEnrollment = Omit<Enrollment, 'id' | 'referenceNo' | 'createdAt' | 'status' | 'emailNormalized'>;
type EnrollmentListener = (enrollments: Enrollment[]) => void;
type EnrollmentErrorListener = (error: Error) => void;

const sortByNewest = (enrollments: Enrollment[]) =>
  enrollments.sort((a, b) => b.createdAt.localeCompare(a.createdAt));

export const createEnrollment = async (data: NewEnrollment): Promise<Enrollment> => {
  const email = data.email.trim();
  const randomNumber = Math.floor(1000 + Math.random() * 9000);
  const recordRef = doc(collection(db, ENROLLMENTS_COLLECTION));
  const enrollment: Enrollment = {
    ...data,
    id: recordRef.id,
    referenceNo: `HA-${new Date().getFullYear()}-${randomNumber}`,
    status: 'pending',
    createdAt: new Date().toISOString(),
    email,
    emailNormalized: email.toLowerCase()
  };

  await setDoc(recordRef, enrollment);
  return enrollment;
};

export const subscribeToStudentEnrollments = (
  email: string,
  onUpdate: EnrollmentListener,
  onError: EnrollmentErrorListener
): Unsubscribe => {
  const studentEmail = email.trim().toLowerCase();
  const studentQuery = query(
    collection(db, ENROLLMENTS_COLLECTION),
    where('emailNormalized', '==', studentEmail)
  );

  return onSnapshot(studentQuery, (snapshot) => {
    const enrollments = snapshot.docs.map((enrollmentDoc) => ({
      ...enrollmentDoc.data(),
      id: enrollmentDoc.id
    } as Enrollment));
    onUpdate(sortByNewest(enrollments));
  }, onError);
};

export const subscribeToStaffEnrollments = (
  onUpdate: EnrollmentListener,
  onError: EnrollmentErrorListener
): Unsubscribe => onSnapshot(collection(staffDb, ENROLLMENTS_COLLECTION), (snapshot) => {
  const enrollments = snapshot.docs.map((enrollmentDoc) => ({
    ...enrollmentDoc.data(),
    id: enrollmentDoc.id
  } as Enrollment));
  onUpdate(sortByNewest(enrollments));
}, onError);

export const updateEnrollmentStatus = async (
  enrollmentId: string,
  status: EnrollmentStatus
): Promise<void> => {
  await updateDoc(doc(staffDb, ENROLLMENTS_COLLECTION, enrollmentId), { status });
};

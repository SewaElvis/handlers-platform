import { Course, Enrollment, Testimonial, FAQ } from '../types';
import { INITIAL_COURSES, INITIAL_FAQS } from '../data/initialData';

const COURSES_KEY = 'handlers_courses_v1';
const ENROLLMENTS_KEY = 'handlers_enrollments_v1';
const TESTIMONIALS_KEY = 'handlers_testimonials_v1';
const FAQS_KEY = 'handlers_faqs_v1';

export const getStoredCourses = (): Course[] => {
  try {
    const data = localStorage.getItem(COURSES_KEY);
    if (!data) {
      localStorage.setItem(COURSES_KEY, JSON.stringify(INITIAL_COURSES));
      return INITIAL_COURSES;
    }
    return JSON.parse(data);
  } catch {
    return INITIAL_COURSES;
  }
};

export const saveCourses = (courses: Course[]) => {
  localStorage.setItem(COURSES_KEY, JSON.stringify(courses));
};

export const getStoredEnrollments = (): Enrollment[] => {
  try {
    const data = localStorage.getItem(ENROLLMENTS_KEY);
    if (!data) {
      const initial: Enrollment[] = [
        {
          id: 'en-101',
          referenceNo: 'HA-2027-8492',
          courseId: 'course-1',
          courseTitle: 'Professional Photography & Videography',
          packageName: 'Professional',
          priceUGX: 0,
          fullName: 'Moses Byaruhanga',
          phone: '+256 772 123456',
          email: 'moses.b@gmail.com',
          location: 'Kazo, Wakiso, Uganda',
          educationLevel: 'Bachelor Degree',
          experienceLevel: 'Some Experience',
          cohort: 'Cohort 1 - Feb 2027',
          paymentOption: '50% Deposit',
          status: 'confirmed',
          createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
        }
      ];
      localStorage.setItem(ENROLLMENTS_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(data);
  } catch {
    return [];
  }
};

export const saveEnrollments = (enrollments: Enrollment[]) => {
  localStorage.setItem(ENROLLMENTS_KEY, JSON.stringify(enrollments));
};

export const addEnrollment = (enrollmentData: Omit<Enrollment, 'id' | 'referenceNo' | 'createdAt' | 'status'>): Enrollment => {
  const enrollments = getStoredEnrollments();
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const newEnrollment: Enrollment = {
    ...enrollmentData,
    id: 'en-' + Date.now(),
    referenceNo: `HA-2027-${randomNum}`,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  enrollments.unshift(newEnrollment);
  saveEnrollments(enrollments);
  return newEnrollment;
};

export const updateEnrollmentStatus = (id: string, status: Enrollment['status']) => {
  const enrollments = getStoredEnrollments();
  const updated = enrollments.map(en => en.id === id ? { ...en, status } : en);
  saveEnrollments(updated);
  return updated;
};

export const getStoredTestimonials = (): Testimonial[] => {
  return [];
};

export const saveTestimonials = (_testimonials: Testimonial[]) => {};

export const getStoredFAQs = (): FAQ[] => {
  try {
    const data = localStorage.getItem(FAQS_KEY);
    if (!data) {
      localStorage.setItem(FAQS_KEY, JSON.stringify(INITIAL_FAQS));
      return INITIAL_FAQS;
    }
    return JSON.parse(data);
  } catch {
    return INITIAL_FAQS;
  }
};

export const saveFAQs = (faqs: FAQ[]) => {
  localStorage.setItem(FAQS_KEY, JSON.stringify(faqs));
};

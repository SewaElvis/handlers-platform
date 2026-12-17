import { Course, Testimonial, FAQ } from '../types';
import { INITIAL_COURSES, INITIAL_FAQS } from '../data/initialData';

const COURSES_KEY = 'handlers_courses_v1';
const TESTIMONIALS_KEY = 'handlers_testimonials_v1';
const FAQS_KEY = 'handlers_faqs_v1';

export const getStoredCourses = (): Course[] => {
  try {
    const data = localStorage.getItem(COURSES_KEY);
    if (!data) {
      localStorage.setItem(COURSES_KEY, JSON.stringify(INITIAL_COURSES));
      return INITIAL_COURSES;
    }
    const storedCourses = JSON.parse(data) as Course[];
    let updated = false;
    const refreshedCourses = storedCourses.map((course) => {
      const currentCourse = INITIAL_COURSES.find((initialCourse) => initialCourse.id === course.id);
      if (currentCourse && course.image?.startsWith('https://images.unsplash.com/')) {
        updated = true;
        return { ...course, image: currentCourse.image };
      }
      return course;
    });
    const newCourses = INITIAL_COURSES.filter(
      (course) => !refreshedCourses.some((storedCourse) => storedCourse.id === course.id)
    );
    if (updated || newCourses.length) {
      const mergedCourses = [...refreshedCourses, ...newCourses];
      localStorage.setItem(COURSES_KEY, JSON.stringify(mergedCourses));
      return mergedCourses;
    }
    return refreshedCourses;
  } catch {
    return INITIAL_COURSES;
  }
};

export const saveCourses = (courses: Course[]) => {
  localStorage.setItem(COURSES_KEY, JSON.stringify(courses));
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

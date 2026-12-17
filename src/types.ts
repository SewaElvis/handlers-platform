export type CourseFormat = 'In-Person (Kampala)' | 'Online' | 'Hybrid' | 'In-Person' | 'In-Person (Home Visits) & Online' | 'In-Person (Kazo, Wakiso)';
export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
export type ExperienceLevel = 'Complete Beginner' | 'Some Experience' | 'Intermediate' | 'Advanced Professional';
export type EnrollmentStatus = 'pending' | 'confirmed' | 'paid' | 'completed';

export interface CoursePackage {
  id: string;
  name: 'Foundation' | 'Professional' | 'Mastery';
  priceUGX: number;
  durationWeeks: number;
  description: string;
  features: string[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: 'Creative' | 'Tech' | 'AI' | 'Specialized';
  description: string;
  fullDescription: string;
  format: CourseFormat;
  level: CourseLevel;
  duration: string;
  image: string;
  instructor: {
    name: string;
    title: string;
    bio: string;
    avatar: string;
  };
  learningOutcomes: string[];
  curriculum: {
    moduleNumber: number;
    title: string;
    topics: string[];
  }[];
  packages: CoursePackage[];
  featured?: boolean;
  seatsLeft: number;
  maxSeats: number;
}

export interface Enrollment {
  id: string;
  referenceNo: string;
  courseId: string;
  courseTitle: string;
  packageName: string;
  priceUGX: number;
  fullName: string;
  phone: string;
  email: string;
  emailNormalized?: string;
  location: string;
  educationLevel: string;
  experienceLevel: ExperienceLevel;
  cohort: string;
  paymentOption: 'Negotiated Tuition' | 'Full Payment' | '50% Deposit' | 'Installment Plan';
  status: EnrollmentStatus;
  createdAt: string;
  notes?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  courseTitle: string;
  avatar: string;
  quote: string;
  story: string;
  rating: number;
  featured?: boolean;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'Admissions' | 'Payments' | 'Classes' | 'Certificates';
}

export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  expertise: string[];
  avatar: string;
}

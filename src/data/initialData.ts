import { Course, Testimonial, FAQ, FacultyMember } from '../types';

export const INITIAL_COURSES: Course[] = [
  {
    id: 'course-1',
    slug: 'photography-videography',
    title: 'Professional Photography & Videography',
    tagline: 'Master camera operation, cinematic lighting, drone piloting, and professional post-production.',
    category: 'Creative',
    description: 'Comprehensive hands-on training covering DSLRs/Mirrorless cameras, studio lighting, live event coverage, drone videography, and DaVinci Resolve color grading.',
    fullDescription: 'Designed for aspiring visual storytellers, filmmakers, and commercial content producers in Kazo, Wakiso. You will work on real client briefs, learn studio setup, master audio engineering for video, and build a high-converting professional portfolio.',
    format: 'Hybrid',
    level: 'All Levels',
    duration: '12 Weeks',
    image: '/assets/handlers-academy/SONY FX30 📷.jpg',
    instructor: {
      name: 'Malik Abel',
      title: 'Founder & Digital Expert',
      bio: 'Leading digital media strategist and visionary founder of Handlers Academy with over 10 years experience.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
    },
    learningOutcomes: [
      'Master manual camera settings (ISO, Shutter, Aperture, White Balance)',
      'Execute 3-point lighting setups for studio and interviews',
      'Operate FPV and cinematic drone equipment safely',
      'Professional editing in Adobe Premiere Pro and DaVinci Resolve',
      'Pricing, client management, and monetization of media services'
    ],
    curriculum: [
      { moduleNumber: 1, title: 'Camera Fundamentals & Optics', topics: ['Sensor science', 'Lens choices', 'Exposure triangle'] },
      { moduleNumber: 2, title: 'Lighting & Audio Engineering', topics: ['Natural vs artificial light', 'Wireless lavaliers', 'Room acoustics'] },
      { moduleNumber: 3, title: 'Cinematic Movement & Drone Piloting', topics: ['Gimbal balancing', 'Slider techniques', 'Drone safety regulations'] },
      { moduleNumber: 4, title: 'Post-Production & Color Grading', topics: ['Rough cuts', 'Sound mixing', 'LUT application'] }
    ],
    packages: [
      { id: 'p1-found', name: 'Foundation', priceUGX: 0, durationWeeks: 12, description: 'Core camera theory and basic editing.', features: ['Weekend classes', 'Basic gear access', 'Certificate'] },
      { id: 'p1-prof', name: 'Professional', priceUGX: 0, durationWeeks: 12, description: 'Comprehensive practical training with studio shoots.', features: ['All Foundation features', 'Studio masterclasses', 'Live client projects'] },
      { id: 'p1-mast', name: 'Mastery', priceUGX: 0, durationWeeks: 12, description: 'Elite mentorship and advanced color grading.', features: ['All Professional features', '1-on-1 mentorship', 'Business startup toolkit'] }
    ],
    featured: true,
    seatsLeft: 6,
    maxSeats: 25
  },
  {
    id: 'course-2',
    slug: 'content-creation-social-media',
    title: 'Content Creation & Social Media Growth',
    tagline: 'Build viral brands, master TikTok, Instagram Reels, YouTube storytelling, and monetization.',
    category: 'Creative',
    description: 'Learn how to script viral hooks, shoot on smartphones, edit fast-paced short-form videos, analyze analytics, and secure lucrative brand deals.',
    fullDescription: 'The creator economy is exploding. This practical bootcamp teaches you personal branding, audience psychology, high-retention editing on CapCut, and brand sponsorships.',
    format: 'In-Person',
    level: 'Beginner',
    duration: '8 Weeks',
    image: '/assets/handlers-academy/10 Benefits of Social Media Marketing for Business Growth (2).jpg',
    instructor: {
      name: 'Wamwena Boso',
      title: 'Co-Founder & Business Strategist',
      bio: 'Accomplished business leader specializing in digital monetization, brand growth, and creator economy ventures.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
    },
    learningOutcomes: [
      'Craft compelling hooks and storytelling scripts',
      'Smartphone videography and lighting hacks',
      'Advanced CapCut & mobile editing techniques',
      'Algorithm dynamics on TikTok, IG Reels, and YouTube Shorts',
      'Media kit creation and pitching brands'
    ],
    curriculum: [
      { moduleNumber: 1, title: 'Niche Discovery & Personal Brand Blueprint', topics: ['Audience persona', 'Content pillars'] },
      { moduleNumber: 2, title: 'Smartphone Production Mastery', topics: ['Lighting', 'Audio clarity'] },
      { moduleNumber: 3, title: 'High-Retention Editing & CapCut', topics: ['B-roll pacing', 'Dynamic captions'] },
      { moduleNumber: 4, title: 'Monetization & Analytics', topics: ['Media kits', 'Rate card calculation'] }
    ],
    packages: [
      { id: 'p2-found', name: 'Foundation', priceUGX: 0, durationWeeks: 8, description: 'Essential mobile filming and social media basics.', features: ['Weekly workshops', 'Templates'] },
      { id: 'p2-prof', name: 'Professional', priceUGX: 0, durationWeeks: 8, description: 'Hands-on editing studio access and brand pitch reviews.', features: ['All Foundation features', 'Account audit'] },
      { id: 'p2-mast', name: 'Mastery', priceUGX: 0, durationWeeks: 8, description: 'Agency-level coaching and paid ads masterclass.', features: ['All Professional features', 'Direct brand networking'] }
    ],
    featured: true,
    seatsLeft: 9,
    maxSeats: 30
  },
  {
    id: 'course-3',
    slug: 'web-app-development',
    title: 'Modern Web & Mobile App Development',
    tagline: 'Build high-performance web apps with React, TypeScript, Tailwind, and Firebase.',
    category: 'Tech',
    description: 'From zero to full-stack developer. Learn HTML/CSS, JavaScript, React, Tailwind CSS, Node.js, and cloud databases.',
    fullDescription: 'Practical software engineering training built for modern tech ecosystems. You will build real web and mobile apps in a collaborative team environment and deploy to the cloud.',
    format: 'Hybrid',
    level: 'Beginner',
    duration: '16 Weeks',
    image: '/assets/handlers-academy/download (4).jpg',
    instructor: {
      name: 'Sewankambo Elvis',
      title: 'Tech Expert & Senior Software Architect',
      bio: 'Expert software engineer specializing in scalable full-stack web systems, cloud architecture, and modern application development.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80'
    },
    learningOutcomes: [
      'Modern JavaScript (ES6+) and TypeScript fundamentals',
      'Building responsive user interfaces with React and Tailwind CSS',
      'Backend integration with Firebase Firestore and Authentication',
      'Version control with Git and GitHub',
      'Deploying secure web applications to production'
    ],
    curriculum: [
      { moduleNumber: 1, title: 'HTML, CSS & Modern JavaScript', topics: ['DOM manipulation', 'ES6 features'] },
      { moduleNumber: 2, title: 'React & Tailwind CSS', topics: ['Components', 'Hooks'] },
      { moduleNumber: 3, title: 'Backend & Firebase Cloud', topics: ['Firestore', 'Authentication'] },
      { moduleNumber: 4, title: 'Capstone Project & Deployment', topics: ['Sprint planning', 'Live deployment'] }
    ],
    packages: [
      { id: 'p3-found', name: 'Foundation', priceUGX: 0, durationWeeks: 16, description: 'Frontend fundamentals.', features: ['HTML/CSS/JS modules', 'Certificate'] },
      { id: 'p3-prof', name: 'Professional', priceUGX: 0, durationWeeks: 16, description: 'Full-stack training with React and Firebase.', features: ['All Foundation features', 'Hackathon'] },
      { id: 'p3-mast', name: 'Mastery', priceUGX: 0, durationWeeks: 16, description: 'Advanced system architecture and mentorship.', features: ['All Professional features', 'Senior mentorship'] }
    ],
    featured: true,
    seatsLeft: 5,
    maxSeats: 25
  },
  {
    id: 'course-4',
    slug: 'home-adulthood-digital-training',
    title: 'Home Adulthood Digital Training',
    tagline: 'Adults or elders are trained from their homes at their convenience in digital literacy, online communication, and modern tech tools.',
    category: 'Specialized',
    description: 'A dedicated, patient, and personalized digital training program where adults and seniors are guided step-by-step from the comfort of their homes.',
    fullDescription: 'Technology moves fast, and everyone deserves to feel confident navigating the digital world. Our home adulthood training brings expert instructors directly to your home or online, teaching smartphone usage, online banking safety, video calling with family, health portals, and daily digital productivity at your own pace and convenience.',
    format: 'In-Person (Home Visits) & Online',
    level: 'Beginner',
    duration: '6 Weeks (Flexible)',
    image: '/assets/handlers-academy/download (4).jpg',
    instructor: {
      name: 'Malik Abel',
      title: 'Founder & Digital Expert',
      bio: 'Dedicated to making technology accessible and user-friendly for all generations.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
    },
    learningOutcomes: [
      'Confident smartphone and tablet navigation at your own pace',
      'Connecting securely with family via WhatsApp, Zoom, and video calls',
      'Safe online banking, mobile money, and digital shopping',
      'Navigating health information, portals, and online services safely',
      'Patient, one-on-one compassionate instruction in your home environment'
    ],
    curriculum: [
      { moduleNumber: 1, title: 'Device Basics & Comfort', topics: ['Touchscreens', 'Settings', 'Font sizes & accessibility'] },
      { moduleNumber: 2, title: 'Communication & Family Connect', topics: ['WhatsApp calls', 'Photo sharing', 'Video conferencing'] },
      { moduleNumber: 3, title: 'Digital Safety & Mobile Money', topics: ['Spotting scams', 'Secure PIN management', 'Mobile transactions'] },
      { moduleNumber: 4, title: 'Everyday Digital Convenience', topics: ['Online services', 'News', 'Entertainment apps'] }
    ],
    packages: [
      { id: 'p4-found', name: 'Foundation', priceUGX: 0, durationWeeks: 6, description: 'Basic device navigation and family communication.', features: ['Home visits or online sessions', 'Printed guide booklet'] },
      { id: 'p4-prof', name: 'Professional', priceUGX: 0, durationWeeks: 6, description: 'Comprehensive digital safety, mobile money, and online services.', features: ['All Foundation features', 'Extended practice sessions', 'Priority support'] },
      { id: 'p4-mast', name: 'Mastery', priceUGX: 0, durationWeeks: 6, description: 'Advanced personalized tech mastery and ongoing home IT support.', features: ['All Professional features', 'Lifetime family tech hotline'] }
    ],
    featured: true,
    seatsLeft: 8,
    maxSeats: 20
  },
  {
    id: 'course-5',
    slug: 'microsoft-applications-training',
    title: 'General Microsoft Applications Training',
    tagline: 'Master Word, Excel, PowerPoint, Outlook, and modern Office automation for the workplace.',
    category: 'Tech',
    description: 'Essential professional computing skills covering document formatting, advanced spreadsheets, impactful presentations, and email management.',
    fullDescription: 'Whether preparing for employment or corporate promotion, proficiency in Microsoft Office is essential. Learn formula construction in Excel, professional typography in Word, and compelling slide design in PowerPoint.',
    format: 'Hybrid',
    level: 'Beginner',
    duration: '6 Weeks',
    image: '/assets/handlers-academy/poster design work.jpg',
    instructor: {
      name: 'Sewankambo Elvis',
      title: 'Tech Expert & Systems Architect',
      bio: 'Expert in corporate productivity tools and workflow automation.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80'
    },
    learningOutcomes: [
      'Microsoft Word document styling and professional reporting',
      'Excel spreadsheets, formulas, VLOOKUP, pivot tables, and charting',
      'PowerPoint presentation design and storytelling',
      'Outlook email organization, calendaring, and task management',
      'Office automation and productivity shortcuts'
    ],
    curriculum: [
      { moduleNumber: 1, title: 'Microsoft Word & Professional Writing', topics: ['Formatting', 'Templates', 'Mail merge'] },
      { moduleNumber: 2, title: 'Microsoft Excel Fundamentals & Data', topics: ['Formulas', 'Charts', 'Pivot tables'] },
      { moduleNumber: 3, title: 'Microsoft PowerPoint Presentations', topics: ['Slide layout', 'Animations', 'Visual storytelling'] },
      { moduleNumber: 4, title: 'Outlook & Workplace Productivity', topics: ['Email management', 'Calendars', 'Collaboration'] }
    ],
    packages: [
      { id: 'p5-found', name: 'Foundation', priceUGX: 0, durationWeeks: 6, description: 'Word and basic Excel skills.', features: ['Practical labs', 'Certificate'] },
      { id: 'p5-prof', name: 'Professional', priceUGX: 0, durationWeeks: 6, description: 'Full Office suite mastery including advanced Excel and PowerPoint.', features: ['All Foundation features', 'Corporate project portfolio'] },
      { id: 'p5-mast', name: 'Mastery', priceUGX: 0, durationWeeks: 6, description: 'Advanced macros, data analysis, and workplace efficiency.', features: ['All Professional features', '1-on-1 coaching'] }
    ],
    featured: false,
    seatsLeft: 10,
    maxSeats: 30
  },
  {
    id: 'course-6',
    slug: 'digital-marketing-public-speaking',
    title: 'Digital Marketing Skills & Public Speaking',
    tagline: 'Master social media campaigns, SEO, advertising, and commanding stage or camera presence.',
    category: 'Creative',
    description: 'Combine high-converting digital marketing strategies with confident public speaking, voice modulation, and persuasive presentation skills.',
    fullDescription: 'In today’s competitive world, having great ideas is not enough—you must know how to market them and speak with absolute confidence. This program covers digital ad campaigns, social media strategy, persuasive copywriting, voice training, stage presence, and overcoming speech anxiety.',
    format: 'In-Person (Kazo, Wakiso)',
    level: 'All Levels',
    duration: '8 Weeks',
    image: '/assets/handlers-academy/A look back at the final touches on Monza—project complete! (1).jpg',
    instructor: {
      name: 'Wamwena Boso',
      title: 'Co-Founder & Business Strategist',
      bio: 'Expert communicator, marketer, and corporate trainer.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
    },
    learningOutcomes: [
      'Social media marketing strategies across Facebook, Instagram, and LinkedIn',
      'Paid advertising campaigns (Meta Ads & Google Ads setup)',
      'Search Engine Optimization (SEO) and content funnels',
      'Overcoming stage fright and commanding attention on stage or camera',
      'Voice projection, pacing, body language, and persuasive storytelling'
    ],
    curriculum: [
      { moduleNumber: 1, title: 'Digital Marketing Foundations & Strategy', topics: ['Funnels', 'Audience targeting', 'Branding'] },
      { moduleNumber: 2, title: 'Paid Advertising & Social Growth', topics: ['Ad manager', 'Budgeting', 'Conversion tracking'] },
      { moduleNumber: 3, title: 'The Psychology of Public Speaking', topics: ['Body language', 'Voice control', 'Overcoming anxiety'] },
      { moduleNumber: 4, title: 'Persuasive Pitching & Presentation', topics: ['Pitch decks', 'Q&A handling', 'Live stage rehearsal'] }
    ],
    packages: [
      { id: 'p6-found', name: 'Foundation', priceUGX: 0, durationWeeks: 8, description: 'Basic digital marketing and speaking practice.', features: ['Workshops', 'Certificate'] },
      { id: 'p6-prof', name: 'Professional', priceUGX: 0, durationWeeks: 8, description: 'Advanced paid ads and live stage speaking masterclass.', features: ['All Foundation features', 'Ad campaign budget lab', 'Live speaking showcase'] },
      { id: 'p6-mast', name: 'Mastery', priceUGX: 0, durationWeeks: 8, description: 'Executive presence, agency marketing setup, and personalized coaching.', features: ['All Professional features', '1-on-1 pitch mentoring'] }
    ],
    featured: true,
    seatsLeft: 7,
    maxSeats: 25
  },
  {
    id: 'course-7',
    slug: 'advanced-ai-daily-use-prompting',
    title: 'Advanced AI Daily Use & Prompting',
    tagline: 'Apply AI tools to everyday work with clearer prompts, practical workflows, and responsible verification.',
    category: 'AI',
    description: 'Build practical generative-AI skills for research, writing, planning, and productivity while learning to evaluate outputs and protect sensitive information.',
    fullDescription: 'This hands-on program helps learners use AI tools effectively in daily tasks. Practice prompt design, iterative refinement, repeatable workflows, and output verification, with attention to privacy, bias, and the limits of AI-generated information.',
    format: 'Hybrid',
    level: 'Advanced',
    duration: '6 Weeks',
    image: '/assets/handlers-academy/download (4).jpg',
    instructor: {
      name: 'Handlers Academy Digital Skills Team',
      title: 'AI & Productivity Trainers',
      bio: 'Practical digital skills instructors focused on useful, responsible, and accessible AI workflows.',
      avatar: '/assets/handlers-academy/handlers-academy-logo.jpg'
    },
    learningOutcomes: [
      'Write clear prompts with context, constraints, and useful examples',
      'Refine prompts through structured, multi-step conversations',
      'Use AI to support research, writing, planning, and routine productivity tasks',
      'Check generated answers for accuracy, bias, and missing context',
      'Protect personal and confidential information when using AI tools'
    ],
    curriculum: [
      { moduleNumber: 1, title: 'AI Tools & Responsible Daily Use', topics: ['How generative AI works', 'Strengths and limitations', 'Privacy and safe use'] },
      { moduleNumber: 2, title: 'Prompting for Better Results', topics: ['Context and constraints', 'Examples and formats', 'Iterative refinement'] },
      { moduleNumber: 3, title: 'Practical AI Workflows', topics: ['Research and summaries', 'Writing and planning', 'Everyday productivity'] },
      { moduleNumber: 4, title: 'Verification & Personal Workflow', topics: ['Fact-checking outputs', 'Bias and reliability', 'Building repeatable workflows'] }
    ],
    packages: [
      { id: 'p7-found', name: 'Foundation', priceUGX: 0, durationWeeks: 6, description: 'Core AI literacy and prompt-writing practice.', features: ['Guided workshops', 'Prompt workbook', 'Certificate'] },
      { id: 'p7-prof', name: 'Professional', priceUGX: 0, durationWeeks: 6, description: 'Applied prompting and practical productivity workflows.', features: ['All Foundation features', 'Hands-on workflow labs', 'Project feedback'] },
      { id: 'p7-mast', name: 'Mastery', priceUGX: 0, durationWeeks: 6, description: 'Advanced workflow design and responsible AI practice.', features: ['All Professional features', 'Personal workflow project', 'Mentorship sessions'] }
    ],
    featured: false,
    seatsLeft: 12,
    maxSeats: 30
  }
];

export const INITIAL_FAQS: FAQ[] = [
  {
    id: 'f1',
    question: 'When do 2027 classes officially start?',
    answer: 'Admissions for 2027 are currently open! Cohort 1 classes kick off on February 15, 2027. We offer morning, evening, and weekend flexible schedules.',
    category: 'Admissions'
  },
  {
    id: 'f2',
    question: 'Where is Handlers Academy located?',
    answer: 'Our main campus and training center are located in Kazo, Wakiso, Uganda. We also offer online and home-visit training options.',
    category: 'Classes'
  },
  {
    id: 'f3',
    question: 'How does tuition negotiation work?',
    answer: 'Tuition packages and flexible payment arrangements are discussed and agreed upon during your registration and admissions consultation.',
    category: 'Payments'
  },
  {
    id: 'f4',
    question: 'Do I need prior experience?',
    answer: 'For Foundation level courses, zero prior experience is required! We train you patiently from the ground up.',
    category: 'Admissions'
  }
];

export const INITIAL_FACULTY: FacultyMember[] = [
  {
    id: 'fac-1',
    name: 'Malik Abel',
    role: 'Founder & Digital Expert',
    bio: 'Leading digital media strategist and visionary founder of Handlers Academy with over 10 years experience.',
    expertise: ['Digital Strategy', 'Media Production', 'Leadership'],
    avatar: '/assets/handlers-academy/faculty-2.jpeg'
  },
  {
    id: 'fac-2',
    name: 'Wamwena Boso',
    role: 'Co-Founder & Business Man',
    bio: 'Accomplished business leader specializing in digital monetization, brand growth, and public speaking.',
    expertise: ['Business Strategy', 'Marketing', 'Public Speaking'],
    avatar: ''
  },
  {
    id: 'fac-3',
    name: 'Sewankambo Elvis',
    role: 'Tech Expert & Software Architect',
    bio: 'Expert software engineer specializing in scalable full-stack web systems and cloud architecture.',
    expertise: ['Software Engineering', 'Cloud Computing', 'Microsoft Apps'],
    avatar: '/assets/handlers-academy/faculty-1.jpeg'
  }
];

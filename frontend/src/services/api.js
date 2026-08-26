import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000,
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('lingora-jwt');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

export const MOCK_COURSES = [
  {
    id: 1,
    title: 'Master German: Complete B1 Immersion',
    slug: 'master-german-b1',
    language: 'German',
    flag: '🇩🇪',
    level: 'Intermediate',
    studentsCount: 3840,
    rating: 4.9,
    thumbnail: 'https://images.unsplash.com/photo-1599946347371-68eb71b16afc?auto=format&fit=crop&q=80&w=600',
    instructor: 'Dr. Elena Rostova',
    description: 'Master practical conversational German, advanced grammar, and cultural nuances through interactive scenarios and live sessions.',
    progress: 68,
    totalModules: 8,
    completedModules: 5,
    lessonsCount: 42,
    nextLesson: 'Lesson 14: Subordinate Clauses & Konjunktiv II',
    featured: true
  },
  {
    id: 2,
    title: 'Conversational Japanese for Professionals',
    slug: 'conversational-japanese',
    language: 'Japanese',
    flag: '🇯🇵',
    level: 'Beginner to Intermediate',
    studentsCount: 5120,
    rating: 4.95,
    thumbnail: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=600',
    instructor: 'Kenji Sato',
    description: 'Learn business etiquette, essential Kanji, polite speech forms (Keigo), and daily dialogue in Tokyo.',
    progress: 35,
    totalModules: 10,
    completedModules: 3,
    lessonsCount: 50,
    nextLesson: 'Lesson 8: Business Card Exchange & Greetings',
    featured: true
  },
  {
    id: 3,
    title: 'French Fluency: Grammar, Accent & Speech',
    slug: 'french-fluency-b2',
    language: 'French',
    flag: '🇫🇷',
    level: 'Advanced',
    studentsCount: 2910,
    rating: 4.88,
    thumbnail: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=600',
    instructor: 'Camille Laurent',
    description: 'Perfect your Parisian pronunciation, literary tenses, idiom mastery, and rapid listening comprehension.',
    progress: 10,
    totalModules: 6,
    completedModules: 1,
    lessonsCount: 30,
    nextLesson: 'Lesson 3: Mastering L’Elision et la Liaison',
    featured: true
  },
  {
    id: 4,
    title: 'Spanish for Global Business & Travel',
    slug: 'spanish-business-travel',
    language: 'Spanish',
    flag: '🇪🇸',
    level: 'Beginner',
    studentsCount: 6420,
    rating: 4.92,
    thumbnail: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&q=80&w=600',
    instructor: 'Carlos Rivera',
    description: 'Empower your vocabulary across Spain and Latin America with real-world roleplay and listening exercises.',
    progress: 90,
    totalModules: 12,
    completedModules: 11,
    lessonsCount: 60,
    nextLesson: 'Lesson 59: Final Speech & Certification Review',
    featured: true
  },
  {
    id: 5,
    title: 'English Academic & Public Speaking Mastery',
    slug: 'english-academic-speaking',
    language: 'English',
    flag: '🇬🇧',
    level: 'Advanced',
    studentsCount: 8900,
    rating: 4.97,
    thumbnail: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=600',
    instructor: 'Prof. Arthur Pendelton',
    description: 'Deliver inspiring keynotes, write high-impact academic papers, and debate with rhetorical poise.',
    progress: 0,
    totalModules: 8,
    completedModules: 0,
    lessonsCount: 36,
    nextLesson: 'Lesson 1: Structure of Persuasive Speeches',
    featured: false
  },
  {
    id: 6,
    title: 'Hindi Essentials: Script, Culture & Conversation',
    slug: 'hindi-essentials',
    language: 'Hindi',
    flag: '🇮🇳',
    level: 'Beginner',
    studentsCount: 1850,
    rating: 4.85,
    thumbnail: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=600',
    instructor: 'Aarav Sharma',
    description: 'Learn Devanagari script reading, everyday conversation, sentence formation, and vibrant cultural contexts.',
    progress: 15,
    totalModules: 6,
    completedModules: 1,
    lessonsCount: 28,
    nextLesson: 'Lesson 4: Swar and Vyanjan Foundations',
    featured: false
  }
];

export const MOCK_LIVE_CLASSES = [
  {
    id: 101,
    title: 'German B1 Live Speaking Clinic: Conversational Fluency',
    courseName: 'Master German: Complete B1 Immersion',
    instructor: 'Dr. Elena Rostova',
    instructorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
    date: 'Today',
    time: '19:00 GMT',
    countdownMinutes: 25,
    participants: 18,
    maxParticipants: 25,
    status: 'Upcoming',
    meetingLink: 'https://meet.jit.si/Lingora-German-B1-Clinic-101'
  },
  {
    id: 102,
    title: 'Japanese Kanji & Pronunciation Masterclass',
    courseName: 'Conversational Japanese for Professionals',
    instructor: 'Kenji Sato',
    instructorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    date: 'Tomorrow',
    time: '14:30 GMT',
    countdownMinutes: 1200,
    participants: 22,
    maxParticipants: 30,
    status: 'Scheduled',
    meetingLink: 'https://meet.jit.si/Lingora-Japanese-Kanji-102'
  },
  {
    id: 103,
    title: 'French Phonetics Workshop: Accents & Liasons',
    courseName: 'French Fluency: Grammar, Accent & Speech',
    instructor: 'Camille Laurent',
    instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    date: 'Aug 28, 2026',
    time: '16:00 GMT',
    countdownMinutes: 2800,
    participants: 12,
    maxParticipants: 20,
    status: 'Scheduled',
    meetingLink: 'https://meet.jit.si/Lingora-French-Phonetics-103'
  }
];

export const MOCK_QUIZZES = [
  {
    id: 201,
    title: 'German B1 Grammar & Modal Verbs Check',
    courseId: 1,
    durationMinutes: 15,
    totalQuestions: 5,
    passScore: 80,
    questions: [
      {
        id: 1,
        question: 'Which sentence correctly uses the Konjunktiv II for a polite request?',
        options: [
          'Ich will bitte ein Wasser haben.',
          'Könnten Sie mir bitte ein Wasser bringen?',
          'Sie bringen mir ein Wasser jetzt.',
          'Ich habe ein Wasser getrunken.'
        ],
        answerIndex: 1,
        explanation: '"Könnten Sie..." is the standard polite Konjunktiv II form of können.'
      },
      {
        id: 2,
        question: 'Translate: "Although it was raining, we went for a walk."',
        options: [
          'Obwohl es regnete, gingen wir spazieren.',
          'Weil es regnete, gingen wir spazieren.',
          'Damit es regnet, gehen wir.',
          'Dass es regnet, gehen wir.'
        ],
        answerIndex: 0,
        explanation: '"Obwohl" introduces a concessive clause pushing the verb to the end.'
      },
      {
        id: 3,
        question: 'Select the correct preposition: "Ich fahre ___ dem Zug nach Berlin."',
        options: ['mit', 'bei', 'aus', 'nach'],
        answerIndex: 0,
        explanation: '"Mit" always takes the dative case for modes of transportation.'
      },
      {
        id: 4,
        question: 'True or False: In German subordinate clauses (Weil, Obwohl, Dass), the conjugated verb comes at the end.',
        options: ['True', 'False'],
        answerIndex: 0,
        explanation: 'Subordinate conjunctions trigger verb-final word order.'
      },
      {
        id: 5,
        question: 'Fill in the blank: "Wir freuen uns ___ den Urlaub nächste Woche."',
        options: ['auf', 'über', 'an', 'in'],
        answerIndex: 0,
        explanation: '"Sich freuen auf" means looking forward to something in the future.'
      }
    ]
  }
];

export const MOCK_CERTIFICATES = [
  {
    id: 'CERT-LINGORA-8821',
    studentName: 'Bhargav Gangavarapu',
    courseName: 'Spanish for Global Business & Travel',
    instructor: 'Carlos Rivera',
    issueDate: 'August 15, 2026',
    score: '98%',
    grade: 'Distinction',
    verificationUrl: 'https://lingora.edu/verify/CERT-LINGORA-8821'
  }
];

export const courseService = {
  getAll: async () => {
    try {
      const res = await apiClient.get('/courses/');
      return res.data;
    } catch {
      return MOCK_COURSES;
    }
  },
  getBySlug: async (slug) => {
    try {
      const res = await apiClient.get(`/courses/${slug}/`);
      return res.data;
    } catch {
      return MOCK_COURSES.find(c => c.slug === slug) || MOCK_COURSES[0];
    }
  }
};

export const liveClassService = {
  getAll: async () => {
    try {
      const res = await apiClient.get('/live-classes/');
      return res.data;
    } catch {
      return MOCK_LIVE_CLASSES;
    }
  }
};

export const quizService = {
  getById: async (id) => {
    try {
      const res = await apiClient.get(`/quizzes/${id}/`);
      return res.data;
    } catch {
      return MOCK_QUIZZES.find(q => q.id === Number(id)) || MOCK_QUIZZES[0];
    }
  }
};

export const certificateService = {
  getByCode: async (code) => {
    try {
      const res = await apiClient.get(`/certificates/${code}/`);
      return res.data;
    } catch {
      return MOCK_CERTIFICATES.find(c => c.id === code) || MOCK_CERTIFICATES[0];
    }
  }
};

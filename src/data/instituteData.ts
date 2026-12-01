export interface CourseItem {
  id: string;
  code: string;
  title: string;
  level: 'UG' | 'PG';
  stream: string;
  duration: string;
  eligibility: string;
  intake: number;
  subjects: string[];
}

export interface FacilityItem {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  image: string;
  caption: string;
  description: string;
  highlights: { label: string; value: string }[];
}

export interface ActivityItem {
  id: string;
  indexLabel: string;
  title: string;
  schedule: string;
  summary: string;
}

export const INSTITUTE_IMAGES = {
  campusHero: '/src/assets/images/campus_hero_1796109807771.jpg',
  library: '/src/assets/images/college_library_1796109807647.jpg',
  scienceLab: '/src/assets/images/science_lab_1796109808231.jpg',
  socialActivities: '/src/assets/images/social_activities_1796109808576.jpg',
  courtyardSeminar: '/src/assets/images/campus_courtyard_1796109808667.jpg',
} as const;

export const INSTITUTE_PROFILE = {
  name: 'AKSHAT MAHAYIDYALAS',
  tagline: 'Centre for Undergraduate & Postgraduate Higher Education',
  introduction:
    'AKSHAT MAHAYIDYALAS is a dedicated institution of higher learning committed to academic discipline, scientific inquiry, and value-based education. Nestled in a calm, green campus environment, the institute provides structured degree programs across Arts, Science, Commerce, and Computer Applications.',
  collegeProfile:
    'Established with a vision to make quality higher education accessible and practical, AKSHAT MAHAYIDYALAS combines experienced faculty mentorship with modern laboratories, a rich central library, and active student community programs. Our campus emphasizes regular classroom instruction, hands-on practical training, and holistic character development.',
  principalNote:
    'Education is most meaningful when classroom theory connects with real-world responsibility. At AKSHAT MAHAYIDYALAS, we guide every student toward intellectual clarity, practical competence, and civic integrity.',
  metrics: [
    { label: 'Degree Programs', value: '08', detail: 'UG & PG Streams' },
    { label: 'Library Volumes', value: '18,500+', detail: 'Textbooks & Journals' },
    { label: 'Dedicated Labs', value: '06', detail: 'Science & Computing' },
    { label: 'Student Clubs', value: '05', detail: 'NSS, Cultural & Sports' },
  ],
  detailsList: [
    { term: 'Institution Name', description: 'AKSHAT MAHAYIDYALAS' },
    { term: 'Academic Levels', description: 'Undergraduate (3 Years) & Postgraduate (2 Years)' },
    { term: 'Medium of Instruction', description: 'English & Hindi' },
    { term: 'Campus Facilities', description: 'Central Library, Science & Computer Labs, Seminar Hall' },
    { term: 'Campus Hours', description: 'Monday to Saturday · 08:30 AM – 04:00 PM' },
    { term: 'Admissions Office', description: 'Administrative Block, Ground Floor · Desk 01' },
  ],
};

export const COURSES: CourseItem[] = [
  {
    id: 'ba',
    code: 'UG-101',
    title: 'Bachelor of Arts (B.A.)',
    level: 'UG',
    stream: 'Humanities & Social Sciences',
    duration: '3 Years (6 Semesters)',
    eligibility: '10+2 / Higher Secondary in any stream',
    intake: 120,
    subjects: ['Hindi Literature', 'English Literature', 'History', 'Political Science', 'Sociology', 'Economics'],
  },
  {
    id: 'bsc',
    code: 'UG-102',
    title: 'Bachelor of Science (B.Sc.)',
    level: 'UG',
    stream: 'Physical & Life Sciences',
    duration: '3 Years (6 Semesters)',
    eligibility: '10+2 with Science (PCM / PCB)',
    intake: 120,
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Botany', 'Zoology', 'Environmental Studies'],
  },
  {
    id: 'bcom',
    code: 'UG-103',
    title: 'Bachelor of Commerce (B.Com.)',
    level: 'UG',
    stream: 'Commerce & Accounting',
    duration: '3 Years (6 Semesters)',
    eligibility: '10+2 in Commerce or Equivalent',
    intake: 90,
    subjects: ['Financial Accounting', 'Business Law', 'Corporate Economics', 'Taxation', 'Auditing'],
  },
  {
    id: 'bca',
    code: 'UG-104',
    title: 'Bachelor of Computer Applications (B.C.A.)',
    level: 'UG',
    stream: 'Computer Science & IT',
    duration: '3 Years (6 Semesters)',
    eligibility: '10+2 with Mathematics / Computer Science',
    intake: 60,
    subjects: ['C & Java Programming', 'Web Technologies', 'Database Systems', 'Operating Systems', 'Networking'],
  },
  {
    id: 'bba',
    code: 'UG-105',
    title: 'Bachelor of Business Administration (B.B.A.)',
    level: 'UG',
    stream: 'Management Studies',
    duration: '3 Years (6 Semesters)',
    eligibility: '10+2 in any stream',
    intake: 60,
    subjects: ['Principles of Management', 'Marketing', 'Human Resource', 'Business Finance', 'Entrepreneurship'],
  },
  {
    id: 'ma',
    code: 'PG-201',
    title: 'Master of Arts (M.A.)',
    level: 'PG',
    stream: 'Humanities & Social Sciences',
    duration: '2 Years (4 Semesters)',
    eligibility: 'Graduation (B.A. or equivalent degree)',
    intake: 40,
    subjects: ['History', 'Political Science', 'Sociology', 'Hindi Literature'],
  },
  {
    id: 'msc',
    code: 'PG-202',
    title: 'Master of Science (M.Sc.)',
    level: 'PG',
    stream: 'Pure & Applied Sciences',
    duration: '2 Years (4 Semesters)',
    eligibility: 'B.Sc. in relevant science discipline',
    intake: 30,
    subjects: ['Chemistry', 'Physics', 'Botany', 'Mathematics'],
  },
  {
    id: 'mcom',
    code: 'PG-203',
    title: 'Master of Commerce (M.Com.)',
    level: 'PG',
    stream: 'Advanced Commerce & Finance',
    duration: '2 Years (4 Semesters)',
    eligibility: 'B.Com. or B.B.A. degree',
    intake: 40,
    subjects: ['Advanced Accounting', 'Financial Management', 'Managerial Economics', 'Research Methodology'],
  },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: 'library',
    indexLabel: 'Facility 01',
    title: 'Central Library & Reading Room',
    subtitle: 'Quiet Study Hall · Print Archive & Digital Reference',
    image: INSTITUTE_IMAGES.library,
    caption: 'Fig. 2 — Central Reading Room and archival reference stacks at AKSHAT MAHAYIDYALAS.',
    description:
      'Our Central Library provides a peaceful, sunlit study environment stocked with over 18,500 textbooks, reference encyclopedias, university question banks, national newspapers, and academic journals covering both undergraduate and postgraduate syllabi.',
    highlights: [
      { label: 'Collection', value: '18,500+ Books & Reference Volumes' },
      { label: 'Seating Capacity', value: '140 Reading Seats' },
      { label: 'Periodicals', value: '35+ National Journals & Magazines' },
      { label: 'Library Hours', value: '08:30 AM – 04:30 PM (Mon–Sat)' },
    ],
  },
  {
    id: 'laboratory',
    indexLabel: 'Facility 02',
    title: 'Science & Computer Laboratories',
    subtitle: 'Physics · Chemistry · Biology · Computing Workstations',
    image: INSTITUTE_IMAGES.scienceLab,
    caption: 'Fig. 3 — Integrated science benches and desktop computing workstations for practical batches.',
    description:
      'Dedicated practical laboratories enable students to test concepts firsthand. Equipped with optical microscopes, analytical glassware, chemistry fume hoods, physics apparatus, and high-speed desktop workstations for BCA and research students.',
    highlights: [
      { label: 'Science Labs', value: 'Physics, Chemistry, Botany & Zoology' },
      { label: 'Computer Lab', value: '45 Networked Desktop Workstations' },
      { label: 'Batch Supervision', value: 'Guided Faculty & Lab Assistants' },
      { label: 'Safety Standard', value: 'Fire Safety & First-Aid Equipped' },
    ],
  },
  {
    id: 'seminar',
    indexLabel: 'Facility 03',
    title: 'Academic Seminar Hall & Courtyard',
    subtitle: 'Guest Lectures · Workshops · Departmental Seminars',
    image: INSTITUTE_IMAGES.courtyardSeminar,
    caption: 'Fig. 4 — Open-arch seminar hall overlooking the main stone courtyard.',
    description:
      'Designed for academic lectures, student paper presentations, and career guidance workshops, the seminar hall connects directly to the shaded campus courtyard for informal faculty-student mentorship.',
    highlights: [
      { label: 'Hall Capacity', value: '180 Seated Participants' },
      { label: 'Audio-Visual', value: 'Projector & Podium Sound System' },
      { label: 'Weekly Events', value: 'Debates, Quizzes & Career Talks' },
      { label: 'Access', value: 'Open for All UG & PG Departments' },
    ],
  },
];

export const SOCIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'nss',
    indexLabel: '01',
    title: 'National Service Scheme (NSS) & Community Outreach',
    schedule: 'Monthly Campus & Village Drives',
    summary:
      'Student volunteers organize health awareness rallies, cleanliness drives, and community book donations in neighboring areas.',
  },
  {
    id: 'green-campus',
    indexLabel: '02',
    title: 'Tree Plantation & Green Campus Initiative',
    schedule: 'Monsoon & Annual Environment Week',
    summary:
      'Annual sapling plantation across the campus grounds alongside workshops on water conservation and plastic-free classrooms.',
  },
  {
    id: 'cultural',
    indexLabel: '03',
    title: 'Annual Cultural & Literary Festival',
    schedule: 'Winter Academic Term',
    summary:
      'Inter-departmental competitions in folk music, classical dance, essay writing, poetry recitation, and stage theatre.',
  },
  {
    id: 'sports',
    indexLabel: '04',
    title: 'Annual Athletics, Sports & Blood Donation Camp',
    schedule: 'Spring Semester',
    summary:
      'Track and field meets, cricket and kabaddi tournaments, plus a voluntary campus blood donation camp with local hospitals.',
  },
];

export const DEFAULT_HOSTINGER_NOTICE = {
  hostingProvider: 'Web Server',
  errorCode: 'HTTP 503 · Temporary Server Notice',
  headline: 'Website Already Hosted on Server — Currently Under Development',
  message:
    'The official website of AKSHAT MAHAYIDYALAS has already been hosted on the server, but there is currently a temporary server/configuration error while new modules are being linked. Our team is actively updating all admissions, timetable, and portal pages—the complete website will be updated within two to three days.',
  etaText: 'Expected Full Update: Within 2–3 Days',
  contactEmail: 'info@akshatmahayidyalas.edu.in',
  contactPhone: '+91 98000 00000',
  address: 'AKSHAT MAHAYIDYALAS Campus, Main Institutional Road',
};

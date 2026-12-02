export interface CourseItem {
  id: string;
  code: string;
  title: string;
  level: 'UG' | 'PG';
  stream: string;
  duration: string;
  eligibility: string;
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

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
}

export const INSTITUTE_IMAGES = {
  logo: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.28.46_PM__1__76096c78.jpeg',
  campusHero: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.28.46_PM__2__0a64a1e6.jpeg',
  entranceSignboard: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.28.45_PM__2__e7fc994f.jpeg',
  computerLabWide: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.28.47_PM__1__a059c925.jpeg',
  computerTraining: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.28.44_PM_bb8acdfb.jpeg',
  counsellingRoom: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.28.45_PM_64585c72.jpeg',
  officeRoom: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.28.45_PM__1__06303dcb.jpeg',
  socialActivities: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.16.30_PM_aadf194e.jpeg',
  foundationBus: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.23.44_PM_4b3cc1aa.jpeg',
  studentBag: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.28.46_PM_b7850a62.jpeg',
  outreachTransport: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.28.47_PM__2__96ece712.jpeg',
  certificate: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.28.48_PM__1__14df0092.jpeg',
  admissionBrochure: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.09.50_PM_6adef791.jpeg',
  directorPortrait: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_12.15.00_PM_85abcc52.jpeg',
  apsUniversityLogo: '/assets/aistudio/aps_university_logo.png',
} as const;

export const INSTITUTE_PROFILE = {
  name: 'AKSHAT MAHAVIDYALAY',
  hindiName: 'अक्षत स्मृति महाविद्यालय, सितपुरा (म.प्र.)',
  collegeCode: 'INS2857',
  tagline: 'Recognized by Dept. of Higher Education, Govt. of M.P. · Affiliated to APS University, Rewa',
  introduction:
    'Akshat Mahavidyalaya (College Code: INS2857) was founded in 2019–20 by Akshat Foundation with the mission of bringing quality higher education to rural students around Sitpura and Satna—ensuring sons and daughters of rural families receive degree education, free bags, ID cards, notes, and NEP 2020 textbooks without traveling to distant cities.',
  collegeProfile:
    'Located 8 km from Satna in Gram Post Sitpura, District Satna (Madhya Pradesh), Akshat Smriti Mahavidyalaya is recognized by the Department of Higher Education, Government of Madhya Pradesh (Bhopal) and affiliated with Awadhesh Pratap Singh (APS) University, Rewa. Under the guidance of our Director, Principal, and dedicated faculty, students benefit from Wi-Fi computer labs, LCD projector classrooms, Spoken English & Personality Development sessions, and full access to State Government scholarship schemes.',
  directorName: 'Aarti Singh',
  directorNote:
    'Our college was established with a clear purpose: students from rural communities deserve experienced faculty, modern computer and science labs, and full government scholarship support right near their homes.',
  metrics: [
    { label: 'College Code', value: 'INS2857', detail: 'Higher Education, M.P.' },
    { label: 'Founded', value: '2019–20', detail: 'Akshat Foundation' },
    { label: 'Degree Programs', value: '07', detail: 'UG, PG & P.G.D.C.A.' },
    { label: 'Student Benefits', value: 'Free Kit', detail: 'Bag, ID Card, Notes & Books' },
  ],
  detailsList: [
    { term: 'Institution Name', description: 'AKSHAT MAHAVIDYALAY (Akshat Smriti Mahavidyalaya)' },
    { term: 'Director', description: 'Aarti Singh' },
    { term: 'College Code', description: 'INS2857' },
    { term: 'Recognition', description: 'Department of Higher Education, Govt. of M.P., Bhopal' },
    { term: 'University Affiliation', description: 'Awadhesh Pratap Singh (APS) University, Rewa (M.P.)' },
    { term: 'Founded Year', description: '2019–20' },
    { term: 'Campus Location', description: 'Gram Post Sitpura, 8 km from Satna, Dist. Satna (M.P.)' },
    { term: 'City Office', description: 'Opp. Gupta Palace, Pushpraj Colony, Satna (M.P.)' },
  ],
  highlightsList: [
    'Experienced, dedicated, and qualified faculty mentorship',
    'Science laboratory, NEP 2020 free textbook library & Wi-Fi Computer Lab',
    'Free Bag, ID Card, and Notes for enrolled students',
    'Free education for differently-abled & minority students; special fee concession for General category',
    'Regular Spoken English, Personality Development & LCD Projector classes',
    'Indoor & outdoor sports playground, IT training & placement assistance',
  ],
};

export const COURSES: CourseItem[] = [
  {
    id: 'ba',
    code: 'UG · INS2857',
    title: 'Bachelor of Arts (B.A.)',
    level: 'UG',
    stream: 'Undergraduate · 3 Years',
    duration: '3 Years',
    eligibility: '12th Pass (Any Stream)',
    subjects: [
      'Computer Application',
      'Sociology',
      'Economics',
      'Political Science',
      'Home Science',
    ],
  },
  {
    id: 'bsc',
    code: 'UG · INS2857',
    title: 'Bachelor of Science (B.Sc.)',
    level: 'UG',
    stream: 'Undergraduate · 3 Years',
    duration: '3 Years',
    eligibility: '12th Pass with Science',
    subjects: ['Computer Science', 'Physics', 'Chemistry', 'Biotechnology'],
  },
  {
    id: 'bca',
    code: 'UG · INS2857',
    title: 'Bachelor of Computer Applications (B.C.A.)',
    level: 'UG',
    stream: 'Undergraduate · 3 Years',
    duration: '3 Years',
    eligibility: '12th Pass',
    subjects: ['All Compulsory Computer & IT Subjects', 'Programming & Database Lab'],
  },
  {
    id: 'bcom',
    code: 'UG · INS2857',
    title: 'Bachelor of Commerce (B.Com.)',
    level: 'UG',
    stream: 'Undergraduate · 3 Years',
    duration: '3 Years',
    eligibility: '12th Pass',
    subjects: ['Financial Accounting', 'Commerce & Business Economics', 'NEP 2020 Syllabus'],
  },
  {
    id: 'ma',
    code: 'PG · INS2857',
    title: 'Master of Arts (M.A.)',
    level: 'PG',
    stream: 'Postgraduate · 2 Years',
    duration: '2 Years',
    eligibility: 'Graduation (Bachelor Degree)',
    subjects: ['Postgraduate Humanities & Social Sciences (APS University Syllabus)'],
  },
  {
    id: 'msw',
    code: 'PG · INS2857',
    title: 'Master of Social Work (M.S.W.)',
    level: 'PG',
    stream: 'Postgraduate · 2 Years',
    duration: '2 Years',
    eligibility: 'Graduation in Any Discipline',
    subjects: ['Rural Development', 'Community Welfare', 'Gram Panchayat Fieldwork'],
  },
  {
    id: 'pgdca',
    code: 'PG · INS2857',
    title: 'Post Graduate Diploma in Computer Applications (P.G.D.C.A.)',
    level: 'PG',
    stream: 'Postgraduate Diploma · 1 Year',
    duration: '1 Year',
    eligibility: 'Graduation in Any Discipline',
    subjects: ['Computer Fundamentals', 'Office Automation', 'Database & Wi-Fi Lab Practicals'],
  },
];

export const SCHOLARSHIPS_AND_DOCS = {
  scholarships: [
    'Gaon Ki Beti Yojana (गाँव की बेटी योजना)',
    'Dr. Shyama Prasad Mukherjee Scholarship (डॉ. श्यामा जी मुखर्जी)',
    'Pratibha Kiran Yojana & Awas Yojana',
    'Free Education & Scholarship for SC / ST / OBC, Differently-Abled & Minority Students',
    'Special Fee Concession for General Category Students',
  ],
  documents: [
    '4 Passport-Size Photographs',
    '10th & 12th Marksheets',
    'Aadhaar Card & Bank Account Passbook',
    'Transfer Certificate (TC) & Character Certificate',
    'Caste & Income Certificates',
    'Samagra ID (समग्र पहचान पत्र)',
    'Migration & Gap Certificate (if applicable)',
  ],
};

export const FACILITIES: FacilityItem[] = [
  {
    id: 'computer-lab',
    indexLabel: 'Facility 01',
    title: 'Wi-Fi Computer Laboratory',
    subtitle: 'B.C.A. · B.Sc. Computer Science · P.G.D.C.A.',
    image: INSTITUTE_IMAGES.computerLabWide,
    caption: 'Fig. 2 — Students practicing on desktop workstations inside the Computer Lab.',
    description:
      'Our spacious Wi-Fi enabled Computer Laboratory provides individual desktop workstations for B.C.A., B.Sc. (Computer Science), B.A. (Computer Application), and P.G.D.C.A. students—alongside basic IT literacy and placement preparation for every learner.',
    highlights: [
      { label: 'Programs Supported', value: 'B.C.A., B.Sc. CS, B.A. CA & P.G.D.C.A.' },
      { label: 'Connectivity', value: 'Wi-Fi Enabled Computing Wing' },
      { label: 'Audio-Visual', value: 'LCD Projector Classroom Support' },
      { label: 'Career Focus', value: 'Basic IT & Placement Guidance' },
    ],
  },
  {
    id: 'science-library',
    indexLabel: 'Facility 02',
    title: 'Library (Free NEP 2020 Books) & Practical Training',
    subtitle: 'College Librarian · Free Notes, Bag, ID Card & Science Lab',
    image: INSTITUTE_IMAGES.computerTraining,
    caption: 'Fig. 3 — Faculty-guided practical session and academic instruction on campus.',
    description:
      'Supervised by our College Librarian, all course textbooks are provided free of cost as per NEP 2020 alongside complimentary study notes, college bag, and ID card. Our Science Laboratory supports practicals in Physics, Chemistry, and Biotechnology.',
    highlights: [
      { label: 'NEP 2020 Library', value: 'Course Books Available Free of Cost' },
      { label: 'Student Kit', value: 'Free College Bag, ID Card & Notes' },
      { label: 'Science Lab', value: 'Physics, Chemistry & Biotechnology' },
      { label: 'Skill Classes', value: 'Spoken English & Personality Dev.' },
    ],
  },
  {
    id: 'counselling-office',
    indexLabel: 'Facility 03',
    title: 'Counselling Room & Administrative Office',
    subtitle: 'Admissions Guidance · Scholarship Assistance · Office Desk',
    image: INSTITUTE_IMAGES.counsellingRoom,
    caption: 'Fig. 4 — Student Counselling Room for subject selection and scholarship guidance.',
    description:
      'Dedicated Counselling Room and Administrative Office ("कार्यालय कक्ष") where students and parents receive personal guidance on course choices, APS University enrollment, and Madhya Pradesh government scholarship applications.',
    highlights: [
      { label: 'Counselling Support', value: 'Subject & Career Guidance' },
      { label: 'Scholarships Desk', value: 'Gaon Ki Beti, Pratibha Kiran & SC/ST/OBC' },
      { label: 'Campus Transport', value: 'Dedicated College Bus Facility' },
      { label: 'Office Hours', value: 'Mon–Sat · 08:30 AM – 04:00 PM' },
    ],
  },
];

export const SOCIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'youth-festival',
    indexLabel: '01',
    title: 'Youth Festival & Sports Competitions (युवा उत्सव एवं खेल-कूद)',
    schedule: 'Indoor & Outdoor Playground',
    summary:
      'Annual inter-college and campus competitions including indoor games (Carrom, Chess), outdoor sports, and Youth Festival prize distribution ceremonies.',
  },
  {
    id: 'tree-plantation',
    indexLabel: '02',
    title: 'Village Tree Plantation & Cleanliness Drives',
    schedule: 'Sitpura & Nearby Villages',
    summary:
      'Students and faculty regularly plant trees across nearby villages and lead cleanliness campaigns in Gram Panchayat Sitpura.',
  },
  {
    id: 'voter-awareness',
    indexLabel: '03',
    title: 'Gram Panchayat Voter Awareness Campaigns',
    schedule: 'Rural Civic Outreach',
    summary:
      'Community awareness drives educating rural citizens in the Gram Panchayat on democratic participation and voter registration.',
  },
  {
    id: 'health-foundation',
    indexLabel: '04',
    title: 'Health Camps & Akshat Foundation Day',
    schedule: 'Annual Welfare Program',
    summary:
      'Organizing rural Health Camps, water awareness initiatives, and annual Akshat Foundation Day programs serving Sitpura and Satna.',
  },
];

export const CAMPUS_GALLERY: GalleryItem[] = [
  {
    id: 'entrance-board',
    title: 'College Entrance & Affiliation Signboard',
    caption: 'Akshat Smriti Mahavidyalaya Sitpura · Affiliated to APS University, Rewa',
    image: INSTITUTE_IMAGES.entranceSignboard,
  },
  {
    id: 'foundation-day',
    title: 'Akshat Foundation Day & Bus Service',
    caption: 'Annual Foundation Day celebrations and student bus facility',
    image: INSTITUTE_IMAGES.foundationBus,
  },
  {
    id: 'student-kit',
    title: 'Free Student Backpack & Kit',
    caption: 'Complimentary college bag, ID card, and study notes provided to students',
    image: INSTITUTE_IMAGES.studentBag,
  },
  {
    id: 'office-room',
    title: 'Administrative Office (कार्यालय कक्ष)',
    caption: 'Admissions & scholarship support desk at Sitpura campus',
    image: INSTITUTE_IMAGES.officeRoom,
  },
  {
    id: 'certificate',
    title: 'Youth Festival & Sports Certificate',
    caption: 'Certificate of merit awarded during annual sports & cultural competitions',
    image: INSTITUTE_IMAGES.certificate,
  },
  {
    id: 'admission-brochure',
    title: 'Official Admission Brochure (INS2857)',
    caption: 'Complete Hindi admission prospectus, courses, scholarships & required documents',
    image: INSTITUTE_IMAGES.admissionBrochure,
  },
];

export const CONTACT_INFO = {
  instituteName: 'AKSHAT MAHAVIDYALAY',
  collegeCode: 'INS2857',
  affiliation: 'Awadhesh Pratap Singh (APS) University, Rewa (M.P.)',
  recognition: 'Dept. of Higher Education, Govt. of M.P., Bhopal',
  officeHours: 'Monday to Saturday · 08:30 AM – 04:00 PM',
  contactEmail: 'aessitpura@gmail.com',
  contactPhone: '7000917721',
  campusAddress: 'Gram Post Sitpura (8 km from Satna), District Satna (M.P.)',
  cityOfficeAddress: 'Opposite Gupta Palace, Pushpraj Colony, Satna (M.P.)',
};

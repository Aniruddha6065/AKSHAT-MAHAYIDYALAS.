export interface CourseItem {
  id: string;
  code: string;
  title: string;
  level: 'UG' | 'PG';
  stream: string;
  duration: string;
  degreeDate: string;
  eligibility: string;
  intake: string;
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
  name: 'AKSHAT MAHAYIDYALAY',
  tagline: 'Affiliated to Awadhesh Pratap Singh University, Rewa (M.P.)',
  introduction:
    'Akshat Mahavidyalaya (Akshat College) was founded in 2019–20 with the aim of providing quality rural education to underprivileged students and raising the standard of higher education in rural areas—ensuring that the sons and daughters of rural families do not have to travel to distant cities for their college degrees.',
  collegeProfile:
    'Located 8 km from Satna in Gram Panchayat Sitpur (Madhya Pradesh) and affiliated with Awadhesh Pratap Singh (APS) University, Rewa, Akshat Mahavidyalaya serves students across Satna and surrounding villages. Guided by the Director and experienced faculty, the institute delivers undergraduate, postgraduate, and diploma programs alongside free NEP 2020 textbook access, practical science and computing laboratories, and active village outreach.',
  directorNote:
    'Our college was established with a clear promise: sons and daughters of rural communities should receive complete higher education close to home, without financial or distance barriers.',
  metrics: [
    { label: 'Founded', value: '2019–20', detail: 'Rural Higher Education' },
    { label: 'Degree Programs', value: '000', detail: 'UG, PG & P.G.D.C.A.' },
    { label: 'Library Volumes', value: '000', detail: 'Free Books per NEP 2020' },
    { label: 'Dedicated Labs', value: '02', detail: 'Science Lab & Computer Lab' },
  ],
  detailsList: [
    { term: 'Institution Name', description: 'AKSHAT MAHAYIDYALAY' },
    { term: 'University Affiliation', description: 'Awadhesh Pratap Singh (APS) University, Rewa (M.P.)' },
    { term: 'Founded Year', description: '2019–20' },
    { term: 'Campus Location', description: 'Gram Panchayat Sitpur, 8 km from Satna (M.P.)' },
    { term: 'Degree Date / Session', description: '000' },
    { term: 'Library Facility', description: 'Free Course Books per NEP 2020 (Volume: 000)' },
    { term: 'Laboratories', description: 'Science Lab & Computer Lab' },
  ],
};

export const COURSES: CourseItem[] = [
  {
    id: 'ba',
    code: 'UG-01',
    title: 'Bachelor of Arts (B.A.)',
    level: 'UG',
    stream: 'Undergraduate · Three Years',
    duration: '3 Years',
    degreeDate: '000',
    eligibility: '10+2 / Higher Secondary Pass',
    intake: '000',
    subjects: ['Arts & Humanities', 'Social Sciences', 'Literature', 'NEP 2020 Curriculum'],
  },
  {
    id: 'bsc',
    code: 'UG-02',
    title: 'Bachelor of Science (B.Sc.)',
    level: 'UG',
    stream: 'Undergraduate · Three Years',
    duration: '3 Years',
    degreeDate: '000',
    eligibility: '10+2 with Science',
    intake: '000',
    subjects: ['Physics', 'Chemistry', 'Biology / Mathematics', 'Science Lab Practicals'],
  },
  {
    id: 'bcom',
    code: 'UG-03',
    title: 'Bachelor of Commerce (B.Com.)',
    level: 'UG',
    stream: 'Undergraduate · Three Years',
    duration: '3 Years',
    degreeDate: '000',
    eligibility: '10+2 Commerce or Equivalent',
    intake: '000',
    subjects: ['Financial Accounting', 'Business Studies', 'Economics', 'NEP 2020 Curriculum'],
  },
  {
    id: 'ma',
    code: 'PG-01',
    title: 'Master of Arts (M.A.)',
    level: 'PG',
    stream: 'Postgraduate · Two Years',
    duration: '2 Years',
    degreeDate: '000',
    eligibility: 'Graduation (Bachelor Degree)',
    intake: '000',
    subjects: ['Postgraduate Humanities & Social Sciences (APS University Syllabus)'],
  },
  {
    id: 'msw',
    code: 'PG-02',
    title: 'Master of Social Work (M.S.W.)',
    level: 'PG',
    stream: 'Postgraduate · Two Years',
    duration: '2 Years',
    degreeDate: '000',
    eligibility: 'Graduation in Any Discipline',
    intake: '000',
    subjects: ['Rural Development', 'Community Welfare', 'Panchayat & Social Fieldwork'],
  },
  {
    id: 'pgdca',
    code: 'PG-03',
    title: 'Post Graduate Diploma in Computer Applications (P.G.D.C.A.)',
    level: 'PG',
    stream: 'Postgraduate Diploma · 1 Year',
    duration: '1 Year',
    degreeDate: '000',
    eligibility: 'Graduation in Any Discipline',
    intake: '000',
    subjects: ['Computer Fundamentals', 'Office Automation', 'Database & Web Lab Practicals'],
  },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: 'library',
    indexLabel: 'Facility 01',
    title: 'Central Library (Free Books per NEP 2020)',
    subtitle: 'College Librarian · Free Course Textbooks for Students',
    image: INSTITUTE_IMAGES.library,
    caption: 'Fig. 2 — Central Library and reading room at AKSHAT MAHAYIDYALAY.',
    description:
      'Supervised by the College Librarian, all course textbooks in the library (catalogue volume: 000) are available completely free of cost from the college as per NEP 2020 (National Education Policy 2020), supporting rural students across all Undergraduate and Postgraduate programs.',
    highlights: [
      { label: 'Course Books', value: 'Free of Cost (as per NEP 2020)' },
      { label: 'Library Volume', value: '000' },
      { label: 'Management', value: 'Dedicated College Librarian' },
      { label: 'Coverage', value: 'B.A., B.Sc., B.Com., M.A., M.S.W., P.G.D.C.A.' },
    ],
  },
  {
    id: 'science-lab',
    indexLabel: 'Facility 02',
    title: 'Science Laboratory',
    subtitle: 'Practical Equipment · Undergraduate Science Wing',
    image: INSTITUTE_IMAGES.scienceLab,
    caption: 'Fig. 3 — Science Laboratory at AKSHAT MAHAYIDYALAY.',
    description:
      'Equipped for B.Sc. practical coursework, the Science Lab enables rural science students to conduct supervised experiments in physics, chemistry, and life sciences directly on campus without traveling to distant cities.',
    highlights: [
      { label: 'Primary Wing', value: 'B.Sc. Practical Training' },
      { label: 'Instruction', value: 'Guided Faculty & Lab Demonstrations' },
      { label: 'Focus', value: 'Hands-on Experimentation' },
      { label: 'Access', value: 'All Science Students' },
    ],
  },
  {
    id: 'computer-lab',
    indexLabel: 'Facility 03',
    title: 'Computer Laboratory',
    subtitle: 'P.G.D.C.A. & Digital Literacy Workstations',
    image: INSTITUTE_IMAGES.courtyardSeminar,
    caption: 'Fig. 4 — Computer Laboratory and Seminar Space at AKSHAT MAHAYIDYALAY.',
    description:
      'Dedicated Computer Lab supporting P.G.D.C.A. students and digital skill modules across UG and PG streams, giving rural students practical exposure to computing, office tools, and digital applications.',
    highlights: [
      { label: 'Primary Program', value: 'P.G.D.C.A. & Digital Skills' },
      { label: 'Workstations', value: 'Structured Lab Sessions' },
      { label: 'Training', value: 'Practical Computing & Software' },
      { label: 'Availability', value: 'Regular College Hours' },
    ],
  },
];

export const SOCIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'tree-plantation',
    indexLabel: '01',
    title: 'Village Tree Plantation Drives',
    schedule: 'Sitpur & Nearby Villages',
    summary:
      'Students and faculty regularly plant trees across nearby villages and campus grounds to protect rural greenery and promote environmental responsibility.',
  },
  {
    id: 'cleanliness',
    indexLabel: '02',
    title: 'Cleanliness & Swachhata Campaigns',
    schedule: 'Gram Panchayat Sitpur',
    summary:
      'Organized cleanliness drives across village lanes, public spaces, and college premises to cultivate civic hygiene and community pride.',
  },
  {
    id: 'voter-awareness',
    indexLabel: '03',
    title: 'Gram Panchayat Voter Awareness Drives',
    schedule: 'Village Panchayat Outreach',
    summary:
      'Awareness programs educating rural citizens in the Gram Panchayat about voting rights, democratic participation, and civic responsibility.',
  },
  {
    id: 'health-camp',
    indexLabel: '04',
    title: 'Community Health & Jal Awareness Camps',
    schedule: 'Annual Rural Welfare Camp',
    summary:
      'Organizing rural Health Camps and water/sanitation awareness drives in collaboration with local community health volunteers.',
  },
];

export const DEFAULT_HOSTINGER_NOTICE = {
  hostingProvider: 'Web Server',
  errorCode: 'Official Institute Portal',
  headline: 'Website Management & Simple HTML Export',
  message:
    'Update contact information for AKSHAT MAHAYIDYALAY or download a clean, single-file HTML and JavaScript version of this homepage for direct upload to your web server.',
  etaText: 'Founded 2019–20 · Sitpur, Satna (M.P.)',
  contactEmail: 'info@akshatmahayidyalay.edu.in',
  contactPhone: '+91 98000 00000',
  address: 'Gram Panchayat Sitpur, 8 km from Satna (M.P.)',
};

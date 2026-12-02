import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  CAMPUS_GALLERY,
  CONTACT_INFO,
  COURSES,
  FACILITIES,
  GalleryItem,
  INSTITUTE_IMAGES,
  INSTITUTE_PROFILE,
  SCHOLARSHIPS_AND_DOCS,
  SOCIAL_ACTIVITIES,
} from './data/instituteData';
import { ResilientImage } from './components/ResilientImage';

type CourseFilter = 'ALL' | 'UG' | 'PG';

const REVEAL_TRANSITION = {
  duration: 0.32,
  ease: [0.16, 1, 0.3, 1] as const,
};

const NAV_LINKS = [
  { href: '#profile', label: 'About Us' },
  { href: '#courses', label: 'Courses' },
  { href: '#facilities', label: 'Library & Lab' },
  { href: '#activities', label: 'Activities' },
  { href: '#gallery', label: 'Gallery' },
] as const;

export default function App() {
  const [courseFilter, setCourseFilter] = useState<CourseFilter>('ALL');
  const [courseQuery, setCourseQuery] = useState('');
  const [selectedGalleryItem, setSelectedGalleryItem] =
    useState<GalleryItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('profile');
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [selectedProgram, setSelectedProgram] = useState('B.A. (Undergraduate)');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [inquiryError, setInquiryError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    id: string;
    name: string;
    course: string;
    sheetSynced: boolean;
  } | null>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setShowBackToTop(latest > 380);
  });

  useEffect(() => {
    const sectionIds = ['profile', 'courses', 'facilities', 'activities', 'gallery', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const selectedGalleryIndex = useMemo(() => {
    if (!selectedGalleryItem) return -1;
    return CAMPUS_GALLERY.findIndex((item) => item.id === selectedGalleryItem.id);
  }, [selectedGalleryItem]);

  const stepGallery = (direction: -1 | 1) => {
    if (selectedGalleryIndex < 0) return;
    const nextIndex =
      (selectedGalleryIndex + direction + CAMPUS_GALLERY.length) %
      CAMPUS_GALLERY.length;
    setSelectedGalleryItem(CAMPUS_GALLERY[nextIndex]);
  };

  useEffect(() => {
    if (!selectedGalleryItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedGalleryItem(null);
      } else if (event.key === 'ArrowRight') {
        stepGallery(1);
      } else if (event.key === 'ArrowLeft') {
        stepGallery(-1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedGalleryItem, selectedGalleryIndex]);

  const filteredCourses = useMemo(() => {
    const query = courseQuery.trim().toLowerCase();
    return COURSES.filter((course) => {
      const matchesLevel =
        courseFilter === 'ALL' || course.level === courseFilter;
      if (!matchesLevel) return false;
      if (!query) return true;
      return (
        course.title.toLowerCase().includes(query) ||
        course.stream.toLowerCase().includes(query) ||
        course.subjects.some((subject) => subject.toLowerCase().includes(query))
      );
    });
  }, [courseFilter, courseQuery]);

  const handleInquirySubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = senderName.trim();
    const trimmedPhone = senderPhone.trim();
    const trimmedMessage = inquiryMessage.trim();
    if (!trimmedName || !trimmedPhone || inquirySubmitting) return;

    setInquirySubmitting(true);
    setInquiryError(null);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          phone: trimmedPhone,
          course: selectedProgram,
          message: trimmedMessage,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        id?: string;
        sheetSynced?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setInquiryError(
          data.error || 'Could not submit inquiry. Please verify your details and try again.'
        );
        return;
      }

      setSubmittedRecord({
        id: data.id || 'RECORDED',
        name: trimmedName,
        course: selectedProgram,
        sheetSynced: Boolean(data.sheetSynced),
      });
      setSenderName('');
      setSenderPhone('');
      setInquiryMessage('');
    } catch {
      setInquiryError(
        `Unable to reach the server right now. You can call ${CONTACT_INFO.contactPhone} or email ${CONTACT_INFO.contactEmail}.`
      );
    } finally {
      setInquirySubmitting(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-[#FBF9F5] text-[#1C1917] overflow-x-clip">
        {/* Institutional Masthead Header: Left Akshat Logo · Center Name · Right Govt M.P. & APS University Logo */}
        <header className="bg-white border-b border-stone-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-3.5 grid grid-cols-12 items-center gap-2 sm:gap-4">
            {/* Left: AKSHAT MAHAVIDYALAY Logo */}
            <div className="col-span-3 md:col-span-3 flex items-center justify-start">
              <a
                href="#top"
                aria-label="AKSHAT MAHAVIDYALAY Home"
                className="inline-flex items-center shrink-0 hover:opacity-90 transition-opacity"
              >
                <img
                  src={INSTITUTE_IMAGES.logo}
                  alt="AKSHAT MAHAVIDYALAY Logo"
                  referrerPolicy="no-referrer"
                  className="h-11 sm:h-14 md:h-15 w-auto rounded border border-stone-200 bg-white p-0.5 sm:p-1 object-contain"
                />
              </a>
            </div>

            {/* Center: Name of AKSHAT MAHAVIDYALAY */}
            <div className="col-span-6 md:col-span-5 text-center space-y-0.5 sm:space-y-1">
              <a
                href="#top"
                className="font-serif text-base sm:text-2xl md:text-[28px] font-semibold tracking-tight text-stone-900 hover:text-[#1E3A8A] transition-colors block leading-tight"
              >
                AKSHAT MAHAVIDYALAY
              </a>
              <p className="text-[11px] sm:text-xs text-stone-600 leading-snug">
                Sitpura, Dist. Satna (M.P.) · Code:{' '}
                <span className="font-mono font-medium text-stone-800">
                  {INSTITUTE_PROFILE.collegeCode}
                </span>
              </p>
            </div>

            {/* Right: Recognized by Dept. of Higher Education, Govt. of M.P. · Affiliated to APS University, Rewa + Logo */}
            <div className="col-span-3 md:col-span-4 flex items-center justify-end gap-2.5">
              <p className="hidden md:block text-[11px] lg:text-xs text-stone-700 leading-snug text-right max-w-[230px]">
                Recognized by Dept. of Higher Education, Govt. of M.P. · Affiliated to APS University, Rewa
              </p>
              <img
                src={INSTITUTE_IMAGES.apsUniversityLogo}
                alt="Awadhesh Pratap Singh University, Rewa Logo"
                referrerPolicy="no-referrer"
                className="h-11 sm:h-14 md:h-15 w-auto rounded-full border border-stone-200 bg-white p-0.5 object-contain shrink-0"
              />
            </div>

            {/* Compact recognition line on mobile phones */}
            <p className="col-span-12 md:hidden text-[11px] text-stone-600 text-center pt-1 border-t border-stone-100 leading-snug">
              Recognized by Dept. of Higher Education, Govt. of M.P. · Affiliated to APS University, Rewa
            </p>
          </div>
        </header>

        {/* Single-Row Sticky Navigation Bar */}
        <div className="sticky top-0 z-30 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-stone-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3 sm:gap-6">
            <a
              href="#top"
              className="font-serif text-xs sm:text-sm font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0"
            >
              AKSHAT MAHAVIDYALAY
            </a>

            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-700"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[#1E3A8A] font-semibold'
                        : 'hover:text-[#1E3A8A]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavUnderline"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#1E3A8A] rounded-full"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={`tel:${CONTACT_INFO.contactPhone}`}
                aria-label={`Call ${CONTACT_INFO.contactPhone}`}
                className="sm:hidden inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#1E3A8A] bg-white border border-stone-300 rounded-lg active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Call</span>
              </a>

              <a
                href="#contact"
                className="px-3.5 sm:px-4 py-1.5 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172554] active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0"
              >
                Contact Us
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg border border-stone-300 bg-white text-stone-700 hover:bg-stone-100 active:scale-[0.96] transition-all shrink-0"
              >
                {mobileMenuOpen ? (
                  <X className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Menu className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Collapsible Navigation Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                id="mobile-nav-drawer"
                aria-label="Mobile Navigation"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="md:hidden overflow-hidden bg-white border-t border-stone-200"
              >
                <div className="px-4 py-3 grid grid-cols-2 gap-2 text-sm">
                  {NAV_LINKS.map((link) => {
                    const isActive = activeSection === link.href.slice(1);
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`px-3 py-2.5 rounded-lg font-medium transition-colors ${
                          isActive
                            ? 'bg-[#1E3A8A]/10 text-[#1E3A8A] font-semibold'
                            : 'text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        {link.label}
                      </a>
                    );
                  })}
                  <a
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3 py-2.5 rounded-lg font-medium transition-colors ${
                      activeSection === 'contact'
                        ? 'bg-[#1E3A8A]/10 text-[#1E3A8A] font-semibold'
                        : 'text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    Admissions &amp; Contact
                  </a>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>

          <motion.div
            aria-hidden="true"
            className="h-[2px] bg-[#1E3A8A] origin-left"
            style={{ scaleX: smoothProgress }}
          />
        </div>

        {/* Main Single-Page Content */}
        <main>
          {/* Hero Section: Campus Photo + Logo + Institute Introduction */}
          <section className="relative bg-[radial-gradient(ellipse_at_top_right,rgba(30,58,138,0.055),transparent_55%)] border-b border-stone-200">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-7 pb-9 sm:pt-10 sm:pb-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-stretch">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={REVEAL_TRANSITION}
                  className="lg:col-span-5 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={INSTITUTE_IMAGES.logo}
                        alt="Akshat Education Official Emblem"
                        referrerPolicy="no-referrer"
                        className="h-12 sm:h-14 w-auto rounded-md border border-stone-200 bg-white p-1 object-contain shrink-0"
                      />
                      <p className="text-xs font-medium text-stone-600 leading-snug">
                        {INSTITUTE_PROFILE.tagline}
                        <br />
                        <span className="font-mono text-stone-500">
                          College Code: {INSTITUTE_PROFILE.collegeCode} · Sitpura, Satna (M.P.)
                        </span>
                      </p>
                    </div>

                    <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-stone-900 leading-[1.12] [text-wrap:balance]">
                      AKSHAT MAHAVIDYALAY
                    </h1>

                    <p className="text-sm sm:text-base text-stone-700 leading-relaxed max-w-prose">
                      {INSTITUTE_PROFILE.introduction}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href="#courses"
                      className="group inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172554] active:scale-[0.98] rounded-lg shadow-xs hover:shadow-sm transition-all duration-150 whitespace-nowrap shrink-0"
                    >
                      <span>Explore UG &amp; PG Courses</span>
                      <ArrowRight
                        className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-150"
                        aria-hidden="true"
                      />
                    </a>
                    <a
                      href="#gallery"
                      className="px-4 sm:px-5 py-2.5 text-sm font-medium text-stone-800 bg-white border border-stone-300 hover:bg-stone-100 hover:border-stone-400 active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0"
                    >
                      View Campus &amp; Brochure
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...REVEAL_TRANSITION, delay: 0.08 }}
                  className="lg:col-span-7 flex flex-col"
                >
                  <figure className="flex-1 flex flex-col group">
                    <div className="aspect-[16/10] sm:aspect-[16/9] lg:h-full rounded-lg overflow-hidden border border-stone-200 bg-[#EFECE6] shadow-xs">
                      <ResilientImage
                        src={INSTITUTE_IMAGES.campusHero}
                        alt="Main campus building and bus of Akshat Smriti Mahavidyalaya Sitpura, Satna"
                        fallbackTitle="AKSHAT MAHAVIDYALAY — Sitpura, Satna Campus"
                        loading="eager"
                        fetchPriority="high"
                        className="w-full h-full object-cover group-hover:scale-[1.015] transition-transform duration-300"
                      />
                    </div>
                    <figcaption className="text-xs font-serif italic text-stone-500 mt-2">
                      Fig. 1 — Main Academic Block and College Bus, Akshat Smriti Mahavidyalaya, Sitpura, Satna (M.P.).
                    </figcaption>
                  </figure>
                </motion.div>
              </div>

              {/* 4-column Profile KPI Strip below Hero Split */}
              <div className="mt-8 pt-6 border-t border-stone-200 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {INSTITUTE_PROFILE.metrics.map((metric, index) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...REVEAL_TRANSITION, delay: 0.08 + index * 0.04 }}
                    className="bg-white/75 border border-stone-200/80 rounded-lg p-3.5 sm:p-4 hover:border-stone-300 hover:bg-white transition-all duration-200 space-y-0.5"
                  >
                    <p className="font-serif text-xl sm:text-2xl font-semibold text-stone-900 tabular-nums">
                      {metric.value}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-stone-800">{metric.label}</p>
                    <p className="text-[11px] sm:text-xs text-stone-500">{metric.detail}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 01: College Profile */}
          <motion.section
            id="profile"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={REVEAL_TRANSITION}
            className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 border-b border-stone-200"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              <div className="lg:col-span-7 space-y-5">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium uppercase tracking-widest text-stone-500">
                    01. Institutional Overview
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 [text-wrap:balance]">
                    College Profile &amp; Key Features
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-stone-700 leading-relaxed max-w-prose first-letter:text-4xl sm:first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-0.5 first-letter:text-stone-900">
                  {INSTITUTE_PROFILE.collegeProfile}
                </p>

                <blockquote className="py-5 my-2 border-y border-stone-200 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
                  <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-lg overflow-hidden border border-stone-300 bg-[#EFECE6] shrink-0">
                    <ResilientImage
                      src={INSTITUTE_IMAGES.directorPortrait}
                      alt={`${INSTITUTE_PROFILE.directorName}, Director of AKSHAT MAHAVIDYALAY`}
                      fallbackTitle={`${INSTITUTE_PROFILE.directorName} — Director`}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="font-serif italic text-base sm:text-lg text-stone-800 leading-relaxed">
                      &ldquo;{INSTITUTE_PROFILE.directorNote}&rdquo;
                    </p>
                    <footer className="mt-2 text-xs font-medium uppercase tracking-wider text-stone-600">
                      {INSTITUTE_PROFILE.directorName} · Director, AKSHAT MAHAVIDYALAY (Sitpura, Satna)
                    </footer>
                  </div>
                </blockquote>

                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-semibold text-stone-900">
                    Campus Highlights &amp; Student Support
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-stone-700 list-disc list-inside">
                    {INSTITUTE_PROFILE.highlightsList.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <figure className="group">
                  <div className="aspect-[4/3] rounded-lg overflow-hidden border border-stone-200 bg-[#EFECE6]">
                    <ResilientImage
                      src={INSTITUTE_IMAGES.entranceSignboard}
                      alt="Entrance porch signboard of Akshat Smriti Mahavidyalaya Sitpura, Satna affiliated to APS University Rewa"
                      fallbackTitle="Entrance Porch Signboard — Sitpura, Satna"
                      className="w-full h-full object-cover group-hover:scale-[1.015] transition-transform duration-300"
                    />
                  </div>
                  <figcaption className="text-xs font-serif italic text-stone-500 mt-2">
                    Main Entrance Signboard — Affiliated to Awadhesh Pratap Singh University, Rewa.
                  </figcaption>
                </figure>

                <div className="bg-white border border-stone-200 rounded-lg p-5 hover:border-stone-300 hover:shadow-sm transition-all duration-200">
                  <h3 className="font-serif text-lg font-semibold text-stone-900 pb-2.5 border-b border-stone-200">
                    Institute Quick Record
                  </h3>
                  <dl className="divide-y divide-stone-200 text-sm">
                    {INSTITUTE_PROFILE.detailsList.map((item) => (
                      <div
                        key={item.term}
                        className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4"
                      >
                        <dt className="text-xs sm:text-sm font-medium text-stone-500 shrink-0">
                          {item.term}
                        </dt>
                        <dd className="text-stone-900 sm:text-right">
                          {item.description}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Section 02: Courses Available (Undergraduate & Postgraduate) + Scholarships & Admission Docs */}
          <motion.section
            id="courses"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.06 }}
            transition={REVEAL_TRANSITION}
            className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 border-b border-stone-200"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-xs font-medium uppercase tracking-widest text-stone-500">
                  02. Academic Programs
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 [text-wrap:balance]">
                  Undergraduate &amp; Postgraduate Courses
                </h2>
                <p className="text-sm text-stone-600 leading-relaxed">
                  Undergraduate (B.A., B.Sc., B.C.A., B.Com.) and Postgraduate / Diploma (M.A., M.S.W., P.G.D.C.A.) programs affiliated to Awadhesh Pratap Singh University, Rewa (M.P.).
                </p>
              </div>

              {/* Interactive Filter Controls & Search */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={courseQuery}
                    onChange={(e) => setCourseQuery(e.target.value)}
                    placeholder="Search course or subject..."
                    aria-label="Search courses or subjects"
                    className="w-full sm:w-56 pl-9 pr-3 py-2 text-xs bg-white border border-stone-300 rounded-lg text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/25 focus:border-[#1E3A8A]"
                  />
                </div>

                <div
                  role="tablist"
                  aria-label="Filter courses by degree level"
                  className="grid grid-cols-3 sm:flex items-center gap-1 p-1 bg-[#EFECE6] rounded-lg"
                >
                  {(['ALL', 'UG', 'PG'] as const).map((tab) => {
                    const label =
                      tab === 'ALL'
                        ? 'All'
                        : tab === 'UG'
                          ? 'UG (3 Yr)'
                          : 'PG / Dip.';
                    const active = courseFilter === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setCourseFilter(tab)}
                        className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'text-stone-900'
                            : 'text-stone-600 hover:text-stone-900'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="activeCourseTab"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 bg-white rounded-md shadow-xs"
                          />
                        )}
                        <span className="relative z-10">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {filteredCourses.length === 0 ? (
              <div className="p-8 text-center bg-white border border-stone-200 rounded-lg space-y-3">
                <p className="text-sm font-medium text-stone-800">
                  No courses matched &ldquo;{courseQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCourseFilter('ALL');
                    setCourseQuery('');
                  }}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172554] active:scale-[0.98] rounded-lg transition-all"
                >
                  Reset Course Filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {filteredCourses.map((course, idx) => (
                  <motion.article
                    key={course.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{
                      ...REVEAL_TRANSITION,
                      delay: Math.min(idx * 0.04, 0.16),
                    }}
                    className="bg-white border border-stone-200 rounded-lg p-5 flex flex-col justify-between gap-4 hover:-translate-y-0.5 hover:border-[#1E3A8A]/40 hover:shadow-md transition-all duration-200"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                        <span className="font-mono text-stone-600">{course.code}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#1E3A8A]">
                          {course.level === 'UG'
                            ? 'Undergraduate (UG)'
                            : 'Postgraduate (PG)'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Duration: {course.duration}</span>
                      </div>

                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-stone-900">
                        {course.title}
                      </h3>

                      <p className="text-sm text-stone-600">
                        <span className="font-medium text-stone-800">Subjects:</span>{' '}
                        {course.subjects.join(', ')}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
                      <span>Eligibility: {course.eligibility}</span>
                      <span className="font-medium text-[#9A3412] whitespace-nowrap shrink-0">
                        Free Bag, ID Card &amp; Notes
                      </span>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}

            {/* Scholarships & Required Documents Strip */}
            <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              <div className="bg-white border border-stone-200 rounded-lg p-5 space-y-2.5 hover:border-stone-300 hover:shadow-sm transition-all duration-200">
                <h3 className="font-serif text-lg font-semibold text-stone-900">
                  Government Scholarships &amp; Fee Concessions
                </h3>
                <ul className="space-y-1 text-sm text-stone-700 list-disc list-inside">
                  {SCHOLARSHIPS_AND_DOCS.scholarships.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-stone-200 rounded-lg p-5 space-y-2.5 hover:border-stone-300 hover:shadow-sm transition-all duration-200">
                <h3 className="font-serif text-lg font-semibold text-stone-900">
                  Documents Required for Admission
                </h3>
                <ul className="space-y-1 text-sm text-stone-700 list-disc list-inside">
                  {SCHOLARSHIPS_AND_DOCS.documents.map((doc) => (
                    <li key={doc}>{doc}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.section>

          {/* Section 03: Library Facility, Wi-Fi Computer Lab & Counselling */}
          <motion.section
            id="facilities"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={REVEAL_TRANSITION}
            className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 border-b border-stone-200"
          >
            <div className="space-y-1.5 max-w-2xl mb-8">
              <p className="text-xs font-medium uppercase tracking-widest text-stone-500">
                03. Campus Infrastructure
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 [text-wrap:balance]">
                Library, Wi-Fi Computer Lab &amp; Counselling Room
              </h2>
              <p className="text-sm text-stone-600 leading-relaxed">
                Free NEP 2020 course textbooks managed by the College Librarian, Wi-Fi Computer Lab, Science Lab, and personal student counselling.
              </p>
            </div>

            <div className="space-y-9 sm:space-y-11">
              {FACILITIES.map((facility, idx) => {
                const isReversed = idx % 2 === 1;
                return (
                  <motion.div
                    key={facility.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={REVEAL_TRANSITION}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-stretch"
                  >
                    <div
                      className={`lg:col-span-6 ${
                        isReversed ? 'lg:order-2' : ''
                      }`}
                    >
                      <figure className="h-full flex flex-col group">
                        <div className="aspect-[16/10] sm:aspect-[4/3] lg:h-full rounded-lg overflow-hidden border border-stone-200 bg-[#EFECE6]">
                          <ResilientImage
                            src={facility.image}
                            alt={facility.title}
                            fallbackTitle={facility.title}
                            className="w-full h-full object-cover group-hover:scale-[1.015] transition-transform duration-300"
                          />
                        </div>
                        <figcaption className="text-xs font-serif italic text-stone-500 mt-2">
                          {facility.caption}
                        </figcaption>
                      </figure>
                    </div>

                    <div
                      className={`lg:col-span-6 flex flex-col justify-center space-y-4 ${
                        isReversed ? 'lg:order-1' : ''
                      }`}
                    >
                      <div className="space-y-1.5">
                        <p className="text-xs font-medium text-[#9A3412]">
                          {facility.indexLabel} · {facility.subtitle}
                        </p>
                        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-stone-900">
                          {facility.title}
                        </h3>
                      </div>

                      <p className="text-sm sm:text-base text-stone-700 leading-relaxed max-w-prose">
                        {facility.description}
                      </p>

                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-stone-200">
                        {facility.highlights.map((hl) => (
                          <div key={hl.label}>
                            <dt className="text-xs text-stone-500">{hl.label}</dt>
                            <dd className="text-sm font-medium text-stone-900 mt-0.5">
                              {hl.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.section>

          {/* Section 04: Social Activities & Campus Photo Gallery */}
          <motion.section
            id="activities"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={REVEAL_TRANSITION}
            className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 border-b border-stone-200"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-stretch">
              <div className="lg:col-span-6 space-y-5">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium uppercase tracking-widest text-stone-500">
                    04. Student Life &amp; Civic Engagement
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 [text-wrap:balance]">
                    Social Activities, Youth Festival &amp; Outreach
                  </h2>
                  <p className="text-sm text-stone-600 leading-relaxed max-w-prose">
                    Beyond classroom academics, students actively participate in youth festivals, sports, tree plantation, cleanliness, and village Gram Panchayat awareness drives.
                  </p>
                </div>

                <div className="divide-y divide-stone-200 border-y border-stone-200">
                  {SOCIAL_ACTIVITIES.map((activity) => (
                    <div
                      key={activity.id}
                      className="py-3.5 px-2 -mx-2 rounded-md hover:bg-white/80 transition-colors space-y-1"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-serif text-base sm:text-lg font-semibold text-stone-900">
                          {activity.indexLabel}. {activity.title}
                        </h3>
                        <span className="text-xs text-stone-500 whitespace-nowrap shrink-0">
                          {activity.schedule}
                        </span>
                      </div>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        {activity.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col">
                <figure className="flex-1 flex flex-col group">
                  <div className="aspect-[16/10] sm:aspect-[4/3] lg:h-full rounded-lg overflow-hidden border border-stone-200 bg-[#EFECE6]">
                    <ResilientImage
                      src={INSTITUTE_IMAGES.socialActivities}
                      alt="Annual function, Youth Festival and trophy distribution at Akshat Mahavidyalaya Sitpura, Satna"
                      fallbackTitle="Youth Festival & Prize Distribution Ceremony"
                      className="w-full h-full object-cover group-hover:scale-[1.015] transition-transform duration-300"
                    />
                  </div>
                  <figcaption className="text-xs font-serif italic text-stone-500 mt-2">
                    Fig. 5 — Annual cultural &amp; prize distribution ceremony at Akshat Mahavidyalaya, Sitpura.
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Campus Photo Gallery & Admission Brochure */}
            <div id="gallery" className="mt-10 pt-8 border-t border-stone-200">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
                <div className="space-y-1">
                  <p className="text-xs font-medium uppercase tracking-widest text-stone-500">
                    Campus Archive
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-stone-900">
                    Campus Photos, Certificates &amp; Official Admission Brochure
                  </h3>
                </div>
                <p className="text-xs text-stone-500">
                  Tap any photo to view full size
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {CAMPUS_GALLERY.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{
                      ...REVEAL_TRANSITION,
                      delay: Math.min(idx * 0.04, 0.16),
                    }}
                    onClick={() => setSelectedGalleryItem(item)}
                    className="group text-left bg-white border border-stone-200 rounded-lg overflow-hidden hover:-translate-y-0.5 hover:border-stone-400 hover:shadow-md active:scale-[0.99] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/40"
                  >
                    <div className="relative aspect-[4/3] bg-[#EFECE6] overflow-hidden">
                      <ResilientImage
                        src={item.image}
                        alt={item.title}
                        fallbackTitle={item.title}
                        className="w-full h-full object-cover group-hover:scale-[1.025] transition-transform duration-300"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-2.5 right-2.5 inline-flex items-center justify-center w-8 h-8 rounded-full bg-stone-900/65 text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200"
                      >
                        <ZoomIn className="w-4 h-4" />
                      </span>
                    </div>
                    <div className="p-3.5 sm:p-4 space-y-1">
                      <p className="font-serif text-base font-semibold text-stone-900">
                        {item.title}
                      </p>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Section 05: Contact Information */}
          <motion.section
            id="contact"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.06 }}
            transition={REVEAL_TRANSITION}
            className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              <div className="lg:col-span-5 space-y-5">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium uppercase tracking-widest text-stone-500">
                    05. Admissions &amp; Inquiries
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 [text-wrap:balance]">
                    Contact Information
                  </h2>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    Visit our Sitpura Campus or Satna City Office for admissions, NEP 2020 free textbook access, and scholarship assistance.
                  </p>
                </div>

                <div className="divide-y divide-stone-200 border-y border-stone-200 text-sm">
                  <div className="py-3.5 flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-stone-500">
                        College Campus
                      </p>
                      <p className="font-medium text-stone-900 mt-0.5">
                        {CONTACT_INFO.campusAddress}
                      </p>
                    </div>
                  </div>

                  <div className="py-3.5 flex items-start gap-3">
                    <Building2
                      className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-stone-500">
                        Satna City Office
                      </p>
                      <p className="font-medium text-stone-900 mt-0.5">
                        {CONTACT_INFO.cityOfficeAddress}
                      </p>
                    </div>
                  </div>

                  <div className="py-3.5 flex items-start gap-3">
                    <Phone
                      className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-stone-500">
                        Contact Number
                      </p>
                      <a
                        href={`tel:${CONTACT_INFO.contactPhone}`}
                        className="font-medium text-stone-900 tabular-nums hover:text-[#1E3A8A] hover:underline mt-0.5 inline-block py-0.5"
                      >
                        {CONTACT_INFO.contactPhone}
                      </a>
                    </div>
                  </div>

                  <div className="py-3.5 flex items-start gap-3">
                    <Mail
                      className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-stone-500">
                        Official Email
                      </p>
                      <a
                        href={`mailto:${CONTACT_INFO.contactEmail}`}
                        className="font-medium text-[#1E3A8A] hover:underline mt-0.5 inline-block py-0.5 break-all"
                      >
                        {CONTACT_INFO.contactEmail}
                      </a>
                    </div>
                  </div>

                  <div className="py-3.5 flex items-start gap-3">
                    <Clock
                      className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-stone-500">
                        Office Hours &amp; Affiliation
                      </p>
                      <p className="font-medium text-stone-900 mt-0.5">
                        {CONTACT_INFO.officeHours}
                      </p>
                      <p className="text-xs text-stone-600 mt-0.5">
                        Code: {CONTACT_INFO.collegeCode} · {CONTACT_INFO.affiliation}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="bg-white border border-stone-200 rounded-xl p-5 sm:p-7 hover:border-stone-300 hover:shadow-sm transition-all duration-200">
                  <h3 className="font-serif text-xl font-semibold text-stone-900 mb-1">
                    Admission &amp; General Inquiry Form
                  </h3>
                  <p className="text-xs text-stone-600 mb-5">
                    Submit your details and course preference to connect with our Counselling Room &amp; Admissions Desk.
                  </p>

                  <AnimatePresence mode="wait">
                    {submittedRecord ? (
                      <motion.div
                        key="inquiry-success"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="p-5 bg-emerald-50 border border-emerald-200 rounded-lg space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-emerald-900 font-semibold text-sm">
                            <CheckCircle2 className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                            Inquiry Submitted
                          </div>
                          <span className="font-mono text-xs text-emerald-800">
                            Ref: {submittedRecord.id}
                          </span>
                        </div>
                        <p className="text-sm text-emerald-900 leading-relaxed">
                          Thank you, {submittedRecord.name}. Your admission inquiry for{' '}
                          <span className="font-medium">{submittedRecord.course}</span> has been recorded
                          {submittedRecord.sheetSynced ? ' in our Google Sheet' : ''}. For urgent queries, please call {CONTACT_INFO.contactPhone}.
                        </p>
                        <button
                          type="button"
                          onClick={() => setSubmittedRecord(null)}
                          className="px-4 py-2 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172554] active:scale-[0.98] rounded-lg transition-all"
                        >
                          Send Another Inquiry
                        </button>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="inquiry-form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        onSubmit={handleInquirySubmit}
                        className="space-y-3.5"
                      >
                        {inquiryError && (
                          <div
                            role="alert"
                            className="p-3 text-xs font-medium text-red-900 bg-red-50 border border-red-200 rounded-lg"
                          >
                            {inquiryError}
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          <div>
                            <label
                              htmlFor="inquiry-name"
                              className="block text-xs font-medium text-stone-700 mb-1"
                            >
                              Student / Parent Name
                            </label>
                            <input
                              id="inquiry-name"
                              type="text"
                              required
                              maxLength={100}
                              value={senderName}
                              onChange={(e) => setSenderName(e.target.value)}
                              placeholder="Enter full name"
                              className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/25 focus:border-[#1E3A8A]"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="inquiry-phone"
                              className="block text-xs font-medium text-stone-700 mb-1"
                            >
                              Mobile Number
                            </label>
                            <input
                              id="inquiry-phone"
                              type="tel"
                              required
                              maxLength={15}
                              value={senderPhone}
                              onChange={(e) => setSenderPhone(e.target.value)}
                              placeholder="Enter 10-digit mobile number"
                              className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/25 focus:border-[#1E3A8A]"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="inquiry-course"
                            className="block text-xs font-medium text-stone-700 mb-1"
                          >
                            Course of Interest
                          </label>
                          <select
                            id="inquiry-course"
                            value={selectedProgram}
                            onChange={(e) => setSelectedProgram(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/25 focus:border-[#1E3A8A]"
                          >
                            <option value="B.A. (Undergraduate)">B.A. — Bachelor of Arts (3 Years)</option>
                            <option value="B.Sc. (Undergraduate)">B.Sc. — Bachelor of Science (3 Years)</option>
                            <option value="B.C.A. (Undergraduate)">B.C.A. — Bachelor of Computer Applications (3 Years)</option>
                            <option value="B.Com. (Undergraduate)">B.Com. — Bachelor of Commerce (3 Years)</option>
                            <option value="M.A. (Postgraduate)">M.A. — Master of Arts (2 Years)</option>
                            <option value="M.S.W. (Postgraduate)">M.S.W. — Master of Social Work (2 Years)</option>
                            <option value="P.G.D.C.A. (Diploma)">P.G.D.C.A. — Computer Applications (1 Year)</option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="inquiry-message"
                            className="block text-xs font-medium text-stone-700 mb-1"
                          >
                            Message or Question (Optional)
                          </label>
                          <textarea
                            id="inquiry-message"
                            rows={3}
                            maxLength={1000}
                            value={inquiryMessage}
                            onChange={(e) => setInquiryMessage(e.target.value)}
                            placeholder="Ask about admission dates, scholarships (Gaon Ki Beti / SC-ST-OBC), bus route, or NEP 2020 library..."
                            className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/25 focus:border-[#1E3A8A]"
                          />
                        </div>

                        <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                          <a
                            href={`tel:${CONTACT_INFO.contactPhone}`}
                            className="inline-flex items-center gap-1.5 text-xs text-stone-600 hover:text-[#1E3A8A] tabular-nums"
                          >
                            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                            Direct Helpline: {CONTACT_INFO.contactPhone}
                          </a>
                          <button
                            type="submit"
                            disabled={inquirySubmitting}
                            className="w-full sm:w-auto px-5 py-2.5 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172554] disabled:opacity-60 active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0"
                          >
                            {inquirySubmitting ? 'Submitting...' : 'Submit Inquiry'}
                          </button>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.section>
        </main>

        {/* Clean Institutional Footer */}
        <footer className="bg-[#F3EFE7] border-t border-stone-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 text-xs text-stone-600">
            <div className="flex items-center gap-3">
              <img
                src={INSTITUTE_IMAGES.logo}
                alt="Akshat Mahavidyalay Logo"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-10 w-auto rounded border border-stone-300 bg-white p-0.5 object-contain shrink-0"
              />
              <div className="space-y-0.5">
                <p className="font-serif text-base font-semibold text-stone-900">
                  {CONTACT_INFO.instituteName} (Code: {CONTACT_INFO.collegeCode})
                </p>
                <p>
                  {CONTACT_INFO.campusAddress} · {CONTACT_INFO.contactPhone} · {CONTACT_INFO.contactEmail}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a href="#profile" className="hover:text-stone-900 py-1">
                About Us
              </a>
              <a href="#courses" className="hover:text-stone-900 py-1">
                Courses
              </a>
              <a href="#facilities" className="hover:text-stone-900 py-1">
                Library &amp; Lab
              </a>
              <a href="#activities" className="hover:text-stone-900 py-1">
                Social Activities
              </a>
              <a href="#contact" className="hover:text-stone-900 font-medium py-1">
                Contact Us
              </a>
            </div>
          </div>
        </footer>

        {/* Floating Back-to-Top Button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.a
              href="#top"
              aria-label="Back to top"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#1E3A8A] text-white shadow-md hover:bg-[#172554] active:scale-[0.96] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/50"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </motion.a>
          )}
        </AnimatePresence>

        {/* Lightbox Modal for Campus Gallery & Admission Brochure */}
        <AnimatePresence>
          {selectedGalleryItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/80 p-3 sm:p-4"
              role="dialog"
              aria-modal="true"
              aria-label={selectedGalleryItem.title}
              onClick={() => setSelectedGalleryItem(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-3xl w-full bg-white border border-stone-300 rounded-xl overflow-hidden shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-stone-200">
                  <div className="min-w-0">
                    <h3 className="font-serif text-base sm:text-lg font-semibold text-stone-900 truncate">
                      {selectedGalleryItem.title}
                    </h3>
                    <p className="text-xs text-stone-600 truncate">
                      {selectedGalleryItem.caption}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => stepGallery(-1)}
                      aria-label="Previous photo"
                      className="p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-md transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepGallery(1)}
                      aria-label="Next photo"
                      className="p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-md transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedGalleryItem(null)}
                      aria-label="Close image preview"
                      className="p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-md transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="bg-[#FBF9F5] p-3 sm:p-4 max-h-[80vh] overflow-y-auto flex justify-center">
                  <img
                    src={selectedGalleryItem.image}
                    alt={selectedGalleryItem.title}
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-[70vh] w-auto h-auto object-contain rounded"
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

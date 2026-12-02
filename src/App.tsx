import { FormEvent, useMemo, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Search, Clock } from 'lucide-react';
import {
  CONTACT_INFO,
  COURSES,
  FACILITIES,
  INSTITUTE_IMAGES,
  INSTITUTE_PROFILE,
  SOCIAL_ACTIVITIES,
} from './data/instituteData';
import { ResilientImage } from './components/ResilientImage';

type CourseFilter = 'ALL' | 'UG' | 'PG';

export default function App() {
  const [courseFilter, setCourseFilter] = useState<CourseFilter>('ALL');
  const [courseQuery, setCourseQuery] = useState('');

  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [selectedProgram, setSelectedProgram] = useState('B.A. (Undergraduate)');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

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

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderPhone.trim()) return;
    setInquirySubmitted(true);
    setSenderName('');
    setSenderPhone('');
    setInquiryMessage('');
  };

  return (
    <div id="top" className="min-h-screen bg-[#FBF9F5] text-[#1C1917]">
      {/* Top Bar Contract: strictly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#top"
            className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0"
          >
            AKSHAT MAHAYIDYALAY
          </a>

          {/* Zone 2: 4 concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-700"
          >
            <a
              href="#profile"
              className="hover:text-[#1E3A8A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              About Us
            </a>
            <a
              href="#courses"
              className="hover:text-[#1E3A8A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Courses
            </a>
            <a
              href="#facilities"
              className="hover:text-[#1E3A8A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Library &amp; Lab
            </a>
            <a
              href="#activities"
              className="hover:text-[#1E3A8A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Activities
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <a
              href="#contact"
              className="px-4 py-2 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172554] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Contact Us
            </a>
          </div>
        </div>
      </header>

      {/* Main Single-Page Content */}
      <main>
        {/* Hero Section: Campus Photo + Institute Introduction */}
        <section className="max-w-6xl mx-auto px-6 pt-12 pb-14 border-b border-stone-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <p className="text-xs font-medium uppercase tracking-widest text-stone-500">
                  {INSTITUTE_PROFILE.tagline} · Founded 2019–20
                </p>

                <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-stone-900 leading-[1.12] [text-wrap:balance]">
                  AKSHAT MAHAYIDYALAY
                </h1>

                <p className="text-base text-stone-700 leading-relaxed max-w-prose">
                  {INSTITUTE_PROFILE.introduction}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#courses"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172554] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Explore UG &amp; PG Courses
                </a>
                <a
                  href="#facilities"
                  className="px-5 py-2.5 text-sm font-medium text-stone-800 bg-white border border-stone-300 hover:bg-stone-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Library &amp; Labs
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <figure className="flex-1 flex flex-col">
                <div className="aspect-[16/9] lg:h-full rounded-lg overflow-hidden border border-stone-200 bg-[#EFECE6]">
                  <ResilientImage
                    src={INSTITUTE_IMAGES.campusHero}
                    alt="Main academic campus building and manicured lawns of AKSHAT MAHAYIDYALAY in Sitpur, Satna"
                    fallbackTitle="AKSHAT MAHAYIDYALAY — Sitpur, Satna Campus"
                  />
                </div>
                <figcaption className="text-xs font-serif italic text-stone-500 mt-2.5">
                  Fig. 1 — Main Academic Block and Campus Grounds, AKSHAT MAHAYIDYALAY (Gram Panchayat Sitpur, Satna).
                </figcaption>
              </figure>
            </div>
          </div>

          {/* 4-column Profile KPI Strip below Hero Split */}
          <div className="mt-12 pt-8 border-t border-stone-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {INSTITUTE_PROFILE.metrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-serif text-3xl font-semibold text-stone-900 tabular-nums">
                  {metric.value}
                </p>
                <p className="text-sm font-medium text-stone-800">{metric.label}</p>
                <p className="text-xs text-stone-500">{metric.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 01: College Profile */}
        <section
          id="profile"
          className="max-w-6xl mx-auto px-6 py-16 border-b border-stone-200"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-widest text-stone-500">
                  01. Institutional Overview
                </p>
                <h2 className="font-serif text-3xl font-semibold text-stone-900 [text-wrap:balance]">
                  College Profile &amp; Academic Mission
                </h2>
              </div>

              <p className="text-base text-stone-700 leading-relaxed max-w-prose first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-stone-900">
                {INSTITUTE_PROFILE.collegeProfile}
              </p>

              <blockquote className="py-6 my-4 border-y border-stone-200">
                <p className="font-serif italic text-xl text-stone-800 leading-relaxed">
                  &ldquo;{INSTITUTE_PROFILE.directorNote}&rdquo;
                </p>
                <footer className="mt-3 text-xs font-medium uppercase tracking-wider text-stone-500">
                  Office of the Director · AKSHAT MAHAYIDYALAY, Sitpur (Satna)
                </footer>
              </blockquote>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white border border-stone-200 rounded-lg p-6">
                <h3 className="font-serif text-lg font-semibold text-stone-900 pb-3 border-b border-stone-200">
                  Institute Quick Record
                </h3>
                <dl className="divide-y divide-stone-200 text-sm">
                  {INSTITUTE_PROFILE.detailsList.map((item) => (
                    <div
                      key={item.term}
                      className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4"
                    >
                      <dt className="font-medium text-stone-500 shrink-0">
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
        </section>

        {/* Section 02: Courses Available (Undergraduate & Postgraduate) */}
        <section
          id="courses"
          className="max-w-6xl mx-auto px-6 py-16 border-b border-stone-200"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-widest text-stone-500">
                02. Academic Programs
              </p>
              <h2 className="font-serif text-3xl font-semibold text-stone-900 [text-wrap:balance]">
                Undergraduate &amp; Postgraduate Courses
              </h2>
              <p className="text-sm text-stone-600 leading-relaxed">
                Undergraduate (B.A., B.Sc., B.Com.) and Postgraduate / Diploma (M.A., M.S.W., P.G.D.C.A.) programs affiliated to Awadhesh Pratap Singh University, Rewa (M.P.).
              </p>
            </div>

            {/* Interactive Filter Controls & Search */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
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
                className="flex items-center gap-1 p-1 bg-[#EFECE6] rounded-lg"
              >
                {(['ALL', 'UG', 'PG'] as const).map((tab) => {
                  const label =
                    tab === 'ALL'
                      ? 'All Courses'
                      : tab === 'UG'
                        ? 'Undergraduate'
                        : 'Postgraduate';
                  const active = courseFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCourseFilter(tab)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white text-stone-900 shadow-sm'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {filteredCourses.length === 0 ? (
            <div className="p-10 text-center bg-white border border-stone-200 rounded-lg space-y-3">
              <p className="text-sm font-medium text-stone-800">
                No courses matched &ldquo;{courseQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCourseFilter('ALL');
                  setCourseQuery('');
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172554] rounded-lg transition-colors"
              >
                Reset Course Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCourses.map((course) => (
                <article
                  key={course.id}
                  className="bg-white border border-stone-200 rounded-lg p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                      <span className="font-mono text-stone-600">{course.code}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#1E3A8A]">
                        {course.level === 'UG'
                          ? 'Undergraduate (UG)'
                          : 'Postgraduate (PG)'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {course.duration} · Degree Date: {course.degreeDate}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-semibold text-stone-900">
                      {course.title}
                    </h3>

                    <p className="text-sm text-stone-600">
                      <span className="font-medium text-stone-800">Subjects:</span>{' '}
                      {course.subjects.join(', ')}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-200 flex items-center justify-between gap-4 text-xs text-stone-600">
                    <span>Eligibility: {course.eligibility}</span>
                    <span className="font-mono tabular-nums font-medium text-stone-800 whitespace-nowrap shrink-0">
                      Intake: {course.intake}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Section 03: Library Facility & Laboratories */}
        <section
          id="facilities"
          className="max-w-6xl mx-auto px-6 py-16 border-b border-stone-200"
        >
          <div className="space-y-2 max-w-2xl mb-12">
            <p className="text-xs font-medium uppercase tracking-widest text-stone-500">
              03. Campus Infrastructure
            </p>
            <h2 className="font-serif text-3xl font-semibold text-stone-900 [text-wrap:balance]">
              Library Facility, Science Lab &amp; Computer Lab
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Free NEP 2020 course textbooks managed by the College Librarian, alongside dedicated Science and Computer Laboratories.
            </p>
          </div>

          <div className="space-y-14">
            {FACILITIES.map((facility, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <div
                  key={facility.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch"
                >
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : ''
                    }`}
                  >
                    <figure className="h-full flex flex-col">
                      <div className="aspect-[4/3] lg:h-full rounded-lg overflow-hidden border border-stone-200 bg-[#EFECE6]">
                        <ResilientImage
                          src={facility.image}
                          alt={facility.title}
                          fallbackTitle={facility.title}
                        />
                      </div>
                      <figcaption className="text-xs font-serif italic text-stone-500 mt-2.5">
                        {facility.caption}
                      </figcaption>
                    </figure>
                  </div>

                  <div
                    className={`lg:col-span-6 flex flex-col justify-center space-y-5 ${
                      isReversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-[#9A3412]">
                        {facility.indexLabel} · {facility.subtitle}
                      </p>
                      <h3 className="font-serif text-2xl font-semibold text-stone-900">
                        {facility.title}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-base text-stone-700 leading-relaxed max-w-prose">
                      {facility.description}
                    </p>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-stone-200">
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
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 04: Social Activities */}
        <section
          id="activities"
          className="max-w-6xl mx-auto px-6 py-16 border-b border-stone-200"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-widest text-stone-500">
                  04. Student Life &amp; Civic Engagement
                </p>
                <h2 className="font-serif text-3xl font-semibold text-stone-900 [text-wrap:balance]">
                  Social Activities &amp; Community Outreach
                </h2>
                <p className="text-sm text-stone-600 leading-relaxed max-w-prose">
                  Beyond classroom academics, students actively participate in environmental, cultural, and civic welfare initiatives across Sitpur and nearby villages.
                </p>
              </div>

              <div className="divide-y divide-stone-200 border-y border-stone-200">
                {SOCIAL_ACTIVITIES.map((activity) => (
                  <div key={activity.id} className="py-4 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-lg font-semibold text-stone-900">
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
              <figure className="flex-1 flex flex-col">
                <div className="aspect-[4/3] lg:h-full rounded-lg overflow-hidden border border-stone-200 bg-[#EFECE6]">
                  <ResilientImage
                    src={INSTITUTE_IMAGES.socialActivities}
                    alt="Village tree plantation, cleanliness, voter awareness, and health camps by AKSHAT MAHAYIDYALAY"
                    fallbackTitle="Social Activities · Village & Gram Panchayat Outreach"
                  />
                </div>
                <figcaption className="text-xs font-serif italic text-stone-500 mt-2.5">
                  Fig. 5 — Rural outreach, tree plantation, cleanliness, and Health Camp activities.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Section 05: Contact Information */}
        <section id="contact" className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-widest text-stone-500">
                  05. Admissions &amp; Inquiries
                </p>
                <h2 className="font-serif text-3xl font-semibold text-stone-900 [text-wrap:balance]">
                  Contact Information
                </h2>
                <p className="text-sm text-stone-600 leading-relaxed">
                  Reach the Administrative Office of AKSHAT MAHAYIDYALAY for admissions, NEP 2020 library cards, and course guidance.
                </p>
              </div>

              <div className="divide-y divide-stone-200 border-y border-stone-200 text-sm">
                <div className="py-4 flex items-start gap-3.5">
                  <MapPin
                    className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-stone-500">Campus Address</p>
                    <p className="font-medium text-stone-900 mt-0.5">
                      {CONTACT_INFO.address}
                    </p>
                    <p className="text-xs text-stone-600 mt-0.5">
                      Affiliated to {CONTACT_INFO.affiliation}
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Phone
                    className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-stone-500">Office Phone</p>
                    <p className="font-medium text-stone-900 tabular-nums mt-0.5">
                      {CONTACT_INFO.contactPhone}
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Mail
                    className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-stone-500">Official Email</p>
                    <p className="font-medium text-stone-900 mt-0.5">
                      {CONTACT_INFO.contactEmail}
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Clock
                    className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-stone-500">Office Hours</p>
                    <p className="font-medium text-stone-900 mt-0.5">
                      {CONTACT_INFO.officeHours}
                    </p>
                    <p className="text-xs text-stone-600 mt-0.5">
                      {CONTACT_INFO.officeDesk}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8">
                <h3 className="font-serif text-xl font-semibold text-stone-900 mb-1">
                  Admission &amp; General Inquiry Form
                </h3>
                <p className="text-xs text-stone-600 mb-6">
                  Submit your details and course preference for callback from the college office.
                </p>

                {inquirySubmitted ? (
                  <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-lg space-y-3">
                    <div className="flex items-center gap-2 text-emerald-900 font-semibold text-sm">
                      <CheckCircle2 className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                      Inquiry Recorded
                    </div>
                    <p className="text-sm text-emerald-900 leading-relaxed">
                      Thank you for contacting AKSHAT MAHAYIDYALAY. You may also visit the {CONTACT_INFO.officeDesk} during office hours ({CONTACT_INFO.officeHours}).
                    </p>
                    <button
                      type="button"
                      onClick={() => setInquirySubmitted(false)}
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172554] rounded-lg transition-colors"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="block text-xs font-medium text-stone-700 mb-1.5"
                        >
                          Student / Parent Name
                        </label>
                        <input
                          id="inquiry-name"
                          type="text"
                          required
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder="Enter full name"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/25 focus:border-[#1E3A8A]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-phone"
                          className="block text-xs font-medium text-stone-700 mb-1.5"
                        >
                          Mobile Number
                        </label>
                        <input
                          id="inquiry-phone"
                          type="tel"
                          required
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
                        className="block text-xs font-medium text-stone-700 mb-1.5"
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
                        <option value="B.Com. (Undergraduate)">B.Com. — Bachelor of Commerce (3 Years)</option>
                        <option value="M.A. (Postgraduate)">M.A. — Master of Arts (2 Years)</option>
                        <option value="M.S.W. (Postgraduate)">M.S.W. — Master of Social Work (2 Years)</option>
                        <option value="P.G.D.C.A. (Diploma)">P.G.D.C.A. — Computer Applications (1 Year)</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-message"
                        className="block text-xs font-medium text-stone-700 mb-1.5"
                      >
                        Message or Question (Optional)
                      </label>
                      <textarea
                        id="inquiry-message"
                        rows={3}
                        value={inquiryMessage}
                        onChange={(e) => setInquiryMessage(e.target.value)}
                        placeholder="Ask about admission dates, NEP 2020 library books, or lab schedules..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] border border-stone-300 rounded-lg text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/25 focus:border-[#1E3A8A]"
                      />
                    </div>

                    <div className="pt-2 flex justify-end">
                      <button
                        type="submit"
                        className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172554] rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        Submit Inquiry
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Institutional Footer */}
      <footer className="bg-[#F3EFE7] border-t border-stone-200">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-stone-600">
          <div className="space-y-1">
            <p className="font-serif text-base font-semibold text-stone-900">
              {CONTACT_INFO.instituteName}
            </p>
            <p>
              {CONTACT_INFO.address} · Affiliated to {CONTACT_INFO.affiliation} · {CONTACT_INFO.contactEmail}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#profile" className="hover:text-stone-900">
              About Us
            </a>
            <a href="#courses" className="hover:text-stone-900">
              Courses
            </a>
            <a href="#facilities" className="hover:text-stone-900">
              Library &amp; Lab
            </a>
            <a href="#activities" className="hover:text-stone-900">
              Social Activities
            </a>
            <a href="#contact" className="hover:text-stone-900 font-medium">
              Contact Us
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

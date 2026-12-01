import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Download,
  Search,
  Wrench,
  X,
} from 'lucide-react';
import {
  COURSES,
  DEFAULT_HOSTINGER_NOTICE,
  FACILITIES,
  INSTITUTE_IMAGES,
  INSTITUTE_PROFILE,
  SOCIAL_ACTIVITIES,
} from './data/instituteData';
import { ResilientImage } from './components/ResilientImage';
import { HostingerUpdateModal } from './components/HostingerUpdateModal';
import {
  generateSimpleHostingerHtml,
  HostingerExportConfig,
} from './utils/hostingerHtmlGenerator';

type CourseFilter = 'ALL' | 'UG' | 'PG';

export default function App() {
  const [courseFilter, setCourseFilter] = useState<CourseFilter>('ALL');
  const [courseQuery, setCourseQuery] = useState('');
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [showErrorModalPreview, setShowErrorModalPreview] = useState(true);

  const [hostingerConfig, setHostingerConfig] = useState<HostingerExportConfig>({
    etaText: DEFAULT_HOSTINGER_NOTICE.etaText,
    contactEmail: DEFAULT_HOSTINGER_NOTICE.contactEmail,
    contactPhone: DEFAULT_HOSTINGER_NOTICE.contactPhone,
    address: DEFAULT_HOSTINGER_NOTICE.address,
  });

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

  const handleQuickDownloadHtml = () => {
    const htmlSource = generateSimpleHostingerHtml(hostingerConfig);
    const blob = new Blob([htmlSource], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'index.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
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
            AKSHAT MAHAYIDYALAS
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-700"
          >
            <a
              href="#profile"
              className="hover:text-[#1E3A8A] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Profile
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
            <a
              href="#update-label"
              className="hover:text-[#9A3412] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Update Label
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsUpdateModalOpen(true)}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172554] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Update &amp; Server
            </button>
          </div>
        </div>
      </header>

      {/* Hostinger Hosting Error & Under-Development Notice Strip */}
      <div
        role="status"
        className="bg-amber-50 border-b border-amber-200 text-amber-950"
      >
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="w-5 h-5 text-amber-800 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="text-sm leading-snug">
              <span className="font-semibold">
                Prototype Website Notice:
              </span>{' '}
              <span className="text-amber-900">
                This website is a prototype and is already deployed on the server. The original website with official data will be deployed within{' '}
                <strong className="font-semibold">2–3 days</strong> (delayed due to a server error).
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0 self-start md:self-center">
            <button
              type="button"
              onClick={() => setShowErrorModalPreview(true)}
              className="text-xs font-semibold text-[#1E3A8A] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              View Notice Pop-up
            </button>
            <a
              href="#update-label"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A3412] hover:text-[#7C2D12] underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Update Label
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Single-Page Content */}
      <main>
        {/* Hero Section: Campus Photo + Institute Introduction */}
        <section className="max-w-6xl mx-auto px-6 pt-12 pb-14 border-b border-stone-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <p className="text-xs font-medium uppercase tracking-widest text-stone-500">
                  {INSTITUTE_PROFILE.tagline} · {hostingerConfig.etaText}
                </p>

                <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-stone-900 leading-[1.12] [text-wrap:balance]">
                  AKSHAT MAHAYIDYALAS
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
                  href="#update-label"
                  className="px-5 py-2.5 text-sm font-medium text-stone-800 bg-white border border-stone-300 hover:bg-stone-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Update Website &amp; Notice
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <figure className="flex-1 flex flex-col">
                <div className="aspect-[16/9] lg:h-full rounded-lg overflow-hidden border border-stone-200 bg-[#EFECE6]">
                  <ResilientImage
                    src={INSTITUTE_IMAGES.campusHero}
                    alt="Main academic campus building and manicured lawns of AKSHAT MAHAYIDYALAS"
                    fallbackTitle="AKSHAT MAHAYIDYALAS Main Campus"
                  />
                </div>
                <figcaption className="text-xs font-serif italic text-stone-500 mt-2.5">
                  Fig. 1 — Main Academic Block and Campus Grounds, AKSHAT MAHAYIDYALAS.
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
                  &ldquo;{INSTITUTE_PROFILE.principalNote}&rdquo;
                </p>
                <footer className="mt-3 text-xs font-medium uppercase tracking-wider text-stone-500">
                  Office of the Principal · AKSHAT MAHAYIDYALAS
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
                Structured degree programs spanning Humanities, Natural Sciences, Commerce, Management, and Computer Applications.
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
                    {/* Clean unboxed metadata with typographic separators (no pills) */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                      <span className="font-mono text-stone-600">{course.code}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#1E3A8A]">
                        {course.level === 'UG'
                          ? 'Undergraduate (UG)'
                          : 'Postgraduate (PG)'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{course.duration}</span>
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

        {/* Section 03: Library Facility, Laboratories & Seminar Hall */}
        <section
          id="facilities"
          className="max-w-6xl mx-auto px-6 py-16 border-b border-stone-200"
        >
          <div className="space-y-2 max-w-2xl mb-12">
            <p className="text-xs font-medium uppercase tracking-widest text-stone-500">
              03. Campus Infrastructure
            </p>
            <h2 className="font-serif text-3xl font-semibold text-stone-900 [text-wrap:balance]">
              Central Library, Laboratories &amp; Seminar Hall
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Academic spaces built for focused reading, supervised scientific experimentation, and collaborative seminars.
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
                  Beyond classroom academics, students actively participate in environmental, cultural, and civic welfare initiatives throughout the year.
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
                    alt="Students organizing community book drive and planting saplings on campus"
                    fallbackTitle="Social Activities & NSS Outreach"
                  />
                </div>
                <figcaption className="text-xs font-serif italic text-stone-500 mt-2.5">
                  Fig. 5 — Student volunteers leading the campus book drive and sapling plantation campaign.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Section 05: Website Update Label & Hostinger Deployment */}
        <section id="update-label" className="max-w-6xl mx-auto px-6 py-16">
          <div className="bg-white border border-stone-300 rounded-xl p-8 md:p-10 space-y-6">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-6 border-b border-stone-200">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#9A3412]">
                  <Wrench className="w-4 h-4" aria-hidden="true" />
                  <span>05. Website Update Label · Server Status</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900">
                  {DEFAULT_HOSTINGER_NOTICE.headline}
                </h2>
                <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                  {DEFAULT_HOSTINGER_NOTICE.message}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleQuickDownloadHtml}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172554] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Download Simple HTML/JS
                </button>
                <button
                  type="button"
                  onClick={() => setIsUpdateModalOpen(true)}
                  className="px-5 py-2.5 text-sm font-medium text-stone-800 bg-[#FBF9F5] border border-stone-300 hover:bg-stone-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Edit Notice &amp; View Code
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div className="space-y-1">
                <p className="text-xs font-medium text-stone-500">
                  Current Server Error
                </p>
                <p className="font-medium text-stone-900">
                  {DEFAULT_HOSTINGER_NOTICE.errorCode}
                </p>
                <p className="text-xs text-stone-600">
                  Domain already connected to the server; awaiting final file upload.
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-medium text-stone-500">
                  Update Window
                </p>
                <p className="font-medium text-stone-900">
                  {hostingerConfig.etaText}
                </p>
                <p className="text-xs text-stone-600">
                  Plain HTML + JavaScript format for quick updates inside Server File Manager.
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-medium text-stone-500">
                  Admissions &amp; Helpdesk
                </p>
                <p className="font-medium text-stone-900">
                  {hostingerConfig.contactEmail}
                </p>
                <p className="text-xs text-stone-600">
                  {hostingerConfig.contactPhone} · {hostingerConfig.address}
                </p>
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
              AKSHAT MAHAYIDYALAS
            </p>
            <p>
              {hostingerConfig.address} · {hostingerConfig.contactEmail}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#profile" className="hover:text-stone-900">
              Profile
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
            <a href="#update-label" className="hover:text-stone-900 font-medium">
              Update Website
            </a>
          </div>
        </div>
      </footer>

      {/* Optional Error Overlay Preview (triggered only from Update Panel) */}
      {showErrorModalPreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Server Error Preview"
        >
          <div className="max-w-lg w-full bg-white border border-stone-300 rounded-xl p-8 shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5 text-[#9A3412]">
                <AlertTriangle className="w-5 h-5" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  {DEFAULT_HOSTINGER_NOTICE.errorCode}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowErrorModalPreview(false)}
                aria-label="Close error preview"
                className="p-1.5 text-stone-500 hover:text-stone-900 rounded-md"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif text-2xl font-semibold text-stone-900">
                AKSHAT MAHAYIDYALAS — Prototype Website
              </h2>
              <p className="text-sm text-stone-700 leading-relaxed">
                This website is currently a <strong>prototype</strong>. The website is already deployed on the server, and the <strong>original website with original institute data</strong> is going to be deployed within <strong>two to three days</strong>.
              </p>
              <p className="text-sm text-[#9A3412] bg-amber-50 border border-amber-200 rounded-lg px-3.5 py-2.5 leading-relaxed">
                Due to a server error, full deployment is taking additional time. Current degree dates and library volume figures shown on this prototype are marked as <strong className="font-mono">000</strong> until original data goes live.
              </p>
            </div>

            <div className="p-3.5 bg-[#FBF9F5] border border-stone-200 rounded-lg text-xs text-stone-600 space-y-1">
              <p>
                <strong>Admissions Contact:</strong> {hostingerConfig.contactEmail}
              </p>
              <p>
                <strong>Office Hours:</strong> Mon–Sat, 08:30 AM – 04:00 PM
              </p>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowErrorModalPreview(false)}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#1E3A8A] hover:bg-[#172554] rounded-lg transition-colors"
              >
                Continue to Prototype Website
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hostinger Export & Update Drawer Modal */}
      <HostingerUpdateModal
        isOpen={isUpdateModalOpen}
        onClose={() => setIsUpdateModalOpen(false)}
        config={hostingerConfig}
        onUpdateConfig={setHostingerConfig}
        showErrorModalPreview={showErrorModalPreview}
        onToggleErrorModalPreview={setShowErrorModalPreview}
      />
    </div>
  );
}

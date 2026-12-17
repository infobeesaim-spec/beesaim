import React, { useMemo, useState } from 'react';
import { CorporateFooter, CorporateHeader } from '../components/CorporateShell';
import { HeroVisual, ServicesVisual } from '../components/BrandAssets';
import { usePortal } from '../context/PortalContext';
import { AppLink, useRouter } from '../context/RouterContext';
import { INDUSTRIES, JobListing } from '../data/seedData';

export const HomePage: React.FC = () => {
  const {
    jobs,
    savedJobIds,
    toggleSaveJob,
    submitJobApplication,
    publishEmployerVacancy,
    submitEnquiry,
    subscribeNewsletter,
    cms,
    homeCategoryFilter,
    setHomeCategoryFilter,
  } = usePortal();
  const { navigate } = useRouter();

  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'Full-time' | 'Contract' | 'Overseas'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'latest'>('featured');

  // Modals
  const [activeJobModal, setActiveJobModal] = useState<JobListing | null>(null);
  const [applyFullName, setApplyFullName] = useState('');
  const [applyPhone, setApplyPhone] = useState('');
  const [applyCvName, setApplyCvName] = useState('');
  const [applySuccess, setApplySuccess] = useState(false);

  const [authModalMode, setAuthModalMode] = useState<'candidate' | 'register' | null>(null);
  const [authEmail, setAuthEmail] = useState('');
  const [authIndustry, setAuthIndustry] = useState('Healthcare and Nursing');
  const [authSuccess, setAuthSuccess] = useState(false);

  const [employerModalOpen, setEmployerModalOpen] = useState(false);
  const [empCompany, setEmpCompany] = useState('');
  const [empRole, setEmpRole] = useState('');
  const [empLocation, setEmpLocation] = useState('');
  const [empSuccess, setEmpSuccess] = useState(false);

  // Contact & Newsletter
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactType, setContactType] = useState('Employer Recruitment Mandate');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSent, setNewsletterSent] = useState(false);

  const publishedJobs = useMemo(
    () => jobs.filter((j) => j.status === 'Published'),
    [jobs]
  );

  const filteredJobs = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    const loc = location.trim().toLowerCase();
    const list = publishedJobs.filter((j) => {
      const matchKw =
        !kw ||
        j.title.toLowerCase().includes(kw) ||
        j.company.toLowerCase().includes(kw) ||
        j.category.toLowerCase().includes(kw);
      const matchLoc = !loc || j.location.toLowerCase().includes(loc);
      const matchCat = homeCategoryFilter === 'all' || j.category === homeCategoryFilter;
      const matchType = typeFilter === 'all' || j.type === typeFilter;
      return matchKw && matchLoc && matchCat && matchType;
    });

    if (sortBy === 'latest') {
      return [...list].sort((a, b) => a.postedOrder - b.postedOrder);
    }
    return [...list].sort(
      (a, b) => Number(b.featured) - Number(a.featured) || a.postedOrder - b.postedOrder
    );
  }, [publishedJobs, keyword, location, homeCategoryFilter, typeFilter, sortBy]);

  const resetFilters = () => {
    setKeyword('');
    setLocation('');
    setHomeCategoryFilter('all');
    setTypeFilter('all');
    setSortBy('featured');
  };

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    document.getElementById('jobs')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleIndustryClick = (categoryName: string) => {
    setHomeCategoryFilter(categoryName);
    document.getElementById('jobs')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openJobModal = (job: JobListing) => {
    setActiveJobModal(job);
    setApplySuccess(false);
    setApplyFullName('');
    setApplyPhone('');
    setApplyCvName('');
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeJobModal) return;
    submitJobApplication({
      jobId: activeJobModal.id,
      fullName: applyFullName,
      contact: applyPhone,
      cvName: applyCvName || 'Candidate_CV.pdf',
    });
    setApplySuccess(true);
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthSuccess(true);
  };

  const handleEmployerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    publishEmployerVacancy({
      title: empRole,
      category: 'Construction and Engineering',
      location: empLocation,
      salary: 'Competitive Package',
      type: empLocation.toLowerCase().includes('dubai') || empLocation.toLowerCase().includes('uae') ? 'Overseas' : 'Full-time',
      companyName: empCompany,
    });
    setEmpSuccess(true);
    setEmpCompany('');
    setEmpRole('');
    setEmpLocation('');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitEnquiry({
      fullName: contactName,
      email: contactEmail,
      type: contactType,
      message: contactMsg,
    });
    setContactSent(true);
    setContactName('');
    setContactEmail('');
    setContactMsg('');
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    subscribeNewsletter(newsletterEmail);
    setNewsletterSent(true);
    setNewsletterEmail('');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <CorporateHeader
        activeNav="home"
        onCandidateLoginClick={() => {
          setAuthSuccess(false);
          setAuthModalMode('candidate');
        }}
        onHireTalentClick={() => {
          setEmpSuccess(false);
          setEmployerModalOpen(true);
        }}
      />

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="bg-light-primary-container text-light-on-primary py-section-sm lg:py-section-lg">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-brand-teal/30 border border-brand-teal">
                <span className="material-symbols-outlined text-[16px] text-brand-amber" aria-hidden="true">
                  verified
                </span>
                <span className="font-label text-label-md text-light-on-primary">
                  India &amp; International Recruitment Partner
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
                Connecting Talent with Opportunities
              </h1>

              <p className="font-body text-body-lg text-light-on-primary-container max-w-2xl text-pretty">
                Discover the right career opportunities and connect with trusted employers through our professional recruitment services.
              </p>

              {/* Action CTAs */}
              <div className="flex flex-wrap items-center gap-gutter-md">
                <button
                  type="button"
                  onClick={() => navigate('/candidate-registration')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary transition-colors duration-state-change shadow-sm whitespace-nowrap shrink-0"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    person_add
                  </span>
                  <span className="font-label text-label-lg">Register as Candidate</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEmpSuccess(false);
                    setEmployerModalOpen(true);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-DEFAULT border border-light-on-primary-container/40 bg-light-primary text-light-on-primary hover:bg-light-surface-container-lowest hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    business_center
                  </span>
                  <span className="font-label text-label-lg">Hire Talent</span>
                </button>
              </div>

              {/* Trust Metrics */}
              <div className="grid grid-cols-3 gap-gutter-md pt-gutter-md border-t border-light-on-primary-container/20 max-w-xl">
                <div>
                  <p className="font-headline text-headline-md text-light-on-primary tabular-nums">12,400+</p>
                  <p className="font-body text-body-sm text-light-on-primary-container">Candidates Placed</p>
                </div>
                <div>
                  <p className="font-headline text-headline-md text-light-on-primary tabular-nums">480+</p>
                  <p className="font-body text-body-sm text-light-on-primary-container">Trusted Employers</p>
                </div>
                <div>
                  <p className="font-headline text-headline-md text-light-on-primary tabular-nums">14</p>
                  <p className="font-body text-body-sm text-light-on-primary-container">Countries Served</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-xl overflow-hidden border border-light-on-primary-container/20 shadow-lg bg-light-primary">
                <HeroVisual className="w-full h-80 lg:h-[420px] object-cover" />
              </div>
            </div>
          </div>

          {/* Integrated Hero Search Bar */}
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl mt-gutter-xl">
            <form
              onSubmit={handleHeroSearch}
              className="bg-light-surface-container-lowest text-light-on-surface rounded-xl p-gutter-md lg:p-gutter-lg shadow-lg border border-light-outline-variant grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-end"
            >
              <label className="md:col-span-4 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Job Title or Keyword</span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[20px] text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                  >
                    search
                  </span>
                  <input
                    type="search"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="e.g. Staff Nurse, Full-Stack Engineer"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/25 focus:outline-none"
                  />
                </div>
              </label>

              <label className="md:col-span-3 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Location</span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[20px] text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                  >
                    location_on
                  </span>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="City or Country (e.g. Bengaluru, Dubai)"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/25 focus:outline-none"
                  />
                </div>
              </label>

              <label className="md:col-span-3 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Job Category</span>
                <select
                  value={homeCategoryFilter}
                  onChange={(e) => setHomeCategoryFilter(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/25 focus:outline-none"
                >
                  <option value="all">All Categories</option>
                  {INDUSTRIES.map((ind) => (
                    <option key={ind.name} value={ind.name}>
                      {ind.name}
                    </option>
                  ))}
                </select>
              </label>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-state-change shadow-sm whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    search
                  </span>
                  <span className="font-label text-label-lg">Search Jobs</span>
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Optional Admin-Controlled Overseas Highlight Strip */}
        {cms.showOverseasBanner && (
          <div className="bg-light-secondary-container border-b border-light-outline-variant">
            <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-2.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-light-on-secondary-container">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  flight_takeoff
                </span>
                <p className="font-label text-label-md">
                  Active GCC &amp; International Mobilization Drives: Dubai, Abu Dhabi &amp; Doha Healthcare and MEP Engineering Roles
                </p>
              </div>
              <AppLink
                to="/find-jobs"
                className="font-label text-label-md text-light-secondary hover:underline whitespace-nowrap"
              >
                Explore Overseas Roles →
              </AppLink>
            </div>
          </div>
        )}

        {/* Featured Job Listings & Latest Vacancies */}
        <section id="jobs" className="py-section-sm lg:py-section-lg bg-light-surface">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg text-light-primary">
                  Featured &amp; Latest Vacancies
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Verified openings across India and global markets. Sample demonstration listings are marked below.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-sm">
                <label className="inline-flex items-center gap-2">
                  <span className="font-label text-label-md text-light-on-surface-variant">Filter:</span>
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value as typeof typeFilter)}
                    className="px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  >
                    <option value="all">All Employment Types</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Overseas">Overseas</option>
                  </select>
                </label>

                <label className="inline-flex items-center gap-2">
                  <span className="font-label text-label-md text-light-on-surface-variant">Sort:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  >
                    <option value="featured">Featured First</option>
                    <option value="latest">Latest Posted</option>
                  </select>
                </label>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-3 py-2 rounded-DEFAULT text-light-secondary hover:bg-light-surface-container-low font-label text-label-md"
                >
                  Reset
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 mb-gutter-md">
              <p className="font-label text-label-md text-light-on-surface-variant">
                Showing {filteredJobs.length} of {publishedJobs.length} sample vacancies
              </p>
              <AppLink
                to="/find-jobs"
                className="font-label text-label-md text-light-secondary hover:underline"
              >
                Open Full Job Directory →
              </AppLink>
            </div>

            {filteredJobs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
                {filteredJobs.slice(0, 6).map((job) => {
                  const isSaved = savedJobIds.includes(job.id);
                  return (
                    <article
                      key={job.id}
                      className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm hover:border-light-secondary transition-colors duration-card-hover ease-card-hover flex flex-col justify-between gap-gutter-md h-full"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
                            Sample Listing
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleSaveJob(job.id)}
                            aria-label={isSaved ? 'Remove saved job' : 'Save job listing'}
                            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-light-outline-variant text-light-on-surface-variant hover:text-light-secondary hover:border-light-secondary transition-colors duration-state-change"
                          >
                            <span
                              className={`material-symbols-outlined text-[18px] ${isSaved ? 'material-symbols-filled text-light-secondary' : ''}`}
                              aria-hidden="true"
                            >
                              {isSaved ? 'bookmark' : 'bookmark_border'}
                            </span>
                          </button>
                        </div>

                        <h3 className="font-title text-title-lg text-light-primary mb-1">{job.title}</h3>
                        <p className="font-body text-body-sm text-light-on-surface-variant mb-3">
                          {job.company} • {job.location}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          <span className="px-2.5 py-1 rounded-sm bg-light-surface-container-low text-light-primary font-mono text-mono-sm tabular-nums">
                            {job.salaryLabel}
                          </span>
                          <span className="px-2.5 py-1 rounded-sm bg-light-surface-container-low text-light-on-surface-variant font-label text-label-md">
                            {job.expLabel}
                          </span>
                          <span className="px-2.5 py-1 rounded-sm bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
                            {job.type}
                          </span>
                        </div>
                      </div>

                      <footer className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => openJobModal(job)}
                          className="px-4 py-2 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg transition-colors duration-state-change whitespace-nowrap"
                        >
                          Apply Now
                        </button>
                        <AppLink
                          to={`/job-details/${job.id}`}
                          className="px-3 py-2 rounded-DEFAULT text-light-primary hover:bg-light-surface-container-low font-label text-label-lg transition-colors duration-state-change whitespace-nowrap"
                        >
                          View Details
                        </AppLink>
                      </footer>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl text-center">
                <span className="material-symbols-outlined text-[36px] text-light-on-surface-variant mb-2" aria-hidden="true">
                  work_off
                </span>
                <h3 className="font-title text-title-lg text-light-primary mb-1">No matching vacancies found</h3>
                <p className="font-body text-body-md text-light-on-surface-variant mb-4">
                  Clear your keyword or industry filters to view all active sample listings.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 rounded-DEFAULT bg-light-secondary text-light-on-secondary font-label text-label-lg"
                >
                  Show All Vacancies
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Popular Industries (All 10 Categories) */}
        <section
          id="industries"
          className="py-section-sm lg:py-section-lg bg-light-surface-container-low border-y border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
            <div className="max-w-2xl mb-gutter-xl">
              <h2 className="font-headline text-headline-lg text-light-primary mb-2">
                Popular Recruitment Industries
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Select an industry to filter active vacancies across domestic Indian hubs and overseas placements.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch">
              {INDUSTRIES.map((ind) => (
                <button
                  key={ind.name}
                  type="button"
                  onClick={() => handleIndustryClick(ind.name)}
                  className={`text-left bg-light-surface-container-lowest rounded-md border p-gutter-md shadow-sm hover:border-light-secondary hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-all duration-card-hover ease-card-hover flex flex-col justify-between gap-2 h-full ${
                    homeCategoryFilter === ind.name ? 'border-light-secondary ring-2 ring-light-secondary/20' : 'border-light-outline-variant'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-9 h-9 rounded-DEFAULT bg-light-surface-container-low text-light-secondary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                        {ind.icon}
                      </span>
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant">{ind.count}</span>
                  </div>
                  <h3 className="font-title text-title-sm text-light-primary">{ind.name}</h3>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us & Recruitment Services */}
        <section id="services" className="py-section-sm lg:py-section-lg bg-light-surface">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div>
                <h2 className="font-headline text-headline-lg text-light-primary mb-3">
                  Why Employers &amp; Candidates Choose Bees Aim
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  We combine domain-specialist recruiters with structured screening and transparent application tracking for both Indian enterprises and international employers.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md">
                  <span className="material-symbols-outlined text-[24px] text-light-secondary mb-2" aria-hidden="true">
                    fact_check
                  </span>
                  <h3 className="font-title text-title-md text-light-primary mb-1">Verified Talent Screening</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Credential, license, and reference checks tailored to healthcare, IT, and engineering roles.
                  </p>
                </div>

                <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md">
                  <span className="material-symbols-outlined text-[24px] text-light-secondary mb-2" aria-hidden="true">
                    flight_takeoff
                  </span>
                  <h3 className="font-title text-title-md text-light-primary mb-1">Overseas Mobilization</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    End-to-end documentation, interview scheduling, and visa coordination for GCC, UK, and APAC.
                  </p>
                </div>

                <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md">
                  <span className="material-symbols-outlined text-[24px] text-light-secondary mb-2" aria-hidden="true">
                    speed
                  </span>
                  <h3 className="font-title text-title-md text-light-primary mb-1">Fast Shortlist Turnaround</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Curated candidate shortlists delivered within 48 hours of requirement submission.
                  </p>
                </div>

                <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md">
                  <span className="material-symbols-outlined text-[24px] text-light-secondary mb-2" aria-hidden="true">
                    shield_person
                  </span>
                  <h3 className="font-title text-title-md text-light-primary mb-1">Dedicated Career Support</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Zero hidden candidate charges with real-time application status updates and interview prep.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="rounded-xl overflow-hidden border border-light-outline-variant shadow-sm">
                <ServicesVisual className="w-full h-72 lg:h-80 object-cover" />
              </div>
              <div className="bg-light-primary-container text-light-on-primary rounded-md p-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
                <div>
                  <h3 className="font-title text-title-lg text-light-on-primary">Hiring for Your Organization?</h3>
                  <p className="font-body text-body-sm text-light-on-primary-container">
                    Submit your recruitment mandate or book a consultation on WhatsApp.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEmpSuccess(false);
                    setEmployerModalOpen(true);
                  }}
                  className="shrink-0 px-4 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg transition-colors duration-state-change whitespace-nowrap"
                >
                  Post a Job
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Employer Testimonials & Candidate Success Stories */}
        <section
          id="stories"
          className="py-section-sm lg:py-section-lg bg-light-surface-container-low border-y border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl">
            <div className="max-w-2xl mb-gutter-xl">
              <h2 className="font-headline text-headline-lg text-light-primary mb-2">
                Employer Testimonials &amp; Candidate Stories
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Trusted by healthcare groups, technology firms, and engineering leaders across India and the Gulf.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              <article className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm mb-3">
                    Employer Testimonial
                  </span>
                  <p className="font-body text-body-lg text-light-on-surface text-pretty">
                    &ldquo;Bees Aim closed 28 critical-care nursing and allied health positions for our Kochi and Bengaluru hospitals in under five weeks, with every credential pre-verified.&rdquo;
                  </p>
                </div>
                <div className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between">
                  <div>
                    <p className="font-title text-title-sm text-light-primary">Dr. Arvind Nair</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      VP of Clinical Operations, Asterisk Care Network
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-light-secondary text-[24px]" aria-hidden="true">
                    format_quote
                  </span>
                </div>
              </article>

              <article className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm mb-3">
                    Candidate Success Story
                  </span>
                  <p className="font-body text-body-lg text-light-on-surface text-pretty">
                    &ldquo;From uploading my CV to completing my technical interviews and relocating to Dubai as a Senior MEP Engineer, the Bees Aim team guided me at every step.&rdquo;
                  </p>
                </div>
                <div className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between">
                  <div>
                    <p className="font-title text-title-sm text-light-primary">Rohan Kulkarni</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Senior MEP Engineer • Placed in Dubai, UAE
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-light-secondary text-[24px]" aria-hidden="true">
                    verified_user
                  </span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Contact & Newsletter Section */}
        <section id="contact" className="py-section-sm lg:py-section-lg bg-light-surface">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
            <div className="lg:col-span-7 bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm">
              <h2 className="font-headline text-headline-md text-light-primary mb-1">
                Get in Touch with Our Consultants
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mb-gutter-lg">
                Have a hiring requirement or career question? Send us a message or connect directly via WhatsApp.
              </p>

              <form onSubmit={handleContactSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Full Name</span>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Email Address</span>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  />
                </label>

                <label className="sm:col-span-2 flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Enquiry Type</span>
                  <select
                    value={contactType}
                    onChange={(e) => setContactType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  >
                    <option>Employer Recruitment Mandate</option>
                    <option>Candidate Career &amp; CV Support</option>
                    <option>Overseas Placement Enquiry</option>
                  </select>
                </label>

                <label className="sm:col-span-2 flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Message</span>
                  <textarea
                    rows={3}
                    required
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    placeholder="Tell us about the role, location, or your career goals..."
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  />
                </label>

                <div className="sm:col-span-2 flex flex-wrap items-center gap-gutter-md">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg transition-colors duration-state-change"
                  >
                    Send Enquiry
                  </button>
                  {cms.enableWhatsappWidget && (
                    <a
                      href="https://wa.me/919800000000"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-DEFAULT border border-light-secondary text-light-secondary hover:bg-light-surface-container-low font-label text-label-lg transition-colors duration-state-change"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        chat
                      </span>
                      <span>WhatsApp Enquiry</span>
                    </a>
                  )}
                </div>

                {contactSent && (
                  <p
                    role="status"
                    className="sm:col-span-2 px-3.5 py-2.5 rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container font-label text-label-md"
                  >
                    Thank you. Your enquiry has been logged and a Bees Aim consultant will respond within 1 business day.
                  </p>
                )}
              </form>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <div className="bg-light-primary-container text-light-on-primary rounded-md p-gutter-lg">
                <h3 className="font-headline text-headline-sm text-light-on-primary mb-2">
                  Weekly Job Alerts &amp; Hiring Insights
                </h3>
                <p className="font-body text-body-sm text-light-on-primary-container mb-gutter-md">
                  Receive curated Indian and international vacancies directly in your inbox.
                </p>
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-gutter-sm">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email for job alerts"
                    className="flex-1 px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
                {newsletterSent && (
                  <p role="status" className="mt-3 font-label text-label-sm text-light-secondary-container">
                    Subscribed! You will receive weekly job alerts.
                  </p>
                )}
              </div>

              <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                <h3 className="font-title text-title-md text-light-primary">Bees Aim Recruitment Hub</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant flex items-start gap-2">
                  <span className="material-symbols-outlined text-[18px] text-light-secondary shrink-0" aria-hidden="true">
                    location_on
                  </span>
                  <span>MG Road Business Centre, Bengaluru 560001, India • Serving Pan-India &amp; GCC</span>
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-light-secondary shrink-0" aria-hidden="true">
                    mail
                  </span>
                  <span>careers@beesaim.example • employers@beesaim.example</span>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <CorporateFooter />

      {/* Job Details & Quick Online Application Modal */}
      {activeJobModal && (
        <div className="fixed inset-0 z-50 bg-light-primary/60 flex items-center justify-center p-gutter-md">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modalJobTitle"
            className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant max-w-2xl w-full max-h-[90vh] overflow-y-auto p-gutter-lg shadow-xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-4 mb-4">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm mb-2">
                  Sample Listing
                </span>
                <h3 id="modalJobTitle" className="font-headline text-headline-sm text-light-primary">
                  {activeJobModal.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {activeJobModal.company} • {activeJobModal.location} • Ref: {activeJobModal.id}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveJobModal(null)}
                aria-label="Close job details"
                className="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-primary"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-2.5 py-1 rounded-sm bg-light-surface-container-low text-light-primary font-mono text-mono-sm">
                {activeJobModal.salaryLabel}
              </span>
              <span className="px-2.5 py-1 rounded-sm bg-light-surface-container-low text-light-on-surface-variant font-label text-label-md">
                {activeJobModal.expLabel}
              </span>
              <span className="px-2.5 py-1 rounded-sm bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
                {activeJobModal.type}
              </span>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant mb-4">{activeJobModal.desc}</p>

            <div className="mb-5">
              <AppLink
                to={`/job-details/${activeJobModal.id}`}
                onClick={() => setActiveJobModal(null)}
                className="font-label text-label-md text-light-secondary hover:underline"
              >
                Open Full Job Specification Page →
              </AppLink>
            </div>

            <form
              onSubmit={handleApplySubmit}
              className="border-t border-light-outline-variant pt-4 flex flex-col gap-gutter-md"
            >
              <h4 className="font-title text-title-md text-light-primary">Quick Online Application</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Full Name</span>
                  <input
                    type="text"
                    required
                    value={applyFullName}
                    onChange={(e) => setApplyFullName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="px-3 py-2 rounded-DEFAULT border border-light-outline-variant font-body text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Phone / WhatsApp</span>
                  <input
                    type="tel"
                    required
                    value={applyPhone}
                    onChange={(e) => setApplyPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="px-3 py-2 rounded-DEFAULT border border-light-outline-variant font-body text-body-md"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">Upload CV (PDF or DOC)</span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  required
                  onChange={(e) => setApplyCvName(e.target.files?.[0]?.name || '')}
                  className="px-3 py-2 rounded-DEFAULT border border-light-outline-variant font-body text-body-sm bg-light-surface"
                />
              </label>
              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveJobModal(null)}
                  className="px-4 py-2 rounded-DEFAULT border border-light-outline-variant font-label text-label-lg text-light-on-surface"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg"
                >
                  Submit Application
                </button>
              </div>
              {applySuccess && (
                <div
                  role="status"
                  className="px-3.5 py-2.5 rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container font-label text-label-md flex items-center justify-between gap-2"
                >
                  <span>Application submitted! Track status updates in your Candidate Dashboard.</span>
                  <AppLink
                    to="/candidate-dashboard"
                    onClick={() => setActiveJobModal(null)}
                    className="underline font-semibold shrink-0"
                  >
                    Open Dashboard →
                  </AppLink>
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      {/* Candidate Registration / Login Modal */}
      {authModalMode && (
        <div className="fixed inset-0 z-50 bg-light-primary/60 flex items-center justify-center p-gutter-md">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="authModalTitle"
            className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant max-w-md w-full p-gutter-lg shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-3 mb-4">
              <h3 id="authModalTitle" className="font-headline text-headline-sm text-light-primary">
                {authModalMode === 'register' ? 'Register as Candidate' : 'Candidate Login'}
              </h3>
              <button
                type="button"
                onClick={() => setAuthModalMode(null)}
                aria-label="Close candidate modal"
                className="w-8 h-8 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <form onSubmit={handleAuthSubmit} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">Email Address</span>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="candidate@example.com"
                  className="px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md"
                />
              </label>
              {authModalMode === 'register' && (
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Primary Industry</span>
                  <select
                    value={authIndustry}
                    onChange={(e) => setAuthIndustry(e.target.value)}
                    className="px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md"
                  >
                    <option>Healthcare and Nursing</option>
                    <option>IT and Software</option>
                    <option>Construction and Engineering</option>
                    <option>Overseas Recruitment</option>
                  </select>
                </label>
              )}
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">Password</span>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md"
                />
              </label>
              <button
                type="submit"
                className="w-full py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg"
              >
                Continue to Candidate Portal
              </button>
              {authSuccess && (
                <div
                  role="status"
                  className="px-3 py-2 rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm flex items-center justify-between gap-2"
                >
                  <span>Demo account ready!</span>
                  <AppLink
                    to="/candidate-dashboard"
                    onClick={() => setAuthModalMode(null)}
                    className="underline font-semibold"
                  >
                    Open Dashboard →
                  </AppLink>
                </div>
              )}
              <div className="pt-2 border-t border-light-outline-variant flex items-center justify-between text-body-sm">
                <AppLink
                  to="/candidate-login"
                  onClick={() => setAuthModalMode(null)}
                  className="text-light-secondary hover:underline"
                >
                  Full Login Page
                </AppLink>
                <AppLink
                  to="/candidate-registration"
                  onClick={() => setAuthModalMode(null)}
                  className="text-light-primary hover:underline"
                >
                  4-Step Profile Setup →
                </AppLink>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Employer Enquiry / Post a Job Modal */}
      {employerModalOpen && (
        <div className="fixed inset-0 z-50 bg-light-primary/60 flex items-center justify-center p-gutter-md">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="employerModalTitle"
            className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant max-w-lg w-full p-gutter-lg shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-3 mb-4">
              <h3 id="employerModalTitle" className="font-headline text-headline-sm text-light-primary">
                Hire Talent / Post a Vacancy
              </h3>
              <button
                type="button"
                onClick={() => setEmployerModalOpen(false)}
                aria-label="Close employer modal"
                className="w-8 h-8 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <form onSubmit={handleEmployerSubmit} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">Company Name</span>
                <input
                  type="text"
                  required
                  value={empCompany}
                  onChange={(e) => setEmpCompany(e.target.value)}
                  placeholder="e.g. Horizon Infrastructure Ltd."
                  className="px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md"
                />
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Role Title</span>
                  <input
                    type="text"
                    required
                    value={empRole}
                    onChange={(e) => setEmpRole(e.target.value)}
                    placeholder="e.g. Site Civil Engineer"
                    className="px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Location</span>
                  <input
                    type="text"
                    required
                    value={empLocation}
                    onChange={(e) => setEmpLocation(e.target.value)}
                    placeholder="e.g. Mumbai / Dubai"
                    className="px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md"
                  />
                </label>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-DEFAULT bg-light-primary-container text-light-on-primary hover:bg-light-primary font-label text-label-lg"
              >
                Submit Recruitment Requirement
              </button>
              {empSuccess && (
                <div
                  role="status"
                  className="px-3 py-2 rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm flex items-center justify-between gap-2"
                >
                  <span>Requirement received! Sent to Admin &amp; Employer Portal.</span>
                  <AppLink
                    to="/employer-dashboard"
                    onClick={() => setEmployerModalOpen(false)}
                    className="underline font-semibold shrink-0"
                  >
                    Employer Dashboard →
                  </AppLink>
                </div>
              )}
              <div className="pt-2 border-t border-light-outline-variant flex items-center justify-between text-body-sm">
                <AppLink
                  to="/employer-login"
                  onClick={() => setEmployerModalOpen(false)}
                  className="text-light-primary hover:underline"
                >
                  Employer Sign In
                </AppLink>
                <AppLink
                  to="/employer-registration"
                  onClick={() => setEmployerModalOpen(false)}
                  className="text-light-secondary hover:underline"
                >
                  Full Company Registration →
                </AppLink>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

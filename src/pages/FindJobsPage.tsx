import React, { useMemo, useState } from 'react';
import { CorporateFooter, CorporateHeader } from '../components/CorporateShell';
import { usePortal } from '../context/PortalContext';
import { AppLink } from '../context/RouterContext';
import { INDUSTRIES, JobListing } from '../data/seedData';

export const FindJobsPage: React.FC = () => {
  const { jobs, savedJobIds, toggleSaveJob, submitJobApplication } = usePortal();

  const [kw, setKw] = useState('');
  const [loc, setLoc] = useState('');
  const [cat, setCat] = useState('all');
  const [salaryBand, setSalaryBand] = useState('all');
  const [expBand, setExpBand] = useState('all');
  const [empType, setEmpType] = useState('all');
  const [qual, setQual] = useState('all');
  const [sort, setSort] = useState<'featured' | 'latest' | 'salary'>('featured');

  const [quickApplyJob, setQuickApplyJob] = useState<JobListing | null>(null);
  const [qaName, setQaName] = useState('');
  const [qaContact, setQaContact] = useState('');
  const [qaCv, setQaCv] = useState('');
  const [qaSuccess, setQaSuccess] = useState(false);

  const publishedJobs = useMemo(
    () => jobs.filter((j) => j.status === 'Published'),
    [jobs]
  );

  const filtered = useMemo(() => {
    const k = kw.trim().toLowerCase();
    const l = loc.trim().toLowerCase();

    const list = publishedJobs.filter((j) => {
      const mKw = !k || j.title.toLowerCase().includes(k) || j.company.toLowerCase().includes(k);
      const mLoc = !l || j.location.toLowerCase().includes(l);
      const mCat = cat === 'all' || j.category === cat;
      const mSal = salaryBand === 'all' || j.salaryBand === salaryBand;
      const mExp = expBand === 'all' || j.expBand === expBand;
      const mEmp = empType === 'all' || j.type === empType;
      const mQual = qual === 'all' || j.qual === qual;
      return mKw && mLoc && mCat && mSal && mExp && mEmp && mQual;
    });

    if (sort === 'latest') {
      return [...list].sort((a, b) => a.postedOrder - b.postedOrder);
    }
    if (sort === 'salary') {
      return [...list].sort((a, b) => b.salaryRank - a.salaryRank);
    }
    return [...list].sort(
      (a, b) => Number(b.featured) - Number(a.featured) || a.postedOrder - b.postedOrder
    );
  }, [publishedJobs, kw, loc, cat, salaryBand, expBand, empType, qual, sort]);

  const clearAllFilters = () => {
    setKw('');
    setLoc('');
    setCat('all');
    setSalaryBand('all');
    setExpBand('all');
    setEmpType('all');
    setQual('all');
    setSort('featured');
  };

  const openQuickApply = (job: JobListing) => {
    setQuickApplyJob(job);
    setQaSuccess(false);
    setQaName('');
    setQaContact('');
    setQaCv('');
  };

  const handleQuickApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickApplyJob) return;
    submitJobApplication({
      jobId: quickApplyJob.id,
      fullName: qaName,
      contact: qaContact,
      cvName: qaCv || 'Candidate_CV.pdf',
    });
    setQaSuccess(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <CorporateHeader
        activeNav="find-jobs"
        rightSlot={
          <>
            <AppLink
              to="/candidate-registration"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-DEFAULT text-light-primary hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">Register</span>
            </AppLink>
            <AppLink
              to="/employer-registration"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-state-change shadow-sm whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">Hire Talent</span>
            </AppLink>
          </>
        }
      />

      {/* Search Header Band */}
      <section id="top" className="bg-light-primary-container text-light-on-primary py-gutter-xl border-b border-light-primary">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-md">
          <div>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary mb-1">
              Find Verified Career Opportunities
            </h1>
            <p className="font-body text-body-md text-light-on-primary-container">
              Filter active domestic Indian and international vacancies by industry, salary band, experience, and qualification.
            </p>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="bg-light-surface-container-lowest text-light-on-surface rounded-md p-gutter-md grid grid-cols-1 md:grid-cols-12 gap-gutter-sm items-center shadow-lg"
          >
            <div className="md:col-span-5 relative flex items-center">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[20px] text-light-on-surface-variant absolute left-3.5 pointer-events-none"
              >
                search
              </span>
              <input
                type="search"
                value={kw}
                onChange={(e) => setKw(e.target.value)}
                placeholder="Job title, skill, or company..."
                aria-label="Search by job title or keyword"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
              />
            </div>

            <div className="md:col-span-5 relative flex items-center">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-[20px] text-light-on-surface-variant absolute left-3.5 pointer-events-none"
              >
                location_on
              </span>
              <input
                type="text"
                value={loc}
                onChange={(e) => setLoc(e.target.value)}
                placeholder="City or Country (e.g. Bengaluru, Kochi, Dubai)"
                aria-label="Search by location"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-state-change"
              >
                Search Jobs
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Main Directory Layout */}
      <main className="flex-1 py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Filter Sidebar */}
          <aside className="lg:col-span-4 xl:col-span-3 bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-3">
              <h2 className="font-title text-title-md text-light-primary">Filters</h2>
              <button
                type="button"
                onClick={clearAllFilters}
                className="font-label text-label-md text-light-secondary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded-sm"
              >
                Clear All
              </button>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Industry Category</span>
              <select
                value={cat}
                onChange={(e) => setCat(e.target.value)}
                className="w-full px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
              >
                <option value="all">All 10 Categories</option>
                {INDUSTRIES.map((i) => (
                  <option key={i.name} value={i.name}>
                    {i.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Salary Band</span>
              <select
                value={salaryBand}
                onChange={(e) => setSalaryBand(e.target.value)}
                className="w-full px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
              >
                <option value="all">Any Salary</option>
                <option value="under10">Under ₹10 LPA</option>
                <option value="10to18">₹10–18 LPA</option>
                <option value="over18">₹18+ LPA</option>
                <option value="intl">International (Tax-Free / USD / AED)</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Experience</span>
              <select
                value={expBand}
                onChange={(e) => setExpBand(e.target.value)}
                className="w-full px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
              >
                <option value="all">All Experience Levels</option>
                <option value="0-2">0–2 Years</option>
                <option value="3-5">3–5 Years</option>
                <option value="6+">6+ Years</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Employment Type</span>
              <select
                value={empType}
                onChange={(e) => setEmpType(e.target.value)}
                className="w-full px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
              >
                <option value="all">All Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Contract">Contract</option>
                <option value="Overseas">Overseas</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Qualification</span>
              <select
                value={qual}
                onChange={(e) => setQual(e.target.value)}
                className="w-full px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
              >
                <option value="all">Any Qualification</option>
                <option value="Nursing">B.Sc. / GNM Nursing</option>
                <option value="Engineering">B.Tech / B.E. / Diploma</option>
                <option value="Finance">CA / MBA / B.Com</option>
                <option value="Graduate">Any Graduate</option>
              </select>
            </label>
          </aside>

          {/* Right Job Results Column */}
          <section className="lg:col-span-8 xl:col-span-9 flex flex-col gap-gutter-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm bg-light-surface-container-lowest rounded-md border border-light-outline-variant px-gutter-md py-3">
              <p className="font-label text-label-lg text-light-primary">
                Showing {filtered.length} of {publishedJobs.length} sample vacancies
              </p>
              <label className="inline-flex items-center gap-2">
                <span className="font-label text-label-md text-light-on-surface-variant">Sort by:</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as typeof sort)}
                  className="px-3 py-1.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                >
                  <option value="featured">Featured First</option>
                  <option value="latest">Latest Posted</option>
                  <option value="salary">Highest Salary</option>
                </select>
              </label>
            </div>

            {filtered.length > 0 ? (
              <div className="flex flex-col gap-gutter-md">
                {filtered.map((job) => {
                  const isSaved = savedJobIds.includes(job.id);
                  return (
                    <article
                      key={job.id}
                      className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm hover:border-light-secondary transition-colors duration-card-hover flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
                    >
                      <div className="flex flex-col gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
                            Sample Listing
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-light-surface-container-low text-light-primary font-label text-label-sm">
                            {job.category}
                          </span>
                          <span className="font-label text-label-sm text-light-on-surface-variant">
                            {job.postedText}
                          </span>
                        </div>

                        <h3 className="font-title text-title-lg text-light-primary">{job.title}</h3>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {job.company} • {job.location}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-1">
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

                      <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleSaveJob(job.id)}
                          aria-label={isSaved ? 'Remove saved job' : 'Save job'}
                          className="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant hover:text-light-secondary hover:border-light-secondary"
                        >
                          <span
                            className={`material-symbols-outlined text-[18px] ${isSaved ? 'material-symbols-filled text-light-secondary' : ''}`}
                            aria-hidden="true"
                          >
                            {isSaved ? 'bookmark' : 'bookmark_border'}
                          </span>
                        </button>
                        <div className="flex items-center gap-2">
                          <AppLink
                            to={`/job-details/${job.id}`}
                            className="px-3.5 py-2 rounded-DEFAULT border border-light-outline-variant text-light-primary hover:bg-light-surface-container-low font-label text-label-lg whitespace-nowrap"
                          >
                            Details
                          </AppLink>
                          <button
                            type="button"
                            onClick={() => openQuickApply(job)}
                            className="px-4 py-2 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg whitespace-nowrap"
                          >
                            Apply Now
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl text-center">
                <span className="material-symbols-outlined text-[36px] text-light-on-surface-variant mb-2" aria-hidden="true">
                  search_off
                </span>
                <h3 className="font-title text-title-lg text-light-primary mb-1">No vacancies match your filters</h3>
                <p className="font-body text-body-md text-light-on-surface-variant mb-4">
                  Reset one or more filters to view all active sample listings.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="px-4 py-2 rounded-DEFAULT bg-light-secondary text-light-on-secondary font-label text-label-lg"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      <CorporateFooter />

      {/* Quick Apply Modal */}
      {quickApplyJob && (
        <div className="fixed inset-0 z-50 bg-light-primary/60 flex items-center justify-center p-gutter-md">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="qaTitle"
            className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant max-w-lg w-full p-gutter-lg shadow-xl"
          >
            <div className="flex items-start justify-between gap-3 border-b border-light-outline-variant pb-3 mb-4">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm mb-1">
                  Sample Listing
                </span>
                <h3 id="qaTitle" className="font-headline text-headline-sm text-light-primary">
                  {quickApplyJob.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {quickApplyJob.company} • {quickApplyJob.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setQuickApplyJob(null)}
                aria-label="Close application modal"
                className="w-8 h-8 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface-variant"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <form onSubmit={handleQuickApplySubmit} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">Full Name *</span>
                <input
                  type="text"
                  required
                  value={qaName}
                  onChange={(e) => setQaName(e.target.value)}
                  placeholder="e.g. Priya Sharma"
                  className="px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">Email or WhatsApp *</span>
                <input
                  type="text"
                  required
                  value={qaContact}
                  onChange={(e) => setQaContact(e.target.value)}
                  placeholder="priya@example.com / +91 98765 43210"
                  className="px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">Upload CV (PDF or DOC) *</span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  required
                  onChange={(e) => setQaCv(e.target.files?.[0]?.name || '')}
                  className="px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface font-body text-body-sm"
                />
              </label>
              <button
                type="submit"
                className="w-full py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg"
              >
                Submit Application
              </button>
              {qaSuccess && (
                <div
                  role="status"
                  className="px-3 py-2 rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm flex items-center justify-between gap-2"
                >
                  <span>Application submitted! Track status in your Candidate Dashboard.</span>
                  <AppLink
                    to="/candidate-dashboard"
                    onClick={() => setQuickApplyJob(null)}
                    className="underline font-semibold shrink-0"
                  >
                    Dashboard →
                  </AppLink>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

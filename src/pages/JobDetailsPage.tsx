import React, { useState } from 'react';
import { CorporateFooter, CorporateHeader } from '../components/CorporateShell';
import { usePortal } from '../context/PortalContext';
import { AppLink, useRouter } from '../context/RouterContext';

export const JobDetailsPage: React.FC = () => {
  const { jobIdFromRoute } = useRouter();
  const { jobs, savedJobIds, toggleSaveJob, submitJobApplication, cms } = usePortal();

  const job = jobs.find((j) => j.id === jobIdFromRoute) || jobs[0];
  const isSaved = savedJobIds.includes(job.id);

  const [toast, setToast] = useState<string | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cvFileName, setCvFileName] = useState('');
  const [noticePeriod, setNoticePeriod] = useState('Immediate');
  const [submitted, setSubmitted] = useState(false);

  const handleToggleSave = () => {
    const added = toggleSaveJob(job.id);
    setToast(added ? 'Vacancy saved to your Candidate Dashboard.' : 'Removed from saved vacancies.');
  };

  const handleShare = () => {
    try {
      navigator.clipboard?.writeText(window.location.href);
    } catch {
      // ignore clipboard errors
    }
    setToast(`Vacancy link copied! Share REF: ${job.id} with colleagues.`);
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    submitJobApplication({
      jobId: job.id,
      fullName,
      contact: `${email} • ${phone}`,
      cvName: cvFileName || 'Candidate_CV.pdf',
      noticePeriod,
    });
    setSubmitted(true);
    setFullName('');
    setEmail('');
    setPhone('');
    setCvFileName('');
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

      {/* Breadcrumb & Job Hero Header */}
      <section className="bg-light-primary-container text-light-on-primary py-gutter-xl border-b border-light-primary">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <AppLink
              to="/find-jobs"
              className="inline-flex items-center gap-1.5 font-label text-label-md text-light-on-primary-container hover:text-light-on-primary"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
              <span>Back to All Vacancies</span>
            </AppLink>
            <span className="font-mono text-mono-sm text-light-on-primary-container">REF: {job.id}</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
                  Sample Listing
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                  Verified Employer
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-light-primary text-light-on-primary-container border border-light-on-primary-container/25 font-label text-label-sm">
                  {job.category}
                </span>
              </div>

              <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary text-balance">
                {job.title}
              </h1>

              <p className="font-body text-body-lg text-light-on-primary-container">
                {job.company} • {job.location}
              </p>
            </div>

            {/* Key Action Buttons */}
            <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
              <a
                href="#apply-panel"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary transition-colors duration-state-change shadow-sm whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  send
                </span>
                <span className="font-label text-label-lg">Apply Now</span>
              </a>

              <button
                type="button"
                onClick={handleToggleSave}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-DEFAULT border border-light-on-primary-container/40 bg-light-primary text-light-on-primary hover:bg-light-surface-container-lowest hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary transition-colors duration-state-change whitespace-nowrap"
              >
                <span
                  className={`material-symbols-outlined text-[18px] ${isSaved ? 'material-symbols-filled' : ''}`}
                  aria-hidden="true"
                >
                  {isSaved ? 'bookmark' : 'bookmark_border'}
                </span>
                <span className="font-label text-label-lg">{isSaved ? 'Saved' : 'Save Job'}</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                aria-label="Share vacancy link"
                className="inline-flex items-center justify-center w-11 h-11 rounded-DEFAULT border border-light-on-primary-container/40 bg-light-primary text-light-on-primary hover:bg-light-surface-container-lowest hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  share
                </span>
              </button>

              {cms.enableWhatsappWidget && (
                <a
                  href="https://wa.me/919800000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Enquire on WhatsApp"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-DEFAULT border border-light-on-primary-container/40 bg-light-primary text-light-on-primary hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary transition-colors duration-state-change whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    chat
                  </span>
                  <span className="font-label text-label-lg">WhatsApp</span>
                </a>
              )}
            </div>
          </div>

          {toast && (
            <p
              role="status"
              className="self-start px-3.5 py-2 rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container font-label text-label-md"
            >
              {toast}
            </p>
          )}
        </div>
      </section>

      {/* Main Two-Column Detail View */}
      <main className="flex-1 py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Role Specification */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
            <section
              aria-label="Key Job Highlights"
              className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm grid grid-cols-2 sm:grid-cols-3 gap-gutter-md"
            >
              <div>
                <p className="font-label text-label-md text-light-on-surface-variant">Annual Salary</p>
                <p className="font-mono text-mono-md text-light-primary tabular-nums">{job.salaryLabel}</p>
              </div>
              <div>
                <p className="font-label text-label-md text-light-on-surface-variant">Experience</p>
                <p className="font-title text-title-sm text-light-primary">{job.expLabel}</p>
              </div>
              <div>
                <p className="font-label text-label-md text-light-on-surface-variant">Employment Type</p>
                <p className="font-title text-title-sm text-light-primary">{job.type}</p>
              </div>
              <div>
                <p className="font-label text-label-md text-light-on-surface-variant">Qualification</p>
                <p className="font-title text-title-sm text-light-primary">{job.qualLabel}</p>
              </div>
              <div>
                <p className="font-label text-label-md text-light-on-surface-variant">Openings</p>
                <p className="font-mono text-mono-md text-light-primary tabular-nums">{job.openings}</p>
              </div>
              <div>
                <p className="font-label text-label-md text-light-on-surface-variant">Apply Before</p>
                <p className="font-title text-title-sm text-light-primary">{job.applyBefore}</p>
              </div>
            </section>

            <article className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-lg">
              <div>
                <h2 className="font-headline text-headline-sm text-light-primary mb-2">Role Overview</h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{job.overview}</p>
              </div>

              <div className="border-t border-light-outline-variant pt-gutter-md">
                <h2 className="font-headline text-headline-sm text-light-primary mb-3">Key Responsibilities</h2>
                <ul className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant list-disc pl-5">
                  {job.responsibilities.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-light-outline-variant pt-gutter-md">
                <h2 className="font-headline text-headline-sm text-light-primary mb-3">
                  Required Qualifications &amp; Skills
                </h2>
                <ul className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant list-disc pl-5 mb-4">
                  {job.requirements.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-light-surface-container-low text-light-primary font-label text-label-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-light-outline-variant pt-gutter-md">
                <h2 className="font-headline text-headline-sm text-light-primary mb-3">Compensation &amp; Benefits</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  {job.benefits.map((b, idx) => (
                    <div
                      key={idx}
                      className="p-gutter-md rounded-DEFAULT bg-light-surface border border-light-outline-variant flex items-center gap-3"
                    >
                      <span className="material-symbols-outlined text-light-secondary text-[20px]" aria-hidden="true">
                        {b.icon}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface">{b.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </div>

          {/* Right Column: Sticky Online Application & Employer Card */}
          <aside className="lg:col-span-4 flex flex-col gap-gutter-lg lg:sticky lg:top-24">
            <div
              id="apply-panel"
              className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm"
            >
              <h2 className="font-headline text-headline-sm text-light-primary mb-1">Apply for This Role</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant mb-gutter-md">
                Submit your CV directly to the Bees Aim recruitment desk.
              </p>

              <form onSubmit={handleApply} className="flex flex-col gap-gutter-md">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Full Name *</span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Ananya Menon"
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Email Address *</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ananya@example.com"
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Mobile / WhatsApp *</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Upload CV (PDF or DOC) *</span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    required
                    onChange={(e) => setCvFileName(e.target.files?.[0]?.name || '')}
                    className="w-full px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Notice Period</span>
                  <select
                    value={noticePeriod}
                    onChange={(e) => setNoticePeriod(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  >
                    <option>Immediate</option>
                    <option>15 Days</option>
                    <option>30 Days</option>
                    <option>60 Days</option>
                  </select>
                </label>

                <button
                  type="submit"
                  className="w-full py-3 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-state-change"
                >
                  Submit Application
                </button>

                {submitted && (
                  <div
                    role="status"
                    className="px-3.5 py-2.5 rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm flex flex-col gap-1"
                  >
                    <span>
                      Application submitted for {job.id}! Our recruiter will contact you within 24 hours.
                    </span>
                    <AppLink to="/candidate-dashboard" className="underline font-semibold">
                      Track in Candidate Dashboard →
                    </AppLink>
                  </div>
                )}
              </form>
            </div>

            <div className="bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-DEFAULT bg-light-primary-container text-light-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    {job.companyIcon || 'business_center'}
                  </span>
                </span>
                <div>
                  <h3 className="font-title text-title-md text-light-primary">{job.company}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {job.companySubtitle || job.location}
                  </p>
                </div>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">{job.employerAbout}</p>
            </div>
          </aside>
        </div>
      </main>

      <CorporateFooter />
    </div>
  );
};

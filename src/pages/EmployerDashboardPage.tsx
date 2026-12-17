import React, { useMemo, useState } from 'react';
import { BrandLogo } from '../components/BrandAssets';
import { usePortal } from '../context/PortalContext';
import { AppLink } from '../context/RouterContext';

export const EmployerDashboardPage: React.FC = () => {
  const {
    employer,
    employerApplicants,
    employerVacancies,
    toggleApplicantShortlist,
    publishEmployerVacancy,
  } = usePortal();

  const [activeNav, setActiveNav] = useState<'applicants' | 'vacancies' | 'post-job'>('applicants');
  const [resumeToast, setResumeToast] = useState<string | null>(null);

  // Post a New Vacancy form state
  const [jobTitle, setJobTitle] = useState('');
  const [jobCategory, setJobCategory] = useState('Healthcare and Nursing');
  const [jobLocation, setJobLocation] = useState('');
  const [jobSalary, setJobSalary] = useState('');
  const [jobType, setJobType] = useState<'Full-time' | 'Contract' | 'Overseas'>('Full-time');
  const [postSuccess, setPostSuccess] = useState(false);

  const shortlistedCount = useMemo(
    () => employerApplicants.filter((a) => a.status === 'Shortlisted').length,
    [employerApplicants]
  );

  const totalApplications = useMemo(
    () => employerVacancies.reduce((sum, v) => sum + v.apps, 0),
    [employerVacancies]
  );

  const jumpTo = (section: 'applicants' | 'vacancies' | 'post-job') => {
    setActiveNav(section);
    const idMap = {
      applicants: 'sec-applicants',
      vacancies: 'sec-vacancies',
      'post-job': 'sec-post-job',
    };
    const el = document.getElementById(idMap[section]);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    publishEmployerVacancy({
      title: jobTitle.trim(),
      category: jobCategory,
      location: jobLocation.trim(),
      salary: jobSalary.trim(),
      type: jobType,
      companyName: employer.companyName,
    });
    setJobTitle('');
    setJobLocation('');
    setJobSalary('');
    setPostSuccess(true);
  };

  const navBtnCls = (active: boolean) =>
    `flex items-center gap-2.5 px-3.5 py-2.5 rounded-DEFAULT font-label text-label-lg whitespace-nowrap transition-colors ${
      active
        ? 'bg-light-secondary text-light-on-secondary'
        : 'text-light-on-primary-container hover:bg-light-primary hover:text-light-on-primary'
    }`;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-surface text-light-on-surface">
      {/* Persistent Left Sidebar (260px on Desktop) */}
      <aside className="lg:w-[260px] lg:min-h-screen bg-light-primary-container text-light-on-primary flex flex-col justify-between shrink-0 border-r border-light-primary">
        <div>
          <div className="p-gutter-md border-b border-light-on-primary-container/15 flex items-center justify-between gap-2">
            <AppLink to="/" className="bg-light-surface-container-lowest p-2 rounded-DEFAULT inline-flex items-center">
              <BrandLogo className="h-10 w-auto object-contain" />
            </AppLink>
            <span className="px-2.5 py-0.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm">
              Employer
            </span>
          </div>

          <div className="p-gutter-md border-b border-light-on-primary-container/15">
            <p className="font-title text-title-sm text-light-on-primary">{employer.companyName}</p>
            <p className="font-body text-body-sm text-light-on-primary-container">
              Verified Hiring Partner • {employer.location.split(',')[0]}
            </p>
          </div>

          <nav aria-label="Employer Dashboard Navigation" className="p-gutter-sm flex lg:flex-col gap-1 overflow-x-auto">
            <button
              type="button"
              onClick={() => jumpTo('applicants')}
              className={navBtnCls(activeNav === 'applicants')}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                dashboard
              </span>
              <span>Overview &amp; Applicants</span>
            </button>
            <button
              type="button"
              onClick={() => jumpTo('vacancies')}
              className={navBtnCls(activeNav === 'vacancies')}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                work
              </span>
              <span>Active Vacancies</span>
            </button>
            <button
              type="button"
              onClick={() => jumpTo('post-job')}
              className={navBtnCls(activeNav === 'post-job')}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                post_add
              </span>
              <span>Post a Job</span>
            </button>
            <AppLink
              to="/find-jobs"
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-DEFAULT text-light-on-primary-container hover:bg-light-primary hover:text-light-on-primary font-label text-label-lg whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                public
              </span>
              <span>Public Job Board</span>
            </AppLink>
          </nav>
        </div>

        <div className="hidden lg:block p-gutter-md border-t border-light-on-primary-container/15">
          <button
            type="button"
            onClick={() => jumpTo('post-job')}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            <span>Post New Vacancy</span>
          </button>
        </div>
      </aside>

      {/* Main Dashboard Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-md lg:px-gutter-xl py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-headline-md text-light-primary">Employer Recruitment Portal</h1>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Publish vacancies, review candidate resumes, and shortlist talent.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => jumpTo('post-job')}
              className="px-4 py-2 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg whitespace-nowrap"
            >
              Post a Job
            </button>
            <AppLink
              to="/"
              className="px-3.5 py-2 rounded-DEFAULT border border-light-outline-variant text-light-primary hover:bg-light-surface-container-low font-label text-label-lg whitespace-nowrap"
            >
              Home
            </AppLink>
          </div>
        </header>

        <main className="flex-1 p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-xl">
          {/* Top Metrics */}
          <section aria-label="Employer Hiring Metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md shadow-sm">
              <p className="font-label text-label-md text-light-on-surface-variant">Active Vacancies</p>
              <p className="font-headline text-headline-lg text-light-primary tabular-nums mt-1">
                {employerVacancies.length}
              </p>
            </div>
            <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md shadow-sm">
              <p className="font-label text-label-md text-light-on-surface-variant">Total Applications</p>
              <p className="font-headline text-headline-lg text-light-primary tabular-nums mt-1">
                {totalApplications}
              </p>
            </div>
            <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md shadow-sm">
              <p className="font-label text-label-md text-light-on-surface-variant">Shortlisted Candidates</p>
              <p className="font-headline text-headline-lg text-light-secondary tabular-nums mt-1">
                {shortlistedCount}
              </p>
            </div>
            <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md shadow-sm">
              <p className="font-label text-label-md text-light-on-surface-variant">Interviews This Week</p>
              <p className="font-headline text-headline-lg text-light-primary tabular-nums mt-1">5</p>
            </div>
          </section>

          {/* Candidate Applications & Shortlisting */}
          <section
            id="sec-applicants"
            className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-title text-title-lg text-light-primary">
                  Candidate Applications &amp; Shortlisting
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Review verified sample profiles, access CVs, and shortlist candidates.
                </p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm self-start">
                Sample Data
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline-variant font-label text-label-md text-light-on-surface-variant">
                    <th className="py-3 pr-4">Candidate</th>
                    <th className="py-3 px-4">Applied Role</th>
                    <th className="py-3 px-4">Experience</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 pl-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
                  {employerApplicants.map((c) => (
                    <tr key={c.id}>
                      <td className="py-3.5 pr-4">
                        <p className="font-title text-title-sm text-light-primary">{c.name}</p>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant">{c.cv}</span>
                      </td>
                      <td className="py-3.5 px-4 text-body-sm text-light-on-surface">{c.role}</td>
                      <td className="py-3.5 px-4 text-body-sm text-light-on-surface-variant">{c.exp}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                            c.status === 'Shortlisted'
                              ? 'bg-light-secondary-container text-light-on-secondary-container'
                              : 'bg-light-surface-container-low text-light-primary'
                          }`}
                        >
                          {c.status}
                        </span>
                      </td>
                      <td className="py-3.5 pl-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setResumeToast(`Authorized access: Viewing ${c.cv} for ${c.name}.`)}
                            className="px-2.5 py-1 rounded-DEFAULT border border-light-outline-variant font-label text-label-sm text-light-primary hover:bg-light-surface-container-low whitespace-nowrap"
                          >
                            View CV
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleApplicantShortlist(c.id)}
                            className={`px-3 py-1 rounded-DEFAULT font-label text-label-sm whitespace-nowrap ${
                              c.status === 'Shortlisted'
                                ? 'bg-light-surface-variant text-light-on-surface'
                                : 'bg-light-secondary text-light-on-secondary hover:bg-brand-forest'
                            }`}
                          >
                            {c.status === 'Shortlisted' ? 'Shortlisted' : 'Shortlist'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {resumeToast && (
              <p
                role="status"
                className="px-3.5 py-2 rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
              >
                {resumeToast}
              </p>
            )}
          </section>

          {/* Bottom Grid: Post a Job + Active Vacancies */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            {/* Post a Job Form */}
            <section
              id="sec-post-job"
              className="lg:col-span-6 bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm"
            >
              <h2 className="font-title text-title-lg text-light-primary mb-1">Post a New Vacancy</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant mb-gutter-md">
                Publish a requirement directly to the Bees Aim job board and consultant queue.
              </p>

              <form onSubmit={handlePublish} className="flex flex-col gap-gutter-md">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Job Title *</span>
                  <input
                    type="text"
                    required
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g. OT Scrub Nurse"
                    className="px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-light-on-surface">Category</span>
                    <select
                      value={jobCategory}
                      onChange={(e) => setJobCategory(e.target.value)}
                      className="px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                    >
                      <option>Healthcare and Nursing</option>
                      <option>IT and Software</option>
                      <option>Construction and Engineering</option>
                      <option>Administration</option>
                      <option>Education</option>
                      <option>Hospitality</option>
                      <option>Manufacturing</option>
                      <option>Sales and Marketing</option>
                      <option>Finance and Accounting</option>
                      <option>Overseas Recruitment</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-light-on-surface">Location *</span>
                    <input
                      type="text"
                      required
                      value={jobLocation}
                      onChange={(e) => setJobLocation(e.target.value)}
                      placeholder="e.g. Kochi, India"
                      className="px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-light-on-surface">Salary Package *</span>
                    <input
                      type="text"
                      required
                      value={jobSalary}
                      onChange={(e) => setJobSalary(e.target.value)}
                      placeholder="e.g. ₹6–8.5 LPA"
                      className="px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-light-on-surface">Employment Type</span>
                    <select
                      value={jobType}
                      onChange={(e) => setJobType(e.target.value as 'Full-time' | 'Contract' | 'Overseas')}
                      className="px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant font-body text-body-md focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                    >
                      <option value="Full-time">Full-time</option>
                      <option value="Contract">Contract</option>
                      <option value="Overseas">Overseas</option>
                    </select>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                >
                  Publish Vacancy
                </button>

                {postSuccess && (
                  <p
                    role="status"
                    className="px-3 py-2 rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
                  >
                    Vacancy published! Added to your Active Vacancies list and queued for Admin approval.
                  </p>
                )}
              </form>
            </section>

            {/* Active Vacancies List */}
            <section
              id="sec-vacancies"
              className="lg:col-span-6 bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
            >
              <h2 className="font-title text-title-lg text-light-primary">Active Vacancies</h2>
              <div className="flex flex-col gap-gutter-sm">
                {employerVacancies.map((v) => (
                  <div
                    key={v.id}
                    className="p-gutter-md rounded-DEFAULT bg-light-surface border border-light-outline-variant flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-title text-title-sm text-light-primary">{v.title}</p>
                        {v.approvalStatus !== 'Published' && (
                          <span
                            className={`px-2 py-0.5 rounded-full font-label text-label-sm ${
                              v.approvalStatus === 'Pending'
                                ? 'bg-light-tertiary-container text-light-on-tertiary-container'
                                : 'bg-light-error-container text-light-on-error-container'
                            }`}
                          >
                            {v.approvalStatus}
                          </span>
                        )}
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {v.location} •{' '}
                        <span className="font-mono text-mono-sm text-light-primary tabular-nums">{v.salary}</span> •{' '}
                        {v.type}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-mono-sm tabular-nums shrink-0">
                      {v.apps} apps
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

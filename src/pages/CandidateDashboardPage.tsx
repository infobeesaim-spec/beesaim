import React, { useMemo, useState } from 'react';
import { BrandLogo } from '../components/BrandAssets';
import { usePortal } from '../context/PortalContext';
import { AppLink } from '../context/RouterContext';

export const CandidateDashboardPage: React.FC = () => {
  const {
    candidate,
    applications,
    jobs,
    savedJobIds,
    toggleSaveJob,
    notifications,
    markAllNotificationsRead,
    updateCandidateCv,
  } = usePortal();

  const [activeTab, setActiveTab] = useState<'overview' | 'applications' | 'saved' | 'notifications'>('overview');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [cvStatus, setCvStatus] = useState<string | null>(null);

  const unreadCount = useMemo(() => notifications.filter((n) => n.unread).length, [notifications]);
  const shortlistedCount = useMemo(
    () => applications.filter((a) => a.status === 'Shortlisted').length,
    [applications]
  );
  const interviewCount = useMemo(
    () => applications.filter((a) => a.status === 'Interview Scheduled').length,
    [applications]
  );

  const filteredApplications = useMemo(
    () => applications.filter((a) => statusFilter === 'all' || a.status === statusFilter),
    [applications, statusFilter]
  );

  const savedJobs = useMemo(
    () => jobs.filter((j) => savedJobIds.includes(j.id)),
    [jobs, savedJobIds]
  );

  const switchTab = (tab: typeof activeTab) => {
    setActiveTab(tab);
    const idMap: Record<typeof activeTab, string> = {
      overview: 'sec-applications',
      applications: 'sec-applications',
      saved: 'sec-saved',
      notifications: 'sec-notifications',
    };
    const el = document.getElementById(idMap[tab]);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const kb = Math.max(1, Math.round(file.size / 1024));
    updateCandidateCv(file.name, kb);
    setCvStatus(`Updated CV: ${file.name}`);
  };

  const statusBadgeClass = (status: string) => {
    if (status === 'Interview Scheduled') return 'bg-light-secondary text-light-on-secondary';
    if (status === 'Shortlisted') return 'bg-light-secondary-container text-light-on-secondary-container';
    return 'bg-light-surface-container-low text-light-primary';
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
              Candidate
            </span>
          </div>

          <div className="p-gutter-md border-b border-light-on-primary-container/15">
            <p className="font-title text-title-sm text-light-on-primary">{candidate.name}</p>
            <p className="font-body text-body-sm text-light-on-primary-container">{candidate.headline}</p>
          </div>

          <nav aria-label="Candidate Dashboard Navigation" className="p-gutter-sm flex lg:flex-col gap-1 overflow-x-auto">
            <button type="button" onClick={() => switchTab('overview')} className={navBtnCls(activeTab === 'overview')}>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                dashboard
              </span>
              <span>Overview</span>
            </button>
            <button
              type="button"
              onClick={() => switchTab('applications')}
              className={navBtnCls(activeTab === 'applications')}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                fact_check
              </span>
              <span>My Applications</span>
            </button>
            <button type="button" onClick={() => switchTab('saved')} className={navBtnCls(activeTab === 'saved')}>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                bookmark
              </span>
              <span>Saved Jobs</span>
            </button>
            <button
              type="button"
              onClick={() => switchTab('notifications')}
              className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-DEFAULT font-label text-label-lg whitespace-nowrap transition-colors ${
                activeTab === 'notifications'
                  ? 'bg-light-secondary text-light-on-secondary'
                  : 'text-light-on-primary-container hover:bg-light-primary hover:text-light-on-primary'
              }`}
            >
              <span className="inline-flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  notifications
                </span>
                <span>Notifications</span>
              </span>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-light-secondary text-light-on-secondary font-mono text-mono-sm">
                  {unreadCount}
                </span>
              )}
            </button>
            <AppLink
              to="/candidate-registration"
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-DEFAULT text-light-on-primary-container hover:bg-light-primary hover:text-light-on-primary font-label text-label-lg whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                person
              </span>
              <span>Edit Profile &amp; CV</span>
            </AppLink>
          </nav>
        </div>

        <div className="hidden lg:block p-gutter-md border-t border-light-on-primary-container/15">
          <AppLink
            to="/find-jobs"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              search
            </span>
            <span>Find Jobs</span>
          </AppLink>
        </div>
      </aside>

      {/* Main Dashboard Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-md lg:px-gutter-xl py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-headline-md text-light-primary">Candidate Dashboard</h1>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Track your job applications, saved vacancies, and recruiter updates.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <AppLink
              to="/find-jobs"
              className="px-4 py-2 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg whitespace-nowrap"
            >
              Browse Vacancies
            </AppLink>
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
          <section aria-label="Application Summary Metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md shadow-sm">
              <p className="font-label text-label-md text-light-on-surface-variant">Applications Sent</p>
              <p className="font-headline text-headline-lg text-light-primary tabular-nums mt-1">
                {applications.length}
              </p>
            </div>
            <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md shadow-sm">
              <p className="font-label text-label-md text-light-on-surface-variant">Shortlisted</p>
              <p className="font-headline text-headline-lg text-light-secondary tabular-nums mt-1">
                {shortlistedCount}
              </p>
            </div>
            <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md shadow-sm">
              <p className="font-label text-label-md text-light-on-surface-variant">Interviews Scheduled</p>
              <p className="font-headline text-headline-lg text-light-primary tabular-nums mt-1">
                {interviewCount}
              </p>
            </div>
            <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md shadow-sm">
              <p className="font-label text-label-md text-light-on-surface-variant">Profile &amp; CV Status</p>
              <p className="font-headline text-headline-lg text-success tabular-nums mt-1">
                {candidate.completeness}%
              </p>
            </div>
          </section>

          {/* Applications Table Section */}
          <section
            id="sec-applications"
            className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-title text-title-lg text-light-primary">My Job Applications</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Sample demonstration tracking across domestic and overseas applications.
                </p>
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter applications by status"
                className="px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
              >
                <option value="all">All Statuses</option>
                <option value="Interview Scheduled">Interview Scheduled</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Under Review">Under Review</option>
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline-variant font-label text-label-md text-light-on-surface-variant">
                    <th className="py-3 pr-4">Role &amp; Reference</th>
                    <th className="py-3 px-4">Employer &amp; Location</th>
                    <th className="py-3 px-4">Applied Date</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 pl-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
                  {filteredApplications.map((a, idx) => (
                    <tr key={`${a.ref}-${idx}`}>
                      <td className="py-3.5 pr-4">
                        <p className="font-title text-title-sm text-light-primary">{a.role}</p>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant">
                          {a.ref} • Sample Listing
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="text-body-sm text-light-on-surface">{a.employer}</p>
                        <p className="text-body-sm text-light-on-surface-variant">{a.location}</p>
                      </td>
                      <td className="py-3.5 px-4 text-body-sm text-light-on-surface-variant tabular-nums">{a.date}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full font-label text-label-sm ${statusBadgeClass(
                            a.status
                          )}`}
                        >
                          {a.status}
                        </span>
                      </td>
                      <td className="py-3.5 pl-4 text-right">
                        <AppLink
                          to={`/job-details/${a.jobId}`}
                          className="font-label text-label-md text-light-secondary hover:underline whitespace-nowrap"
                        >
                          View Role
                        </AppLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Bottom Grid: Saved Jobs + Notifications & CV */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            {/* Saved Jobs */}
            <section
              id="sec-saved"
              className="lg:col-span-7 bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-title text-title-lg text-light-primary">Saved Vacancies</h2>
                <AppLink to="/find-jobs" className="font-label text-label-md text-light-secondary hover:underline">
                  Explore More
                </AppLink>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                {savedJobs.length === 0 ? (
                  <p className="text-body-sm text-light-on-surface-variant">
                    No saved jobs yet. Browse Find Jobs to bookmark roles.
                  </p>
                ) : (
                  savedJobs.map((j) => (
                    <div
                      key={j.id}
                      className="p-gutter-md rounded-DEFAULT bg-light-surface border border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-title text-title-sm text-light-primary">{j.title}</p>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {j.company} • {j.location} •{' '}
                          <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                            {j.salaryLabel}
                          </span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <AppLink
                          to={`/job-details/${j.id}`}
                          className="px-3.5 py-1.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary font-label text-label-md"
                        >
                          Apply
                        </AppLink>
                        <button
                          type="button"
                          onClick={() => toggleSaveJob(j.id)}
                          className="px-3 py-1.5 rounded-DEFAULT border border-light-outline-variant font-label text-label-md text-light-on-surface-variant hover:text-light-error"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* Notifications & CV Upload */}
            <section id="sec-notifications" className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <h2 className="font-title text-title-lg text-light-primary">Notifications</h2>
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="font-label text-label-md text-light-secondary hover:underline"
                  >
                    Mark All Read
                  </button>
                </div>
                <div className="flex flex-col gap-gutter-sm">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-3 rounded-DEFAULT border ${
                        n.unread
                          ? 'border-light-secondary bg-light-surface-container-low'
                          : 'border-light-outline-variant bg-light-surface'
                      }`}
                    >
                      <p className="font-body text-body-sm text-light-on-surface">{n.text}</p>
                      <p className="font-label text-label-sm text-light-on-surface-variant mt-1">{n.time}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-title text-title-md text-light-primary">Active CV Document</h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                    Verified
                  </span>
                </div>
                <p className="font-mono text-mono-sm text-light-on-surface">
                  {candidate.cvFileName} ({candidate.cvFileSize})
                </p>
                <label className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-DEFAULT border border-light-secondary text-light-secondary hover:bg-light-surface-container-lowest font-label text-label-lg cursor-pointer mt-1">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    upload_file
                  </span>
                  <span>Update CV (PDF / DOC)</span>
                  <input type="file" accept=".pdf,.doc,.docx" className="sr-only" onChange={handleCvUpload} />
                </label>
                {cvStatus && (
                  <p role="status" className="font-label text-label-sm text-light-secondary">
                    {cvStatus}
                  </p>
                )}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

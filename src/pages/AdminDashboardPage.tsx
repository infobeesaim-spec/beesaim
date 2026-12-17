import React, { useMemo, useState } from 'react';
import { BrandLogo } from '../components/BrandAssets';
import { usePortal } from '../context/PortalContext';
import { AppLink } from '../context/RouterContext';

const INITIAL_QUEUE_IDS = new Set(['BA-2026-108', 'BA-2026-109', 'BA-2026-110']);

export const AdminDashboardPage: React.FC = () => {
  const {
    jobs,
    setJobApprovalStatus,
    resumes,
    enquiries,
    cms,
    updateCmsSettings,
  } = usePortal();

  const [activeNav, setActiveNav] = useState<'analytics' | 'approvals' | 'resumes' | 'enquiries' | 'cms'>('analytics');
  const [resumeSearch, setResumeSearch] = useState('');
  const [adminToast, setAdminToast] = useState<string | null>(null);

  const approvalQueue = useMemo(
    () =>
      jobs.filter(
        (j) => INITIAL_QUEUE_IDS.has(j.id) || j.postedOrder === 0 || j.status !== 'Published'
      ),
    [jobs]
  );

  const pendingCount = useMemo(
    () => jobs.filter((j) => j.status === 'Pending').length,
    [jobs]
  );

  const filteredResumes = useMemo(() => {
    const q = resumeSearch.trim().toLowerCase();
    return resumes.filter(
      (r) =>
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.industry.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q) ||
        r.skills.toLowerCase().includes(q)
    );
  }, [resumes, resumeSearch]);

  const jumpTo = (section: typeof activeNav) => {
    setActiveNav(section);
    const idMap: Record<typeof activeNav, string> = {
      analytics: 'sec-analytics',
      approvals: 'sec-approvals',
      resumes: 'sec-resumes',
      enquiries: 'sec-enquiries',
      cms: 'sec-cms',
    };
    const el = document.getElementById(idMap[section]);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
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
              Admin
            </span>
          </div>

          <div className="p-gutter-md border-b border-light-on-primary-container/15">
            <p className="font-title text-title-sm text-light-on-primary">Operations Console</p>
            <p className="font-body text-body-sm text-light-on-primary-container">Role: Super Administrator</p>
          </div>

          <nav aria-label="Admin Dashboard Navigation" className="p-gutter-sm flex lg:flex-col gap-1 overflow-x-auto">
            <button type="button" onClick={() => jumpTo('analytics')} className={navBtnCls(activeNav === 'analytics')}>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                analytics
              </span>
              <span>Reports &amp; Analytics</span>
            </button>
            <button type="button" onClick={() => jumpTo('approvals')} className={navBtnCls(activeNav === 'approvals')}>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                approval
              </span>
              <span>Job Approval Queue</span>
            </button>
            <button type="button" onClick={() => jumpTo('resumes')} className={navBtnCls(activeNav === 'resumes')}>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                folder_shared
              </span>
              <span>Resume Database</span>
            </button>
            <button type="button" onClick={() => jumpTo('enquiries')} className={navBtnCls(activeNav === 'enquiries')}>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                support_agent
              </span>
              <span>Enquiries &amp; Interviews</span>
            </button>
            <button type="button" onClick={() => jumpTo('cms')} className={navBtnCls(activeNav === 'cms')}>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                tune
              </span>
              <span>Website Content</span>
            </button>
          </nav>
        </div>

        <div className="hidden lg:block p-gutter-md border-t border-light-on-primary-container/15">
          <AppLink
            to="/"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-DEFAULT border border-light-on-primary-container/30 text-light-on-primary hover:bg-light-primary font-label text-label-lg whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              open_in_new
            </span>
            <span>View Public Portal</span>
          </AppLink>
        </div>
      </aside>

      {/* Main Admin Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-light-surface-container-lowest border-b border-light-outline-variant px-gutter-md lg:px-gutter-xl py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-headline-md text-light-primary">Administrator Control Center</h1>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Manage candidates, employers, job approvals, interviews, and portal analytics.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-md">
              Sample Admin Data
            </span>
            <AppLink
              to="/"
              className="px-3.5 py-2 rounded-DEFAULT border border-light-outline-variant text-light-primary hover:bg-light-surface-container-low font-label text-label-lg whitespace-nowrap"
            >
              Home
            </AppLink>
          </div>
        </header>

        <main className="flex-1 p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-xl">
          {/* Reports & Analytics KPIs */}
          <section
            id="sec-analytics"
            aria-label="Platform Reports and Analytics"
            className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md"
          >
            <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md shadow-sm">
              <p className="font-label text-label-md text-light-on-surface-variant">Registered Candidates</p>
              <p className="font-headline text-headline-lg text-light-primary tabular-nums mt-1">1,840</p>
              <p className="font-body text-body-sm text-success mt-1">+12% this month</p>
            </div>
            <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md shadow-sm">
              <p className="font-label text-label-md text-light-on-surface-variant">Verified Employers</p>
              <p className="font-headline text-headline-lg text-light-primary tabular-nums mt-1">142</p>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">India &amp; GCC</p>
            </div>
            <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md shadow-sm">
              <p className="font-label text-label-md text-light-on-surface-variant">Pending Job Approvals</p>
              <p className="font-headline text-headline-lg text-light-secondary tabular-nums mt-1">{pendingCount}</p>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">Awaiting review</p>
            </div>
            <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md shadow-sm">
              <p className="font-label text-label-md text-light-on-surface-variant">Scheduled Interviews</p>
              <p className="font-headline text-headline-lg text-light-primary tabular-nums mt-1">18</p>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">Next 7 days</p>
            </div>
          </section>

          {/* Job Approval & Publishing Queue */}
          <section
            id="sec-approvals"
            className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-title text-title-lg text-light-primary">Job Approval &amp; Publishing Queue</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Approve or reject employer-submitted vacancies before they go live.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline-variant font-label text-label-md text-light-on-surface-variant">
                    <th className="py-3 pr-4">Vacancy Title</th>
                    <th className="py-3 px-4">Employer &amp; Market</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 pl-4 text-right">Moderation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
                  {approvalQueue.map((j) => (
                    <tr key={j.id}>
                      <td className="py-3.5 pr-4 font-title text-title-sm text-light-primary">{j.title}</td>
                      <td className="py-3.5 px-4 text-body-sm text-light-on-surface-variant">
                        {j.company} • {j.location}
                      </td>
                      <td className="py-3.5 px-4 text-body-sm text-light-on-surface">{j.category}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                            j.status === 'Published'
                              ? 'bg-light-secondary-container text-light-on-secondary-container'
                              : j.status === 'Rejected'
                              ? 'bg-light-error-container text-light-on-error-container'
                              : 'bg-light-surface-container-low text-light-primary'
                          }`}
                        >
                          {j.status}
                        </span>
                      </td>
                      <td className="py-3.5 pl-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setJobApprovalStatus(j.id, 'Published')}
                            className="px-3 py-1 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-sm whitespace-nowrap"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => setJobApprovalStatus(j.id, 'Rejected')}
                            className="px-3 py-1 rounded-DEFAULT border border-light-outline-variant text-light-on-surface-variant hover:text-light-error font-label text-label-sm whitespace-nowrap"
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Resume Database */}
          <section
            id="sec-resumes"
            className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-title text-title-lg text-light-primary">Candidate &amp; Resume Database</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Search registered candidate profiles and download verified PDF/DOC resumes.
                </p>
              </div>
              <input
                type="search"
                value={resumeSearch}
                onChange={(e) => setResumeSearch(e.target.value)}
                placeholder="Filter by name, skill, or city..."
                aria-label="Search resume database"
                className="px-3.5 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface font-body text-body-sm focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline-variant font-label text-label-md text-light-on-surface-variant">
                    <th className="py-3 pr-4">Candidate</th>
                    <th className="py-3 px-4">Industry</th>
                    <th className="py-3 px-4">Location</th>
                    <th className="py-3 pl-4 text-right">CV File</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
                  {filteredResumes.map((r) => (
                    <tr key={`${r.name}-${r.file}`}>
                      <td className="py-3 pr-4 font-title text-title-sm text-light-primary">{r.name}</td>
                      <td className="py-3 px-4 text-body-sm text-light-on-surface">{r.industry}</td>
                      <td className="py-3 px-4 text-body-sm text-light-on-surface-variant">{r.location}</td>
                      <td className="py-3 pl-4 text-right">
                        <button
                          type="button"
                          onClick={() => setAdminToast(`Prepared verified resume package: ${r.file}`)}
                          className="px-3 py-1 rounded-DEFAULT border border-light-secondary text-light-secondary hover:bg-light-surface-container-low font-label text-label-sm whitespace-nowrap"
                        >
                          {r.file}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {adminToast && (
              <p
                role="status"
                className="px-3.5 py-2 rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
              >
                {adminToast}
              </p>
            )}
          </section>

          {/* Bottom Grid: Enquiries & Interviews + Website Content Management */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            <section
              id="sec-enquiries"
              className="lg:col-span-7 bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
            >
              <h2 className="font-title text-title-lg text-light-primary">Recruitment Enquiries &amp; Interviews</h2>
              <div className="flex flex-col gap-gutter-sm">
                {enquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="p-gutter-md rounded-DEFAULT bg-light-surface border border-light-outline-variant flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-title text-title-sm text-light-primary">{enq.title}</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">{enq.detail}</p>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-label text-label-sm shrink-0 ${
                        enq.variant === 'secondary'
                          ? 'bg-light-secondary text-light-on-secondary'
                          : 'bg-light-secondary-container text-light-on-secondary-container'
                      }`}
                    >
                      {enq.badge}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section
              id="sec-cms"
              className="lg:col-span-5 bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
            >
              <h2 className="font-title text-title-lg text-light-primary">Website Content Settings</h2>
              <label className="flex items-center justify-between gap-3 p-3 rounded-DEFAULT bg-light-surface border border-light-outline-variant cursor-pointer">
                <span className="font-body text-body-sm text-light-on-surface">Show Featured Overseas Banner</span>
                <input
                  type="checkbox"
                  checked={cms.showOverseasBanner}
                  onChange={(e) => updateCmsSettings({ showOverseasBanner: e.target.checked })}
                  className="rounded-sm border-light-outline-variant text-light-secondary focus:ring-light-secondary"
                />
              </label>
              <label className="flex items-center justify-between gap-3 p-3 rounded-DEFAULT bg-light-surface border border-light-outline-variant cursor-pointer">
                <span className="font-body text-body-sm text-light-on-surface">
                  Enable WhatsApp Quick Enquiry Widget
                </span>
                <input
                  type="checkbox"
                  checked={cms.enableWhatsappWidget}
                  onChange={(e) => updateCmsSettings({ enableWhatsappWidget: e.target.checked })}
                  className="rounded-sm border-light-outline-variant text-light-secondary focus:ring-light-secondary"
                />
              </label>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { CorporateFooter, CorporateHeader } from '../components/CorporateShell';
import { usePortal } from '../context/PortalContext';
import { AppLink } from '../context/RouterContext';
import { INDUSTRIES } from '../data/seedData';

export const EmployerRegistrationPage: React.FC = () => {
  const { registerEmployer, cms } = usePortal();

  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState(INDUSTRIES[0].name);
  const [location, setLocation] = useState('');
  const [size, setSize] = useState('1–50 Employees');
  const [hrName, setHrName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [summary, setSummary] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [registeredMsg, setRegisteredMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const comp = companyName.trim() || 'Your Company';
    registerEmployer({
      companyName: comp,
      industry,
      location: location.trim() || 'India',
      size,
      hrName: hrName.trim() || 'HR Lead',
      email: email.trim(),
      phone: phone.trim(),
      summary: summary.trim() || undefined,
    });
    setRegisteredMsg(`${comp} is registered! You can now post vacancies and review resumes.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <CorporateHeader
        rightSlot={
          <>
            <AppLink
              to="/employer-login"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-DEFAULT text-light-primary hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-state-change whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Employer Login</span>
            </AppLink>
            <AppLink
              to="/candidate-registration"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-state-change shadow-sm whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Candidate Portal</span>
            </AppLink>
          </>
        }
      />

      {/* Page Banner */}
      <section className="bg-light-primary-container text-light-on-primary py-gutter-xl border-b border-light-primary">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm mb-2">
              Employer Partner Onboarding
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary mb-1">
              Register Your Company &amp; Hire Talent
            </h1>
            <p className="font-body text-body-md text-light-on-primary-container max-w-2xl">
              Create an employer profile to publish job vacancies, access pre-vetted candidate resumes, and receive curated shortlists within 48 hours.
            </p>
          </div>
        </div>
      </section>

      <main className="flex-1 py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Partner Benefits Sidebar */}
          <aside className="lg:col-span-4 flex flex-col gap-gutter-md">
            <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <h2 className="font-title text-title-lg text-light-primary">Why Partner with Bees Aim</h2>

              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-light-secondary text-[22px] shrink-0" aria-hidden="true">
                  verified_user
                </span>
                <div>
                  <h3 className="font-title text-title-sm text-light-primary">Pre-Screened Candidates</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Every shortlisted profile includes credential, experience, and availability verification.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-light-secondary text-[22px] shrink-0" aria-hidden="true">
                  public
                </span>
                <div>
                  <h3 className="font-title text-title-sm text-light-primary">Pan-India &amp; Overseas Reach</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Hire locally across Indian metro hubs or mobilize talent for GCC, UK, and APAC projects.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-light-secondary text-[22px] shrink-0" aria-hidden="true">
                  support_agent
                </span>
                <div>
                  <h3 className="font-title text-title-sm text-light-primary">Dedicated Account Manager</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Direct WhatsApp &amp; portal support for bulk hiring and urgent replacements.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-2">
              <p className="font-title text-title-sm text-light-primary">Already Registered?</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Sign in to manage active vacancies and candidate shortlists.
              </p>
              <AppLink
                to="/employer-login"
                className="mt-1 inline-flex items-center gap-1 font-label text-label-lg text-light-secondary hover:underline"
              >
                <span>Go to Employer Login</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </AppLink>
            </div>
          </aside>

          {/* Right Registration Form */}
          <section className="lg:col-span-8 bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg lg:p-gutter-xl shadow-sm">
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
              <div className="border-b border-light-outline-variant pb-4">
                <h2 className="font-headline text-headline-md text-light-primary">Company &amp; HR Contact Details</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Complete your organization profile to activate your Employer Dashboard.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Company / Organization Name *
                  </span>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. MedCare Multispeciality Hospital"
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Primary Industry *</span>
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  >
                    {INDUSTRIES.map((ind) => (
                      <option key={ind.name} value={ind.name}>
                        {ind.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Headquarters City &amp; Country *
                  </span>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Kochi, India / Dubai, UAE"
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Company Size</span>
                  <select
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  >
                    <option>1–50 Employees</option>
                    <option>51–250 Employees</option>
                    <option>251–1,000 Employees</option>
                    <option>1,000+ Enterprise</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">HR Contact Full Name *</span>
                  <input
                    type="text"
                    required
                    value={hrName}
                    onChange={(e) => setHrName(e.target.value)}
                    placeholder="e.g. Dr. Arvind Nair"
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Work Email Address *</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="hr@company.example"
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Phone / WhatsApp *</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Create Password *</span>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Recruitment Requirements Summary (Optional)
                </span>
                <textarea
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Briefly describe the roles, locations, or hiring timeline you are planning for..."
                  className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                />
              </label>

              <label className="flex items-start gap-3 p-gutter-md rounded-DEFAULT bg-light-surface border border-light-outline-variant cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="mt-0.5 rounded-sm border-light-outline-variant text-light-secondary focus:ring-light-secondary"
                />
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  I confirm I am an authorized representative of this organization and agree to the Bees Aim{' '}
                  <AppLink to="/legal" className="text-light-secondary underline">
                    Employer Terms &amp; Candidate Data Privacy Policy
                  </AppLink>
                  .
                </span>
              </label>

              <div className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
                {cms.enableWhatsappWidget ? (
                  <a
                    href="https://wa.me/919800000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-DEFAULT border border-light-secondary text-light-secondary hover:bg-light-surface-container-low font-label text-label-lg whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      chat
                    </span>
                    <span>Discuss on WhatsApp</span>
                  </a>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary whitespace-nowrap"
                >
                  <span>Register Employer Account</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>

              {registeredMsg && (
                <div
                  role="status"
                  className="p-gutter-md rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <span className="font-label text-label-md">{registeredMsg}</span>
                  <AppLink
                    to="/employer-dashboard"
                    className="px-4 py-2 rounded-DEFAULT bg-light-secondary text-light-on-secondary font-label text-label-md shrink-0 whitespace-nowrap"
                  >
                    Open Employer Dashboard →
                  </AppLink>
                </div>
              )}
            </form>
          </section>
        </div>
      </main>

      <CorporateFooter />
    </div>
  );
};

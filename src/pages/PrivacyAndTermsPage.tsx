import React, { useState } from 'react';
import { CorporateFooter, CorporateHeader } from '../components/CorporateShell';
import { AppLink } from '../context/RouterContext';

export const PrivacyAndTermsPage: React.FC = () => {
  const [activeDoc, setActiveDoc] = useState<'privacy' | 'terms'>('privacy');

  return (
    <div className="min-h-screen flex flex-col">
      <CorporateHeader
        activeNav="legal"
        rightSlot={
          <AppLink
            to="/"
            className="px-4 py-2 rounded-DEFAULT border border-light-outline-variant text-light-primary hover:bg-light-surface-container-low font-label text-label-lg whitespace-nowrap shrink-0"
          >
            Back to Home
          </AppLink>
        }
      />

      <section className="bg-light-primary-container text-light-on-primary py-gutter-xl border-b border-light-primary">
        <div className="max-w-5xl mx-auto px-gutter-md lg:px-gutter-xl">
          <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary mb-2">
            Privacy Policy &amp; Terms of Service
          </h1>
          <p className="font-body text-body-md text-light-on-primary-container">
            Last updated: December 2026 • Candidate Data Protection &amp; Employer Portal Governance
          </p>
        </div>
      </section>

      <main className="flex-1 py-gutter-xl">
        <div className="max-w-5xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-lg">
          {/* Interactive Tab Switcher */}
          <div className="flex gap-2 border-b border-light-outline-variant pb-3">
            <button
              type="button"
              onClick={() => setActiveDoc('privacy')}
              className={`px-4 py-2 rounded-DEFAULT font-label text-label-lg transition-colors ${
                activeDoc === 'privacy'
                  ? 'bg-light-secondary text-light-on-secondary'
                  : 'border border-light-outline-variant text-light-primary hover:bg-light-surface-container-low'
              }`}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActiveDoc('terms')}
              className={`px-4 py-2 rounded-DEFAULT font-label text-label-lg transition-colors ${
                activeDoc === 'terms'
                  ? 'bg-light-secondary text-light-on-secondary'
                  : 'border border-light-outline-variant text-light-primary hover:bg-light-surface-container-low'
              }`}
            >
              Terms &amp; Conditions
            </button>
          </div>

          {activeDoc === 'privacy' ? (
            <article className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg lg:p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-sm text-light-primary">
                1. Candidate &amp; Employer Data Privacy
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Bees Aim collects only the personal, educational, and professional information you voluntarily provide when registering, uploading a CV (PDF/DOC), or submitting a recruitment mandate.
              </p>
              <h3 className="font-title text-title-md text-light-primary">2. Resume Access &amp; Permissions</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Uploaded CVs are accessible strictly to authorized Bees Aim recruiters and verified employers for roles you apply to or consent to be considered for. We never sell candidate contact data to third parties.
              </p>
              <h3 className="font-title text-title-md text-light-primary">3. Data Retention &amp; Deletion</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Candidates and employers may request profile export, correction, or complete deletion at any time by contacting our privacy desk.
              </p>
            </article>
          ) : (
            <article className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg lg:p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-sm text-light-primary">
                1. Platform Usage &amp; Eligibility
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                By creating a Candidate or Employer account on Bees Aim, you confirm that all profile details, qualifications, and vacancy descriptions provided are accurate and truthful.
              </p>
              <h3 className="font-title text-title-md text-light-primary">
                2. Ethical Recruitment &amp; Zero Candidate Fees
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Bees Aim does not charge candidates for job applications or interview scheduling. Any solicitation of placement fees by unauthorized parties should be reported immediately.
              </p>
              <h3 className="font-title text-title-md text-light-primary">3. Employer Obligations</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Employers agree to use downloaded candidate CVs solely for evaluating suitability for active, legitimate vacancies and to comply with applicable Indian and international labor laws.
              </p>
            </article>
          )}
        </div>
      </main>

      <CorporateFooter />
    </div>
  );
};

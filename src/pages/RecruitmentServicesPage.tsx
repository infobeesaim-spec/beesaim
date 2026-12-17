import React from 'react';
import { CorporateFooter, CorporateHeader } from '../components/CorporateShell';
import { ServicesVisual } from '../components/BrandAssets';
import { AppLink } from '../context/RouterContext';
import { usePortal } from '../context/PortalContext';

export const RecruitmentServicesPage: React.FC = () => {
  const { cms } = usePortal();

  return (
    <div className="min-h-screen flex flex-col">
      <CorporateHeader
        activeNav="services"
        rightSlot={
          <>
            <AppLink
              to="/employer-login"
              className="hidden sm:inline-flex px-4 py-2 rounded-DEFAULT text-light-primary hover:bg-light-surface-container-low font-label text-label-lg whitespace-nowrap shrink-0"
            >
              Employer Login
            </AppLink>
            <AppLink
              to="/employer-registration"
              className="px-4 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg shadow-sm whitespace-nowrap shrink-0"
            >
              Submit Mandate
            </AppLink>
          </>
        }
      />

      <section id="top" className="bg-light-primary-container text-light-on-primary py-section-sm lg:py-gutter-xl border-b border-light-primary">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="self-start px-2.5 py-0.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm">
              End-to-End Talent Solutions
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary text-balance">
              Specialized Recruitment &amp; Placement Services
            </h1>
            <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
              From permanent domestic hiring to high-volume overseas mobilization, Bees Aim delivers vetted shortlists tailored to your industry.
            </p>
          </div>
          <div className="lg:col-span-5 rounded-xl overflow-hidden border border-light-on-primary-container/20">
            <ServicesVisual className="w-full h-64 lg:h-72 object-cover" />
          </div>
        </div>
      </section>

      <main className="flex-1 py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <article className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-3">
              <span className="material-symbols-outlined text-light-secondary text-[28px]" aria-hidden="true">
                badge
              </span>
              <h2 className="font-title text-title-lg text-light-primary">Permanent Staffing (India)</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Full-cycle sourcing, technical screening, and cultural-fit evaluation for Healthcare, IT, Engineering, Manufacturing, and Finance roles.
              </p>
            </article>

            <article className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-3">
              <span className="material-symbols-outlined text-light-secondary text-[28px]" aria-hidden="true">
                flight_takeoff
              </span>
              <h2 className="font-title text-title-lg text-light-primary">Overseas Recruitment &amp; Mobilization</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Dedicated international placement desks for GCC, Europe, and APAC with license verification, trade testing, and visa coordination.
              </p>
            </article>

            <article className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-3">
              <span className="material-symbols-outlined text-light-secondary text-[28px]" aria-hidden="true">
                groups
              </span>
              <h2 className="font-title text-title-lg text-light-primary">Contract &amp; Project Staffing</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Rapid deployment of certified engineers, nurses, and hospitality supervisors for time-bound infrastructure and clinical expansions.
              </p>
            </article>

            <article className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col gap-3">
              <span className="material-symbols-outlined text-light-secondary text-[28px]" aria-hidden="true">
                manage_search
              </span>
              <h2 className="font-title text-title-lg text-light-primary">Executive &amp; Leadership Search</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Confidential headhunting for Medical Directors, Plant Heads, VP Engineering, and Regional Sales Leaders.
              </p>
            </article>
          </section>

          <section className="bg-light-primary-container text-light-on-primary rounded-md p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <div>
              <h2 className="font-headline text-headline-sm text-light-on-primary mb-1">
                Need a Custom Hiring Mandate?
              </h2>
              <p className="font-body text-body-md text-light-on-primary-container">
                Receive your first curated shortlist within 48 hours.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <AppLink
                to="/employer-registration"
                className="px-5 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg whitespace-nowrap"
              >
                Register &amp; Post a Job
              </AppLink>
              {cms.enableWhatsappWidget && (
                <a
                  href="https://wa.me/919800000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-DEFAULT border border-light-on-primary-container/40 text-light-on-primary hover:bg-light-primary font-label text-label-lg whitespace-nowrap"
                >
                  WhatsApp Desk
                </a>
              )}
            </div>
          </section>
        </div>
      </main>

      <CorporateFooter />
    </div>
  );
};

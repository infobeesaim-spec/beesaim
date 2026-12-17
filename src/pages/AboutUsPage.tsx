import React from 'react';
import { CorporateFooter, CorporateHeader } from '../components/CorporateShell';
import { HeroVisual } from '../components/BrandAssets';
import { AppLink } from '../context/RouterContext';

export const AboutUsPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <CorporateHeader
        activeNav="about"
        rightSlot={
          <>
            <AppLink
              to="/candidate-login"
              className="hidden sm:inline-flex px-4 py-2 rounded-DEFAULT text-light-primary hover:bg-light-surface-container-low font-label text-label-lg whitespace-nowrap shrink-0"
            >
              Candidate Login
            </AppLink>
            <AppLink
              to="/employer-registration"
              className="px-4 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg shadow-sm whitespace-nowrap shrink-0"
            >
              Hire Talent
            </AppLink>
          </>
        }
      />

      <section id="top" className="bg-light-primary-container text-light-on-primary py-section-sm lg:py-gutter-xl border-b border-light-primary">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="self-start px-2.5 py-0.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-sm">
              About Bees Aim
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary text-balance">
              Ethical, Domain-Led Recruitment Across India &amp; Global Markets
            </h1>
            <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
              Bees Aim bridges ambitious professionals and leading organizations with transparent screening, verified credentials, and dedicated placement support.
            </p>
          </div>
          <div className="lg:col-span-5 rounded-xl overflow-hidden border border-light-on-primary-container/20">
            <HeroVisual className="w-full h-64 lg:h-72 object-cover" />
          </div>
        </div>
      </section>

      <main className="flex-1 py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <article className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm">
              <span className="material-symbols-outlined text-light-secondary text-[28px] mb-3" aria-hidden="true">
                visibility
              </span>
              <h2 className="font-title text-title-lg text-light-primary mb-2">Our Vision</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                To be the most trusted talent mobility partner connecting Indian professionals with rewarding careers domestically and internationally.
              </p>
            </article>

            <article className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm">
              <span className="material-symbols-outlined text-light-secondary text-[28px] mb-3" aria-hidden="true">
                handshake
              </span>
              <h2 className="font-title text-title-lg text-light-primary mb-2">Zero Candidate Fees</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                We operate on strict ethical recruitment standards with transparent employer mandates and zero hidden placement charges for job seekers.
              </p>
            </article>

            <article className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg shadow-sm">
              <span className="material-symbols-outlined text-light-secondary text-[28px] mb-3" aria-hidden="true">
                public
              </span>
              <h2 className="font-title text-title-lg text-light-primary mb-2">Global Footprint</h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Serving Bengaluru, Kochi, Mumbai, Hyderabad, and Delhi NCR alongside GCC, Europe, and APAC hiring hubs.
              </p>
            </article>
          </section>

          <section className="bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <div>
              <h2 className="font-headline text-headline-sm text-light-primary mb-1">
                Ready to Work with Bees Aim?
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Register your candidate profile or submit a corporate hiring requirement today.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <AppLink
                to="/candidate-registration"
                className="px-5 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg whitespace-nowrap"
              >
                Register as Candidate
              </AppLink>
              <AppLink
                to="/employer-registration"
                className="px-5 py-2.5 rounded-DEFAULT border border-light-primary-container text-light-primary hover:bg-light-surface-container-lowest font-label text-label-lg whitespace-nowrap"
              >
                Hire Talent
              </AppLink>
            </div>
          </section>
        </div>
      </main>

      <CorporateFooter />
    </div>
  );
};

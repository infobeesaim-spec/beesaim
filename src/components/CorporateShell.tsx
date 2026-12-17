import React, { useState } from 'react';
import { AppLink, useRouter } from '../context/RouterContext';
import { BrandLogo } from './BrandAssets';

interface HeaderProps {
  activeNav?: 'home' | 'find-jobs' | 'industries' | 'services' | 'about' | 'contact' | 'legal';
  rightSlot?: React.ReactNode;
  onCandidateLoginClick?: () => void;
  onHireTalentClick?: () => void;
}

export const CorporateHeader: React.FC<HeaderProps> = ({
  activeNav = 'home',
  rightSlot,
  onCandidateLoginClick,
  onHireTalentClick,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { navigate } = useRouter();

  const linkCls = (isActive: boolean) =>
    `font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
      isActive ? 'text-light-secondary' : 'text-light-on-surface hover:text-light-secondary'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md">
        <AppLink
          to="/"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded-DEFAULT"
        >
          <BrandLogo className="h-14 w-auto object-contain" />
        </AppLink>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-lg">
          <AppLink to="/" className={linkCls(activeNav === 'home')}>
            Home
          </AppLink>
          <AppLink to="/find-jobs" className={linkCls(activeNav === 'find-jobs')}>
            Find Jobs
          </AppLink>
          <AppLink to="/#industries" className={linkCls(activeNav === 'industries')}>
            Industries
          </AppLink>
          <AppLink to="/services" className={linkCls(activeNav === 'services')}>
            Services
          </AppLink>
          <AppLink to="/about" className={linkCls(activeNav === 'about')}>
            About Us
          </AppLink>
          <AppLink to="/#contact" className={linkCls(activeNav === 'contact')}>
            Contact
          </AppLink>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          {rightSlot ? (
            rightSlot
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  if (onCandidateLoginClick) onCandidateLoginClick();
                  else navigate('/candidate-login');
                }}
                className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-DEFAULT text-light-primary hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">Candidate Login</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (onHireTalentClick) onHireTalentClick();
                  else navigate('/employer-registration');
                }}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-state-change shadow-sm whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">Hire Talent</span>
              </button>
            </>
          )}

          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-DEFAULT border border-light-outline-variant text-light-primary hover:bg-light-surface-container-low"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-md">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-sm">
            <AppLink
              to="/"
              onClick={() => setMobileOpen(false)}
              className={`px-3 py-2 rounded-DEFAULT font-label text-label-lg ${
                activeNav === 'home' ? 'text-light-secondary bg-light-surface-container-low' : 'text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              Home
            </AppLink>
            <AppLink
              to="/find-jobs"
              onClick={() => setMobileOpen(false)}
              className={`px-3 py-2 rounded-DEFAULT font-label text-label-lg ${
                activeNav === 'find-jobs' ? 'text-light-secondary bg-light-surface-container-low' : 'text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              Find Jobs
            </AppLink>
            <AppLink
              to="/#industries"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-DEFAULT font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
            >
              Industries
            </AppLink>
            <AppLink
              to="/services"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-DEFAULT font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
            >
              Services
            </AppLink>
            <AppLink
              to="/about"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-DEFAULT font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
            >
              About Us
            </AppLink>
            <AppLink
              to="/#contact"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-DEFAULT font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
            >
              Contact
            </AppLink>
            <div className="pt-2 border-t border-light-outline-variant flex flex-col gap-2">
              <AppLink
                to="/candidate-login"
                onClick={() => setMobileOpen(false)}
                className="w-full px-4 py-2.5 rounded-DEFAULT border border-light-primary-container text-light-primary font-label text-label-lg text-center"
              >
                Candidate Login / Register
              </AppLink>
              <AppLink
                to="/employer-dashboard"
                onClick={() => setMobileOpen(false)}
                className="w-full px-4 py-2.5 rounded-DEFAULT bg-light-surface-container-low text-light-primary font-label text-label-lg text-center"
              >
                Employer Portal
              </AppLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export const CorporateFooter: React.FC = () => {
  return (
    <footer className="bg-light-primary text-light-on-primary py-gutter-xl border-t border-light-primary-container">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 md:grid-cols-4 gap-gutter-xl">
        <div className="md:col-span-1 flex flex-col gap-gutter-sm">
          <AppLink to="/" className="bg-light-surface-container-lowest p-2.5 rounded-DEFAULT self-start">
            <BrandLogo className="h-12 w-auto object-contain" />
          </AppLink>
          <p className="font-body text-body-sm text-light-on-primary-container">
            Professional job consultancy connecting Indian and international talent with vetted employers.
          </p>
        </div>

        <div>
          <h4 className="font-title text-title-sm text-light-on-primary mb-3">For Candidates</h4>
          <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-primary-container">
            <li>
              <AppLink to="/find-jobs" className="hover:text-light-on-primary transition-colors">
                Browse Vacancies
              </AppLink>
            </li>
            <li>
              <AppLink to="/candidate-registration" className="hover:text-light-on-primary transition-colors">
                Candidate Registration
              </AppLink>
            </li>
            <li>
              <AppLink to="/candidate-login" className="hover:text-light-on-primary transition-colors">
                Candidate Login
              </AppLink>
            </li>
            <li>
              <AppLink to="/candidate-dashboard" className="hover:text-light-on-primary transition-colors">
                Candidate Dashboard
              </AppLink>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-title text-title-sm text-light-on-primary mb-3">For Employers</h4>
          <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-primary-container">
            <li>
              <AppLink to="/employer-registration" className="hover:text-light-on-primary transition-colors">
                Register &amp; Post a Job
              </AppLink>
            </li>
            <li>
              <AppLink to="/employer-login" className="hover:text-light-on-primary transition-colors">
                Employer Login
              </AppLink>
            </li>
            <li>
              <AppLink to="/employer-dashboard" className="hover:text-light-on-primary transition-colors">
                Employer Portal
              </AppLink>
            </li>
            <li>
              <AppLink to="/services" className="hover:text-light-on-primary transition-colors">
                Recruitment Services
              </AppLink>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-title text-title-sm text-light-on-primary mb-3">Company &amp; Legal</h4>
          <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-primary-container">
            <li>
              <AppLink to="/about" className="hover:text-light-on-primary transition-colors">
                About Us
              </AppLink>
            </li>
            <li>
              <AppLink to="/#contact" className="hover:text-light-on-primary transition-colors">
                Contact Us
              </AppLink>
            </li>
            <li>
              <AppLink to="/legal" className="hover:text-light-on-primary transition-colors">
                Privacy Policy &amp; Terms
              </AppLink>
            </li>
            <li>
              <AppLink to="/admin" className="hover:text-light-on-primary transition-colors">
                Admin Operations Console
              </AppLink>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl mt-gutter-lg pt-gutter-md border-t border-light-on-primary-container/20 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="font-body text-body-sm text-light-on-primary-container">
          © 2026 Bees Aim Job Recruitment &amp; Career Placement. Demonstration Portal.
        </p>
        <p className="font-body text-body-sm text-light-on-primary-container">
          India • GCC • International
        </p>
      </div>
    </footer>
  );
};

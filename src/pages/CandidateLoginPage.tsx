import React, { useState } from 'react';
import { BrandLogo } from '../components/BrandAssets';
import { usePortal } from '../context/PortalContext';
import { AppLink } from '../context/RouterContext';

export const CandidateLoginPage: React.FC = () => {
  const { updateCandidateProfile } = usePortal();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [statusMsg, setStatusMsg] = useState<'reset' | 'signedin' | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      updateCandidateProfile({ email: email.trim(), signedIn: true });
    }
    setStatusMsg('signedin');
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-light-surface text-light-on-surface">
      {/* Minimal Auth Header */}
      <header className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl h-20 flex items-center justify-between">
          <AppLink
            to="/"
            className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded-DEFAULT"
          >
            <BrandLogo className="h-14 w-auto object-contain" />
          </AppLink>
          <AppLink
            to="/"
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:text-light-secondary"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Home</span>
          </AppLink>
        </div>
      </header>

      {/* Centered Auth Card */}
      <main className="flex-1 flex items-center justify-center p-gutter-md lg:p-gutter-xl">
        <div className="w-full max-w-md bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-gutter-lg lg:p-gutter-xl shadow-md flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-1">
            <span className="self-start px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm mb-1">
              Candidate Portal
            </span>
            <h1 className="font-headline text-headline-md text-light-primary">Sign In to Your Account</h1>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Access your saved vacancies, track application status, and update your CV.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Email Address *</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="priya.sharma@example.com"
                className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface">Password *</span>
                <button
                  type="button"
                  onClick={() => setStatusMsg('reset')}
                  className="font-label text-label-sm text-light-secondary hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative flex items-center">
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-3.5 pr-11 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 text-light-on-surface-variant hover:text-light-primary"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {showPass ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </label>

            <button
              type="submit"
              className="w-full py-3 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
            >
              Sign In as Candidate
            </button>

            {statusMsg === 'reset' && (
              <p
                role="status"
                className="px-3.5 py-2.5 rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
              >
                Password reset instructions sent to your registered email.
              </p>
            )}

            {statusMsg === 'signedin' && (
              <p
                role="status"
                className="px-3.5 py-2.5 rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
              >
                Signed in!{' '}
                <AppLink to="/candidate-dashboard" className="underline font-semibold">
                  Open Candidate Dashboard →
                </AppLink>
              </p>
            )}
          </form>

          <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-2 text-center">
            <p className="font-body text-body-sm text-light-on-surface-variant">
              New to Bees Aim?{' '}
              <AppLink to="/candidate-registration" className="font-label text-label-md text-light-secondary hover:underline">
                Create Candidate Profile
              </AppLink>
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Hiring for a company?{' '}
              <AppLink to="/employer-login" className="font-label text-label-md text-light-primary hover:underline">
                Employer Login
              </AppLink>
            </p>
          </div>
        </div>
      </main>

      <footer className="py-gutter-md text-center font-body text-body-sm text-light-on-surface-variant border-t border-light-outline-variant bg-light-surface-container-lowest">
        © 2026 Bees Aim Job Recruitment &amp; Career Placement
      </footer>
    </div>
  );
};

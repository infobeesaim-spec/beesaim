import React, { useState } from 'react';
import { STITCH_IMAGES } from '../data/seedData';

export const BrandLogo: React.FC<{ className?: string }> = ({ className = 'h-14 w-auto object-contain' }) => {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <span className="inline-flex items-center gap-2 font-display font-bold text-lg text-light-primary whitespace-nowrap">
        <span className="w-8 h-8 rounded-DEFAULT bg-light-secondary text-light-on-secondary inline-flex items-center justify-center text-sm font-bold">
          BA
        </span>
        <span>Bees Aim</span>
      </span>
    );
  }

  return (
    <img
      src={STITCH_IMAGES.logo}
      alt="Bees Aim — Job Recruitment & Career Placement"
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
    />
  );
};

export const HeroVisual: React.FC<{ className?: string }> = ({ className = 'w-full h-80 lg:h-[420px] object-cover' }) => {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div className={`${className} bg-gradient-to-br from-brand-navy via-light-primary-container to-brand-forest flex flex-col items-center justify-center p-6 text-center text-light-on-primary`}>
        <span className="material-symbols-outlined text-[48px] text-light-secondary-container mb-3" aria-hidden="true">
          business_center
        </span>
        <p className="font-headline text-title-lg">Global &amp; Indian Career Placement</p>
        <p className="font-body text-body-sm text-light-on-primary-container mt-1">
          Connecting vetted specialists with trusted employers across 14 countries
        </p>
      </div>
    );
  }

  return (
    <img
      src={STITCH_IMAGES.hero}
      alt="Professionals collaborating in a modern corporate office"
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
    />
  );
};

export const ServicesVisual: React.FC<{ className?: string }> = ({ className = 'w-full h-72 lg:h-80 object-cover' }) => {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div className={`${className} bg-gradient-to-br from-light-primary-container to-brand-forest flex flex-col items-center justify-center p-6 text-center text-light-on-primary`}>
        <span className="material-symbols-outlined text-[44px] text-light-secondary-container mb-3" aria-hidden="true">
          handshake
        </span>
        <p className="font-headline text-title-lg">Bees Aim Recruitment Advisory</p>
        <p className="font-body text-body-sm text-light-on-primary-container mt-1">
          48-hour shortlist turnaround for India &amp; GCC mandates
        </p>
      </div>
    );
  }

  return (
    <img
      src={STITCH_IMAGES.services}
      alt="Bees Aim recruitment consultant reviewing candidate portfolio with hiring manager"
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
    />
  );
};

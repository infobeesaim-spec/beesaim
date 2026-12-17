import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  CandidateApplication,
  CandidateNotification,
  CandidateProfile,
  CmsSettings,
  EmployerApplicant,
  EmployerProfile,
  EmployerVacancy,
  EnquiryRecord,
  INITIAL_APPLICATIONS,
  INITIAL_CANDIDATE,
  INITIAL_CMS_SETTINGS,
  INITIAL_EMPLOYER,
  INITIAL_EMPLOYER_APPLICANTS,
  INITIAL_EMPLOYER_VACANCIES,
  INITIAL_ENQUIRIES,
  INITIAL_JOBS,
  INITIAL_NOTIFICATIONS,
  INITIAL_RESUMES,
  JobListing,
  ResumeRecord,
} from '../data/seedData';

interface PortalState {
  jobs: JobListing[];
  savedJobIds: string[];
  candidate: CandidateProfile;
  applications: CandidateApplication[];
  notifications: CandidateNotification[];
  employer: EmployerProfile;
  employerApplicants: EmployerApplicant[];
  employerVacancies: EmployerVacancy[];
  resumes: ResumeRecord[];
  enquiries: EnquiryRecord[];
  cms: CmsSettings;
  newsletterEmails: string[];
  homeCategoryFilter: string;
}

const STORAGE_KEY = 'bees_aim_portal_state_v1';

const DEFAULT_STATE: PortalState = {
  jobs: INITIAL_JOBS,
  savedJobIds: ['BA-2026-103', 'BA-2026-101'],
  candidate: INITIAL_CANDIDATE,
  applications: INITIAL_APPLICATIONS,
  notifications: INITIAL_NOTIFICATIONS,
  employer: INITIAL_EMPLOYER,
  employerApplicants: INITIAL_EMPLOYER_APPLICANTS,
  employerVacancies: INITIAL_EMPLOYER_VACANCIES,
  resumes: INITIAL_RESUMES,
  enquiries: INITIAL_ENQUIRIES,
  cms: INITIAL_CMS_SETTINGS,
  newsletterEmails: [],
  homeCategoryFilter: 'all',
};

function loadInitialState(): PortalState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PortalState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      candidate: { ...DEFAULT_STATE.candidate, ...(parsed.candidate || {}) },
      employer: { ...DEFAULT_STATE.employer, ...(parsed.employer || {}) },
      cms: { ...DEFAULT_STATE.cms, ...(parsed.cms || {}) },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface PortalContextValue extends PortalState {
  toggleSaveJob: (jobId: string) => boolean;
  submitJobApplication: (input: {
    jobId: string;
    fullName: string;
    contact: string;
    cvName: string;
    noticePeriod?: string;
  }) => void;
  updateCandidateProfile: (partial: Partial<CandidateProfile>) => void;
  updateCandidateCv: (fileName: string, fileSizeKb: number) => void;
  markAllNotificationsRead: () => void;
  toggleApplicantShortlist: (applicantId: string) => void;
  publishEmployerVacancy: (input: {
    title: string;
    category: string;
    location: string;
    salary: string;
    type: 'Full-time' | 'Contract' | 'Overseas';
    companyName?: string;
  }) => void;
  registerEmployer: (input: Omit<EmployerProfile, 'signedIn'> & { summary?: string }) => void;
  setJobApprovalStatus: (jobId: string, status: 'Published' | 'Rejected') => void;
  submitEnquiry: (input: { fullName: string; email: string; type: string; message: string }) => void;
  subscribeNewsletter: (email: string) => void;
  updateCmsSettings: (partial: Partial<CmsSettings>) => void;
  setHomeCategoryFilter: (cat: string) => void;
}

const PortalContext = createContext<PortalContextValue | null>(null);

export const PortalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PortalState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const toggleSaveJob = (jobId: string) => {
    let added = false;
    setState((prev) => {
      const exists = prev.savedJobIds.includes(jobId);
      added = !exists;
      return {
        ...prev,
        savedJobIds: exists
          ? prev.savedJobIds.filter((id) => id !== jobId)
          : [jobId, ...prev.savedJobIds],
      };
    });
    return added;
  };

  const submitJobApplication = ({
    jobId,
    fullName,
    contact,
    cvName,
  }: {
    jobId: string;
    fullName: string;
    contact: string;
    cvName: string;
    noticePeriod?: string;
  }) => {
    setState((prev) => {
      const job = prev.jobs.find((j) => j.id === jobId) || prev.jobs[0];
      const today = new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      const newApp: CandidateApplication = {
        ref: job.id,
        jobId: job.id,
        role: job.title,
        employer: job.company,
        location: job.location,
        date: today,
        status: 'Under Review',
      };
      const newEmpApplicant: EmployerApplicant = {
        id: `C-${Date.now()}`,
        name: fullName || prev.candidate.name,
        role: job.title,
        exp: contact ? `Contact: ${contact}` : 'Verified Profile',
        status: 'Under Review',
        cv: cvName || prev.candidate.cvFileName,
      };
      const newNotification: CandidateNotification = {
        id: `N-${Date.now()}`,
        text: `Application submitted for ${job.title} (${job.id}) at ${job.company}.`,
        time: 'Just now',
        unread: true,
      };
      return {
        ...prev,
        applications: [newApp, ...prev.applications],
        employerApplicants: [newEmpApplicant, ...prev.employerApplicants],
        notifications: [newNotification, ...prev.notifications],
        employerVacancies: prev.employerVacancies.map((v) =>
          v.title === job.title || v.id === job.id ? { ...v, apps: v.apps + 1 } : v
        ),
      };
    });
  };

  const updateCandidateProfile = (partial: Partial<CandidateProfile>) => {
    setState((prev) => {
      const nextCandidate = { ...prev.candidate, ...partial };
      const existingResumeIdx = prev.resumes.findIndex(
        (r) => r.name.toLowerCase() === nextCandidate.name.toLowerCase()
      );
      const updatedResume: ResumeRecord = {
        name: nextCandidate.name,
        industry: nextCandidate.industry,
        location: nextCandidate.location || 'India',
        file: nextCandidate.cvFileName,
        skills: nextCandidate.skills.join(', '),
      };
      const nextResumes =
        existingResumeIdx >= 0
          ? prev.resumes.map((r, i) => (i === existingResumeIdx ? updatedResume : r))
          : [updatedResume, ...prev.resumes];

      return {
        ...prev,
        candidate: nextCandidate,
        resumes: nextResumes,
      };
    });
  };

  const updateCandidateCv = (fileName: string, fileSizeKb: number) => {
    setState((prev) => ({
      ...prev,
      candidate: {
        ...prev.candidate,
        cvFileName: fileName,
        cvFileSize: `${Math.max(1, fileSizeKb)} KB`,
      },
      notifications: [
        {
          id: `N-${Date.now()}`,
          text: `Your CV ${fileName} has been updated and verified.`,
          time: 'Just now',
          unread: true,
        },
        ...prev.notifications,
      ],
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }));
  };

  const toggleApplicantShortlist = (applicantId: string) => {
    setState((prev) => {
      const target = prev.employerApplicants.find((a) => a.id === applicantId);
      const nextStatus: 'Shortlisted' | 'Under Review' =
        target?.status === 'Shortlisted' ? 'Under Review' : 'Shortlisted';
      return {
        ...prev,
        employerApplicants: prev.employerApplicants.map((a) =>
          a.id === applicantId ? { ...a, status: nextStatus } : a
        ),
        applications: prev.applications.map((app) =>
          target && app.role.includes(target.role.split('—')[0].trim())
            ? { ...app, status: nextStatus }
            : app
        ),
      };
    });
  };

  const publishEmployerVacancy = ({
    title,
    category,
    location,
    salary,
    type,
    companyName,
  }: {
    title: string;
    category: string;
    location: string;
    salary: string;
    type: 'Full-time' | 'Contract' | 'Overseas';
    companyName?: string;
  }) => {
    setState((prev) => {
      const newId = `BA-2026-${111 + prev.jobs.length}`;
      const comp = companyName || prev.employer.companyName;
      const newVacancy: EmployerVacancy = {
        id: newId,
        title,
        category,
        location,
        salary,
        type,
        apps: 0,
        approvalStatus: 'Pending',
      };
      const newJob: JobListing = {
        id: newId,
        title,
        company: comp,
        companySubtitle: `${comp} • ${location}`,
        companyIcon: 'business_center',
        location,
        category,
        salaryLabel: salary,
        salaryBand: type === 'Overseas' ? 'intl' : '10to18',
        salaryRank: 18,
        expLabel: '2–5 yrs exp',
        expBand: '3-5',
        type,
        qual: category.includes('Healthcare')
          ? 'Nursing'
          : category.includes('Finance')
          ? 'Finance'
          : category.includes('IT') || category.includes('Construction')
          ? 'Engineering'
          : 'Graduate',
        qualLabel: 'Verified Qualification',
        featured: false,
        postedOrder: 0,
        postedText: 'Just now',
        openings: '2 Vacancies',
        applyBefore: '31 Jan 2027',
        desc: `Direct hiring mandate submitted by ${comp} for ${title} in ${location}.`,
        overview: `${comp} is seeking qualified professionals for ${title} in ${location} through Bees Aim Recruitment.`,
        responsibilities: [
          `Deliver core operational and technical responsibilities for ${title}.`,
          'Collaborate across multidisciplinary teams and maintain quality standards.',
        ],
        requirements: [
          'Relevant academic qualification and verified prior experience.',
          'Strong communication skills and readiness to join within notice period.',
        ],
        skills: [category, type, 'Verified Mandate'],
        benefits: [
          { icon: 'verified_user', text: 'Verified Bees Aim employer mandate' },
          { icon: 'health_and_safety', text: 'Standard statutory & medical benefits' },
        ],
        employerAbout: `Verified Bees Aim hiring partner operating in ${location}.`,
        status: 'Pending',
      };
      return {
        ...prev,
        employerVacancies: [newVacancy, ...prev.employerVacancies],
        jobs: [newJob, ...prev.jobs],
        enquiries: [
          {
            id: `ENQ-${Date.now()}`,
            title: `${comp} (${location})`,
            detail: `New Vacancy Submitted: ${title} (${salary}) • Pending Admin Approval`,
            badge: 'Pending Review',
            variant: 'secondary-container',
          },
          ...prev.enquiries,
        ],
      };
    });
  };

  const registerEmployer = (input: Omit<EmployerProfile, 'signedIn'> & { summary?: string }) => {
    setState((prev) => ({
      ...prev,
      employer: {
        ...input,
        signedIn: true,
      },
      enquiries: input.summary
        ? [
            {
              id: `ENQ-${Date.now()}`,
              title: `${input.companyName} (${input.location})`,
              detail: `Employer Onboarding: ${input.summary}`,
              badge: 'New Partner',
              variant: 'secondary',
            },
            ...prev.enquiries,
          ]
        : prev.enquiries,
    }));
  };

  const setJobApprovalStatus = (jobId: string, status: 'Published' | 'Rejected') => {
    setState((prev) => ({
      ...prev,
      jobs: prev.jobs.map((j) => (j.id === jobId ? { ...j, status } : j)),
      employerVacancies: prev.employerVacancies.map((v) =>
        v.id === jobId ? { ...v, approvalStatus: status } : v
      ),
    }));
  };

  const submitEnquiry = ({
    fullName,
    email,
    type,
    message,
  }: {
    fullName: string;
    email: string;
    type: string;
    message: string;
  }) => {
    setState((prev) => ({
      ...prev,
      enquiries: [
        {
          id: `ENQ-${Date.now()}`,
          title: `${fullName} (${email})`,
          detail: `${type}: ${message}`,
          badge: 'New Lead',
          variant: 'secondary-container',
        },
        ...prev.enquiries,
      ],
    }));
  };

  const subscribeNewsletter = (email: string) => {
    setState((prev) => ({
      ...prev,
      newsletterEmails: prev.newsletterEmails.includes(email)
        ? prev.newsletterEmails
        : [email, ...prev.newsletterEmails],
    }));
  };

  const updateCmsSettings = (partial: Partial<CmsSettings>) => {
    setState((prev) => ({
      ...prev,
      cms: { ...prev.cms, ...partial },
    }));
  };

  const setHomeCategoryFilter = (cat: string) => {
    setState((prev) => ({ ...prev, homeCategoryFilter: cat }));
  };

  return (
    <PortalContext.Provider
      value={{
        ...state,
        toggleSaveJob,
        submitJobApplication,
        updateCandidateProfile,
        updateCandidateCv,
        markAllNotificationsRead,
        toggleApplicantShortlist,
        publishEmployerVacancy,
        registerEmployer,
        setJobApprovalStatus,
        submitEnquiry,
        subscribeNewsletter,
        updateCmsSettings,
        setHomeCategoryFilter,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
};

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error('usePortal must be used inside PortalProvider');
  }
  return ctx;
}

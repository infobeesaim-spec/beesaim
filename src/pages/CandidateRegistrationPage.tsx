import React, { useMemo, useState } from 'react';
import { CorporateFooter, CorporateHeader } from '../components/CorporateShell';
import { usePortal } from '../context/PortalContext';
import { AppLink } from '../context/RouterContext';
import { EducationItem, ExperienceItem, INDUSTRIES } from '../data/seedData';

export const CandidateRegistrationPage: React.FC = () => {
  const { candidate, updateCandidateProfile } = usePortal();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [completed, setCompleted] = useState(false);

  const [name, setName] = useState(candidate.name || '');
  const [email, setEmail] = useState(candidate.email || '');
  const [phone, setPhone] = useState(candidate.phone || '');
  const [password, setPassword] = useState('');
  const [location, setLocation] = useState(candidate.location || '');
  const [industry, setIndustry] = useState(candidate.industry || 'Healthcare and Nursing');
  const [market, setMarket] = useState(candidate.market || 'India & International');
  const [noticePeriod, setNoticePeriod] = useState(candidate.noticePeriod || 'Immediate / Serving Notice');

  const [cvFileName, setCvFileName] = useState('');
  const [cvFileSizeKb, setCvFileSizeKb] = useState(0);
  const [headline, setHeadline] = useState(candidate.headline || '');
  const [summary, setSummary] = useState(candidate.summary || '');

  const [education, setEducation] = useState<EducationItem[]>(
    candidate.education.length
      ? candidate.education
      : [{ degree: '', institution: '', year: '' }]
  );
  const [experience, setExperience] = useState<ExperienceItem[]>(
    candidate.experience.length
      ? candidate.experience
      : [{ title: '', company: '', duration: '' }]
  );

  const [skills, setSkills] = useState<string[]>(['Communication', 'Team Leadership']);
  const [skillInput, setSkillInput] = useState('');
  const [certifications, setCertifications] = useState(candidate.certifications || '');
  const [consent, setConsent] = useState(true);

  const completeness = useMemo(() => {
    if (completed) return 100;
    let score = 20 + (step - 1) * 15;
    if (name.trim()) score += 10;
    if (email.trim()) score += 10;
    if (phone.trim()) score += 10;
    if (cvFileName) score += 15;
    if (skills.length >= 2) score += 10;
    return Math.min(100, score);
  }, [completed, step, name, email, phone, cvFileName, skills]);

  const handleCvSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCvFileName(file.name);
    setCvFileSizeKb(Math.max(1, Math.round(file.size / 1024)));
  };

  const addSkill = () => {
    const val = skillInput.trim();
    if (!val || skills.includes(val)) return;
    setSkills((prev) => [...prev, val]);
    setSkillInput('');
  };

  const removeSkill = (idx: number) => {
    setSkills((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateCandidateProfile({
      name: name.trim() || 'Candidate',
      email: email.trim() || candidate.email,
      phone: phone.trim() || candidate.phone,
      location: location.trim() || 'India',
      industry,
      market,
      noticePeriod,
      headline: headline.trim() || `${industry} Specialist`,
      summary: summary.trim() || candidate.summary,
      cvFileName: cvFileName || candidate.cvFileName,
      cvFileSize: cvFileSizeKb ? `${cvFileSizeKb} KB` : candidate.cvFileSize,
      skills,
      certifications,
      education,
      experience,
      completeness: 100,
      signedIn: true,
    });
    setCompleted(true);
  };

  const stepMeta = [
    { num: 1 as const, title: 'Account & Preferences', sub: 'Contact info, industry & market' },
    { num: 2 as const, title: 'CV Upload & Summary', sub: 'PDF or DOC resume & headline' },
    { num: 3 as const, title: 'Education & Experience', sub: 'Degrees & career history' },
    { num: 4 as const, title: 'Skills & Certifications', sub: 'Core competencies & consent' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <CorporateHeader
        rightSlot={
          <>
            <span className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md whitespace-nowrap">
              Candidate Registration
            </span>
            <AppLink
              to="/employer-registration"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-state-change shadow-sm whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">Hire Talent</span>
            </AppLink>
          </>
        }
      />

      {/* Page Banner */}
      <section className="bg-light-primary-container text-light-on-primary py-gutter-xl border-b border-light-primary">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary mb-1">
              Candidate Registration &amp; Profile Setup
            </h1>
            <p className="font-body text-body-md text-light-on-primary-container max-w-2xl">
              Create your verified Bees Aim career profile to apply for domestic Indian and international openings in one click.
            </p>
          </div>

          <div className="bg-light-primary rounded-md border border-light-on-primary-container/20 px-gutter-md py-gutter-sm shrink-0">
            <div className="flex items-center justify-between gap-gutter-md mb-1.5">
              <span className="font-label text-label-md text-light-on-primary-container">Profile Completeness</span>
              <span className="font-mono text-mono-md text-light-on-primary tabular-nums">{completeness}%</span>
            </div>
            <div className="w-48 h-2 rounded-full bg-light-on-primary-container/20 overflow-hidden">
              <div
                className="h-full bg-light-secondary transition-all duration-surface-enter"
                style={{ width: `${completeness}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1 py-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Stepper & Assurance Sidebar */}
          <aside className="lg:col-span-4 flex flex-col gap-gutter-lg">
            <nav
              aria-label="Profile Setup Steps"
              className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md shadow-sm flex flex-col gap-gutter-xs"
            >
              {stepMeta.map((s) => {
                const isActive = step === s.num && !completed;
                return (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => {
                      setCompleted(false);
                      setStep(s.num);
                    }}
                    className={`w-full text-left px-3.5 py-3 rounded-DEFAULT flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary ${
                      isActive
                        ? 'bg-light-surface-container-low text-light-primary border border-light-secondary'
                        : 'text-light-on-surface hover:bg-light-surface-container-low border border-transparent'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full font-mono text-mono-sm flex items-center justify-center shrink-0 ${
                        isActive
                          ? 'bg-light-secondary text-light-on-secondary'
                          : 'bg-light-surface-variant text-light-on-surface-variant'
                      }`}
                    >
                      {s.num}
                    </span>
                    <div>
                      <p className="font-title text-title-sm text-light-primary">{s.title}</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">{s.sub}</p>
                    </div>
                  </button>
                );
              })}
            </nav>

            <div className="bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-2 text-light-secondary">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  lock
                </span>
                <h2 className="font-title text-title-sm text-light-primary">Candidate Data Privacy</h2>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Your CV and contact details are shared only with verified employers you apply to or approve. Zero placement fees for candidates.
              </p>
            </div>
          </aside>

          {/* Right Multi-Step Form */}
          <section className="lg:col-span-8 bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg lg:p-gutter-xl shadow-sm">
            <form onSubmit={handleFinalSubmit}>
              {/* STEP 1 */}
              {!completed && step === 1 && (
                <div className="flex flex-col gap-gutter-lg">
                  <div className="border-b border-light-outline-variant pb-4">
                    <h2 className="font-headline text-headline-md text-light-primary">
                      Step 1: Account &amp; Career Preferences
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Set up your login credentials and preferred recruitment market.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface">Full Name *</span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Priya Sharma"
                        className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface">Email Address *</span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="priya.sharma@example.com"
                        className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface">Mobile / WhatsApp Number *</span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface">Create Password *</span>
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Minimum 8 characters"
                        className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface">Current City &amp; Country</span>
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g. Bengaluru, India"
                        className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                      />
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface">Primary Recruitment Industry</span>
                      <select
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                      >
                        {INDUSTRIES.map((i) => (
                          <option key={i.name} value={i.name}>
                            {i.name}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface">Preferred Job Market</span>
                      <select
                        value={market}
                        onChange={(e) => setMarket(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                      >
                        <option>India &amp; International</option>
                        <option>India Domestic Only</option>
                        <option>Overseas (GCC / Europe / APAC)</option>
                      </select>
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-md text-light-on-surface">Notice Period</span>
                      <select
                        value={noticePeriod}
                        onChange={(e) => setNoticePeriod(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                      >
                        <option>Immediate / Serving Notice</option>
                        <option>15 Days</option>
                        <option>30 Days</option>
                        <option>60–90 Days</option>
                      </select>
                    </label>
                  </div>

                  <div className="pt-4 border-t border-light-outline-variant flex justify-end">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                    >
                      <span>Continue to CV Upload</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {!completed && step === 2 && (
                <div className="flex flex-col gap-gutter-lg">
                  <div className="border-b border-light-outline-variant pb-4">
                    <h2 className="font-headline text-headline-md text-light-primary">
                      Step 2: Upload CV (PDF or DOC)
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Attach your latest resume so our consultants and employers can review your credentials.
                    </p>
                  </div>

                  <label className="flex flex-col items-center justify-center gap-3 p-gutter-xl rounded-md border-2 border-dashed border-light-outline-variant bg-light-surface hover:border-light-secondary cursor-pointer transition-colors duration-state-change">
                    <span className="w-12 h-12 rounded-full bg-light-surface-container-low text-light-secondary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                        upload_file
                      </span>
                    </span>
                    <div className="text-center">
                      <p className="font-title text-title-sm text-light-primary">Click to upload your CV</p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Accepted formats: PDF, DOC, DOCX (Max 5 MB)
                      </p>
                    </div>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleCvSelect}
                      className="sr-only"
                    />
                  </label>

                  {cvFileName && (
                    <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-DEFAULT bg-light-secondary-container text-light-on-secondary-container">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                          description
                        </span>
                        <span className="font-label text-label-lg">
                          {cvFileName} ({cvFileSizeKb} KB)
                        </span>
                      </div>
                      <span className="font-label text-label-sm">Ready</span>
                    </div>
                  )}

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface">Professional Headline</span>
                    <input
                      type="text"
                      value={headline}
                      onChange={(e) => setHeadline(e.target.value)}
                      placeholder="e.g. B.Sc. Nurse with 5 years ICU & Emergency experience"
                      className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface">Career Summary</span>
                    <textarea
                      rows={3}
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      placeholder="Highlight your core domain strengths, languages spoken, and target roles..."
                      className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                    />
                  </label>

                  <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-4 py-2.5 rounded-DEFAULT border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg"
                    >
                      <span>Continue to Education &amp; Experience</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {!completed && step === 3 && (
                <div className="flex flex-col gap-gutter-lg">
                  <div className="border-b border-light-outline-variant pb-4">
                    <h2 className="font-headline text-headline-md text-light-primary">
                      Step 3: Education &amp; Work Experience
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Add your academic qualifications and previous employers.
                    </p>
                  </div>

                  {/* Educational Qualifications */}
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between">
                      <h3 className="font-title text-title-md text-light-primary">Educational Qualifications</h3>
                      <button
                        type="button"
                        onClick={() =>
                          setEducation((prev) => [...prev, { degree: '', institution: '', year: '' }])
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-DEFAULT text-light-secondary hover:bg-light-surface-container-low font-label text-label-md"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          add
                        </span>
                        <span>Add Qualification</span>
                      </button>
                    </div>
                    <div className="flex flex-col gap-gutter-sm">
                      {education.map((edu, idx) => (
                        <div
                          key={idx}
                          className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm p-gutter-md rounded-DEFAULT bg-light-surface border border-light-outline-variant"
                        >
                          <input
                            type="text"
                            value={edu.degree}
                            onChange={(e) =>
                              setEducation((prev) =>
                                prev.map((row, i) => (i === idx ? { ...row, degree: e.target.value } : row))
                              )
                            }
                            placeholder="Degree (e.g. B.Tech / B.Sc. Nursing)"
                            className="px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                          />
                          <input
                            type="text"
                            value={edu.institution}
                            onChange={(e) =>
                              setEducation((prev) =>
                                prev.map((row, i) => (i === idx ? { ...row, institution: e.target.value } : row))
                              )
                            }
                            placeholder="University / Institution"
                            className="px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                          />
                          <input
                            type="text"
                            value={edu.year}
                            onChange={(e) =>
                              setEducation((prev) =>
                                prev.map((row, i) => (i === idx ? { ...row, year: e.target.value } : row))
                              )
                            }
                            placeholder="Graduation Year (e.g. 2021)"
                            className="px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Work Experience */}
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between">
                      <h3 className="font-title text-title-md text-light-primary">Work Experience</h3>
                      <button
                        type="button"
                        onClick={() =>
                          setExperience((prev) => [...prev, { title: '', company: '', duration: '' }])
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-DEFAULT text-light-secondary hover:bg-light-surface-container-low font-label text-label-md"
                      >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          add
                        </span>
                        <span>Add Experience</span>
                      </button>
                    </div>
                    <div className="flex flex-col gap-gutter-sm">
                      {experience.map((exp, idx) => (
                        <div
                          key={idx}
                          className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm p-gutter-md rounded-DEFAULT bg-light-surface border border-light-outline-variant"
                        >
                          <input
                            type="text"
                            value={exp.title}
                            onChange={(e) =>
                              setExperience((prev) =>
                                prev.map((row, i) => (i === idx ? { ...row, title: e.target.value } : row))
                              )
                            }
                            placeholder="Job Title"
                            className="px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                          />
                          <input
                            type="text"
                            value={exp.company}
                            onChange={(e) =>
                              setExperience((prev) =>
                                prev.map((row, i) => (i === idx ? { ...row, company: e.target.value } : row))
                              )
                            }
                            placeholder="Company / Hospital"
                            className="px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                          />
                          <input
                            type="text"
                            value={exp.duration}
                            onChange={(e) =>
                              setExperience((prev) =>
                                prev.map((row, i) => (i === idx ? { ...row, duration: e.target.value } : row))
                              )
                            }
                            placeholder="Duration (e.g. 2022–Present)"
                            className="px-3 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-4 py-2.5 rounded-DEFAULT border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg"
                    >
                      <span>Continue to Skills &amp; Certifications</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4 */}
              {!completed && step === 4 && (
                <div className="flex flex-col gap-gutter-lg">
                  <div className="border-b border-light-outline-variant pb-4">
                    <h2 className="font-headline text-headline-md text-light-primary">
                      Step 4: Skills, Certifications &amp; Consent
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Add key skills and professional licenses to match with top employers.
                    </p>
                  </div>

                  <div className="flex flex-col gap-gutter-sm">
                    <span className="font-label text-label-md text-light-on-surface">Key Skills</span>
                    <div className="flex gap-gutter-sm">
                      <input
                        type="text"
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            addSkill();
                          }
                        }}
                        placeholder="Type a skill (e.g. ICU Care, React, AutoCAD)"
                        className="flex-1 px-3.5 py-2 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                      />
                      <button
                        type="button"
                        onClick={addSkill}
                        className="px-4 py-2 rounded-DEFAULT border border-light-secondary text-light-secondary hover:bg-light-surface-container-low font-label text-label-lg whitespace-nowrap"
                      >
                        Add Skill
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {skills.map((s, idx) => (
                        <span
                          key={s}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md"
                        >
                          <span>{s}</span>
                          <button
                            type="button"
                            onClick={() => removeSkill(idx)}
                            aria-label={`Remove ${s}`}
                            className="hover:text-light-primary inline-flex items-center"
                          >
                            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                              close
                            </span>
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface">Licenses &amp; Certifications</span>
                    <input
                      type="text"
                      value={certifications}
                      onChange={(e) => setCertifications(e.target.value)}
                      placeholder="e.g. DHA / MOH License, AWS Solutions Architect, PMP, NEBOSH"
                      className="w-full px-3.5 py-2.5 rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md text-light-on-surface focus:border-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                    />
                  </label>

                  <label className="flex items-start gap-3 p-gutter-md rounded-DEFAULT bg-light-surface border border-light-outline-variant cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 rounded-sm border-light-outline-variant text-light-secondary focus:ring-light-secondary"
                    />
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      I agree to the Bees Aim Privacy Policy and authorize verified recruiters and employers to contact me regarding matching vacancies.
                    </span>
                  </label>

                  <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="px-4 py-2.5 rounded-DEFAULT border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg shadow-sm"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        check_circle
                      </span>
                      <span>Complete Registration</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Final Success State */}
              {completed && (
                <div className="py-gutter-xl text-center flex flex-col items-center gap-gutter-md">
                  <span className="w-14 h-14 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-[30px]" aria-hidden="true">
                      verified
                    </span>
                  </span>
                  <h2 className="font-headline text-headline-md text-light-primary">Candidate Profile Created!</h2>
                  <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                    Welcome, {name || 'Candidate'}. Your profile for {industry} is active and ready for one-click job applications.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-2">
                    <AppLink
                      to="/find-jobs"
                      className="px-5 py-2.5 rounded-DEFAULT bg-light-secondary text-light-on-secondary hover:bg-brand-forest font-label text-label-lg"
                    >
                      Browse &amp; Apply for Jobs
                    </AppLink>
                    <AppLink
                      to="/candidate-dashboard"
                      className="px-4 py-2.5 rounded-DEFAULT bg-light-primary-container text-light-on-primary hover:bg-light-primary font-label text-label-lg"
                    >
                      Open Candidate Dashboard
                    </AppLink>
                    <button
                      type="button"
                      onClick={() => {
                        setCompleted(false);
                        setStep(1);
                      }}
                      className="px-4 py-2.5 rounded-DEFAULT border border-light-outline-variant font-label text-label-lg text-light-primary hover:bg-light-surface-container-low"
                    >
                      Edit Profile
                    </button>
                  </div>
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

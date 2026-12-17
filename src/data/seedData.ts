export interface IndustryItem {
  name: string;
  icon: string;
  count: string;
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  companySubtitle?: string;
  companyIcon?: string;
  location: string;
  category: string;
  salaryLabel: string;
  salaryBand: 'under10' | '10to18' | 'over18' | 'intl';
  salaryRank: number;
  expLabel: string;
  expBand: '0-2' | '3-5' | '6+';
  type: 'Full-time' | 'Contract' | 'Overseas';
  qual: 'Nursing' | 'Engineering' | 'Finance' | 'Graduate';
  qualLabel: string;
  featured: boolean;
  postedOrder: number;
  postedText: string;
  openings: string;
  applyBefore: string;
  desc: string;
  overview: string;
  responsibilities: string[];
  requirements: string[];
  skills: string[];
  benefits: { icon: string; text: string }[];
  employerAbout: string;
  status: 'Published' | 'Pending' | 'Rejected';
}

export interface CandidateApplication {
  ref: string;
  jobId: string;
  role: string;
  employer: string;
  location: string;
  date: string;
  status: 'Interview Scheduled' | 'Shortlisted' | 'Under Review';
}

export interface CandidateNotification {
  id: string;
  text: string;
  time: string;
  unread: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

export interface ExperienceItem {
  title: string;
  company: string;
  duration: string;
}

export interface CandidateProfile {
  name: string;
  email: string;
  phone: string;
  location: string;
  industry: string;
  market: string;
  noticePeriod: string;
  headline: string;
  summary: string;
  cvFileName: string;
  cvFileSize: string;
  skills: string[];
  certifications: string;
  education: EducationItem[];
  experience: ExperienceItem[];
  completeness: number;
  signedIn: boolean;
}

export interface EmployerApplicant {
  id: string;
  name: string;
  role: string;
  exp: string;
  status: 'Shortlisted' | 'Under Review';
  cv: string;
}

export interface EmployerVacancy {
  id: string;
  title: string;
  category: string;
  location: string;
  salary: string;
  type: 'Full-time' | 'Contract' | 'Overseas';
  apps: number;
  approvalStatus: 'Published' | 'Pending' | 'Rejected';
}

export interface EmployerProfile {
  companyName: string;
  industry: string;
  location: string;
  size: string;
  hrName: string;
  email: string;
  phone: string;
  signedIn: boolean;
}

export interface ResumeRecord {
  name: string;
  industry: string;
  location: string;
  file: string;
  skills: string;
}

export interface EnquiryRecord {
  id: string;
  title: string;
  detail: string;
  badge: string;
  variant: 'secondary-container' | 'secondary';
}

export interface CmsSettings {
  showOverseasBanner: boolean;
  enableWhatsappWidget: boolean;
}

export const STITCH_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrCPRqIgs7fjp54AT1UK7Uhn27RZV01bRV047y-tTXpbo1RUx1SA1XNZzcrdzkqLpk1Fkqxo3Iljmkaq2Qe8OW_Mg02RxW3oOCVPpvtyjyaAjc8xRbP6r_goPn1K9RaQmudk-t52iy49UcEzu8JMUxfNFLHE32Oe6Mduuc05ETCwtb1wbdFoz2HBbYxWYn5P7SsAnyjVFgMFvgqTDIStKp1lWPYwgctd-RpRpaO1Dz9lovTmX7xV9Y0o28M',
  hero: 'https://lh3.googleusercontent.com/aida/ALJJyrDiWNZDYfbgnLKei1GLP5YHsvO6Gz6VnBPy1MzKf3e-RsAFqbUUl3txsTnHIEuImrUdRLYMvP_luAubx3j8Jk3HRgWg0IkhBrMj88DxLIf6waDBzRLHnjiAYJnJZo8U5AvhYJPIUwIT1igT8SYOU1nv_iLOysyNsD95NPFJAGLQT-ET720IHQfE2u_WIKermXyHxaG90JtT9KAsFDT9-xK4L_Zg_ntI1CBwrdU4VjlUfVmdOVasYlvxjlPc',
  services: 'https://lh3.googleusercontent.com/aida/ALJJyrCKNoNV8nzuu2R67SZ2O4Uv7SqOkI3lb4sf0tmNs8mB2F-iKCXul2Abv2dRPADzafvFdHG8TwbG-lbdYegHn-igLNoOLEPtN3tXtzwhDsCJhZg6bEvM3rancyiqw8DGoZIcxbalq-Q51x89KJpY6TnL-cZl8HVqWjQ6wbZ545dhxCDucZ_MNV7N6vjVtd5QqMTh4_P6k1VL5aNF8HgnhCVAwRgmxDgCjV-_Xp82deBhYVX8yChWXANKPNwhMdD-5A',
};

export const INDUSTRIES: IndustryItem[] = [
  { name: 'Healthcare and Nursing', icon: 'medical_services', count: '85+ roles' },
  { name: 'IT and Software', icon: 'terminal', count: '140+ roles' },
  { name: 'Construction and Engineering', icon: 'engineering', count: '64+ roles' },
  { name: 'Administration', icon: 'assignment_ind', count: '42+ roles' },
  { name: 'Education', icon: 'school', count: '38+ roles' },
  { name: 'Hospitality', icon: 'hotel', count: '52+ roles' },
  { name: 'Manufacturing', icon: 'precision_manufacturing', count: '70+ roles' },
  { name: 'Sales and Marketing', icon: 'campaign', count: '95+ roles' },
  { name: 'Finance and Accounting', icon: 'account_balance', count: '48+ roles' },
  { name: 'Overseas Recruitment', icon: 'public', count: '110+ roles' },
];

export const INITIAL_JOBS: JobListing[] = [
  {
    id: 'BA-2026-101',
    title: 'Senior Registered Nurse — ICU & Critical Care',
    company: 'MedCare Multispeciality Hospital',
    companySubtitle: '400-Bed NABH Hospital • Kochi',
    companyIcon: 'local_hospital',
    location: 'Kochi, Kerala, India (On-site)',
    category: 'Healthcare and Nursing',
    salaryLabel: '₹6.5–9.5 LPA',
    salaryBand: 'under10',
    salaryRank: 9,
    expLabel: '3–6 yrs exp',
    expBand: '3-5',
    type: 'Full-time',
    qual: 'Nursing',
    qualLabel: 'B.Sc. / GNM Nursing',
    featured: true,
    postedOrder: 1,
    postedText: '2 days ago',
    openings: '4 Vacancies',
    applyBefore: '31 Dec 2026',
    desc: 'Lead critical-care patient monitoring, ventilator management, and shift coordination in a 400-bed NABH-accredited facility. B.Sc. Nursing with active state registration required.',
    overview: 'MedCare Multispeciality Hospital is seeking experienced Senior Registered Nurses for its 40-bed Medical & Surgical Intensive Care Unit in Kochi. You will collaborate with intensivists and multidisciplinary teams to deliver high-acuity patient care in a NABH-accredited clinical environment.',
    responsibilities: [
      'Manage continuous hemodynamic monitoring, ventilator care, and central-line protocols for critical-care patients.',
      'Coordinate shift handovers, medication administration, and infection-control audits per NABH standards.',
      'Mentor junior ICU nursing staff and support family counseling during high-acuity care transitions.',
      'Maintain accurate electronic health record (EHR) charting and emergency code-blue readiness.',
    ],
    requirements: [
      'B.Sc. Nursing or Post-Basic B.Sc. Nursing / GNM with active State Nursing Council registration.',
      'Minimum 3 years of tertiary-hospital ICU or Cardiac Care Unit experience.',
      'Valid BLS and ACLS certification (preferred or renewable upon onboarding).',
    ],
    skills: ['ICU & Critical Care', 'Ventilator Management', 'BLS / ACLS', 'NABH Protocols'],
    benefits: [
      { icon: 'home_work', text: 'Relocation & accommodation allowance' },
      { icon: 'health_and_safety', text: 'Comprehensive family health insurance' },
    ],
    employerAbout: 'Verified Bees Aim healthcare partner hiring across ICU, Emergency, OT, and Allied Health departments.',
    status: 'Published',
  },
  {
    id: 'BA-2026-102',
    title: 'Senior Full-Stack Engineer',
    company: 'Apex FinTech Solutions',
    companySubtitle: 'Enterprise Payments Platform • Bengaluru',
    companyIcon: 'terminal',
    location: 'Bengaluru, India',
    category: 'IT and Software',
    salaryLabel: '₹18–26 LPA',
    salaryBand: 'over18',
    salaryRank: 26,
    expLabel: '4–7 yrs exp',
    expBand: '3-5',
    type: 'Full-time',
    qual: 'Engineering',
    qualLabel: 'B.Tech / B.E. / MCA',
    featured: true,
    postedOrder: 2,
    postedText: '3 days ago',
    openings: '3 Vacancies',
    applyBefore: '15 Jan 2027',
    desc: 'Build scalable payment APIs and enterprise dashboards using TypeScript, React, and PostgreSQL. Hybrid schedule with comprehensive health coverage.',
    overview: 'Apex FinTech Solutions is expanding its core ledger and merchant analytics squad in Bengaluru. You will design resilient APIs, low-latency React interfaces, and automated reconciliation pipelines serving enterprise treasury teams.',
    responsibilities: [
      'Architect full-stack web features in TypeScript, React, and Node.js with strict reliability SLAs.',
      'Design PostgreSQL schemas, optimize slow analytical queries, and enforce API security standards.',
      'Partner with product and risk teams to ship settlement workflows and audit dashboards.',
    ],
    requirements: [
      'B.Tech / B.E. in Computer Science or equivalent practical engineering track record.',
      '4+ years building production React + TypeScript applications and REST/GraphQL backends.',
      'Experience with relational databases, automated testing, and cloud CI/CD pipelines.',
    ],
    skills: ['TypeScript', 'React', 'PostgreSQL', 'Node.js'],
    benefits: [
      { icon: 'laptop_mac', text: 'Hybrid work & home-office stipend' },
      { icon: 'health_and_safety', text: 'Medical cover + annual learning budget' },
    ],
    employerAbout: 'Verified Bees Aim technology partner scaling payments infrastructure across India and Southeast Asia.',
    status: 'Published',
  },
  {
    id: 'BA-2026-103',
    title: 'MEP Project Engineer (GCC)',
    company: 'Al-Noor Engineering Group',
    companySubtitle: 'Tier-1 Commercial Contracting • Dubai, UAE',
    companyIcon: 'engineering',
    location: 'Dubai, UAE',
    category: 'Overseas Recruitment',
    salaryLabel: 'AED 12,000/mo',
    salaryBand: 'intl',
    salaryRank: 32,
    expLabel: '5–8 yrs exp',
    expBand: '6+',
    type: 'Overseas',
    qual: 'Engineering',
    qualLabel: 'B.E. / B.Tech Mechanical or Electrical',
    featured: true,
    postedOrder: 3,
    postedText: '4 days ago',
    openings: '6 Vacancies',
    applyBefore: '20 Jan 2027',
    desc: 'Oversee HVAC, electrical, and plumbing execution for commercial towers in Dubai. Tax-free salary, annual return flights, and family visa sponsorship included.',
    overview: 'Al-Noor Engineering Group is mobilizing experienced MEP Project Engineers for flagship commercial tower developments in Dubai. Bees Aim handles technical screening, attestation guidance, and mobilization logistics.',
    responsibilities: [
      'Supervise MEP site installation, HVAC ducting, chilled water piping, and LV switchgear commissioning.',
      'Coordinate shop drawings, authority inspections (DEWA / DM), and subcontractor progress schedules.',
      'Ensure full HSE compliance and QA/QC documentation prior to handover.',
    ],
    requirements: [
      'Bachelor’s degree in Mechanical or Electrical Engineering.',
      '5+ years of high-rise commercial or hospitality MEP execution experience (GCC experience preferred).',
      'Strong command of AutoCAD, Revit MEP coordination, and ASHRAE/BS standards.',
    ],
    skills: ['HVAC Systems', 'DEWA Standards', 'AutoCAD / Revit', 'QA/QC Inspection'],
    benefits: [
      { icon: 'flight_takeoff', text: 'Employment visa & annual return flights' },
      { icon: 'home_work', text: 'Tax-free package + housing allowance' },
    ],
    employerAbout: 'Verified GCC construction group partnering exclusively with Bees Aim for Indian engineering mobilization.',
    status: 'Published',
  },
  {
    id: 'BA-2026-104',
    title: 'Plant Quality Assurance Manager',
    company: 'Bharat Precision Forge',
    companySubtitle: 'IATF 16949 Automotive Supplier • Pune',
    companyIcon: 'precision_manufacturing',
    location: 'Pune, Maharashtra',
    category: 'Manufacturing',
    salaryLabel: '₹12–16 LPA',
    salaryBand: '10to18',
    salaryRank: 16,
    expLabel: '6–10 yrs exp',
    expBand: '6+',
    type: 'Full-time',
    qual: 'Engineering',
    qualLabel: 'B.E. Mechanical / Metallurgy',
    featured: false,
    postedOrder: 4,
    postedText: '5 days ago',
    openings: '2 Vacancies',
    applyBefore: '10 Jan 2027',
    desc: 'Drive ISO 9001 & IATF 16949 compliance, supplier audits, and zero-defect production workflows across automotive component lines.',
    overview: 'Lead plant-wide quality assurance, metrology lab operations, and OEM customer audit readiness at Bharat Precision Forge’s Chakan manufacturing facility in Pune.',
    responsibilities: [
      'Lead IATF 16949 and ISO 9001 surveillance audits, PPAP submissions, and 8D root-cause closures.',
      'Manage incoming inspection, CMM calibration, and statistical process control across forging cells.',
      'Coach quality engineers and reduce internal scrap and customer PPM defects.',
    ],
    requirements: [
      'B.E. / B.Tech in Mechanical or Production Engineering.',
      '6+ years leading QA/QC in precision forging, machining, or Tier-1 automotive manufacturing.',
      'Certified IATF 16949 internal auditor with Six Sigma Green/Black Belt preferred.',
    ],
    skills: ['IATF 16949', 'PPAP / APQP', 'Six Sigma', 'Supplier Audits'],
    benefits: [
      { icon: 'directions_car', text: 'Transport & subsidized canteen facility' },
      { icon: 'health_and_safety', text: 'Group medical & term insurance' },
    ],
    employerAbout: 'Export-oriented precision automotive forging manufacturer supplying domestic and European OEMs.',
    status: 'Published',
  },
  {
    id: 'BA-2026-105',
    title: 'Chartered Accountant — Corporate Tax',
    company: 'Veritas Advisory Partners',
    companySubtitle: 'Tax & Regulatory Practice • Mumbai',
    companyIcon: 'account_balance',
    location: 'Mumbai, India',
    category: 'Finance and Accounting',
    salaryLabel: '₹14–20 LPA',
    salaryBand: '10to18',
    salaryRank: 20,
    expLabel: '3–5 yrs exp',
    expBand: '3-5',
    type: 'Full-time',
    qual: 'Finance',
    qualLabel: 'Chartered Accountant (ICAI)',
    featured: false,
    postedOrder: 5,
    postedText: '6 days ago',
    openings: '2 Vacancies',
    applyBefore: '05 Jan 2027',
    desc: 'Manage GST compliance, statutory audits, and cross-border tax structuring for mid-market enterprise clients.',
    overview: 'Join Veritas Advisory Partners in Lower Parel, Mumbai to advise mid-market corporates and India-GCC subsidiaries on direct tax compliance, transfer pricing, and GST assessments.',
    responsibilities: [
      'Prepare corporate income tax filings, deferred tax computations, and transfer pricing documentation.',
      'Represent clients in GST scrutiny proceedings and manage statutory tax audit schedules.',
      'Deliver concise tax structuring memos for cross-border group entities.',
    ],
    requirements: [
      'Qualified Chartered Accountant (CA) with active ICAI membership.',
      '3–5 years of post-qualification experience in corporate tax or Big-4/mid-tier advisory.',
      'Strong working knowledge of Income Tax Act, GST provisions, and SAP/Tally.',
    ],
    skills: ['Corporate Tax', 'GST Compliance', 'Transfer Pricing', 'Statutory Audit'],
    benefits: [
      { icon: 'payments', text: 'Performance bonus & ICAI fee reimbursement' },
      { icon: 'health_and_safety', text: 'Comprehensive health coverage' },
    ],
    employerAbout: 'Boutique chartered accountancy and corporate advisory firm serving 120+ domestic and international clients.',
    status: 'Published',
  },
  {
    id: 'BA-2026-106',
    title: 'Hospitality Operations Supervisor',
    company: 'Royal Palm Resorts',
    companySubtitle: 'Luxury Beachfront & GCC Resorts • Goa / Doha',
    companyIcon: 'hotel',
    location: 'Goa / Doha',
    category: 'Hospitality',
    salaryLabel: '₹7–10 LPA',
    salaryBand: 'under10',
    salaryRank: 10,
    expLabel: '2–5 yrs exp',
    expBand: '0-2',
    type: 'Contract',
    qual: 'Graduate',
    qualLabel: 'BHM / Hospitality Degree',
    featured: false,
    postedOrder: 6,
    postedText: '1 week ago',
    openings: '5 Vacancies',
    applyBefore: '12 Jan 2027',
    desc: 'Coordinate front-office guest experience, VIP check-ins, and F&B service standards for luxury resort properties.',
    overview: 'Royal Palm Resorts is hiring Hospitality Operations Supervisors for seasonal Goa deployment with fast-track transfer opportunities to sister luxury properties in Doha, Qatar.',
    responsibilities: [
      'Supervise front-office reception, concierge escalations, and VIP arrival protocols.',
      'Coordinate housekeeping turnaround and banquet/F&B service readiness.',
      'Monitor guest satisfaction scores and conduct daily shift briefings.',
    ],
    requirements: [
      'Degree or Diploma in Hotel Management (BHM / IHM preferred).',
      '2–5 years in 4-star or 5-star resort guest relations or front-office supervision.',
      'Fluency in English and Hindi; Arabic or European languages a plus.',
    ],
    skills: ['Guest Relations', 'Front Office PMS', 'F&B Operations', 'VIP Protocol'],
    benefits: [
      { icon: 'home_work', text: 'Staff accommodation & duty meals' },
      { icon: 'flight_takeoff', text: 'Doha rotation transfer pathway' },
    ],
    employerAbout: 'Award-winning hospitality group operating luxury coastal resorts in India and the Arabian Gulf.',
    status: 'Published',
  },
  {
    id: 'BA-2026-107',
    title: 'Regional B2B Sales Manager',
    company: 'CrestMed Devices India',
    companySubtitle: 'Diagnostic & ICU Equipment • Hyderabad',
    companyIcon: 'campaign',
    location: 'Hyderabad, India',
    category: 'Sales and Marketing',
    salaryLabel: '₹11–15 LPA',
    salaryBand: '10to18',
    salaryRank: 15,
    expLabel: '3–6 yrs exp',
    expBand: '3-5',
    type: 'Full-time',
    qual: 'Graduate',
    qualLabel: 'Any Graduate / MBA Preferred',
    featured: false,
    postedOrder: 7,
    postedText: '1 week ago',
    openings: '2 Vacancies',
    applyBefore: '18 Jan 2027',
    desc: 'Drive hospital partnerships, medical equipment tenders, and regional distributor revenue across Telangana and Andhra Pradesh.',
    overview: 'CrestMed Devices India seeks a results-driven Regional B2B Sales Manager based in Hyderabad to expand institutional adoption of critical-care monitoring equipment across multi-specialty hospital networks.',
    responsibilities: [
      'Manage enterprise sales pipelines with hospital procurement heads, biomedical leads, and clinical directors.',
      'Lead government and private hospital tender bids, product demos, and annual rate contracts.',
      'Guide 4 regional territory executives to achieve quarterly revenue quotas.',
    ],
    requirements: [
      'Graduate in Science/Biomedical/Business; MBA in Marketing preferred.',
      '3–6 years in B2B medical devices, healthcare consumables, or institutional sales.',
      'Willingness to travel across Telangana & AP with strong negotiation skills.',
    ],
    skills: ['Institutional Sales', 'Hospital Tenders', 'Account Management', 'Medical Devices'],
    benefits: [
      { icon: 'payments', text: 'Uncapped quarterly sales incentives' },
      { icon: 'directions_car', text: 'Travel allowance & medical insurance' },
    ],
    employerAbout: 'Leading diagnostic and ICU medical device supplier across South and West India.',
    status: 'Published',
  },
  // Pending jobs in Admin Approval Queue
  {
    id: 'BA-2026-108',
    title: 'OT Scrub Nurse',
    company: 'MedCare Hospital',
    companySubtitle: '400-Bed NABH Hospital • Kochi',
    companyIcon: 'local_hospital',
    location: 'Kochi, India',
    category: 'Healthcare and Nursing',
    salaryLabel: '₹6–8.5 LPA',
    salaryBand: 'under10',
    salaryRank: 8.5,
    expLabel: '2–5 yrs exp',
    expBand: '3-5',
    type: 'Full-time',
    qual: 'Nursing',
    qualLabel: 'B.Sc. / GNM Nursing',
    featured: false,
    postedOrder: 8,
    postedText: 'Just now',
    openings: '3 Vacancies',
    applyBefore: '30 Jan 2027',
    desc: 'Support surgical teams in modular operating theatres with sterilization compliance, instrument readiness, and perioperative patient safety.',
    overview: 'Join MedCare Hospital’s 12-suite modular Operation Theatre complex in Kochi as an experienced OT Scrub Nurse.',
    responsibilities: [
      'Prepare sterile surgical trays, suture materials, and laparoscopic equipment ahead of scheduled lists.',
      'Maintain strict WHO surgical safety checklist compliance and sponge/instrument counts.',
    ],
    requirements: [
      'B.Sc. Nursing or GNM with State Nursing Council registration.',
      'Minimum 2 years of OT Scrub experience in multi-specialty surgery.',
    ],
    skills: ['OT Scrubbing', 'Sterilization', 'Perioperative Care'],
    benefits: [
      { icon: 'home_work', text: 'Hospital hostel accommodation available' },
      { icon: 'health_and_safety', text: 'Family medical insurance' },
    ],
    employerAbout: 'Verified Bees Aim healthcare partner hiring across ICU, Emergency, OT, and Allied Health departments.',
    status: 'Pending',
  },
  {
    id: 'BA-2026-109',
    title: 'Site Civil Supervisor',
    company: 'Al-Noor Group',
    companySubtitle: 'Infrastructure Division • Abu Dhabi',
    companyIcon: 'engineering',
    location: 'Abu Dhabi, UAE',
    category: 'Overseas Recruitment',
    salaryLabel: 'AED 8,500/mo',
    salaryBand: 'intl',
    salaryRank: 24,
    expLabel: '4–7 yrs exp',
    expBand: '3-5',
    type: 'Overseas',
    qual: 'Engineering',
    qualLabel: 'Diploma / B.E. Civil',
    featured: false,
    postedOrder: 9,
    postedText: 'Today',
    openings: '8 Vacancies',
    applyBefore: '28 Jan 2027',
    desc: 'Supervise structural concrete works, rebar inspections, and civil finishing crews on commercial projects in Abu Dhabi.',
    overview: 'Al-Noor Group is recruiting Civil Site Supervisors for long-term UAE infrastructure contracts.',
    responsibilities: [
      'Coordinate daily concrete pours, formwork checks, and site safety toolbox talks.',
      'Track daily labor output and report progress against construction schedules.',
    ],
    requirements: [
      'Diploma or B.E. in Civil Engineering with 4+ years site supervision.',
      'Experience reading structural drawings and managing multi-craft teams.',
    ],
    skills: ['Civil Supervision', 'Concrete QA/QC', 'Site Safety'],
    benefits: [
      { icon: 'flight_takeoff', text: 'UAE visa, flights & accommodation provided' },
      { icon: 'health_and_safety', text: 'Comprehensive UAE health insurance' },
    ],
    employerAbout: 'Verified GCC construction group partnering with Bees Aim.',
    status: 'Pending',
  },
  {
    id: 'BA-2026-110',
    title: 'Cloud DevOps Engineer',
    company: 'Apex FinTech Solutions',
    companySubtitle: 'Cloud Infrastructure • Bengaluru',
    companyIcon: 'terminal',
    location: 'Bengaluru, India',
    category: 'IT and Software',
    salaryLabel: '₹16–22 LPA',
    salaryBand: 'over18',
    salaryRank: 22,
    expLabel: '3–6 yrs exp',
    expBand: '3-5',
    type: 'Full-time',
    qual: 'Engineering',
    qualLabel: 'B.Tech / B.E.',
    featured: false,
    postedOrder: 10,
    postedText: 'Today',
    openings: '2 Vacancies',
    applyBefore: '25 Jan 2027',
    desc: 'Manage Kubernetes clusters, Terraform IaC modules, and SOC-2 compliant CI/CD pipelines on AWS.',
    overview: 'Scale reliable, automated multi-region cloud infrastructure for Apex FinTech’s regulated financial services.',
    responsibilities: [
      'Maintain production EKS clusters, observability dashboards, and automated failover drills.',
      'Harden IAM policies, container scanning, and zero-downtime deployment pipelines.',
    ],
    requirements: [
      '3+ years in AWS DevOps, Kubernetes, and Terraform.',
      'Strong scripting in Python or Bash and CI/CD automation.',
    ],
    skills: ['AWS', 'Kubernetes', 'Terraform', 'CI/CD'],
    benefits: [
      { icon: 'laptop_mac', text: 'Hybrid work & certification sponsorship' },
      { icon: 'health_and_safety', text: 'Family medical insurance' },
    ],
    employerAbout: 'Verified Bees Aim technology partner scaling payments infrastructure across India.',
    status: 'Pending',
  },
];

export const INITIAL_APPLICATIONS: CandidateApplication[] = [
  {
    ref: 'BA-2026-101',
    jobId: 'BA-2026-101',
    role: 'Senior Registered Nurse — ICU',
    employer: 'MedCare Multispeciality Hospital',
    location: 'Kochi, India',
    date: '14 Dec 2026',
    status: 'Interview Scheduled',
  },
  {
    ref: 'BA-2026-094',
    jobId: 'BA-2026-103',
    role: 'Critical Care Charge Nurse',
    employer: 'Al-Zahra Medical Group',
    location: 'Dubai, UAE',
    date: '11 Dec 2026',
    status: 'Shortlisted',
  },
  {
    ref: 'BA-2026-088',
    jobId: 'BA-2026-101',
    role: 'Emergency Ward Nursing Lead',
    employer: 'Apex Health Network',
    location: 'Bengaluru, India',
    date: '08 Dec 2026',
    status: 'Shortlisted',
  },
  {
    ref: 'BA-2026-079',
    jobId: 'BA-2026-101',
    role: 'Clinical Nurse Educator',
    employer: 'St. Jude Care Institute',
    location: 'Chennai, India',
    date: '03 Dec 2026',
    status: 'Under Review',
  },
];

export const INITIAL_NOTIFICATIONS: CandidateNotification[] = [
  {
    id: 'N1',
    text: 'Interview scheduled with MedCare Hospital for 18 Dec at 11:00 AM IST.',
    time: '2 hours ago',
    unread: true,
  },
  {
    id: 'N2',
    text: 'Al-Zahra Medical Group shortlisted your CV for Dubai ICU placement.',
    time: '1 day ago',
    unread: true,
  },
  {
    id: 'N3',
    text: 'Your CV Priya_Sharma_ICU_CV.pdf passed automated verification.',
    time: '4 days ago',
    unread: false,
  },
];

export const INITIAL_CANDIDATE: CandidateProfile = {
  name: 'Priya Sharma',
  email: 'priya.sharma@example.com',
  phone: '+91 98765 43210',
  location: 'Kochi, Kerala, India',
  industry: 'Healthcare and Nursing',
  market: 'India & International',
  noticePeriod: '15 Days',
  headline: 'ICU Registered Nurse • Kochi',
  summary: 'B.Sc. Nursing professional with 5 years of tertiary ICU, ventilator management, and NABH critical-care coordination experience.',
  cvFileName: 'Priya_Sharma_ICU_CV.pdf',
  cvFileSize: '412 KB',
  skills: ['Communication', 'Team Leadership', 'ICU & Critical Care', 'ACLS / BLS'],
  certifications: 'Kerala Nursing Council Registration, AHA BLS & ACLS',
  education: [{ degree: 'B.Sc. Nursing', institution: 'Amrita College of Nursing, Kochi', year: '2020' }],
  experience: [{ title: 'Senior Registered Nurse — ICU', company: 'Lakeshore Multispeciality', duration: '2021–Present' }],
  completeness: 95,
  signedIn: true,
};

export const INITIAL_EMPLOYER_APPLICANTS: EmployerApplicant[] = [
  { id: 'C1', name: 'Priya Sharma', role: 'Senior Registered Nurse — ICU', exp: '5 yrs • B.Sc. Nursing', status: 'Shortlisted', cv: 'Priya_Sharma_ICU_CV.pdf' },
  { id: 'C2', name: 'Rahul Menon', role: 'Senior Registered Nurse — ICU', exp: '4 yrs • GNM + ACLS', status: 'Under Review', cv: 'Rahul_Menon_CV.pdf' },
  { id: 'C3', name: 'Sneha Thomas', role: 'Emergency Ward Coordinator', exp: '6 yrs • B.Sc. Nursing', status: 'Shortlisted', cv: 'Sneha_Thomas_CV.pdf' },
  { id: 'C4', name: 'Arjun Krishnan', role: 'Hospital Admin Executive', exp: '3 yrs • MBA Healthcare', status: 'Under Review', cv: 'Arjun_K_Resume.doc' },
];

export const INITIAL_EMPLOYER_VACANCIES: EmployerVacancy[] = [
  { id: 'BA-2026-101', title: 'Senior Registered Nurse — ICU', category: 'Healthcare and Nursing', location: 'Kochi, India', salary: '₹6.5–9.5 LPA', type: 'Full-time', apps: 18, approvalStatus: 'Published' },
  { id: 'EV-2', title: 'Emergency Ward Coordinator', category: 'Healthcare and Nursing', location: 'Kochi, India', salary: '₹7.5–10 LPA', type: 'Full-time', apps: 14, approvalStatus: 'Published' },
  { id: 'EV-3', title: 'Hospital Admin Executive', category: 'Administration', location: 'Bengaluru, India', salary: '₹5.5–7.5 LPA', type: 'Full-time', apps: 10, approvalStatus: 'Published' },
];

export const INITIAL_EMPLOYER: EmployerProfile = {
  companyName: 'MedCare Hospital',
  industry: 'Healthcare and Nursing',
  location: 'Kochi, India',
  size: '251–1,000 Employees',
  hrName: 'Dr. Arvind Nair',
  email: 'hr@medcarehospital.example',
  phone: '+91 98470 00000',
  signedIn: true,
};

export const INITIAL_RESUMES: ResumeRecord[] = [
  { name: 'Priya Sharma', industry: 'Healthcare and Nursing', location: 'Kochi, India', file: 'Priya_Sharma_ICU_CV.pdf', skills: 'ICU, ACLS, Ventilator' },
  { name: 'Rohan Kulkarni', industry: 'Construction and Engineering', location: 'Dubai, UAE', file: 'Rohan_Kulkarni_MEP.pdf', skills: 'MEP, HVAC, AutoCAD' },
  { name: 'Karthik Nair', industry: 'IT and Software', location: 'Bengaluru, India', file: 'Karthik_FullStack.docx', skills: 'React, TypeScript, Node.js' },
];

export const INITIAL_ENQUIRIES: EnquiryRecord[] = [
  {
    id: 'ENQ-1',
    title: 'Al-Noor Engineering Group (Dubai)',
    detail: 'Enquiry: Bulk hiring mandate for 12 MEP Engineers • WhatsApp Lead',
    badge: 'Assigned',
    variant: 'secondary-container',
  },
  {
    id: 'ENQ-2',
    title: 'Interview: Priya Sharma ↔ MedCare Hospital',
    detail: '18 Dec 2026 • 11:00 AM IST • Video Panel',
    badge: 'Confirmed',
    variant: 'secondary',
  },
];

export const INITIAL_CMS_SETTINGS: CmsSettings = {
  showOverseasBanner: true,
  enableWhatsappWidget: true,
};

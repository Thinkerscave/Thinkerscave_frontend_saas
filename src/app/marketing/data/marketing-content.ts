export interface MarketingAdvantage {
  icon: string;
  title: string;
  description: string;
}

export interface MarketingGroupHighlight {
  icon: string;
  title: string;
  description: string;
}

export interface MarketingStakeholder {
  id: string;
  role: string;
  title: string;
  subtitle: string;
  imageWebp: string;
  imagePng: string;
  icon: string;
  iconBg: string;
  iconColor: string;
  badge: string;
  quote: string;
  description: string;
  keyBenefits: string[];
  workflowHighlights: string[];
  relevantModules: string[];
}

export interface MarketingInstitutionType {
  id: string;
  name: string;
  icon: string;
  badge: string;
  description: string;
  features: string[];
  statLabel: string;
  statValue: string;
}

export interface MarketingModule {
  id: string;
  icon: string;
  title: string;
  category: string;
  description: string;
  color: string;
  accentBg: string;
  keyFeatures: string[];
  workflowSteps: string[];
  primaryUsers: string[];
}

export interface MarketingShowcaseTab {
  id: string;
  label: string;
  icon: string;
  title: string;
  badge: string;
  summary: string;
  kpis: Array<{ label: string; value: string; change?: string; positive?: boolean }>;
  tableHeaders: string[];
  tableRows: Array<{ col1: string; col2: string; col3: string; status: string; statusType: 'success' | 'warning' | 'info' | 'primary' }>;
}

export interface MarketingBenefit {
  icon: string;
  title: string;
  description: string;
}

export interface MarketingPricingPlan {
  id: string;
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  limits: string[];
  popular?: boolean;
  enterprise?: boolean;
  ctaText?: string;
}

export interface MarketingFaq {
  question: string;
  answer: string;
  category?: string;
}

// -------------------------------------------------------------
// 1. ADVANTAGES STRIP (Matches Figma Reference)
// -------------------------------------------------------------
export const PLATFORM_ADVANTAGES: MarketingAdvantage[] = [
  {
    icon: 'pi-clone',
    title: 'One Platform, Multiple Institutions',
    description: 'Unified management across branches.'
  },
  {
    icon: 'pi-cloud',
    title: 'Cloud-Based & Always Up to Date',
    description: 'Continuous updates, zero maintenance.'
  },
  {
    icon: 'pi-shield',
    title: 'Secure, Reliable & Scalable',
    description: 'Bank-grade encryption & high availability.'
  },
  {
    icon: 'pi-mobile',
    title: 'Access Anywhere (Web & Mobile)',
    description: 'Responsive web and mobile portals.'
  },
  {
    icon: 'pi-headphones',
    title: 'Dedicated Support & Onboarding',
    description: 'Expert implementation & ongoing care.'
  }
];

// -------------------------------------------------------------
// 2. GROUP MANAGEMENT (Matches Verified Architecture & Figma)
// -------------------------------------------------------------
export const GROUP_MANAGEMENT_BULLETS = [
  'Manage multiple institutions',
  'View group-level overview',
  'Switch between institutions',
  'Maintain independent operations'
];

export const MOCK_CAMPUSES = [
  {
    id: 'inst-a',
    name: 'Institute A',
    type: 'Senior Secondary Campus',
    students: '2,180 Students',
    status: 'Active'
  },
  {
    id: 'inst-b',
    name: 'Institute B',
    type: 'Higher Secondary Campus',
    students: '1,540 Students',
    status: 'Active'
  },
  {
    id: 'inst-c',
    name: 'Institute C',
    type: 'College & Professional Wing',
    students: '3,760 Students',
    status: 'Active'
  }
];

export interface MarketingCredibilityStrength {
  title: string;
  desc: string;
  icon: string;
  color: string;
}

// -------------------------------------------------------------
// 4. PLATFORM VERIFIED STRENGTHS STRIP (No Invented Stats)
// -------------------------------------------------------------
export const PLATFORM_STRENGTHS: MarketingCredibilityStrength[] = [
  {
    title: 'Multi-Institution Management',
    desc: 'Control multiple campuses seamlessly',
    icon: 'pi-building',
    color: '#6d28d9'
  },
  {
    title: 'Connected Academic Operations',
    desc: 'Admissions, timetable and term exams',
    icon: 'pi-graduation-cap',
    color: '#4f46e5'
  },
  {
    title: 'Flexible Institutional Setup',
    desc: 'Configurable for schools, colleges & hostels',
    icon: 'pi-sliders-h',
    color: '#0891b2'
  },
  {
    title: 'Role-Based Access',
    desc: 'Secure portals for every stakeholder',
    icon: 'pi-shield',
    color: '#059669'
  },
  {
    title: 'Centralized Management',
    desc: 'Consolidated executive visibility',
    icon: 'pi-chart-bar',
    color: '#d97706'
  }
];

// -------------------------------------------------------------
// 3. STAKEHOLDER SOLUTIONS (Matches Figma Reference Exactly)
// -------------------------------------------------------------
export const STAKEHOLDERS: MarketingStakeholder[] = [
  {
    id: 'management',
    role: 'Executive',
    title: 'Owner / Management',
    subtitle: 'Get the big picture, manage multiple institutions and drive growth.',
    imageWebp: 'assets/images/landing/stakeholder-management.webp',
    imagePng: 'assets/images/landing/stakeholder-management.png',
    icon: 'pi-building',
    iconBg: '#ede9fe',
    iconColor: '#6d28d9',
    badge: 'Executive',
    quote: 'Consolidate multiple campuses into one real-time dashboard for complete financial and operational clarity.',
    description: 'Empower leadership with cross-campus analytics, financial reconciliations, compliance audits, and strategic growth insights.',
    keyBenefits: [
      'Consolidated P&L, fee collections, and department budgets',
      'Real-time enrollment health and capacity planning',
      'Unified regulatory audit logs and role compliance',
      'Single sign-on access to all branches and institutions'
    ],
    workflowHighlights: [
      'Switch between institutions instantly with role-based security',
      'Review group-level fee collection summaries and defaulter trends',
      'Monitor staff headcount, payroll obligations, and branch performance',
      'Approve multi-campus operational budgets and policies'
    ],
    relevantModules: ['Reports & Analytics', 'Finance', 'Staff Management', 'System Configuration']
  },
  {
    id: 'principal',
    role: 'Academic Leadership',
    title: 'Principal',
    subtitle: 'Oversee academics, performance and overall institution operations.',
    imageWebp: 'assets/images/landing/stakeholder-principal.webp',
    imagePng: 'assets/images/landing/stakeholder-principal.png',
    icon: 'pi-user',
    iconBg: '#e0e7ff',
    iconColor: '#4338ca',
    badge: 'Leadership',
    quote: 'Orchestrate seamless academic schedules, faculty performance, and student progress with complete confidence.',
    description: 'Provide institutional directors with holistic views of syllabus completion, exam timetables, faculty loads, and student achievement.',
    keyBenefits: [
      'Comprehensive syllabus progress and academic calendar tracking',
      'Automated conflict-free timetable generation and substitution alerts',
      'Standardized examination grading and automated report cards',
      'Direct broadcast announcements to faculty, parents, and students'
    ],
    workflowHighlights: [
      'Review and lock term schedules and subject distribution',
      'Audit teacher attendance, lesson completion, and student gaps',
      'Approve report cards and automated promotional lists',
      'Resolve parent escalations and manage faculty performance reviews'
    ],
    relevantModules: ['Academics', 'Exams & Results', 'Attendance', 'Communication']
  },
  {
    id: 'administrator',
    role: 'Operations',
    title: 'Administrator',
    subtitle: 'Run daily operations smoothly with complete control.',
    imageWebp: 'assets/images/landing/stakeholder-administrator.webp',
    imagePng: 'assets/images/landing/stakeholder-administrator.png',
    icon: 'pi-id-card',
    iconBg: '#ede9fe',
    iconColor: '#7c3aed',
    badge: 'Operations',
    quote: 'Automate admissions, fees, staff payroll, and student documentation in one continuous workflow.',
    description: 'Transform back-office chaos into a modern operations hub. Collect fees online, issue certificates with one click, and manage staff records.',
    keyBenefits: [
      'End-to-end inquiry to student enrollment pipeline',
      'Automated fee invoicing, digital receipting, and dues reminders',
      'One-click generation of Transfer Certificates and Bonafide letters',
      'Comprehensive visitor logging and gate pass management'
    ],
    workflowHighlights: [
      'Convert verified admission inquiries into student profiles',
      'Generate customizable fee structures with concessions and installments',
      'Process monthly staff payroll and track attendance',
      'Maintain complete digital archives for regulatory compliance'
    ],
    relevantModules: ['Student Management', 'Finance', 'Staff Management', 'System Configuration']
  },
  {
    id: 'teacher',
    role: 'Faculty',
    title: 'Teacher',
    subtitle: 'Plan, teach, evaluate and track student progress with ease.',
    imageWebp: 'assets/images/landing/stakeholder-teacher.webp',
    imagePng: 'assets/images/landing/stakeholder-teacher.png',
    icon: 'pi-file-edit',
    iconBg: '#fce7f3',
    iconColor: '#be185d',
    badge: 'Faculty',
    quote: 'Take attendance in seconds, enter marks smoothly, and communicate with parents without hassle.',
    description: 'Give teachers intuitive tools that fit naturally into their daily routine. From fast roll-call attendance to interactive grading and schedules.',
    keyBenefits: [
      'Rapid attendance marking on mobile or desktop in under 30 seconds',
      'Interactive gradebook with instant weighted calculations',
      'Personalized daily timetable with automated substitution alerts',
      'Direct parent messaging and digital homework assignments'
    ],
    workflowHighlights: [
      'Mark daily or period attendance with automatic absent alerts',
      'Enter assessment scores with auto-grade calculation',
      'Access class rosters, student medical notes, and emergency contacts',
      'Submit leave requests and view personal pay slips'
    ],
    relevantModules: ['Attendance', 'Academics', 'Exams & Results', 'Communication']
  },
  {
    id: 'parent',
    role: 'Family',
    title: 'Parent',
    subtitle: 'Stay informed with attendance, academic updates and important communications.',
    imageWebp: 'assets/images/landing/stakeholder-parent.webp',
    imagePng: 'assets/images/landing/stakeholder-parent.png',
    icon: 'pi-users',
    iconBg: '#e0f2fe',
    iconColor: '#0369a1',
    badge: 'Parent',
    quote: 'Instant peace of mind with real-time attendance alerts, fee receipts, and term report cards at your fingertips.',
    description: 'Keep families actively engaged with transparent, instant updates. Parents can pay fees online securely, review attendance streaks, and view exam results.',
    keyBenefits: [
      'Instant attendance notifications if a student is absent',
      'Secure digital fee payments with immediate downloadable receipts',
      'Live term report cards, teacher feedback, and exam results',
      'Direct school notices, holiday schedules, and event calendars'
    ],
    workflowHighlights: [
      'Receive push notifications and SMS the moment attendance is marked',
      'Pay school and transport fees using cards, UPI, or net banking',
      'Download fee tax receipts and bonafide certificates anytime',
      'Submit student leave requests directly to the class teacher'
    ],
    relevantModules: ['Finance', 'Attendance', 'Exams & Results', 'Communication']
  },
  {
    id: 'student',
    role: 'Learner',
    title: 'Student',
    subtitle: 'Access schedules, assignments, results and learning resources anytime, anywhere.',
    imageWebp: 'assets/images/landing/stakeholder-students.webp',
    imagePng: 'assets/images/landing/stakeholder-students.png',
    icon: 'pi-graduation-cap',
    iconBg: '#ede9fe',
    iconColor: '#6d28d9',
    badge: 'Student',
    quote: 'Stay organized with your daily timetable, upcoming tests, syllabus outlines, and personal grades.',
    description: 'Provide learners with an uncluttered, responsive dashboard to view class routines, track attendance percentages, and monitor academic progress.',
    keyBenefits: [
      'Personalized daily timetable with period reminders and room numbers',
      'Personal attendance tracker to maintain academic requirements',
      'Exam datesheet, syllabus breakdowns, and downloadable hall tickets',
      'Digital grade history and milestone achievement badges'
    ],
    workflowHighlights: [
      'View daily timetable, classroom locations, and subject faculty',
      'Check upcoming exam dates and download revision blueprints',
      'Monitor attendance percentage per subject to prevent shortages',
      'Access library books issued, return dates, and school notices'
    ],
    relevantModules: ['Academics', 'Exams & Results', 'Attendance', 'Student Management']
  }
];

// (PLATFORM_STRENGTHS is defined above for verified credibility without invented stats)

// -------------------------------------------------------------
// 5. 10 CORE MODULE ECOSYSTEM (Matches Figma Reference Exactly)
// -------------------------------------------------------------
export const PLATFORM_MODULES: MarketingModule[] = [
  {
    id: 'academics',
    icon: 'pi-graduation-cap',
    title: 'Academics',
    category: 'Curriculum & Structure',
    description: 'Classes, subjects, timetable and curriculum',
    color: '#3b82f6',
    accentBg: '#eff6ff',
    keyFeatures: [
      'Multi-year academic sessions and term planning',
      'Class and section mapping with teacher assignments',
      'Automated conflict-free master timetable generation',
      'Syllabus progress tracking and lesson plans'
    ],
    workflowSteps: [
      'Define academic calendar and term dates',
      'Map subjects and weekly lecture quotas to faculty',
      'Generate timetable with automatic teacher overlap checks',
      'Publish routines to student and teacher portals'
    ],
    primaryUsers: ['Principals', 'Academic Coordinators', 'Teachers']
  },
  {
    id: 'students',
    icon: 'pi-users',
    title: 'Student Management',
    category: 'Records & Lifecycle',
    description: 'Admissions, profiles and academic history',
    color: '#10b981',
    accentBg: '#ecfdf5',
    keyFeatures: [
      'Inquiry-to-enrollment admissions pipeline',
      '360° student profile with document file locker',
      'Emergency contacts and medical information',
      'Academic year promotion engine'
    ],
    workflowSteps: [
      'Receive online or counter admission inquiry',
      'Verify documents and assign admission number',
      'Maintain continuous academic history and certificates',
      'Roll-forward promoted students to the next class'
    ],
    primaryUsers: ['Registrars', 'Admissions Team', 'Class Teachers']
  },
  {
    id: 'attendance',
    icon: 'pi-calendar-plus',
    title: 'Attendance',
    category: 'Daily Operations',
    description: 'Real-time, accurate and easy to track',
    color: '#8b5cf6',
    accentBg: '#f5f3ff',
    keyFeatures: [
      'Rapid attendance roll call on web & mobile',
      'Biometric & RFID device integration',
      'Automated real-time SMS alerts to parents',
      'Monthly registers and shortage analytics'
    ],
    workflowSteps: [
      'Teacher opens roll call grid and marks absentees',
      'One tap confirms attendance for the section',
      'System automatically alerts parents of absent students',
      'Monthly registers auto-calculate eligibility percentages'
    ],
    primaryUsers: ['Teachers', 'Administrators', 'Guardians']
  },
  {
    id: 'exams',
    icon: 'pi-file-edit',
    title: 'Exams & Results',
    category: 'Assessments',
    description: 'Plan, conduct and publish with minimal effort',
    color: '#06b6d4',
    accentBg: '#ecfeff',
    keyFeatures: [
      'Exam schedule builder and hall ticket generation',
      'Custom grading scales, GPAs, and rubrics',
      'Faculty mark entry sheets with preview moderation',
      'One-click multi-format report card printing'
    ],
    workflowSteps: [
      'Publish examination timetable and generate hall tickets',
      'Teachers enter subject marks in secure portal',
      'System calculates ranks, percentages, and GPA',
      'Release digital report cards to parent portal'
    ],
    primaryUsers: ['Exam Controllers', 'Teachers', 'Principals']
  },
  {
    id: 'finance',
    icon: 'pi-wallet',
    title: 'Finance',
    category: 'Revenue & Billing',
    description: 'Fees, invoices, collections and reports',
    color: '#f59e0b',
    accentBg: '#fffbeb',
    keyFeatures: [
      'Configurable fee structures by class and category',
      'Online card, UPI, and net-banking integration',
      'Installment schedules with concession workflows',
      'Real-time collection registers and defaulter alerts'
    ],
    workflowSteps: [
      'Configure tuition, transport, and hostel fee heads',
      'Assign fee plans to students and apply concessions',
      'Parents pay online or accounts desk collects payments',
      'Auto-generate official stamped receipts and reconcile ledgers'
    ],
    primaryUsers: ['Accountants', 'Bursars', 'Parents']
  },
  {
    id: 'staff',
    icon: 'pi-user-plus',
    title: 'Staff Management',
    category: 'Human Capital',
    description: 'Staff profiles, roles and performance',
    color: '#6366f1',
    accentBg: '#eef2ff',
    keyFeatures: [
      'Staff directory with designations and contracts',
      'Biometric attendance and leave management',
      'Salary slip generation with allowances and tax',
      'Self-service portal for payslips and requests'
    ],
    workflowSteps: [
      'Maintain employee profiles, banking, and qualifications',
      'Staff submit leave requests; HODs approve',
      'Attendance syncs with payroll deduction formulas',
      'Generate monthly salary slips and disburse'
    ],
    primaryUsers: ['HR Managers', 'Department Heads', 'Staff']
  },
  {
    id: 'hostel',
    icon: 'pi-home',
    title: 'Hostel Management',
    category: 'Boarding Facilities',
    description: 'Allotment, occupancy, fees and supervision',
    color: '#ea580c',
    accentBg: '#fff7ed',
    keyFeatures: [
      'Building, floor, and room bed-occupancy mapping',
      'Warden approvals and digital student gate passes',
      'Mess fee billing and resident attendance tracking',
      'Parent authorization workflows for leaves'
    ],
    workflowSteps: [
      'Allocate available rooms and beds to students',
      'Log resident check-ins, curfews, and leaves',
      'Generate mess and hostel maintenance invoices',
      'Digital warden approval for campus out-passes'
    ],
    primaryUsers: ['Hostel Wardens', 'Administrators', 'Residents']
  },
  {
    id: 'communication',
    icon: 'pi-comments',
    title: 'Communication',
    category: 'Engagement',
    description: 'Notices, alerts and engagement for all',
    color: '#10b981',
    accentBg: '#ecfdf5',
    keyFeatures: [
      'Targeted announcements (school-wide, class, or staff)',
      'Instant SMS, push notifications, and email alerts',
      'Two-way parent-teacher messaging portal',
      'Official calendar of holidays and events'
    ],
    workflowSteps: [
      'Draft institutional circular or urgent alert',
      'Select audience filters (parents, specific classes, staff)',
      'Publish notification across web and SMS channels',
      'Track recipient delivery and read receipts'
    ],
    primaryUsers: ['Principals', 'Teachers', 'Parents']
  },
  {
    id: 'reports',
    icon: 'pi-chart-bar',
    title: 'Reports & Analytics',
    category: 'Business Intelligence',
    description: 'Actionable insights for better decisions',
    color: '#2563eb',
    accentBg: '#eff6ff',
    keyFeatures: [
      'Executive dashboards for revenue, enrollment, attendance',
      'Student retention and academic trend analysis',
      'Aging analysis for outstanding fee dues',
      'Exportable audit-ready Excel, PDF, and CSV reports'
    ],
    workflowSteps: [
      'Select reporting scope (single institution or multi-campus)',
      'Filter by date range, department, or academic term',
      'Analyze visual performance trends',
      'Export reports for management board meetings'
    ],
    primaryUsers: ['Management', 'Principals', 'Finance Heads']
  },
  {
    id: 'config',
    icon: 'pi-cog',
    title: 'System Configuration',
    category: 'Governance',
    description: 'Flexible, role-based and institute-wise setup',
    color: '#7c3aed',
    accentBg: '#faf5ff',
    keyFeatures: [
      'Granular role-based permissions and privilege trees',
      'Institute-wise branding, grading scales, and calendars',
      'Data import/export tools for smooth onboarding',
      'Comprehensive audit trails for compliance'
    ],
    workflowSteps: [
      'Configure campus entities and branch relationships',
      'Define administrative user roles and access rights',
      'Set institutional policies and grading rules',
      'Monitor access logs and security audits'
    ],
    primaryUsers: ['Super Admins', 'IT Administrators']
  }
];

// -------------------------------------------------------------
// 6. WHY CHOOSE THINKERSCAVE (4 Pillars from Figma)
// -------------------------------------------------------------
export const WHY_CHOOSE_PILLARS: MarketingBenefit[] = [
  {
    icon: 'pi-bolt',
    title: 'All-in-One Platform',
    description: 'Manage all key operations in one place.'
  },
  {
    icon: 'pi-clone',
    title: 'Flexible & Scalable',
    description: 'Works for a single institute or a large group.'
  },
  {
    icon: 'pi-shield',
    title: 'Secure & Compliant',
    description: 'Your data is protected and always in your control.'
  },
  {
    icon: 'pi-headphones',
    title: 'Guided Onboarding',
    description: 'Get up and running quickly with expert support.'
  }
];

// -------------------------------------------------------------
// 7. SUBSCRIPTION PRICING PLANS
// -------------------------------------------------------------
export const PRICING_PLANS: MarketingPricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter Plan',
    monthlyPrice: 999,
    yearlyPrice: 799,
    description: 'Essential digital management for single-branch schools and emerging learning academies.',
    features: [
      'Up to 500 Active Students',
      'Core Academics & Class Timetables',
      'Daily Attendance & Parent SMS Alerts',
      'Standard Fee Collection & Invoicing',
      'Student Information Profiles (SIS)',
      'Digital Document & Certificate Generation',
      'Standard Email & Portal Support'
    ],
    limits: ['Single campus only', 'Up to 30 faculty accounts', '10 GB document cloud storage'],
    popular: false,
    enterprise: false,
    ctaText: 'Get Started with Starter'
  },
  {
    id: 'growth',
    name: 'Growth Plan',
    monthlyPrice: 1999,
    yearlyPrice: 1599,
    description: 'Full-featured operational engine for growing schools and colleges ready to automate everything.',
    features: [
      'Up to 2,000 Active Students',
      'All Starter Modules Included',
      'Admissions CRM & Online Inquiries',
      'Examinations & Custom Report Cards',
      'Staff HR, Leave Management & Payroll',
      'Communication & Notice Broadcasts',
      'Online Payment Gateway Integration',
      'Priority Support with Faster SLA'
    ],
    limits: ['Up to 2 connected campuses', 'Up to 100 faculty accounts', '50 GB cloud storage'],
    popular: false,
    enterprise: false,
    ctaText: 'Choose Growth Plan'
  },
  {
    id: 'professional',
    name: 'Professional Plan',
    monthlyPrice: 3499,
    yearlyPrice: 2799,
    description: 'Comprehensive enterprise solution for established institutions and expanding multi-campus networks.',
    features: [
      'Unlimited Active Students',
      'All 10 Platform Modules Included',
      'Multi-Campus Central Management View',
      'Automated Conflict-Free Timetable Generator',
      'Executive Analytics & Custom Report Builder',
      'Hostel Management & Room Allocation',
      'Dedicated Account Manager & Phone Assistance',
      'Assisted Data Migration Support'
    ],
    limits: ['Up to 5 campuses included', 'Unlimited staff accounts', '250 GB cloud storage'],
    popular: true,
    enterprise: false,
    ctaText: 'Choose Professional'
  },
  {
    id: 'enterprise',
    name: 'Enterprise Network',
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: 'Tailored architecture and custom deployment for major university systems and large educational trusts.',
    features: [
      'Unlimited Campuses & Institutions',
      'Custom Module Development & Workflows',
      'Custom ERP & Biometric Hardware Integrations',
      'White-Label Custom Domain & Institution Branding',
      'Guaranteed Service Level Agreement (SLA)',
      'On-Premise or Private Cloud Deployment Options',
      'Dedicated 24/7 Priority Support Desk'
    ],
    limits: ['Custom student volume', 'Dedicated database instance', 'Unlimited cloud storage'],
    popular: false,
    enterprise: true,
    ctaText: 'Contact Enterprise Sales'
  }
];

// -------------------------------------------------------------
// 8. FREQUENTLY ASKED QUESTIONS
// -------------------------------------------------------------
export const FAQ_ITEMS: MarketingFaq[] = [
  {
    question: 'How quickly can our institution go live with ThinkersCave?',
    answer: 'Most standard institutions go live within 2 to 3 weeks. Our structured onboarding team assists with importing your existing student rosters, fee structures, and staff directories. For urgent academic sessions, rapid go-live setups can be completed in as few as 7 business days.'
  },
  {
    question: 'Can ThinkersCave handle multiple schools or colleges under one group management?',
    answer: 'Yes! Group and multi-campus management is a core architecture strength of ThinkersCave. Executive owners and trustees can switch between campuses seamlessly, review consolidated financial ledgers, and compare operational metrics while each campus retains its own teachers, timetables, and fee rules.'
  },
  {
    question: 'How does legacy data migration from our existing software or spreadsheets work?',
    answer: 'We provide structured Excel/CSV templates and automated import tools. Our onboarding specialists assist you in mapping your historical student records, guardian contacts, previous exam scores, and fee dues directly into ThinkersCave with strict data validation to prevent duplicates.'
  },
  {
    question: 'Is student, staff, and financial data secure and isolated?',
    answer: 'Yes. ThinkersCave employs modern multi-tenant architecture where organization data is strictly segregated. All data is encrypted in transit (TLS 1.3) and at rest (AES-256). Granular role-based access controls ensure teachers, parents, and administrative staff only see data explicitly authorized for their role.'
  },
  {
    question: 'How do parents make fee payments and access report cards?',
    answer: 'Parents can access their dedicated portal on any modern mobile or desktop browser without installing heavy software. They receive instant fee receipts upon payment via integrated gateways (cards, UPI, net banking), and can view daily attendance streaks, homework, and term report cards in real time.'
  },
  {
    question: 'What training is provided for our teachers and office staff?',
    answer: 'Every plan includes comprehensive onboarding resources: step-by-step video tutorials, downloadable reference cards, and guided online training sessions for administrative staff, accountants, and teachers. Our interface is designed to be intuitive so staff become proficient within days.'
  },
  {
    question: 'Can we customize fee heads, concessions, and installments for different classes?',
    answer: 'Yes. The fee management module allows you to configure customizable fee heads (tuition, transport, laboratory, hostel, admission fees), define installment schedules, apply sibling or merit concessions, and generate official stamped fee receipts automatically.'
  },
  {
    question: 'Does ThinkersCave support automated timetable generation with conflict detection?',
    answer: 'Yes. The Academics module includes an automated timetable scheduler. You configure weekly subject period quotas, assign faculty, specify laboratory hours, and the system flags teacher collisions or room conflicts, producing balanced schedules for every class section.'
  },
  {
    question: 'Can we issue official certificates like Transfer Certificates (TC) and Bonafide letters?',
    answer: 'Yes. The student documentation module generates standardized Transfer Certificates (with dues-clearance verification), Bonafide certificates, Character certificates, and study certificates with official institution serial numbers, ready for printing or digital dispatch.'
  },
  {
    question: 'What happens if we need custom integrations with our existing biometric attendance or accounting software?',
    answer: 'ThinkersCave provides REST APIs and supports hardware biometric integration for gate attendance. For Enterprise plans, our solutions team can build custom data bridges with your existing accounting tools or external learning management systems (LMS).'
  }
];

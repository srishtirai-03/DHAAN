/**
 * Official PMFBY Tutorial Videos & PDF Resources
 * Extracted directly from https://pmfby.gov.in/tutorials and verified HTTP 200.
 *
 * Videos: 7 official MP4 tutorial files hosted on pmfby.amnex.co.in
 * PDFs: 20 verified stakeholder & user-manual PDFs hosted on pmfby.amnex.co.in
 */

export const TUTORIAL_VIDEOS = [
  {
    id: 'bank-branch-head-flow',
    title: 'Bank Branch Head – User Flow',
    category: 'Bank Tutorials',
    role: 'Bank Branch Head',
    duration: '10:31',
    size: '15.8 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/videos/BankBranchHeadfinalWithWatermark.mp4',
    description:
      'Complete portal walkthrough for Bank Branch Heads covering application scrutiny, verification, approvals, and branch-level monitoring.',
  },
  {
    id: 'bank-branch-head-reg',
    title: 'Bank Branch Head Registration',
    category: 'Bank Tutorials',
    role: 'Bank Branch Head',
    duration: '02:17',
    size: '3.3 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/videos/BankBranchHeadRegistration.mp4',
    description:
      'Step-by-step registration process for onboarding a Bank Branch Head onto the National Crop Insurance Portal.',
  },
  {
    id: 'bank-branch-user-flow',
    title: 'Bank Branch User – User Flow',
    category: 'Bank Tutorials',
    role: 'Bank Branch User',
    duration: '09:25',
    size: '14.9 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/videos/BankBranchUserfinalWithWatermark.mp4',
    description:
      'End-to-end operational guide for Bank Branch Users entering loanee and non-loanee farmer applications and remitting premiums.',
  },
  {
    id: 'bank-branch-user-reg',
    title: 'Bank Branch User Registration',
    category: 'Bank Tutorials',
    role: 'Bank Branch User',
    duration: '02:26',
    size: '3.4 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/videos/BankBranchUserRegistration.mp4',
    description:
      'Quick tutorial explaining how Bank Branch Users register, verify credentials, and activate portal access.',
  },
  {
    id: 'bank-hq-admin-flow',
    title: 'Bank HQ Admin – User Flow',
    category: 'Bank Tutorials',
    role: 'Bank HQ Admin',
    duration: '05:29',
    size: '4.5 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/videos/BankHQAdmin.mp4',
    description:
      'Overview of Bank Headquarters Admin responsibilities including state-level coordination, oversight, and reporting workflows.',
  },
  {
    id: 'bank-state-admin-reg',
    title: 'Bank State Admin Registration',
    category: 'Bank Tutorials',
    role: 'Bank State Admin',
    duration: '02:13',
    size: '3.5 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/videos/BankStateAdminRegistration.mp4',
    description:
      'Guided walkthrough showing how Bank State Administrators complete initial registration on the PMFBY portal.',
  },
  {
    id: 'bank-state-admin-flow',
    title: 'Bank State Admin – User Flow',
    category: 'Bank Tutorials',
    role: 'Bank State Admin',
    duration: '04:35',
    size: '4.0 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/videos/BankStateHead.mp4',
    description:
      'Operational workflow for Bank State Administrators managing district/branch approvals and compliance tracking.',
  },
];

export const VIDEO_ROLE_FILTERS = [
  'All Roles',
  'Bank Branch Head',
  'Bank Branch User',
  'Bank State Admin',
  'Bank HQ Admin',
];

export const TUTORIAL_PDF_CATEGORIES = [
  'All',
  'Bank Tutorials',
  'State Government Tutorials',
  'CCE Tutorials',
  'Insurance Company',
];

export const TUTORIAL_PDFS = [
  // State Government
  {
    id: 'pdf-central-govt-hq',
    title: 'Central Government HQ',
    category: 'State Government Tutorials',
    size: '2.14 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/Central-Government-HQ.pdf',
  },
  {
    id: 'pdf-state-govt',
    title: 'State Government Portal Guide',
    category: 'State Government Tutorials',
    size: '7.15 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/State-Government.pdf',
  },
  {
    id: 'pdf-state-notif-3-steps',
    title: 'State Government Notification Creation in 3 Simple Steps',
    category: 'State Government Tutorials',
    size: '1.83 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/State-Government-Notification-Creation-In-3-simple-Steps.pdf',
  },

  // Bank Tutorials
  {
    id: 'pdf-comm-bank-hq',
    title: 'Commercial Bank HQ',
    category: 'Bank Tutorials',
    size: '2.11 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/Commercial-Bank-HQ.pdf',
  },
  {
    id: 'pdf-comm-bank-state',
    title: 'Commercial Bank State Head',
    category: 'Bank Tutorials',
    size: '2.19 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/Commercial-Bank-State-Head.pdf',
  },
  {
    id: 'pdf-comm-bank-admin',
    title: 'Commercial Bank Branch Admin',
    category: 'Bank Tutorials',
    size: '3.59 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/Commercial-Bank-Branch-Admin.pdf',
  },
  {
    id: 'pdf-comm-bank-user',
    title: 'Commercial Bank User',
    category: 'Bank Tutorials',
    size: '2.82 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/Commercial-Bank-User.pdf',
  },
  {
    id: 'pdf-coop-hq',
    title: 'Cooperative HQ',
    category: 'Bank Tutorials',
    size: '2.12 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/Cooperative-HQ.pdf',
  },
  {
    id: 'pdf-scb-heads',
    title: 'SCB Heads',
    category: 'Bank Tutorials',
    size: '2.19 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/SCB-Heads.pdf',
  },
  {
    id: 'pdf-dccb-head',
    title: 'DCCB Head',
    category: 'Bank Tutorials',
    size: '2.18 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/DCCB-Head.pdf',
  },
  {
    id: 'pdf-dccb-branch-head',
    title: 'DCCB Branch Head',
    category: 'Bank Tutorials',
    size: '3.49 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/DCCB-Branch-Head.pdf',
  },
  {
    id: 'pdf-dccb-branch-user',
    title: 'DCCB Branch User',
    category: 'Bank Tutorials',
    size: '3.53 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/DCCB-Branch-User.pdf',
  },
  {
    id: 'pdf-rural-bank-hq',
    title: 'Rural Bank HQ',
    category: 'Bank Tutorials',
    size: '2.11 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/Rural-Bank-HQ.pdf',
  },
  {
    id: 'pdf-rural-bank-state',
    title: 'Rural Bank State Head',
    category: 'Bank Tutorials',
    size: '2.19 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/Rural-Bank-State-Head.pdf',
  },
  {
    id: 'pdf-rural-branch-admin',
    title: 'Rural Branch Admin',
    category: 'Bank Tutorials',
    size: '3.55 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/Rural-Branch-Admin.pdf',
  },
  {
    id: 'pdf-rrb-user',
    title: 'Regional Rural Bank User',
    category: 'Bank Tutorials',
    size: '2.86 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/Regional-Rural-Bank-User.pdf',
  },
  {
    id: 'pdf-pacs',
    title: 'PACS Creation & User Management',
    category: 'Bank Tutorials',
    size: '0.39 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/PACS-Creation-And-User-Management.pdf',
  },

  // CCE Tutorials
  {
    id: 'pdf-cce-primary',
    title: 'CCE App Tutorial – Primary Worker',
    category: 'CCE Tutorials',
    size: '4.69 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/CCE-App-Tutorial-Primary-Worker.pdf',
  },
  {
    id: 'pdf-cce-district',
    title: 'District CCE User Manual',
    category: 'CCE Tutorials',
    size: '3.53 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/District-CCE-User-Manual.pdf',
  },

  // Insurance Company
  {
    id: 'pdf-insurance-company',
    title: 'Insurance Company Portal Guide',
    category: 'Insurance Company',
    size: '8.89 MB',
    url: 'https://pmfby.amnex.co.in/pmfby/public/tutorials/Insurance-Company.pdf',
  },
];

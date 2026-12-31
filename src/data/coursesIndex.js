import { COURSES_SEM_1_2 } from './coursesSem1to2.js';
import { COURSES_SEM_3_4 } from './coursesSem3to4.js';
import { COURSES_SEM_5_6 } from './coursesSem5to6.js';
import { COURSES_SEM_7_8 } from './coursesSem7to8.js';

export const ALL_SEMESTER_COURSES = [
  ...COURSES_SEM_1_2,
  ...COURSES_SEM_3_4,
  ...COURSES_SEM_5_6,
  ...COURSES_SEM_7_8,
];

export const SEMESTER_SUMMARIES = [
  {
    semester: 1,
    theme: 'Foundation & Computing Roots',
    summary: 'Hardware/binary (ICT), Coding ki ABCD (PF), Math & Logic roots (Calculus, Physics), aur Clear Writing (ENG101).',
  },
  {
    semester: 2,
    theme: 'OOP, Discrete Logic & SE Mindset',
    summary: 'Object-Oriented thinking (CSC104), Discrete Math (MAT104), Software Engineering Lifecycle (SEN102), Communication & Ethics.',
  },
  {
    semester: 3,
    theme: 'Algorithms, Requirements & Human UX',
    summary: 'Data Structures & Big-O (CSC102), Requirements clarity (SEN201), Human-Computer Interaction (SEN203), Probability/Stats (MAT106).',
  },
  {
    semester: 4,
    theme: 'Systems, Databases & Architecture',
    summary: 'OS Concurrency (CSC202), Relational Databases & SQL (CSC201), Software Design & Architecture (CSC206), Linear Algebra (MAT201).',
  },
  {
    semester: 5,
    theme: 'Construction, Networks & Modeling',
    summary: 'Clean Production Code (SEN301), Computer Networks & HTTP (CEN303), Technical Writing (ENG303), Modeling & Optimization.',
  },
  {
    semester: 6,
    theme: 'Web, Security, Quality & Ethics',
    summary: 'Web Engineering (SEN304), Quality & Testing (SEN302), Info Security & OWASP (CSC302), Professional Practice + Elective I.',
  },
  {
    semester: 7,
    theme: 'Management, Legacy Migration & FYP I',
    summary: 'Project Management (SEN401), Software Re-Engineering (SEN403), Electives II & III, aur Final Year Project Part I.',
  },
  {
    semester: 8,
    theme: 'Specialization, FYP II & Career Launch',
    summary: 'Advanced Electives IV & V, Production Capstone FYP II (SEN406), aur Career/Product Readiness (SEN408).',
  },
];

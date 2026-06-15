import {
  SiTypescript,
  SiPython,
  SiSelenium,
  SiPostman,
  SiJenkins,
  SiGit,
  SiGithub,
  SiApachejmeter,
  SiNeo4J,
  SiCucumber,
  SiApachemaven,
  SiGithubactions,
  SiPostgresql,
  SiScrumalliance,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import {
  PlaywrightIcon,
  TestNGIcon,
  KarateIcon,
  AllureIcon,
  ExtentReportsIcon,
  IstqbIcon,
  type SkillIconComponent,
} from '../components/Icons';
import {
  Layers,
  BarChart3,
  Workflow,
  Shield,
  Zap,
  Globe,
  Server,
  FileCode,
  TestTubes,
  BookOpen,
  Database,
  Settings,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
}

export interface Stat {
  value: string;
  label: string;
  icon: LucideIcon;
}

export interface SkillCategory {
  title: string;
  icon: SkillIconComponent;
  skills: Skill[];
}

export interface Skill {
  name: string;
  icon: SkillIconComponent;
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  project: string;
  domain: string;
  achievements: string[];
  tech: string[];
}

export interface Project {
  title: string;
  tech: string[];
  description: string;
  github?: string;
  icon: SkillIconComponent;
}

export const PROFILE_IMAGE = '/images/profile.jpg';
export const PROFILE_IMAGE_FALLBACK = 'https://avatars.githubusercontent.com/u/202506659?v=4';
export const RESUME_PATH = '/resume/MohammedSalman_Resume.pdf';

export interface Certification {
  title: string;
  institution?: string;
  certNumber: string;
  icon: SkillIconComponent;
}

export interface FrameworkExpertise {
  title: string;
  icon: SkillIconComponent;
  description: string;
}

export interface AboutFeature {
  title: string;
  description: string;
  icon: SkillIconComponent;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'frameworks', label: 'Frameworks' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const TYPING_TITLES = [
  'Selenium Automation Expert',
  'Playwright Automation Engineer',
  'Java Automation Engineer',
  'Test Automation Architect',
  'QA Automation Specialist',
];

export const STATS: Stat[] = [
  { value: '4+', label: 'Years Experience', icon: Zap },
  { value: '1000+', label: 'Test Cases Automated', icon: TestTubes },
  { value: '50+', label: 'Regression Suites', icon: Layers },
  { value: '2', label: 'Frameworks Built From Scratch', icon: Settings },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming',
    icon: FileCode,
    skills: [
      { name: 'Java', icon: FaJava },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Python', icon: SiPython },
      { name: 'SQL', icon: SiPostgresql },
    ],
  },
  {
    title: 'Test Automation',
    icon: TestTubes,
    skills: [
      { name: 'Selenium WebDriver', icon: SiSelenium },
      { name: 'Playwright', icon: PlaywrightIcon },
      { name: 'TestNG', icon: TestNGIcon },
      { name: 'Cucumber', icon: SiCucumber },
      { name: 'Page Object Model', icon: Layers },
      { name: 'Data Driven Framework', icon: Database },
    ],
  },
  {
    title: 'API Testing',
    icon: Server,
    skills: [
      { name: 'Postman', icon: SiPostman },
      { name: 'Karate', icon: KarateIcon },
    ],
  },
  {
    title: 'Performance Testing',
    icon: BarChart3,
    skills: [
      { name: 'JMeter', icon: SiApachejmeter },
    ],
  },
  {
    title: 'CI/CD',
    icon: Workflow,
    skills: [
      { name: 'Jenkins', icon: SiJenkins },
      { name: 'GitHub Actions', icon: SiGithubactions },
      { name: 'Maven', icon: SiApachemaven },
    ],
  },
  {
    title: 'Version Control',
    icon: Globe,
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
    ],
  },
  {
    title: 'Reporting',
    icon: BarChart3,
    skills: [
      { name: 'Allure Reports', icon: AllureIcon },
      { name: 'Extent Reports', icon: ExtentReportsIcon },
    ],
  },
  {
    title: 'Database',
    icon: Database,
    skills: [
      { name: 'Neo4j', icon: SiNeo4J },
    ],
  },
  {
    title: 'Methodologies',
    icon: BookOpen,
    skills: [
      { name: 'Agile', icon: SiScrumalliance },
      { name: 'SDLC', icon: Shield },
      { name: 'STLC', icon: Shield },
    ],
  },
];

export const EXPERIENCES: Experience[] = [
  {
    company: 'NovaStrid',
    role: 'Automation Quality Analyst',
    duration: 'Apr 2025 – Present',
    project: 'Next-Gen Speaker Bureau',
    domain: 'Pharma Domain',
    achievements: [
      'Built Playwright TypeScript framework from scratch',
      'Implemented parallel execution for faster test runs',
      'Implemented cross-browser testing across Chrome, Firefox, and WebKit',
      'Jenkins CI/CD integration for automated test pipelines',
      'RBAC workflow automation covering complex role-based scenarios',
      'Led and mentored a team of 4 QA engineers',
      'Built comprehensive Allure and Extent reporting dashboards',
    ],
    tech: ['Playwright', 'TypeScript', 'Jenkins', 'Allure', 'Extent Reports'],
  },
  {
    company: 'Stradegi Solutions',
    role: 'Test Analyst',
    duration: 'Jun 2022 – Apr 2025',
    project: 'n-Flows Data Management Platform',
    domain: 'FinTech / ESG Domain',
    achievements: [
      'Built enterprise Selenium Java automation framework from scratch',
      'Integrated TestNG + Maven + Cucumber for BDD testing',
      'Developed API Automation test suites',
      'Conducted JMeter Performance Testing for load validation',
      'Implemented Neo4j database validation automation',
      'Jenkins CI/CD pipeline integration for continuous testing',
      'Created Requirement Traceability Matrix for complete coverage',
      'End-to-end Defect Management and tracking',
    ],
    tech: ['Selenium', 'Java', 'TestNG', 'Cucumber', 'Maven', 'JMeter', 'Jenkins', 'Neo4j'],
  },
];

export const FRAMEWORK_EXPERTISE: FrameworkExpertise[] = [
  { title: 'Selenium Framework Architecture', icon: SiSelenium, description: 'Enterprise-grade Selenium framework with POM, data-driven testing, and modular design' },
  { title: 'Playwright Framework Architecture', icon: PlaywrightIcon, description: 'Modern Playwright framework with fixtures, parallel execution, and cross-browser support' },
  { title: 'Page Object Model', icon: Layers, description: 'Clean separation of test logic and page interactions for maintainability' },
  { title: 'Data Driven Framework', icon: Database, description: 'Parameterized testing with external data sources for maximum coverage' },
  { title: 'TestNG Framework', icon: TestNGIcon, description: 'Advanced test configuration with groups, dependencies, and parallel execution' },
  { title: 'Cross Browser Testing', icon: Globe, description: 'Automated testing across Chrome, Firefox, Safari, and Edge' },
  { title: 'Parallel Execution', icon: Zap, description: 'Concurrent test execution reducing runtime by up to 50%' },
  { title: 'Jenkins Integration', icon: SiJenkins, description: 'Automated CI/CD pipelines with scheduled and triggered test runs' },
  { title: 'CI/CD Pipelines', icon: SiGithubactions, description: 'End-to-end automation from code commit to test report generation' },
  { title: 'Allure Reports', icon: AllureIcon, description: 'Interactive test reports with screenshots, steps, and analytics' },
  { title: 'Extent Reports', icon: ExtentReportsIcon, description: 'Comprehensive HTML reports with custom dashboards and metrics' },
  { title: 'API Automation', icon: SiPostman, description: 'RESTful API testing with validation, chaining, and data-driven tests' },
  { title: 'Performance Testing', icon: SiApachejmeter, description: 'Load and stress testing to ensure application scalability' },
];

export const PROJECTS: Project[] = [
  {
    title: 'Enterprise Selenium Automation Framework',
    tech: ['Java', 'Selenium', 'TestNG', 'Maven', 'Jenkins'],
    description: 'Enterprise-grade automation framework supporting parallel execution, comprehensive reporting, CI/CD integration, and scalable architecture with Page Object Model design.',
    github: 'https://github.com/mohammedsalman24/Salix',
    icon: SiSelenium,
  },
  {
    title: 'Playwright Automation Framework',
    tech: ['TypeScript', 'Playwright'],
    description: 'Modern automation framework supporting cross-browser testing, parallel execution, and scalable automation design with fixtures and custom reporters.',
    icon: PlaywrightIcon,
  },
  {
    title: 'API Automation Framework',
    tech: ['Java', 'Postman', 'Karate'],
    description: 'Reusable API automation framework with request/response validations, comprehensive reporting, and CI integration for continuous API quality assurance.',
    icon: KarateIcon,
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'ISTQB Foundation Level v4.0',
    certNumber: '00589949',
    icon: IstqbIcon,
  },
  {
    title: 'Python Programming',
    institution: 'FITA Academy',
    certNumber: '15881',
    icon: SiPython,
  },
];

export const ABOUT_FEATURES: AboutFeature[] = [
  { title: 'Automation Framework Design', description: 'Building scalable frameworks from scratch', icon: Layers },
  { title: 'UI Automation', description: 'Selenium & Playwright expertise', icon: Globe },
  { title: 'API Testing', description: 'REST API automation & validation', icon: Server },
  { title: 'CI/CD Integration', description: 'Jenkins & GitHub Actions pipelines', icon: Workflow },
  { title: 'Performance Testing', description: 'JMeter load & stress testing', icon: BarChart3 },
];

export const SOCIAL_LINKS = {
  email: 'mohammedsalman2409@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mohammed-salman-655b8320b',
  github: 'https://github.com/mohammedsalman24',
  naukri: 'https://www.naukri.com/mnjuser/profile',
};

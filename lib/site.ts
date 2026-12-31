// Resume-backed site content. Keep this in sync with public/Justice_Gooch_Resume.pdf.

export const profile = {
  name: 'Justice Gooch',
  role: 'Full-Stack Software Engineer',
  email: 'justicegooch@gmail.com',
  github: 'https://github.com/Jugooch',
  linkedin: 'https://www.linkedin.com/in/justicegooch/',
  resume: '/Justice_Gooch_Resume.pdf',
  siteUrl: 'https://jugooch.github.io',
};

export const navItems = [
  { href: '/#work', label: 'Projects' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
];

export interface Project {
  id: string;
  title: string;
  meta: string;
  summary: string;
  tags: string[];
  image: { src: string; alt: string; width: number; height: number };
  live?: { label: string; href: string };
  source?: { label: string; href: string };
}

// Homepage order is the array order.
export const projects: Project[] = [
  {
    id: 'contrack',
    title: 'ConTrack',
    meta: 'Mobile + web product · Icarian Software Solutions',
    summary:
      'I designed and built a way for contractors to assign jobs by text. Subcontractors open a link, accept the job and send back photos, notes and a signature for approval, all without installing an app.',
    tags: ['Product design', 'Full-stack', 'Next.js', 'Twilio'],
    image: {
      src: '/images/work/contrack-surfaces.webp',
      alt: 'The ConTrack GC mobile app showing a job next to the subcontractor’s browser view of the same job with Accept and Decline buttons.',
      width: 1100,
      height: 810,
    },
    live: { label: 'Visit ConTrack', href: 'https://www.contrack-app.com/' },
  },
  {
    id: 'cademio',
    title: 'Cademio',
    meta: 'Academic advising · In development since Sep 2026',
    summary:
      'I’m building Cademio to help college advisors track students’ progress and spot course planning issues early. Students can ask questions like “Can I take this class next term?” and see which college rules their schedule passes and what still needs an advisor’s review.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
    image: {
      src: '/images/work/cademio.webp',
      alt: 'Cademio’s demo showing a four-course schedule that passes 11 checks and keeps Friday free.',
      width: 1360,
      height: 860,
    },
    live: { label: 'Try the Cademio demo', href: 'https://www.cademio.app/' },
  },
  {
    id: 'gender-violence-project',
    title: 'The Gender Violence Project',
    meta: 'Nonprofit website · Icarian Software Solutions',
    summary:
      'Resource and outreach site for a coalition of ASU law students — designed so crisis hotlines and a quick-exit button are always one glance away.',
    tags: ['UI/UX design', 'Next.js', 'Vercel'],
    image: {
      src: '/images/work/gvp-home.webp',
      alt: 'The Gender Violence Project homepage with an emergency hotline bar, Quick Exit button, and the headline “Supporting Survivors. Advocating for Change.”',
      width: 1440,
      height: 900,
    },
    live: { label: 'Visit website', href: 'https://www.thegenderviolenceproject.com/' },
  },
  {
    id: 'cybersweeper',
    title: 'CyberSweeper',
    meta: 'Browser game · Built for fun',
    summary: 'Minesweeper with a neon terminal look — four grid sizes, four difficulty levels, and a live timer.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    image: {
      src: '/images/work/cybersweeper-board.webp',
      alt: 'A CyberSweeper game in progress: a dark 12 by 12 grid with glowing green numbers, a timer, and a mine counter.',
      width: 880,
      height: 690,
    },
    live: { label: 'Play CyberSweeper', href: 'https://jugooch.github.io/Cybersweeper/' },
    source: { label: 'Source', href: 'https://github.com/Jugooch/Cybersweeper' },
  },
];

export interface Experience {
  company: string;
  role: string;
  type?: 'Part-time' | 'Contract';
  start: string;
  end: string;
  highlights: string[];
  /** Ids from `projects` that came out of this role */
  projects?: string[];
}

export const experience: Experience[] = [
  {
    company: 'Icarian Software Solutions LLC',
    role: 'Founder & Lead Software Engineer',
    type: 'Part-time',
    start: 'Jul 2025',
    end: 'Present',
    highlights: [
      "Design, develop, and deploy full-stack web and mobile applications, owning product development from initial concept and UX design through implementation and production.",
      "Build user-facing applications using Next.js, Vue.js, Flutter, and Tailwind CSS, with backend integrations including Supabase, Firebase, and Stripe.",
      "Designed and launched a production website for nonprofit client The Gender Violence Project, translating client requirements into a complete customer-facing experience.",
      "Prototype and iterate on application experiences using Figma, modern frontend frameworks, agentic coding (Claude Code, Codex, Deepseek), and user feedback.",
    ],
    projects: ['contrack', 'cademio', 'gender-violence-project'],
  },
  {
    company: 'Legends Global',
    role: 'Full-Stack E-Commerce Developer',
    start: 'Sep 2025',
    end: 'Dec 2026',
    highlights: [
      "Developed and maintained a multi-tenant e-commerce platform supporting 100+ storefronts for global clients including Real Madrid, FIFA, and Borussia Dortmund, using Next.js, TypeScript, and Java microservices.",
      "Built and maintained production application features across the frontend and backend, integrating user-facing functionality with enterprise services and APIs.",
      "Collaborated directly with clients to understand product requirements, identify usability and technical issues, and translate business needs into actionable engineering work.",
      "Took on day-to-day leadership of a nine-person engineering and support team, prioritizing development work and reducing the active backlog from 100+ issues to approximately 10.",
    ],
  },
  {
    company: 'Vortex Computation',
    role: 'Software Developer',
    type: 'Contract',
    start: 'Sep 2025',
    end: 'Mar 2026',
    highlights: [
      "Designed and developed a custom scheduling application using Power Apps and Microsoft Dataverse, replacing an Excel-based workflow with an interactive drag-and-drop calendar.",
      "Translated client workflows and requirements into a centralized scheduling interface supporting day-to-day business operations.",
      "Collaborated with a three-person engineering team to develop and deliver a client-facing Next.js application, contributing across design, development, and deployment.",
    ],
  },
  {
    company: 'ClarityLA',
    role: 'Founding Engineer',
    type: 'Part-time',
    start: 'Sep 2024',
    end: 'Jun 2025',
    highlights: [
      "Led early product design and full-stack development of an AI-powered EdTech platform, translating educational goals into functional user experiences.",
      "Developed the majority of the application using Next.js, Python, Supabase, and Vercel, owning implementation across frontend and backend systems.",
      "Worked directly with the founding team on product strategy, UX decisions, and the technical foundation for future development.",
    ],
  },
  {
    company: 'Reynolds and Reynolds',
    role: 'Software Developer',
    start: 'Aug 2024',
    end: 'May 2025',
    highlights: [
      "Developed full-stack features for Auto Vision, a dealership inventory and sales platform, using Vue.js, C#, and backend API integrations.",
      "Led UX design and implementation of an AI-powered chatbot and messaging experience for interactive product showcases, earning the Team MVP award.",
      "Collaborated within an Agile engineering team on feature development, code reviews, debugging, and continuous product improvements.",
    ],
  },
  {
    company: 'ClearStack AI',
    role: 'UI/UX Developer',
    type: 'Contract',
    start: 'May 2024',
    end: 'Dec 2024',
    highlights: [
      "Designed and developed user-facing application interfaces using Figma and Vue.js, translating client requirements into functional frontend experiences.",
      "Created interactive prototypes and refined interface designs in collaboration with clients and engineers.",
      "Developed and implemented the company's production landing page, owning both the visual design and frontend development.",
      "Contributed to CI/CD workflows and explored AI integrations to improve application experiences.",
    ],
  },
  {
    company: 'Kinective (formerly CFM)',
    role: 'Software Development Intern',
    start: 'Oct 2022',
    end: 'Aug 2023',
    highlights: [
      "Developed application features using Vue.js and Java Spring Boot, connecting banking hardware, backend services, and frontend teller applications.",
      "Built an internal automated QA tool using Java and Vue.js to streamline testing workflows.",
      "Collaborated with a four-person team to establish a reusable Figma design system supporting consistent application interfaces.",
    ],
  },
];

/** Roles shown in full; the rest render as a compact "Earlier" list. */
export const FEATURED_EXPERIENCE_COUNT = 4;

export const skills = [
  { category: 'Languages', items: ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'C#', 'Java', 'Python', 'SQL'] },
  { category: 'Frontend', items: ['React', 'Next.js', 'Vue.js', 'Tailwind CSS'] },
  { category: 'Backend & Data', items: ['Spring Boot', 'ASP.NET', 'REST APIs', 'PostgreSQL'] },
  { category: 'Cloud & DevOps', items: ['Git', 'Azure', 'Vercel'] },
  { category: 'Design & UX', items: ['Figma', 'UI/UX Design', 'Design Systems'] },
  { category: 'AI', items: ['Claude Code', 'Codex', 'Deepseek'] },
];

export const education = [
  {
    school: 'Grand Canyon University',
    degree: 'B.S. in Software Development, Minor in Web Design',
    honors: 'Summa cum laude · Honors · Dean’s List · President’s Scholarship · Resident Assistant',
  },
  {
    school: 'Hill College',
    degree: 'A.A. in Computer Science',
    honors: 'Honors · President’s List · Baseball Scholarship',
  },
];

export type SkillCategory = {
  name: string
  skills: string[]
}

export type Experience = {
  company: string
  role: string
  location: string
  period: string
  description: string
  responsibilities: string[]
  tech: string[]
  highlight: string
}

export type Project = {
  id: string
  title: string
  tagline: string
  description: string
  tech: string[]
  image?: string
  live?: string
  github?: string
  featured: boolean
}

export type Education = {
  school: string
  degree: string
  location: string
  period: string
  grade: string
}

export type Certification = {
  name: string
  issuer: string
  year: string
}

export const USER = {
  name: "Arumuga Raja P",
  title: "Full-Stack Developer",
  titleFr: "Développeur Full-Stack",
  bio:
    "I build modern, performant web experiences with a passion for clean code, 3D interactions, and international-grade design. Currently crafting production wellness & e-commerce platforms at StejasSYS.",
  email: "arumugarajaap@gmail.com",
  phone: "+91-7397165773",
  location: "Tirunelveli, Tamil Nadu, India",
  github: "https://github.com/Arumuga-Raja-p",
  linkedin: "https://www.linkedin.com/in/arumuga-raja-p-401934251",
  resume: "/resume.pdf",
  avatar: "/profile.png",
  social: {
    github: "https://github.com/Arumuga-Raja-p",
    linkedin: "https://www.linkedin.com/in/arumuga-raja-p-401934251",
    email: "mailto:arumugarajaap@gmail.com",
  },
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "HTML5", "CSS3"],
  },
  {
    name: "Frameworks",
    skills: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "Redux",
      "React Query",
      "Tailwind CSS",
      "Material UI",
      "Shadcn UI",
    ],
  },
  {
    name: "Databases",
    skills: ["PostgreSQL (Supabase)", "MongoDB", "MySQL", "Prisma ORM"],
  },
  {
    name: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "REST APIs",
      "Razorpay",
      "Sanity CMS",
      "Directus CMS",
      "Cursor",
      "Claude",
      "ChatGPT",
    ],
  },
  {
    name: "Soft Skills",
    skills: [
      "Problem-Solving",
      "Team Player",
      "Quick Learner",
      "Adaptability",
      "Debugging",
    ],
  },
]

export const EXPERIENCE: Experience[] = [
  {
    company: "StejasSYS Private Limited",
    role: "Associate Software Engineer (Full-Stack Developer)",
    location: "Remote / India",
    period: "October 2025 – Present",
    description:
      "Contributed to Mahasya, a production wellness and e-commerce platform delivering health assessments, treatment plans, subscriptions, product purchases, doctor consultation booking, authentication, notifications, and CMS content.",
    responsibilities: [
      "Built responsive frontends and backend APIs",
      "Integrated Razorpay payments",
      "Worked with PostgreSQL, Prisma, Supabase and Directus CMS",
      "Handled debugging, performance optimization and staging/production deployments",
    ],
    tech: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "Supabase",
      "Razorpay",
      "React Query",
    ],
    highlight: "Production wellness & e-commerce platform with Razorpay payments",
  },
  {
    company: "ICANIO Technologies",
    role: "Front-End Development Intern",
    location: "India",
    period: "July 2024 – August 2024",
    description:
      "Developed a task management application with task creation, editing, deadlines, progress tracking and category management, with a responsive UI.",
    responsibilities: [
      "Built task management app (CRUD, deadlines, progress tracking, categories)",
      "Created a responsive UI with Redux state management",
    ],
    tech: ["React.js", "Redux", "Material UI (MUI)", "JavaScript"],
    highlight: "Task Management App with Redux + MUI",
  },
]

export const PROJECTS: Project[] = [
  {
    id: "real-estate-crm",
    title: "Real Estate CRM",
    tagline: "Full-Stack Application",
    description:
      "Lead management with a seven-stage sales pipeline, property inventory, booking management, dashboards and follow-up tracking. Role-based access and database transactions prevent duplicate property bookings.",
    tech: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    live: "https://github.com/Arumuga-Raja-p",
    github: "https://github.com/Arumuga-Raja-p",
    featured: true,
  },
  {
    id: "vinspire",
    title: "Vinspire",
    tagline: "Interior Design Website",
    description:
      "Responsive website for an interior design business with Sanity CMS for content management.",
    tech: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "Material UI",
      "React Bits",
    ],
    live: "https://www.vinspire.com.sg",
    featured: true,
  },
  {
    id: "green-homes",
    title: "Green Homes Property",
    tagline: "Real Estate Website",
    description:
      "Responsive website sections and user interfaces with dynamic content managed through Sanity CMS.",
    tech: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
      "Material UI",
      "React Bits",
    ],
    live: "https://www.greenhomesproperty.com",
    featured: false,
  },
  {
    id: "student-management",
    title: "Student Management System",
    tagline: "Full-Stack Application",
    description:
      "Full-stack app with responsive UI and REST APIs for student records and marks, with CRUD operations and database integration.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "PostgreSQL"],
    github: "https://github.com/Arumuga-Raja-p",
    featured: false,
  },
]

export const EDUCATION: Education[] = [
  {
    school: "SCAD College of Engineering and Technology",
    degree: "Bachelor of Engineering - Computer Science and Engineering",
    location: "Tirunelveli, Tamil Nadu",
    period: "March 2021 – May 2025",
    grade: "CGPA: 7.0/10",
  },
  {
    school: "Nivedhitha Matric Higher Secondary School",
    degree: "Higher Secondary Certificate (HSC)",
    location: "Palayapettai, Tirunelveli",
    period: "March 2020 – March 2021",
    grade: "Percentage: 84%",
  },
  {
    school: "Nivedhitha Matric Higher Secondary School",
    degree: "Secondary School Leaving Certificate (SSLC)",
    location: "Palayapettai, Tirunelveli",
    period: "March 2018 – March 2019",
    grade: "Percentage: 86%",
  },
]

export const CERTIFICATIONS: Certification[] = [
  { name: "Cloud Computing", issuer: "NPTEL Online Certification Course", year: "" },
]

/* ------------------------------------------------------------------ */
/* Reference-style portfolio content                                   */
/* ------------------------------------------------------------------ */

export const TECH_STACK: string[] = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "PostgreSQL",
  "Prisma",
  "Supabase",
  "Express.js",
  "MongoDB",
  "Razorpay",
  "Redux",
  "React Query",
  "Sanity CMS",
  "Directus CMS",
  "Shadcn UI",
]

export type SkillLevel = {
  name: string
  level: number
  logo: string
}

export type SkillGroup = {
  title: string
  skills: SkillLevel[]
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Frontend",
    skills: [
      { name: "React.js", level: 92, logo: "react" },
      { name: "Next.js", level: 90, logo: "next" },
      { name: "TypeScript", level: 88, logo: "ts" },
      { name: "JavaScript", level: 90, logo: "js" },
      { name: "Tailwind CSS", level: 88, logo: "tailwind" },
    ],
  },
  {
    title: "Backend & Data",
    skills: [
      { name: "Node.js", level: 86, logo: "node" },
      { name: "Express.js", level: 84, logo: "express" },
      { name: "PostgreSQL & Supabase", level: 87, logo: "postgres" },
      { name: "Prisma ORM", level: 84, logo: "prisma" },
      { name: "MongoDB & MySQL", level: 78, logo: "mongo" },
    ],
  },
  {
    title: "Product & Tools",
    skills: [
      { name: "Redux & React Query", level: 85, logo: "redux" },
      { name: "Razorpay Payments", level: 82, logo: "razorpay" },
      { name: "Sanity & Directus CMS", level: 86, logo: "sanity" },
      { name: "Git & GitHub", level: 90, logo: "git" },
      { name: "REST APIs & Debugging", level: 88, logo: "api" },
    ],
  },
]

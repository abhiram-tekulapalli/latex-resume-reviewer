/**
 * @file src/utils/sampleData.ts
 * @description Preset sample resume data for quick demonstration and testing.
 */

import { ResumeData } from '../types.js';

export const SAMPLE_RESUME_DATA: ResumeData = {
  personalInfo: {
    fullName: 'Alex Rivera',
    email: 'alex.rivera@example.com',
    phone: '+1 (555) 234-5678',
    location: 'San Francisco, CA',
    linkedIn: 'https://linkedin.com/in/alexrivera-dev',
    gitHub: 'https://github.com/alexrivera',
    portfolio: 'https://alexrivera.dev',
    summary: 'Full-stack software engineer with 4+ years of experience designing high-throughput web applications, microservices, and distributed cloud systems. Passionate about developer tooling, performance optimization, and open-source software.',
  },
  education: [
    {
      id: 'edu-1',
      institution: 'University of California, Berkeley',
      degree: 'B.S.',
      field: 'Computer Science',
      startDate: 'Aug 2018',
      endDate: 'May 2022',
      gpa: '3.88 / 4.0',
      relevantCoursework: 'Data Structures, Operating Systems, Database Systems, Distributed Systems, Computer Networks',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'Vortex Tech Cloud',
      role: 'Senior Software Engineer',
      startDate: 'Jun 2022',
      endDate: 'Present',
      location: 'San Francisco, CA',
      description: 'Core Backend Platform Team',
      bulletPoints: [
        'Architected real-time API gateway handling over 12M daily requests with 99.99% uptime using Node.js and Redis.',
        'Migrated monolithic database to distributed PostgreSQL cluster, reducing query latency by 42%.',
        'Spearheaded CI/CD automated deployment pipelines with Docker and Kubernetes, cutting deploy times from 45 min to 6 min.',
        'Mentored 4 junior engineers and conducted code reviews across 3 cross-functional product squads.',
      ],
    },
    {
      id: 'exp-2',
      company: 'Pulse Labs Inc',
      role: 'Software Engineering Intern',
      startDate: 'May 2021',
      endDate: 'Aug 2021',
      location: 'Palo Alto, CA',
      description: 'Frontend Infrastructure',
      bulletPoints: [
        'Developed interactive analytics dashboard in React and TypeScript used by 50,000 active enterprise users.',
        'Optimized bundle size by 35% through dynamic code splitting and lazy component loading.',
      ],
    },
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'OpenResume AI Compiler',
      description: 'Distributed LaTeX resume compilation service powering instant browser previews.',
      technologies: ['TypeScript', 'Express', 'Tectonic', 'Docker', 'React'],
      link: 'https://github.com/alexrivera/openresume-ai',
      bulletPoints: [
        'Engineered sandboxed execution engine using Tectonic for fast, secure LaTeX-to-PDF compilation in sub-500ms.',
        'Implemented AI keyword matching algorithm comparing job descriptions against candidate resume skills.',
      ],
    },
    {
      id: 'proj-2',
      name: 'FastKV Cache Engine',
      description: 'Lightweight in-memory key-value cache built in Go with Raft consensus protocol.',
      technologies: ['Go', 'Raft', 'gRPC', 'Protobuf'],
      link: 'https://github.com/alexrivera/fastkv',
      bulletPoints: [
        'Implemented distributed log replication maintaining strict fault tolerance across 5 storage nodes.',
      ],
    },
  ],
  skills: {
    languages: ['JavaScript', 'TypeScript', 'Python', 'Go', 'SQL', 'C++'],
    frameworks: ['React', 'Next.js', 'Express', 'Node.js', 'FastAPI', 'Tailwind CSS'],
    databases: ['PostgreSQL', 'Redis', 'MongoDB'],
    tools: ['Git', 'Docker', 'Kubernetes', 'Webpack', 'Vite', 'Tectonic LaTeX'],
    cloud: ['AWS (ECS, S3, Lambda)', 'GCP Cloud Run', 'Vercel'],
    other: ['RESTful APIs', 'GraphQL', 'System Design', 'CI/CD Pipelines'],
  },
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Solutions Architect -- Associate',
      issuer: 'Amazon Web Services',
      date: 'Dec 2023',
      url: 'https://aws.amazon.com/verification',
    },
  ],
};

export const SAMPLE_JOB_DESCRIPTION = `
Position: Senior Full-Stack Software Engineer
Location: San Francisco, CA / Remote

About the Role:
We are seeking an exceptional Senior Full-Stack Software Engineer to build our next-generation cloud developer platforms. You will work closely with product managers and architects to design scalable microservices and intuitive web interfaces.

Key Responsibilities:
- Design and maintain high-volume REST and GraphQL APIs in TypeScript and Node.js or Python.
- Build responsive, accessible frontends using React and modern CSS tools.
- Manage infrastructure using AWS (ECS, Lambda) and Kubernetes with Docker.
- Drive database schema optimizations for PostgreSQL and Redis caching.
- Write clean, unit-tested code and participate in code reviews.

Required Qualifications:
- 3+ years of professional full-stack development experience.
- Strong proficiency in JavaScript/TypeScript, React, Node.js, and SQL.
- Direct experience with Docker, CI/CD, and AWS cloud deployment.
- Passion for software design patterns, performance tuning, and developer tooling.
`;

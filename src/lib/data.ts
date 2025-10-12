import {
  Code,
  Paintbrush,
  Smartphone,
  BarChart,
  Server,
  Cloud,
  Terminal,
  Cpu,
  Database,
  GitBranch,
  Linkedin,
  Github,
  Twitter,
} from 'lucide-react';

export const projects = [
  {
    id: 1,
    title: 'Project Alpha',
    description:
      'A cutting-edge web application developed using the latest technologies to deliver a seamless user experience. This project focuses on performance and scalability.',
    image: 'project-1',
    tags: ['React', 'Node.js', 'PostgreSQL', 'TypeScript'],
  },
  {
    id: 2,
    title: 'Project Beta',
    description:
      'An innovative mobile-first platform designed to connect users in a new and exciting way. Features real-time data synchronization and a highly interactive UI.',
    image: 'project-2',
    tags: ['Next.js', 'Firebase', 'Tailwind CSS'],
  },
  {
    id: 3,
    title: 'Project Gamma',
    description:
      'A comprehensive e-commerce solution with a custom CMS and integrated payment gateways. Built for high traffic and a large product catalog.',
    image: 'project-3',
    tags: ['Vue.js', 'GraphQL', 'Stripe'],
  },
  {
    id: 4,
    title: 'Project Delta',
    description:
      'A data visualization dashboard that processes and displays complex datasets in an intuitive and interactive manner, helping businesses make informed decisions.',
    image: 'project-4',
    tags: ['D3.js', 'Python', 'Flask'],
  },
  {
    id: 5,
    title: 'Project Epsilon',
    description:
      'A corporate website redesign focused on modernizing the brand identity and improving user engagement through compelling visuals and animations.',
    image: 'project-5',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'],
  },
  {
    id: 6,
    title: 'Project Zeta',
    description:
      'An internal tool for project management, featuring a Kanban board, task tracking, and team collaboration functionalities.',
    image: 'project-6',
    tags: ['Angular', 'Java', 'Spring Boot'],
  },
];

export const services = [
  {
    title: 'Web Development',
    description: 'Building responsive, high-performance websites and web applications tailored to your needs.',
    icon: Code,
  },
  {
    title: 'UI/UX Design',
    description: 'Creating intuitive and visually stunning user interfaces that enhance user engagement and satisfaction.',
    icon: Paintbrush,
  },
  {
    title: 'Mobile App Development',
    description: 'Developing native and cross-platform mobile applications for both iOS and Android platforms.',
    icon: Smartphone,
  },
];

export const skills = [
  { name: 'React', icon: Code },
  { name: 'Next.js', icon: Code },
  { name: 'Node.js', icon: Server },
  { name: 'TypeScript', icon: Terminal },
  { name: 'Python', icon: Cpu },
  { name: 'Databases', icon: Database },
  { name: 'DevOps', icon: Cloud },
  { name: 'Git', icon: GitBranch },
];

export const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/KrishanuGharami',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/krishanugharami/',
    icon: Linkedin,
  },
  {
    name: 'Twitter',
    url: '#',
    icon: Twitter,
  },
];

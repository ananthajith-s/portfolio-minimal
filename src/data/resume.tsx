import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Typescript } from "@/components/ui/svgs/typescript";

export const DATA = {
  name: "Ananthajith S",
  initials: "AS",
  url: "https://portfolio-minimal.ananthajithsaji.workers.dev/",
  location: "Wayanad, Kerala, India",
  locationLink: "https://www.google.com/maps/place/Wayanad,+Kerala,+India",
  description:
    "Backend Developer focused on building secure, high-performance REST APIs with Node.js and MySQL.",
  summary:
    "Backend Developer with a B.Tech in Information Technology and hands-on experience delivering production REST APIs for educational institutions. Currently a Full Stack Developer Intern at [MusB Research](https://www.linkedin.com/company/musb-res/home/). I work primarily with Node.js, TypeScript, and MySQL — from designing 45+ table schemas and encrypted student data to implementing FIDO2/WebAuthn passwordless login, FFmpeg audio streaming, and idempotent endpoints. I care about clean architecture, security, and APIs that hold up under load.",
  avatarUrl: "/profile.jpg",
  skills: [
    { name: "TypeScript", icon: Typescript },
    { name: "JavaScript", icon: undefined },
    { name: "Python", icon: Python },
    { name: "SQL", icon: undefined },
    { name: "HTML/CSS", icon: undefined },
    { name: "Node.js", icon: Nodejs },
    { name: "Express.js", icon: undefined },
    { name: "MySQL", icon: undefined },
    { name: "Cloud Firestore", icon: undefined },
    { name: "RESTful APIs", icon: undefined },
    { name: "API Integration (Resend)", icon: undefined },
    { name: "Git", icon: undefined },
    { name: "GitHub", icon: undefined },
    { name: "VS Code", icon: undefined },
    { name: "ServiceNow", icon: undefined },
    { name: "Hostinger", icon: undefined },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "ananthajith.prof@gmail.com",
    tel: "+919207163254",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/ananthajith-s",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/ananthajith-s",
        icon: Icons.linkedin,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: "mailto:ananthajith.prof@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "MusB Research",
      href: "https://www.linkedin.com/company/musb-res/home/",
      badges: [],
      location: "",
      title: "Full Stack Developer Intern",
      logoUrl: "/logos/musb-research.webp",
      start: "November 2026",
      end: "Present",
      description:
        "• Currently working as a Full Stack Developer Intern at MusB Research.",
    },
    {
      company: "Badriyya Academy",
      href: "https://academy.badriyya.org",
      badges: [],
      location: "Wayanad, Kerala",
      title: "Freelance/Contract - Backend Developer",
      logoUrl: "/logos/badriyya-academy.png",
      start: "August 2026",
      end: "September 2026",
      description:
        "• Built a modular REST API with Node.js and TypeScript, using a generic Firestore repository layer with atomic transactions.\n• Integrated FIDO2 and WebAuthn standards with SimpleWebAuthn to enable passwordless biometric logins and role-based access control.\n• Engineered an audio streaming pipeline using FFmpeg chunking and HTTP 206 Range requests with hotlink protection.\n• Secured student data with AES-256-GCM encryption and constant-time HMAC comparisons to stop timing attacks.\n• Implemented idempotency middleware with automatic expiration to prevent duplicate submissions during network retries.",
    },
    {
      company: "Badriyya Women's College",
      href: "https://badriyya.org",
      badges: [],
      location: "Wayanad, Kerala",
      title: "Freelance/Contract - Backend Developer",
      logoUrl: "/logos/badriyya-womens-college.webp",
      start: "May 2026",
      end: "July 2026",
      description:
        "• Built a REST API for 4 user types (Admin, Staff, Teachers, 400+ Students) with session authentication, role-based access control, and parameterized queries to block SQL injection.\n• Designed fee management system: load-tested with K6 at 150 concurrent users, sustained 9ms average response time with 0% error rate using connection pooling and transactions.\n• Encrypted sensitive data (PAN, Aadhaar, bank accounts) with AES-256-CBC. Decryption only happens server-side when authorized — no data leaves unencrypted.\n• Built a 45+ table schema to track student lifecycles: promotions, graduations, multi-term fees. Cascading deletes and dependency checks prevent orphaned records.\n• Wrote user guides for office staff, teachers and admin portals. Documented database schema and deployment README.",
    },
    {
      company: "Solnex Technologies",
      href: "",
      badges: [],
      location: "Bengaluru, India (Remote)",
      title: "ITSM Trainee",
      logoUrl: "/logos/solnex.webp",
      start: "April 2025",
      end: "January 2026",
      description:
        "• Trained in ITSM and ITIL-aligned processes (Incident Management, Change Enablement, Problem Management) on ServiceNow platform.\n• Developed client-side and server-side scripting skills including UI Policies, Client Scripts, form validation, and GlideAjax for asynchronous processing.\n• Built automated workflows and database queries (GlideRecord) to streamline incident routing and escalation logic.",
    },
  ],
  education: [
    {
      school: "College of Engineering Thalassery",
      href: "https://www.cethalassery.ac.in/",
      degree: "Bachelor of Technology in Information Technology",
      logoUrl: "/logos/college-of-engineering-thalassery.png",
      start: "2021",
      end: "2025",
    },
  ],
  projects: [
    {
      title: "Badriyya Academy",
      href: "https://academy.badriyya.org",
      dates: "August 2026 - September 2026",
      active: true,
      description:
        "Modular REST API for an academy platform with passwordless FIDO2/WebAuthn login, role-based access control, and secure student data. Includes an FFmpeg-powered audio streaming pipeline using HTTP 206 Range requests, AES-256-GCM encryption, and idempotency middleware to prevent duplicate submissions.",
      technologies: [
        "Node.js",
        "TypeScript",
        "Cloud Firestore",
        "WebAuthn",
        "FFmpeg",
        "REST APIs",
      ],
      links: [
        {
          type: "Website",
          href: "https://academy.badriyya.org",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Badriyya Women's College",
      href: "https://badriyya.org",
      dates: "May 2026 - July 2026",
      active: true,
      description:
        "REST API serving 4 user types (Admin, Staff, Teachers, and 400+ Students) with session authentication and role-based access control. Features a 45+ table student lifecycle schema, AES-256-CBC encryption for sensitive records, and a fee management system load-tested with K6 at 150 concurrent users.",
      technologies: [
        "Node.js",
        "Express.js",
        "MySQL",
        "REST APIs",
        "K6",
      ],
      links: [
        {
          type: "Website",
          href: "https://badriyya.org",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
} as const;

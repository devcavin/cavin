/**
 * © 2025 Cavin
 * MIT License – https://opensource.org/licenses/MIT
 * Repo: https://github.com/devcavin/cavin
 */

export const personalInfo = {
  name: "Cavin Larry",
  role: "Network Technician | OSP Fibre & IP Networks",
  tagline: "Field network technician with a software engineering background. I maintain fibre infrastructure, understand IP networks, and build tooling around the problems I encounter in the field.",
  email: "cavinlarry001@gmail.com",
  location: "Nairobi, Kenya",
  phone: "+254 798 941735",

  social: {
    github: "https://github.com/devcavin",
    gitlab: "https://gitlab.com/devcavin",
    linkedin: "https://www.linkedin.com/in/devcavin",
    twitter: "https://x.com/devcavin",
    reddit: "https://reddit.com/devcavin",
    instagram: "https://instagram.com/devcavin",
    twitch: "https://twitch.tv/devcavin",
    youtube: "https://youtube.com/@devcavin",
    portfolio: "https://devcavin.vercel.app",
  }
};

export const about = {
  paragraphs: [
    "I am a Network Technician based in Nairobi with active field experience deploying and maintaining aerial fibre infrastructure across live ISP environments in Kenya. My day-to-day work is physical and operational — cable laying, fusion splicing, OTDR testing, fault resolution, on-call fault response, and keeping subscriber networks running across Meru County.",
    "Before and alongside field work I built a background in software engineering. I have built backend systems in Kotlin and Java with Spring Boot, built React and TypeScript frontends, integrated Kenyan payment APIs (M-Pesa Daraja and CB Konnect) in sandbox environments, and developed NetInsight — a network observability REST API born directly from problems I encountered as a field technician. That software background shapes how I think about networks: I understand what sits behind the monitoring dashboards and I approach fault isolation with an engineer's instinct for what the data means.",
    "Earlier I interned as an ICT Support Technician at Nairobi City Water and Sewerage Company, supporting 200+ staff and taking part in monitoring branch network connectivity with PRTG, escalating outages and documenting them with timestamps. That grounded my understanding of how enterprise IT and network operations work day to day.",
    "I am currently deepening my understanding of distributed systems and network programming, working through the foundations of how large-scale infrastructure communicates, fails, and recovers. I also serve as a Postman Student Leader, running API workshops and mentoring developers across Kenya."
  ]
};

export const experiences = [
  {
    period: "Sep 2026 — Nov 2026",
    company: "WECONNECT WIFI",
    companyUrl: "",
    role: "Network Technician",
    description: "Returned to WeConnect WiFi for a second stint as a Network Technician, working on live aerial fibre deployments and fault resolution across subscriber networks in Meru County, including on-call fault response.",
    technologies: ["OSP Fibre", "Fusion Splicing", "OTDR", "Aerial Cable Laying", "Fault Resolution", "On-call Response"]
  },
  {
    period: "July 2026 — Aug 2026",
    company: "Lindavi Engineering Limited",
    companyUrl: "",
    role: "Fiber Infrastructure Deployment Technician",
    description: "Responsible for deploying enterprise fiber optic infrastructure, including fiber backbone installation, fusion splicing, fiber termination, installation of Fiber Access Terminals (FATs), Fiber Distribution Terminals(FDTs), Access Terminal Boxes (ATBs), splice closures, and optical distribution components. Performed optical testing, quality assurance, documentation, and commissioning to ensure infrastructure met project specifications prior to network activation.",
    technologies: ["OSP Fibre", "Fusion Splicing", "Aerial Cable Laying", "Field Documentation"]
  },
  {
    period: "Feb 2026 — July 2026",
    company: "E-NETHUB CONNECTIONS",
    companyUrl: "https://www.linkedin.com/company/e-nethubconnections",
    role: "Network Technician",
    description: "Deploying and maintaining aerial fibre infrastructure across a growing ISP network serving 750+ subscribers across 100+ access points in Meru County. Responsible for full installation delivery from cable laying and fusion splicing through to OTDR quality testing and customer handover. Identifying and resolving field faults, providing on-call fault response (mostly on weekends), maintaining per-site splice records and route documentation, and coordinating on-site resolutions with minimal escalation.",
    technologies: ["OSP Fibre", "Fusion Splicing", "OTDR", "Aerial Cable Laying", "Fault Resolution", "Field Documentation"]
  },
  {
    period: "Sep 2025 — Dec 2025",
    company: "WECONNECT WIFI",
    companyUrl: "",
    role: "Network Technician",
    description: "Where my OSP fibre career started. Learned the core discipline under real field conditions — aerial cable laying, fusion splicing, cable termination, and OTDR acceptance testing across live subscriber deployments in Meru County. By the end I could execute a full installation independently from pole to premises and sign off on signal quality before customer handover. Deployed fibre infrastructure across 15+ access points serving 500+ subscribers, and responded to subscriber-reported faults, including on-call response.",
    technologies: ["OSP Fibre", "Fusion Splicing", "OTDR", "Aerial Cable Laying", "Cable Termination", "Signal Testing"]
  },
  {
    period: "May 2024 — Aug 2024",
    company: "Nairobi City Water & Sewerage Company",
    companyUrl: "https://nairobiwater.co.ke",
    role: "ICT Support Technician Intern",
    description: "Provided first-line technical support to 200+ staff across a Microsoft 365 and Active Directory enterprise environment. Shared a rotating intern duty monitoring the connectivity of more than five sub-branch sites using PRTG, escalating outages to supervisors and, through the branch help desk, to upstream network administrators, and documenting each outage with timestamps to support resolution. Configured PCs, printers, and small Layer 3 wireless routers, resolved hardware and software faults, managed user accounts, and produced technical documentation and help desk SOPs.",
    technologies: ["PRTG", "Network Monitoring", "Incident Escalation", "Active Directory", "Microsoft 365", "IT Support"]
  },
  {
    period: "Mar 2024 — Oct 2025",
    company: "Postman Student Program",
    companyUrl: "https://postman.com/student-program/",
    role: "Postman Student Leader",
    description: "Designing and delivering technical workshops on API design, testing, and integration to student developers across Kenya. Built reusable training materials covering REST principles, authentication flows, and error handling. Mentoring peers on API development practices and organising community events in partnership with developer communities across the region.",
    technologies: ["API Development", "Postman", "Community Leadership", "Technical Workshops", "Mentorship"]
  }
];

export const education = [
  {
    period: "Sep 2021 — Oct 2025",
    institution: "Meru University of Science & Technology",
    institutionUrl: "https://must.ac.ke",
    degree: "Bachelor's in Information Technology",
    description: "Comprehensive IT program covering web and mobile application development, database systems, computer networks, software engineering, cloud computing, and cybersecurity. Gained a strong foundation in both software development and infrastructure management.",
    coursework: ["Web & Mobile Development", "Database Systems", "Computer Networks", "Software Engineering", "Cloud Computing", "Cybersecurity"]
  },
  {
    period: "May 2025 — Aug 2025",
    institution: "Teach2Give",
    institutionUrl: "https://teach2give.com",
    degree: "IT Customer Service Bootcamp",
    description: "Professional training in customer communication, problem-solving, and team collaboration. Applied soft skills to improve client interactions and service delivery in technical support environments.",
    coursework: ["Customer Communication", "Problem Solving", "Team Collaboration", "Service Delivery"]
  },
  {
    period: "May 2024 — Dec 2024",
    institution: "Power Learn Project Academy",
    institutionUrl: "https://powerlearnprojectafrica.org",
    degree: "Software Development Bootcamp",
    description: "Intensive bootcamp focused on full-stack development fundamentals. Built practical skills in API integration, database design, and responsive frontend development through hands-on projects.",
    coursework: ["Full-Stack Development", "API Integration", "Database Design", "Responsive UI/UX"]
  }
];


export const projects = [
  {
    title: "Gatelog - Visitor Management System",
    description: "Personal project with no active users, built to practise production-style engineering. REST API backend with two-layer RBAC (Spring Security @PreAuthorize at the HTTP layer, service-layer business rule enforcement), JWT with refresh token rotation, and Flyway-managed migrations consumed by a React and TypeScript SPA. CI/CD via GitHub Actions runs Testcontainers integration tests against a live PostgreSQL instance on every pull request, then builds and pushes a multi-stage Docker image to GHCR, Render and Vercel. Clean code principles across controller, service, and repository layers with documented architecture decisions.",
    technologies: ["Kotlin", "Spring Boot", "JWT", "Spring Security", "PostgreSQL", "Docker"],
    links: {
      github: "https://github.com/devcavin/gatelog",
      live: "https://gatelogapp.vercel.app",
      demo: null
    },
    image: "/images/projects/gatelog.png",
    featured: true
  },
  {
    title: "Fortspring Authentication System",
    description: "Personal project. Built a modular backend authentication system using Kotlin and Spring Boot. Implemented JWT-based stateless authentication, Redis session management, and OAuth2 integration for scalable identity management and secure user access control.",
    technologies: ["Kotlin", "Spring Boot", "JWT", "OAuth2", "Spring Security", "Redis"],
    links: {
      github: "https://github.com/devcavin/fortspring-security",
      live: null,
      demo: null
    },
    image: "/images/projects/fortspring.jpeg",
    featured: false
  },
  {
    title: "Drug Research Platform",
    description: "Personal project. Built a real-time research platform for molecular data analysis and visualization. Developed frontend with Next.js featuring molecular visualization and SMILES notation support. Created Ktor backend with RESTful APIs and WebSocket communication for team collaboration. Integrated NVIDIA MolMIn AI for protein modeling.",
    technologies: ["Next.js", "React", "Ktor", "AI/ML", "WebSocket", "Molecular Visualization"],
    links: {
      github: "https://github.com/devcavin/protein-binding",
      live: null,
      demo: null
    },
    image: "/images/projects/protein-binding.jpg",
    featured: true
  },
  {
    title: "E-commerce Backend API",
    description: "Personal project. Built a comprehensive backend API for e-commerce operations including product catalog, shopping cart, and order management. Developed RESTful endpoints for user authentication, product CRUD operations, and payment processing. Implemented inventory tracking, order workflows, and containerized with Docker.",
    technologies: ["Kotlin", "Ktor", "PostgreSQL", "REST API", "Docker", "JSON"],
    links: {
      github: "https://github.com/devcavin/brightside",
      live: null,
      demo: null
    },
    image: "/images/projects/ecommerce.jpeg",
    featured: false
  },
  {
    title: "Customer Service Dashboard",
    description: "Personal project. Built an internal ticketing system for managing ICT service requests and support tickets. Developed REST API backend with full CRUD operations for ticket management. Created responsive frontend interface for helpdesk workflows and communication logs using modern web technologies.",
    technologies: ["Ktor", "FastAPI", "JavaScript", "HTML/CSS", "Supabase", "PostgreSQL", "REST API"],
    links: {
      github: "https://github.com/devcavin/customer-service-learning",
      live: null,
      demo: null
    },
    image: "/images/projects/customer-learning.jpg",
    featured: false
  },
  {
    title: "Health Information Management System",
    description: "Personal project. Built a web application for managing patient health records with CRUD operations and user authentication. Developed RESTful API backend in Kotlin/Ktor for structured health data management. Implemented security measures to protect patient data.",
    technologies: ["Kotlin", "Ktor", "SQLite", "REST API", "JavaScript", "HTML/CSS"],
    links: {
      github: "https://github.com/devcavin/HealthInfoSystem",
      live: null,
      demo: "https://github.com/devcavin/HealthInfoSystem/blob/main/docs/HealthInfoSystem_Demo.mp4"
    },
    image: null,
    featured: false
  },
  {
    title: "Personal Portfolio",
    description: "Built a web application for my personal portfolio.",
    technologies: ["Next.js", "React", "TypeScript", "TailwindCSS"],
    links: {
      github: "https://github.com/devcavin/cavin",
      live: "https://devcavin.vercel.app",
      demo: null
    },
    image: "/images/projects/personal-portfolio.png",
    featured: false
  },
  {
    title: "Pesacore",
    description: "Personal project. ACID-compliant financial transaction backend with double-entry ledger accounting for deposits, withdrawals, and P2P transfers. A deliberate no-rollback audit policy persists failed transactions to the audit trail for financial reconciliation and security review. Centralized exception handler produces consistent JSON error responses across a clean controller, service, and repository layer separation.",
    technologies: ["Kotlin", "Spring Boot", "PostgreSQL", "Docker"],
    links: {
      github: "https://github.com/devcavin/pesa-core",
      live: null,
      demo: null
    },
    image: null,
    featured: false
  },
  {
    title: "SmartSeason Field Monitoring System",
    description: "Personal project. Full-stack application demonstrating end-to-end SDLC delivery – Spring Boot REST API backend consumed by a React and TypeScript SPA. JWT authentication, two-role access model, and strict server-side state machine with lifecycle transition validation. Deployed as a demo on Render (backend) and Vercel (frontend) with Docker Compose locally, demonstrating cross-layer engineering and REST API consumption from a React frontend.",
    technologies: ["Kotlin", "Spring Boot", "React", "TypeScript", "PostgreSQL", "Docker", "Tailwind CSS"],
    links: {
      github: "https://github.com/devcavin/smartseason-field-monitoring-system",
      live: "https://smartseason-cavin.vercel.app",
      demo: null
    },
    image: "/images/projects/sfms.png",
    featured: true
  },
  {
    title: "Kollect — Merchant Payment Dashboard",
    description: "Personal project. Backend service integrating the Credit Bank CB Konnect API (Balance Inquiry, Account Statement, STK Push) and M-Pesa Daraja for mobile payment processing, tested in sandbox environments. Implements authentication flows and structured error handling across third-party responses.",
    technologies: ["Kotlin", "Spring Boot", "REST Client", "CB Konnect API"],
    links: {
      github: "https://github.com/devcavin/kollect",
      live: null,
      demo: null
    },
    image: null,
    featured: false
  },
  {
    title: "NetInsight — Network Insights REST API",
    description: "Personal project. Containerized REST API exposing structured local and public network interface data across IPv4 and IPv6, bandwidth monitoring, interface statistics, gateway and internet latency checks, and live streaming metrics via SSE. Built directly from real-world network troubleshooting experience in the field — designed around the data a technician actually needs when diagnosing a fault.",
    technologies: ["Kotlin", "Spring Boot", "Docker", "REST API", "SSE"],
    links: {
      github: "https://github.com/devcavin/netinsight",
      live: null,
      demo: null
    },
    image: null,
    featured: false
  },
  {
    title: "BackupTool — Infrastructure Backup Automation",
    description: "Personal project. Automated backup utility with scheduled cron jobs, configurable retention policies, and audit logging for infrastructure configuration files.",
    technologies: ["Java", "Bash", "AWS S3", "Cron", "Docker"],
    links: {
      github: "https://github.com/devcavin/backup-tool",
      live: null,
      demo: null
    },
    image: null,
    featured: false
  }
];


export const siteMetadata = {
  title: `${personalInfo.name} | ${personalInfo.role}`,
  description: personalInfo.tagline,
  siteUrl: "https://devcavin.vercel.app",
  twitterHandle: "devcavin",
};
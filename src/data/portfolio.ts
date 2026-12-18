// All portfolio content lives here. This repo is public: describe skills and ways of working,
// not an employer's internal systems, numbers, or vendors.

export const profile = {
  name: 'Rohit Sharma',
  role: 'DevOps Engineer',
  company: 'SpatialChat',
  location: 'Ghaziabad, Uttar Pradesh, India',
  email: 'rhs.rohitsharma@gmail.com',
  github: 'https://github.com/MrSharma151',
  linkedin: 'https://www.linkedin.com/in/rohit-sharma-b320121a3/',
  headline: "I rebuild production while it's still running.",
  intro:
    "I own infrastructure, releases, and production operations for real-time products. I'm the last check before anything reaches production.",
};

export const navItems = [
  { label: 'How I work', href: '#how-i-work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

// How a change moves from idea to done, in order.
export const process = [
  {
    title: 'Look before I touch',
    detail:
      'Evidence first. I read the logs, the code, and the live config, and learn what normal looks like, before I decide anything.',
  },
  {
    title: 'Prove it somewhere safe',
    detail:
      'The change goes to pre-production first, away from real users and real data, and stays there long enough to misbehave.',
  },
  {
    title: 'Run old beside new',
    detail:
      "When the result has to be right, both versions run side by side until they agree. If they don't, I find out why before anyone else does.",
  },
  {
    title: 'Ship with a way back',
    detail:
      'Each change is kept narrow, goes out when traffic is low, sits behind a switch where possible, and has a rollback path. The old version stays ready until the new one has earned its place.',
  },
  {
    title: 'Leave it quieter',
    detail:
      "I measure the result against where it started, tell the team in plain words what changed, and remove what's no longer needed. If something slipped through, it gets an alert.",
  },
];

export const aboutLead =
  "I take over systems that can't be switched off, put them in code, and make them recoverable.";

export const about = [
  'When the problem is in the application, I fix it there too, whether that means a memory leak, a slow query, or a frontend bug.',
  'I came to DevOps from full-stack development, by way of enterprise cloud modernization at DXC Technology. I read the code before I blame the cluster.',
  "I also write things down: plain notes for teammates who aren't technical, and runbooks and specs for the ones who are.",
];

export const certification = 'Microsoft Certified: Azure Fundamentals (AZ-900)';

export const education = {
  degree: 'B.Tech, Computer Science & Engineering',
  school: 'Noida Institute of Engineering & Technology',
  period: '2019 – 2023',
};

export const experiences = [
  {
    title: 'DevOps Engineer',
    company: 'SpatialChat',
    location: 'Gurugram, India (hybrid)',
    period: 'April 2026 – Present',
    description:
      'I own infrastructure, releases, and production operations, working directly with developers, product, and support.',
    highlights: [
      'Run production releases end to end: review, build, roll out at low traffic with automatic rollback, and verify afterwards',
      'Manage Kubernetes and cloud infrastructure as code with Terraform, Helm, and Ansible',
      'Work with backend developers to speed up slow APIs: trace requests, remove repeated queries, add targeted indexes, and measure before and after',
      'Review application changes for reliability and security, and help add safeguards such as rate limits',
      'Set up CI/CD with GitHub Actions, and ship signed macOS and Windows desktop builds with auto-updates',
      'Lead incident response: trace the issue through logs, traces, and heap snapshots, then get the root cause fixed and tested',
      'Build observability with OpenTelemetry, and tune alerts so each one is worth waking up for',
      'Plan migrations and platform changes with staged cutovers, side-by-side validation, and a rollback path',
      'Set up encrypted, off-site backups with documented recovery, and keep access to least privilege',
      'Cut cloud spend by finding what drives the bill, then right-sizing or removing it',
    ],
  },
  {
    title: 'Analyst II – DevOps Engineer',
    company: 'DXC Technology',
    location: 'Chennai, India',
    period: 'September 2024 – April 2026',
    description:
      'Part of a large DevOps team moving enterprise applications to the cloud and into containers, across Azure, AWS, and GCP.',
    highlights: [
      'Built and maintained CI/CD pipelines across multiple environments with Jenkins, GitHub Actions, GitLab CI/CD, and Azure DevOps',
      'Deployed containers and VMs with Docker, Kubernetes (AKS), and Terraform',
      'Helped keep infrastructure and networking secure and highly available',
      'Worked with development and cloud teams to make deployments more reliable and resolve production issues',
    ],
  },
  {
    title: 'Web Developer (Freelance)',
    company: 'Self-employed',
    location: 'Remote',
    period: 'August 2023 – March 2024',
    description:
      'Took small businesses in real estate, retail, and services from a rough idea to a live web application, working directly with the owners.',
    highlights: [
      'Owned each project end to end: requirements, data model, frontend, backend, deployment, and handover',
      'Built React frontends on Node.js and Express APIs, with MySQL schemas designed around how each business works',
      'Designed REST APIs with authentication, validation, and the rules each business needed, such as listings, orders, and bookings',
      'Turned requests from non-technical owners into working features, and explained the trade-offs in plain words',
    ],
  },
];

export interface Project {
  title: string;
  description: string;
  features: string[];
  techStack: string[];
  github: string;
  /** Live URL. The "Live demo" link only appears when this is set. */
  demo?: string;
  /** YouTube video ID for a walkthrough. */
  video?: string;
}

export const projects: Project[] = [
  {
    title: 'Framely on Kubernetes (AKS)',
    description:
      'A production-style GitOps platform that re-architects a legacy-style application for Kubernetes on Azure.',
    features: [
      'Split delivery in two: Jenkins handles CI, Argo CD handles GitOps-based CD',
      'Provisioned the Azure infrastructure with modular Terraform',
      'Set up multi-environment deployments with promotion driven by Git',
      'Added observability with Prometheus, Grafana, and Azure Log Analytics',
    ],
    techStack: ['AKS', 'Docker', 'Terraform', 'Jenkins', 'Argo CD', 'Kustomize', 'Prometheus', 'Grafana', 'Azure Log Analytics'],
    github: 'https://github.com/MrSharma151/framely-mega-devops-aks',
    video: 'UNNiRSG4tmo',
  },
  {
    title: 'Framely on Azure PaaS',
    description:
      'The original full-stack optical e-commerce app on managed Azure services, and the baseline for the Kubernetes version.',
    features: [
      'Built the API backend and the storefront UI',
      'Automated deployments with GitHub Actions',
      'Used managed Azure services for the database, storage, and hosting',
    ],
    techStack: ['ASP.NET Core', 'Next.js', 'Azure App Service', 'Azure SQL', 'Azure Static Web Apps', 'Azure Blob Storage', 'GitHub Actions'],
    github: 'https://github.com/MrSharma151/Framely',
  },
];

export const skills = [
  { title: 'Cloud', items: ['AWS', 'Google Cloud', 'Azure', 'Cloudflare'] },
  { title: 'Platform', items: ['Kubernetes', 'Docker', 'Helm', 'Linux'] },
  { title: 'Infrastructure as code', items: ['Terraform', 'Ansible'] },
  { title: 'Delivery', items: ['GitHub Actions', 'Argo CD', 'Jenkins'] },
  { title: 'Observability', items: ['OpenTelemetry', 'Prometheus', 'Grafana'] },
  { title: 'Code and data', items: ['TypeScript', 'Python', 'PostgreSQL', 'MongoDB'] },
];

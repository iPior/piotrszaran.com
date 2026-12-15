export const designs = [
  ['Lakeside', '/lakeside/'],
  ['Profile', '/profile/'],
  ['Showcase', '/showcase/'],
  ['Notebook', '/notebook/'],
  ['Systems', '/systems/'],
  ['Orbit', '/orbit/'],
  ['Desktop', '/desktop/'],
  ['Library', '/library/'],
  ['Transit', '/transit/'],
  ['After hours', '/desk/'],
  ['Loft', '/loft/'],
  ['Stereo', '/stereo/'],
  ['Portage', '/portage/'],
  ['Rack', '/rack/'],
  ['Hours', '/hours/'],
  ['Keycaps', '/'],
]
export const studio = 'https://studio.pior.ca/'
export const email = 'szaranpiotr@gmail.com'
export const github = 'https://github.com/ipior'
export const linkedin = 'https://www.linkedin.com/in/piotrszaran'
export const resume = '/piotr-szaran-resume.pdf'
export const projects = [
  {
    slug: 'pior-labs',
    name: 'Pior Labs',
    art: 'labs',
    areas: ['Infrastructure', 'Full-stack'],
    summary:
      'A self-hosted platform that gives my household apps a shared login, database infrastructure and automated deployments.',
    stack: ['Docker', 'PostgreSQL', 'Caddy', 'OIDC'],
    date: 'Aug 2026',
    post: 'When One App Became a Platform',
    repo: 'https://github.com/pior-labs',
  },
  {
    slug: 'piorlabs-cookbook',
    name: 'Family Cookbook',
    art: 'book',
    areas: ['AI', 'Full-stack'],
    summary:
      'A recipe book for my wife and me. AI helps us import recipes, plan dinners and turn a week of meals into one grocery list.',
    stack: ['React', 'TypeScript', 'OpenAI', 'MCP'],
    date: 'Oct 2026',
    post: 'Putting Pior Labs to Work',
    repo: 'https://github.com/pior-labs/app-cookbook',
  },
  {
    slug: 'distributed-system-lab',
    name: 'Distributed Systems Lab',
    art: 'nodes',
    areas: ['Infrastructure'],
    summary:
      'A lab for testing how a Go API handles replication, caching and failure on disposable virtual machines.',
    stack: ['Go', 'Terraform', 'Ansible', 'KVM'],
    date: 'Nov 2026',
    post: null,
    repo: 'https://github.com/iPior/distributed-systems-lab',
  },
  {
    slug: 'finance-tracker',
    name: 'FinLens',
    art: 'money',
    areas: ['Full-stack', 'AI'],
    summary:
      'A private finance tracker that imports bank statements and lets us ask questions about spending through a read-only MCP server.',
    stack: ['Hono', 'React', 'PostgreSQL', 'MCP'],
    date: 'Jul 2026',
    post: 'Keeping Things In Check',
    repo: 'https://github.com/pior-labs/app-finance-tracker',
  },
  {
    slug: 'optiplex-home-server',
    name: 'OptiPlex Home Server',
    art: 'pc',
    areas: ['Infrastructure'],
    summary:
      'I turned a decade-old desktop into a headless Debian server for the services I run at home.',
    stack: ['Debian', 'Tailscale', 'Docker'],
    date: 'May 2026',
    post: "You Can't Beat a Free PC",
    repo: null,
  },
]
export const chronological = [
  projects[2],
  projects[1],
  projects[0],
  ...projects.slice(3),
]
export const jobs = [
  {
    role: 'Judicial IT Officer',
    org: 'Ministry of the Attorney General',
    dates: 'May 2025 - Present',
    details: [
      'Built a hardware purchasing and returns platform with React, TypeScript, role-based permissions and automated database backups.',
      'Deployed a help desk app to 2,600+ computers. It collects diagnostics and guides staff through filing a ticket.',
      'Replaced manual network access requests with a searchable workflow that supports Microsoft 365 autofill and audit exports.',
    ],
  },
  {
    role: 'Asset and Fleet Coordinator',
    org: 'Ministry of the Solicitor General',
    dates: 'Jan 2023 - May 2025',
    details: [
      'Automated data migration and inventory tasks in Python during the rollout of an asset management system for Animal Welfare Services.',
    ],
  },
]
export const education =
  'Honours BSc in Statistics, with minors in Computer Science and Mathematics'

export const role = 'AI-native full stack developer'
export const defaultFrontend = [
  "TypeScript",
  "React",
  "Next.js",
  "Astro",
  "Tailwind CSS",
];

export const defaultBackend = ["Node.js", "Go", "Hono", "Drizzle"];

export const defaultPlatformInfrastructure = [
  "Docker",
  "PostgreSQL",
  "Linux",
  "GitHub Actions",
  "Caddy",
];


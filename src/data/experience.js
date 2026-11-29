// Career history, newest first, shown as a git log.
// Hashes are decorative. Edit the text freely - it's your content.

const experience = [
  {
    id: 'head',
    hash: 'a41e7b2',
    branch: false,
    meta: 'HEAD → main · 06/2023 – Present',
    message: 'feat: build streaming platforms',
    subtitle: 'Sky · Java Developer',
    title: 'Global Streaming Platform Engineering',
    period: '06/2023 – Present',
    status: '● HEAD of main',
    achievements: [
      'Own changes across the full SDLC, from automated testing and CI/CD through production deployment, monitoring and out-of-hours on-call.',
      'Developed Java Spring Boot and PostgreSQL backend services focused on data correctness, resilience and scalability.',
      'Delivered backend functionality for Experience Templates, a core CMS capability for reusable content across mobile platforms.',
      'Served as technical owner for the decommissioning of Showmax across four repositories and 10+ environments, with no impact on active streaming propositions.',
    ],
    tags: ['Java', 'Spring Boot', 'REST APIs', 'PostgreSQL', 'Kafka'],
  },
  {
    id: 'platform',
    hash: 'c93d10f',
    branch: true,
    meta: 'feature/platform-engineering',
    message: 'feat: automate platform operations',
    subtitle: 'Automation, CI/CD & infrastructure as code',
    title: 'Platform Automation & Migration',
    period: '06/2023 – Present',
    status: '✓ Merged into main',
    achievements: [
      'Built Node.js and Bash automation integrated into Jenkins CI/CD pipelines to remove repetitive operational work.',
      'Delivered automation for a major platform migration across UK and European streaming propositions, including a tool that onboarded 200+ channels as part of a £3m programme.',
      'Contributed Infrastructure as Code changes with Terraform, including AWS RDS configuration.',
    ],
    tags: ['Jenkins', 'GitHub Actions', 'Node.js', 'Bash', 'Terraform', 'AWS'],
  },
  {
    id: 'reliability',
    hash: '7be25a8',
    branch: true,
    meta: 'feature/reliability',
    message: 'fix: improve system resilience',
    subtitle: 'Observability, incident response & resilience',
    title: 'Observability & Reliability',
    period: '06/2023 – Present',
    status: '✓ Merged into main',
    achievements: [
      'Redesigned telemetry across platform services with Aspect-Oriented Programming, keeping observability separate from core application logic.',
      'Built Grafana dashboards and Prometheus alerting integrated with Slack, speeding up investigation of production issues.',
      'Triage and investigate production incidents with the Reliability Engineering team and restore service.',
      'Partnered with the Chaos Engineering team on monthly regional failover testing across Kubernetes-based AWS infrastructure.',
    ],
    tags: ['Grafana', 'Prometheus', 'Kubernetes', 'Elasticsearch', 'Kibana', 'AWS'],
  },
  {
    id: 'init',
    hash: '0f1c3d9',
    branch: false,
    meta: '10/2022 · initial commit',
    message: 'init: software engineering career',
    subtitle: 'FDM Group · Software Developer',
    title: 'Software Developer',
    period: '10/2022 – Present',
    status: '✓ Initial commit',
    achievements: [
      'Completed an intensive 14-week Java Development bootcamp, accredited by TechSkills – Gold Standard.',
      'Led full-stack development on an internal tool.',
      'Currently on client deployment at Sky.',
    ],
    tags: ['Java', 'Spring Boot', 'React', 'SQL'],
  },
]

export default experience

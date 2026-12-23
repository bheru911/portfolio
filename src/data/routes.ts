import { linkedTools } from './work';

export type RouteId = 'a' | 'b' | 'c' | 'd';

export interface Station {
  name: string;
  /** Centre of the marker on the map, in map units. */
  x: number;
  y: number;
  /** Height of the marker when several lines share the stop. */
  tall?: number;
  label: 'above' | 'below';
  what: string;
  mine: string[];
  tools: string[];
}

export interface Route {
  id: RouteId;
  name: string;
  path: string;
  stops: string[];
  arrived: string;
}

export const mapSize = { width: 1210, height: 440 };

export const stations: Record<string, Station> = {
  commit: {
    name: 'Commit', x: 80, y: 190, tall: 28, label: 'below',
    what: 'Every change starts in Git, where someone else can read it first.',
    mine: [
      'Keep infrastructure, deployment manifests, Vault policies and secret metadata as code',
      'Built a one-command local setup for the main web application',
      'Reviewed at least 100 merged changes from teammates in under three months',
    ],
    tools: ['GitLab CI/CD', 'Terraform', 'Bash'],
  },
  checks: {
    name: 'Checks', x: 250, y: 190, tall: 28, label: 'below',
    what: 'Tests and security scans decide whether the change can continue.',
    mine: [
      'Added Testcontainers, Cypress end-to-end tests and Jest coverage to the pipelines',
      'Added SAST, secret detection, dependency, container and SBOM scanning',
      'Maintain shared CI images for building, testing and scanning',
    ],
    tools: ['Cypress', 'Jest', 'Testcontainers', 'Semgrep', 'Gitleaks', 'Trivy'],
  },
  image: {
    name: 'Image', x: 440, y: 80, label: 'above',
    what: 'The code becomes one small image that every environment reuses.',
    mine: [
      'Moved services to distroless images and removed vulnerable packages',
      'Built the build-once, deploy-many flow',
      'Automated semantic versioning and releases',
    ],
    tools: ['BuildKit', 'Docker', 'Distroless images', 'semantic-release'],
  },
  registry: {
    name: 'Registry', x: 590, y: 80, label: 'above',
    what: 'The image is stored once, ready for every cluster to pull.',
    mine: [
      'Migrated every application from Amazon ECR to NVIDIA NGC',
      'Wrote the tool that copies images and rewrites the manifests',
      'Wrote a pruner that removes images by last pull date',
    ],
    tools: ['NVIDIA NGC', 'Amazon ECR', 'Python'],
  },
  gitops: {
    name: 'GitOps sync', x: 740, y: 80, label: 'above',
    what: 'Argo CD sees the new version in Git and brings the cluster in line.',
    mine: [
      'Set up Argo CD in every environment with single sign-on and role-based access',
      'Moved APIs, workers, web apps and an AI chat service to GitOps',
      'Designed promotion with bake times, manual approvals and a hotfix path',
    ],
    tools: ['Argo CD', 'Kustomize', 'Helm', 'Kargo'],
  },
  plan: {
    name: 'Plan', x: 440, y: 190, label: 'above',
    what: 'Terraform shows what will change before anything does.',
    mine: [
      'Migrated stacks from Pulumi to Terraform and Terragrunt',
      'Own 20+ projects for reusable modules',
      'Upgraded Terraform across a dozen-plus repositories in one coordinated change',
    ],
    tools: ['Terraform', 'Terragrunt', 'Pulumi'],
  },
  approval: {
    name: 'Approval', x: 590, y: 240, tall: 100, label: 'above',
    what: 'A person checks the evidence before the change goes any further.',
    mine: [
      'Write changes that explain their impact, show how they were tested and say how to roll back',
      'Roll out to development, staging and production as separate steps',
      'Warn affected teams before the change',
    ],
    tools: ['GitLab CI/CD', 'Slack'],
  },
  aws: {
    name: 'AWS', x: 740, y: 190, label: 'above',
    what: 'The pipeline applies the approved plan to the cloud account.',
    mine: [
      'Built stacks for compute, databases, load balancers, storage and identity',
      'Replaced broad permissions with least-privilege roles',
      'Retired internet-facing load balancers',
    ],
    tools: ['EC2', 'RDS', 'ALB', 'IAM', 'Lambda', 'CloudFront'],
  },
  migration: {
    name: 'Migration', x: 440, y: 290, label: 'below',
    what: 'Schema changes run as versioned steps, not by hand.',
    mine: [
      'Built the Liquibase pipeline for PostgreSQL schema changes',
      'Designed migrations as Argo CD PreSync jobs',
    ],
    tools: ['Liquibase', 'PostgreSQL', 'Argo CD'],
  },
  database: {
    name: 'Database', x: 740, y: 290, label: 'above',
    what: 'The new schema is in place before the code that needs it.',
    mine: [
      'Moved master passwords to ephemeral, write-only values that never reach Terraform state',
      'Designed a least-privilege access model with owner, writer and reader roles',
      'Managed Teleport roles for database access',
    ],
    tools: ['RDS', 'PostgreSQL', 'Teleport'],
  },
  expiry: {
    name: 'Expiry alert', x: 290, y: 390, label: 'below',
    what: 'A Slack alert arrives before a credential or certificate runs out.',
    mine: [
      'Built expiry notifiers for secrets, tokens and TLS certificates',
      'Record expiry details with each secret, as code',
    ],
    tools: ['Slack', 'ACM', 'HashiCorp Vault'],
  },
  rotation: {
    name: 'Rotation', x: 440, y: 390, label: 'below',
    what: 'A job creates a fresh credential to replace the old one.',
    mine: [
      'Automated rotation for service-to-service credentials',
      'Built a rotator for Microsoft Entra ID client secrets',
      'Wrote the rotation runbooks',
    ],
    tools: ['Microsoft Entra ID', 'Databricks', 'Python'],
  },
  vault: {
    name: 'Vault', x: 590, y: 390, label: 'below',
    what: 'Vault stores the new value and controls who can read it.',
    mine: [
      'Manage policies, auth roles and secret metadata as code',
      'Moved CI secrets out of GitLab variables, using short-lived JWT login',
      'Deliver secrets with Vault Agent and the Vault Secrets Operator',
    ],
    tools: ['HashiCorp Vault', 'Vault Agent', 'Vault Secrets Operator', 'JWT'],
  },
  cluster: {
    name: 'Kubernetes', x: 950, y: 190, tall: 28, label: 'below',
    what: 'The workload runs on Amazon EKS, inside the Istio service mesh.',
    mine: [
      'Ran control plane, add-on and node upgrades',
      'Upgraded Istio through several minor versions in every environment',
      'Moved production to newer nodes: median latency down about 63%, CPU use 55%, cost 15%',
    ],
    tools: ['EKS', 'Kubernetes', 'Istio', 'Kiali', 'HPA/PDB', 'Temporal'],
  },
  observe: {
    name: 'Observe', x: 1130, y: 197, tall: 42, label: 'below',
    what: 'Metrics, logs and alerts show whether the change is healthy.',
    mine: [
      'Rolled out OpenTelemetry collectors and eBPF instrumentation to production',
      'Built dashboards for gateways, APIs, logs, uptime and resource use',
      'Set up error-rate alerts and synthetic probes',
    ],
    tools: ['OpenTelemetry', 'Beyla', 'Grafana', 'Mimir', 'Loki', 'Prometheus'],
  },
};

export const routes: Route[] = [
  {
    id: 'a', name: 'App release',
    path: 'M80 176H300L396 80H820L916 176H1130',
    stops: ['commit', 'checks', 'image', 'registry', 'gitops', 'cluster', 'observe'],
    arrived: 'The new version is live and being watched.',
  },
  {
    id: 'b', name: 'Infrastructure change',
    path: 'M80 190H1130',
    stops: ['commit', 'checks', 'plan', 'approval', 'aws', 'cluster', 'observe'],
    arrived: 'The new infrastructure is live and being watched.',
  },
  {
    id: 'c', name: 'Database change',
    path: 'M80 204H300L386 290H1010L1082 218H1130',
    stops: ['commit', 'checks', 'migration', 'approval', 'database', 'observe'],
    arrived: 'The new schema is live and being watched.',
  },
  {
    id: 'd', name: 'Secret rotation',
    path: 'M290 390H715L901 204H1130',
    stops: ['expiry', 'rotation', 'vault', 'cluster', 'observe'],
    arrived: 'The new credential is in use before the old one runs out.',
  },
];

for (const [id, s] of Object.entries(stations)) {
  for (const tool of s.tools) {
    if (!linkedTools.has(tool)) throw new Error(`Station "${id}" lists "${tool}", which no work item mentions.`);
  }
}

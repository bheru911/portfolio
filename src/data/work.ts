export interface WorkItem {
  /** A few words, shown in the list. The full text opens under it. */
  title: string;
  text: string;
  tools: string[];
}

export interface WorkArea {
  id: string;
  name: string;
  summary: string;
  items: WorkItem[];
}

export const areas: WorkArea[] = [
  {
    id: 'infrastructure-as-code',
    name: 'Infrastructure as code',
    summary: 'Cloud infrastructure as reviewed, reusable Terraform.',
    items: [
      {
        title: 'Pulumi to Terraform',
        text: 'Migrated infrastructure from Pulumi to Terraform and Terragrunt, stack by stack, across development, staging and production.',
        tools: ['Terraform', 'Terragrunt', 'Pulumi', 'AWS'],
      },
      {
        title: 'Reusable modules for every stack',
        text: 'Built and maintained modules and stacks for compute, databases, load balancers, content delivery, storage, identity, service mesh, CI runners, dashboards, alerts and scheduled jobs. I own 20+ projects for reusable modules.',
        tools: [
          'Terraform', 'EKS', 'EC2', 'RDS', 'ALB', 'CloudFront', 'S3', 'Amazon ECR', 'ElastiCache', 'Lambda', 'IAM',
          'Istio', 'NGINX', 'Redis', 'Argo CD', 'GitLab runners', 'Vault Agent', 'Grafana',
        ],
      },
      {
        title: 'Terraform upgraded everywhere at once',
        text: 'Upgraded Terraform and its providers across a dozen-plus repositories in one coordinated change.',
        tools: ['Terraform', 'Terragrunt'],
      },
      {
        title: 'State moved between AWS accounts',
        text: 'Moved Terraform state between AWS accounts, and cleaned up unused stacks and modules.',
        tools: ['Terraform', 'AWS', 'S3'],
      },
    ],
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes and service mesh',
    summary: 'Clusters that stay current, right-sized and easy to see into.',
    items: [
      {
        title: 'EKS upgrades and node patching',
        text: 'Ran EKS control plane, add-on (CoreDNS, VPC CNI) and node upgrades, and rolled security patches to the nodes of every cluster.',
        tools: ['EKS', 'Kubernetes', 'AWS'],
      },
      {
        title: 'Istio upgrades and gateways',
        text: 'Upgraded Istio through several minor versions in every environment, and managed gateways, sidecar injection, and load balancer routing, redirects and health checks.',
        tools: ['Istio', 'ALB', 'Kubernetes'],
      },
      {
        title: 'A live view of the service mesh',
        text: 'Introduced Kiali in development for service mesh visibility and connected it to the central metrics platform.',
        tools: ['Kiali', 'Istio', 'Helm', 'Mimir'],
      },
      {
        title: 'Right-sized nodes and workloads',
        text: 'Right-sized nodes and workloads: resource requests and limits, autoscaling, disruption budgets, and a dashboard comparing provisioned with actual use.',
        tools: ['Kubernetes', 'HPA/PDB', 'EC2', 'Grafana'],
      },
      {
        title: 'Production moved to newer nodes',
        text: 'Moved production nodes to a newer instance generation, which cut median web latency by about 63%, node CPU use by 55% and hourly node cost by 15%. CPU steal dropped to zero, with no restarts and no rise in 5xx errors.',
        tools: ['EC2', 'EKS', 'Grafana'],
      },
      {
        title: 'Temporal workers',
        text: 'Deployed Temporal workers and connected services to Temporal.',
        tools: ['Temporal', 'Kubernetes'],
      },
      {
        title: 'Admission webhook for workload policy',
        text: 'Managed a mutating admission webhook for workload policy.',
        tools: ['Admission webhooks', 'Kubernetes'],
      },
    ],
  },
  {
    id: 'gitops',
    name: 'GitOps and delivery',
    summary: 'Git decides what runs, and Argo CD makes it so.',
    items: [
      {
        title: 'Argo CD in every environment',
        text: 'Set up Argo CD in every environment with single sign-on, role-based access, bootstrap automation and version upgrades.',
        tools: ['Argo CD', 'OIDC', 'Kubernetes'],
      },
      {
        title: 'Services moved to GitOps',
        text: 'Moved Go APIs, background workers, a Next.js app, an embedded UI monorepo, a data services API, an AI chat service and a fleet management service to GitOps.',
        tools: ['Argo CD', 'Kustomize', 'Helm'],
      },
      {
        title: 'Safe promotion between environments',
        text: 'Designed promotion between environments with bake times, manual approvals and a hotfix path.',
        tools: ['Argo CD', 'GitLab CI/CD'],
      },
      {
        title: 'Staged Helm delivery with Kargo',
        text: 'Wrote a Kargo pipeline module for staged Helm chart delivery, as part of a proof of concept.',
        tools: ['Kargo', 'Helm'],
      },
      {
        title: 'Database migrations before each sync',
        text: 'Designed database migrations as Argo CD PreSync jobs.',
        tools: ['Argo CD', 'Liquibase', 'PostgreSQL'],
      },
    ],
  },
  {
    id: 'ci-cd',
    name: 'CI/CD',
    summary: 'Pipelines that build once, test early and release on their own.',
    items: [
      {
        title: 'Pipelines for every kind of repository',
        text: 'Built and refactored pipelines for backend, frontend, data, Terraform, Helm and image repositories.',
        tools: ['GitLab CI/CD', 'Terraform', 'Helm', 'Docker'],
      },
      {
        title: 'Schema changes as a pipeline',
        text: 'Built a Liquibase pipeline for PostgreSQL schema changes.',
        tools: ['Liquibase', 'PostgreSQL', 'GitLab CI/CD'],
      },
      {
        title: 'Automated tests in the pipeline',
        text: 'Added Testcontainers with Docker-in-Docker, Cypress end-to-end tests, Jest coverage and hosted test reports.',
        tools: ['Testcontainers', 'Cypress', 'Jest', 'Docker'],
      },
      {
        title: 'Automatic versions and releases',
        text: 'Automated semantic versioning and releases.',
        tools: ['semantic-release', 'GitLab CI/CD'],
      },
      {
        title: 'Shared CI images',
        text: 'Maintained shared CI images for BuildKit, Go build and test, Liquibase, Helm chart publishing and security scanning.',
        tools: ['BuildKit', 'Docker', 'Go', 'Liquibase', 'Helm'],
      },
      {
        title: 'GitLab runners on Kubernetes',
        text: 'Managed GitLab runners on Kubernetes, and am preparing a move to centrally managed runners.',
        tools: ['GitLab runners', 'Kubernetes'],
      },
    ],
  },
  {
    id: 'secrets',
    name: 'Secrets, identity and access',
    summary: 'Short-lived credentials, least privilege, and no surprise expiries.',
    items: [
      {
        title: 'Vault managed as code',
        text: 'Managed Vault policies, auth roles and secret metadata as code, and moved application secrets into one team namespace.',
        tools: ['HashiCorp Vault', 'Terraform'],
      },
      {
        title: 'Secrets delivered to workloads and CI',
        text: 'Delivered secrets to workloads with Vault Agent sidecars and the Vault Secrets Operator, and moved CI secrets from GitLab variables to Vault using short-lived JWT login.',
        tools: ['HashiCorp Vault', 'Vault Agent', 'Vault Secrets Operator', 'JWT', 'GitLab CI/CD'],
      },
      {
        title: 'Credential rotation on autopilot',
        text: 'Automated rotation for service-to-service credentials, maintained Databricks token rotation jobs, built a rotator for Entra ID (Graph) client secrets, and wrote rotation runbooks.',
        tools: ['HashiCorp Vault', 'Databricks', 'Microsoft Entra ID', 'Microsoft Graph', 'Python'],
      },
      {
        title: 'Registry logins fetched at run time',
        text: 'Set up Vault JWT roles that let CI pipelines fetch registry credentials at run time.',
        tools: ['NVIDIA NGC', 'HashiCorp Vault', 'JWT', 'GitLab CI/CD'],
      },
      {
        title: 'Alerts before anything expires',
        text: 'Built expiry notifiers for secrets, tokens and TLS certificates with Slack alerts.',
        tools: ['ACM', 'HashiCorp Vault', 'Slack', 'Python'],
      },
      {
        title: 'Database passwords kept out of state',
        text: 'Moved RDS master passwords to Terraform ephemeral, write-only values that never reach state, and designed a least-privilege PostgreSQL access model with owner, writer and reader roles.',
        tools: ['RDS', 'Terraform', 'PostgreSQL', 'HashiCorp Vault'],
      },
      {
        title: 'Secure API gateway',
        text: 'Secured APIs at the Istio gateway with OIDC login, JWT authentication and per-user access logging, and built role-based access control on top.',
        tools: ['Istio', 'OIDC', 'OAuth 2.0', 'JWT'],
      },
      {
        title: 'Least-privilege cloud roles',
        text: 'Consolidated IAM roles for workloads, including AWS AppConfig access, set up role chaining, and replaced broad permissions with least-privilege ones.',
        tools: ['IAM', 'AppConfig', 'AWS'],
      },
      {
        title: 'Database access through Teleport',
        text: 'Managed Teleport roles for database access as part of the RDS modules.',
        tools: ['Teleport', 'RDS', 'Terraform'],
      },
    ],
  },
  {
    id: 'observability',
    name: 'Observability',
    summary: 'One place to see what every service is doing.',
    items: [
      {
        title: 'OpenTelemetry in production',
        text: 'Rolled out OpenTelemetry collectors and Beyla (eBPF) auto-instrumentation to production, replacing Grafana Alloy-based stacks.',
        tools: ['OpenTelemetry', 'Beyla', 'Grafana Alloy'],
      },
      {
        title: 'One central Grafana',
        text: 'Migrated dashboards and alerts to a central Grafana platform. Built dashboards for gateways, APIs, logs, uptime and resource use with PromQL and LogQL.',
        tools: ['Grafana', 'Mimir', 'Loki', 'Prometheus'],
      },
      {
        title: 'Cluster metrics, alerts and probes',
        text: 'Set up kube-state-metrics, kubelet and cAdvisor scraping, 4xx/5xx alert rules and synthetic probes.',
        tools: ['kube-state-metrics', 'Prometheus', 'Grafana'],
      },
      {
        title: 'Sharper latency measurements',
        text: 'Tuned latency histogram buckets in a shared Go telemetry library.',
        tools: ['Go', 'OpenTelemetry', 'Prometheus'],
      },
      {
        title: 'Load balancer and PostHog logs',
        text: 'Shipped load balancer logs to S3, and PostHog logs to CloudWatch with Fluent Bit and KMS encryption.',
        tools: ['S3', 'CloudWatch', 'Fluent Bit', 'KMS', 'PostHog'],
      },
    ],
  },
  {
    id: 'security',
    name: 'Security',
    summary: 'Smaller images, earlier scans and less exposed to the internet.',
    items: [
      {
        title: 'Smaller, safer images',
        text: 'Moved services to distroless images and removed vulnerable packages from runtime images.',
        tools: ['Distroless images', 'Docker'],
      },
      {
        title: 'Security scans in every pipeline',
        text: 'Added SAST, secret detection, dependency, container and SBOM scanning to pipelines.',
        tools: ['SAST', 'SBOM', 'Semgrep', 'Gitleaks', 'Trivy', 'GitLab CI/CD'],
      },
      {
        title: 'New container scanner',
        text: 'Moved pipelines to a new container scanner.',
        tools: ['GitLab CI/CD', 'Docker'],
      },
      {
        title: 'Supply-chain response',
        text: 'Rotated credentials and hardened pipelines as part of a supply-chain security response.',
        tools: ['GitLab CI/CD', 'HashiCorp Vault'],
      },
      {
        title: 'Less exposed to the internet',
        text: 'Reduced public exposure by retiring internet-facing load balancers.',
        tools: ['ALB', 'AWS'],
      },
    ],
  },
  {
    id: 'data',
    name: 'Data, analytics and internal tools',
    summary: 'Self-hosted tools, from first install to clean shutdown.',
    items: [
      {
        title: 'Self-hosted PostHog',
        text: 'Ran self-hosted PostHog: upgrades, log forwarding, and a custom Helm chart to run it on EKS with its own data stores. The chart is a working proof of concept.',
        tools: ['PostHog', 'Helm', 'EKS', 'ClickHouse', 'Kafka', 'Caddy', 'Temporal'],
      },
      {
        title: 'Apache Superset, start to finish',
        text: 'Ran Apache Superset, including custom roles and default view-only access, and later decommissioned it.',
        tools: ['Apache Superset'],
      },
      {
        title: 'Dash Enterprise, upgraded then retired',
        text: 'Upgraded Plotly Dash Enterprise components, then planned and carried out its decommissioning.',
        tools: ['Plotly Dash Enterprise', 'Kubernetes'],
      },
      {
        title: 'Retool brought back from a key failure',
        text: 'Restored a self-hosted Retool service after a database encryption key failure, and later retired its non-production instances.',
        tools: ['Retool', 'KMS', 'RDS'],
      },
      {
        title: 'Data observability agent',
        text: 'Deployed a Bigeye data observability agent on Kubernetes.',
        tools: ['Bigeye', 'Kubernetes'],
      },
      {
        title: 'Jobs across several clouds',
        text: 'Worked with OCI and GCP credentials and scheduled jobs for services that span several clouds.',
        tools: ['OCI', 'GCP', 'Kubernetes'],
      },
    ],
  },
  {
    id: 'teams',
    name: 'Working with product teams',
    summary: 'Helping the people who ship on the platform.',
    items: [
      {
        title: 'Support for product teams',
        text: 'Supported several product teams with pipelines, deployments, access and production troubleshooting, including access problems during a company-wide VPN migration.',
        tools: ['GitLab CI/CD', 'Argo CD', 'Slack'],
      },
      {
        title: 'Design documents and runbooks',
        text: 'Wrote design documents, migration and decommission plans, onboarding guides and runbooks.',
        tools: [],
      },
      {
        title: 'One-command local setup',
        text: 'Built a one-command local setup for the main web application.',
        tools: ['Docker', 'Bash'],
      },
      {
        title: 'Code review for teammates',
        text: 'Reviewed at least 100 merged changes from teammates between September and December 2026.',
        tools: ['GitLab CI/CD', 'Terraform'],
      },
      {
        title: 'AI tools with guardrails',
        text: 'Use AI coding tools with written rules that require approval before remote changes and keep secrets out of reach.',
        tools: ['Claude Code', 'Cursor', 'Codex', 'GitHub Copilot'],
      },
    ],
  },
  {
    id: 'own-tools',
    name: 'Tools I wrote',
    summary: 'Small utilities, read-only or dry-run by default where they can change something.',
    items: [
      {
        title: 'Registry migration tool',
        text: 'Finds images in GitOps manifests, copies them from ECR to NGC, and rewrites the references.',
        tools: ['Python', 'Amazon ECR', 'NVIDIA NGC', 'YAML'],
      },
      {
        title: 'ECR pruning tool',
        text: 'Removes images by last pull date, which ECR lifecycle rules could not do.',
        tools: ['Python', 'Amazon ECR'],
      },
      {
        title: 'Terraform state inspector',
        text: 'Lists states stored in GitLab and finds empty or orphaned ones.',
        tools: ['Python', 'Terraform'],
      },
      {
        title: 'IAM role activity report',
        text: 'Shows which custom roles are still in use.',
        tools: ['Python', 'IAM'],
      },
      {
        title: 'Vault role finder',
        text: 'Finds every Kubernetes resource that uses a given Vault role.',
        tools: ['Python', 'Bash', 'HashiCorp Vault', 'Kubernetes'],
      },
      {
        title: 'CI variable cleanup',
        text: 'Removes unused GitLab variables without printing their values.',
        tools: ['Python', 'GitLab CI/CD'],
      },
      {
        title: 'Rotators and notifiers',
        text: 'Container images for certificate expiry alerts and Entra ID secret rotation.',
        tools: ['Python', 'Docker', 'ACM', 'Microsoft Entra ID'],
      },
    ],
  },
];

export const toolbox: { area: string; tools: string[] }[] = [
  {
    area: 'Cloud',
    tools: ['AWS', 'EKS', 'EC2', 'RDS', 'ALB', 'IAM', 'Lambda', 'ACM', 'KMS', 'S3', 'CloudFront', 'CloudWatch', 'ElastiCache', 'AppConfig', 'OCI', 'GCP'],
  },
  { area: 'Kubernetes', tools: ['Kubernetes', 'Helm', 'Kustomize', 'Istio', 'Kiali', 'NGINX', 'HPA/PDB', 'Admission webhooks'] },
  { area: 'Infrastructure as code', tools: ['Terraform', 'Terragrunt', 'Pulumi'] },
  { area: 'GitOps and CI/CD', tools: ['Argo CD', 'Kargo', 'GitLab CI/CD', 'GitLab runners', 'semantic-release', 'pre-commit'] },
  { area: 'Containers', tools: ['Docker', 'BuildKit', 'Distroless images', 'NVIDIA NGC', 'Amazon ECR'] },
  {
    area: 'Secrets and identity',
    tools: ['HashiCorp Vault', 'Vault Agent', 'Vault Secrets Operator', 'OIDC', 'OAuth 2.0', 'JWT', 'Microsoft Entra ID', 'Microsoft Graph', 'Teleport'],
  },
  {
    area: 'Observability',
    tools: ['OpenTelemetry', 'Beyla', 'Grafana', 'Grafana Alloy', 'Prometheus', 'Mimir', 'Loki', 'kube-state-metrics', 'Fluent Bit'],
  },
  { area: 'Security', tools: ['SAST', 'SBOM', 'Semgrep', 'Gitleaks', 'Trivy'] },
  { area: 'Testing', tools: ['Cypress', 'Jest', 'Testcontainers'] },
  { area: 'Data and workflow', tools: ['PostgreSQL', 'Liquibase', 'Redis', 'Temporal', 'ClickHouse', 'Kafka', 'Databricks', 'Bigeye'] },
  { area: 'Internal platforms', tools: ['PostHog', 'Apache Superset', 'Retool', 'Plotly Dash Enterprise', 'Caddy', 'Slack'] },
  { area: 'Languages', tools: ['Python', 'Bash', 'HCL', 'YAML', 'Go', 'TypeScript'] },
  { area: 'AI-assisted work', tools: ['Claude Code', 'Cursor', 'Codex', 'GitHub Copilot'] },
];

/** Tools that appear on at least one work item, so choosing them shows something. */
export const linkedTools = new Set(areas.flatMap((a) => a.items.flatMap((i) => i.tools)));

const known = new Set(toolbox.flatMap((g) => g.tools));
for (const tool of linkedTools) {
  if (!known.has(tool)) throw new Error(`Tool "${tool}" is used in the work list but missing from the toolbox.`);
}

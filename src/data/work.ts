export interface WorkItem {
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
        text: 'Migrated infrastructure from Pulumi to Terraform and Terragrunt, stack by stack, across development, staging and production.',
        tools: ['Terraform', 'Terragrunt', 'Pulumi', 'AWS'],
      },
      {
        text: 'Built and maintained modules and stacks for compute, databases, load balancers, content delivery, storage, identity, service mesh, CI runners, dashboards, alerts and scheduled jobs. I own 20+ projects for reusable modules.',
        tools: [
          'Terraform', 'EKS', 'EC2', 'RDS', 'ALB', 'CloudFront', 'S3', 'Amazon ECR', 'ElastiCache', 'Lambda', 'IAM',
          'Istio', 'NGINX', 'Redis', 'Argo CD', 'GitLab runners', 'Vault Agent', 'Grafana',
        ],
      },
      {
        text: 'Upgraded Terraform and its providers across a dozen-plus repositories in one coordinated change.',
        tools: ['Terraform', 'Terragrunt'],
      },
      {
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
        text: 'Ran EKS control plane, add-on (CoreDNS, VPC CNI) and node upgrades, and rolled security patches to the nodes of every cluster.',
        tools: ['EKS', 'Kubernetes', 'AWS'],
      },
      {
        text: 'Upgraded Istio through several minor versions in every environment, and managed gateways, sidecar injection, and load balancer routing, redirects and health checks.',
        tools: ['Istio', 'ALB', 'Kubernetes'],
      },
      {
        text: 'Introduced Kiali in development for service mesh visibility and connected it to the central metrics platform.',
        tools: ['Kiali', 'Istio', 'Helm', 'Mimir'],
      },
      {
        text: 'Right-sized nodes and workloads: resource requests and limits, autoscaling, disruption budgets, and a dashboard comparing provisioned with actual use.',
        tools: ['Kubernetes', 'HPA/PDB', 'EC2', 'Grafana'],
      },
      {
        text: 'Moved production nodes to a newer instance generation, which cut median web latency by about 63%, node CPU use by 55% and hourly node cost by 15%.',
        tools: ['EC2', 'EKS', 'Grafana'],
      },
      {
        text: 'Deployed Temporal workers and connected services to Temporal.',
        tools: ['Temporal', 'Kubernetes'],
      },
      {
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
        text: 'Set up Argo CD in every environment with single sign-on, role-based access, bootstrap automation and version upgrades.',
        tools: ['Argo CD', 'OIDC', 'Kubernetes'],
      },
      {
        text: 'Moved Go APIs, background workers, a Next.js app, an embedded UI monorepo, a data services API, an AI chat service and a fleet management service to GitOps.',
        tools: ['Argo CD', 'Kustomize', 'Helm'],
      },
      {
        text: 'Designed promotion between environments with bake times, manual approvals and a hotfix path.',
        tools: ['Argo CD', 'GitLab CI/CD'],
      },
      {
        text: 'Wrote a Kargo pipeline module for staged Helm chart delivery, as part of a proof of concept.',
        tools: ['Kargo', 'Helm'],
      },
      {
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
        text: 'Built and refactored pipelines for backend, frontend, data, Terraform, Helm and image repositories.',
        tools: ['GitLab CI/CD', 'Terraform', 'Helm', 'Docker'],
      },
      {
        text: 'Built a Liquibase pipeline for PostgreSQL schema changes.',
        tools: ['Liquibase', 'PostgreSQL', 'GitLab CI/CD'],
      },
      {
        text: 'Added Testcontainers with Docker-in-Docker, Cypress end-to-end tests, Jest coverage and hosted test reports.',
        tools: ['Testcontainers', 'Cypress', 'Jest', 'Docker'],
      },
      {
        text: 'Automated semantic versioning and releases.',
        tools: ['semantic-release', 'GitLab CI/CD'],
      },
      {
        text: 'Maintained shared CI images for BuildKit, Go build and test, Liquibase, Helm chart publishing and security scanning.',
        tools: ['BuildKit', 'Docker', 'Go', 'Liquibase', 'Helm'],
      },
      {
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
        text: 'Managed Vault policies, auth roles and secret metadata as code, and moved application secrets into one team namespace.',
        tools: ['HashiCorp Vault', 'Terraform'],
      },
      {
        text: 'Delivered secrets to workloads with Vault Agent sidecars and the Vault Secrets Operator, and moved CI secrets from GitLab variables to Vault using short-lived JWT login.',
        tools: ['HashiCorp Vault', 'Vault Agent', 'Vault Secrets Operator', 'JWT', 'GitLab CI/CD'],
      },
      {
        text: 'Automated rotation for service-to-service credentials, maintained Databricks token rotation jobs, built a rotator for Entra ID (Graph) client secrets, and wrote rotation runbooks.',
        tools: ['HashiCorp Vault', 'Databricks', 'Microsoft Entra ID', 'Microsoft Graph', 'Python'],
      },
      {
        text: 'Set up Vault JWT roles that let CI pipelines fetch registry credentials at run time.',
        tools: ['NVIDIA NGC', 'HashiCorp Vault', 'JWT', 'GitLab CI/CD'],
      },
      {
        text: 'Built expiry notifiers for secrets, tokens and TLS certificates with Slack alerts.',
        tools: ['ACM', 'HashiCorp Vault', 'Slack', 'Python'],
      },
      {
        text: 'Moved RDS master passwords to Terraform ephemeral, write-only values that never reach state, and designed a least-privilege PostgreSQL access model with owner, writer and reader roles.',
        tools: ['RDS', 'Terraform', 'PostgreSQL', 'HashiCorp Vault'],
      },
      {
        text: 'Secured APIs at the Istio gateway with OIDC login, JWT authentication and per-user access logging, and built role-based access control on top.',
        tools: ['Istio', 'OIDC', 'OAuth 2.0', 'JWT'],
      },
      {
        text: 'Consolidated IAM roles for workloads, including AWS AppConfig access, set up role chaining, and replaced broad permissions with least-privilege ones.',
        tools: ['IAM', 'AppConfig', 'AWS'],
      },
      {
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
        text: 'Rolled out OpenTelemetry collectors and Beyla (eBPF) auto-instrumentation to production, replacing Grafana Alloy-based stacks.',
        tools: ['OpenTelemetry', 'Beyla', 'Grafana Alloy'],
      },
      {
        text: 'Migrated dashboards and alerts to a central Grafana platform. Built dashboards for gateways, APIs, logs, uptime and resource use with PromQL and LogQL.',
        tools: ['Grafana', 'Mimir', 'Loki', 'Prometheus'],
      },
      {
        text: 'Set up kube-state-metrics, kubelet and cAdvisor scraping, 4xx/5xx alert rules and synthetic probes.',
        tools: ['kube-state-metrics', 'Prometheus', 'Grafana'],
      },
      {
        text: 'Tuned latency histogram buckets in a shared Go telemetry library.',
        tools: ['Go', 'OpenTelemetry', 'Prometheus'],
      },
      {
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
        text: 'Moved services to distroless images and removed vulnerable packages from runtime images.',
        tools: ['Distroless images', 'Docker'],
      },
      {
        text: 'Added SAST, secret detection, dependency, container and SBOM scanning to pipelines.',
        tools: ['SAST', 'SBOM', 'Semgrep', 'Gitleaks', 'Trivy', 'GitLab CI/CD'],
      },
      {
        text: 'Moved pipelines to a new container scanner.',
        tools: ['GitLab CI/CD', 'Docker'],
      },
      {
        text: 'Rotated credentials and hardened pipelines as part of a supply-chain security response.',
        tools: ['GitLab CI/CD', 'HashiCorp Vault'],
      },
      {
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
        text: 'Ran self-hosted PostHog: upgrades, log forwarding, and a custom Helm chart to run it on EKS with its own data stores. The chart is a working proof of concept.',
        tools: ['PostHog', 'Helm', 'EKS', 'ClickHouse', 'Kafka', 'Caddy', 'Temporal'],
      },
      {
        text: 'Ran Apache Superset, including custom roles and default view-only access, and later decommissioned it.',
        tools: ['Apache Superset'],
      },
      {
        text: 'Upgraded Plotly Dash Enterprise components, then planned and carried out its decommissioning.',
        tools: ['Plotly Dash Enterprise', 'Kubernetes'],
      },
      {
        text: 'Restored a self-hosted Retool service after a database encryption key failure, and later retired its non-production instances.',
        tools: ['Retool', 'KMS', 'RDS'],
      },
      {
        text: 'Deployed a Bigeye data observability agent on Kubernetes.',
        tools: ['Bigeye', 'Kubernetes'],
      },
      {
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
        text: 'Supported several product teams with pipelines, deployments, access and production troubleshooting, including access problems during a company-wide VPN migration.',
        tools: ['GitLab CI/CD', 'Argo CD', 'Slack'],
      },
      {
        text: 'Wrote design documents, migration and decommission plans, onboarding guides and runbooks.',
        tools: [],
      },
      {
        text: 'Built a one-command local setup for the main web application.',
        tools: ['Docker', 'Bash'],
      },
      {
        text: 'Reviewed at least 100 merged changes from teammates between September and December 2026.',
        tools: ['GitLab CI/CD', 'Terraform'],
      },
      {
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
        text: 'Registry migration: finds images in GitOps manifests, copies them from ECR to NGC, and rewrites the references.',
        tools: ['Python', 'Amazon ECR', 'NVIDIA NGC', 'YAML'],
      },
      {
        text: 'ECR pruning: removes images by last pull date, which ECR lifecycle rules could not do.',
        tools: ['Python', 'Amazon ECR'],
      },
      {
        text: 'Terraform state inspector: lists states stored in GitLab and finds empty or orphaned ones.',
        tools: ['Python', 'Terraform'],
      },
      {
        text: 'IAM role activity report: shows which custom roles are still in use.',
        tools: ['Python', 'IAM'],
      },
      {
        text: 'Vault role finder: finds every Kubernetes resource that uses a given Vault role.',
        tools: ['Python', 'Bash', 'HashiCorp Vault', 'Kubernetes'],
      },
      {
        text: 'CI variable cleanup: removes unused GitLab variables without printing their values.',
        tools: ['Python', 'GitLab CI/CD'],
      },
      {
        text: 'Rotators and notifiers: container images for certificate expiry alerts and Entra ID secret rotation.',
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
  { area: 'Infrastructure as code', tools: ['Terraform', 'Terragrunt', 'Pulumi'] },
  { area: 'Kubernetes', tools: ['Kubernetes', 'Helm', 'Kustomize', 'Istio', 'Kiali', 'NGINX', 'HPA/PDB', 'Admission webhooks'] },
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
  { area: 'Data and workflow', tools: ['PostgreSQL', 'Liquibase', 'Redis', 'Temporal', 'ClickHouse', 'Kafka', 'Databricks', 'Bigeye'] },
  { area: 'Internal platforms', tools: ['PostHog', 'Apache Superset', 'Retool', 'Plotly Dash Enterprise', 'Caddy', 'Slack'] },
  { area: 'Security', tools: ['SAST', 'SBOM', 'Semgrep', 'Gitleaks', 'Trivy'] },
  { area: 'Testing', tools: ['Cypress', 'Jest', 'Testcontainers'] },
  { area: 'Languages', tools: ['Python', 'Bash', 'HCL', 'YAML', 'Go', 'TypeScript'] },
  { area: 'AI-assisted work', tools: ['Claude Code', 'Cursor', 'Codex', 'GitHub Copilot'] },
];

/** Tools that appear on at least one work item, so choosing them shows something. */
export const linkedTools = new Set(areas.flatMap((a) => a.items.flatMap((i) => i.tools)));

export const popularTools = ['Kubernetes', 'Terraform', 'Argo CD', 'HashiCorp Vault', 'Istio', 'GitLab CI/CD', 'Grafana', 'Python'];

const known = new Set(toolbox.flatMap((g) => g.tools));
for (const tool of [...linkedTools, ...popularTools]) {
  if (!known.has(tool)) throw new Error(`Tool "${tool}" is used in the work list but missing from the toolbox.`);
}

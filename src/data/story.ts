/** Production node upgrade, measured about a day later. "after" is relative to a "before" of 100. */
export const nodeMove = [
  { short: 'Web p50', label: 'Median web latency', after: 37 },
  { short: 'Web p99', label: 'Web latency for the slowest 1%', after: 75 },
  { short: 'API p50', label: 'Median API latency', after: 64 },
  { short: 'Reads p95', label: 'Read latency on one API, slowest 5%', after: 36 },
  { short: 'CPU', label: 'Busy CPU per node', after: 45 },
  { short: 'Cost', label: 'Node cost per hour', after: 85 },
];

export interface Project {
  id: string;
  kind: string;
  title: string;
  text: string;
  tools: string[];
}

/** Each one has a drawing with the same id in src/components/Picture.astro. */
export const projects: Project[] = [
  {
    id: 'node-upgrade', kind: 'Performance', title: 'Production node upgrade',
    text: 'Moved production to a newer instance generation. Latency, CPU use and cost all fell, with no restarts and no rise in 5xx errors.',
    tools: ['EKS', 'EC2', 'Grafana'],
  },
  {
    id: 'gitops', kind: 'Delivery', title: 'Build once, deploy everywhere',
    text: 'Set up GitOps for the product teams from day one, so the same image moves from development to production.',
    tools: ['Argo CD', 'Kustomize', 'Helm', 'GitLab CI/CD'],
  },
  {
    id: 'terraform', kind: 'Infrastructure', title: 'Pulumi to Terraform',
    text: 'Migrated infrastructure stack by stack onto shared modules. I own 20+ projects for those modules.',
    tools: ['Terraform', 'Terragrunt', 'Pulumi', 'AWS'],
  },
  {
    id: 'registry', kind: 'Migration', title: 'Every application on a new registry',
    text: 'Moved all container images from Amazon ECR to NVIDIA NGC, with a tool I wrote to copy images and rewrite manifests.',
    tools: ['NVIDIA NGC', 'Amazon ECR', 'Python'],
  },
  {
    id: 'observability', kind: 'Observability', title: 'One place to look',
    text: 'Brought metrics, logs and alerts onto shared OpenTelemetry collectors and one Grafana platform, then retired the older stacks.',
    tools: ['OpenTelemetry', 'Grafana', 'Beyla', 'Prometheus', 'Loki'],
  },
  {
    id: 'secrets', kind: 'Security', title: 'Secrets that renew themselves',
    text: 'Alerts before expiry, jobs that rotate credentials, and database passwords that never reach Terraform state.',
    tools: ['HashiCorp Vault', 'Microsoft Entra ID', 'RDS', 'Terraform'],
  },
];

export const certifications = [
  { short: 'RHCSA', name: 'Red Hat Certified System Administrator (RHCSA)', issuer: 'Red Hat', url: 'https://www.credly.com/badges/a9c8e508-7de7-4cc0-b105-0d3ebcaeca11/public_url' },
  { short: 'Terraform Associate', name: 'HashiCorp Certified: Terraform Associate (004)', issuer: 'HashiCorp, an IBM company', url: 'https://www.credly.com/badges/94335ffa-654e-4c36-b4ed-efd8aa6dda29/public_url' },
];

export const timeline = [
  {
    period: 'Oct to Dec 2026',
    title: 'Credentials, certificates and visibility',
    items: ['Ephemeral database passwords', 'Certificate expiry notifier', 'Entra ID secret rotation', 'PostHog logging and Helm chart', 'Node security patching', 'Vault metadata as code', 'Terraform upgrade', 'Istio upgrade', 'Kiali', 'CI runner migration planning'],
  },
  {
    period: 'Jul to Sep 2026',
    title: 'New registry, newer clusters',
    items: ['OpenTelemetry in production', 'Credential auto-rotation', 'Istio and EKS upgrades', 'ECR to NGC migration', 'Shared CI images', 'Superset and legacy cluster removal', 'Node right-sizing'],
  },
  {
    period: 'Apr to Jun 2026',
    title: 'Tighter access',
    items: ['Vault consolidation', 'IAM hardening', 'Container scanning', 'Gateway role-based access', 'Retool recovery', 'Dash Enterprise decommissioning', 'Observability design'],
  },
  {
    period: 'Jan to Mar 2026',
    title: 'Pulumi to Terraform begins',
    items: ['Distroless images', 'SAST', 'Move to central Grafana with OpenTelemetry', 'Dash Enterprise work', 'Start of Pulumi to Terraform migration', 'Supply-chain response'],
  },
  {
    period: 'Oct to Dec 2025',
    title: 'More services, cleaner permissions',
    items: ['AI chat service delivery', 'Temporal workers', 'IAM role consolidation', 'EKS upgrade', 'Expiry notifier', 'Superset roles', 'Embedded UI pipeline'],
  },
  {
    period: 'Jun to Sep 2025',
    title: 'GitOps goes live',
    items: ['Argo CD and GitOps rollout', 'Single sign-on', 'Vault integration', 'Gateway authentication and user logging', 'Load balancer logging'],
  },
  {
    period: 'Jan to May 2025',
    title: 'Joined, and rebuilt the pipelines',
    items: ['CI/CD for backend and frontend', 'Liquibase migrations', 'Testcontainers', 'A new test environment', 'PostHog upgrade', 'Argo CD proof of concept'],
  },
];

export const principles = [
  { title: 'Small, staged changes', text: 'Development, then staging, then production.' },
  { title: 'Everything reviewed', text: 'Changes run in pipelines, not from a laptop.' },
  { title: 'Always a way back', text: 'Every change says how to roll it back.' },
  { title: 'No surprises', text: 'Teams hear from me before a change.' },
];

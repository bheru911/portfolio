/** Early figures, measured about a day after the change. "after" is relative to a "before" of 100. */
export const nodeMove = [
  { label: 'Web latency, median (p50)', change: '63% lower', after: 37 },
  { label: 'Web latency, slowest 1% (p99)', change: '25% lower', after: 75 },
  { label: 'API latency, median (p50)', change: '36% lower', after: 64 },
  { label: 'Reads on one API, slowest 5% (p95)', change: '64% lower', after: 36 },
  { label: 'Node CPU use', change: '55% lower', after: 45 },
  { label: 'Node cost per hour', change: '15% lower', after: 85 },
];

export const highlights = [
  {
    title: 'Brought GitOps to the product teams',
    text: 'Built the Argo CD and Kustomize setup from its first day and moved services to a build-once, deploy-many flow. I am the top human contributor to the GitOps repository.',
  },
  {
    title: 'Helped move the platform to Terraform',
    text: 'Took stacks from Pulumi to Terraform and Terragrunt. I am the top contributor to the deployment repository, with about 44% of its commits.',
  },
  {
    title: 'Moved every application to a new registry',
    text: 'Migrated container images from Amazon ECR to NVIDIA NGC, with my own tooling to copy images, rewrite manifests and retire the old registries.',
  },
  {
    title: 'Brought observability together',
    text: 'Consolidated onto shared OpenTelemetry collectors and one Grafana platform, then retired the older stacks.',
  },
  {
    title: 'Automated secret handling',
    text: 'Credential rotation, expiry alerts, and passwords kept out of Terraform state.',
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
  { title: 'Small, staged changes', text: 'Development first, then staging, then production, each checked before the next.' },
  { title: 'Everything through review', text: 'Infrastructure changes run in pipelines, not from a laptop.' },
  { title: 'Evidence and a way back', text: 'Each change explains its impact, shows how it was tested and says how to roll back.' },
  { title: 'Clear communication', text: 'I warn affected teams before a change and post short status updates.' },
];

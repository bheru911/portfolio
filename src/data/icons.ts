import {
  siApachekafka, siApachesuperset, siArgo, siCaddy, siClaude, siClickhouse, siCursor, siCypress, siDatabricks, siDocker,
  siFluentbit, siGithubcopilot, siGitlab, siGnubash, siGo, siGooglecloud, siGrafana, siHashicorp, siHelm, siIstio, siJest,
  siJsonwebtokens, siKubernetes, siLiquibase, siNginx, siNvidia, siOpenid, siOpentelemetry, siPlotly, siPosthog,
  siPostgresql, siPrecommit, siPrometheus, siPulumi, siPython, siRedis, siRetool, siSemanticrelease, siTemporal,
  siTerraform, siTrivy, siTypescript, siVault, siYaml,
} from 'simple-icons';
import { areas, toolbox } from './work';

/** Tools with a logo (24 x 24). The rest show their first letter. */
const logos: Record<string, { path: string }> = {
  GCP: siGooglecloud, Terraform: siTerraform, Pulumi: siPulumi, Kubernetes: siKubernetes, Helm: siHelm, Istio: siIstio,
  NGINX: siNginx, 'Argo CD': siArgo, 'GitLab CI/CD': siGitlab, 'GitLab runners': siGitlab, 'semantic-release': siSemanticrelease,
  'pre-commit': siPrecommit, Docker: siDocker, BuildKit: siDocker, 'NVIDIA NGC': siNvidia, 'HashiCorp Vault': siVault,
  'Vault Agent': siVault, 'Vault Secrets Operator': siVault, OIDC: siOpenid, JWT: siJsonwebtokens, OpenTelemetry: siOpentelemetry,
  Grafana: siGrafana, 'Grafana Alloy': siGrafana, Prometheus: siPrometheus, 'kube-state-metrics': siKubernetes,
  'Fluent Bit': siFluentbit, PostgreSQL: siPostgresql, Liquibase: siLiquibase, Redis: siRedis, Temporal: siTemporal,
  ClickHouse: siClickhouse, Kafka: siApachekafka, Databricks: siDatabricks, PostHog: siPosthog, 'Apache Superset': siApachesuperset,
  Retool: siRetool, 'Plotly Dash Enterprise': siPlotly, Caddy: siCaddy, Trivy: siTrivy, Cypress: siCypress, Jest: siJest,
  Python: siPython, Bash: siGnubash, HCL: siHashicorp, YAML: siYaml, Go: siGo, TypeScript: siTypescript, 'Claude Code': siClaude,
  Cursor: siCursor, 'GitHub Copilot': siGithubcopilot,
};

export const logo = (tool: string): string | undefined => logos[tool]?.path;

const known = new Set(toolbox.flatMap((g) => g.tools));
for (const tool of Object.keys(logos)) {
  if (!known.has(tool)) throw new Error(`src/data/icons.ts has a logo for "${tool}", which isn't in the tools list.`);
}

/** Line drawings (24 x 24) for the areas of work. */
export const glyphs: Record<string, string> = {
  'infrastructure-as-code': 'M4 13h7v7H4zM13 13h7v7h-7zM8.5 4h7v7h-7z',
  kubernetes: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 9a3 3 0 100 6 3 3 0 000-6zM12 3v6M20 7.5l-5.4 3M20 16.5l-5.4-3M12 21v-6M4 16.5l5.4-3M4 7.5l5.4 3',
  gitops: 'M6 8.5v7M6 3.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM6 15.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM18 3.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM18 8.5c0 5-6 4-11 8',
  'ci-cd': 'M8 8a4.5 4.5 0 100 8c3-1.5 5-6.5 8-8a4.5 4.5 0 110 8c-3-1.5-5-6.5-8-8z',
  secrets: 'M8 11a4.5 4.5 0 100 9 4.5 4.5 0 000-9zM11.2 12.3L20 3.5M16 7.5l3 3M13.5 10l2 2',
  observability: 'M3 20h18M6 16v-5M11 16V5M16 16V9M20.5 16v-3',
  security: 'M12 3l8 3v6c0 5-3.5 7.8-8 9-4.5-1.2-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5',
  data: 'M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',
  teams: 'M8 5a3 3 0 100 6 3 3 0 000-6zM2.5 20c0-7 11-7 11 0M16.5 6.5a2.5 2.5 0 110 5M16 14c3.5 0 5.5 2 5.5 6',
  'own-tools': 'M20 7.5a5 5 0 01-6.6 4.7L7 18.7a2.3 2.3 0 01-3.3-3.3l6.5-6.4A5 5 0 0116.5 4L13.8 6.8l.8 2.6 2.6.8z',
};
for (const a of areas) if (!glyphs[a.id]) throw new Error(`Area "${a.id}" needs a drawing in src/data/icons.ts.`);

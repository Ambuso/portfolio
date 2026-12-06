// Jobs, education and tools: the facts the Experience section lists.

export type Job = {
  dates: string
  title: string
  org: string
  summary: string
}

/** Newest first. */
export const jobs: Job[] = [
  {
    dates: 'Dec 2026 – now',
    title: 'Data & Infrastructure Engineer',
    org: 'Fireside Group Ltd',
    summary:
      'My role grew from building Fireside’s platform to running it. I now answer for everything in production: the Airflow platform, Ticket Ops, Fireside Reports, FleetNow and the servers under them. My job is to keep them secure, fast and recoverable, so the data stays right, attacks are caught early, backups are proven by restoring them, and every release ships safely. My first week: a full security review of Ticket Ops and Fireside Reports, with every finding logged and the urgent ones fixed.',
  },
  {
    dates: 'Jan 2026 – Nov 2026',
    title: 'Data Engineer',
    org: 'Fireside Group Ltd',
    summary:
      'Designed and built Fireside’s data standard and the Airflow platform behind it. Ticket Ops, Fireside Reports and FleetNow all read from it. Worked on all three apps, moved Fireside Reports onto the pipeline’s Gold views, and wrote the 37-page operations guide.',
  },
  {
    dates: 'Jan 2023 – Dec 2025',
    title: 'GIS Expert',
    org: 'Renaissance Planning Limited',
    summary:
      'Designed and ran PostgreSQL/PostGIS geodatabases for planning teams, automated spatial workflows in Python and GeoPandas, and produced county planning maps.',
  },
  {
    dates: 'Jan 2022 – Dec 2022',
    title: 'Data Engineer',
    org: 'Ngeni Labs',
    summary:
      'Moved legacy ETL to ELT on dbt, Snowflake and Fivetran: 40% faster pipelines and 26% lower infrastructure cost. Built batch and streaming pipelines with Airflow, Spark, Kafka and AWS.',
  },
  {
    dates: 'Mar 2021 – Dec 2021',
    title: 'Assistant Physical Planner (Intern)',
    org: 'Nairobi City County',
    summary: 'Field data collection, GIS analysis and Power BI dashboards for city planning projects.',
  },
]

export type Course = { name: string; where: string }

export const education: Course[] = [
  { name: 'BA, Urban & Regional Planning', where: 'University of Nairobi, 2024' },
  { name: 'Software Engineering', where: 'Reduzer School, 2026–2027 (in progress)' },
  { name: 'Data Analytics, Data Science & AI', where: 'LUX Dev Academy, 2025' },
  { name: 'Data Protection', where: 'Strathmore University, 2026' },
]

export type ToolGroup = { group: string; tools: string }

export const tools: ToolGroup[] = [
  { group: 'Orchestration & data', tools: 'Airflow, dbt, Spark, Kafka, Prefect, Fivetran' },
  { group: 'Platform', tools: 'Kubernetes, Helm, Argo CD, Docker, Nginx, GitHub Actions, Linux' },
  {
    group: 'Security & operations',
    tools: 'Linux and Kubernetes hardening, vulnerability scanning, restore-tested backups, incident runbooks',
  },
  {
    group: 'Cloud & databases',
    tools: 'AWS (S3, Glue, Athena, Redshift), Azure Data Factory, PostgreSQL, PostGIS, Snowflake, Supabase',
  },
  { group: 'Geospatial', tools: 'QGIS, ArcGIS, GeoPandas, GDAL, MapLibre GL, Leaflet' },
  { group: 'Languages & web', tools: 'Python, SQL, R, TypeScript, Next.js, React' },
  { group: 'Learning now', tools: 'Kubernetes security (CKA, then CKS), Prometheus and Grafana, Wazuh, Terraform' },
]

import Link from 'next/link'
import { Ext, Label, Meta, Row, Section } from '@/components/layout'

export function MapKwetu() {
  return (
    <Section id="mapkwetu">
      <Row
        margin={
          <>
            <Label>MapKwetu</Label>
            <p>My own product</p>
          </>
        }
      >
        <h2>Africa’s energy infrastructure on one map</h2>
        <p className="standfirst">
          “Kwetu” is Swahili for “our place”. It’s the product I’m building outside work, for anyone who needs to know
          what’s already on the ground before they plan a project.
        </p>
        <figure className="fig shot">
          <picture>
            <source srcSet="/assets/projects/mapkwetu.webp" type="image/webp" />
            <img
              src="/assets/projects/mapkwetu.jpg"
              alt="MapKwetu's Atlas Intelligence workspace: a form to screen a Kenyan site by coordinates and search radius, next to a map of Africa"
              width={1600}
              height={902}
              loading="lazy"
            />
          </picture>
          <figcaption>
            <span className="fig-n">Fig. 4</span>Atlas Intelligence: screen a Kenyan site by its coordinates and a
            search radius.
          </figcaption>
        </figure>
      </Row>
      <Row
        className="entry"
        margin={
          <Meta
            items={[
              ['Status', 'Live, early access'],
              ['Stack', 'Next.js, MapLibre GL, Python, GeoPandas, Vercel'],
            ]}
          />
        }
      >
        <div className="cols2">
          <p>
            An atlas of power plants, the transmission grid, substations, data centres and subsea cables across Africa,
            built from public datasets with a source note on every layer. So far it maps <b>631 power plants</b> and{' '}
            <b>160.5&nbsp;GW</b> of capacity.
          </p>
          <p>
            On top sits <b>Atlas Intelligence</b>. Drop a pin anywhere in Kenya, the first market for site screening,
            and see the infrastructure around it, the gaps in the data and the questions to ask next. It says plainly
            what it can’t tell you, such as grid capacity.
          </p>
        </div>
        <p className="links-line">
          <Ext href="https://africapowergrid.vercel.app/">Open MapKwetu ↗</Ext>
          <Ext href="https://africapowergrid.vercel.app/intelligence">Try site screening ↗</Ext>
          <Ext href="https://github.com/Ambuso/Africa-Power-Atlas">Code ↗</Ext>
        </p>
      </Row>
    </Section>
  )
}

const smallProjects = [
  {
    name: 'Hourly crypto price ETL',
    href: 'https://github.com/Ambuso/Crypto-etl-airflow',
    desc: 'An Airflow DAG that pulls market prices every hour, normalises them and loads them into PostgreSQL. Runs in Docker.',
    kind: 'Pipeline',
  },
  {
    name: 'YouTube channel analytics',
    href: 'https://github.com/Ambuso/Dw-Youtube-Channel-Analysis',
    desc: 'Collects channel and video statistics, processes them with Spark and serves dashboards in Grafana.',
    kind: 'Analytics',
  },
  {
    name: 'ambusoetl',
    href: 'https://github.com/Ambuso/ambusoetl',
    desc: 'A small installable Python package that pulls OpenWeatherMap data and loads it into PostgreSQL.',
    kind: 'Package',
  },
  {
    name: 'Data engineering notes',
    href: 'https://github.com/Ambuso/data-engineering-notes',
    desc: 'My working notes on Python, SQL and data engineering, including a PostgreSQL and PostGIS setup guide with tuning and spatial indexes.',
    kind: 'Notes',
  },
]

export function OpenSource() {
  return (
    <Section id="code">
      <Row margin={<Label>Open source</Label>}>
        <h2>Code you can read and run</h2>
        <p className="standfirst">My Fireside code is private. These repositories are public, so you can see how I work.</p>
      </Row>
      <Row
        as="article"
        className="entry"
        margin={
          <Meta
            items={[
              ['Kind', 'Data platform'],
              ['Stack', 'Airflow 3, Kubernetes, Helm, Argo CD, PostGIS, GitHub Actions'],
            ]}
          />
        }
      >
        <h3>East African Rift earthquake platform</h3>
        <p>
          The patterns from my day job, in a repo anyone can run. The USGS earthquake feed lands in PostGIS every 15
          minutes through Bronze, Silver and Gold, run by Airflow 3 on Kubernetes and deployed by Argo CD. It has a
          quality gate, a health check with Nagios exit codes, a runbook and decision records.
        </p>
        <p className="flow">USGS feed → bronze → quality gate → silver → gold</p>
        <p className="flow">git → Argo CD → PostGIS (wave 0) → Airflow (wave 1)</p>
        <p className="links-line">
          <Ext href="https://github.com/Ambuso/rift-quake-platform">Code ↗</Ext>
          <Link href="/writing/airflow-3-kubernetes-argo-cd">How it’s deployed</Link>
          <Link href="/writing/idempotent-loads-quality-gate">How it stays correct</Link>
        </p>
      </Row>
      <Row margin={<p>Smaller projects</p>}>
        <ul className="index">
          {smallProjects.map((p) => (
            <li key={p.href}>
              <a href={p.href} target="_blank" rel="noopener">
                <span className="i-name">{p.name}</span>
                <span className="i-desc">{p.desc}</span>
                <span className="i-kind">{p.kind} ↗</span>
              </a>
            </li>
          ))}
        </ul>
      </Row>
    </Section>
  )
}

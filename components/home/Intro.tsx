import { Ext } from '@/components/layout'
import { site } from '@/content/site'

const facts: [string, React.ReactNode][] = [
  ['Role', 'Data and infrastructure engineer: data platforms, cloud infrastructure and geospatial'],
  ['Now', 'Data & Infrastructure Engineer at Fireside, running the platform I designed'],
  [
    'Based',
    <>
      Nairobi, Kenya<span className="coords">1°17′ S, 36°49′ E</span>
    </>,
  ],
  ['Hours', 'UTC+3: all of Europe’s working day, and US East Coast mornings'],
  [
    'Seeking',
    <>
      A remote role designing and building data platforms, <span className="nw">full-time</span> or contract
    </>,
  ],
  ['Interests', 'Data platforms, geospatial data, energy and infrastructure in Africa'],
]

export function Intro() {
  return (
    <section className="intro wrap" aria-labelledby="intro-name">
      <h1 id="intro-name">{site.name}</h1>
      <div className="intro-grid">
        <div>
          <p className="lead">
            I’m a data and infrastructure engineer in Nairobi. I design whole systems and then build them: the data
            platform, the infrastructure under it, and the apps people use on top.
          </p>
          <p className="intro-text">
            At Fireside I designed the data standard that operations, reporting and logistics all read from, moved it
            onto Airflow&nbsp;3 and Kubernetes, and helped build the apps on top. Since December 2026 I also run what I
            built, and keep it secure, fast and recoverable. I trained as an urban planner, so maps keep turning up in
            my work: on my own time I build <a href="#mapkwetu">MapKwetu</a>, an atlas of Africa’s energy
            infrastructure.
          </p>
          <p className="intro-links">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <Ext href={site.cv}>CV (PDF)</Ext>
            <Ext href={site.github}>GitHub</Ext>
            <Ext href={site.linkedin}>LinkedIn</Ext>
          </p>
        </div>
        <dl className="titleblock">
          {facts.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

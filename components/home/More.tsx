import { CopyEmail } from '@/components/CopyEmail'
import { Ext, Label, Row, Section } from '@/components/layout'
import { MapGallery, type MapPlate } from '@/components/MapGallery'
import { PostList } from '@/components/PostList'
import { education, jobs, tools } from '@/content/career'
import { posts } from '@/content/posts'
import { site } from '@/content/site'

export function Writing() {
  return (
    <Section id="writing">
      <Row
        margin={
          <>
            <Label>Writing</Label>
            <p>
              <a href="/writing/feed.xml">RSS feed</a>
            </p>
          </>
        }
      >
        <h2>Notes from building in production</h2>
        <p className="standfirst">
          Practical write-ups of things I’ve built, with the code. I write them so the next person, often me, doesn’t
          have to work it out again.
        </p>
        <PostList posts={posts} />
      </Row>
    </Section>
  )
}

const plates: MapPlate[] = [
  { n: 1, title: 'Urban hierarchy', alt: "Map of the county's urban hierarchy, with towns ranked by size and function" },
  { n: 2, title: 'Water proposals', alt: 'Map of proposed water supply infrastructure across the county' },
  { n: 3, title: 'Land-use zones', alt: 'Map of proposed land-use zones' },
  { n: 4, title: 'Link roads', alt: 'Map of proposed link roads' },
]

export function Maps() {
  return (
    <Section id="maps">
      <Row
        margin={
          <>
            <Label>Maps</Label>
            <p>
              Renaissance Planning
              <br />
              2023 – 2025
            </p>
          </>
        }
      >
        <h2>County spatial planning</h2>
        <p className="standfirst">
          Maps I made in ArcMap for a county spatial plan at Renaissance Planning. Select one to see it full size.
        </p>
        <MapGallery plates={plates} />
      </Row>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience">
      <Row margin={<Label>Experience</Label>}>
        <h2>Where I’ve worked</h2>
        <p className="standfirst">
          City planning taught me maps and spatial data. Data engineering taught me pipelines. Fireside put both into
          production, and then handed me the keys to run it.
        </p>
      </Row>
      <div className="jobs">
        {jobs.map((job) => (
          <Row key={`${job.title}-${job.dates}`} className="job" margin={<p>{job.dates}</p>}>
            <h3>{job.title}</h3>
            <p className="org">{job.org}</p>
            <p>{job.summary}</p>
          </Row>
        ))}
      </div>
      <Row margin={<Label>Education</Label>}>
        <ul className="edu">
          {education.map((course) => (
            <li key={course.name}>
              <b>{course.name}</b> <span>· {course.where}</span>
            </li>
          ))}
        </ul>
      </Row>
      <Row id="stack" margin={<Label>Tools</Label>}>
        <dl className="tools">
          {tools.map(({ group, tools }) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{tools}</dd>
            </div>
          ))}
        </dl>
      </Row>
    </Section>
  )
}

export function Contact() {
  return (
    <Section id="contact">
      <Row margin={<Label>Contact</Label>}>
        <h2>Hiring, or planning a data platform?</h2>
        <p className="standfirst">
          Email is the quickest way to reach me. I’m on UTC+3 and open to remote work,{' '}
          <span className="nw">full-time</span> or contract.
        </p>
        <CopyEmail email={site.email} />
        <p className="links-line">
          <Ext href={site.linkedin}>LinkedIn ↗</Ext>
          <Ext href={site.github}>GitHub ↗</Ext>
          <Ext href={site.cv}>CV, PDF ↓</Ext>
        </p>
      </Row>
    </Section>
  )
}

import Link from 'next/link'
import { Label, Meta, Row, Section } from '@/components/layout'
import { LineageFigure } from './LineageFigure'

const platformNumbers: [string, string][] = [
  ['221,737', 'source records verified and kept through the migration'],
  ['35 of 35', 'tickets matched in every layer on cutover day'],
  ['15 min', 'for a new field ticket to reach all three apps'],
  ['9', 'DAGs: ingest every 15 minutes, publish Gold every minute'],
  ['37 pages', 'of operations guide, in 23 chapters'],
  ['1 revert', 'to roll back: the old n8n path is off but kept'],
]

// Sample rows for the figures. Made-up data: the real screens hold customer details.
const openTickets = [
  { id: 'WOT0000128', left: '8 min', late: true, cluster: 'Kasarani', state: 'Assigned' },
  { id: 'WOT0000131', left: '3 h', late: false, cluster: 'Nyali', state: 'Accepted' },
  { id: 'WOT0000140', left: '6 h', late: false, cluster: 'Juja', state: 'Open' },
  { id: 'WOT0000143', left: '11 h', late: false, cluster: 'Mtwapa', state: 'Open' },
]

const freshness = [
  { stream: 'CRQ', seen: '06:12', age: '6 min', state: 'Fresh' },
  { stream: 'INC', seen: '06:09', age: '9 min', state: 'Fresh' },
  { stream: 'Combined', seen: '06:09', age: '9 min', state: 'Fresh' },
]

const reviewScope = [
  ['Sign-in', 'password and PIN guessing limits, lockouts, error messages that give nothing away'],
  ['Sessions', 'token signing, lifetime, single sign-on return addresses, emailed links'],
  ['Data access', 'API routes, SQL, database roles and privileged functions'],
  ['The browser', 'security headers checked on the live sites, HTML output'],
  ['Supply chain', 'committed secrets and every third-party package'],
]

const nearestVehicles = [
  { plate: 'KAA 001A', team: 'FTTH team', distance: '6.4 km' },
  { plate: 'KAA 002B', team: 'Fibre maintenance', distance: '6.7 km' },
  { plate: 'KAA 004D', team: 'FTTH team', distance: '9.1 km' },
]

export function Work() {
  return (
    <Section id="work">
      <Row
        margin={
          <>
            <Label>Work</Label>
            <p>
              Fireside Group
              <br />
              Jan 2026 – now
            </p>
          </>
        }
      >
        <h2>One pipeline, three apps, and the security of all of it</h2>
        <p className="standfirst">
          Fireside runs ISP and fibre field service across Kenya and Uganda. I designed how its ticket data is
          collected, checked and served. Three apps now read from that pipeline: Ticket Ops for operations, Fireside
          Reports for management and FleetNow for logistics. I helped build all three, and since December I’m the one
          who keeps them secure and running.
        </p>
      </Row>

      <Row
        as="article"
        className="entry"
        margin={
          <Meta
            items={[
              ['Status', 'In production'],
              ['Stack', 'Airflow 3, Kubernetes, Helm, Argo CD, PostgreSQL, PL/pgSQL, Python'],
              [
                'Code',
                <>
                  Private. I’m happy to walk through the design in an interview, and the{' '}
                  <Link href="/writing">write-ups</Link> use the same patterns.
                </>,
              ],
            ]}
          />
        }
      >
        <h3>The data standard and platform</h3>
        <div className="split">
          <div className="text">
            <p>
              <b>The problem.</b> Field tickets arrived as ServiceNow exports handled by n8n workflows. Each team read
              them differently. There was no shared model, no automated checks, and no safe way to undo a change.
            </p>
            <p>
              <b>What I built.</b>
            </p>
            <ul className="list">
              <li>
                A canonical Bronze, Silver and Gold model. Original exports are archived and verified, source history
                can’t be overwritten, human corrections survive every reload, and every app gets stable IDs.
              </li>
              <li>Data contracts for each app that reads the data, including a FleetNow contract that CI checks on every change.</li>
              <li>
                Quality gates every 5 minutes for freshness, publication backlog, field coverage, and an ownership rule
                that keeps wrong records out of reports.
              </li>
              <li>Nine Airflow 3 DAGs on Kubernetes, deployed with the official Helm chart, pinned image digests and Argo CD.</li>
              <li>A 37-page architecture and operations guide: lineage, business rules, incident diagnosis, rollback and production readiness.</li>
            </ul>
          </div>
          <div className="aside-col">
            <LineageFigure />
            <table className="numbers">
              <caption>
                <span className="fig-n">Table 1</span>The platform in numbers
              </caption>
              <tbody>
                {platformNumbers.map(([figure, meaning]) => (
                  <tr key={figure}>
                    <th scope="row">{figure}</th>
                    <td>{meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Row>

      <Row
        as="article"
        className="entry"
        margin={
          <Meta
            items={[
              ['Status', 'In daily use'],
              ['My part', 'About 120 commits and 60+ merged pull requests'],
              ['Stack', 'Next.js, React, TypeScript, Supabase, PostgreSQL'],
            ]}
          />
        }
      >
        <h3>Ticket Ops</h3>
        <div className="split">
          <div className="text">
            <p>
              The app ISP dispatchers, team leads and managers use every day to run field work across 30+ clusters in
              Nairobi and the Coast. It tracks every ticket from open to closeout against its SLA, plans each day’s
              dispatchers, technicians and teams, suggests clusters, reassigns tickets in bulk, and closes jobs with
              field power readings, exported to PDF and Excel.
            </p>
            <p>
              My part was daily planning, cluster suggestions, closeout, the SLA display, and publishing each day’s
              plan into live assignments in one atomic step.
            </p>
          </div>
          <figure className="fig">
            <div className="spec-wrap">
              <table className="spec">
                <thead>
                  <tr>
                    <th>Ticket</th>
                    <th>SLA left</th>
                    <th>Cluster</th>
                    <th>State</th>
                  </tr>
                </thead>
                <tbody>
                  {openTickets.map((t) => (
                    <tr key={t.id}>
                      <td>{t.id}</td>
                      <td className={t.late ? 'late' : undefined}>{t.left}</td>
                      <td>{t.cluster}</td>
                      <td>{t.state}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <figcaption>
              <span className="fig-n">Fig. 2</span>Open tickets as Ticket Ops lists them, with made-up data. The real
              screen holds customer details.
            </figcaption>
          </figure>
        </div>
      </Row>

      <Row
        as="article"
        className="entry"
        margin={
          <Meta
            items={[
              ['Status', 'In daily use'],
              ['My part', '240+ commits since October 2026'],
              ['Stack', 'Next.js, TypeScript, PostgreSQL, Python, Kubernetes, Argo CD'],
            ]}
          />
        }
      >
        <h3>Fireside Reports</h3>
        <div className="split">
          <div className="text">
            <p>
              Where management sees the business: the Situation Room, ISP business intelligence, planning and rollout
              targets, warehouse SLAs and the weekly brief. Every report is built from a saved snapshot, and every
              download is checked against the reader’s department and role before it leaves the server.
            </p>
            <p>
              The live ISP numbers come straight from my pipeline. I moved the Situation Room onto the Gold views, so
              the summary, the regional ageing matrix and the Excel download all count the same tickets. The screen
              also shows how fresh the data is, and marks it stale when no update has arrived for 35 minutes during
              working hours, instead of quietly showing old numbers.
            </p>
            <p>
              I also credit dispatchers from each day’s saved plan, rolled the reports into the approved clusters, and
              made the heaviest pages load one section at a time.
            </p>
          </div>
          <figure className="fig">
            <div className="spec-wrap">
              <table className="spec">
                <thead>
                  <tr>
                    <th>Stream</th>
                    <th>Last seen</th>
                    <th>Age</th>
                    <th>State</th>
                  </tr>
                </thead>
                <tbody>
                  {freshness.map((f) => (
                    <tr key={f.stream}>
                      <td>{f.stream}</td>
                      <td>{f.seen}</td>
                      <td>{f.age}</td>
                      <td>{f.state}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <figcaption>
              <span className="fig-n">Fig. 3</span>How fresh the pipeline’s data is, as the Situation Room reports it.
              The older stream sets the combined state. Example times.
            </figcaption>
          </figure>
        </div>
      </Row>

      <Row
        as="article"
        className="entry"
        margin={
          <Meta
            items={[
              ['Status', 'In daily use'],
              ['Fleet', 'About 90 vehicles in Kenya and Uganda'],
              ['Stack', 'FastAPI, Supabase, PostGIS, React, Argo CD'],
            ]}
          />
        }
      >
        <h3>FleetNow</h3>
        <div className="split">
          <div className="text">
            <p>
              Fireside’s fleet platform. It shows live GPS positions and trip history for every vehicle, keeps fuel and
              maintenance records next to the fleet, and puts open ISP tickets on the same map, where PostGIS finds the
              nearest vehicle.
            </p>
            <p>
              I built the feed that brings ISP tickets, clusters and vehicle teams into FleetNow, with a versioned data
              contract that CI checks, and worked on the platform with the engineering team.
            </p>
          </div>
          <figure className="fig">
            <p className="spec-note">
              <b>93</b> vehicles · <b>8</b> moving · <b>50</b> parked · <b>35</b> offline
            </p>
            <div className="spec-wrap">
              <table className="spec">
                <thead>
                  <tr>
                    <th>Vehicle</th>
                    <th>Team</th>
                    <th>Distance</th>
                  </tr>
                </thead>
                <tbody>
                  {nearestVehicles.map((v) => (
                    <tr key={v.plate}>
                      <td>{v.plate}</td>
                      <td>{v.team}</td>
                      <td>{v.distance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <figcaption>
              <span className="fig-n">Fig. 4</span>Nearest eligible vehicles for an open ticket. Made-up plates and
              numbers.
            </figcaption>
          </figure>
        </div>
      </Row>

      <Row
        as="article"
        className="entry"
        margin={
          <Meta
            items={[
              ['Status', 'My job since December 2026'],
              ['Scope', 'Ticket Ops, Fireside Reports, FleetNow, n8n and the databases behind them'],
              ['Method', 'Findings register, release checklist and incident runbook for each app'],
            ]}
          />
        }
      >
        <h3>Security</h3>
        <div className="split">
          <div className="text">
            <p>
              Security is now the largest part of my role. In my first week I reviewed Ticket Ops and Fireside Reports
              from end to end, the way an attacker would look at them. Neither review found a way in for someone
              without an account.
            </p>
            <p>
              Then I fixed what the reviews did find. Sign-in and PIN checks now stop guessing however the attacker
              disguises themselves. Browser security headers stop other sites from framing the apps. Privileged
              database functions answer only to the roles that need them, n8n workflows lost access they never needed,
              and vulnerable packages are patched.
            </p>
            <p>
              Every finding goes into a register with its risk, owner and fix, and stays open until the fix is live and
              checked. Each app also has a release checklist and an incident runbook, so security is tracked like any
              other work, not done once and forgotten.
            </p>
          </div>
          <table className="numbers">
            <caption>
              <span className="fig-n">Table 2</span>What each review covered
            </caption>
            <tbody>
              {reviewScope.map(([area, covered]) => (
                <tr key={area}>
                  <th scope="row">{area}</th>
                  <td>{covered}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Row>
    </Section>
  )
}

// Fig. 1: how a field ticket travels from ServiceNow to the three apps that read it.

const LAYERS = [
  { y: 8, label: 'source', title: 'ServiceNow FSM', note: 'every 15 min', kind: 'when' },
  { y: 74, label: 'bronze', title: 'Archive and raw history', note: 'verified, never edited', kind: 'sub' },
  { y: 140, label: 'silver', title: 'One canonical model', note: 'human edits kept', kind: 'sub' },
  { y: 206, label: 'gate', title: 'Quality checks', note: 'every 5 min', kind: 'gate' },
  { y: 272, label: 'gold', title: 'A view per app', note: 'every 1 min', kind: 'when' },
] as const

const APPS = [
  { x: 75, title: 'Ticket Ops', team: 'operations' },
  { x: 220, title: 'Reports', team: 'management' },
  { x: 365, title: 'FleetNow', team: 'logistics' },
]

export function LineageFigure() {
  return (
    <figure className="fig lineage">
      <svg viewBox="0 0 440 456" role="img" aria-labelledby="lineage-title lineage-desc">
        <title id="lineage-title">Fireside data lineage</title>
        <desc id="lineage-desc">
          Field tickets from ServiceNow are archived in Bronze, modelled in Silver, checked by a quality gate every five
          minutes and published to Gold every minute. Ticket Ops, Fireside Reports and FleetNow all read from Gold.
          Airflow 3 on Kubernetes runs every step.
        </desc>
        <defs>
          <marker id="arrow" viewBox="0 0 8 8" refX="7.5" refY="4" markerWidth="7" markerHeight="7" orient="auto">
            <path className="ln-arrow" d="M0 0.8 L8 4 L0 7.2 Z" />
          </marker>
        </defs>

        {/* Arrows down the stack, then fanning out to the apps. */}
        {['M220 54 V73', 'M220 120 V139', 'M220 186 V205', 'M220 252 V271', 'M220 318 V371', 'M220 342 H75 V371', 'M220 342 H365 V371'].map(
          (d) => (
            <path key={d} className="ln-wire" d={d} markerEnd="url(#arrow)" />
          ),
        )}

        <path className="ln-dim" d="M33 74 H25 V318 H33" />
        <text className="ln-label" transform="translate(16 196) rotate(-90)" textAnchor="middle">
          Airflow 3 · Kubernetes
        </text>

        {LAYERS.map(({ y, label, title, note, kind }) => (
          <g key={label}>
            <rect className={kind === 'gate' ? 'ln-box ln-gate' : 'ln-box'} x="40" y={y} width="360" height="46" />
            <text className={kind === 'gate' ? 'ln-label ln-red' : 'ln-label'} x="54" y={y + 18}>
              {label}
            </text>
            <text className="ln-title" x="54" y={y + 37}>
              {title}
            </text>
            <text
              className={kind === 'sub' ? 'ln-sub' : kind === 'gate' ? 'ln-when ln-red' : 'ln-when'}
              x="386"
              y={y + (kind === 'sub' ? 28 : 27)}
              textAnchor="end"
            >
              {note}
            </text>
          </g>
        ))}

        {APPS.map(({ x, title, team }) => (
          <g key={title}>
            <rect className="ln-box ln-app" x={x - 65} y="372" width="130" height="50" />
            <text className="ln-label" x={x} y="391" textAnchor="middle">
              serve
            </text>
            <text className="ln-title" x={x} y="411" textAnchor="middle">
              {title}
            </text>
            <text className="ln-sub" x={x} y="442" textAnchor="middle">
              {team}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>
        <span className="fig-n">Fig. 1</span>How a field ticket reaches three departments. Airflow 3 on Kubernetes runs
        every step.
      </figcaption>
    </figure>
  )
}

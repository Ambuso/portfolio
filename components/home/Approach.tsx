import { Label, Row, Section } from '@/components/layout'

const habits = [
  {
    rule: 'Keep the original.',
    why: 'Raw source data is archived and verified before anything transforms it. If a rule turns out wrong, I replay history instead of guessing.',
  },
  {
    rule: 'Make every change reversible.',
    why: 'Images pinned by digest, deploys through Git, and the old path kept ready until the new one has proven itself. Rollback is a revert.',
  },
  {
    rule: 'Prove it before saying it works.',
    why: 'Shadow runs, row counts and parity checks against the old system. On Fireside’s cutover day, all 35 new tickets matched in every layer.',
  },
  {
    rule: 'Write it down.',
    why: 'Runbooks that go symptom, evidence, remedy. Decision records for the big choices. A guide good enough that nobody has to wait for me.',
  },
]

export function Approach() {
  return (
    <Section id="approach">
      <Row margin={<Label>Approach</Label>}>
        <h2>How I work</h2>
        <ol className="habits">
          {habits.map(({ rule, why }) => (
            <li key={rule}>
              <h3>{rule}</h3>
              <p>{why}</p>
            </li>
          ))}
        </ol>
      </Row>
    </Section>
  )
}

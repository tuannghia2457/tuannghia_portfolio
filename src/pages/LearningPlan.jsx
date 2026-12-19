import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import SectionRail from '../components/SectionRail'
import { learningPlan } from '../learning-plan'
import './learning-plan.css'

const sections = [{ id: 'intro', title: 'Intro' }, { id: 'goals', title: 'Goals' }, { id: 'next', title: '2027' }]

function EvidenceLink({ item }) {
  const label = <>{item.text}{item.date && <span className="mono lp-date"> · {item.date}</span>}{item.ref && <span className="mono lp-ref"> · Appendix {item.ref}</span>}</>
  if (item.to) return <Link className="lp-evidence-link" to={item.to}>{label} <ArrowRight size={14} aria-hidden="true" /></Link>
  if (item.href) return <a className="lp-evidence-link" href={item.href} target="_blank" rel="noreferrer">{label} <ArrowUpRight size={14} aria-hidden="true" /></a>
  return <span>{label}</span>
}

export default function LearningPlanPage() {
  const { pathway, goals, nextGoals } = learningPlan
  return <>
    <SectionRail sections={sections} />
    <header id="intro" className="page-intro section-pad">
      <p className="section-kicker mono">UTS 43030 / Professional learning portfolio</p>
      <h1>Learning plan 2026<span className="period">.</span></h1>
      <p className="page-description">The evidence for my Professional Learning Report: five goals from my learning plan, what I did for each, and what moves to 2027. Appendix codes refer to the report.</p>
      <ul className="lp-pathway">{pathway.map(step => <li key={step.label}><span className="mono">{step.label}</span><strong>{step.role}</strong><span>{step.org}</span></li>)}</ul>
    </header>
    <section id="goals" className="section-pad lp-goals" aria-label="Goals and evidence">
      {goals.map(goal => <article className="lp-goal" key={goal.id} aria-labelledby={`goal-${goal.id}`}>
        <div className="lp-goal-head">
          <span className="mono lp-number">Goal {goal.number}</span>
          <h2 id={`goal-${goal.id}`}>{goal.title}</h2>
          <span className="tag mono" aria-label={`SFIA level ${goal.sfia[0]} to ${goal.sfia[1]}`}>SFIA {goal.sfia[0]} → {goal.sfia[1]}</span>
        </div>
        <p className="lp-why">{goal.why}</p>
        <ul className="lp-evidence">{goal.evidence.map(item => <li key={item.text}><EvidenceLink item={item} /></li>)}</ul>
        {goal.gap && <p className="lp-gap"><span className="mono">Changed from plan</span> {goal.gap}</p>}
      </article>)}
    </section>
    <section id="next" className="section-pad lp-next" aria-labelledby="next-title">
      <p className="section-kicker mono">Next cycle</p>
      <h2 id="next-title">2027 goals<span className="period">.</span></h2>
      <ol>{nextGoals.map(item => <li key={item.by}><span className="mono">{item.by}</span><p>{item.goal}</p></li>)}</ol>
    </section>
  </>
}

import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import SectionRail from '../components/SectionRail'
import { learningPlan } from '../learning-plan'
import './learning-plan.css'

const plan = learningPlan
const sections = [{ id: 'intro', title: 'Intro' }, ...plan.goals.map((goal, i) => ({ id: goal.id, title: `Goal ${i + 1}` })), { id: 'awards', title: 'Awards' }, { id: 'next', title: '2027' }]

function Meta({ item }) { return <>{item.date && <span className="mono lp-meta"> · {item.date}</span>}{item.ref && <span className="mono lp-meta"> · Appendix {item.ref}</span>}</> }
function EvidenceLink({ item }) {
  if (item.to) return <Link className="lp-link" to={item.to}>{item.text}<Meta item={item} /> <ArrowRight size={14} aria-hidden="true" /></Link>
  if (item.href) return <a className="lp-link" href={item.href} target="_blank" rel="noreferrer">{item.text}<Meta item={item} /> <ArrowUpRight size={14} aria-hidden="true" /></a>
  return <span>{item.text}<Meta item={item} /></span>
}

export default function LearningPlanPage() {
  return <>
    <SectionRail sections={sections} />
    <header id="intro" className="page-intro section-pad">
      <p className="section-kicker mono">Assessment 3 / 43030 Professional Practice in Computing</p>
      <h1>Professional learning portfolio<span className="period">.</span></h1>
      <p className="mono lp-session">{plan.session}</p>
      <p className="page-description">{plan.intro}</p>
      <p className="lp-note">{plan.whyHere}</p>
      <dl className="lp-stats">{plan.stats.map(stat => <div key={stat.label}><dt className="mono">{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl>
      <ul className="lp-pathway">{plan.pathway.map(step => <li key={step.label}><span className="mono">{step.label}</span><strong>{step.role}</strong><span>{step.org}</span></li>)}</ul>
    </header>
    <section className="section-pad lp-goals" aria-label="Goals and evidence">
      {plan.goals.map((goal, i) => <article id={goal.id} className="lp-goal" key={goal.id} aria-labelledby={`${goal.id}-title`}>
        <div className="lp-goal-head">
          <span className="mono lp-number">Goal {i + 1}</span>
          <h2 id={`${goal.id}-title`}>{goal.title}</h2>
          <div className="tag-list"><span className="tag mono">{goal.kind}</span><span className="tag mono">{goal.hours} hours planned</span><span className="tag mono" aria-label={`SFIA level ${goal.sfia[0]} to ${goal.sfia[1]}`}>SFIA {goal.sfia[0]} → {goal.sfia[1]}</span></div>
        </div>
        <div className="lp-block"><h3 className="mono">Planned (A1)</h3><p>{goal.planned}</p></div>
        <div className="lp-block"><h3 className="mono">What I did</h3><ul className="lp-did">{goal.did.map(line => <li key={line}>{line}</li>)}</ul></div>
        <div className="lp-block"><h3 className="mono">Evidence</h3><ul className="lp-evidence">{goal.evidence.map(item => <li key={item.text}><EvidenceLink item={item} /></li>)}</ul></div>
        {goal.gap && <p className="lp-gap"><span className="mono">Changed from plan</span> {goal.gap}</p>}
      </article>)}
    </section>
    <section id="awards" className="section-pad lp-section" aria-labelledby="awards-title">
      <p className="section-kicker mono">Recognition</p>
      <h2 id="awards-title">Awards<span className="period">.</span></h2>
      <p className="lp-lead">Results from 2025–2026 where the skills above were used in real products.</p>
      <ul className="lp-awards">{plan.recognition.map(award => <li key={award.result + award.event}>
        <span className="mono lp-meta">{award.project} · {award.date} · Appendix {award.ref}</span>
        <strong>{award.result}</strong>
        {award.href ? <a className="lp-link" href={award.href} target="_blank" rel="noreferrer">{award.event} <ArrowUpRight size={14} aria-hidden="true" /></a> : <span>{award.event}</span>}
      </li>)}</ul>
    </section>
    <section id="next" className="section-pad lp-section" aria-labelledby="next-title">
      <p className="section-kicker mono">Next cycle</p>
      <h2 id="next-title">2027 goals<span className="period">.</span></h2>
      <ol className="lp-next">{plan.nextGoals.map(item => <li key={item.by}><span className="mono">{item.by}</span><p>{item.goal}</p></li>)}</ol>
    </section>
    <section className="section-pad lp-section lp-footer-grid" aria-label="Profiles and use of AI">
      <div><h2 className="mono">Profiles</h2><ul className="lp-evidence">{plan.profiles.map(([label, url]) => <li key={url}><a className="lp-link" href={url} target="_blank" rel="noreferrer">{label}: {url.replace('https://', '')} <ArrowUpRight size={14} aria-hidden="true" /></a></li>)}</ul></div>
      <div><h2 className="mono">Use of AI</h2><p className="lp-lead">{plan.aiUse}</p></div>
    </section>
  </>
}

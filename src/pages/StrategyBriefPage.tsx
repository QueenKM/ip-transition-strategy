import { ArrowDownRight, ArrowRight, ArrowUpRight, ChevronDown, Fuel, Route, Zap } from 'lucide-react'
import { Link } from 'react-router'
import { fleetDemoPath, routes } from '../app/routes'
import { EvidenceBadge, RecordSources } from '../components/evidence/Evidence'
import { strategicChoices, strategyBrief } from '../data/strategyBrief'
import styles from './StrategyBriefPage.module.css'

export default function StrategyBriefPage() {
  return (
    <div className={`page ${styles.brief}`}>
      <header className={styles.hero}>
        <div>
          <p className="eyebrow">Workstream 7 · Presentation brief</p>
          <h1 tabIndex={-1}>Strategic Choices for IP</h1>
          <p className={styles.positioning}>{strategyBrief.positioning}</p>
          <div className={styles.heroActions}>
            <EvidenceBadge type="STRATEGIC RECOMMENDATION" />
            <Link className="button" to={fleetDemoPath}>
              Try the HVO fleet demo <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <aside className={styles.horizon} aria-label="Proposed planning horizon">
          <span>Proposed strategic horizon</span>
          <strong>{strategyBrief.horizon}</strong>
          <p>{strategyBrief.lever}</p>
          <Link to={routes.roadmap}>Follow the roadmap <ArrowRight size={16} aria-hidden="true" /></Link>
        </aside>
      </header>

      <section aria-labelledby="brief-choices">
        <div className={styles.sectionHeading}>
          <div>
            <h2 id="brief-choices">Where IP should focus</h2>
            <p>Two choices connect the external changes to IP’s assets and investment priorities.</p>
          </div>
          <Link to={routes.valueChain}>See how the value chains connect <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className={styles.choices}>
          {strategicChoices.map(({ id, title, initiativeId, signal, context, response, rationale, proof, evidenceIds }) => {
            const Icon = id === 'qualified-liquids' ? Fuel : Zap
            return (
              <article className={styles.choice} data-choice={id} key={id} aria-labelledby={id}>
                <div className={styles.choiceTitle}>
                  <span className={styles.choiceIcon}><Icon size={24} aria-hidden="true" /></span>
                  <h3 id={id}>{title}</h3>
                </div>
                <Link
                  className={styles.signal}
                  to={`${routes.evidence}?tab=evidence&focus=${encodeURIComponent(signal.evidenceId)}`}
                >
                  <strong>{signal.value}</strong>
                  <span>{signal.label}<small>{signal.period}</small></span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
                <dl className={styles.chain}>
                  <div><dt>External change</dt><dd>{context}</dd></div>
                  <div><dt>Proposed response</dt><dd>{response}</dd></div>
                  <div><dt>Strategic and economic rationale</dt><dd>{rationale}</dd></div>
                </dl>
                <div className={styles.proof}>
                  <h4><ArrowDownRight size={17} aria-hidden="true" /> Evidence required to proceed</h4>
                  <p>{proof}</p>
                  <RecordSources record={{ source: [], evidenceIds }} />
                </div>
                <Link className={styles.gateLink} to={`${routes.gate}?initiative=${initiativeId}&stage=pilot`}>
                  Open pilot evidence checks <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            )
          })}
        </div>
      </section>

      <section className={styles.scope} aria-labelledby="brief-scope">
        <div className={styles.sectionHeading}>
          <div>
            <h2 id="brief-scope">What this strategy uses</h2>
            <p>Dated evidence supports the positioning and the trade-offs. Pilot-level investment decisions require separate case evidence.</p>
          </div>
          <Link to={routes.strategy}>Open the integration framework <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className={styles.scopeGrid}>
          {strategyBrief.scope.map(({ title, description, evidenceIds }) => (
            <details className={styles.scopeItem} key={title}>
              <summary>{title}<ChevronDown size={17} aria-hidden="true" /></summary>
              <p>{description}</p>
              <RecordSources record={{ source: [], evidenceIds }} />
            </details>
          ))}
        </div>
      </section>

      <div className={styles.next}>
        <Route size={22} aria-hidden="true" />
        <p><strong>Review the outstanding inputs before planning either pilot.</strong> Site and fleet evidence determine whether each case can proceed.</p>
        <Link className="button button-secondary" to={routes.workstreams}>Check team readiness</Link>
      </div>
    </div>
  )
}

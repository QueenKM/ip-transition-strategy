import { ArrowDown, ArrowRight, ClipboardCheck, FlaskConical, Fuel, Radio, Zap } from 'lucide-react'
import { useState } from 'react'
import styles from './DecisionSpotlight.module.css'

interface DecisionSpotlightProps {
  hasFleetRequest: boolean
  otherMissingChecks: readonly string[]
}

export function DecisionSpotlight({ hasFleetRequest, otherMissingChecks }: DecisionSpotlightProps) {
  const [showScenario, setShowScenario] = useState(false)
  const missingCount = otherMissingChecks.length

  return (
    <section className={styles.spotlight} aria-labelledby="spotlight-title">
      <div className={styles.intro}>
        <div>
          <p className={styles.eyebrow}><FlaskConical size={15} aria-hidden="true" /> Part 7 · Presentation spotlight</p>
          <h2 id="spotlight-title">From interest to an investment decision</h2>
          <p className={styles.lead}>A fleet request tells IP there may be a customer. It does not tell IP to invest.</p>
        </div>
        <span className={styles.verdict}><span aria-hidden="true" /> Case verdict · Insufficient evidence</span>
      </div>

      <ol className={styles.timeline} aria-label="From request to decision">
        <li><Radio size={18} aria-hidden="true" /><div><span>01 · Signal</span><strong>{hasFleetRequest ? 'Simulated request received' : 'Fictional fleet case'}</strong></div></li>
        <li><Fuel size={18} aria-hidden="true" /><div><span>02 · Evidence</span><strong>Contracted demand: no data</strong></div></li>
        <li><ClipboardCheck size={18} aria-hidden="true" /><div><span>03 · Decision</span><strong>Human approval required</strong></div></li>
      </ol>

      <button
        type="button"
        className={styles.reveal}
        aria-expanded={showScenario}
        aria-controls="spotlight-scenario"
        onClick={() => setShowScenario((previous) => !previous)}
      >
        {showScenario ? 'Hide the hypothetical scenario' : 'What would change the decision?'}
        <ArrowDown size={17} aria-hidden="true" />
      </button>

      <div id="spotlight-scenario" className={styles.scenario} hidden={!showScenario}>
        <div className={styles.scenarioTitle}>
          <div>
            <p className={styles.eyebrow}><FlaskConical size={15} aria-hidden="true" /> What-if · Illustrative only</p>
            <h3>What if a compatible fleet signed a volume commitment?</h3>
          </div>
          <span className={styles.scenarioTag}>Not saved as case evidence</span>
        </div>
        <div className={styles.delta}>
          <div><span>Case record</span><strong>Demand: no data</strong></div>
          <ArrowRight size={22} aria-hidden="true" />
          <div><span>Hypothetical change</span><strong>Demand could be supported</strong></div>
        </div>
        <p className={styles.unresolved}>
          <strong>{missingCount} other required {missingCount === 1 ? 'check still needs' : 'checks still need'} evidence:</strong>{' '}
          {otherMissingChecks.map((title) => title.toLowerCase()).join(', ')}.
          The case verdict and approval status are unchanged.
        </p>

        <div className={styles.compare} aria-label="Two options for one fictional site">
          <h4>One fictional forecourt. Two investment questions.</h4>
          <div><Fuel size={20} aria-hidden="true" /><p><strong>Certified HVO</strong><span>Can a compatible fleet commit to a volume IP can supply at a viable margin?</span></p></div>
          <div><Zap size={20} aria-hidden="true" /><p><strong>Fast EV charging</strong><span>Can the site secure grid capacity and attract enough repeat use to cover costs?</span></p></div>
        </div>

        <div className={styles.takeaway}>
          <p className={styles.eyebrow}>What IP should do next</p>
          <ol>
            <li><strong>Test</strong><span>Scope a small HVO pilot for a compatible fleet.</span></li>
            <li><strong>Prove</strong><span>Confirm contracted demand and close the remaining checks.</span></li>
            <li><strong>Decide</strong><span>The investment owner reviews the evidence and makes the call.</span></li>
          </ol>
          <p className={styles.closing}>The demo shows what IP needs to prove before investing.</p>
        </div>
      </div>
    </section>
  )
}

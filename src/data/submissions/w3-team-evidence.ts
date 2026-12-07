import type { EvidenceItem, SourceDocument } from '../../models/strategy'

export const w3ReceivedOn = '2026-12-05'
const sourceId = 'w3-draft-source'
export const w3Source = (locator: string) => ({ sourceId, locator })

export const w3Sources: readonly SourceDocument[] = [{
  id: sourceId,
  title: 'Part 3 · Refining solutions and roadmap',
  publisher: 'Group 12',
  kind: 'Team submission',
  publishedOn: null, effectiveOn: null, checkedOn: '2026-12-07',
  url: null, fileName: null,
}]

const draft = {
  status: 'Pending', evidenceType: 'TEAM INPUT', owner: 'Workstream 3',
  inputRequestIds: ['ws3-input'], reportingPeriod: 'Draft dated 5 December 2026',
  lastUpdated: w3ReceivedOn, timeHorizon: null, dependencies: [], assumptions: [],
  evidenceIds: [],
} as const

export const w3Evidence: readonly EvidenceItem[] = [
  {
    ...draft, id: 'w3-draft-stabilise', title: 'W3 draft · Stabilise (2026–27)',
    description: 'Protect refinery margins and cash through heat integration, advanced process control, predictive maintenance and power-purchase agreements; screen HVO and co-processing first.',
    source: [w3Source('Slides 1–3 · Portfolio thesis, cost and energy, product mix, phase 1')],
    scope: 'Team screening priorities for refinery operations and the product mix',
    caveat: 'The draft does not identify a unit, outage window, certified volume or measured capex advantage.',
    impactOfGap: 'Check the efficiency baseline, unit fit, certification and supply before advancing specific measures.',
  },
  {
    ...draft, id: 'w3-draft-transform', title: 'W3 draft · Transform (2028–30)',
    description: 'Assess on-site power and storage, secure circular feedstocks, and assess SAF, marine biofuels and the first hydrogen projects for refinery processes.',
    source: [w3Source('Slides 2–3 · Supply, product mix and phase 2')],
    scope: 'Proposed second phase for refinery supply and operations',
    caveat: 'No specific plant, contracted supply or demand, certified pathways, prices or agreed project economics are established.',
    impactOfGap: 'Validate offtake and premiums, refinery hydrogen demand, certification, ETS exposure and incentives.',
  },
  {
    ...draft, id: 'w3-draft-scale', title: 'W3 draft · Scale (2031–35+)',
    description: 'Scale SAF only where viable and retain e-fuels and carbon capture and storage as options if demand, infrastructure and economics support them.',
    source: [w3Source('Slides 2–3 · Product mix, phase 3 and financial logic')],
    scope: 'Conditional options, not a deployment timetable',
    caveat: 'The timeline is specific to the W3 proposal, not the integrated roadmap.',
    impactOfGap: 'Confirm inputs, offtake and economics, and assess transport and storage together with capture.',
  },
  {
    ...draft, id: 'w3-draft-review', title: 'W3 draft · Finance and review',
    description: 'Propose staged investment reviews, scenario analysis of net present value, and site-level checks before setting return and payback thresholds. Track energy per tonne and low-carbon product share.',
    source: [w3Source('Slide 3 · Roadmap, financing and KPIs')],
    scope: 'Proposed investment process and indicators',
    caveat: 'No capex estimate, investment threshold, measured KPI or approval is provided.',
    impactOfGap: 'Measure candidate-site costs and benefits before changing the shared investment gate or KPIs.',
  },
]

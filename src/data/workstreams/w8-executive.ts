import { w8ReceivedOn, w8Source } from '../submissions/w8-presentation-evidence'
import { defineWorkstream } from './shared'

export const w8 = defineWorkstream({
  workstreamId: 8,
  title: 'Executive Summary & Presentation',
  owner: 'Workstream 8',
  summary: 'The final group presentation recommends building IP’s multi-energy platform step by step, with capital released only when project evidence supports it.',
  requirement: 'Summarise the group’s presentation recommendation and link the two near-term choices to the decision-support prototype.',
  affectedRoutes: ['/strategy/brief', '/strategy/value-chain', '/strategy/portfolio', '/strategy/gate', '/strategy/roadmap', '/strategy/evidence'],
  submission: {
    dateReceived: w8ReceivedOn,
    lastUpdated: w8ReceivedOn,
    lastValidated: w8ReceivedOn,
    summary: 'Aligned with slides 17–20 of the final group presentation. Review verifies the summary against the presentation; it does not validate project economics or approve investment.',
    sources: [w8Source('Slides 17–20 · Strategy, roadmap, live demonstration and executive summary')],
    evidenceIds: ['w8-final-executive-summary', 'w8-final-hvo-demo'],
    keyFindings: [
      'Refining: protect existing cash generation through efficiency and develop qualified HVO and co-processing first; keep SAF, marine fuels and refinery-use hydrogen conditional on evidence.',
      'Distribution: use compatible HVO fleet corridors and selected fast-charging sites where grid access, local demand and unit economics hold up.',
      'Capital: establish the case in 2026–29, replicate proven projects in 2030–34, and rebalance the portfolio from 2035 onward.',
    ],
    recommendations: [
      'For a bounded HVO pilot, verify batch eligibility, vehicle compatibility, contracted volume and margin.',
      'For selective fast charging, verify site rights, grid access, sustained demand and unit economics.',
      'Treat the programme budget as indicative. Submit each investment to human review with project-specific evidence.',
    ],
  },
  missingData: ['Contracted demand and site-level economics for a real pilot', 'Authorised approval of any real investment'],
  unresolvedQuestions: [
    'Which bounded fleet corridor and candidate charging site can meet the evidence checks?',
    'Do signed demand, operating costs and project economics support the proposed investment?',
  ],
  topics: [
    {
      id: 'recommendation', title: 'Final strategic recommendation',
      description: 'Develop a multi-energy platform gradually while protecting cash from existing assets.',
      finding: 'Prioritise qualified sustainable liquid fuels and selective multi-energy retail while keeping emerging technologies as options.',
      findingEvidenceIds: ['w8-final-executive-summary'],
    },
    {
      id: 'summary', title: 'Executive summary',
      description: 'The executive summary is included on slide 20 of the final presentation.',
      publicContext: 'The course brief calls for a PowerPoint presentation and a one-page executive summary.',
      evidenceIds: ['E01'],
      finding: 'Screen certified HVO for compatible fleets and EV charging at selected sites. Scale only where demand and returns are proven.',
      findingEvidenceIds: ['w8-final-executive-summary'],
    },
    {
      id: 'storyline', title: 'Presentation storyline',
      description: 'Connect market and regulatory changes to refining, distribution, economics and the next decision.',
      finding: 'Move from the two strategic choices to the live HVO pilot review; a request is a signal, not an investment case.',
      findingEvidenceIds: ['w8-final-executive-summary', 'w8-final-hvo-demo'],
    },
    {
      id: 'justification', title: 'Trade-offs and supporting figures',
      description: 'Distinguish a reported baseline from proposed investments and scenario assumptions.',
      finding: 'Preserve the benefits of existing assets while investigating qualified fuel routes and charging sites with credible demand.',
      findingEvidenceIds: ['w8-final-executive-summary'],
    },
    {
      id: 'allocation', title: 'Presentation demo cue',
      description: 'Slide 19 shows how an HVO fleet request becomes an investment review.',
      finding: 'Open the fleet demo, simulate the request, view strategic impact, then select “What would change the decision?”.',
      findingEvidenceIds: ['w8-final-hvo-demo'],
    },
    {
      id: 'terminology', title: 'Evidence and investment language',
      description: 'Label reported activity, team estimates and demonstrative figures separately.',
      finding: 'Capital numbers guide project screening. A fictional session is not case evidence or an authorisation.',
      findingEvidenceIds: ['w8-final-executive-summary', 'w8-final-hvo-demo'],
    },
    {
      id: 'conclusion', title: 'Final conclusion',
      description: 'State the next step before committing capital.',
      finding: 'Scope a pilot, gather evidence, and have the accountable decision-maker determine whether to proceed.',
      findingEvidenceIds: ['w8-final-executive-summary', 'w8-final-hvo-demo'],
    },
  ],
})

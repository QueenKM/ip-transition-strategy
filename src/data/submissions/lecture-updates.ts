import type { EvidenceItem, SourceDocument } from '../../models/strategy'

const lectureCheckedOn = '2026-12-02'

export const lectureSources: readonly SourceDocument[] = [
  {
    id: 'lecture-4',
    title: 'Lecture 4 — Decarbonization of the transport sector: electric mobility and low-carbon molecules',
    publisher: 'Politecnico di Milano',
    kind: 'Lecture',
    url: null,
    fileName: 'Energy Power e OileGas_Lecture 5.pdf',
    publishedOn: '2026-11-27',
    effectiveOn: null,
    checkedOn: lectureCheckedOn,
  },
]

const lectureContext = {
  status: 'Available',
  evidenceType: 'VERIFIED FACT',
  evidenceIds: [],
  timeHorizon: null,
  dependencies: [],
  assumptions: [],
  lastUpdated: lectureCheckedOn,
  reportingPeriod: '27 November 2026 lecture',
} as const

export const lectureEvidence: readonly EvidenceItem[] = [
  {
    ...lectureContext,
    id: 'E-L4-FUELS',
    title: 'Lecture 4 · Qualified fuels and refinery conversion pathways',
    description: 'The lecture distinguishes fuels suitable for existing equipment subject to compatibility from fuels requiring different equipment or handling. It compares HVO and HEFA hydrotreatment, other biofuel processes, the Venice and Gela biorefinery examples, and synthetic fuels dependent on renewable power and qualifying inputs.',
    source: [{ sourceId: 'lecture-4', locator: 'Printed slides 6 and 8–13' }],
    owner: 'Workstreams 2, 3 and 6',
    scope: 'Classroom technology and competitor benchmarking context',
    caveat: 'The Venice and Gela conversion examples concern Eni. Vehicle and equipment compatibility depends on fuel specification. IP process capability, yield, procurement volume and readiness require separate verification.',
    inputRequestIds: ['ws2-input', 'ws3-input', 'ws6-input'],
    impactOfGap: 'The product mix and production, procurement or conversion choice require site-specific evidence and a credible supply case.',
  },
  {
    ...lectureContext,
    id: 'E-L4-CHANNELS',
    title: 'Lecture 4 · Aviation and maritime fuel channels',
    description: 'The lecture compares bio-based and synthetic SAF pathways and explains the different mechanics of aviation fuel-supplier requirements and maritime energy-intensity requirements. It considers vessel, engine, bunkering and safety implications across marine fuel options.',
    source: [{ sourceId: 'lecture-4', locator: 'Printed slides 15–20' }],
    owner: 'Workstreams 1, 3 and 5',
    scope: 'Classroom comparison of aviation and maritime applications',
    caveat: 'Check obligations, timing and product eligibility against the underlying law. Fuel and technology comparisons use sector examples. IP output, customer agreements, lifecycle results and services require operating evidence.',
    inputRequestIds: ['ws1-input', 'ws3-input', 'ws5-input'],
    impactOfGap: 'Before selecting a channel, confirm the applicable obligation, eligible product and approved logistics alongside credible buyer demand.',
  },
  {
    ...lectureContext,
    id: 'E-L4-CHARGING',
    title: 'Lecture 4 · Charging design, counterparties and utilisation',
    description: 'The lecture links AC and DC charging to dwell time, vehicle acceptance power and use case. It distinguishes the site host, charge-point operator, distribution system operator, roaming platform and mobility service provider. Its examples identify utilisation, grid connection, tariffs and load management as project considerations.',
    source: [{ sourceId: 'lecture-4', locator: 'Printed slides 35–40' }],
    owner: 'Workstreams 4, 5, 6 and 7',
    scope: 'Classroom service design, charging economics and commercial responsibilities',
    caveat: 'Charger times, example costs and market aggregates are scoped lecture figures. Site rights, partner roles, connection cost, demand, uptime and regulatory applicability require candidate-site evidence.',
    inputRequestIds: ['ws4-input', 'ws5-input', 'ws6-input', 'ws7-input'],
    impactOfGap: 'Charging archetypes can be compared conceptually. Candidate capacity, service commitments and investment readiness require site and partner confirmation.',
  },
  {
    ...lectureContext,
    id: 'E-L4-TCO',
    title: 'Lecture 4 · EV demand and ownership-cost drivers',
    description: 'The lecture compares Italian and European adoption and illustrates how purchase price, incentives, distance travelled, charging mix, energy prices, maintenance, private parking access and resale value can affect an ownership-cost case.',
    source: [{ sourceId: 'lecture-4', locator: 'Printed slides 36, 43 and 45–47' }],
    owner: 'Workstreams 1, 4, 5 and 6',
    scope: 'Classroom demand analysis and passenger-car ownership-cost methodology',
    caveat: 'Individual and fleet economics depend on vehicle, duty cycle, tariffs, incentives and the analysis period. IP-specific demand and fleet economics require verified commercial data.',
    inputRequestIds: ['ws1-input', 'ws4-input', 'ws5-input', 'ws6-input'],
    impactOfGap: 'Build a separate fleet and site model using current tariffs, candidate routes, charging access and commercial observations before sizing demand or return.',
  },
  {
    ...lectureContext,
    id: 'E-L4-MODEL',
    title: 'Lecture 4 · Passenger-car lifecycle and ownership-cost examples',
    description: 'A cited lifecycle analysis compares a medium car sold in the EU under alternative powertrain and electricity assumptions. A separate illustration compares a petrol and electric compact over five years using specified purchase and residual values, energy and maintenance costs, without discounting.',
    evidenceType: 'ILLUSTRATIVE OR MODELLED VALUE',
    source: [{ sourceId: 'lecture-4', locator: 'Printed slides 25 and 45' }],
    owner: 'Workstream 6',
    scope: 'Published lifecycle scenario and classroom ownership-cost illustration',
    caveat: 'Applying these models to IP requires a matching system boundary and verified inputs for emission factors, fleet costs and investment returns.',
    inputRequestIds: ['ws6-input'],
    impactOfGap: 'An IP comparison needs approved vehicle classes, usage, energy mix, prices, residual value, financing and lifecycle boundaries.',
  },
]

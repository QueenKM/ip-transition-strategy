import type { EvidenceItem, SourceDocument } from '../../models/strategy'
import { ip2025ReportId } from './ip-2025-evidence'

export const w2w5ReceivedOn = '2026-12-06'
const dated = {
  publishedOn: null, effectiveOn: null, checkedOn: w2w5ReceivedOn,
} as const

export const w2w5Sources: readonly SourceDocument[] = [
  { ...dated, id: 'w2-draft-source', title: 'Part 2 · Refining context and benchmarking',
    publisher: 'Workstream 2 team', kind: 'Team submission', url: null, fileName: null },
  { ...dated, id: 'w5-draft-source', title: 'Part 5 · Distribution solutions and roadmap',
    publisher: 'Workstream 5 team', kind: 'Team submission', url: null, fileName: null },
  { ...dated, id: 'iplanet-public-2032', title: 'IPlanet’s charging network transformation programme',
    publisher: 'IPlanet', kind: 'Company disclosure', url: 'https://iplanet.eu/en/electric-vehicle-ev-charging-stations/', fileName: null },
]

const common = {
  timeHorizon: null, dependencies: [], assumptions: [],
  lastUpdated: w2w5ReceivedOn, evidenceIds: [], impactOfGap: null,
} as const
const w2 = { ...common, status: 'Pending', evidenceType: 'TEAM INPUT', owner: 'Workstream 2',
  inputRequestIds: ['ws2-input'], reportingPeriod: 'Draft received 6 December 2026' } as const
const w5 = { ...common, status: 'Pending', evidenceType: 'TEAM INPUT', owner: 'Workstream 5',
  inputRequestIds: ['ws5-input', 'ws6-input'], reportingPeriod: 'Draft received 6 December 2026' } as const

export const w2w5Evidence: readonly EvidenceItem[] = [
  {
    ...common, status: 'Available', evidenceType: 'VERIFIED FACT', owner: 'Workstream 2',
    id: 'w2-public-crude-and-sales', title: 'IP Group crude sourcing and finished-product sales',
    description: 'IP reports 29% Middle East and 24% North Africa in its FY2025 crude-purchase mix (53% combined). The Group separately reports 15,685.62 thousand tonnes of finished products sold.',
    source: [{ sourceId: ip2025ReportId, locator: 'Tables 8–9, PDF p. 41' }],
    scope: 'IP Group FY2025 purchases of crude oil and separate finished-product sales',
    reportingPeriod: 'FY2025', caveat: 'The 53% is not the share of all supplies, a route exposure or a forecast.',
    inputRequestIds: ['ws2-input'],
  },
  {
    ...w2, id: 'w2-draft-refining-benchmark', title: 'W2 draft · Refinery challenges and comparator strategies',
    description: 'The team contrasts Eni’s Gela biorefinery conversion, ISAB’s proposed modernisation and Saras’s diversification. It identifies feedstock and import exposure, power and gas costs, scale, unit utilisation and transition capital as competitive issues.',
    source: [{ sourceId: 'w2-draft-source', locator: 'Sections 1–2 and accompanying presentation text' }],
    evidenceIds: ['E-L4-FUELS', 'w2-public-crude-and-sales'],
    scope: 'Team shortlist and risk hypotheses; not a like-for-like refinery cost comparison',
    caveat: 'Check peer investment figures, project status, site boundaries and cost comparisons against dated primary sources before using them as facts.',
    impactOfGap: 'Compare throughput, site energy, emissions intensity and capex on like-for-like boundaries.',
  },
  {
    ...w2, id: 'w2-draft-demand-and-risks', title: 'W2 draft · Demand outlook and risk hypotheses',
    description: 'The team contrasts possible global growth with declining demand for conventional fuels in Europe. The relevant risks are margin compression, transition investment, supply concentration, lower asset utilisation and policy intervention.',
    source: [{ sourceId: 'w2-draft-source', locator: 'Sections 3–4 and accompanying presentation text' }],
    evidenceIds: ['w2-public-crude-and-sales'],
    scope: 'Directional scenario inputs, not projections adopted by the group',
    caveat: 'The +16% global figure is an outlook, not a forecast of IP sales. EU decline and import figures require a named scenario, fuel, geography, denominator and baseline. SOCAR access to specific supply routes is not assumed.',
    impactOfGap: 'Use separately sourced scenarios and compare product mix and utilisation before choosing refinery investments.',
  },
  {
    ...common, status: 'Available', evidenceType: 'VERIFIED FACT', owner: 'Workstream 5',
    id: 'w5-public-iplanet-2032', title: 'IPlanet’s disclosed 2032 transformation target',
    description: 'IPlanet describes a project to transform more than 500 traditional stations into charging hubs, with 2032 as its target date.',
    source: [{ sourceId: 'iplanet-public-2032', locator: 'IPlanet charging network overview' }],
    evidenceIds: ['ip-2025-iplanet-footprint'],
    scope: 'IPlanet announced programme target, not a count of active sites or an IP pilot commitment',
    reportingPeriod: 'Target horizon 2032',
    caveat: 'Reported FY2025 active sites and charge points are separate measures.',
    inputRequestIds: ['ws5-input'],
  },
  {
    ...w5, id: 'w5-draft-site-offers', title: 'W5 draft · Five offers across three site types',
    description: 'Tier A covers motorway/freight corridors, B urban/high-traffic sites and C regional/rural sites. The draft screens HVO and bio-blends at eligible A/B/C sites; fast charging, convenience and fleet services at selected A/B sites; bio-LNG/CNG on suitable A freight corridors; and road hydrogen only as a later pilot with committed truck demand.',
    source: [{ sourceId: 'w5-draft-source', locator: 'Slide 1 · Offers, segments, tiers and timing' }],
    evidenceIds: ['w4-draft-w5-handover', 'w5-public-iplanet-2032'],
    scope: 'Proposed design matrix, not a list of approved sites or products',
    caveat: 'HVO requires eligibility, vehicle compatibility, reliable supply and viable margins. The fictional station catalogue is not the A/B/C matrix.',
    impactOfGap: 'Map candidate sites, operator rights, route demand, fleet compatibility and connection readiness.',
  },
  {
    ...w5, id: 'w5-draft-distribution-phases', title: 'W5 draft · Calendar phases and triggers',
    description: '2027–29: screen eligible fuel supply and high-traffic charging, with services and fleet cards where justified. 2030–34: scale locations that prove viable and consider freight gas where trucks are ordered. 2035–40: review the mix annually, consider hydrogen only with suitable fleet commitments, and review whether weak tier C locations should be retained, reduced or repurposed.',
    source: [{ sourceId: 'w5-draft-source', locator: 'Slide 2 · Three phases, triggers and note' }],
    evidenceIds: ['w5-draft-site-offers', 'w4-public-policy-scope', 'w5-public-iplanet-2032'],
    scope: 'Draft W5 overlay for comparison with the integrated relative-horizon roadmap',
    caveat: 'ETS2 timing and the 2035 vehicle-law review inform scenarios; neither substitutes for site evidence. The three demand cases are referenced but not quantified in the submission.',
    impactOfGap: 'Before scaling, check the announced policy assumptions, signed fleet demand, comparable utilisation and economics under downside, base and upside demand.',
  },
  {
    ...common, status: 'Available', evidenceType: 'ASSUMPTION', owner: 'Workstream 5',
    id: 'w5-assumption-charger-economics', title: 'W5 working assumptions · Charger capex and break-even',
    description: 'The Part 5 speaker notes assume about €180,000 in capex per fast charger, a €0.25/kWh margin and about €19,000 in annual operating costs. The team reports an illustrative break-even near 14% utilisation. The draft calls for near-term measures to be viable across three demand scenarios.',
    source: [{ sourceId: 'w5-draft-source', locator: 'Slide 2 and speaker notes · Charger capex, margin, annual operating costs and illustrative break-even' }],
    scope: 'Team modelling assumptions only; none is a measured IP site input or a gate threshold',
    reportingPeriod: 'Draft received 6 December 2026',
    caveat: 'The 14% result has not been independently reproduced. Confirm the utilisation denominator, connector power and energy delivered, the margin and operating-cost boundaries, and the investment horizon and treatment of upfront costs before applying it to any site.',
    inputRequestIds: ['ws5-input', 'ws6-input'],
    impactOfGap: 'Construct a candidate-site sensitivity model before using an investment trigger.',
  },
]

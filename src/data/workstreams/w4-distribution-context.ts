import type { Datum } from '../../models/strategy'
import { w4ReceivedOn, w4SubmissionSourceId } from '../submissions/w4-distribution-evidence'
import { defineWorkstream } from './shared'

const teamEvidenceIds = [
  'w4-draft-policy-demand',
  'w4-draft-network-perimeter',
  'w4-draft-competitor-benchmarks',
  'w4-draft-w5-handover',
] as const

const noSiteData = {
  value: null,
  evidenceType: 'NO DATA',
  inputRequestIds: ['ws4-input', 'ws5-input', 'ws6-input'],
} as const satisfies Datum<number>

function verifiedValue<T extends string | number>(
  value: T, evidenceId: string, scope: string, period: string,
): Datum<T> {
  return {
    value,
    evidenceType: 'VERIFIED FACT',
    evidenceIds: [evidenceId],
    scope,
    period,
    lastUpdated: w4ReceivedOn,
  }
}

export const w4 = defineWorkstream({
  workstreamId: 4,
  title: 'Distribution Current State & Benchmarking',
  summary: 'Establish the network perimeter, customer requirements and local site readiness.',
  requirement: 'Review the draft and confirm site typologies, operator rights, local demand, delivered costs, grid readiness and comparable utilisation.',
  affectedRoutes: [
    '/workstreams/w5',
    '/strategy/portfolio',
    '/strategy/roadmap',
    '/strategy/evidence',
    '/strategy/gate',
    '/mobility/explore',
  ],
  affectedRecords: [
    { kind: 'phase', id: 'near-term' },
    { kind: 'team', id: 'workstream-5' },
  ],
  submission: {
    summary: 'The received Part 4 draft compares fuel and charging demand, IP’s forecourt and partner distribution scope, and competitor service models. It frames design questions for Distribution Solutions.',
    dateReceived: w4ReceivedOn,
    lastUpdated: w4ReceivedOn,
    lastValidated: null,
    sources: [
      { sourceId: w4SubmissionSourceId, locator: 'Slide 1, PDF p. 1 · Rules, demand and IP starting point' },
      { sourceId: w4SubmissionSourceId, locator: 'Slide 2, PDF p. 2 · Competitor table and W5 handover' },
    ],
    evidenceIds: teamEvidenceIds,
    keyFindings: [
      'Slide 1 argues for continuing to serve drivers and fleets needing compatible liquid fuel while responding to an emerging demand for fast charging.',
      'Slide 1 uses the existing IP forecourt perimeter, the separate Esso-branded wholesale channel and the planned IPlanet transformation programme as distribution context.',
      'Slide 2 identifies Enilive and Q8 as integrated retail comparators. It also names Shell, bp and TotalEnergies for broader charging and convenience models and Free To X, Ewiva and IONITY for specialist or network charging comparison.',
      'Slide 2 links charger economics to utilisation and considers convenience and other reasons for customers to stop. Comparable site costs, use hours and profitability remain unavailable.',
    ],
    recommendations: [
      'W5 handover: assess whether verified, compatible lower-carbon fuels can be supplied and sold through eligible retail and fleet channels.',
      'W5 handover: test how fast charging, customer dwell time and convenience services interact at relevant site archetypes.',
      'W5 handover: compare corridor locations using customer demand, competitor coverage and site rights before determining priorities.',
    ],
  },
  missingData: [
    'Candidate-site ownership, commercial rights and station-level service availability',
    'Comparable local traffic, vehicle mix, compatible fleet demand and contracted offtake',
    'Grid headroom, tariff, connection lead time and delivered power cost at candidate sites',
    'Connector utilisation, installed capex, retail margin and break-even thresholds for candidate sites',
    'Period and source for slide comparisons of fleet age, cross-country BEV shares and electricity share of transport energy',
  ],
  unresolvedQuestions: [
    'Which forecourts have sufficient rights, local demand, compatible vehicles and connection capacity?',
    'Which services are active at each candidate site, and which of the proposed services have measurable customer demand?',
    'How do operator, region, time period and utilisation definitions affect a like-for-like benchmark?',
    'How should W5 and W6 test traffic, dwell-time conversion and whole-site economics before committing capital?',
  ],
  topics: [
    {
      id: 'network',
      title: 'Network findings',
      description: 'Distinguish the distribution estate, branded wholesale relationships and the charging portfolio.',
      publicContext: 'At FY2025, IP reported 4,575 broad points of sale including IP, IPlanet and partners, and a narrower 4,025-station owned or contracted perimeter, of which 507 were IPlanet. The original IPlanet announcement described 510 areas and expected full transformation by 2032.',
      evidenceIds: [
        'E08', 'ip-2025-network-boundary', 'ip-2025-iplanet-footprint',
        'w4-public-esso-boundary', 'w4-public-iplanet-plan',
      ],
      finding: 'The draft treats the existing network and the IPlanet transformation programme as a platform for differentiated station services. Esso supply relationships and the charging programme are distinct from IP ownership and active site counts.',
      findingEvidenceIds: ['w4-draft-network-perimeter'],
      affectedRecords: [
        { kind: 'initiative', id: 'public-charging' },
        { kind: 'initiative', id: 'station-services' },
        { kind: 'kpi', id: 'station-conversion' },
      ],
    },
    {
      id: 'archetypes',
      title: 'Station archetypes',
      description: 'Define site archetypes using local demand, traffic and service patterns.',
      publicContext: 'The original IPlanet programme describes urban and suburban service areas near commercial or busy traffic areas. The group proof of concept uses fictional station archetypes.',
      evidenceIds: ['w4-public-iplanet-plan', 'E-L4-CHARGING'],
      finding: 'The draft highlights corridor competition and the potential value of dwell-time services as inputs for W5. Site-by-site classification and selection remain open.',
      findingEvidenceIds: ['w4-draft-w5-handover'],
      affectedRecords: [
        { kind: 'initiative', id: 'public-charging' },
        { kind: 'initiative', id: 'station-services' },
      ],
    },
    {
      id: 'competition',
      title: 'Competition',
      description: 'Compare fuel, charging and beyond-fuel offers using comparable geographies, dates and formats.',
      publicContext: 'Enilive reports European HVO coverage and one Italian integrated Truck Point example. Q8 publicly documents HVO and app-based charging and announced a Rome hydrogen project in 2023.',
      evidenceIds: ['E04', 'w4-public-enilive-benchmark', 'w4-public-q8-benchmark'],
      finding: 'The draft selects Enilive and Q8 as integrated comparators and distinguishes larger European mobility offers from specialist charging networks. It recommends comparing supply-to-retail coordination, customer amenities and site competition.',
      findingEvidenceIds: ['w4-draft-competitor-benchmarks', 'w4-draft-w5-handover'],
      affectedRecords: [
        { kind: 'initiative', id: 'public-charging' },
        { kind: 'initiative', id: 'road-hvo-pilot' },
        { kind: 'initiative', id: 'station-services' },
      ],
    },
    {
      id: 'customers',
      title: 'Customer segments',
      description: 'Distinguish national vehicle indicators from measurable local driver and fleet demand.',
      publicContext: 'Eurostat reports 701 passenger cars per 1,000 inhabitants in Italy in 2024. UNRAE’s 7.8% BEV share covers new Italian passenger-car registrations in January–October 2026.',
      evidenceIds: ['E04', 'E09', 'w4-public-motorisation', 'E-L4-TCO'],
      finding: 'Slide 1 proposes serving two needs in parallel: compatible customers who still use liquid fuels and drivers requiring fast charging. It does not estimate local traffic, conversion or contracted fleet demand.',
      findingEvidenceIds: ['w4-draft-policy-demand'],
      affectedRecords: [
        { kind: 'initiative', id: 'public-charging' },
        { kind: 'initiative', id: 'road-hvo-pilot' },
        { kind: 'initiative', id: 'fleet-charging' },
        { kind: 'kpi', id: 'customer-adoption' },
        { kind: 'kpi', id: 'fleet-adoption' },
      ],
    },
    {
      id: 'policy',
      title: 'Road distribution policy',
      description: 'Check the applicable regulation, dates and obligated parties before using policy to select sites or services.',
      publicContext: 'ETS2 full operation is set for 2028. AFIR applies to eligible TEN-T charging pools under defined conditions. Keep the enacted 2035 vehicle CO₂ target, the Commission’s proposed revision and RED III product eligibility distinct.',
      evidenceIds: ['E02', 'E03', 'w4-public-policy-scope'],
      finding: 'The draft uses ETS2, car CO₂ standards, RED III and AFIR to frame simultaneous pressure on liquid-fuel operations and charging infrastructure. Its combined target and corridor phrasing requires the separate legal scopes in the reference.',
      findingEvidenceIds: ['w4-draft-policy-demand'],
      affectedRecords: [
        { kind: 'initiative', id: 'public-charging' },
        { kind: 'initiative', id: 'road-hvo-pilot' },
      ],
    },
    {
      id: 'grid',
      title: 'Grid constraints',
      description: 'Obtain site-specific grid headroom, tariffs and connection terms.',
      publicContext: 'Lecture context distinguishes grid constraints from national capacity. Published IPlanet technology classes do not determine connection readiness at a candidate site.',
      evidenceIds: ['E13', 'w4-public-iplanet-plan'],
      affectedRecords: [
        { kind: 'initiative', id: 'public-charging' },
        { kind: 'initiative', id: 'fleet-charging' },
        { kind: 'kpi', id: 'charger-utilisation' },
      ],
    },
    {
      id: 'sites',
      title: 'Site constraints',
      description: 'Confirm site property, equipment, permits, staffing and the commercial rights to install and operate.',
      publicContext: 'The corporate report and transaction announcement describe different station and supply perimeters.',
      evidenceIds: ['ip-2025-network-boundary', 'w4-public-esso-boundary'],
      affectedRecords: [
        { kind: 'initiative', id: 'public-charging' },
        { kind: 'initiative', id: 'station-services' },
      ],
    },
    {
      id: 'benchmarks',
      title: 'Benchmarks and site economics',
      description: 'Set comparable boundaries for use, availability, delivered costs and customer uptake.',
      publicContext: 'The FY2025 report lists 101 connected and dispensing sites and 376 active charging points in Table 23. Its distribution overview describes 101 points of sale with charging, including IPlanet and IP motorway sites. Mechanical completion is reported separately.',
      evidenceIds: ['E10', 'ip-2025-iplanet-footprint', 'w4-public-enilive-benchmark'],
      finding: 'The draft proposes examining utilisation and complementary retail reasons to stop. Its charger cost and use-hour examples are heuristics rather than a candidate-site business case.',
      findingEvidenceIds: ['w4-draft-w5-handover'],
      affectedRecords: [
        { kind: 'kpi', id: 'charger-utilisation' },
        { kind: 'kpi', id: 'service-availability' },
        { kind: 'kpi', id: 'station-conversion' },
        { kind: 'kpi', id: 'financial-sustainability' },
      ],
    },
  ],
  metrics: [
    {
      id: 'w4-italy-passenger-car-stock',
      title: 'Italian passenger-car motorisation',
      description: 'National stock of passenger cars relative to population.',
      unit: 'cars per 1,000 inhabitants',
      value: verifiedValue(701, 'w4-public-motorisation', 'Passenger cars registered in Italy relative to population', '2024'),
    },
    {
      id: 'w4-italy-bev-new-registration-share',
      title: 'Italian new BEV passenger-car registration share',
      description: 'Share among new passenger-car registrations.',
      unit: '%',
      value: verifiedValue(7.8, 'E04', 'Italian new passenger-car registrations', 'January–October 2026'),
    },
    {
      id: 'w4-broad-forecourt-footprint',
      title: 'IP, IPlanet and affiliated points of sale',
      description: 'Broad disclosed sales and distribution perimeter, including partners.',
      unit: 'points of sale',
      value: verifiedValue(4575, 'ip-2025-network-boundary', 'IP, IPlanet and affiliated partner points of sale', 'FY2025'),
    },
    {
      id: 'w4-owned-convened-station-boundary',
      title: 'Narrower owned or contracted station perimeter',
      description: 'Corporate reported estate including IPlanet areas, with a different boundary from broad sales points.',
      unit: 'stations',
      value: verifiedValue(4025, 'ip-2025-network-boundary', 'IP’s reported owned and contracted station perimeter including IPlanet and sites temporarily closed to sales', 'FY2025'),
    },
    {
      id: 'w4-iplanet-connected-sites',
      title: 'Connected and dispensing charging sites',
      description: 'Reported active sites connected and dispensing, separate from installation completion.',
      unit: 'sites',
      value: verifiedValue(101, 'ip-2025-iplanet-footprint', 'FY2025 Table 23 active sites. The network overview includes IPlanet and IP motorway sites.', 'FY2025'),
    },
    {
      id: 'w4-iplanet-active-points',
      title: 'IPlanet active charging points',
      description: 'Reported active charging points, separate from the number of sites.',
      unit: 'charging points',
      value: verifiedValue(376, 'ip-2025-iplanet-footprint', 'IPlanet active charging points', 'FY2025'),
    },
    {
      id: 'w4-enilive-hvo-outlets',
      title: 'Enilive HVO outlets in Europe',
      description: 'Competitor-reported European HVO availability, used as an integration example.',
      unit: 'stations',
      value: verifiedValue('More than 1,700', 'w4-public-enilive-benchmark', 'Enilive European stations with HVO available', '29 October 2026 announcement'),
    },
    {
      id: 'w4-site-utilisation',
      title: 'Candidate-site connector utilisation',
      description: 'Operating hours used per available connector hours.',
      unit: '%',
      value: noSiteData,
    },
    {
      id: 'w4-site-installed-charger-capex',
      title: 'Candidate-site installed charging investment',
      description: 'Comparable project scope covering equipment, civil works, electrical works and grid connection.',
      unit: '€',
      value: noSiteData,
    },
  ],
})

import { w2w5ReceivedOn } from '../submissions/w2-w5-team-evidence'
import { defineWorkstream } from './shared'

export const w2 = defineWorkstream({
  workstreamId: 2,
  title: "Refining Current State & Benchmarking",
  summary: "Establish the operating perimeter and comparable refinery baselines.",
  requirement: "Confirm refinery configuration, capacity, site boundaries and comparable energy and emissions baselines.",
  affectedRoutes: [
    "/strategy/value-chain",
    "/strategy/portfolio",
    "/strategy/evidence"
  ],
  affectedRecords: [],
  submission: {
    summary: 'The received Part 2 compares refining exposure, competitor responses and demand outlooks. Treat the sections as draft team input; IP’s separately sourced FY2025 figures are historical facts.',
    dateReceived: w2w5ReceivedOn,
    lastUpdated: w2w5ReceivedOn,
    lastValidated: null,
    sources: [{ sourceId: 'w2-draft-source', locator: 'Sections 1–4 · Detailed context and presentation text' }],
    evidenceIds: ['w2-public-crude-and-sales', 'w2-draft-refining-benchmark', 'w2-draft-demand-and-risks'],
    keyFindings: [
      'The draft identifies import and supply exposure, cost pressure from energy and smaller scale, falling conventional-fuel demand in Europe and the need for low-carbon investments.',
      'It contrasts Eni’s Gela conversion with ISAB’s modernisation and Saras’s diversification; no like-for-like peer performance dataset is supplied.',
      'It contrasts global growth scenarios with the European transition and flags margin, investment, supply, utilisation and policy risks.',
    ],
    recommendations: [
      'Check cost, energy and emissions per unit against comparable refinery boundaries before making a peer competitiveness claim.',
      'Compare continuation, selective retrofit and lower-carbon product routes against sourced demand and supply scenarios; confirm plant fit and buyer demand.',
    ],
  },
  missingData: [
    'Site and unit throughput, metered energy, emissions boundary, utility costs and operating constraints',
    'Dated primary source and status for peer investment values and projects',
    'Comparable scenario definitions for Europe and global oil and gas demand',
    'Verified sourcing-route access and case-specific disruption exposure',
  ],
  unresolvedQuestions: [
    "Which site data share a consistent refinery boundary?",
    "Which assets and constraints can be used in the case?"
  ],
  metrics: [{
    id: 'w2-fy2025-me-na-crude-share',
    title: 'Middle East and North Africa share of crude purchases',
    description: '29% Middle East plus 24% North Africa; excludes other purchases.',
    unit: '%',
    value: { value: 53, evidenceType: 'VERIFIED FACT', evidenceIds: ['w2-public-crude-and-sales'],
      scope: 'IP Group crude purchases only', period: 'FY2025', lastUpdated: w2w5ReceivedOn },
  }],
  topics: [
    {
      id: "assets",
      title: "Supported asset boundaries",
      description: "Confirm the assets, contracts and site rights in scope.",
      publicContext: "IP’s FY2025 report identifies Falconara Marittima and Trecate and includes the Alma processing agreement in the reported refining perimeter.",
      evidenceIds: [
        "E05",
        "ip-2025-refining-perimeter"
      ]
    },
    {
      id: "capacity",
      title: "Capacity",
      description: "Supply dated unit- or site-level throughput, capacity and boundaries.",
      publicContext: "IP reports 10 million tonnes of combined crude processing capacity and 5 million m³ of product storage. The company-wide capacity includes toll processing at Alma. Actual site throughput and spare capacity remain open.",
      evidenceIds: ["ip-2025-refining-perimeter"]
    },
    {
      id: "energy",
      title: "Energy baseline",
      description: "Validate the metered refinery baseline and denominator.",
      publicContext: "The report provides comparable FY2024 and FY2025 Group energy disclosures. The intensity denominator is products sold including trading. A refinery KPI requires the site’s own crude throughput and energy balance.",
      evidenceIds: [
        "E10",
        "ip-2025-group-energy"
      ],
      affectedRecords: [
        {
          kind: "kpi",
          id: "energy-intensity"
        },
        { kind: "kpi", id: "fy2025-group-energy-consumption" },
        { kind: "kpi", id: "fy2025-group-energy-intensity" }
      ]
    },
    {
      id: "emissions",
      title: "Emissions baseline",
      description: "Provide the relevant site and scopes with consistent boundaries.",
      publicContext: "IP reports Group Scope 1 and distinct location-based and market-based Scope 2 series. Site comparisons require a reconciled installation-level inventory.",
      evidenceIds: [
        "E10",
        "ip-2025-group-emissions"
      ],
      affectedRecords: [
        {
          kind: "kpi",
          id: "operational-emissions-scope1"
        },
        {
          kind: "kpi",
          id: "operational-emissions-scope2"
        },
        { kind: "kpi", id: "fy2025-group-scope1" },
        { kind: "kpi", id: "fy2025-group-scope2-location" },
        { kind: "kpi", id: "fy2025-group-scope2-market" }
      ]
    },
    {
      id: "benchmark",
      title: "Benchmark",
      description: "Provide comparable peer measures and boundaries.",
      publicContext: "Lecture 4 describes the Venice and Gela biorefinery examples as peer context. Comparable refinery performance still requires consistent throughput, energy and emissions boundaries.",
      evidenceIds: ["E-L4-FUELS"],
      finding: 'The submitted peer set includes Eni, ISAB and Saras, representing conversion, modernisation and diversification.',
      findingEvidenceIds: ['w2-draft-refining-benchmark']
    },
    {
      id: "constraints",
      title: "Constraints",
      description: "Document operating, maintenance, utility and contractual limits.",
      publicContext: 'For FY2025, 53% of IP’s reported crude purchases came from the Middle East and North Africa combined.',
      evidenceIds: ['w2-public-crude-and-sales'],
      finding: 'The draft treats procurement, high utility prices and transition capital as material risks.',
      findingEvidenceIds: ['w2-draft-refining-benchmark', 'w2-draft-demand-and-risks'],
    },
    {
      id: "gaps",
      title: "Gaps",
      description: "Prioritise remaining data and capability gaps."
    }
  ]
})

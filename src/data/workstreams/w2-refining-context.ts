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
  unresolvedQuestions: [
    "Which site data share a consistent refinery boundary?",
    "Which assets and constraints can be used in the case?"
  ],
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
      evidenceIds: ["E-L4-FUELS"]
    },
    {
      id: "constraints",
      title: "Constraints",
      description: "Document operating, maintenance, utility and contractual limits."
    },
    {
      id: "gaps",
      title: "Gaps",
      description: "Prioritise remaining data and capability gaps."
    }
  ]
})

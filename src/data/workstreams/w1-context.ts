import { defineWorkstream } from './shared'

export const w1 = defineWorkstream({
  workstreamId: 1,
  title: "Regulation, Market & Demand",
  summary: "A supporting regulation outline was received on 2 December 2026. Its formal Workstream 1 attribution and case conclusions remain unconfirmed. The register links the independently checked regulatory context.",
  requirement: "Provide applicable duties, customer demand scenarios, competitor findings and implications for IP.",
  affectedRoutes: [
    "/strategy",
    "/strategy/portfolio",
    "/strategy/gate"
  ],
  affectedRecords: [
    { kind: 'evidence', id: 'w1-regulatory-outline-intake' },
    { kind: 'evidence', id: 'w1-public-policy-targets' },
    { kind: 'evidence', id: 'w1-public-transport-targets' },
    { kind: 'evidence', id: 'w1-public-industrial-rfnbo' },
    { kind: 'evidence', id: 'w1-public-afir-roles' },
    { kind: 'evidence', id: 'w1-public-biofuel-eligibility' },
    { kind: 'evidence', id: 'w1-public-traceability' },
    { kind: 'evidence', id: 'w1-public-maritime-scope' },
  ],
  unresolvedQuestions: [
    "Who owns and has approved the supporting regulatory outline for use as a Workstream 1 conclusion?",
    "Which obligations apply by product, operator and site?",
    "Which customer segments and catchments support the demand scenarios?"
  ],
  topics: [
    {
      id: "regulation",
      title: "Regulatory conclusions",
      description: "Identify binding requirements and decision implications.",
      publicContext: "Primary sources establish separate renewable transport and industrial hydrogen accounting rules and fuel traceability requirements. AFIR distinguishes Member State corridor targets from public infrastructure duties. Lecture 3 distinguishes installation-level EU ETS from upstream ETS2. FuelEU Maritime separates ship energy-intensity limits from at-berth shore-power duties. Applicability by IP entity, product and site requires case-level evidence.",
      evidenceIds: [
        "E02",
        "E03",
        "E16",
        "w1-public-policy-targets",
        "w1-public-transport-targets",
        "w1-public-industrial-rfnbo",
        "w1-public-afir-roles",
        "w1-public-biofuel-eligibility",
        "w1-public-traceability",
        "w1-public-maritime-scope"
      ]
    },
    {
      id: "supporting-regulatory-outline",
      title: "Supporting regulatory outline",
      description: "Confirm whether the outline forms part of the formal Workstream 1 submission.",
      publicContext: "Supporting material received on 2 December 2026. Formal workstream attribution and approved case conclusions are No data.",
      evidenceIds: ["w1-regulatory-outline-intake", "w1-public-maritime-scope"]
    },
    {
      id: "market",
      title: "Market conclusions",
      description: "Validate market trends within relevant reporting and geographic boundaries.",
      publicContext: "Previously verified Italian registrations and public offers provide market context.",
      evidenceIds: [
        "E04"
      ]
    },
    {
      id: "demand",
      title: "Demand scenarios",
      description: "Supply dated segment, geography and adoption assumptions and scenarios."
    },
    {
      id: "competition",
      title: "Competitor conclusions",
      description: "Compare locally relevant competitors and services with a consistent boundary.",
      publicContext: "Public offers describe specific products and services.",
      evidenceIds: [
        "E04"
      ]
    },
    {
      id: "implications",
      title: "Implications for IP",
      description: "Explain which decisions depend on regulation, demand and competition."
    }
  ]
})

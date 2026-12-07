import { w6ReceivedOn, w6Source } from '../submissions/w6-team-evidence'
import { defineWorkstream } from './shared'

export const w6 = defineWorkstream({
  workstreamId: 6,
  title: "Economics, Technology Maturity & Risks",
  summary: "Compare investment cases, readiness criteria and downside risks.",
  requirement: "Validate capital and operating costs, margins, hurdle rates, demand sensitivity, risk owners and criteria for pilot and scale.",
  affectedRoutes: [
    "/strategy/portfolio",
    "/strategy/roadmap",
    "/strategy/gate",
    "/strategy/evidence"
  ],
  affectedRecords: [
    {
      kind: "initiative",
      id: "road-hvo-pilot"
    },
    {
      kind: "initiative",
      id: "public-charging"
    },
    {
      kind: "kpi",
      id: "investment-progress"
    }
  ],
  owner: 'Workstream 6',
  submission: {
    dateReceived: w6ReceivedOn, lastUpdated: w6ReceivedOn, lastValidated: null,
    summary: 'The team proposes an initial 2026–29 tranche and a conditional 2030–34 expansion. The estimates and scenario outcomes below are not an approved IP budget or project-level financial evidence.',
    sources: [w6Source('Slides 1–2 and speaker notes')],
    evidenceIds: ['w6-draft-capital', 'w6-draft-scenarios', 'w6-draft-fuel-costs', 'w6-model-charger', 'w6-eib-context', 'w6-aalto-context'],
    keyFindings: [
      'Initial tranche: €195–375m for refinery improvements, HVO co-processing and early distribution investments.',
      'Conditional expansion: €600–1,010m, led by a proposed HVO/SAF unit and charging rollout.',
      'Charger illustration: about 183 MWh/year, or 14% of annual nameplate energy. This is not a measured site result.',
    ],
    recommendations: [
      'Before releasing capital, verify charger throughput and costs, HVO/SAF offtake and credit value, and freight fleet orders.',
      'Test slower transition, base case and faster electrification with dated site-level cash flows.',
    ],
  },
  unresolvedQuestions: [
    "What comparable unit economics and downside cases apply?",
    "What financial and operating thresholds release investment?",
    "Which actual sites, supplier quotes, contracted buyers and credit terms support the draft?"
  ],
  topics: [
    {
      id: "finance",
      finding: "Draft programme envelope: approximately €0.8–1.4bn across two tranches; case-level returns are unverified.",
      timing: "2026–29 initial tranche; 2030–34 conditional expansion",
      findingEvidenceIds: ["w6-draft-capital", "w6-model-charger"],
      title: "Investment case",
      description: "Provide a scoped cost model and its drivers.",
      publicContext: "Lectures 3 and 4 provide classroom cost examples. IP reports an IPlanet portfolio allocation for its 2025 plan. A candidate charging case still needs site-level costs, utilisation and tariffs. A fleet case also needs duty cycle, charging mix, financing and residual-value evidence.",
      evidenceIds: [
        "E13",
        "E14",
        "E16",
        "E19",
        "E20",
        "E-L4-CHARGING",
        "E-L4-TCO",
        "E-L4-MODEL",
        "ip-2025-iplanet-investment"
      ],
      affectedRecords: [
        {
          kind: "kpi",
          id: "financial-sustainability"
        },
        {
          kind: "phase",
          id: "near-term"
        },
        {
          kind: "phase",
          id: "medium-term"
        },
        {
          kind: "phase",
          id: "long-term"
        },
        { kind: "kpi", id: "fy2025-iplanet-capital-allocation" }
      ]
    },
    {
      id: "maturity",
      finding: "Prioritise screening of refinery efficiency and co-processing. Scale the HVO/SAF unit only after buyer and credit checks; size freight-gas pilots against fleet orders.",
      findingEvidenceIds: ["w6-draft-scenarios", "w6-draft-fuel-costs"],
      title: "Technology maturity for IP",
      description: "Separate general market maturity from development, site and contractual readiness."
    },
    {
      id: "risks",
      finding: "Key exposures are charging ramp-up, feedstock and contract terms, confirmed credit value, and freight fleet uptake.",
      findingEvidenceIds: ["w6-draft-scenarios"],
      title: "Risk and dependencies",
      description: "Supply risk owners, mitigation and conditions for pilot and scale."
    }
  ],
  metrics: [
    {
      id: "capex",
      title: "CAPEX",
      description: "Capital cost by candidate scope.",
      unit: null,
      value: {
        value: null,
        evidenceType: "NO DATA",
        inputRequestIds: [
          "ws6-input"
        ]
      }
    },
    {
      id: "opex",
      title: "OPEX",
      description: "Recurring costs and service support.",
      unit: null,
      value: {
        value: null,
        evidenceType: "NO DATA",
        inputRequestIds: [
          "ws6-input"
        ]
      }
    },
    {
      id: "roi",
      title: "ROI",
      description: "Return within the agreed measurement boundary.",
      unit: null,
      value: {
        value: null,
        evidenceType: "NO DATA",
        inputRequestIds: [
          "ws6-input"
        ]
      }
    },
    {
      id: "npv",
      title: "NPV",
      description: "Discounted net cash flows at the agreed rate.",
      unit: null,
      value: {
        value: null,
        evidenceType: "NO DATA",
        inputRequestIds: [
          "ws6-input"
        ]
      }
    },
    {
      id: "payback",
      title: "Payback",
      description: "Time to recover the initial outlay.",
      unit: null,
      value: {
        value: null,
        evidenceType: "NO DATA",
        inputRequestIds: [
          "ws6-input"
        ]
      }
    },
    {
      id: "margin",
      title: "Margin",
      description: "Contribution within the agreed operating scope.",
      unit: null,
      value: {
        value: null,
        evidenceType: "NO DATA",
        inputRequestIds: [
          "ws6-input"
        ]
      }
    },
    {
      id: "hurdle-rate",
      title: "Hurdle rate",
      description: "Minimum decision threshold for investment.",
      unit: null,
      value: {
        value: null,
        evidenceType: "NO DATA",
        inputRequestIds: [
          "ws6-input"
        ]
      }
    },
    {
      id: "demand-sensitivity",
      title: "Demand sensitivity",
      description: "Effect of demand variation on the case.",
      unit: null,
      value: {
        value: null,
        evidenceType: "NO DATA",
        inputRequestIds: [
          "ws6-input"
        ]
      }
    }
  ]
})

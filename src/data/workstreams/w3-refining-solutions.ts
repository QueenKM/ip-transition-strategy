import { defineWorkstream } from './shared'

export const w3 = defineWorkstream({
  workstreamId: 3,
  title: "Refining Solutions",
  summary: "Assess site measures, fuel pathways and the product mix.",
  requirement: "Submit the refined shortlist with priorities, timing, feasibility, certification dependencies and decision milestones.",
  affectedRoutes: [
    "/strategy/value-chain",
    "/strategy/portfolio",
    "/strategy/roadmap",
    "/strategy/gate"
  ],
  affectedRecords: [],
  unresolvedQuestions: [
    "Which measures fit operating and outage constraints?",
    "Which certified outputs and volumes can each route deliver?"
  ],
  topics: [
    {
      id: "efficiency",
      title: "Efficiency",
      description: "Assess unit and heat-integration measures.",
      publicContext: "Lecture context covers energy supply and decarbonisation levers.",
      evidenceIds: [
        "E11",
        "E12"
      ],
      affectedRecords: [
        {
          kind: "technology",
          id: "refinery-efficiency-technology"
        },
        {
          kind: "initiative",
          id: "refinery-efficiency"
        },
        {
          kind: "phase",
          id: "near-term"
        }
      ]
    },
    {
      id: "electrification",
      title: "Electrification",
      description: "Evaluate specific refinery duties and electricity constraints.",
      publicContext: "Lecture 3 frames refinery electrification by heat duty, process emissions and firm power requirements.",
      evidenceIds: [
        "E11",
        "E13",
        "E15"
      ],
      affectedRecords: [
        {
          kind: "technology",
          id: "process-electrification-technology"
        },
        {
          kind: "initiative",
          id: "process-electrification"
        },
        {
          kind: "phase",
          id: "medium-term"
        }
      ]
    },
    {
      id: "renewables",
      title: "Renewable electricity",
      description: "Assess sourcing, electricity attributes, contracts and load.",
      publicContext: "Lecture material describes procurement and power-purchase mechanisms.",
      evidenceIds: [
        "E14"
      ],
      affectedRecords: [
        {
          kind: "technology",
          id: "renewable-power-technology"
        },
        {
          kind: "initiative",
          id: "renewable-power"
        },
        {
          kind: "phase",
          id: "near-term"
        }
      ]
    },
    {
      id: "feedstocks",
      title: "Alternative feedstocks",
      description: "Screen feedstock quality, unit fit, traceability and supply.",
      publicContext: "IP reports processing approximately 100,200 tonnes of bio-derived feedstock in 2025. Lecture 4 compares refinery conversion routes and the feedstock and fuel specifications that constrain them.",
      evidenceIds: [
        "E06",
        "ip-2025-biofuel-supply",
        "E-L4-FUELS"
      ],
      affectedRecords: [
        {
          kind: "technology",
          id: "feedstock-coprocessing-technology"
        },
        {
          kind: "initiative",
          id: "feedstock-coprocessing"
        },
        {
          kind: "phase",
          id: "near-term"
        }
      ]
    },
    {
      id: "biofuels",
      title: "Biofuels",
      description: "Assess qualifying output, destination channels and certification.",
      publicContext: "IP reports a mix of internally processed and procured biofuels. Lecture 4 compares production routes, and the legal references detail pathway-specific eligibility and traceability.",
      evidenceIds: [
        "E02",
        "E06",
        "ip-2025-biofuel-supply",
        "E-L4-FUELS",
        "w1-public-biofuel-eligibility",
        "w1-public-traceability"
      ],
      affectedRecords: [
        {
          kind: "technology",
          id: "advanced-biofuels-technology"
        },
        {
          kind: "initiative",
          id: "feedstock-coprocessing"
        },
        {
          kind: "kpi",
          id: "eligible-product-share"
        },
        {
          kind: "phase",
          id: "medium-term"
        }
      ]
    },
    {
      id: "hydrogen",
      title: "Hydrogen",
      description: "Assess use cases and case-specific infrastructure and economics.",
      publicContext: "Lecture 3 distinguishes refinery process hydrogen from vehicle fuel and explains renewable qualification. The Trecate disclosure provides separate IP-specific context.",
      evidenceIds: [
        "E07",
        "E18"
      ],
      affectedRecords: [
        {
          kind: "technology",
          id: "refinery-hydrogen-technology"
        },
        {
          kind: "initiative",
          id: "refinery-hydrogen"
        },
        {
          kind: "phase",
          id: "medium-term"
        }
      ]
    },
    {
      id: "e-fuels",
      title: "E-fuels",
      description: "Assess feedstock, synthesis, power, demand and certification.",
      publicContext: "Lecture 4 distinguishes bio-based from synthetic SAF, the inputs a synthetic route needs, and how aviation and maritime use cases differ.",
      evidenceIds: [
        "E03",
        "E-L4-FUELS",
        "E-L4-CHANNELS"
      ],
      affectedRecords: [
        {
          kind: "technology",
          id: "e-fuels-technology"
        },
        {
          kind: "initiative",
          id: "e-fuels"
        },
        {
          kind: "phase",
          id: "long-term"
        }
      ]
    },
    {
      id: "carbon",
      title: "Carbon management",
      description: "Review residual emissions and feasibility, including full-chain dependencies.",
      publicContext: "Lecture 3 frames carbon capture around the residual emissions stream and confirms the need to assess capture, transport and storage together.",
      evidenceIds: [
        "E03",
        "E12",
        "E19"
      ],
      affectedRecords: [
        {
          kind: "technology",
          id: "carbon-capture-technology"
        },
        {
          kind: "initiative",
          id: "carbon-capture"
        },
        {
          kind: "phase",
          id: "long-term"
        }
      ]
    }
  ]
})

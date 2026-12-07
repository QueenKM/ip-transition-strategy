import { w3ReceivedOn, w3Source } from '../submissions/w3-team-evidence'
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
  owner: 'Workstream 3',
  submission: {
    dateReceived: w3ReceivedOn,
    lastUpdated: w3ReceivedOn,
    lastValidated: null,
    summary: 'The draft proposes protecting refinery margins first, then shifting the product mix in stages towards qualifying lower-carbon fuels. These dates are the W3 proposal, not changes to the integrated roadmap or investment commitments.',
    sources: [w3Source('Slides 1–3 · Strategic thesis, solutions and roadmap')],
    evidenceIds: ['w3-draft-stabilise', 'w3-draft-transform', 'w3-draft-scale', 'w3-draft-review'],
    keyFindings: [
      '2026–27 · Stabilise: screen efficiency, power contracts and HVO/co-processing first.',
      '2028–30 · Transform: assess on-site energy, circular feedstocks, SAF, marine biofuels and refinery-use hydrogen.',
      '2031–35+ · Scale: scale SAF only if viable; keep e-fuels and carbon capture as conditional options.',
    ],
    recommendations: [
      'Reconcile the W3 calendar with W7 before changing the integrated roadmap.',
      'At each investment review, test cash and margin, offtake and policy exposure, and competitiveness under multiple scenarios. Agree IRR and payback thresholds using site economics.',
      'Track energy use per tonne and eligible product share with agreed measurement boundaries.',
    ],
  },
  unresolvedQuestions: [
    "Which measures fit operating and outage constraints?",
    "Which certified outputs and volumes can each route deliver?",
    "Which sites, feedstock contracts and offtake commitments support the shortlist?",
    "What site-level costs and investment thresholds would justify advancing each option?"
  ],
  topics: [
    {
      id: "efficiency",
      finding: "Prioritise heat integration, advanced process control and predictive maintenance to protect near-term margins.",
      priority: "First wave",
      timing: "2026–27 · Stabilise",
      rationale: "Screen by unit, baseline energy use and outage windows before estimating savings.",
      findingEvidenceIds: ['w3-draft-stabilise'],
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
      finding: "Screen power-purchase agreements first, then on-site generation and storage as loads and economics justify them.",
      priority: "Staged",
      timing: "2026–27 PPAs; 2028–30 on-site options",
      rationale: "Match contracts and on-site options to load, supply reliability and cost.",
      findingEvidenceIds: ['w3-draft-stabilise'],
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
      finding: "Screen HVO and co-processing first; develop reliable supplies of used cooking oil, fats and residues in the second phase.",
      priority: "First wave",
      timing: "2026–27 screening; 2028–30 feedstock sourcing",
      rationale: "Check unit fit, feedstock quality, traceability, volume and delivered cost.",
      findingEvidenceIds: ['w3-draft-stabilise'],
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
      finding: "After HVO and co-processing, evaluate sustainable aviation fuel (SAF) and marine biofuels; scale SAF only when commercial and compliance conditions support it.",
      priority: "Second wave",
      timing: "2028–30 evaluation; 2031–35+ conditional scale",
      rationale: "Check qualifying output, certification, offtake, premiums and delivered margins.",
      findingEvidenceIds: ['w3-draft-transform'],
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
      finding: "Assess initial hydrogen projects for refinery processes, not for road-fuel retail.",
      priority: "Second wave",
      timing: "2028–30 · Transform",
      rationale: "Verify the specific refinery use, demand, supply and qualification before assuming commercial or emissions benefits.",
      findingEvidenceIds: ['w3-draft-transform'],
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
      finding: "Keep synthetic fuels as a conditional option rather than a firm deployment.",
      priority: "Exploratory",
      timing: "2031–35+ · Scale if viable",
      rationale: "Require viable power and input supply, certification, credible offtake and competitive economics.",
      findingEvidenceIds: ['w3-draft-scale'],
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
      finding: "Keep carbon capture and storage as a conditional option for residual refinery emissions.",
      priority: "Exploratory",
      timing: "2031–35+ · Scale if viable",
      rationale: "Test the cost and feasibility of capture, transport and permanent storage together.",
      findingEvidenceIds: ['w3-draft-scale'],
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

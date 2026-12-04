export const strategyBrief = {
  horizon: '10–15 years',
  positioning: 'Use IP’s refining and distribution footprint to serve customers with qualified lower-carbon fuels and selective electric charging.',
  lever: 'Use the first three years to test the choices. Expand investment as verified customer demand, operating performance and economics support each case.',
  scope: [
    {
      title: 'Start from reported operations',
      description: 'Use the FY2025 report and dated company disclosures for the refining, logistics, fuel and charging baseline. IP estimates that use of sold products represented about 82% of its FY2025 Scope 3 inventory. That exposure makes the product mix a strategic question alongside refinery efficiency.',
      evidenceIds: ['ip-2025-scope3-inventory', 'ip-2025-refining-perimeter', 'ip-2025-iplanet-footprint'],
    },
    {
      title: 'Use IP’s published plan as context',
      description: 'Compare the academic choices with IP’s published decarbonisation pathway and its announced 2030, 2040 and 2050 milestones. Treat those milestones as company plans. The strategy tests where to deepen, sequence or reassess investment as evidence changes.',
      evidenceIds: ['ip-2025-decarbonisation-pathway'],
    },
    {
      title: 'Screen assets within documented rights',
      description: 'Use the documented acquisition and asset perimeter where relevant. Include a parent-company asset only when access rights, operational fit and commercial terms are evidenced.',
      evidenceIds: ['E05'],
    },
  ],
} as const

export interface StrategicChoice {
  id: string
  title: string
  initiativeId: string
  signal: { value: string; label: string; period: string; evidenceId: string }
  context: string
  response: string
  rationale: string
  proof: string
  evidenceIds: readonly string[]
}

export const strategicChoices: readonly StrategicChoice[] = [
  {
    id: 'qualified-liquids',
    title: 'Qualify lower-carbon fuels for fleets',
    initiativeId: 'road-hvo-pilot',
    signal: {
      value: '>170,000 t',
      label: 'HVO released for consumption by IP',
      period: 'FY2025 Group disclosure',
      evidenceId: 'ip-2025-biofuel-supply',
    },
    context: 'Italian renewable transport rules reward eligible, traceable supply. Fleets with compatible vehicles can create demand while vehicle replacement takes time.',
    response: 'Screen a bounded HVO fleet corridor. Compare certified procurement and feasible refining pathways, then link eligible batches to compatible vehicles and contracted buyers.',
    rationale: 'IP already reports co-processing and finished-fuel procurement. Compare landed cost and margin across supply routes before committing to additional refinery or forecourt capacity.',
    proof: 'Batch eligibility and chain of custody, vehicle compatibility, contracted fleet volume, and delivered margin.',
    evidenceIds: ['w1-public-transport-targets', 'w1-public-traceability', 'E06', 'E-L4-FUELS'],
  },
  {
    id: 'selective-charging',
    title: 'Add charging at selected sites',
    initiativeId: 'public-charging',
    signal: {
      value: '7.8%',
      label: 'BEV share of Italian new passenger-car registrations',
      period: 'January–October 2026 · UNRAE',
      evidenceId: 'E04',
    },
    context: 'Electric-car adoption creates a charging opportunity. Corridor infrastructure rules and local patterns of demand, dwell time and grid access shape where it can work.',
    response: 'Screen fast charging at eligible corridor and destination sites. Compare fleet depot options where contracted demand and dwell patterns support them.',
    rationale: 'IPlanet’s reported footprint provides an operating reference. Compare grid and equipment cost, charging utilisation, delivered tariff and whole-site contribution at each candidate location.',
    proof: 'Site and operator rights, a grid connection offer, measured demand or a fleet commitment appropriate to the site, and a downside case.',
    evidenceIds: ['w4-public-policy-scope', 'ip-2025-iplanet-footprint', 'ip-2025-iplanet-investment', 'E-L4-CHARGING'],
  },
]

import type { EvidenceItem, SourceDocument } from '../../models/strategy'

export const w8ReceivedOn = '2026-12-08'
export const w8Source = (locator: string) => ({ sourceId: 'w8-final-presentation', locator })

export const w8Sources: readonly SourceDocument[] = [{
  id: 'w8-final-presentation', title: 'Group 12 · Final sustainability strategy presentation',
  publisher: 'Group 12', kind: 'Team submission', url: null, fileName: null,
  publishedOn: null, effectiveOn: null, checkedOn: w8ReceivedOn,
}]

const presentation = {
  status: 'Available', evidenceType: 'TEAM INPUT', owner: 'Workstream 8',
  timeHorizon: null, dependencies: [], assumptions: [],
  lastUpdated: w8ReceivedOn, inputRequestIds: ['ws8-input'],
  reportingPeriod: 'Presentation dated 11 December 2026',
} as const

export const w8Evidence: readonly EvidenceItem[] = [
  {
    ...presentation, id: 'w8-final-executive-summary', title: 'W8 · Executive recommendation',
    description: 'Preserve cash from existing assets while developing sustainable liquid fuels and selective multi-energy retail. Test qualified HVO supply for compatible fleets and selective fast charging first. Pursue harder-to-abate fuel opportunities and emerging technologies only where demand, supply and economics support them.',
    source: [w8Source('Slides 17–18 and 20 · Integrated roadmap, two choices and executive summary')],
    evidenceIds: ['w3-draft-stabilise', 'w5-draft-site-offers', 'w6-draft-capital'],
    scope: 'Group 12’s presentation recommendation, not an IP commitment or approved capital plan',
    caveat: 'The programme envelope is order-of-magnitude guidance. Project-level demand, site rights, grid, costs and returns remain to be verified.',
    impactOfGap: 'Test candidate pilots before releasing capital or expanding the network.',
  },
  {
    ...presentation, id: 'w8-final-hvo-demo', title: 'W8 · Presentation demonstration',
    description: 'A simulated HVO fleet request opens a pilot review with five outstanding evidence checks. A hypothetical signed fleet-volume commitment could support demand only. The other four checks still need evidence and the recorded verdict and approval are unchanged.',
    source: [w8Source('Slide 19 and speaker notes · Fleet request to investment review')],
    evidenceIds: [],
    scope: 'Fictional request and hypothetical demand evidence; no IP transactions or approvals',
    caveat: 'Use the interactive scenario to show the evidence gap. It does not record an actual commitment or replace a human decision.',
    impactOfGap: 'Collect case evidence and seek an authorised human decision before any investment.',
  },
]

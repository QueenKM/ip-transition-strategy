import { defineWorkstream } from './shared'

export const w8 = defineWorkstream({
  workstreamId: 8,
  title: 'Executive Summary & Presentation',
  summary: 'Use the strategy brief to build a presentation on IP’s long-term position, then obtain group approval for the storyline and one-page summary.',
  requirement: 'Provide the group-approved recommendation, one-page executive summary and evidence-backed storyline. Confirm the official format and speaking allocation.',
  affectedRoutes: [
    '/strategy/brief',
    '/strategy/value-chain',
    '/strategy/evidence',
    '/',
    '/strategy',
    '/strategy/roadmap',
    '/about',
  ],
  affectedRecords: [],
  missingData: [
    'Group-approved strategy recommendation, storyline and final wording',
    'Group-approved one-page executive summary',
    'Official presentation duration and slide count',
    'Whether the executive summary is presented aloud',
    'Speaking allocation and any prototype demonstration',
  ],
  unresolvedQuestions: [
    'Which external changes, technology choices and supporting figures will the group present?',
    'What duration and slide count do the official instructions specify?',
    'Should the one-page executive summary be presented aloud, and who speaks to each section?',
    'If the prototype is included, which action best illustrates the approved storyline?',
  ],
  topics: [
    {
      id: 'recommendation',
      title: 'Final strategic recommendation',
      description: 'Agree on IP’s long-term position and explain how refining and distribution choices support it. Use the strategy brief as a shared reference.',
    },
    {
      id: 'summary',
      title: 'Executive summary',
      description: 'Supply the group-approved one-page summary and confirm whether it will be presented aloud.',
      publicContext: 'The challenge brief calls for a PowerPoint presentation and a one-page executive summary.',
      evidenceIds: ['E01'],
    },
    {
      id: 'storyline',
      title: 'Group-approved storyline',
      description: 'Select a few external changes and explain which technology choices each one makes more or less suitable for IP.',
    },
    {
      id: 'justification',
      title: 'Trade-offs and supporting figures',
      description: 'Explain each choice qualitatively using strategic fit, maturity, asset constraints and the evidence needed to proceed. Cite the source, period and scope of each supporting figure.',
    },
    {
      id: 'allocation',
      title: 'Official format and presentation allocation',
      description: 'Confirm duration and slide count from official instructions, then agree who covers each section and whether to demonstrate the prototype.',
      evidenceIds: ['E01'],
    },
    {
      id: 'terminology',
      title: 'Final terminology',
      description: 'Check units and definitions across sections. Label historical figures, announced targets, group assumptions and illustrative examples clearly.',
    },
    {
      id: 'conclusion',
      title: 'Final conclusion',
      description: 'Approve the final wording, acknowledge the uncertainties that matter, and specify which observations could change the recommended position.',
    },
  ],
})

import { lazy } from 'react'
import { Route, Routes } from 'react-router'
import AppShell from '../components/layout/AppShell'
import GroupHomePage from '../pages/GroupHomePage'
import { routes } from './routes'

const AboutPage = lazy(() => import('../pages/AboutPage'))
const ArchitecturePage = lazy(() => import('../pages/ArchitecturePage'))
const EvidenceDashboardPage = lazy(() => import('../pages/EvidenceDashboardPage'))
const ExecutiveDashboardPage = lazy(() => import('../pages/ExecutiveDashboardPage'))
const GovernancePage = lazy(() => import('../pages/GovernancePage'))
const InvestmentGatePage = lazy(() => import('../pages/InvestmentGatePage'))
const JourneyPage = lazy(() => import('../pages/JourneyPage'))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'))
const RoadmapPage = lazy(() => import('../pages/RoadmapPage'))
const StationExplorerPage = lazy(() => import('../pages/StationExplorerPage'))
const StrategyBriefPage = lazy(() => import('../pages/StrategyBriefPage'))
const TechnologyPortfolioPage = lazy(() => import('../pages/TechnologyPortfolioPage'))
const ValueChainPage = lazy(() => import('../pages/ValueChainPage'))
const WorkstreamPage = lazy(() => import('../pages/WorkstreamPage'))
const WorkstreamReadinessPage = lazy(() => import('../pages/WorkstreamReadinessPage'))

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<GroupHomePage />} />
        <Route path={routes.workstreams} element={<WorkstreamReadinessPage />} />
        <Route path={`${routes.workstreams}/:id`} element={<WorkstreamPage />} />
        <Route path={routes.strategy} element={<ExecutiveDashboardPage />} />
        <Route path={routes.brief} element={<StrategyBriefPage />} />
        <Route path={routes.valueChain} element={<ValueChainPage />} />
        <Route path={routes.portfolio} element={<TechnologyPortfolioPage />} />
        <Route path={routes.roadmap} element={<RoadmapPage />} />
        <Route path={routes.evidence} element={<EvidenceDashboardPage />} />
        <Route path={routes.gate} element={<InvestmentGatePage />} />
        <Route path={routes.architecture} element={<ArchitecturePage />} />
        <Route path={routes.governance} element={<GovernancePage />} />
        <Route path={routes.explore} element={<StationExplorerPage />} />
        <Route path={routes.journey} element={<JourneyPage />} />
        <Route path={routes.about} element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

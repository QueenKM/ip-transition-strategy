import {
  Activity, ArrowRightLeft, BookOpen, ChartNoAxesCombined, Compass, GitBranch, LayoutGrid,
  Layers3, ListChecks, Network, Route, ShieldCheck, Target, Waypoints,
} from 'lucide-react'
import { Suspense, useEffect, useLayoutEffect, useRef, type RefObject } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { routes } from '../../app/routes'
import styles from './AppShell.module.css'

const strategyNav = [
  { to: routes.brief, label: 'Strategy brief', Icon: Target },
  { to: routes.strategy, label: 'Integration', Icon: ChartNoAxesCombined },
  { to: routes.valueChain, label: 'Value chain', Icon: Waypoints },
  { to: routes.portfolio, label: 'Portfolio', Icon: Layers3 },
  { to: routes.roadmap, label: 'Roadmap', Icon: Route },
  { to: routes.evidence, label: 'KPIs & evidence', Icon: BookOpen },
  { to: routes.gate, label: 'Decision gate', Icon: ListChecks },
  { to: routes.architecture, label: 'Architecture', Icon: Network },
  { to: routes.governance, label: 'Governance', Icon: ShieldCheck },
]

const mobilityNav = [
  { to: routes.explore, label: 'Station explorer', Icon: Compass },
  { to: routes.journey, label: 'Service journey', Icon: ArrowRightLeft },
]

function RouteContent({ mainRef }: { mainRef: RefObject<HTMLElement | null> }) {
  const { pathname } = useLocation()
  const previousPath = useRef(pathname)

  useLayoutEffect(() => {
    const heading = mainRef.current?.querySelector<HTMLElement>('h1')
    const title = heading?.textContent?.trim().replace(/\s+/g, ' ')
    document.title = title && pathname !== routes.home
      ? `${title} | IP Sustainability Strategy`
      : 'IP Long-Term Sustainability Strategy'

    if (previousPath.current === pathname) return
    previousPath.current = pathname
    window.scrollTo(0, 0)
    const target = heading ?? mainRef.current
    target?.focus({ preventScroll: true })
  }, [mainRef, pathname])

  return <Outlet />
}

export default function AppShell() {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const navigationRef = useRef<HTMLDivElement>(null)
  const isMobility = pathname.startsWith('/mobility/')
  const isStrategy = pathname.startsWith('/strategy')
  const contextualNav = isMobility ? mobilityNav : isStrategy ? strategyNav : []

  useEffect(() => {
    const navigation = navigationRef.current
    const active = navigation?.querySelector<HTMLElement>('[aria-current="page"]')
    if (navigation && active && navigation.scrollWidth > navigation.clientWidth) {
      const navBounds = navigation.getBoundingClientRect()
      const activeBounds = active.getBoundingClientRect()
      navigation.scrollLeft += activeBounds.left - navBounds.left
        - (navBounds.width - activeBounds.width) / 2
    }
  }, [pathname])

  return (
    <div className={styles.shell} data-view={isMobility ? 'mobility' : isStrategy ? 'strategy' : 'group'}>
      <a className={styles.skip} href="#main-content" onClick={(event) => {
        event.preventDefault()
        mainRef.current?.focus()
      }}>Skip to main content</a>
      <header className={styles.header}>
        <div className={styles.topbar}>
          <Link className={styles.brand} to={routes.home} aria-label="IP Long-Term Sustainability Strategy home">
            <span className={styles.mark}><GitBranch size={21} strokeWidth={2.15} aria-hidden="true" /></span>
            <span className={styles.brandName}>IP Sustainability Strategy<span>Academic group prototype</span></span>
          </Link>
          <nav className={styles.views} aria-label="Application views">
            <Link className={pathname === routes.home ? styles.activeView : styles.view} to={routes.home}
              aria-current={pathname === routes.home ? 'page' : undefined}><GitBranch size={15} aria-hidden="true" /> Group strategy</Link>
            <Link className={pathname.startsWith(routes.workstreams) ? styles.activeView : styles.view} to={routes.workstreams}
              aria-current={pathname === routes.workstreams ? 'page' : undefined}><LayoutGrid size={15} aria-hidden="true" /> Workstreams</Link>
            <Link className={isStrategy ? styles.activeView : styles.view} to={routes.strategy}
              aria-current={isStrategy ? 'location' : undefined}><ChartNoAxesCombined size={15} aria-hidden="true" /> Strategy Control</Link>
            <Link className={isMobility ? styles.activeView : styles.view} to={routes.explore}
              aria-current={isMobility ? 'location' : undefined}><Compass size={15} aria-hidden="true" /> Proof of concept</Link>
          </nav>
          <NavLink className={({ isActive }) => isActive ? styles.aboutActive : styles.about} to={routes.about}>
            About<span> the prototype</span>
          </NavLink>
        </div>
      </header>
      {contextualNav.length > 0 && (
        <nav className={styles.sectionNav} aria-label={isMobility ? 'Customer and Fleet pages' : 'Strategy pages'}>
          <div className={styles.navInner} ref={navigationRef}>
            {contextualNav.map(({ to, label, Icon }) => (
              <NavLink end key={to} to={to} className={({ isActive }) => isActive ? styles.activeLink : styles.navLink}>
                <Icon size={17} aria-hidden="true" />
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
      <main id="main-content" className={styles.main} ref={mainRef} tabIndex={-1}>
        <Suspense fallback={<p className="page" role="status">Loading page…</p>}>
          <RouteContent mainRef={mainRef} />
        </Suspense>
      </main>
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span><Activity size={16} aria-hidden="true" /> IP Long-Term Sustainability Strategy</span>
          <Link to={routes.about}>Independent academic prototype</Link>
        </div>
      </footer>
    </div>
  )
}

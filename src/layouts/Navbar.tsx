import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import lntLogo from '@/assets/logo/lnt-logo-slogan.png'
import { scrollToSection, smoothScrollToTop } from '@/utils/smoothScroll'
import {
  productCategories,
  serviceCategories,
  industryCategoriesData,
  type NavMenuCategory,
  type NavSubItem,
} from './navbarData'

// =========================================================================
// 1. UNIFIED NAVIGATION CONFIG
// =========================================================================

type DropdownKey = 'products' | 'services' | 'industries'

interface NavDropdownConfig {
  id: DropdownKey
  label: string
  to: string
  title: string
  tagline: string
  hasDrawer?: boolean
  categories: NavMenuCategory[]
  isPage?: boolean
}

const NAV_DROPDOWNS: NavDropdownConfig[] = [
  {
    id: 'products',
    label: 'PRODUCTS',
    to: '/product',
    isPage: true,
    title: 'Products & Extension Platforms',
    tagline: 'LNTBOOST Cloud ERP Suite & Featured Add-On Solutions',
    categories: productCategories,
    hasDrawer: true
  },
  {
    id: 'services',
    label: 'SERVICES',
    to: '/services',
    isPage: true,
    title: 'Implementation & Consultancy Services',
    tagline: 'End-to-end consulting, technical readiness, and 24/7 SLA',
    // categories: serviceCategories,
    categories: [],
  },
  {
    id: 'industries',
    label: 'INDUSTRIES',
    to: '/industry',
    isPage: true,
    title: 'Industry-Specific Engineering',
    tagline: 'Streamline Operations. Optimize Production. Empower Growth.',
    // categories: industryCategoriesData,
    categories: [],
  },
]

const NAV_LINKS = [
  { id: 'methodology', label: 'METHODOLOGY', to: '/#methodology' },
  { id: 'about', label: 'ABOUT', to: '/#about' },
]

// =========================================================================
// 2. MEGA MENU DRAWER
// =========================================================================

interface NavDrawerProps {
  config: NavDropdownConfig
  onItemClick: (cat: NavMenuCategory, sub?: NavSubItem) => void
  onClose: () => void
  onMouseEnter: () => void
  onMouseLeave: () => void
}

function NavDrawer({ config, onItemClick, onClose, onMouseEnter, onMouseLeave }: NavDrawerProps) {
  const { title, tagline, categories } = config
  if (!categories || categories.length === 0) return null
  const hasSubItems = categories.some((c) => c.items && c.items.length > 0)
  const [activeParentId, setActiveParentId] = useState<string | null>(
    () => (hasSubItems ? categories[0]?.id ?? null : null)
  )

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const activeCategory = categories.find((c) => c.id === activeParentId) || categories[0]

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={onClose}
        className="fixed inset-0 top-20 z-40 bg-slate-950/60 backdrop-blur-xs"
      />

      <motion.div
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-x-0 top-full z-50 border-b-2 border-slate-200 bg-background shadow-2xl shadow-slate-950/25"
      >
        {/* Header Bar */}
        <div className="border-b border-slate-100 bg-surface px-6 py-2.5 lg:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-lnt-blue">
                {title}
              </span>
              <span className="hidden text-xs text-body-muted/60 sm:inline-block">•</span>
              <p className="hidden text-xs font-medium text-body-muted sm:inline-block">
                {tagline}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-background px-2.5 py-1 text-xs font-semibold text-body hover:border-slate-300 hover:text-title"
            >
              <span>Close</span>
              <X size={13} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
          {hasSubItems ? (
            <div>
              {/* Tier 1: Parent Categories */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {categories.map((cat) => {
                  const Icon = cat.icon
                  const isActive = activeParentId === cat.id
                  return (
                    <div
                      key={cat.id}
                      onClick={() => setActiveParentId(cat.id)}
                      className={`group relative flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition-all duration-200 sm:p-5 ${
                        isActive
                          ? 'border-lnt-blue bg-lnt-blue/5 shadow-md ring-2 ring-lnt-blue/20'
                          : 'border-slate-200/90 bg-background shadow-xs hover:border-lnt-blue/50 hover:bg-surface'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        {Icon && (
                          <span
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-xs transition-all ${
                              isActive
                                ? 'bg-lnt-blue text-white shadow-lnt-blue/30'
                                : 'bg-lnt-blue/10 text-lnt-blue group-hover:bg-lnt-blue group-hover:text-white'
                            }`}
                          >
                            <Icon size={22} />
                          </span>
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <h5
                              className={`truncate text-sm font-bold transition-colors sm:text-base ${
                                isActive ? 'text-lnt-blue' : 'text-lnt-navy group-hover:text-lnt-blue'
                              }`}
                            >
                              {cat.title}
                            </h5>
                            {cat.badge && (
                              <span
                                className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold transition-colors ${
                                  isActive ? 'bg-lnt-blue text-white' : 'bg-lnt-blue/10 text-lnt-blue'
                                }`}
                              >
                                {cat.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 truncate text-xs font-medium text-body-muted">
                            {cat.subtitle || cat.description}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`ml-3 shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                          isActive
                            ? 'bg-lnt-blue/10 font-bold text-lnt-blue'
                            : 'text-body-muted group-hover:bg-lnt-blue/5 group-hover:text-lnt-blue'
                        }`}
                      >
                        {isActive ? 'Active' : 'Select'}
                      </span>

                      {isActive && (
                        <div className="absolute -bottom-2.5 left-1/2 z-20 hidden h-0 w-0 -translate-x-1/2 border-x-[8px] border-t-[8px] border-x-transparent border-t-lnt-blue md:block" />
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Tier 2: Sub-Items */}
              {activeCategory?.items && activeCategory.items.length > 0 && (
                <div className="mt-4 rounded-2xl border border-slate-200/90 bg-surface p-4 shadow-xs sm:p-5">
                  <div className="mb-3.5 flex items-center justify-between border-b border-slate-200/80 pb-3.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-lnt-blue" />
                      <span className="text-xs font-bold uppercase tracking-wider text-lnt-navy">
                        Module Directory: {activeCategory.title}
                      </span>
                      <span className="text-xs font-semibold text-body-muted">
                        ({activeCategory.items.length} solutions)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onItemClick(activeCategory)}
                      className="flex cursor-pointer items-center gap-1 text-xs font-bold text-lnt-blue hover:underline"
                    >
                      <span>Explore {activeCategory.title}</span>
                      <ArrowUpRight size={13} />
                    </button>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCategory.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className={`grid gap-3 ${
                        activeCategory.items.length <= 4
                          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                      }`}
                    >
                      {activeCategory.items.map((sub) => {
                        const SubIcon = sub.icon
                        return (
                          <div
                            key={sub.id}
                            onClick={() => onItemClick(activeCategory, sub)}
                            className="group/sub flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200/90 bg-background p-3.5 transition-all hover:-translate-y-0.5 hover:border-lnt-blue hover:shadow-md hover:shadow-lnt-navy/5"
                          >
                            {SubIcon && (
                              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-lnt-blue/15 bg-lnt-blue/10 text-lnt-blue shadow-xs transition-colors group-hover/sub:bg-lnt-blue group-hover/sub:text-white">
                                <SubIcon size={16} />
                              </span>
                            )}
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center justify-between">
                                <h6 className="truncate text-xs font-bold text-lnt-navy transition-colors group-hover/sub:text-lnt-blue sm:text-sm">
                                  {sub.name}
                                </h6>
                                <ArrowUpRight
                                  size={13}
                                  className="ml-1 shrink-0 text-slate-300 opacity-0 transition-all group-hover/sub:text-lnt-blue group-hover/sub:opacity-100"
                                />
                              </div>
                              {sub.desc && (
                                <p className="mt-1 line-clamp-2 text-xs leading-snug text-body-muted">
                                  {sub.desc}
                                </p>
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}
            </div>
          ) : (
            /* Single-Tier Cards (Services & Industries) */
            <div
              className={`grid gap-5 ${
                categories.length === 2 ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 md:grid-cols-3'
              }`}
            >
              {categories.map((cat) => {
                const Icon = cat.icon
                return (
                  <div
                    key={cat.id}
                    onClick={() => onItemClick(cat)}
                    className="card-surface group flex cursor-pointer flex-col justify-between p-5 hover:-translate-y-0.5 hover:border-lnt-blue/60 hover:shadow-lg hover:shadow-lnt-navy/5"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {Icon && (
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lnt-blue/10 text-lnt-blue shadow-xs transition-colors group-hover:bg-lnt-blue group-hover:text-white">
                              <Icon size={22} />
                            </span>
                          )}
                          <div>
                            <h5 className="text-base font-bold text-lnt-navy transition-colors group-hover:text-lnt-blue">
                              {cat.title}
                            </h5>
                            {cat.subtitle && (
                              <p className="mt-0.5 text-xs font-medium text-body-muted">
                                {cat.subtitle}
                              </p>
                            )}
                          </div>
                        </div>
                        <ArrowUpRight
                          size={18}
                          className="text-slate-300 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lnt-blue"
                        />
                      </div>
                      {cat.description && (
                        <p className="mt-3 text-xs leading-relaxed text-body">{cat.description}</p>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                      <span className="text-xs font-bold text-lnt-blue group-hover:underline">
                        Explore Solutions
                      </span>
                      <span className="text-xs text-body-muted transition-colors group-hover:text-lnt-blue">
                        →
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Footer Bar */}
          <div className="mt-5 flex flex-col items-start justify-between gap-2 border-t border-slate-100 pt-3.5 text-xs text-body-muted sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-lnt-blue" />
              <span>
                {hasSubItems
                  ? 'Select a solution category above to explore specialized modules • Press ESC or Close to dismiss'
                  : 'Click any solution card to navigate to its details • Press ESC or Close to dismiss'}
              </span>
            </div>
            <Link
              to="/#contact"
              onClick={onClose}
              className="flex items-center gap-1 font-bold text-lnt-blue hover:underline"
            >
              <span>Looking for a Customized Solution? Contact Our Team.</span>
              <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>
      </motion.div>
    </>
  )
}

// =========================================================================
// 3. MAIN NAVBAR
// =========================================================================

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeMenu, setActiveMenu] = useState<DropdownKey | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const navigate = useNavigate()
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const clearHoverTimeout = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current)
      hoverTimeoutRef.current = null
    }
  }

  const closeMenu = () => {
    clearHoverTimeout()
    setActiveMenu(null)
  }

  // const openMenu = (menu: DropdownKey) => {
  //   clearHoverTimeout()
  //   setActiveMenu(menu)
  // }
  const openMenu = (item: NavDropdownConfig) => {
  clearHoverTimeout()
  if (item.hasDrawer && item.categories && item.categories.length > 0) {
    setActiveMenu(item.id)
  } else {
    setActiveMenu(null)
  }
}

  const scheduleCloseMenu = () => {
    clearHoverTimeout()
    hoverTimeoutRef.current = setTimeout(() => setActiveMenu(null), 180)
  }

  const scrollToTarget = (to: string) => {
    const [targetPath = '/', targetHash = ''] = to.split('#')
    const normalizedPath = targetPath || '/'
    if (pathname !== normalizedPath) return

    setTimeout(() => {
      if (targetHash && scrollToSection(targetHash, 90)) {
        return
      }
      smoothScrollToTop()
    }, 50)
  }

  const goTo = (to: string) => {
    closeMenu()
    setMobileOpen(false)
    navigate(to)
    scrollToTarget(to)
  }

  const handleLinkClick = (to: string) => {
    closeMenu()
    setMobileOpen(false)
    scrollToTarget(to)
  }

  const handleItemNavigate = (cat: NavMenuCategory, sub?: NavSubItem) => {
    const page = sub?.targetPage || cat.targetPage || 'home'
    const targetId = sub?.targetId || sub?.id || cat.targetId || cat.id

    if (page === 'product') {
      const subHash = sub?.id || (targetId !== 'product' ? targetId : '')
      goTo(subHash ? `/product#${subHash}` : '/product')
      return
    }

    if (page === 'industry') {
      const subHash = targetId && targetId !== 'industry' && targetId !== 'industries' ? targetId : ''
      goTo(subHash ? `/industry#${subHash}` : '/industry')
      return
    }

    goTo(`/#${targetId}`)
  }

  // const activeDropdownConfig = activeMenu
  //   ? NAV_DROPDOWNS.find((item) => item.id === activeMenu)
  //   : undefined

  const activeDropdownConfig = activeMenu
  ? NAV_DROPDOWNS.find(
      (item) => item.id === activeMenu && item.hasDrawer && (item.categories?.length ?? 0) > 0
    )
  : undefined
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-300 ${
          scrolled || activeMenu !== null
            ? 'border-b border-slate-200/90 bg-background shadow-md'
            : 'border-b border-slate-200/60 bg-background/98 shadow-xs'
        }`}
      >
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
          <Link to="/" onMouseEnter={closeMenu} onClick={() => handleLinkClick('/')} className="flex items-center">
            <img src={lntLogo} alt="LNTSoft" className="h-40 w-40 object-contain" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1.5 md:flex" onMouseLeave={scheduleCloseMenu}>
            {NAV_DROPDOWNS.map((item) => {
              const isOpen = activeMenu === item.id
              const isSelected =
                Boolean(item.isPage) &&
                (pathname === item.to || pathname.startsWith(`${item.to}/`))

              return (
                // <Link
                //   key={item.id}
                //   to={item.to}
                //   onMouseEnter={() => openMenu(item.id)}
                //   onClick={() => handleLinkClick(item.to)}
                //   className={`group flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold tracking-wide transition-colors ${
                //     isSelected || isOpen ? 'bg-lnt-blue/10 text-lnt-blue' : 'text-body hover:text-lnt-blue'
                //   }`}
                // >
                //   <span>{item.label}</span>
                //   <ChevronDown
                //     size={15}
                //     className={`transition-transform duration-200 ${
                //       isOpen ? 'rotate-180 text-lnt-blue' : 'text-body-muted'
                //     }`}
                //   />
                // </Link>
                <Link
                  key={item.id}
                  to={item.to}
                  onMouseEnter={() => openMenu(item)}
                  onClick={() => handleLinkClick(item.to)}
                  className={`group flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold tracking-wide transition-colors ${
                    isSelected || isOpen ? 'bg-lnt-blue/10 text-lnt-blue' : 'text-body hover:text-lnt-blue'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.hasDrawer && (
                    <ChevronDown
                      size={15}
                      className={`transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-lnt-blue' : 'text-body-muted'
                      }`}
                    />
                  )}
                </Link>
              )
            })}

            {NAV_LINKS.map((link) => {
              const isActive = `${pathname}${hash}` === link.to
              return (
                <Link
                  key={link.id}
                  to={link.to}
                  onMouseEnter={closeMenu}
                  onClick={() => handleLinkClick(link.to)}
                  className={`rounded-full px-3.5 py-2 text-sm font-semibold tracking-wide transition-colors ${
                    isActive ? 'bg-lnt-blue/10 text-lnt-blue' : 'text-body hover:text-lnt-blue'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}

            <Link
              to="/#contact"
              onMouseEnter={closeMenu}
              onClick={() => handleLinkClick('/#contact')}
              className="btn-brand-primary ml-2 px-4.5 py-2 text-xs sm:text-sm"
            >
              CONTACT
              <ArrowUpRight size={14} />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="cursor-pointer text-body transition-colors hover:text-lnt-blue md:hidden"
          >
            {mobileOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </nav>

        {/* Desktop Mega Drawer */}
        <AnimatePresence>
          {activeDropdownConfig && (
            <NavDrawer
              key={activeDropdownConfig.id}
              config={activeDropdownConfig}
              onItemClick={handleItemNavigate}
              onClose={closeMenu}
              onMouseEnter={clearHoverTimeout}
              onMouseLeave={scheduleCloseMenu}
            />
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-slate-200/70 bg-background md:hidden"
            >
              <div className="space-y-2 px-6 py-5">
                {[...NAV_DROPDOWNS, ...NAV_LINKS].map((item) => (
                  <Link
                    key={item.id}
                    to={item.to}
                    onClick={() => handleLinkClick(item.to)}
                    className="block py-2 text-sm font-semibold text-lnt-navy transition-colors hover:text-lnt-blue"
                  >
                    {item.label}
                  </Link>
                ))}

                <Link
                  to="/#contact"
                  onClick={() => handleLinkClick('/#contact')}
                  className="btn-brand-primary mt-3 w-full py-3"
                >
                  CONTACT
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}

export default Navbar

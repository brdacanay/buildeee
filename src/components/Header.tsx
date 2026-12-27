import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent as ReactMouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { asset } from '../lib/asset'

const SECTION_IDS = ['home', 'about', 'mission', 'services', 'products', 'why-us', 'contact'] as const
type SectionId = (typeof SECTION_IDS)[number]

const desktopLinks: ReadonlyArray<{ id: Exclude<SectionId, 'home'>; label: string }> = [
  { id: 'about', label: 'About' },
  { id: 'mission', label: 'Mission' },
  { id: 'services', label: 'Services' },
  { id: 'products', label: 'Products' },
  { id: 'why-us', label: 'Why Us' },
  { id: 'contact', label: 'Contact' },
]

const menuLinks: ReadonlyArray<{ id: SectionId; label: string; index: string }> = [
  { id: 'home', label: 'Home', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'mission', label: 'Mission & Vision', index: '03' },
  { id: 'services', label: 'Services', index: '04' },
  { id: 'products', label: 'Other Products', index: '05' },
  { id: 'why-us', label: 'Why Choose Us', index: '06' },
  { id: 'contact', label: 'Contact', index: '07' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<SectionId>('home')
  const [menuOpen, setMenuOpen] = useState(false)

  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  // When closing via Escape / the close button, focus returns to the Menu button.
  // When navigating to a section, focus moves to that section instead.
  const restoreFocusRef = useRef(true)
  // Section link chosen from the full-screen menu; scrolled to once the scroll lock is released.
  const pendingNavRef = useRef<SectionId | null>(null)

  // Track whether the header sits over the hero or over a light section, and
  // which section currently owns the viewport.
  useLayoutEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const desktop = window.innerWidth >= 960
      const headerHeight = desktop ? 68 : 60
      const hero = document.getElementById('home')
      const heroHeight = hero?.offsetHeight ?? window.innerHeight
      // Height of the transparent header while it sits over the hero (at 1366px it is ≈ 99.6px).
      const topHeaderHeight = desktop ? window.innerWidth * 0.07292 : 68
      const solidThreshold = Math.max(40, heroHeight - topHeaderHeight + 4)

      setScrolled(window.scrollY > solidThreshold)

      const probe = headerHeight + 44
      let current: SectionId = 'home'
      for (const id of SECTION_IDS) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= probe) current = id
      }
      setActiveSection(current)
    }

    const requestUpdate = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  // Support deep links such as /#services: React renders the sections after the
  // browser's native fragment scroll, so jump once the app has mounted (and
  // again after web fonts settle, since mobile sections reflow with font swap).
  useLayoutEffect(() => {
    const initialHash = window.location.hash.replace(/^#/, '')
    if (!SECTION_IDS.includes(initialHash as SectionId)) return

    let cancelled = false
    let frame = 0

    const jumpToSection = () => {
      if (cancelled) return
      const target = document.getElementById(initialHash)
      if (!target) return
      const root = document.documentElement
      const previousScrollBehavior = root.style.scrollBehavior
      root.style.scrollBehavior = 'auto'
      target.scrollIntoView({ block: 'start' })
      root.style.scrollBehavior = previousScrollBehavior
    }

    jumpToSection()

    if (document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          if (cancelled) return
          frame = window.requestAnimationFrame(jumpToSection)
        })
        .catch(() => undefined)
    }

    return () => {
      cancelled = true
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  // While the mobile menu is open: lock page scroll, move focus into the
  // dialog, trap Tab/Shift+Tab, close on Escape or when resized to desktop.
  useEffect(() => {
    if (!menuOpen) return

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const body = document.body
    const main = document.getElementById('main')
    const savedScrollY = window.scrollY
    const previousBodyStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    }

    // `position: fixed` on <body> prevents background scrolling on iOS Safari too.
    body.style.position = 'fixed'
    body.style.top = `-${savedScrollY}px`
    body.style.left = '0'
    body.style.right = '0'
    body.style.width = '100%'
    body.style.overflow = 'hidden'
    main?.setAttribute('inert', '')

    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus())

    const desktopQuery = window.matchMedia('(min-width: 960px)')
    const handleDesktopChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return
      restoreFocusRef.current = true
      setMenuOpen(false)
    }
    desktopQuery.addEventListener('change', handleDesktopChange)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        restoreFocusRef.current = true
        setMenuOpen(false)
        return
      }

      if (event.key !== 'Tab') return

      const container = overlayRef.current
      if (!container) return

      const focusable = Array.from(
        container.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((element) => element.getClientRects().length > 0)

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const activeElement = document.activeElement

      if (event.shiftKey) {
        if (activeElement === first || !container.contains(activeElement)) {
          event.preventDefault()
          last.focus()
        }
      } else if (activeElement === last || !container.contains(activeElement)) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.cancelAnimationFrame(focusFrame)
      desktopQuery.removeEventListener('change', handleDesktopChange)
      document.removeEventListener('keydown', handleKeyDown)
      main?.removeAttribute('inert')

      body.style.position = previousBodyStyles.position
      body.style.top = previousBodyStyles.top
      body.style.left = previousBodyStyles.left
      body.style.right = previousBodyStyles.right
      body.style.width = previousBodyStyles.width
      body.style.overflow = previousBodyStyles.overflow

      // Restore the scroll position instantly (bypassing CSS smooth scrolling)
      // before optionally scrolling smoothly to the section chosen in the menu.
      const root = document.documentElement
      const previousScrollBehavior = root.style.scrollBehavior
      root.style.scrollBehavior = 'auto'
      window.scrollTo(0, savedScrollY)
      root.style.scrollBehavior = previousScrollBehavior

      const pendingTarget = pendingNavRef.current
      pendingNavRef.current = null

      if (pendingTarget) {
        const target = document.getElementById(pendingTarget)
        if (target) {
          const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          window.history.pushState(null, '', `#${pendingTarget}`)
          target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' })
          target.focus({ preventScroll: true })
        }
      } else if (restoreFocusRef.current) {
        previouslyFocused?.focus({ preventScroll: true })
      }

      restoreFocusRef.current = true
    }
  }, [menuOpen])

  const openMenu = () => {
    restoreFocusRef.current = true
    setMenuOpen(true)
  }

  const closeMenu = () => {
    restoreFocusRef.current = true
    setMenuOpen(false)
  }

  const handleOverlayNavigate = (event: ReactMouseEvent<HTMLAnchorElement>, id: SectionId) => {
    event.preventDefault()
    restoreFocusRef.current = false
    pendingNavRef.current = id
    setActiveSection(id)
    setMenuOpen(false)
  }

  const menuOverlay = menuOpen
    ? createPortal(
        <div
          id="site-menu"
          ref={overlayRef}
          className="menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <img
            className="menu-overlay__watermark"
            src={asset('images/buildeee-emblem.png')}
            alt=""
            aria-hidden="true"
          />
          <div className="menu-overlay__top">
            <a
              className="menu-overlay__logo"
              href="#home"
              aria-label="Buildeee — back to top"
              onClick={(event) => handleOverlayNavigate(event, 'home')}
            >
              <img src={asset('images/buildeee-logo.png')} alt="Buildeee" width={960} height={206} />
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              className="menu-overlay__close"
              aria-label="Close menu"
              onClick={closeMenu}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav className="menu-overlay__nav" aria-label="Sections">
            <ul className="menu-overlay__list">
              {menuLinks.map((link, index) => (
                <li
                  key={link.id}
                  className="menu-overlay__item"
                  style={{ '--i': index } as CSSProperties}
                >
                  <a
                    href={`#${link.id}`}
                    className={`menu-overlay__link${activeSection === link.id ? ' is-active' : ''}`}
                    aria-current={activeSection === link.id ? 'location' : undefined}
                    onClick={(event) => handleOverlayNavigate(event, link.id)}
                  >
                    <span className="menu-overlay__num" aria-hidden="true">
                      {link.index}
                    </span>
                    <span className="menu-overlay__label">{link.label}</span>
                    <svg
                      className="menu-overlay__arrow"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path
                        d="M5 12h13M13 6.5 18.5 12 13 17.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu-overlay__foot">
            <a href="mailto:inquiry@buildeee.com" onClick={closeMenu}>
              inquiry@buildeee.com
            </a>
            <span className="menu-overlay__foot-dot" aria-hidden="true" />
            <a href="tel:+639923474372" onClick={closeMenu}>
              09923474372
            </a>
          </div>
        </div>,
        document.body,
      )
    : null

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="site-header__inner" inert={menuOpen || undefined}>
          <a className="site-header__logo" href="#home" aria-label="Buildeee — back to top">
            <img
              src={asset('images/buildeee-logo.png')}
              alt="Buildeee"
              width={960}
              height={206}
              decoding="async"
            />
          </a>

          <nav className="site-nav" aria-label="Primary">
            <ul className="site-nav__list">
              {desktopLinks.map((link) => (
                <li key={link.id}>
                  <a
                    className={`site-nav__link${activeSection === link.id ? ' is-active' : ''}`}
                    href={`#${link.id}`}
                    aria-current={activeSection === link.id ? 'location' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            className="site-header__menu-btn"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={openMenu}
          >
            <span className="site-header__menu-text">Menu</span>
            <span className="site-header__menu-icon" aria-hidden="true" />
          </button>
        </div>
      </header>
      {menuOverlay}
    </>
  )
}

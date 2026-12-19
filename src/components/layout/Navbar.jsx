import { useCallback, useEffect, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import { ACTIVE_NAV_ITEMS } from '../../config/navigation';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { useMotion } from '../../hooks/useMotion';
import { cn } from '../../utils/cn';
import { Monogram, MonoLabel } from '../common';
import { Container } from './Container';
import { MobileMenu } from './MobileMenu';

/**
 * Premium Crimson Noir Navbar.
 * Displays valid Phase 02 destinations only, tracks active section,
 * transitions smoothly from transparent to obsidian backdrop on scroll,
 * and opens an accessible MobileMenu on small screens.
 */
export function Navbar() {
  const { scrollTo } = useMotion();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const headerRef = useRef(null);

  // Measure actual fixed-header height once & on resize so anchor offsets stay exact.
  useEffect(() => {
    const header = headerRef.current;
    if (!header || typeof document === 'undefined') return undefined;

    const applyHeight = () => {
      const h = Math.ceil(header.getBoundingClientRect().height || 72);
      document.documentElement.style.setProperty('--header-height', `${h}px`);
    };

    applyHeight();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', applyHeight, { passive: true });
      return () => window.removeEventListener('resize', applyHeight);
    }

    const observer = new ResizeObserver(applyHeight);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track which active section is currently in view.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const observed = ACTIVE_NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean);

    if (!observed.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    observed.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback(
    (href) => {
      const headerHeight = headerRef.current
        ? Math.ceil(headerRef.current.getBoundingClientRect().height)
        : 72;
      scrollTo(href, { offset: href === '#hero' ? 0 : -headerHeight });
    },
    [scrollTo]
  );

  const handleCloseMenu = useCallback(() => {
    setMobileOpen(false);
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        data-navbar
        className={cn(
          'fixed inset-x-0 top-0 z-[var(--z-header)] pt-[env(safe-area-inset-top,0px)] transition-[background-color,border-color] duration-300 ease-[var(--ease-cinematic)]',
          scrolled
            ? 'border-b border-[var(--color-hairline)] bg-[var(--color-jet-black)]/96'
            : 'border-b border-transparent bg-transparent'
        )}
      >
        <Container className="flex min-h-[72px] items-center justify-between gap-4">
          {/* Brand Monogram & Identity */}
          <a
            href="#hero"
            onClick={(event) => {
              event.preventDefault();
              handleNavigate('#hero');
            }}
            className="group inline-flex min-h-[44px] items-center gap-3 rounded-[var(--radius-sm)] pr-2"
            aria-label="Gowtham Portfolio Home"
          >
            <Monogram
              size="sm"
              className="transition-colors duration-200 group-hover:border-[var(--color-cherry-red)]"
            />
            <div className="flex items-baseline">
              <span className="font-[var(--font-display)] text-base font-bold tracking-[-0.02em] text-[var(--color-primary-text)]">
                {PORTFOLIO_DATA.brand.name}
                <span className="text-[var(--color-highlight-red)]">.</span>
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {ACTIVE_NAV_ITEMS.map((item) => {
              const isCurrent = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavigate(item.href);
                  }}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={cn(
                    'group relative inline-flex min-h-[44px] items-center gap-2 font-[var(--font-mono)] text-xs tracking-[0.08em] uppercase transition-colors',
                    isCurrent
                      ? 'text-[var(--color-primary-text)]'
                      : 'text-[var(--color-secondary-text)] hover:text-[var(--color-primary-text)]'
                  )}
                >
                  <span
                    className={cn(
                      'transition-colors',
                      isCurrent
                        ? 'text-[var(--color-highlight-red)]'
                        : 'text-[var(--color-secondary-text)]/70 group-hover:text-[var(--color-highlight-red)]'
                    )}
                  >
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'cn-nav-underline absolute right-0 bottom-2 left-0 h-[1.5px] bg-[var(--color-cherry-red)]',
                      isCurrent
                        ? 'scale-x-100 opacity-100'
                        : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-75'
                    )}
                  />
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label="Open navigation menu"
            className="inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-muted-border)] bg-[var(--color-elevated-surface)] px-3 text-[var(--color-primary-text)] transition-colors hover:border-[var(--color-cherry-red)] md:hidden"
          >
            <MonoLabel tone="primary" className="text-[11px]">
              MENU
            </MonoLabel>
            <Menu className="h-4 w-4 text-[var(--color-cherry-red)]" aria-hidden="true" />
          </button>
        </Container>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        activeSection={activeSection}
        onClose={handleCloseMenu}
        onNavigate={handleNavigate}
        returnFocusRef={menuButtonRef}
      />
    </>
  );
}

import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { gsap } from '../../config/animation';
import { ACTIVE_NAV_ITEMS, UPCOMING_NAV_ITEMS } from '../../config/navigation';
import { PORTFOLIO_DATA } from '../../data/portfolioData';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useMotion } from '../../hooks/useMotion';
import { cn } from '../../utils/cn';
import { Monogram, MonoLabel } from '../common';

/**
 * Full-screen animated mobile navigation drawer.
 * Handles Escape key, focus management, resize auto-close, and clean scroll-lock release.
 */
export function MobileMenu({
  isOpen,
  activeSection,
  onClose,
  onNavigate,
  returnFocusRef,
}) {
  const { reducedMotion, getLenis } = useMotion();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const drawerRef = useRef(null);
  const closeButtonRef = useRef(null);

  // Close automatically when resizing to desktop viewports.
  useEffect(() => {
    if (isOpen && isDesktop) {
      onClose();
    }
  }, [isOpen, isDesktop, onClose]);

  // Manage scroll lock, Escape key, and focus handoff safely.
  useEffect(() => {
    if (!isOpen) return undefined;

    const lenis = getLenis();
    const returnTarget = returnFocusRef?.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      // Simple focus trap inside drawer.
      if (event.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (lenis) lenis.start();
      returnTarget?.focus?.();
    };
  }, [isOpen, getLenis, onClose, returnFocusRef]);

  // Animate menu items when drawer opens.
  useEffect(() => {
    if (!isOpen || !drawerRef.current) return undefined;

    const items = drawerRef.current.querySelectorAll('[data-mobile-nav-item]');
    if (reducedMotion) {
      gsap.set(drawerRef.current, { opacity: 1 });
      gsap.set(items, { y: 0, opacity: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        drawerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: 'power2.out' }
      );
      gsap.fromTo(
        items,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, drawerRef);

    return () => ctx.revert();
  }, [isOpen, reducedMotion]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      ref={drawerRef}
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-[var(--z-overlay)] flex flex-col justify-between bg-[var(--color-jet-black)] px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] md:hidden"
    >
      {/* Subtle cherry-red glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-20%] h-72 w-72 rounded-full opacity-30"
        style={{
          background:
            'radial-gradient(circle at center, rgba(210, 4, 45, 0.35) 0%, transparent 72%)',
        }}
      />

      {/* Drawer Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-[var(--color-hairline)] pb-4">
        <div className="flex items-center gap-3">
          <Monogram size="sm" />
          <span className="font-[var(--font-display)] text-base font-bold tracking-[-0.02em] text-[var(--color-primary-text)]">
            {PORTFOLIO_DATA.brand.name}
            <span className="text-[var(--color-highlight-red)]">.</span>
          </span>
        </div>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-muted-border)] bg-[var(--color-elevated-surface)] text-[var(--color-primary-text)] transition-colors hover:border-[var(--color-cherry-red)]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Oversized Active Navigation Links */}
      <nav aria-label="Mobile primary navigation" className="relative z-10 my-auto py-8">
        <ul className="space-y-4">
          {ACTIVE_NAV_ITEMS.map((item) => {
            const isCurrent = activeSection === item.id;
            return (
              <li key={item.id} data-mobile-nav-item>
                <a
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(item.href);
                    onClose();
                  }}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={cn(
                    'group flex min-h-[56px] items-baseline justify-between gap-4 border-b border-[var(--color-hairline)] py-3 transition-colors',
                    isCurrent
                      ? 'text-[var(--color-primary-text)]'
                      : 'text-[var(--color-secondary-text)] hover:text-[var(--color-primary-text)]'
                  )}
                >
                  <div className="flex items-baseline gap-4">
                    <MonoLabel tone={isCurrent ? 'accent' : 'muted'}>
                      {item.index}
                    </MonoLabel>
                    <span className="font-[var(--font-display)] text-4xl font-bold tracking-[-0.03em]">
                      {item.label}
                    </span>
                  </div>
                  <span
                    className={cn(
                      'h-2.5 w-2.5 rounded-full transition-colors',
                      isCurrent
                        ? 'bg-[var(--color-cherry-red)]'
                        : 'bg-[var(--color-muted-border)] group-hover:bg-[var(--color-highlight-red)]'
                    )}
                    aria-hidden="true"
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Upcoming Sections Indicator (Non-interactive label list, no broken links) */}
      <div
        data-mobile-nav-item
        className="relative z-10 border-t border-[var(--color-hairline)] pt-4"
      >
        <MonoLabel tone="muted" className="block text-[11px]">
          MORE SECTIONS COMING SOON
        </MonoLabel>
        <p className="mt-2 font-[var(--font-mono)] text-xs tracking-[0.06em] text-[var(--color-secondary-text)]/70">
          {UPCOMING_NAV_ITEMS.map((item) => item.label.toUpperCase()).join(' · ')}
        </p>
      </div>
    </div>
  );
}

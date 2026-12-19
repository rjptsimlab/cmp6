import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BrandMark } from './BrandMark';

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const firstLink = drawerRef.current?.querySelector<HTMLAnchorElement>('a');
    firstLink?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const isHome = pathname === '/';
  const surfaceClass = scrolled || !isHome || mobileOpen
    ? 'bg-[#F7F4EE]/92 backdrop-blur-md border-b border-[#E9E5DE]'
    : 'bg-transparent border-b border-transparent';

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${surfaceClass}`}
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single clean wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-[#252B3A] font-semibold text-base md:text-[17px] tracking-tight whitespace-nowrap shrink-0"
            aria-label={`${siteConfig.name} home`}
          >
            <BrandMark className="w-5 h-5 text-[#252B3A]" />
            <span>{siteConfig.name}</span>
          </Link>

          {/* Zone 2: Five concise single-line navigation links */}
          <nav
            className="hidden lg:flex items-center gap-8 text-[14px] font-medium text-[#5D5C5A]"
            aria-label="Primary"
          >
            {siteConfig.headerNav.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  data-active={active}
                  aria-current={active ? 'page' : undefined}
                  className={`nav-underline whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active ? 'text-[#252B3A]' : 'hover:text-[#252B3A]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single primary CTA on desktop + menu trigger on mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium text-[#F7F4EE] bg-[#252B3A] hover:bg-[#1B202C] transition-colors duration-200 rounded-[2px] whitespace-nowrap shrink-0"
            >
              Get in Touch
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 text-[#252B3A] hover:text-[#9B6140] transition-colors"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
            >
              {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={drawerRef}
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 top-16 z-30 lg:hidden bg-[#F7F4EE] border-t border-[#E9E5DE] overflow-y-auto"
          >
            <nav className="px-6 py-8 flex flex-col" aria-label="Mobile">
              {siteConfig.mobileNav.map((item) => {
                const active = isActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`py-4 border-b border-[#E9E5DE] text-lg font-medium flex items-center justify-between transition-colors ${
                      active ? 'text-[#9B6140]' : 'text-[#252B3A]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-[#6E6B66]" aria-hidden="true">
                      →
                    </span>
                  </Link>
                );
              })}

              <div className="pt-8">
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-[#F7F4EE] bg-[#252B3A] rounded-[2px]"
                >
                  Start a Conversation
                </Link>
                <p className="mt-5 text-xs text-[#5D5C5A]">
                  {siteConfig.origin}
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

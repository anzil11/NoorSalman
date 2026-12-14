import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { mobileMenuVariants } from '../../animations/motionVariants';
import { COMPANY_INFO } from '../../data/company';
import { PRIMARY_NAV_LINKS } from '../../data/navigation';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_2px_16px_rgba(20,51,122,0.08)]' : ''
      }`}
    >
      <div className="corporate-container flex h-16 items-center justify-between gap-8 lg:h-[72px]">
        {/* Zone 1: Brand Logo */}
        <Link
          to="/"
          aria-label="Noor Salman Trading — Home"
          className="inline-flex items-center shrink-0 rounded-sm py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14337A]"
        >
          <img
            src="/assets/logo/noor-logo-light-bg.png"
            alt={COMPANY_INFO.name}
            width={136}
            height={52}
            className="h-11 w-auto object-contain sm:h-12 lg:h-[52px]"
          />
        </Link>

        {/* Zone 2: Concise Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex lg:gap-9"
        >
          {PRIMARY_NAV_LINKS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `nav-link-underline text-sm font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14337A] ${
                  isActive ? 'text-[#14337A]' : 'text-black/80 hover:text-[#14337A]'
                }`
              }
            >
              {({ isActive }) => (
                <span data-active={isActive} className="nav-link-underline py-1">
                  {item.label}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden min-h-[40px] items-center justify-center rounded-md bg-[#D93325] px-5 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#B8261A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D93325] md:inline-flex"
          >
            Send Inquiry
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E5E7EB] bg-white text-[#14337A] transition-colors hover:bg-[#F5F7FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14337A] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="border-t border-[#E5E7EB] bg-white px-5 py-5 shadow-lg md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {PRIMARY_NAV_LINKS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center justify-between rounded-md px-3 text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#F5F7FA] text-[#14337A]'
                        : 'text-black hover:bg-[#F5F7FA] hover:text-[#14337A]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-4 w-1 bg-[#D93325]" aria-hidden="true" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
              <div className="mt-3 border-t border-[#E5E7EB] pt-4">
                <Link
                  to="/contact"
                  className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#D93325] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B8261A]"
                >
                  Send Inquiry
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

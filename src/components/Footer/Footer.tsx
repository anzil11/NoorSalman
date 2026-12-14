import { Mail, MapPin, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { modalBackdropVariants, modalPanelVariants } from '../../animations/motionVariants';
import { COMPANY_INFO } from '../../data/company';
import { FOOTER_PRODUCT_LINKS, FOOTER_QUICK_LINKS } from '../../data/navigation';

export function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="bg-[#0E2458] text-white">
        <div className="h-1 w-full bg-[#D93325]" aria-hidden="true" />

        <div className="corporate-container py-14 lg:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
            {/* Brand & Introduction */}
            <div className="lg:col-span-4">
              <Link
                to="/"
                aria-label="Noor Salman Trading — Home"
                className="inline-block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <img
                  src="/assets/logo/noor-logo-dark-bg.png"
                  alt={COMPANY_INFO.name}
                  width={172}
                  height={66}
                  className="h-14 w-auto object-contain sm:h-16"
                />
              </Link>
              <p className="mt-3 text-xs font-semibold tracking-[0.14em] text-white/75 uppercase">
                {COMPANY_INFO.tagline}
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
                {COMPANY_INFO.supportingStatement}
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-bold tracking-wide text-white uppercase">Quick Links</h3>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_QUICK_LINKS.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-white/75 transition-colors duration-150 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products Links */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-bold tracking-wide text-white uppercase">Product Categories</h3>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_PRODUCT_LINKS.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-white/75 transition-colors duration-150 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-bold tracking-wide text-white uppercase">Contact Details</h3>
              <ul className="mt-4 space-y-3 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D93325]" aria-hidden="true" />
                  <span>{COMPANY_INFO.contact.address.value}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D93325]" aria-hidden="true" />
                  {COMPANY_INFO.contact.phone.isConfigured && COMPANY_INFO.contact.phone.href ? (
                    <a href={COMPANY_INFO.contact.phone.href} className="hover:text-white">
                      {COMPANY_INFO.contact.phone.value}
                    </a>
                  ) : (
                    <span>{COMPANY_INFO.contact.phone.value}</span>
                  )}
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D93325]" aria-hidden="true" />
                  {COMPANY_INFO.contact.email.isConfigured && COMPANY_INFO.contact.email.href ? (
                    <a href={COMPANY_INFO.contact.email.href} className="hover:text-white">
                      {COMPANY_INFO.contact.email.value}
                    </a>
                  ) : (
                    <span>{COMPANY_INFO.contact.email.value}</span>
                  )}
                </li>
              </ul>

              {COMPANY_INFO.contact.socialLinks.length > 0 && (
                <div className="mt-5 flex items-center gap-4">
                  {COMPANY_INFO.contact.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-white/80 underline-offset-4 hover:text-white hover:underline"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-7 text-xs text-white/70 sm:flex-row sm:items-center">
            <p>
              &copy; {currentYear} {COMPANY_INFO.shortName}. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="font-medium text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Privacy Policy
              </button>
              <Link
                to="/contact"
                className="font-medium text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                Trade Inquiries
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy Policy Dialog */}
      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            variants={modalBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-policy-title"
            onClick={() => setPrivacyOpen(false)}
          >
            <motion.div
              variants={modalPanelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="w-full max-w-lg rounded-md border border-[#E5E7EB] bg-white p-6 text-black shadow-xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E5E7EB] pb-4">
                <div>
                  <p className="text-xs font-bold tracking-[0.12em] text-[#14337A] uppercase">
                    Corporate Governance
                  </p>
                  <h2 id="privacy-policy-title" className="mt-1 text-xl font-bold text-black">
                    Privacy Policy
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(false)}
                  aria-label="Close privacy policy"
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E7EB] text-black transition-colors hover:bg-[#F5F7FA]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#555555]">
                <p>
                  {COMPANY_INFO.shortName} respects the privacy of business visitors and trade partners interacting with our website.
                </p>
                <p>
                  Information submitted through our Contact Us inquiry form (including your name, email address, phone number, subject, and message) is used solely to review and respond to your commercial inquiry.
                </p>
                <p>
                  We do not sell personal or commercial contact information to third parties. To update or request removal of inquiry details, please reach out through our official contact page.
                </p>
              </div>
              <div className="mt-6 flex justify-end border-t border-[#E5E7EB] pt-4">
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(false)}
                  className="min-h-[40px] rounded-md bg-[#14337A] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0E2458]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

import { ArrowRight, Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { AnimatedButton } from '../components/Buttons/AnimatedButton';
import { ContactForm } from '../components/ContactForm/ContactForm';
import { InnerHero } from '../components/Hero/Hero';
import {
  MotionBlock,
  MotionSection,
  MotionStaggerGrid,
  MotionStaggerItem,
} from '../components/Motion/SectionReveal';
import { PageTransition } from '../components/PageTransition/PageTransition';
import { SectionHeading } from '../components/SectionHeading/SectionHeading';
import { COMPANY_INFO, type ContactFieldConfig } from '../data/company';
import { SEO } from '../seo/SEO';
import { ROUTE_SEO_META } from '../seo/seoConfig';

function ContactCardIcon({ label }: { label: string }) {
  const props = { className: 'h-5 w-5 text-[#14337A]', 'aria-hidden': true as const };
  if (label.includes('Address')) return <MapPin {...props} />;
  if (label.includes('Phone')) return <Phone {...props} />;
  if (label.includes('Email')) return <Mail {...props} />;
  return <Clock {...props} />;
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialSubject = searchParams.get('subject') ?? '';

  const contactFields: ContactFieldConfig[] = [
    COMPANY_INFO.contact.address,
    COMPANY_INFO.contact.phone,
    COMPANY_INFO.contact.email,
    COMPANY_INFO.contact.hours,
  ];

  const handleScrollToForm = () => {
    const formEl = document.getElementById('contact-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const firstInput = formEl.querySelector<HTMLInputElement>('input');
      firstInput?.focus();
    }
  };

  const seoMeta = ROUTE_SEO_META['/contact'];

  return (
    <PageTransition>
      <SEO meta={seoMeta} canonicalPath="/contact" />

      <div>
        {/* SECTION 01 – CONTACT HERO */}
        <InnerHero
          variant="light-clean"
          kicker="Contact Noor Salman Trading"
          headline="Let's Start a Conversation."
          description="We would love to hear from you. Get in touch with Noor Salman Trading for business inquiries and product information."
          breadcrumbs={seoMeta.breadcrumbs}
        />

        {/* SECTION 02 & 03 – CONTACT INFORMATION & FORM */}
        <MotionSection className="bg-[#F5F7FA] py-14 sm:py-18 lg:py-24">
          <div className="corporate-container">
            {/* Contact Information Grid */}
            <MotionStaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {contactFields.map((field) => {
                const isExternal = field.href?.startsWith('http');
                return (
                  <MotionStaggerItem key={field.label}>
                    <div className="flex h-full flex-col justify-between rounded-md border border-[#E5E7EB] bg-white p-6">
                      <div>
                        <div className="flex h-11 w-11 items-center justify-center rounded-md border border-[#E5E7EB] bg-[#F5F7FA]">
                          <ContactCardIcon label={field.label} />
                        </div>
                        <h2 className="mt-4 text-sm font-bold tracking-wide text-black uppercase">
                          {field.label}
                        </h2>
                        {field.isConfigured && field.href ? (
                          <a
                            href={field.href}
                            target={isExternal ? '_blank' : undefined}
                            rel={isExternal ? 'noopener noreferrer' : undefined}
                            className="mt-2 block text-sm leading-relaxed font-medium text-[#14337A] break-words transition-colors hover:text-[#D93325]"
                          >
                            {field.value}
                          </a>
                        ) : (
                          <p className="mt-2 text-sm leading-relaxed text-[#555555]">
                            {field.value}
                          </p>
                        )}
                      </div>
                    </div>
                  </MotionStaggerItem>
                );
              })}
            </MotionStaggerGrid>

            {/* Main Contact Form & Editorial Side Column */}
            <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
              <MotionBlock variant="left" className="lg:col-span-7">
                <ContactForm initialSubject={initialSubject} />
              </MotionBlock>

              {/* SECTION 04 – LOCATION */}
              <MotionBlock variant="right" className="lg:col-span-5">
                <div className="overflow-hidden rounded-md border border-[#E5E7EB] bg-white">
                  <div className="border-b border-[#E5E7EB] p-6">
                    <p className="text-xs font-bold tracking-[0.14em] text-[#14337A] uppercase">
                      Location
                    </p>
                    <h2 className="mt-1.5 text-xl font-extrabold text-black">
                      {COMPANY_INFO.contact.location.label}
                    </h2>
                  </div>

                  {COMPANY_INFO.contact.location.isConfigured &&
                  COMPANY_INFO.contact.location.googleMapsEmbedUrl ? (
                    <>
                      <div className="aspect-[4/3] w-full bg-[#F5F7FA]">
                        <iframe
                          title="Noor Salman Trading — Doha, Qatar Office Location"
                          src={COMPANY_INFO.contact.location.googleMapsEmbedUrl}
                          className="h-full w-full border-0"
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          allowFullScreen
                        />
                      </div>
                      <div className="flex flex-col gap-3 border-t border-[#E5E7EB] p-5 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs leading-relaxed font-medium text-[#555555]">
                          {COMPANY_INFO.contact.address.value}
                        </p>
                        <a
                          href={COMPANY_INFO.contact.location.externalMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14337A] whitespace-nowrap shrink-0 transition-colors hover:text-[#D93325]"
                        >
                          <span>Open in Maps</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </>
                  ) : (
                    <div className="relative flex min-h-[340px] flex-col items-center justify-center bg-[#F5F7FA] p-8 text-center">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-40"
                        style={{
                          backgroundImage:
                            'linear-gradient(to right, #E5E7EB 1px, transparent 1px), linear-gradient(to bottom, #E5E7EB 1px, transparent 1px)',
                          backgroundSize: '32px 32px',
                        }}
                      />
                      <div className="relative max-w-sm rounded-md border border-[#E5E7EB] bg-white p-6 shadow-xs">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-[#14337A] text-white">
                          <MapPin className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h3 className="mt-4 text-base font-bold text-black">
                          {COMPANY_INFO.contact.location.placeholderTitle}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#555555]">
                          {COMPANY_INFO.contact.location.placeholderDescription}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </MotionBlock>
            </div>
          </div>
        </MotionSection>

        {/* SECTION 05 – CONTACT CTA */}
        <MotionSection className="border-t border-[#E5E7EB] bg-white py-16 sm:py-20">
          <div className="corporate-container flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <MotionBlock variant="left">
              <SectionHeading
                kicker="Ready to Connect"
                title="Your Next Business Opportunity Starts Here."
                description="Submit your product requirements or partnership inquiry directly using the form above."
              />
            </MotionBlock>
            <MotionBlock variant="right" className="shrink-0">
              <AnimatedButton type="button" onClick={handleScrollToForm} variant="navy">
                <span>Contact Our Team</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </AnimatedButton>
            </MotionBlock>
          </div>
        </MotionSection>
      </div>
    </PageTransition>
  );
}

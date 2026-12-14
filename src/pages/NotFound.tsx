import { ArrowLeft, Compass } from 'lucide-react';
import { AnimatedButton } from '../components/Buttons/AnimatedButton';
import { PageTransition } from '../components/PageTransition/PageTransition';
import { SEO } from '../seo/SEO';
import { ROUTE_SEO_META } from '../seo/seoConfig';

export default function NotFound() {
  return (
    <PageTransition>
      <SEO meta={ROUTE_SEO_META['/404']} />

      <section className="flex min-h-[70vh] items-center bg-white py-20">
        <div className="corporate-container">
          <div className="mx-auto max-w-xl rounded-md border border-[#E5E7EB] bg-[#F5F7FA] p-8 text-center sm:p-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-md bg-[#14337A] text-white">
              <Compass className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="mt-6 text-xs font-bold tracking-[0.16em] text-[#D93325] uppercase tabular-nums">
              Error 404
            </p>
            <h1 className="heading-section mt-2 text-black">Page Not Found</h1>
            <p className="mt-4 text-sm leading-relaxed text-[#555555] sm:text-base">
              The page you are looking for may have been moved or is unavailable. Return to the homepage or browse our product divisions.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <AnimatedButton to="/" variant="navy">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Home</span>
              </AnimatedButton>
              <AnimatedButton to="/products" variant="secondary">
                <span>View Products</span>
              </AnimatedButton>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

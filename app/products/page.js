import SectionHeading from '../components/SectionHeading';
import ProductCard from '../components/ProductCard';
import ScrollReveal from '../components/ScrollReveal';
import Link from 'next/link';

export const metadata = {
  title: 'Products',
  description:
    'Explore our range of LD Plastic Granules and PU Chemicals. High-quality industrial raw materials from Santosh Trading Company.',
};

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-dark to-secondary overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-banner.png')] bg-cover bg-center opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-white/10 text-white/80 rounded-full text-sm font-medium mb-4">
              Our Products
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Industrial{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-400">
                Raw Materials
              </span>
            </h1>
            <p className="text-lg text-white/70">
              Premium quality LD Plastic Granules and PU Chemicals for diverse
              industrial applications.
            </p>
          </div>
        </div>
      </section>

      {/* Product Cards */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              subtitle="Product Range"
              title="What We Supply"
              description="We provide two major product lines that serve the backbone of industrial manufacturing."
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <ScrollReveal delay={100}>
              <ProductCard
                title="LD Plastic Granules"
                description="High-quality Low Density Polyethylene granules ideal for plastic manufacturing, packaging, and industrial molding processes."
                features={[
                  'High flexibility & elasticity',
                  'Consistent granule quality',
                  'Excellent for molding & extrusion',
                  'Cost-effective raw material',
                ]}
                image="/images/ld-plastic-granules.png"
                href="/products/ld-plastic-granules"
              />
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <ProductCard
                title="Polyurethane (PU) Chemicals"
                description="Industrial-grade polyurethane chemicals designed for gasketing machines in electrical panel board manufacturing."
                features={[
                  'Strong sealing properties',
                  'Long-lasting performance',
                  'Used in gasketing machines',
                  'Industrial-grade quality',
                ]}
                image="/images/pu-chemicals.png"
                href="/products/pu-chemical"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Need a Custom Quote?
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              Contact us with your specific requirements and we will provide
              the best pricing and delivery options.
            </p>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl font-semibold text-lg hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-1"
            >
              Request a Quote
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

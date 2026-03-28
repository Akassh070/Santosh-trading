import Image from 'next/image';
import Link from 'next/link';
import { FaCheckCircle, FaBolt, FaShieldAlt, FaCog } from 'react-icons/fa';
import SectionHeading from '../../components/SectionHeading';
import ScrollReveal from '../../components/ScrollReveal';

export const metadata = {
  title: 'PU Chemicals',
  description:
    'Industrial-grade Polyurethane (PU) Chemicals supplier in Ahmedabad. Used in gasketing machines for electrical panel board manufacturing.',
};

const features = [
  { title: 'Strong Sealing', desc: 'Creates robust, airtight seals for industrial enclosures and panels.' },
  { title: 'Long-Lasting', desc: 'Excellent durability and resistance to environmental factors.' },
  { title: 'Industrial Grade', desc: 'Meets stringent industrial quality standards for critical applications.' },
  { title: 'Easy Processing', desc: 'Optimized viscosity for smooth dispensing through gasketing machines.' },
];

const applications = [
  { icon: FaBolt, title: 'Electrical Panel Gasketing', desc: 'Sealing electrical panel boards and control cabinets.' },
  { icon: FaShieldAlt, title: 'Industrial Sealing', desc: 'Weatherproofing and sealing industrial enclosures.' },
  { icon: FaCog, title: 'Machine Integration', desc: 'Designed for use with automatic gasketing machines.' },
];

const specs = [
  { label: 'Material Type', value: 'Polyurethane (PU)' },
  { label: 'Form', value: 'Liquid Chemical Compound' },
  { label: 'Component', value: 'Two-Part System (Resin + Hardener)' },
  { label: 'Viscosity', value: 'Medium (optimized for dispensing)' },
  { label: 'Cure Time', value: 'Varies by formulation' },
  { label: 'Application', value: 'Gasketing Machines' },
  { label: 'Color', value: 'Amber / Clear' },
];

export default function PUChemicalPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-dark to-secondary overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/pu-chemicals.png')] bg-cover bg-center opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav className="text-sm text-white/50 mb-6">
            <Link href="/" className="hover:text-white/80">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/products" className="hover:text-white/80">Products</Link>
            <span className="mx-2">›</span>
            <span className="text-white/90">PU Chemicals</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Polyurethane{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-400">
              (PU) Chemicals
            </span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl">
            Industrial-grade polyurethane chemicals for gasketing machines used in electrical panel board manufacturing.
          </p>
        </div>
      </section>

      {/* Product Detail */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <ScrollReveal direction="left">
              <div className="sticky top-28">
                <Image
                  src="/images/pu-chemicals.png"
                  alt="Polyurethane PU Chemicals"
                  width={600}
                  height={500}
                  className="rounded-2xl shadow-2xl object-cover w-full h-[500px]"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <SectionHeading subtitle="Product Details" title="PU Chemicals" center={false} />
              <p className="text-gray-600 leading-relaxed mb-6">
                Our Polyurethane (PU) Chemicals are industrial-grade compounds specifically designed for use in gasketing machines that serve the electrical panel board manufacturing industry. These chemicals create strong, durable seals that protect electrical components from environmental factors.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                The two-part system ensures precise mixing and optimal curing for consistent sealing performance across all applications.
              </p>

              {/* Features */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">Key Features</h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {features.map((f, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <FaCheckCircle className="text-primary shrink-0" />
                      <span className="font-semibold text-gray-900 text-sm">{f.title}</span>
                    </div>
                    <p className="text-xs text-gray-500">{f.desc}</p>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact-us"
                  className="px-6 py-3 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all text-center"
                >
                  Get Quote
                </Link>
                <Link
                  href="/products/ld-plastic-granules"
                  className="px-6 py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:border-primary hover:text-primary transition-all text-center"
                >
                  ← View LD Granules
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Specifications Table */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading subtitle="Specifications" title="Technical Details" />
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Property</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {specs.map((spec, i) => (
                    <tr key={i} className="border-t border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm text-gray-600 font-medium">{spec.label}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Applications */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading subtitle="Applications" title="Where It's Used" description="PU Chemicals are essential for electrical panel manufacturing and industrial sealing." />
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {applications.map((app, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="text-center p-8 bg-gray-50 rounded-2xl card-hover h-full">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
                    <app.icon className="text-2xl text-primary" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{app.title}</h3>
                  <p className="text-sm text-gray-500">{app.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import { FaCheckCircle, FaIndustry, FaBoxOpen, FaCubes } from 'react-icons/fa';
import SectionHeading from '../../components/SectionHeading';
import ScrollReveal from '../../components/ScrollReveal';

export const metadata = {
  title: 'LD Plastic Granules',
  description:
    'Premium quality LD (Low Density) Plastic Granules supplier in Ahmedabad. Used in plastic manufacturing, packaging, and industrial molding.',
};

const features = [
  { title: 'High Flexibility', desc: 'Superior elasticity for versatile applications in manufacturing processes.' },
  { title: 'Excellent Durability', desc: 'Long-lasting material that maintains integrity under stress.' },
  { title: 'Consistent Quality', desc: 'Uniform granule size and density for reliable production output.' },
  { title: 'Cost Effective', desc: 'Competitive pricing without compromising on material quality.' },
];

const applications = [
  { icon: FaBoxOpen, title: 'Packaging', desc: 'Films, bags, wraps, and flexible packaging solutions.' },
  { icon: FaIndustry, title: 'Plastic Manufacturing', desc: 'Injection molding and blow molding processes.' },
  { icon: FaCubes, title: 'Industrial Molding', desc: 'Custom parts, containers and industrial components.' },
];

const specs = [
  { label: 'Material Type', value: 'Low Density Polyethylene (LDPE)' },
  { label: 'Form', value: 'Granules / Pellets' },
  { label: 'Density', value: '0.910 – 0.940 g/cm³' },
  { label: 'Melt Flow Index', value: '0.3 – 26 g/10 min' },
  { label: 'Melting Point', value: '105 – 115 °C' },
  { label: 'Color', value: 'Natural / White' },
];

export default function LDPlasticGranulesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-dark to-secondary overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/ld-plastic-granules.png')] bg-cover bg-center opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav className="text-sm text-white/50 mb-6">
            <Link href="/" className="hover:text-white/80">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/products" className="hover:text-white/80">Products</Link>
            <span className="mx-2">›</span>
            <span className="text-white/90">LD Plastic Granules</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            LD Plastic{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-400">
              Granules
            </span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl">
            Premium quality Low Density Polyethylene granules for plastic manufacturing, packaging, and industrial molding applications.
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
                  src="/images/ld-plastic-granules.png"
                  alt="LD Plastic Granules"
                  width={600}
                  height={500}
                  className="rounded-2xl shadow-2xl object-cover w-full h-[500px]"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <SectionHeading subtitle="Product Details" title="LD Plastic Granules" center={false} />
              <p className="text-gray-600 leading-relaxed mb-6">
                Our LD (Low Density) Plastic Granules are premium-grade polyethylene pellets sourced from trusted manufacturers. These granules offer excellent flexibility, durability, and consistent quality, making them ideal for a wide range of plastic manufacturing and processing applications.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Whether you need materials for packaging films, injection molding, or industrial components, our LD granules deliver reliable performance and value.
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
                  href="/products/pu-chemical"
                  className="px-6 py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:border-primary hover:text-primary transition-all text-center"
                >
                  View PU Chemicals →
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
            <SectionHeading subtitle="Applications" title="Where It's Used" description="LD Plastic Granules find applications across diverse manufacturing sectors." />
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

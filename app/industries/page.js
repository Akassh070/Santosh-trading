import Image from 'next/image';
import Link from 'next/link';
import { FaBolt, FaBoxOpen, FaCogs, FaShieldAlt, FaCheckCircle } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';

export const metadata = {
  title: 'Industries We Serve',
  description:
    'Santosh Trading Company supplies LD Plastic Granules and PU Chemicals to electrical panel manufacturers, plastic industry, and more.',
};

const industries = [
  {
    icon: FaBolt,
    title: 'Electrical Panel Manufacturers',
    description:
      'We supply PU chemicals used in gasketing machines for electrical panel boards, control cabinets, and switchgear enclosures. Our materials ensure tight, reliable seals that protect sensitive electrical components.',
    features: ['Panel board gasketing', 'Control cabinet sealing', 'Switchgear enclosures', 'IP-rated protection'],
    image: '/images/industries-electrical.png',
  },
  {
    icon: FaBoxOpen,
    title: 'Plastic Industry',
    description:
      'Our LD Plastic Granules are used across the plastics industry for manufacturing films, bags, containers, and various molded products. The consistent quality ensures smooth production processes.',
    features: ['Film manufacturing', 'Blow molding', 'Injection molding', 'Extrusion processes'],
    image: '/images/ld-plastic-granules.png',
  },
  {
    icon: FaCogs,
    title: 'Industrial Equipment Manufacturers',
    description:
      'Industrial equipment manufacturers rely on our PU chemicals for gasketing and sealing applications. Our products provide strong, durable seals for machinery and equipment enclosures.',
    features: ['Machine enclosures', 'Equipment gasketing', 'Vibration dampening', 'Environmental sealing'],
    image: '/images/pu-chemicals.png',
  },
  {
    icon: FaShieldAlt,
    title: 'Electrical Enclosure Manufacturing',
    description:
      'Manufacturers of electrical enclosures use our PU chemicals for creating weatherproof and dust-proof seals. Our materials comply with industrial standards for enclosure protection.',
    features: ['Weatherproof sealing', 'Dust-proof gasketing', 'IP protection compliance', 'Outdoor rated enclosures'],
    image: '/images/industries-electrical.png',
  },
];

export default function IndustriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-dark to-secondary overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/industries-electrical.png')] bg-cover bg-center opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-white/10 text-white/80 rounded-full text-sm font-medium mb-4">
              Industries
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Industries{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-400">
                We Serve
              </span>
            </h1>
            <p className="text-lg text-white/70">
              Powering diverse industrial sectors with premium raw materials and reliable supply.
            </p>
          </div>
        </div>
      </section>

      {/* Industries List */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              subtitle="Our Industries"
              title="Serving Key Industrial Sectors"
              description="Our products are used across multiple industries that form the backbone of manufacturing in India."
            />
          </ScrollReveal>

          <div className="space-y-20">
            {industries.map((industry, i) => (
              <ScrollReveal key={i} delay={100}>
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={i % 2 !== 0 ? 'lg:order-2' : ''}>
                    <Image
                      src={industry.image}
                      alt={industry.title}
                      width={600}
                      height={400}
                      className="rounded-2xl shadow-xl object-cover w-full h-[350px]"
                    />
                  </div>
                  <div className={i % 2 !== 0 ? 'lg:order-1' : ''}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                        <industry.icon className="text-xl text-primary" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">{industry.title}</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-6">{industry.description}</p>
                    <div className="grid grid-cols-2 gap-3">
                      {industry.features.map((f, j) => (
                        <div key={j} className="flex items-center gap-2">
                          <FaCheckCircle className="text-primary shrink-0 text-sm" />
                          <span className="text-sm text-gray-700">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-dark relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Serving Your Industry Needs
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Whatever your industrial raw material requirements, we have the right products and expertise.
            </p>
            <Link
              href="/contact-us"
              className="inline-flex px-8 py-4 bg-white text-primary rounded-xl font-semibold text-lg hover:bg-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              Discuss Your Requirements
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

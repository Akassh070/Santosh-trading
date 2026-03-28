'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  FaCheckCircle,
  FaIndustry,
  FaAward,
  FaTruck,
  FaHandshake,
  FaBolt,
  FaCogs,
  FaBoxOpen,
  FaShieldAlt,
} from 'react-icons/fa';
import ProductCard from './components/ProductCard';
import SectionHeading from './components/SectionHeading';
import ScrollReveal from './components/ScrollReveal';

const stats = [
  { number: '10+', label: 'Years Experience', icon: FaAward },
  { number: '500+', label: 'Happy Clients', icon: FaHandshake },
  { number: '1000+', label: 'Tons Supplied', icon: FaTruck },
  { number: '50+', label: 'Cities Served', icon: FaIndustry },
];

const whyChoose = [
  {
    icon: FaAward,
    title: '10+ Years Experience',
    description: 'Over a decade of expertise in industrial raw material supply.',
  },
  {
    icon: FaCheckCircle,
    title: 'Quality Assured Materials',
    description: 'Rigorous quality checks ensure premium grade raw materials.',
  },
  {
    icon: FaHandshake,
    title: 'Competitive Pricing',
    description: 'Best market rates without compromising on material quality.',
  },
  {
    icon: FaTruck,
    title: 'Reliable Supply',
    description: 'Consistent and timely delivery across India.',
  },
];

const industries = [
  {
    icon: FaBolt,
    title: 'Electrical Panel Manufacturing',
    description: 'Supplying materials for control panels and switchgear production.',
  },
  {
    icon: FaBoxOpen,
    title: 'Plastic Manufacturing',
    description: 'LD granules for plastic molding, extrusion, and packaging.',
  },
  {
    icon: FaCogs,
    title: 'Industrial Machinery',
    description: 'PU chemicals for gasketing machines and sealing applications.',
  },
  {
    icon: FaShieldAlt,
    title: 'Electrical Enclosure Manufacturing',
    description: 'Gasketing solutions for weatherproof electrical enclosures.',
  },
];

export default function Home() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <Image
          src="/images/hero-banner.png"
          alt="Industrial warehouse with chemical supplies"
          fill
          priority
          className="object-cover"
        />
        <div className="hero-gradient absolute inset-0" />

        {/* Floating decorative elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-sm text-white/90 rounded-full text-sm font-medium mb-6 animate-fade-in-up">
              🏭 Trusted Industrial Supplier Since 2013
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight animate-fade-in-up delay-100">
              Reliable Supplier of{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-400">
                LD Plastic Granules
              </span>{' '}
              &{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-300">
                PU Chemicals
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed max-w-2xl animate-fade-in-up delay-200">
              Trusted Industrial Raw Material Supplier Since 2013 in
              {process.env.NEXT_PUBLIC_ADDRESS}. Quality products, competitive pricing, and
              reliable supply chain.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
              <Link
                href="/contact-us"
                className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-xl font-semibold text-lg hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-1 text-center"
              >
                Get Quote
              </Link>
              <Link
                href="/contact-us"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-300 text-center"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

      </section>

      {/* ===== STATS BAR ===== */}
      <section className="relative -mt-16 z-20 max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <ScrollReveal key={i} delay={i * 100} className="text-center">
              <stat.icon className="text-3xl text-primary mx-auto mb-3" />
              <div className="text-3xl font-bold text-gray-900">{stat.number}</div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="/images/hero-banner.png"
                    alt="Santosh Trading Company warehouse"
                    width={600}
                    height={400}
                    className="object-cover w-full h-[400px]"
                  />
                </div>
                {/* Floating card */}
                <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-lg p-5 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <FaAward className="text-xl text-primary" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">10+</div>
                      <div className="text-sm text-gray-500">Years of Trust</div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <SectionHeading
                subtitle="About Us"
                title="Your Trusted Industrial Partner"
                center={false}
              />
              <p className="text-gray-600 leading-relaxed mb-6">
                {process.env.NEXT_PUBLIC_COMPANY_NAME} is a leading trading firm specializing
                in LD Plastic Granules and Polyurethane (PU) Chemicals used in
                gasketing machines for electrical panel boards.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Established in 2013, we provide high-quality raw materials with
                reliable supply and competitive pricing. Based in {process.env.NEXT_PUBLIC_ADDRESS},
                we serve industries across India.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {['Premium Quality', 'Timely Delivery', 'Competitive Rates', 'Expert Support'].map(
                  (item) => (
                    <div key={item} className="flex items-center gap-2">
                      <FaCheckCircle className="text-primary shrink-0" />
                      <span className="text-sm text-gray-700 font-medium">{item}</span>
                    </div>
                  )
                )}
              </div>
              <Link
                href="/about-us"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark transition-colors"
              >
                Learn More About Us
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== PRODUCTS SECTION ===== */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              subtitle="Our Products"
              title="Industrial Raw Materials"
              description="We specialize in providing premium quality industrial raw materials for manufacturing and production processes."
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <ScrollReveal delay={100}>
              <ProductCard
                title="LD Plastic Granules"
                description="High-quality Low Density Polyethylene granules for molding, extrusion, and packaging applications."
                features={['High flexibility', 'Durable & consistent', 'Used in molding and extrusion']}
                image="/images/ld-plastic-granules.png"
                href="/products/ld-plastic-granules"
              />
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <ProductCard
                title="Polyurethane (PU) Chemicals"
                description="Industrial-grade PU chemicals for gasketing machines used in electrical panel board manufacturing."
                features={['Strong sealing properties', 'Used in gasketing machines', 'Industrial-grade quality']}
                image="/images/pu-chemicals.png"
                href="/products/pu-chemical"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-24 bg-gradient-to-br from-dark via-secondary to-dark text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Decorative */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />

          <ScrollReveal>
            <SectionHeading
              subtitle="Why Choose Us"
              title="Your Success Is Our Priority"
              description="With over a decade of experience, we ensure quality, reliability, and competitive pricing."
              light
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {whyChoose.map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 group h-full">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <item.icon className="text-2xl text-accent" />
                  </div>
                  <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== INDUSTRIES ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              subtitle="Industries"
              title="Industries We Serve"
              description="Our products power manufacturing and production across diverse industrial sectors."
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="group p-6 bg-gray-50 rounded-2xl hover:bg-primary transition-all duration-300 card-hover cursor-pointer h-full">
                  <div className="w-14 h-14 bg-primary/10 group-hover:bg-white/20 rounded-xl flex items-center justify-center mb-5 transition-colors">
                    <item.icon className="text-2xl text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-gray-900 group-hover:text-white mb-2 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 group-hover:text-white/70 transition-colors leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-20 bg-gradient-to-r from-primary via-primary-dark to-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-banner.png')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary-dark/95" />

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Need Industrial Raw Materials?
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Get premium quality LD Plastic Granules and PU Chemicals at
              competitive prices. Contact us today for a free quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact-us"
                className="px-8 py-4 bg-white text-primary rounded-xl font-semibold text-lg hover:bg-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                Contact Us Today
              </Link>
              <Link
                href="/products"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold text-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                View Products
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

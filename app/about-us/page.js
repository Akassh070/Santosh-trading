import Image from 'next/image';
import { FaAward, FaCheckCircle, FaBullseye, FaEye, FaUsers, FaHandshake, FaTruck, FaShieldAlt } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';

export const metadata = {
  title: 'About Us',
  description:
    `Learn about ${process.env.NEXT_PUBLIC_COMPANY_NAME || 'Santosh Trading Company'} — a trusted supplier of LD Plastic Granules and PU Chemicals since 2013 in ${process.env.NEXT_PUBLIC_ADDRESS || 'Ahmedabad, Gujarat'}.`,
};

const milestones = [
  { year: '2013', title: 'Company Founded', desc: `${process.env.NEXT_PUBLIC_COMPANY_NAME} established in ${process.env.NEXT_PUBLIC_ADDRESS}.` },
  { year: '2015', title: 'Product Expansion', desc: 'Expanded product line to include PU Chemicals for gasketing.' },
  { year: '2018', title: 'Regional Growth', desc: 'Extended supply network across Gujarat and neighboring states.' },
  { year: '2023', title: '10 Years of Trust', desc: 'Celebrated a decade of reliable industrial material supply.' },
];

const values = [
  { icon: FaShieldAlt, title: 'Quality First', desc: 'Every product undergoes strict quality checks before delivery.' },
  { icon: FaHandshake, title: 'Customer Focus', desc: 'We build lasting partnerships through exceptional service.' },
  { icon: FaTruck, title: 'Reliable Delivery', desc: 'On-time delivery is our commitment, every single time.' },
  { icon: FaUsers, title: 'Expert Team', desc: 'Our experienced team provides guidance on the right materials.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative py-24 bg-gradient-to-br from-dark to-secondary overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-banner.png')] bg-cover bg-center opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-white/10 text-white/80 rounded-full text-sm font-medium mb-4">
              Established 2013
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-400">Santosh Trading</span>
            </h1>
            <p className="text-lg text-white/70">
              A trusted trading firm based in {process.env.NEXT_PUBLIC_ADDRESS}, specializing in industrial raw materials for over a decade.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div className="relative">
                <Image
                  src="/images/hero-banner.png"
                  alt="Santosh Trading Company"
                  width={600}
                  height={450}
                  className="rounded-2xl shadow-2xl object-cover w-full h-[450px]"
                />
                <div className="absolute -bottom-6 -left-6 bg-primary text-white rounded-xl p-6 shadow-xl">
                  <div className="text-3xl font-bold">Since</div>
                  <div className="text-4xl font-bold">2013</div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <SectionHeading subtitle="Who We Are" title="Leading Industrial Raw Material Supplier" center={false} />
              <p className="text-gray-600 leading-relaxed mb-6">
                {process.env.NEXT_PUBLIC_COMPANY_NAME} is a trading firm based in {process.env.NEXT_PUBLIC_ADDRESS}. We specialize in supplying high-quality LD Plastic Granules and Polyurethane (PU) Chemicals used in gasketing machines for electrical panel boards.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                As a Trader and Supplier, we bridge the gap between manufacturers and end-users. Our commitment to quality, competitive pricing, and reliable supply has earned us the trust of hundreds of clients across India.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-xl p-5">
                  <div className="text-2xl font-bold text-primary">10+</div>
                  <div className="text-sm text-gray-500 mt-1">Years in Business</div>
                </div>
                <div className="bg-gray-50 rounded-xl p-5">
                  <div className="text-2xl font-bold text-primary">500+</div>
                  <div className="text-sm text-gray-500 mt-1">Satisfied Clients</div>
                </div>
                <div className="bg-gray-50 rounded-xl p-5">
                  <div className="text-2xl font-bold text-primary">2</div>
                  <div className="text-sm text-gray-500 mt-1">Product Lines</div>
                </div>
                <div className="bg-gray-50 rounded-xl p-5">
                  <div className="text-2xl font-bold text-primary">50+</div>
                  <div className="text-sm text-gray-500 mt-1">Cities Covered</div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <ScrollReveal delay={0}>
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 h-full">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5">
                  <FaBullseye className="text-2xl text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To provide high-quality industrial raw materials with reliable supply and competitive pricing. We strive to be the most dependable partner for manufacturers who need consistent, premium-grade materials for their production processes.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 h-full">
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-5">
                  <FaEye className="text-2xl text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To become a trusted and leading supplier of industrial raw materials across India. We envision building a network of satisfied clients in every major industrial hub, known for our unwavering commitment to quality and service.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading subtitle="Our Values" title="What Drives Us" description="Our core values guide every decision and interaction." />
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-primary group transition-all duration-300 card-hover h-full">
                  <div className="w-14 h-14 bg-primary/10 group-hover:bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4 transition-colors">
                    <val.icon className="text-2xl text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="font-bold text-gray-900 group-hover:text-white mb-2 transition-colors">{val.title}</h4>
                  <p className="text-sm text-gray-500 group-hover:text-white/70 transition-colors">{val.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-gradient-to-br from-dark to-secondary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading subtitle="Our Journey" title="Milestones" description="Key moments that shaped our growth." light />
          </ScrollReveal>
          <div className="space-y-8">
            {milestones.map((item, i) => (
              <ScrollReveal key={i} delay={i * 150} direction={i % 2 === 0 ? 'left' : 'right'}>
                <div className="flex gap-6 items-start">
                  <div className="shrink-0 w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center">
                    <span className="font-bold text-lg">{item.year}</span>
                  </div>
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex-1">
                    <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                    <p className="text-white/60 text-sm">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

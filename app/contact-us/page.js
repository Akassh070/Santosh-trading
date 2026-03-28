'use client';

import { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaWhatsapp, FaPaperPlane } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';

const contactInfo = [
  {
    icon: FaMapMarkerAlt,
    title: 'Our Office',
    details: [process.env.NEXT_PUBLIC_ADDRESS],
  },
  {
    icon: FaPhone,
    title: 'Call Us',
    details: [process.env.NEXT_PUBLIC_PHONE_DISPLAY],
    link: `tel:${process.env.NEXT_PUBLIC_PHONE}`,
  },
  {
    icon: FaEnvelope,
    title: 'Email Us',
    details: [process.env.NEXT_PUBLIC_EMAIL],
    link: `mailto:${process.env.NEXT_PUBLIC_EMAIL}`,
  },
  {
    icon: FaClock,
    title: 'Business Hours',
    details: [process.env.NEXT_PUBLIC_BUSINESS_HOURS, process.env.NEXT_PUBLIC_BUSINESS_CLOSED],
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    product: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.phone.trim()) errs.phone = 'Phone is required';
    else if (!/^\d{10}$/.test(formData.phone.replace(/\s/g, '')))
      errs.phone = 'Enter a valid 10-digit phone number';
    if (!formData.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      errs.email = 'Enter a valid email';
    if (!formData.product) errs.product = 'Select a product';
    if (!formData.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      setFormData({ name: '', phone: '', email: '', product: '', message: '' });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-dark to-secondary overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-banner.png')] bg-cover bg-center opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-white/10 text-white/80 rounded-full text-sm font-medium mb-4">
              Get in Touch
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Contact{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-400">
                Us
              </span>
            </h1>
            <p className="text-lg text-white/70">
              Have questions? Need a quote? We&apos;re here to help. Reach out and
              let&apos;s discuss your requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="relative -mt-12 z-20 max-w-6xl mx-auto px-4 mb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactInfo.map((item, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div className="bg-white rounded-2xl shadow-lg p-6 text-center card-hover h-full">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="text-xl text-primary" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                {item.details.map((d, j) =>
                  item.link ? (
                    <a
                      key={j}
                      href={item.link}
                      className="block text-sm text-gray-500 hover:text-primary transition-colors"
                    >
                      {d}
                    </a>
                  ) : (
                    <p key={j} className="text-sm text-gray-500">
                      {d}
                    </p>
                  )
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <ScrollReveal direction="left">
                <SectionHeading
                  subtitle="Send a Message"
                  title="Get in Touch"
                  description="Fill in the form below and we'll get back to you within 24 hours."
                  center={false}
                />

                {submitted && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm">
                    ✅ Thank you for your message! We will get back to you shortly.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.name ? 'border-red-400' : 'border-gray-200'
                        } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all`}
                        placeholder="Your name"
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.phone ? 'border-red-400' : 'border-gray-200'
                        } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all`}
                        placeholder="Your phone number"
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.email ? 'border-red-400' : 'border-gray-200'
                      } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all`}
                      placeholder="your@email.com"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="product" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Product Requirement *
                    </label>
                    <select
                      id="product"
                      name="product"
                      value={formData.product}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.product ? 'border-red-400' : 'border-gray-200'
                      } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white`}
                    >
                      <option value="">Select a product</option>
                      <option value="LD Plastic Granules">LD Plastic Granules</option>
                      <option value="PU Chemicals">PU Chemicals</option>
                      <option value="Both">Both Products</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.product && <p className="text-red-500 text-xs mt-1">{errors.product}</p>}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.message ? 'border-red-400' : 'border-gray-200'
                      } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none`}
                      placeholder="Tell us about your requirements..."
                    />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <FaPaperPlane className="text-sm" />
                    Send Message
                  </button>
                </form>
              </ScrollReveal>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2">
              <ScrollReveal direction="right">
                <div className="bg-gradient-to-br from-dark to-secondary rounded-2xl p-8 text-white sticky top-28">
                  <h3 className="text-xl font-bold mb-6">Quick Connect</h3>

                  <div className="space-y-6 mb-8">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                        <FaMapMarkerAlt className="text-accent" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">Address</p>
                        <p className="text-white/60 text-sm">{process.env.NEXT_PUBLIC_ADDRESS}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                        <FaPhone className="text-accent" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">Phone</p>
                        <a href={`tel:${process.env.NEXT_PUBLIC_PHONE}`} className="text-white/60 text-sm hover:text-white transition-colors">
                          {process.env.NEXT_PUBLIC_PHONE_DISPLAY}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                        <FaEnvelope className="text-accent" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">Email</p>
                        <a
                          href={`mailto:${process.env.NEXT_PUBLIC_EMAIL}`}
                          className="text-white/60 text-sm hover:text-white transition-colors"
                        >
                          {process.env.NEXT_PUBLIC_EMAIL}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-6">
                    <p className="font-semibold text-sm mb-3">Chat on WhatsApp</p>
                    <a
                      href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP}?text=Hello! I am interested in your products.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-3 bg-[#25D366] rounded-xl font-semibold text-sm hover:bg-[#22c55e] transition-colors w-full justify-center"
                    >
                      <FaWhatsapp className="text-lg" />
                      Chat Now
                    </a>
                  </div>

                  <div className="border-t border-white/10 pt-6 mt-6">
                    <p className="font-semibold text-sm mb-2">Business Hours</p>
                    <p className="text-white/60 text-sm">{process.env.NEXT_PUBLIC_BUSINESS_HOURS}</p>
                    <p className="text-white/60 text-sm">{process.env.NEXT_PUBLIC_BUSINESS_CLOSED}</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

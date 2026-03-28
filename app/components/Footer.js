import Link from 'next/link';
import Image from 'next/image';
import {
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaInstagram,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowUp,
} from 'react-icons/fa';

const footerLinks = {
  company: [
    { name: 'About Us', href: '/about-us' },
    { name: 'Industries', href: '/industries' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact Us', href: '/contact-us' },
  ],
  products: [
    { name: 'LD Plastic Granules', href: '/products/ld-plastic-granules' },
    { name: 'PU Chemicals', href: '/products/pu-chemical' },
    { name: 'All Products', href: '/products' },
  ],
  industries: [
    { name: 'Electrical Panels', href: '/industries' },
    { name: 'Plastic Manufacturing', href: '/industries' },
    { name: 'Industrial Machinery', href: '/industries' },
    { name: 'Electrical Enclosures', href: '/industries' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 bg-white rounded-lg flex items-center justify-center overflow-hidden shadow-sm">
                <Image src="/images/logo.png" alt="Santosh Trading Logo" fill className="object-contain p-1" sizes="48px" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Santosh Trading</h3>
                <p className="text-xs text-gray-400">Company</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Trusted supplier of LD Plastic Granules and PU Chemicals since
              2013. Providing quality industrial raw materials from Ahmedabad,
              Gujarat.
            </p>
            <div className="flex gap-3">
              {[FaFacebookF, FaLinkedinIn, FaTwitter, FaInstagram].map(
                (Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-primary transition-colors duration-200"
                  >
                    <Icon className="text-sm" />
                  </a>
                )
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-base mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors duration-200 hover:pl-1"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-base mb-5">Our Products</h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors duration-200 hover:pl-1"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-base mb-5">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary mt-1 shrink-0" />
                <span className="text-gray-400 text-sm">
                  {process.env.NEXT_PUBLIC_ADDRESS}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FaPhone className="text-primary mt-1 shrink-0" />
                <a
                  href={`tel:${process.env.NEXT_PUBLIC_PHONE}`}
                  className="text-gray-400 text-sm hover:text-white transition-colors"
                >
                  {process.env.NEXT_PUBLIC_PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope className="text-primary mt-1 shrink-0" />
                <a
                  href={`mailto:${process.env.NEXT_PUBLIC_EMAIL}`}
                  className="text-gray-400 text-sm hover:text-white transition-colors"
                >
                  {process.env.NEXT_PUBLIC_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Santosh Trading Company. All rights
            reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

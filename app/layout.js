import './globals.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export const metadata = {
  title: {
    default: 'LD Plastic Granules & PU Chemical Supplier in Ahmedabad | Santosh Trading Company',
    template: '%s | Santosh Trading Company',
  },
  description:
    'Trusted supplier of LD Plastic Granules and PU Chemicals in Ahmedabad since 2013. Quality materials, competitive pricing, reliable supply.',
  keywords: [
    'LD Plastic Granules Supplier Ahmedabad',
    'PU Chemical Supplier Gujarat',
    'Polyurethane Chemical India',
    'Industrial Raw Material Supplier',
    'Plastic Granules India',
    'Gasketing Machine Chemicals',
    'Electrical Panel Board Materials',
  ],
  authors: [{ name: 'Santosh Trading Company' }],
  openGraph: {
    title: 'Santosh Trading Company - LD Plastic Granules & PU Chemicals',
    description:
      'Trusted supplier of LD Plastic Granules and PU Chemicals in Ahmedabad since 2013.',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://santoshtrading.com',
    siteName: 'Santosh Trading Company',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-white text-gray-900">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}

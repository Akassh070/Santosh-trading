import Link from 'next/link';
import Image from 'next/image';
import { FaCalendarAlt, FaUser, FaArrowRight, FaClock } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';

export const metadata = {
  title: 'Blog',
  description:
    'Read industry insights, product guides, and updates from Santosh Trading Company.',
};

const blogPosts = [
  {
    id: 1,
    title: 'Understanding LD Plastic Granules: A Complete Guide',
    excerpt:
      'Low Density Polyethylene (LDPE) granules are one of the most versatile plastics used in manufacturing. Learn about their properties, applications, and why they are preferred in the industry.',
    date: 'March 15, 2024',
    author: 'Santosh Trading',
    readTime: '5 min read',
    category: 'Product Guide',
    image: '/images/ld-plastic-granules.png',
  },
  {
    id: 2,
    title: 'PU Chemicals in Electrical Panel Gasketing',
    excerpt:
      'Polyurethane chemicals play a crucial role in electrical panel manufacturing. Discover how PU gasketing ensures protection and compliance with IP standards.',
    date: 'February 28, 2024',
    author: 'Santosh Trading',
    readTime: '4 min read',
    category: 'Industry Insights',
    image: '/images/pu-chemicals.png',
  },
  {
    id: 3,
    title: 'Choosing the Right Raw Materials for Your Manufacturing',
    excerpt:
      'Selecting the right raw materials is crucial for product quality and cost efficiency. Here are key factors to consider when sourcing industrial materials.',
    date: 'January 20, 2024',
    author: 'Santosh Trading',
    readTime: '6 min read',
    category: 'Tips & Advice',
    image: '/images/industries-electrical.png',
  },
  {
    id: 4,
    title: 'The Growing Demand for LDPE in Indian Manufacturing',
    excerpt:
      'India\'s manufacturing sector is experiencing rapid growth, driving increased demand for LDPE granules. Here\'s what manufacturers need to know.',
    date: 'December 10, 2023',
    author: 'Santosh Trading',
    readTime: '5 min read',
    category: 'Market Trends',
    image: '/images/hero-banner.png',
  },
  {
    id: 5,
    title: 'Best Practices for Storing PU Chemicals',
    excerpt:
      'Proper storage of polyurethane chemicals is essential for maintaining their properties. Follow these guidelines to ensure optimal shelf life and performance.',
    date: 'November 5, 2023',
    author: 'Santosh Trading',
    readTime: '3 min read',
    category: 'Product Guide',
    image: '/images/pu-chemicals.png',
  },
  {
    id: 6,
    title: 'Quality Control in Industrial Raw Material Supply',
    excerpt:
      'Quality assurance is at the heart of everything we do. Learn about our rigorous quality control processes and how they benefit your operations.',
    date: 'October 18, 2023',
    author: 'Santosh Trading',
    readTime: '4 min read',
    category: 'Company News',
    image: '/images/hero-banner.png',
  },
];

export default function BlogPage() {
  const featuredPost = blogPosts[0];
  const otherPosts = blogPosts.slice(1);

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-dark to-secondary overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-banner.png')] bg-cover bg-center opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-white/10 text-white/80 rounded-full text-sm font-medium mb-4">
              Our Blog
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Industry{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-400">
                Insights & Updates
              </span>
            </h1>
            <p className="text-lg text-white/70">
              Stay informed with the latest trends, product guides, and industry news.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid lg:grid-cols-2 gap-8 bg-gray-50 rounded-2xl overflow-hidden">
              <div className="relative h-64 lg:h-auto">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full w-fit mb-4">
                  {featuredPost.category}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  {featuredPost.title}
                </h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                  <span className="flex items-center gap-1">
                    <FaCalendarAlt className="text-xs" />
                    {featuredPost.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaClock className="text-xs" />
                    {featuredPost.readTime}
                  </span>
                </div>
                <span className="inline-flex items-center gap-2 text-primary font-semibold text-sm cursor-pointer hover:gap-3 transition-all">
                  Read Full Article
                  <FaArrowRight className="text-xs" />
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              subtitle="Latest Articles"
              title="More From Our Blog"
            />
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherPosts.map((post, i) => (
              <ScrollReveal key={post.id} delay={i * 100}>
                <article className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 card-hover group h-full flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold text-primary rounded-full">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                      <span className="flex items-center gap-1">
                        <FaCalendarAlt /> {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaClock /> {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-500 text-sm mb-4 leading-relaxed flex-1 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-2 text-primary font-semibold text-sm cursor-pointer hover:gap-3 transition-all mt-auto">
                      Read More
                      <FaArrowRight className="text-xs" />
                    </span>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <ScrollReveal>
            <SectionHeading
              subtitle="Stay Updated"
              title="Subscribe to Our Newsletter"
              description="Get the latest industry insights and product updates delivered to your inbox."
            />
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all shrink-0">
                Subscribe
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

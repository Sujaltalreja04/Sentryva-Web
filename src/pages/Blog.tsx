import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import AuroraWaves from '../components/AuroraWaves';
import { Helmet } from 'react-helmet-async';

export default function Blog() {
    const blogPosts = [
        {
            id: 1,
            title: 'How AI is Revolutionizing Infrastructure Monitoring',
            excerpt: 'Discover how deep learning and computer vision are transforming the way we maintain critical infrastructure, preventing disasters before they happen.',
            image: 'https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=800',
            category: 'Technology',
            author: 'Dr. Sarah Chen',
            authorImage: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
            date: 'January 3, 2026',
            dateISO: '2026-01-03',
            readTime: '8 min read',
            featured: true
        },
        {
            id: 2,
            title: 'Case Study: Reducing Road Maintenance Costs by 78%',
            excerpt: 'Learn how the City of San Diego transformed their infrastructure monitoring and achieved massive cost savings with Sentrya Technology AI.',
            image: 'https://images.pexels.com/photos/210182/pexels-photo-210182.jpeg?auto=compress&cs=tinysrgb&w=800',
            category: 'Case Study',
            author: 'Michael Rodriguez',
            authorImage: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
            date: 'December 28, 2025',
            dateISO: '2025-12-28',
            readTime: '6 min read',
            featured: true
        },
        {
            id: 3,
            title: 'The Future of Smart Cities: Predictive Infrastructure',
            excerpt: 'Exploring how predictive maintenance and AI-powered monitoring are shaping the cities of tomorrow.',
            image: 'https://images.pexels.com/photos/3876132/pexels-photo-3876132.jpeg?auto=compress&cs=tinysrgb&w=800',
            category: 'Industry Insights',
            author: 'Emily Watson',
            authorImage: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
            date: 'December 20, 2025',
            dateISO: '2025-12-20',
            readTime: '10 min read',
            featured: false
        },
        {
            id: 4,
            title: 'Bridge Safety: Early Detection Saves Lives',
            excerpt: 'A deep dive into how our CNN-based detection system identifies structural issues in bridges before they become critical.',
            image: 'https://images.pexels.com/photos/2166711/pexels-photo-2166711.jpeg?auto=compress&cs=tinysrgb&w=800',
            category: 'Safety',
            author: 'James Park',
            authorImage: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=200',
            date: 'December 15, 2025',
            dateISO: '2025-12-15',
            readTime: '7 min read',
            featured: false
        },
        {
            id: 5,
            title: 'Understanding CNN Models for Defect Detection',
            excerpt: 'A technical overview of the convolutional neural networks powering our infrastructure monitoring platform.',
            image: 'https://images.pexels.com/photos/3587620/pexels-photo-3587620.jpeg?auto=compress&cs=tinysrgb&w=800',
            category: 'Technology',
            author: 'Dr. Sarah Chen',
            authorImage: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
            date: 'December 10, 2025',
            dateISO: '2025-12-10',
            readTime: '12 min read',
            featured: false
        },
        {
            id: 6,
            title: 'ROI Calculator: Infrastructure Monitoring Investment',
            excerpt: 'Calculate the potential return on investment for implementing AI-powered infrastructure monitoring in your city.',
            image: 'https://images.pexels.com/photos/1438761/pexels-photo-1438761.jpeg?auto=compress&cs=tinysrgb&w=800',
            category: 'Business',
            author: 'Michael Rodriguez',
            authorImage: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
            date: 'December 5, 2025',
            dateISO: '2025-12-05',
            readTime: '5 min read',
            featured: false
        }
    ];

    const categories = ['All', 'Technology', 'Case Study', 'Industry Insights', 'Safety', 'Business'];

    // Generate Schema.org structured data for all blog posts
    const blogListSchema = {
        "@context": "https://schema.org",
        "@type": "Blog",
        "name": "Sentrya Technology Blog",
        "description": "Latest insights on AI infrastructure monitoring, case studies, and industry trends from Sentrya Technology",
        "url": "https://sentryva-technology.com/blog",
        "publisher": {
            "@type": "Organization",
            "name": "Sentrya Technology",
            "logo": {
                "@type": "ImageObject",
                "url": "https://sentryva-technology.com/logo.png"
            }
        },
        "blogPost": blogPosts.map(post => ({
            "@type": "BlogPosting",
            "headline": post.title,
            "description": post.excerpt,
            "image": post.image,
            "datePublished": post.dateISO,
            "dateModified": post.dateISO,
            "author": {
                "@type": "Person",
                "name": post.author,
                "image": post.authorImage
            },
            "publisher": {
                "@type": "Organization",
                "name": "Sentrya Technology",
                "logo": {
                    "@type": "ImageObject",
                    "url": "https://sentryva-technology.com/logo.png"
                }
            },
            "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": `https://sentryva-technology.com/blog/${post.id}`
            },
            "articleSection": post.category,
            "keywords": `Sentrya Technology, ${post.category}, AI infrastructure monitoring, ${post.title}`,
            "wordCount": parseInt(post.readTime) * 200, // Approximate
            "timeRequired": post.readTime
        }))
    };

    const fadeInUp = {
        initial: { opacity: 0, y: 60 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6 }
    };

    return (
        <div className="min-h-screen bg-white dark:bg-gray-900 relative">
            {/* SEO & Schema.org Structured Data */}
            <Helmet>
                <title>Sentrya Technology Blog - AI Infrastructure Monitoring Insights & Case Studies</title>
                <meta name="description" content="Latest insights on AI infrastructure monitoring from Sentrya Technology. Case studies, technical deep-dives, industry trends, and success stories. Learn how cities save millions with Sentrya Technology." />
                <meta name="keywords" content="Sentrya Technology blog, infrastructure AI blog, smart city insights, Sentrya Technology case studies, infrastructure monitoring articles, AI infrastructure news, Sentrya Technology insights" />
                <link rel="canonical" href="https://sentryva-technology.com/blog" />

                {/* Open Graph */}
                <meta property="og:title" content="Sentrya Technology Blog - AI Infrastructure Insights" />
                <meta property="og:description" content="Latest insights, case studies, and trends in AI-powered infrastructure monitoring" />
                <meta property="og:url" content="https://sentryva-technology.com/blog" />
                <meta property="og:type" content="website" />

                {/* Schema.org Structured Data */}
                <script type="application/ld+json">
                    {JSON.stringify(blogListSchema)}
                </script>
            </Helmet>
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-cyan-50 to-green-50 dark:from-gray-800 dark:to-gray-900 py-20 border-b-4 border-cyan-400">
                <div className="max-w-6xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center"
                    >
                        <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 dark:text-white">
                            Insights & Resources
                        </h1>
                        <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                            Stay updated with the latest trends, case studies, and insights in AI-powered infrastructure monitoring
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Category Filter */}
            <section className="bg-white dark:bg-gray-900 py-8 border-b-2 border-gray-200 dark:border-gray-700 sticky top-20 z-40">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="flex flex-wrap gap-3 justify-center">
                        {categories.map((category, idx) => (
                            <button
                                key={idx}
                                className={`px-6 py-2 rounded-full font-semibold transition-all ${idx === 0
                                    ? 'bg-cyan-600 text-white shadow-lg'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-cyan-100 dark:hover:bg-gray-700'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Posts */}
            <section className="py-20 bg-gray-50 dark:bg-gray-800">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-3xl font-bold mb-12 dark:text-white">Featured Articles</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        {blogPosts.filter(post => post.featured).map((post, idx) => (
                            <motion.article
                                key={post.id}
                                {...fadeInUp}
                                transition={{ delay: idx * 0.1 }}
                                className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                            >
                                <div className="relative h-64 overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-cyan-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                                            {post.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-8">
                                    <h3 className="text-2xl font-bold mb-3 group-hover:text-cyan-600 transition-colors dark:text-white dark:group-hover:text-cyan-400">
                                        {post.title}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                                        {post.excerpt}
                                    </p>
                                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-500 mb-4">
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-1">
                                                <User className="w-4 h-4" />
                                                <span>{post.author}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Calendar className="w-4 h-4" />
                                                <span>{post.date}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Clock className="w-4 h-4" />
                                            <span>{post.readTime}</span>
                                        </div>
                                    </div>
                                    <Link
                                        to={`/blog/${post.id}`}
                                        className="inline-flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-semibold hover:gap-3 transition-all"
                                    >
                                        Read More
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* All Posts */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-3xl font-bold mb-12 dark:text-white">Latest Articles</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {blogPosts.filter(post => !post.featured).map((post, idx) => (
                            <motion.article
                                key={post.id}
                                {...fadeInUp}
                                transition={{ delay: idx * 0.1 }}
                                className="group bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                            >
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-3 left-3">
                                        <span className="bg-white/90 backdrop-blur text-gray-900 px-3 py-1 rounded-full text-xs font-semibold">
                                            {post.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-lg font-bold mb-2 group-hover:text-cyan-600 transition-colors dark:text-white dark:group-hover:text-cyan-400">
                                        {post.title}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                                        {post.excerpt}
                                    </p>
                                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-500">
                                        <span>{post.date}</span>
                                        <span>{post.readTime}</span>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter CTA */}
            <section className="bg-gradient-to-br from-cyan-600 to-green-600 py-20">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <motion.div {...fadeInUp}>
                        <h2 className="text-4xl font-serif font-bold text-white mb-6">
                            Stay Updated
                        </h2>
                        <p className="text-xl text-cyan-50 mb-8">
                            Subscribe to our newsletter for the latest insights, case studies, and product updates
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-6 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
                            />
                            <button className="bg-white text-cyan-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors">
                                Subscribe
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>
            <AuroraWaves />
        </div>
    );
}



import { Helmet } from 'react-helmet-async';

interface SEOProps {
    title?: string;
    description?: string;
    keywords?: string;
    image?: string;
    url?: string;
    type?: string;
    author?: string;
    publishedTime?: string;
    modifiedTime?: string;
}

export default function SEO({
    title = 'Sentrya Technology - AI-Powered Infrastructure Monitoring & Defect Detection',
    description = 'Sentrya Technology uses advanced AI and computer vision to monitor roads, bridges, and critical infrastructure. Detect defects early, reduce maintenance costs by 78%, and prevent disasters. Trusted by 100+ cities worldwide.',
    keywords = 'Sentrya Technology, AI infrastructure monitoring, defect detection, road monitoring, bridge inspection, CNN model, computer vision, predictive maintenance, smart city, infrastructure AI, automated inspection, deep learning infrastructure, Sentrya Technology AI, infrastructure condition monitoring',
    image = 'https://sentryva-technology.com/og-image.jpg',
    url = 'https://sentryva-technology.com',
    type = 'website',
    author = 'Sentrya Technology Team',
    publishedTime,
    modifiedTime
}: SEOProps) {
    const siteName = 'Sentrya Technology';
    const twitterHandle = '@SentryaTech';

    return (
        <Helmet>
            {/* Primary Meta Tags */}
            <title>{title}</title>
            <meta name="title" content={title} />
            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />
            <meta name="author" content={author} />
            <link rel="canonical" href={url} />

            {/* Sentrya Technology Branding */}
            <meta name="application-name" content="Sentrya Technology" />
            <meta name="apple-mobile-web-app-title" content="Sentrya Technology" />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content={type} />
            <meta property="og:url" content={url} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:site_name" content={siteName} />
            <meta property="og:locale" content="en_US" />
            {publishedTime && <meta property="article:published_time" content={publishedTime} />}
            {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
            <meta property="article:author" content={author} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={url} />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />
            <meta name="twitter:creator" content={twitterHandle} />
            <meta name="twitter:site" content={twitterHandle} />

            {/* Additional SEO */}
            <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
            <meta name="googlebot" content="index, follow" />
            <meta name="bingbot" content="index, follow" />
            <meta name="language" content="English" />
            <meta name="revisit-after" content="7 days" />
            <meta name="rating" content="General" />
            <meta name="distribution" content="global" />

            {/* Mobile Optimization */}
            <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
            <meta name="theme-color" content="#06B6D4" />
            <meta name="mobile-web-app-capable" content="yes" />
            <meta name="apple-mobile-web-app-capable" content="yes" />
            <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

            {/* Geo Tags */}
            <meta name="geo.region" content="US" />
            <meta name="geo.placename" content="United States" />

            {/* Brand Protection */}
            <meta name="copyright" content="© 2026 Sentrya Technology. All rights reserved." />
            <meta name="trademark" content="Sentrya Technology™" />

            {/* Performance */}
            <meta httpEquiv="x-dns-prefetch-control" content="on" />
            <link rel="dns-prefetch" href="//fonts.googleapis.com" />
            <link rel="dns-prefetch" href="//www.google-analytics.com" />
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        </Helmet>
    );
}

// Pre-configured SEO for different pages
export const HomePageSEO = () => (
    <SEO
        title="Sentrya Technology - AI Infrastructure Monitoring | Detect Defects Before They Become Disasters"
        description="Sentrya Technology revolutionizes infrastructure monitoring with AI-powered defect detection. Monitor roads, bridges, and critical infrastructure 24/7. Reduce maintenance costs by 78%. Trusted by 100+ cities worldwide. Try our free demo today!"
        keywords="Sentrya Technology, Sentrya Technology AI, infrastructure monitoring, AI defect detection, road monitoring AI, bridge inspection, predictive maintenance, smart city infrastructure, automated infrastructure inspection, Sentrya Technology platform, infrastructure AI solution"
        url="https://sentryva-technology.com"
    />
);

export const DemoPageSEO = () => (
    <SEO
        title="Sentrya Technology AI Demo - Try Infrastructure Defect Detection Free | Sentrya Technology"
        description="Experience Sentrya Technology AI-powered infrastructure detection. Upload images of roads, bridges, or infrastructure and see real-time defect analysis. Free demo with instant results. No signup required."
        keywords="Sentrya Technology demo, AI demo, infrastructure detection demo, free AI analysis, Sentrya Technology trial, test infrastructure AI, Sentrya Technology free demo"
        url="https://sentryva-technology.com/demo"
        type="website"
    />
);

export const PricingPageSEO = () => (
    <SEO
        title="Sentrya Technology Pricing - Affordable AI Infrastructure Monitoring Plans | Sentrya Technology"
        description="Sentrya Technology pricing plans for every organization. From small cities to large enterprises. Flexible pricing, powerful AI. Start free, scale as you grow. See ROI in weeks, not months."
        keywords="Sentrya Technology pricing, infrastructure monitoring cost, AI monitoring pricing, Sentrya Technology plans, infrastructure AI cost, Sentrya Technology subscription"
        url="https://sentryva-technology.com/pricing"
    />
);

export const BlogPageSEO = () => (
    <SEO
        title="Sentrya Technology Blog - Infrastructure AI Insights & Case Studies | Sentrya Technology"
        description="Latest insights on AI infrastructure monitoring from Sentrya Technology. Case studies, technical deep-dives, industry trends, and success stories. Learn how cities save millions with Sentrya Technology."
        keywords="Sentrya Technology blog, infrastructure AI blog, smart city insights, Sentrya Technology case studies, infrastructure monitoring articles, Sentrya Technology news"
        url="https://sentryva-technology.com/blog"
        type="website"
    />
);

export const AboutPageSEO = () => (
    <SEO
        title="About Sentrya Technology - Leading AI Infrastructure Monitoring Company | Sentrya Technology"
        description="Sentrya Technology is pioneering AI-powered infrastructure monitoring. Our mission: prevent disasters, save lives, and build smarter cities. Meet our team of AI experts and infrastructure specialists."
        keywords="About Sentrya Technology, Sentrya Technology company, infrastructure AI company, Sentrya Technology team, Sentrya Technology mission, who is Sentrya Technology"
        url="https://sentryva-technology.com/about"
    />
);

export const ContactPageSEO = () => (
    <SEO
        title="Contact Sentrya Technology - Get Started with AI Infrastructure Monitoring | Sentrya Technology"
        description="Contact Sentrya Technology for a personalized demo, pricing information, or partnership opportunities. Our team responds within 24 hours. Start monitoring your infrastructure today."
        keywords="Contact Sentrya Technology, Sentrya Technology support, Sentrya Technology demo request, Sentrya Technology sales, get Sentrya Technology, Sentrya Technology contact"
        url="https://sentryva-technology.com/contact"
    />
);

export const SolutionsPageSEO = () => (
    <SEO
        title="Sentrya Technology Solutions - AI Monitoring for Every Infrastructure Type | Sentrya Technology"
        description="Sentrya Technology AI solutions for roads, bridges, airports, railways, utilities, and smart cities. Industry-specific monitoring tailored to your needs. Proven results across 6 sectors."
        keywords="Sentrya Technology solutions, infrastructure solutions, road monitoring, bridge monitoring, airport infrastructure, railway monitoring, utility monitoring, smart city solutions, Sentrya Technology industries"
        url="https://sentryva-technology.com/solutions"
    />
);

export const DashboardPageSEO = () => (
    <SEO
        title="Sentrya Technology Dashboard - Real-Time Infrastructure Analytics | Sentrya Technology"
        description="Access your Sentrya Technology dashboard for real-time infrastructure monitoring, defect alerts, analytics, and reports. Monitor all your assets from one powerful platform."
        keywords="Sentrya Technology dashboard, infrastructure dashboard, monitoring platform, Sentrya Technology analytics, infrastructure reports, Sentrya Technology platform"
        url="https://sentryva-technology.com/dashboard"
    />
);


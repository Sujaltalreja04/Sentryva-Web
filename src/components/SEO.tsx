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
    title = 'Sentryx - AI-Powered Infrastructure Monitoring & Defect Detection',
    description = 'Sentryx uses advanced AI and computer vision to monitor roads, bridges, and critical infrastructure. Detect defects early, reduce maintenance costs by 78%, and prevent disasters. Trusted by 100+ cities worldwide.',
    keywords = 'Sentryx, AI infrastructure monitoring, defect detection, road monitoring, bridge inspection, CNN model, computer vision, predictive maintenance, smart city, infrastructure AI, automated inspection, deep learning infrastructure, Sentryx AI, infrastructure condition monitoring',
    image = 'https://sentryx.com/og-image.jpg',
    url = 'https://sentryx.com',
    type = 'website',
    author = 'Sentryx Team',
    publishedTime,
    modifiedTime
}: SEOProps) {
    const siteName = 'Sentryx';
    const twitterHandle = '@Sentryx';

    return (
        <Helmet>
            {/* Primary Meta Tags */}
            <title>{title}</title>
            <meta name="title" content={title} />
            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />
            <meta name="author" content={author} />
            <link rel="canonical" href={url} />

            {/* Sentryx Branding */}
            <meta name="application-name" content="Sentryx" />
            <meta name="apple-mobile-web-app-title" content="Sentryx" />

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
            <meta name="copyright" content="© 2026 Sentryx. All rights reserved." />
            <meta name="trademark" content="Sentryx™" />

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
        title="Sentryx - AI Infrastructure Monitoring | Detect Defects Before They Become Disasters"
        description="Sentryx revolutionizes infrastructure monitoring with AI-powered defect detection. Monitor roads, bridges, and critical infrastructure 24/7. Reduce maintenance costs by 78%. Trusted by 100+ cities worldwide. Try our free demo today!"
        keywords="Sentryx, Sentryx AI, infrastructure monitoring, AI defect detection, road monitoring AI, bridge inspection, predictive maintenance, smart city infrastructure, automated infrastructure inspection, Sentryx platform, infrastructure AI solution"
        url="https://sentryx.com"
    />
);

export const DemoPageSEO = () => (
    <SEO
        title="Sentryx AI Demo - Try Infrastructure Defect Detection Free | Sentryx"
        description="Experience Sentryx AI-powered infrastructure detection. Upload images of roads, bridges, or infrastructure and see real-time defect analysis. Free demo with instant results. No signup required."
        keywords="Sentryx demo, AI demo, infrastructure detection demo, free AI analysis, Sentryx trial, test infrastructure AI, Sentryx free demo"
        url="https://sentryx.com/demo"
        type="website"
    />
);

export const PricingPageSEO = () => (
    <SEO
        title="Sentryx Pricing - Affordable AI Infrastructure Monitoring Plans | Sentryx"
        description="Sentryx pricing plans for every organization. From small cities to large enterprises. Flexible pricing, powerful AI. Start free, scale as you grow. See ROI in weeks, not months."
        keywords="Sentryx pricing, infrastructure monitoring cost, AI monitoring pricing, Sentryx plans, infrastructure AI cost, Sentryx subscription"
        url="https://sentryx.com/pricing"
    />
);

export const BlogPageSEO = () => (
    <SEO
        title="Sentryx Blog - Infrastructure AI Insights & Case Studies | Sentryx"
        description="Latest insights on AI infrastructure monitoring from Sentryx. Case studies, technical deep-dives, industry trends, and success stories. Learn how cities save millions with Sentryx."
        keywords="Sentryx blog, infrastructure AI blog, smart city insights, Sentryx case studies, infrastructure monitoring articles, Sentryx news"
        url="https://sentryx.com/blog"
        type="website"
    />
);

export const AboutPageSEO = () => (
    <SEO
        title="About Sentryx - Leading AI Infrastructure Monitoring Company | Sentryx"
        description="Sentryx is pioneering AI-powered infrastructure monitoring. Our mission: prevent disasters, save lives, and build smarter cities. Meet our team of AI experts and infrastructure specialists."
        keywords="About Sentryx, Sentryx company, infrastructure AI company, Sentryx team, Sentryx mission, who is Sentryx"
        url="https://sentryx.com/about"
    />
);

export const ContactPageSEO = () => (
    <SEO
        title="Contact Sentryx - Get Started with AI Infrastructure Monitoring | Sentryx"
        description="Contact Sentryx for a personalized demo, pricing information, or partnership opportunities. Our team responds within 24 hours. Start monitoring your infrastructure today."
        keywords="Contact Sentryx, Sentryx support, Sentryx demo request, Sentryx sales, get Sentryx, Sentryx contact"
        url="https://sentryx.com/contact"
    />
);

export const SolutionsPageSEO = () => (
    <SEO
        title="Sentryx Solutions - AI Monitoring for Every Infrastructure Type | Sentryx"
        description="Sentryx AI solutions for roads, bridges, airports, railways, utilities, and smart cities. Industry-specific monitoring tailored to your needs. Proven results across 6 sectors."
        keywords="Sentryx solutions, infrastructure solutions, road monitoring, bridge monitoring, airport infrastructure, railway monitoring, utility monitoring, smart city solutions, Sentryx industries"
        url="https://sentryx.com/solutions"
    />
);

export const DashboardPageSEO = () => (
    <SEO
        title="Sentryx Dashboard - Real-Time Infrastructure Analytics | Sentryx"
        description="Access your Sentryx dashboard for real-time infrastructure monitoring, defect alerts, analytics, and reports. Monitor all your assets from one powerful platform."
        keywords="Sentryx dashboard, infrastructure dashboard, monitoring platform, Sentryx analytics, infrastructure reports, Sentryx platform"
        url="https://sentryx.com/dashboard"
    />
);

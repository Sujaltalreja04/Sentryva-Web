import Hero from '../components/Hero';
import Features from '../components/Features';
import BigPicture from '../components/BigPicture';
import Comparison from '../components/Comparison';
import Stats from '../components/Stats';
import CTASection from '../components/CTASection';
import Testimonials from '../components/Testimonials';
import AuroraWaves from '../components/AuroraWaves';

export default function Home() {
    return (
        <div className="relative">
            <Hero />
            <Features />
            <BigPicture />
            <Stats />
            <Comparison />
            <Testimonials />
            <CTASection />
            <AuroraWaves />
        </div>
    );
}


import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CTASection() {
    return (
        <section className="bg-gradient-to-br from-cyan-600 to-green-600 text-white py-20 border-b-4 border-cyan-700">
            <div className="max-w-6xl mx-auto px-6 text-center">
                <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                    Ready to Prevent the Next Infrastructure Failure?
                </h2>
                <p className="text-xl text-cyan-50 mb-8 max-w-3xl mx-auto leading-relaxed">
                    Join over 100 cities worldwide using Sentrya Technology to monitor critical infrastructure
                    and prevent disasters before they happen.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link
                        to="/contact"
                        className="bg-white text-cyan-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl"
                    >
                        Schedule a Demo
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                    <Link
                        to="/solutions"
                        className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-cyan-600 transition-all duration-300"
                    >
                        Explore Solutions
                    </Link>
                </div>
                <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-cyan-50">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                        <span>No credit card required</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                        <span>Free 30-day trial</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                        <span>Cancel anytime</span>
                    </div>
                </div>
            </div>
        </section>
    );
}


import { Shield, Zap, BarChart3, Bell, Cloud, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Solutions() {
    const solutions = [
        {
            icon: <Shield className="w-12 h-12" />,
            title: 'Road & Highway Monitoring',
            description: 'Automated detection of potholes, cracks, and surface degradation on roads and highways.',
            features: ['Real-time pothole detection', 'Crack severity analysis', 'Automated reporting', 'Maintenance prioritization'],
            image: 'https://images.pexels.com/photos/210182/pexels-photo-210182.jpeg?auto=compress&cs=tinysrgb&w=800',
            color: 'cyan'
        },
        {
            icon: <Zap className="w-12 h-12" />,
            title: 'Bridge Structural Health',
            description: 'Continuous monitoring of bridge integrity with predictive maintenance alerts.',
            features: ['Structural crack detection', 'Load stress analysis', 'Corrosion monitoring', 'Safety scoring'],
            image: 'https://images.pexels.com/photos/2166711/pexels-photo-2166711.jpeg?auto=compress&cs=tinysrgb&w=800',
            color: 'green'
        },
        {
            icon: <BarChart3 className="w-12 h-12" />,
            title: 'Building Infrastructure',
            description: 'Monitor building facades, parking structures, and commercial properties.',
            features: ['Facade damage detection', 'Concrete spalling alerts', 'Water damage identification', 'Compliance reporting'],
            image: 'https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=800',
            color: 'blue'
        },
        {
            icon: <Bell className="w-12 h-12" />,
            title: 'Railway & Transit',
            description: 'Track condition monitoring and rail infrastructure assessment.',
            features: ['Track defect detection', 'Platform safety monitoring', 'Tunnel inspection', 'Predictive maintenance'],
            image: 'https://images.pexels.com/photos/3876132/pexels-photo-3876132.jpeg?auto=compress&cs=tinysrgb&w=800',
            color: 'purple'
        },
        {
            icon: <Cloud className="w-12 h-12" />,
            title: 'Airport Infrastructure',
            description: 'Runway and taxiway monitoring for aviation safety.',
            features: ['Runway crack detection', 'FOD identification', 'Pavement condition scoring', '24/7 monitoring'],
            image: 'https://images.pexels.com/photos/1438761/pexels-photo-1438761.jpeg?auto=compress&cs=tinysrgb&w=800',
            color: 'orange'
        },
        {
            icon: <Lock className="w-12 h-12" />,
            title: 'Dam & Water Infrastructure',
            description: 'Critical infrastructure monitoring for water management systems.',
            features: ['Structural integrity checks', 'Seepage detection', 'Erosion monitoring', 'Emergency alerts'],
            image: 'https://images.pexels.com/photos/3587620/pexels-photo-3587620.jpeg?auto=compress&cs=tinysrgb&w=800',
            color: 'teal'
        }
    ];

    const benefits = [
        { stat: '78%', label: 'Reduction in inspection costs' },
        { stat: '95%', label: 'Detection accuracy rate' },
        { stat: '24/7', label: 'Continuous monitoring' },
        { stat: '60%', label: 'Faster response time' }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-cyan-600 to-green-600 text-white py-20 border-b-4 border-cyan-700">
                <div className="max-w-6xl mx-auto px-6">
                    <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
                        AI-Powered Solutions for<br />Every Infrastructure Need
                    </h1>
                    <p className="text-xl text-cyan-50 max-w-3xl leading-relaxed mb-8">
                        From roads to bridges, buildings to airports—our comprehensive suite of AI monitoring
                        solutions keeps your infrastructure safe, efficient, and future-ready.
                    </p>
                    <Link
                        to="/contact"
                        className="inline-block bg-white text-cyan-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors"
                    >
                        Schedule a Demo
                    </Link>
                </div>
            </section>

            {/* Benefits Bar */}
            <section className="bg-gray-900 text-white py-12 border-b-4 border-cyan-400">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {benefits.map((benefit, idx) => (
                            <div key={idx} className="text-center">
                                <div className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">{benefit.stat}</div>
                                <div className="text-sm text-gray-300">{benefit.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Solutions Grid */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-serif font-bold mb-4">Comprehensive Infrastructure Solutions</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Industry-specific AI solutions designed to meet the unique challenges of different infrastructure types
                        </p>
                    </div>

                    <div className="space-y-20">
                        {solutions.map((solution, idx) => (
                            <div
                                key={idx}
                                className={`grid md:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                            >
                                <div className={idx % 2 === 1 ? 'md:order-2' : ''}>
                                    <div className={`inline-flex items-center justify-center w-20 h-20 bg-${solution.color}-100 rounded-2xl text-${solution.color}-600 mb-6`}>
                                        {solution.icon}
                                    </div>
                                    <h3 className="text-3xl font-bold mb-4">{solution.title}</h3>
                                    <p className="text-gray-700 text-lg mb-6 leading-relaxed">{solution.description}</p>

                                    <div className="space-y-3 mb-8">
                                        {solution.features.map((feature, fIdx) => (
                                            <div key={fIdx} className="flex items-start">
                                                <div className={`w-2 h-2 bg-${solution.color}-500 rounded-full mt-2 mr-3`}></div>
                                                <span className="text-gray-700">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <Link
                                        to="/contact"
                                        className={`inline-block bg-${solution.color}-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-${solution.color}-700 transition-colors`}
                                    >
                                        Learn More
                                    </Link>
                                </div>

                                <div className={idx % 2 === 1 ? 'md:order-1' : ''}>
                                    <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                                        <img
                                            src={solution.image}
                                            alt={solution.title}
                                            className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-4xl font-serif font-bold mb-6">
                        Ready to Transform Your Infrastructure Monitoring?
                    </h2>
                    <p className="text-xl text-gray-300 mb-8">
                        Join 100+ cities and organizations already using Sentrya Technology to prevent infrastructure failures.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/contact"
                            className="bg-cyan-500 text-white px-8 py-4 rounded-lg font-bold hover:bg-cyan-600 transition-colors"
                        >
                            Get Started Today
                        </Link>
                        <Link
                            to="/pricing"
                            className="bg-white text-gray-900 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors"
                        >
                            View Pricing
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}


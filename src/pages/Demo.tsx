import { motion } from 'framer-motion';
import { Zap, CheckCircle, AlertTriangle, Brain, Eye, Shield, TrendingUp, Clock, Target, ExternalLink } from 'lucide-react';

export default function Demo() {
    const features = [
        {
            icon: <Brain className="w-8 h-8" />,
            title: 'Advanced AI Detection',
            description: 'Powered by state-of-the-art CNN models trained on millions of infrastructure images for precise defect detection.'
        },
        {
            icon: <Eye className="w-8 h-8" />,
            title: 'Real-Time Monitoring',
            description: 'Continuous 24/7 monitoring with instant alerts when critical defects are detected in your infrastructure.'
        },
        {
            icon: <Shield className="w-8 h-8" />,
            title: 'Predictive Maintenance',
            description: 'AI-powered predictions help you schedule maintenance before minor issues become major disasters.'
        },
        {
            icon: <TrendingUp className="w-8 h-8" />,
            title: '96.2% Accuracy',
            description: 'Industry-leading accuracy in detecting cracks, potholes, structural damage, and surface defects.'
        },
        {
            icon: <Clock className="w-8 h-8" />,
            title: 'Instant Analysis',
            description: 'Get comprehensive defect reports in seconds, not days. Reduce inspection time by 78%.'
        },
        {
            icon: <Target className="w-8 h-8" />,
            title: 'Multi-Infrastructure Support',
            description: 'Monitor roads, bridges, tunnels, buildings, and construction sites with a single platform.'
        }
    ];

    const capabilities = [
        {
            category: 'Road Infrastructure',
            items: ['Pothole Detection', 'Crack Analysis', 'Surface Degradation', 'Lane Marking Assessment']
        },
        {
            category: 'Bridge Monitoring',
            items: ['Structural Cracks', 'Concrete Spalling', 'Corrosion Detection', 'Joint Deterioration']
        },
        {
            category: 'Construction Sites',
            items: ['Quality Control', 'Safety Compliance', 'Material Defects', 'Progress Tracking']
        },
        {
            category: 'Building Inspection',
            items: ['Facade Damage', 'Foundation Issues', 'Water Damage', 'Structural Integrity']
        }
    ];

    const stats = [
        { value: '96.2%', label: 'Detection Accuracy', color: 'text-green-600' },
        { value: '2-5 min', label: 'Analysis Time', color: 'text-cyan-600' },
        { value: '78%', label: 'Cost Reduction', color: 'text-purple-600' },
        { value: '24/7', label: 'Monitoring', color: 'text-orange-600' }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-cyan-50">
            {/* Hero Section */}
            <section className="py-20 border-b-4 border-cyan-400">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-100 to-green-100 text-cyan-700 px-6 py-3 rounded-full text-sm font-bold mb-6 shadow-lg">
                            <Zap className="w-5 h-5" />
                            <span>Powered by Advanced AI & Computer Vision</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 bg-gradient-to-r from-cyan-600 to-green-600 bg-clip-text text-transparent">
                            InfraSentinel
                        </h1>
                        <p className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                            AI-Powered Infrastructure & Construction Monitoring
                        </p>
                        <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-8">
                            Our cutting-edge AI prototype revolutionizes how you monitor and maintain critical infrastructure.
                            Detect defects before they become disasters, reduce costs by 78%, and ensure public safety with
                            real-time AI-powered analysis.
                        </p>

                        {/* CTA Button */}
                        <motion.a
                            href="https://sentryva-technologies-infrasentinel-xp6pzqnbgd84ya7gkxh9cl.streamlit.app"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-600 to-green-600 text-white px-10 py-5 rounded-xl font-bold text-lg hover:from-cyan-700 hover:to-green-700 transition-all shadow-2xl hover:shadow-cyan-500/50"
                        >
                            <Zap className="w-6 h-6" />
                            Try InfraSentinel Now
                            <ExternalLink className="w-5 h-5" />
                        </motion.a>

                        <p className="text-sm text-gray-600 mt-4">
                            ✨ Free to use • No signup required • Instant results
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-gradient-to-r from-cyan-600 to-green-600">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="text-center text-white"
                            >
                                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                                <div className="text-sm md:text-base opacity-90">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What is InfraSentinel */}
            <section className="py-20 border-b-4 border-cyan-400">
                <div className="max-w-6xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                            What is InfraSentinel?
                        </h2>
                        <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
                            InfraSentinel is our flagship AI prototype designed specifically for infrastructure and construction
                            monitoring. Using advanced computer vision and deep learning CNN models, it automatically detects
                            structural defects, safety hazards, and quality issues in real-time—transforming how cities and
                            organizations maintain their critical assets.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <div className="bg-white rounded-2xl p-8 shadow-xl border-l-4 border-cyan-500">
                                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                                    <Brain className="w-8 h-8 text-cyan-600" />
                                    Intelligent Detection
                                </h3>
                                <p className="text-gray-700 leading-relaxed">
                                    Our AI model is trained on millions of infrastructure images, enabling it to identify
                                    even the smallest defects—cracks as thin as 0.5mm—that human inspectors often miss.
                                    The system learns continuously, improving accuracy with every analysis.
                                </p>
                            </div>

                            <div className="bg-white rounded-2xl p-8 shadow-xl border-l-4 border-green-500">
                                <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                                    <Shield className="w-8 h-8 text-green-600" />
                                    Prevent Disasters
                                </h3>
                                <p className="text-gray-700 leading-relaxed">
                                    By detecting defects early, InfraSentinel helps prevent catastrophic failures.
                                    Our predictive analytics identify patterns and trends, allowing you to schedule
                                    maintenance before minor issues escalate into major disasters.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-gradient-to-br from-cyan-500 to-green-500 rounded-2xl p-8 text-white shadow-2xl"
                        >
                            <h3 className="text-2xl font-bold mb-6">Key Benefits</h3>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                                    <span><strong>78% Cost Reduction:</strong> Eliminate expensive emergency repairs through early detection</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                                    <span><strong>Real-Time Alerts:</strong> Get instant notifications when critical defects are detected</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                                    <span><strong>Comprehensive Reports:</strong> Detailed analysis with severity ratings and recommendations</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                                    <span><strong>Scalable Solution:</strong> Monitor thousands of assets simultaneously with ease</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                                    <span><strong>Easy Integration:</strong> Works with existing cameras and monitoring systems</span>
                                </li>
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 bg-white border-b-4 border-cyan-400">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-4xl font-serif font-bold text-center mb-4">
                        Powerful AI Features
                    </h2>
                    <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
                        InfraSentinel combines cutting-edge technology with practical functionality to deliver
                        unmatched infrastructure monitoring capabilities.
                    </p>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-gradient-to-br from-gray-50 to-cyan-50 p-8 rounded-xl border-2 border-gray-200 hover:border-cyan-500 hover:shadow-xl transition-all duration-300 group"
                            >
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500 to-green-500 rounded-xl text-white mb-4 group-hover:scale-110 transition-transform">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Detection Capabilities */}
            <section className="py-20 bg-gradient-to-br from-gray-50 to-cyan-50 border-b-4 border-cyan-400">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-4xl font-serif font-bold text-center mb-4">
                        Detection Capabilities
                    </h2>
                    <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
                        InfraSentinel can detect a wide range of defects across multiple infrastructure types
                    </p>

                    <div className="grid md:grid-cols-2 gap-8">
                        {capabilities.map((capability, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white rounded-2xl p-8 shadow-xl"
                            >
                                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                    <AlertTriangle className="w-7 h-7 text-cyan-600" />
                                    {capability.category}
                                </h3>
                                <ul className="space-y-3">
                                    {capability.items.map((item, itemIdx) => (
                                        <li key={itemIdx} className="flex items-center gap-3">
                                            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                                            <span className="text-gray-700">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 bg-white border-b-4 border-cyan-400">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-4xl font-serif font-bold text-center mb-12">
                        How InfraSentinel Works
                    </h2>

                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            { step: '1', title: 'Upload Image', desc: 'Upload photos of your infrastructure or connect live camera feeds' },
                            { step: '2', title: 'AI Analysis', desc: 'Our CNN model analyzes the image using advanced computer vision' },
                            { step: '3', title: 'Defect Detection', desc: 'AI identifies and classifies defects with precise location data' },
                            { step: '4', title: 'Get Report', desc: 'Receive detailed reports with severity ratings and recommendations' }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.15 }}
                                className="text-center"
                            >
                                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-green-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-lg">
                                    {item.step}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                <p className="text-gray-600">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-20 bg-gradient-to-br from-cyan-600 to-green-600 text-white">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                            Ready to Transform Your Infrastructure Monitoring?
                        </h2>
                        <p className="text-xl mb-8 opacity-90">
                            Experience the power of InfraSentinel AI. Upload your infrastructure images and get
                            instant, accurate defect detection—completely free.
                        </p>

                        <motion.a
                            href="https://sentryva-technologies-infrasentinel-xp6pzqnbgd84ya7gkxh9cl.streamlit.app"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-flex items-center gap-3 bg-white text-cyan-600 px-12 py-6 rounded-xl font-bold text-xl hover:bg-gray-100 transition-all shadow-2xl"
                        >
                            <Zap className="w-7 h-7" />
                            Launch InfraSentinel
                            <ExternalLink className="w-6 h-6" />
                        </motion.a>

                        <div className="mt-8 flex items-center justify-center gap-8 text-sm">
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5" />
                                <span>No Installation Required</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5" />
                                <span>Instant Results</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5" />
                                <span>100% Free</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}

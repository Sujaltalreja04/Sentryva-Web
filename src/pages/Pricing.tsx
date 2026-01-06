import { Check, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Pricing() {
    const plans = [
        {
            name: 'Starter',
            price: '2,499',
            period: 'per month',
            description: 'Perfect for small municipalities and pilot programs',
            features: [
                'Up to 50 km of road monitoring',
                'Weekly automated inspections',
                'Basic damage detection',
                'Email alerts',
                'Monthly reports',
                'Email support',
                'API access'
            ],
            notIncluded: [
                'Real-time monitoring',
                'Predictive analytics',
                'Custom integrations',
                'Dedicated account manager'
            ],
            color: 'gray',
            popular: false
        },
        {
            name: 'Professional',
            price: '7,999',
            period: 'per month',
            description: 'Ideal for cities and infrastructure managers',
            features: [
                'Up to 200 km of infrastructure',
                'Daily automated inspections',
                'Advanced AI detection',
                'Real-time alerts',
                'Weekly detailed reports',
                'Priority support',
                'Full API access',
                'Custom dashboards',
                'Predictive maintenance',
                'Mobile app access'
            ],
            notIncluded: [
                'Dedicated account manager',
                'Custom AI training',
                'White-label solution'
            ],
            color: 'cyan',
            popular: true
        },
        {
            name: 'Enterprise',
            price: 'Custom',
            period: 'contact us',
            description: 'For large-scale deployments and custom needs',
            features: [
                'Unlimited infrastructure coverage',
                'Real-time 24/7 monitoring',
                'Custom AI model training',
                'Instant critical alerts',
                'Daily comprehensive reports',
                'Dedicated account manager',
                'Premium support (24/7)',
                'Custom integrations',
                'White-label options',
                'On-premise deployment',
                'Advanced analytics',
                'SLA guarantees',
                'Training & onboarding'
            ],
            notIncluded: [],
            color: 'green',
            popular: false
        }
    ];

    const addons = [
        { name: 'Additional 50 km coverage', price: '$500/month' },
        { name: 'Historical data analysis', price: '$1,200/month' },
        { name: 'Custom report templates', price: '$800/month' },
        { name: 'Integration with existing systems', price: 'Custom pricing' },
        { name: 'On-site training sessions', price: '$2,500/session' },
        { name: 'Dedicated mobile units', price: '$3,500/month' }
    ];

    const faqs = [
        {
            question: 'What is included in the monitoring coverage?',
            answer: 'Coverage includes automated image capture, AI-powered defect detection, severity assessment, and automated reporting for the specified infrastructure area.'
        },
        {
            question: 'Can I upgrade or downgrade my plan?',
            answer: 'Yes! You can change your plan at any time. Upgrades take effect immediately, while downgrades apply at the start of your next billing cycle.'
        },
        {
            question: 'Is there a setup fee?',
            answer: 'Professional and Enterprise plans include free setup and onboarding. Starter plan has a one-time $500 setup fee.'
        },
        {
            question: 'What kind of support do you offer?',
            answer: 'All plans include email support. Professional adds priority support, and Enterprise includes 24/7 dedicated support with a guaranteed response time.'
        },
        {
            question: 'Do you offer custom solutions?',
            answer: 'Absolutely! Our Enterprise plan is fully customizable. Contact our sales team to discuss your specific requirements.'
        },
        {
            question: 'What is your cancellation policy?',
            answer: 'You can cancel anytime with 30 days notice. No long-term contracts required for Starter and Professional plans.'
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-cyan-50 to-green-50 py-20 border-b-4 border-cyan-400">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
                        Simple, Transparent Pricing
                    </h1>
                    <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                        Choose the perfect plan for your infrastructure monitoring needs.
                        Scale as you grow, cancel anytime.
                    </p>
                </div>
            </section>

            {/* Pricing Cards */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-3 gap-8 mb-16">
                        {plans.map((plan, idx) => (
                            <div
                                key={idx}
                                className={`relative rounded-2xl p-8 ${plan.popular
                                        ? 'bg-gradient-to-br from-cyan-500 to-green-500 text-white shadow-2xl scale-105 border-4 border-cyan-400'
                                        : 'bg-white border-2 border-gray-200 shadow-lg'
                                    }`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-gray-900 px-6 py-1 rounded-full text-sm font-bold">
                                        MOST POPULAR
                                    </div>
                                )}

                                <div className="mb-6">
                                    <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                                        {plan.name}
                                    </h3>
                                    <p className={`text-sm ${plan.popular ? 'text-cyan-50' : 'text-gray-600'}`}>
                                        {plan.description}
                                    </p>
                                </div>

                                <div className="mb-8">
                                    <div className="flex items-baseline gap-2">
                                        {plan.price !== 'Custom' && <span className="text-3xl font-bold">$</span>}
                                        <span className="text-5xl font-bold">{plan.price}</span>
                                    </div>
                                    <p className={`text-sm mt-1 ${plan.popular ? 'text-cyan-50' : 'text-gray-600'}`}>
                                        {plan.period}
                                    </p>
                                </div>

                                <div className="space-y-4 mb-8">
                                    {plan.features.map((feature, fIdx) => (
                                        <div key={fIdx} className="flex items-start gap-3">
                                            <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.popular ? 'text-white' : 'text-green-600'}`} />
                                            <span className={`text-sm ${plan.popular ? 'text-white' : 'text-gray-700'}`}>
                                                {feature}
                                            </span>
                                        </div>
                                    ))}
                                    {plan.notIncluded.map((feature, fIdx) => (
                                        <div key={fIdx} className="flex items-start gap-3 opacity-50">
                                            <X className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.popular ? 'text-white' : 'text-gray-400'}`} />
                                            <span className={`text-sm ${plan.popular ? 'text-white' : 'text-gray-500'}`}>
                                                {feature}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <Link
                                    to="/contact"
                                    className={`block w-full text-center px-6 py-4 rounded-lg font-bold transition-all ${plan.popular
                                            ? 'bg-white text-cyan-600 hover:bg-gray-100'
                                            : 'bg-cyan-600 text-white hover:bg-cyan-700'
                                        }`}
                                >
                                    {plan.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
                                </Link>
                            </div>
                        ))}
                    </div>

                    {/* Add-ons */}
                    <div className="bg-gray-50 rounded-2xl p-8 md:p-12 border-2 border-gray-200">
                        <h2 className="text-3xl font-bold mb-6 text-center">Optional Add-ons</h2>
                        <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
                            Enhance your plan with additional features and services tailored to your needs
                        </p>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {addons.map((addon, idx) => (
                                <div key={idx} className="bg-white rounded-lg p-6 border-2 border-gray-200 hover:border-cyan-400 transition-colors">
                                    <h3 className="font-bold mb-2">{addon.name}</h3>
                                    <p className="text-cyan-600 font-bold text-lg">{addon.price}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="bg-gradient-to-br from-gray-50 to-cyan-50 py-20 border-t-4 border-cyan-400">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-4xl font-serif font-bold mb-12 text-center">Frequently Asked Questions</h2>
                    <div className="space-y-6">
                        {faqs.map((faq, idx) => (
                            <div key={idx} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                                <h3 className="text-lg font-bold mb-3 text-gray-900">{faq.question}</h3>
                                <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-br from-cyan-600 to-green-600 text-white py-20">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-4xl font-serif font-bold mb-6">
                        Still Have Questions?
                    </h2>
                    <p className="text-xl text-cyan-50 mb-8">
                        Our team is here to help you find the perfect solution for your infrastructure monitoring needs.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/contact"
                            className="bg-white text-cyan-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors"
                        >
                            Contact Sales
                        </Link>
                        <a
                            href="mailto:sales@Sentrya Technology.ai"
                            className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-cyan-600 transition-colors"
                        >
                            Email Us
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}


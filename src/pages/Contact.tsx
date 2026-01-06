import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        phone: '',
        solution: '',
        message: ''
    });

    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send to your backend/API
        console.log('Form submitted:', formData);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const offices = [
        {
            city: 'San Francisco',
            address: '123 Innovation Drive, Suite 400',
            location: 'San Francisco, CA 94105',
            phone: '+1 (415) 555-0123',
            email: 'sf@Sentrya Technology.ai'
        },
        {
            city: 'New York',
            address: '456 Tech Avenue, Floor 12',
            location: 'New York, NY 10013',
            phone: '+1 (212) 555-0456',
            email: 'ny@Sentrya Technology.ai'
        },
        {
            city: 'London',
            address: '789 Innovation Street',
            location: 'London, EC2A 4BX, UK',
            phone: '+44 20 7123 4567',
            email: 'london@Sentrya Technology.ai'
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-cyan-50 to-green-50 py-20 border-b-4 border-cyan-400">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
                        Let's Build Something<br />Amazing Together
                    </h1>
                    <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                        Ready to transform your infrastructure monitoring? Get in touch with our team
                        and discover how Sentrya Technology can help protect your critical assets.
                    </p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border-2 border-gray-100">
                            <h2 className="text-3xl font-bold mb-6">Send us a message</h2>

                            {submitted && (
                                <div className="bg-green-50 border-2 border-green-500 text-green-700 px-6 py-4 rounded-lg mb-6">
                                    <p className="font-semibold">Thank you for reaching out!</p>
                                    <p className="text-sm">We'll get back to you within 24 hours.</p>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors"
                                            placeholder="john@company.com"
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Company
                                        </label>
                                        <input
                                            type="text"
                                            name="company"
                                            value={formData.company}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors"
                                            placeholder="Your Company"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors"
                                            placeholder="+1 (555) 000-0000"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Solution Interest
                                    </label>
                                    <select
                                        name="solution"
                                        value={formData.solution}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors"
                                    >
                                        <option value="">Select a solution...</option>
                                        <option value="road">Road & Highway Monitoring</option>
                                        <option value="bridge">Bridge Structural Health</option>
                                        <option value="building">Building Infrastructure</option>
                                        <option value="railway">Railway & Transit</option>
                                        <option value="airport">Airport Infrastructure</option>
                                        <option value="dam">Dam & Water Infrastructure</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Message *
                                    </label>
                                    <textarea
                                        name="message"
                                        required
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows={5}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors resize-none"
                                        placeholder="Tell us about your infrastructure monitoring needs..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-cyan-500 to-green-500 text-white px-8 py-4 rounded-lg font-bold hover:from-cyan-600 hover:to-green-600 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                                >
                                    <Send className="w-5 h-5" />
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Contact Information */}
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
                                <p className="text-gray-700 leading-relaxed mb-8">
                                    Whether you're looking to deploy our solutions, explore partnership opportunities,
                                    or just want to learn more about what we do, we'd love to hear from you.
                                </p>

                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center text-cyan-600 flex-shrink-0">
                                            <Mail className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold mb-1">Email Us</h3>
                                            <p className="text-gray-600">contact@Sentrya Technology.ai</p>
                                            <p className="text-gray-600">support@Sentrya Technology.ai</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 flex-shrink-0">
                                            <Phone className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold mb-1">Call Us</h3>
                                            <p className="text-gray-600">+1 (800) Sentrya Technology</p>
                                            <p className="text-gray-600 text-sm">Mon-Fri, 9am-6pm PST</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Office Locations */}
                            <div>
                                <h3 className="text-2xl font-bold mb-6">Our Offices</h3>
                                <div className="space-y-6">
                                    {offices.map((office, idx) => (
                                        <div key={idx} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                                            <div className="flex items-start gap-3 mb-3">
                                                <MapPin className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-1" />
                                                <div>
                                                    <h4 className="font-bold text-lg">{office.city}</h4>
                                                    <p className="text-gray-600 text-sm">{office.address}</p>
                                                    <p className="text-gray-600 text-sm">{office.location}</p>
                                                </div>
                                            </div>
                                            <div className="ml-8 space-y-1 text-sm">
                                                <p className="text-gray-600">{office.phone}</p>
                                                <p className="text-cyan-600 font-semibold">{office.email}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section (Placeholder) */}
            <section className="bg-gray-100 py-20 border-t-4 border-cyan-400">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="bg-gray-300 rounded-2xl h-96 flex items-center justify-center">
                        <div className="text-center text-gray-600">
                            <MapPin className="w-16 h-16 mx-auto mb-4" />
                            <p className="text-lg font-semibold">Interactive Map Coming Soon</p>
                            <p className="text-sm">Find our offices worldwide</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}


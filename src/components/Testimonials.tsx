import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
    const testimonials = [
        {
            name: 'David Martinez',
            role: 'Director of Public Works',
            company: 'City of San Diego',
            image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
            quote: 'Sentrya Technology has transformed how we manage our road infrastructure. We\'ve reduced inspection costs by 78% while improving our response time to critical issues.',
            rating: 5
        },
        {
            name: 'Sarah Johnson',
            role: 'Infrastructure Manager',
            company: 'State Department of Transportation',
            image: 'https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=400',
            quote: 'The predictive capabilities are game-changing. We can now address problems before they become safety hazards. The ROI has been incredible.',
            rating: 5
        },
        {
            name: 'Michael Chen',
            role: 'Chief Engineer',
            company: 'Metropolitan Transit Authority',
            image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
            quote: 'Real-time monitoring of our bridge network gives us peace of mind. The AI detection accuracy is remarkable, and the support team is outstanding.',
            rating: 5
        }
    ];

    return (
        <section className="bg-gradient-to-br from-gray-50 to-cyan-50 py-20 border-b-4 border-cyan-400">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif font-bold mb-4">Trusted by Infrastructure Leaders</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        See what our clients say about transforming their infrastructure monitoring with Sentrya Technology
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, idx) => (
                        <div
                            key={idx}
                            className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 relative"
                        >
                            <Quote className="absolute top-6 right-6 w-12 h-12 text-cyan-100" />

                            <div className="flex items-center gap-1 mb-6">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>

                            <p className="text-gray-700 leading-relaxed mb-6 relative z-10">
                                "{testimonial.quote}"
                            </p>

                            <div className="flex items-center gap-4 pt-6 border-t-2 border-gray-100">
                                <img
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    className="w-14 h-14 rounded-full object-cover"
                                />
                                <div>
                                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                                    <p className="text-sm text-cyan-600 font-semibold">{testimonial.company}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <div className="inline-flex items-center gap-8 bg-white rounded-full px-8 py-4 shadow-lg">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-cyan-600">4.9/5</div>
                            <div className="text-sm text-gray-600">Average Rating</div>
                        </div>
                        <div className="w-px h-12 bg-gray-300"></div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-cyan-600">500+</div>
                            <div className="text-sm text-gray-600">Happy Clients</div>
                        </div>
                        <div className="w-px h-12 bg-gray-300"></div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-cyan-600">98%</div>
                            <div className="text-sm text-gray-600">Satisfaction Rate</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}


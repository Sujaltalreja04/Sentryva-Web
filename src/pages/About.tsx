import { Target, Users, Award, Zap } from 'lucide-react';

export default function About() {
    const values = [
        {
            icon: <Target className="w-8 h-8" />,
            title: 'Our Mission',
            description: 'To revolutionize infrastructure monitoring through AI-powered solutions that prevent disasters before they happen.'
        },
        {
            icon: <Users className="w-8 h-8" />,
            title: 'Our Team',
            description: 'A diverse group of AI engineers, civil engineers, and data scientists passionate about public safety.'
        },
        {
            icon: <Award className="w-8 h-8" />,
            title: 'Our Vision',
            description: 'Creating a world where infrastructure failures are predicted and prevented, saving lives and resources.'
        },
        {
            icon: <Zap className="w-8 h-8" />,
            title: 'Innovation First',
            description: 'Leveraging cutting-edge deep learning and computer vision to solve real-world infrastructure challenges.'
        }
    ];

    const team = [
        {
            name: 'Dr. Sarah Chen',
            role: 'CEO & Co-Founder',
            image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
            bio: 'PhD in Computer Vision, 15+ years in AI research'
        },
        {
            name: 'Michael Rodriguez',
            role: 'CTO & Co-Founder',
            image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
            bio: 'Former Google AI Lead, Deep Learning Expert'
        },
        {
            name: 'Emily Watson',
            role: 'Head of Engineering',
            image: 'https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=400',
            bio: 'Civil Engineer turned AI Developer'
        },
        {
            name: 'James Park',
            role: 'Head of Product',
            image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
            bio: 'Product strategy expert with infrastructure background'
        }
    ];

    const milestones = [
        { year: '2021', event: 'Sentrya Technology Founded', description: 'Started with a vision to transform infrastructure monitoring' },
        { year: '2022', event: 'Microsoft Imagine Cup Winner', description: 'Recognized for innovative AI solution' },
        { year: '2023', event: 'Series A Funding', description: 'Raised $15M to scale operations' },
        { year: '2024', event: '100+ Cities Deployed', description: 'Monitoring critical infrastructure worldwide' },
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-cyan-50 to-green-50 py-20 border-b-4 border-cyan-400">
                <div className="max-w-6xl mx-auto px-6">
                    <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
                        Building the Future of<br />Infrastructure Safety
                    </h1>
                    <p className="text-xl text-gray-700 max-w-3xl leading-relaxed">
                        Sentrya Technology combines artificial intelligence, computer vision, and infrastructure expertise
                        to create predictive monitoring systems that save lives and resources.
                    </p>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-20 border-b-4 border-cyan-400">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-4xl font-serif font-bold mb-12 text-center">What Drives Us</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, idx) => (
                            <div key={idx} className="text-center p-6 rounded-xl bg-gray-50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-cyan-100 rounded-full text-cyan-600 mb-4">
                                    {value.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-20 bg-gradient-to-br from-gray-50 to-cyan-50 border-b-4 border-cyan-400">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-serif font-bold mb-6">Our Story</h2>
                            <div className="space-y-4 text-gray-700 leading-relaxed">
                                <p>
                                    Sentrya Technology was born from a simple observation: infrastructure failures are preventable.
                                    After witnessing the devastating consequences of a bridge collapse in 2020, our founders
                                    realized that existing monitoring methods were reactive, not predictive.
                                </p>
                                <p>
                                    We assembled a team of the world's leading AI researchers and civil engineers to build
                                    something revolutionary—a system that doesn't just detect problems, but predicts them
                                    before they become catastrophic.
                                </p>
                                <p>
                                    Today, Sentrya Technology monitors critical infrastructure in over 100 cities worldwide, preventing
                                    disasters and saving lives every single day. Our AI has analyzed millions of images,
                                    detected thousands of defects, and helped cities prioritize repairs before failures occur.
                                </p>
                            </div>
                        </div>
                        <div className="relative">
                            <img
                                src="https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=800"
                                alt="Team collaboration"
                                className="rounded-2xl shadow-2xl"
                            />
                            <div className="absolute -bottom-6 -left-6 bg-green-600 text-white p-6 rounded-xl shadow-xl">
                                <div className="text-4xl font-bold">100+</div>
                                <div className="text-sm">Cities Protected</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-20 border-b-4 border-cyan-400">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-4xl font-serif font-bold mb-12 text-center">Our Journey</h2>
                    <div className="relative">
                        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-cyan-200"></div>
                        <div className="space-y-12">
                            {milestones.map((milestone, idx) => (
                                <div key={idx} className={`flex items-center ${idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                                    <div className={`w-1/2 ${idx % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                                        <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
                                            <div className="text-3xl font-bold text-cyan-600 mb-2">{milestone.year}</div>
                                            <h3 className="text-xl font-bold mb-2">{milestone.event}</h3>
                                            <p className="text-gray-600 text-sm">{milestone.description}</p>
                                        </div>
                                    </div>
                                    <div className="w-8 h-8 bg-cyan-500 rounded-full border-4 border-white shadow-lg z-10"></div>
                                    <div className="w-1/2"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-4xl font-serif font-bold mb-4 text-center">Meet Our Leadership</h2>
                    <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
                        A world-class team combining expertise in AI, engineering, and infrastructure management
                    </p>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {team.map((member, idx) => (
                            <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-64 object-cover"
                                />
                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                                    <p className="text-cyan-600 font-semibold text-sm mb-3">{member.role}</p>
                                    <p className="text-gray-600 text-sm">{member.bio}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}


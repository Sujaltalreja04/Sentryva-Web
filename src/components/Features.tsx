import { Eye, Brain, Activity, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Features() {
  const features = [
    {
      icon: <Eye size={32} />,
      title: 'Automated Infrastructure Surveillance',
      description: 'Uses cameras and automated images analysis to assess the condition of infrastructure without manual inspection.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Brain size={32} />,
      title: 'CNN-Based Damage Detection',
      description: 'A deep learning model detects potholes, surface cracks, and structural damage with high accuracy.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: <Activity size={32} />,
      title: 'Real-Time Condition Assessment',
      description: 'Analyzes detected damage to assess infrastructure health and enables rapid safety actions.',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Visualize Growth',
      description: 'Generate precise visually comparing reports that illustrate infrastructure status across regions.',
      gradient: 'from-orange-500 to-red-500'
    }
  ];

  const images = [
    'https://images.pexels.com/photos/3587620/pexels-photo-3587620.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/210182/pexels-photo-210182.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/3876132/pexels-photo-3876132.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1438761/pexels-photo-1438761.jpeg?auto=compress&cs=tinysrgb&w=800'
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <section className="bg-gradient-to-br from-white via-cyan-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20 md:py-32 border-b-4 border-cyan-400 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 dark:text-white">
            We've cracked the code.
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Now predictive real insights, without the data overload.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              {...fadeInUp}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-green-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all opacity-0 group-hover:opacity-100" />
              <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 dark:border-gray-700 group-hover:border-cyan-400 dark:group-hover:border-cyan-500 group-hover:-translate-y-2">
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${feature.gradient} text-white mb-6 group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-4 text-lg group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Image Gallery */}
        <div className="grid md:grid-cols-2 gap-6">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              {...fadeInUp}
              transition={{ delay: 0.4 + idx * 0.1, duration: 0.6 }}
              className="relative group overflow-hidden rounded-2xl h-72 md:h-80 shadow-xl hover:shadow-2xl transition-all"
            >
              <img
                src={img}
                alt="Infrastructure example"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              {idx === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                  className="absolute inset-0 flex items-end p-8"
                >
                  <p className="text-white text-lg font-bold leading-relaxed">
                    TURNING CONSTRUCTION SITES INTO SELF-MONITORING, PROBLEM-PREVENTING SYSTEMS.
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}



import { motion } from 'framer-motion';
import { ArrowRight, Play, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const floatingAnimation = {
    y: [0, -20, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-cyan-50 via-white to-green-50 py-20 md:py-32 border-b-4 border-cyan-400 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={floatingAnimation}
          className="absolute top-20 left-10 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-30"
        />
        <motion.div
          animate={{ ...floatingAnimation, transition: { ...floatingAnimation.transition, delay: 1 } }}
          className="absolute top-40 right-10 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-30"
        />
        <motion.div
          animate={{ ...floatingAnimation, transition: { ...floatingAnimation.transition, delay: 2 } }}
          className="absolute -bottom-8 left-1/2 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Content */}
          <div>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <CheckCircle className="w-4 h-4" />
              <span>Trusted by 100+ Cities Worldwide</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight"
            >
              AI-Based<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-green-600">
                Infrastructure
              </span><br />
              Condition<br />
              Monitoring
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-700 mb-8 leading-relaxed max-w-xl"
            >
              Prevent disasters before they happen. Our AI-powered platform detects defects,
              predicts failures, and saves lives through intelligent infrastructure monitoring.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link
                to="/contact"
                className="group bg-gradient-to-r from-cyan-600 to-green-600 text-white px-8 py-4 rounded-lg font-bold hover:from-cyan-700 hover:to-green-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="group bg-white text-gray-900 px-8 py-4 rounded-lg font-bold border-2 border-gray-300 hover:border-cyan-500 transition-all flex items-center justify-center gap-2">
                <Play className="w-5 h-5" />
                Watch Demo
              </button>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex items-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>30-day free trial</span>
              </div>
            </motion.div>
          </div>

          {/* Right Content - Enhanced Image with Stats */}
          <motion.div
            variants={fadeInUp}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/416405/pexels-photo-416405.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Infrastructure monitoring"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Floating Stats Cards */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute top-8 left-8 bg-white/90 backdrop-blur-lg px-6 py-4 rounded-xl shadow-xl"
              >
                <div className="text-4xl font-bold text-cyan-600 mb-1">78%</div>
                <div className="text-sm text-gray-700 font-semibold">Cost Reduction</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-lg px-6 py-4 rounded-xl shadow-xl"
              >
                <div className="text-4xl font-bold text-green-600 mb-1">95%</div>
                <div className="text-sm text-gray-700 font-semibold">Detection Accuracy</div>
              </motion.div>
            </div>

            {/* Decorative Elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-4 -right-4 w-24 h-24 border-4 border-cyan-400 rounded-full opacity-20"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-4 -left-4 w-32 h-32 border-4 border-green-400 rounded-full opacity-20"
            />
          </motion.div>
        </motion.div>

        {/* Partner Logos */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-20 pt-12 border-t-2 border-gray-200"
        >
          <p className="text-center text-gray-600 mb-8 font-semibold">Trusted by leading organizations</p>
          <div className="flex flex-wrap justify-center items-center gap-12">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg">
              Microsoft
            </div>
            <div className="bg-gradient-to-r from-gray-600 to-gray-700 text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg">
              Imagine Cup
            </div>
            <div className="bg-gradient-to-r from-cyan-600 to-cyan-700 text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg">
              Smart Cities
            </div>
            <div className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg">
              Infrastructure AI
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}



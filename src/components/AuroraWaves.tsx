import { motion } from 'framer-motion';

export default function AuroraWaves() {
    return (
        <div className="hidden dark:block absolute bottom-0 left-0 right-0 h-64 overflow-hidden pointer-events-none">
            {/* Wave 1 - Darkest */}
            <motion.div
                className="absolute bottom-0 left-0 right-0 h-full"
                animate={{
                    x: [0, -100, 0],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                }}
            >
                <svg
                    className="absolute bottom-0 w-[200%]"
                    viewBox="0 0 1440 320"
                    preserveAspectRatio="none"
                    style={{ height: '100%' }}
                >
                    <path
                        fill="rgba(6, 78, 59, 0.3)"
                        fillOpacity="1"
                        d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,112C1248,107,1344,117,1392,122.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                    />
                </svg>
            </motion.div>

            {/* Wave 2 - Medium */}
            <motion.div
                className="absolute bottom-0 left-0 right-0 h-full"
                animate={{
                    x: [0, 100, 0],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear"
                }}
            >
                <svg
                    className="absolute bottom-0 w-[200%]"
                    viewBox="0 0 1440 320"
                    preserveAspectRatio="none"
                    style={{ height: '90%' }}
                >
                    <path
                        fill="rgba(4, 120, 87, 0.25)"
                        fillOpacity="1"
                        d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                    />
                </svg>
            </motion.div>

            {/* Wave 3 - Lightest with glow */}
            <motion.div
                className="absolute bottom-0 left-0 right-0 h-full"
                animate={{
                    x: [0, -80, 0],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "linear"
                }}
            >
                <svg
                    className="absolute bottom-0 w-[200%]"
                    viewBox="0 0 1440 320"
                    preserveAspectRatio="none"
                    style={{ height: '80%', filter: 'drop-shadow(0 -10px 30px rgba(16, 185, 129, 0.2))' }}
                >
                    <path
                        fill="rgba(16, 185, 129, 0.2)"
                        fillOpacity="1"
                        d="M0,224L48,213.3C96,203,192,181,288,186.7C384,192,480,224,576,213.3C672,203,768,149,864,144C960,139,1056,181,1152,197.3C1248,213,1344,203,1392,197.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                    />
                </svg>
            </motion.div>

            {/* Floating particles */}
            {[...Array(15)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-green-400 rounded-full"
                    style={{
                        left: `${Math.random() * 100}%`,
                        bottom: `${Math.random() * 60}%`,
                    }}
                    animate={{
                        y: [-20, -60, -20],
                        opacity: [0.2, 0.6, 0.2],
                        scale: [1, 1.5, 1],
                    }}
                    transition={{
                        duration: 3 + Math.random() * 4,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                        ease: "easeInOut"
                    }}
                />
            ))}
        </div>
    );
}


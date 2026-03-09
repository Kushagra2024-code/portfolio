import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGraduationCap, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="about" className="py-20 bg-dark-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <motion.div variants={itemVariants} className="flex justify-center lg:order-1">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-2xl opacity-30 animate-pulse"></div>
                <img
                  src="/images/profile.jpg"
                  alt="Kushagra"
                  className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full object-cover border-4 border-primary/30 shadow-2xl"
                />
              </div>
            </motion.div>

            {/* Description */}
            <motion.div variants={itemVariants} className="space-y-6 lg:order-2">
              <p className="text-lg text-gray-300 leading-relaxed">
                I am a <span className="text-primary font-semibold">Computer Science student</span> passionate about{' '}
                <span className="text-secondary font-semibold">Competitive Programming</span>,{' '}
                <span className="text-secondary font-semibold">App Development</span>,{' '}
                <span className="text-secondary font-semibold">Agentic AI</span>, and{' '}
                <span className="text-secondary font-semibold">Artificial Intelligence</span>.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                I enjoy solving complex algorithmic problems and building scalable applications that solve real-world problems. 
                My experience includes developing <span className="text-primary font-semibold">Flutter-based applications</span>, 
                AI-powered service platforms, and real-time communication apps.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                With over <span className="text-primary font-semibold">1200+ DSA problems</span> solved across various platforms, 
                I combine strong problem-solving skills with practical development experience to create impactful solutions.
              </p>
            </motion.div>
          </div>

          {/* Education Card - Full Width Below */}
          <motion.div variants={itemVariants} className="mt-12">
            <div className="bg-gradient-to-br from-dark-100 to-dark-200 rounded-2xl p-8 border border-white/10 backdrop-blur-lg shadow-xl hover:shadow-primary/20 transition-all duration-300 max-w-4xl mx-auto">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="p-3 bg-gradient-to-br from-primary to-secondary rounded-lg">
                    <FaGraduationCap size={32} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">Education</h3>
                    <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-2">
                      B.Tech in Computer Science and Business
                    </h4>
                    <p className="text-gray-300 font-medium mb-3">
                      Indian Institute of Information Technology Lucknow
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-3 text-gray-400">
                      <FaCalendar className="text-primary" />
                      <span>2024 – 2028</span>
                    </div>
                    <div className="flex items-center space-x-3 text-gray-400">
                      <FaMapMarkerAlt className="text-primary" />
                      <span>Lucknow, India</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-700">
                    <div className="flex flex-wrap gap-2">
                      {['Data Structures', 'Algorithms', 'Software Engineering', 'AI/ML'].map((course) => (
                        <span
                          key={course}
                          className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

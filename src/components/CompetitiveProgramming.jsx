import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaTrophy, FaCode } from 'react-icons/fa';
import { SiCodeforces, SiLeetcode, SiCodechef } from 'react-icons/si';

const CompetitiveProgramming = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const platforms = [
    {
      name: 'Codeforces',
      icon: SiCodeforces,
      rating: 1614,
      rank: 'Expert',
      color: '#1F8ACB',
      url: 'https://codeforces.com',
    },
    {
      name: 'LeetCode',
      icon: SiLeetcode,
      rating: 1878,
      rank: 'Knight',
      color: '#FFA116',
      url: 'https://leetcode.com',
    },
    {
      name: 'CodeChef',
      icon: SiCodechef,
      rating: 1631,
      rank: '3 Star',
      color: '#5B4638',
      url: 'https://codechef.com',
    },
  ];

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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="cp" className="py-20 bg-dark-300">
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
                Competitive Programming
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-gray-300">
              <FaCode className="inline mr-2 text-primary" />
              1200+ DSA Problems Solved
            </p>
          </motion.div>

          {/* Platform Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {platforms.map((platform) => (
              <motion.a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -10 }}
                whileTap={{ scale: 0.95 }}
                className="group"
              >
                <div className="bg-gradient-to-br from-dark-100 to-dark-200 rounded-2xl p-8 border border-white/10 backdrop-blur-lg shadow-xl hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div
                      className="p-4 rounded-full bg-white/10 group-hover:bg-white/20 transition-all duration-300"
                      style={{ backgroundColor: `${platform.color}20` }}
                    >
                      <platform.icon size={48} style={{ color: platform.color }} />
                    </div>
                    <h3 className="text-2xl font-bold text-white">{platform.name}</h3>
                    <div className="space-y-2">
                      <p className="text-3xl font-bold text-primary">{platform.rating}</p>
                      <p className="text-lg text-gray-300 font-semibold">{platform.rank}</p>
                    </div>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Stats Card */}
          <motion.div variants={itemVariants} className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl p-8 border border-primary/30 backdrop-blur-lg">
              <div className="flex items-center justify-center space-x-4 mb-4">
                <FaTrophy size={32} className="text-primary" />
                <h3 className="text-2xl font-bold text-white">Problem Solving Journey</h3>
              </div>
              <p className="text-center text-gray-300 text-lg">
                Dedicated to honing algorithmic problem-solving skills through consistent practice 
                and participation in coding contests across multiple platforms.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CompetitiveProgramming;

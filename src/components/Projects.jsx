import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import {
  SiFlutter,
  SiFirebase,
  SiDart,
} from 'react-icons/si';
import { IoSparkles } from 'react-icons/io5';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const projects = [
    {
      title: 'Ease – Real-Time Local Services Platform',
      description:
        'A Flutter + Firebase mobile application that connects users with verified local service providers in real-time.',
      features: [
        'Real-time booking system',
        'Location tracking',
        'Queue management',
        'Razorpay payment integration',
        'AI-powered support using Gemini AI',
      ],
      techStack: ['Flutter', 'Firebase', 'Dart', 'Gemini AI', 'Razorpay'],
      icons: [SiFlutter, SiFirebase, SiDart, IoSparkles],
      github: 'https://github.com/Kushagra2024-code',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Real-Time Chat, Audio & Video Call Application',
      description:
        'A cross-platform communication app built using Flutter and ZEGOCLOUD SDK with premium features.',
      features: [
        '1:1 and group chat',
        'Audio and video calling',
        'Premium subscription model',
        'Biometric authentication',
        'Firebase backend',
      ],
      techStack: ['Flutter', 'ZEGOCLOUD', 'Firebase', 'Dart'],
      icons: [SiFlutter, SiFirebase, SiDart],
      github: 'https://github.com/Kushagra2024-code',
      gradient: 'from-purple-500 to-pink-500',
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
    <section id="projects" className="py-20 bg-dark-200">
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
                Featured Projects
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="bg-gradient-to-br from-dark-100 to-dark-200 rounded-2xl p-8 border border-white/10 backdrop-blur-lg shadow-xl hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 h-full flex flex-col">
                  {/* Project Header */}
                  <div className="mb-6">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors duration-300">
                        {project.title}
                      </h3>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-primary transition-colors duration-300"
                      >
                        <FaGithub size={24} />
                      </a>
                    </div>
                    <p className="text-gray-300 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="mb-6 flex-grow">
                    <h4 className="text-lg font-semibold text-white mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-gray-400">
                          <span className="text-primary mt-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-white mb-3">Tech Stack:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Icons */}
                  <div className="flex items-center space-x-4 pt-4 border-t border-gray-700">
                    {project.icons.map((Icon, idx) => (
                      <Icon key={idx} size={28} className="text-gray-400 group-hover:text-primary transition-colors duration-300" />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;

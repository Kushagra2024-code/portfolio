import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  SiCplusplus,
  SiDart,
  SiPython,
  SiJavascript,
  SiMysql,
  SiFlutter,
  SiReact,
  SiSpringboot,
  SiExpress,
  SiNextdotjs,
  SiGit,
  SiGithub,
  SiLinux,
  SiDocker,
  SiFirebase,
  SiPostman,
} from 'react-icons/si';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'C++', icon: SiCplusplus, color: '#00599C' },
        { name: 'Dart', icon: SiDart, color: '#0175C2' },
        { name: 'Python', icon: SiPython, color: '#3776AB' },
        { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
        { name: 'SQL', icon: SiMysql, color: '#4479A1' },
      ],
    },
    {
      title: 'Frameworks',
      skills: [
        { name: 'Flutter', icon: SiFlutter, color: '#02569B' },
        { name: 'React', icon: SiReact, color: '#61DAFB' },
        { name: 'React Native', icon: SiReact, color: '#61DAFB' },
        { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
        { name: 'Express.js', icon: SiExpress, color: '#000000' },
        { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
      ],
    },
    {
      title: 'Tools',
      skills: [
        { name: 'Git', icon: SiGit, color: '#F05032' },
        { name: 'GitHub', icon: SiGithub, color: '#181717' },
        { name: 'Linux', icon: SiLinux, color: '#FCC624' },
        { name: 'Docker', icon: SiDocker, color: '#2496ED' },
        { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
        { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="skills" className="py-20 bg-dark-300">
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
                Skills & Technologies
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
          </motion.div>

          {/* Skills Grid */}
          <div className="space-y-12">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div key={category.title} variants={itemVariants}>
                <h3 className="text-2xl font-semibold text-white mb-6 text-center">
                  {category.title}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ scale: 1.1, y: -10 }}
                      whileTap={{ scale: 0.95 }}
                      className="group relative"
                    >
                      <div className="bg-gradient-to-br from-dark-100 to-dark-200 rounded-xl p-6 border border-white/10 backdrop-blur-lg shadow-lg hover:shadow-primary/30 transition-all duration-300 flex flex-col items-center justify-center space-y-3 h-32">
                        <skill.icon
                          size={40}
                          className="text-gray-400 group-hover:text-primary transition-colors duration-300"
                          style={{ color: skill.color }}
                        />
                        <p className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-300">
                          {skill.name}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

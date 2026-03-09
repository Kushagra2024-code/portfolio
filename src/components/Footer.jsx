import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const socialLinks = [
    {
      name: 'GitHub',
      icon: FaGithub,
      url: 'https://github.com/Kushagra2024-code',
    },
    {
      name: 'LinkedIn',
      icon: FaLinkedin,
      url: 'https://linkedin.com/in/kushagra-823745328',
    },
    {
      name: 'Email',
      icon: FaEnvelope,
      url: 'mailto:kushagra2006kumar@gmail.com',
    },
  ];

  return (
    <footer className="bg-dark-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Kushagra
            </h3>
            <p className="text-gray-400 text-sm">
              Building innovative solutions through code and creativity.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-gray-400 hover:text-primary transition-colors duration-200 text-sm"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(`#${link.toLowerCase()}`)?.scrollIntoView({
                      behavior: 'smooth'
                    });
                  }}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Get In Touch</h4>
            <div className="space-y-2">
              <a
                href="mailto:kushagra2006kumar@gmail.com"
                className="flex items-center space-x-2 text-gray-400 hover:text-primary transition-colors duration-200 text-sm"
              >
                <FaEnvelope />
                <span>kushagra2006kumar@gmail.com</span>
              </a>
              <a
                href="tel:+916397025606"
                className="flex items-center space-x-2 text-gray-400 hover:text-primary transition-colors duration-200 text-sm"
              >
                <FaPhone />
                <span>+91-6397025606</span>
              </a>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex space-x-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-400 hover:text-primary transition-colors duration-200"
                  aria-label={social.name}
                >
                  <social.icon size={24} />
                </motion.a>
              ))}
            </div>

            <p className="text-gray-400 text-sm flex items-center">
              Made with <FaHeart className="mx-2 text-red-500" /> by Kushagra © {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

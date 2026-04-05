import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
  const scrollToContact = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-64 h-64 bg-cyan-400/5 rounded-full blur-3xl"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20 relative z-10">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 leading-tight"
              >
                Hi, I'm Asad Altaf 👋
              </motion.h1>
              
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-2xl md:text-3xl text-cyan-400 font-semibold"
              >
                Professional Web Developer & Digital Marketer
              </motion.h2>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg text-gray-300 leading-relaxed"
              >
                I build modern, responsive, and high-converting websites.
                Specialized in MERN Stack, WordPress, and Social Media Marketing.
                Helping businesses grow online with smart digital solutions.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(6, 182, 212, 0.5)' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={scrollToContact}
                  className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 shadow-lg transform"
                >
                  Hire Me
                </motion.button>
                
                <Link to="/portfolio">
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(6, 182, 212, 0.3)' }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-3 border-2 border-cyan-400 text-cyan-400 font-semibold rounded-lg hover:bg-cyan-400 hover:text-dark-blue transition-all duration-300 transform"
                  >
                    View Portfolio
                  </motion.button>
                </Link>
              </motion.div>
            </motion.div>
            
            {/* Right Side - Profile Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <div className="w-80 h-80 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 p-1 shadow-2xl">
                  <div className="w-full h-full rounded-full overflow-hidden relative">
                    <img 
                      src="/my.jpeg" 
                      alt="Muhammad Asad" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.currentTarget;
                        const parent = target.parentElement;
                        if (parent) {
                          target.src = '';
                          parent.innerHTML = '<div class="w-full h-full bg-dark-blue flex items-center justify-center text-6xl md:text-8xl">👨‍💻</div>';
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-blue/20 to-transparent rounded-full"></div>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full flex items-center justify-center text-dark-blue font-bold shadow-lg"
                >
                  2+ yrs
                </motion.div>
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-2 -left-2 w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-600 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg"
                >
                  Expert
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent to-dark-blue/30">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 mb-4">
              My Expertise
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Specialized in modern web technologies and digital marketing strategies
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '⚛️', title: 'MERN Stack', desc: 'Full-stack JavaScript development', color: 'from-green-400 to-blue-600' },
              { icon: '📝', title: 'WordPress', desc: 'CMS development & customization', color: 'from-blue-400 to-purple-600' },
              { icon: '📱', title: 'Social Media', desc: 'Marketing & management', color: 'from-purple-400 to-pink-600' },
              { icon: '🎯', title: 'Google Ads', desc: 'PPC campaigns & optimization', color: 'from-pink-400 to-red-600' },
            ].map((skill, index) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 20px 40px rgba(6, 182, 212, 0.3)',
                  y: -10
                }}
                className="glass p-6 rounded-2xl text-center hover:border-cyan-400/50 transition-all duration-300 group"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  className={`w-16 h-16 mx-auto bg-gradient-to-br ${skill.color} rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}
                >
                  {skill.icon}
                </motion.div>
                <h3 className="text-xl font-semibold text-cyan-400 mb-2 group-hover:text-white transition-colors">{skill.title}</h3>
                <p className="text-gray-300 text-sm group-hover:text-gray-200 transition-colors">{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

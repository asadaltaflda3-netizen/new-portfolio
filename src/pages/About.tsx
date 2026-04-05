import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="min-h-screen pt-24 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-white mb-8 text-center"
          >
            About Me
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass p-8 rounded-2xl"
          >
            <div className="text-center mb-8">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-32 h-32 mx-auto bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full overflow-hidden mb-6 shadow-xl"
              >
                <img 
                  src="/my.jpeg" 
                  alt="Muhammad Asad" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget;
                    const parent = target.parentElement;
                    if (parent) {
                      target.src = '';
                      parent.innerHTML = '<div class="w-full h-full bg-dark-blue flex items-center justify-center text-5xl">👨‍💻</div>';
                    }
                  }}
                />
              </motion.div>
            </div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-gray-300 leading-relaxed text-center mb-8"
            >
              Asad Altaf is a Web Developer and Digital Marketer with 2+ years of experience, 
              focused on building modern websites and helping businesses grow online.
            </motion.p>
            
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="space-y-4"
              >
                <h3 className="text-2xl font-semibold text-cyan-400 mb-4">Web Development</h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center">
                    <span className="text-cyan-400 mr-2">▶</span>
                    MERN Stack applications
                  </li>
                  <li className="flex items-center">
                    <span className="text-cyan-400 mr-2">▶</span>
                    WordPress development
                  </li>
                  <li className="flex items-center">
                    <span className="text-cyan-400 mr-2">▶</span>
                    Responsive web design
                  </li>
                  <li className="flex items-center">
                    <span className="text-cyan-400 mr-2">▶</span>
                    Performance optimization
                  </li>
                </ul>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="space-y-4"
              >
                <h3 className="text-2xl font-semibold text-cyan-400 mb-4">Digital Marketing</h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center">
                    <span className="text-cyan-400 mr-2">▶</span>
                    Social Media Marketing
                  </li>
                  <li className="flex items-center">
                    <span className="text-cyan-400 mr-2">▶</span>
                    Facebook & Instagram Ads
                  </li>
                  <li className="flex items-center">
                    <span className="text-cyan-400 mr-2">▶</span>
                    Google Ads management
                  </li>
                  <li className="flex items-center">
                    <span className="text-cyan-400 mr-2">▶</span>
                    SEO & Content Creation
                  </li>
                </ul>
              </motion.div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mt-8 pt-8 border-t border-gray-700"
            >
              <h3 className="text-2xl font-semibold text-cyan-400 mb-4 text-center">My Approach</h3>
              <p className="text-gray-300 text-center leading-relaxed">
                I combine technical expertise with marketing insights to create digital solutions 
                that not only look great but also drive results. My focus is on understanding client 
                needs and delivering solutions that help businesses achieve their online goals.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;

import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skills = [
    {
      category: 'MERN Stack',
      icon: '⚛️',
      items: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
      color: 'from-green-400 to-blue-600'
    },
    {
      category: 'WordPress Development',
      icon: '📝',
      items: ['Theme Development', 'Plugin Customization', 'WooCommerce', 'SEO Optimization'],
      color: 'from-blue-400 to-purple-600'
    },
    {
      category: 'Social Media Marketing',
      icon: '📱',
      items: ['Content Strategy', 'Community Management', 'Analytics', 'Brand Building'],
      color: 'from-purple-400 to-pink-600'
    },
    {
      category: 'Facebook & Instagram Ads',
      icon: '🎯',
      items: ['Campaign Setup', 'A/B Testing', 'Retargeting', 'Conversion Tracking'],
      color: 'from-pink-400 to-red-600'
    },
    {
      category: 'Google Ads & GMB',
      icon: '🔍',
      items: ['Search Campaigns', 'Display Ads', 'Google My Business', 'Local SEO'],
      color: 'from-red-400 to-orange-600'
    },
    {
      category: 'Basic AI Tools',
      icon: '🤖',
      items: ['ChatGPT', 'AI Content Generation', 'Automation Tools', 'Data Analysis'],
      color: 'from-orange-400 to-yellow-600'
    },
    {
      category: 'SEO & Content Creation',
      icon: '📈',
      items: ['On-Page SEO', 'Content Writing', 'Link Building', 'Keyword Research'],
      color: 'from-yellow-400 to-green-600'
    }
  ];

  return (
    <div className="min-h-screen pt-24 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My Skills
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and digital marketing capabilities
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 20px 40px rgba(6, 182, 212, 0.3)'
              }}
              className="glass p-6 rounded-2xl hover:border-cyan-400/50 transition-all duration-300"
            >
              <div className="flex items-center mb-4">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  className={`w-16 h-16 bg-gradient-to-br ${skill.color} rounded-xl flex items-center justify-center text-2xl mr-4`}
                >
                  {skill.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-cyan-400">{skill.category}</h3>
              </div>
              
              <div className="space-y-2">
                {skill.items.map((item, itemIndex) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + itemIndex * 0.05 }}
                    className="flex items-center text-gray-300"
                  >
                    <motion.span
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.1 + itemIndex * 0.1 }}
                      className="w-2 h-2 bg-cyan-400 rounded-full mr-3"
                    />
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="glass p-8 rounded-2xl max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-cyan-400 mb-4">Always Learning</h3>
            <p className="text-gray-300 leading-relaxed">
              I'm constantly updating my skills to stay current with the latest technologies 
              and digital marketing trends. Whether it's a new framework, marketing tool, or 
              AI technology, I believe in continuous learning to provide the best solutions 
              for my clients.
            </p>
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-6 text-cyan-400 font-semibold"
            >
              Currently exploring advanced AI integration in web development
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;

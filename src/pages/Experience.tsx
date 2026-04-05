import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  const [counters, setCounters] = useState({
    years: 0,
    projects: 0,
    clients: 0,
    satisfaction: 0
  });

  useEffect(() => {
    const targetValues = {
      years: 2,
      projects: 10,
      clients: 10,
      satisfaction: 100
    };

    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = {
      years: targetValues.years / steps,
      projects: targetValues.projects / steps,
      clients: targetValues.clients / steps,
      satisfaction: targetValues.satisfaction / steps
    };

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      if (currentStep <= steps) {
        setCounters({
          years: Math.min(Math.floor(currentStep * increment.years), targetValues.years),
          projects: Math.min(Math.floor(currentStep * increment.projects), targetValues.projects),
          clients: Math.min(Math.floor(currentStep * increment.clients), targetValues.clients),
          satisfaction: Math.min(Math.floor(currentStep * increment.satisfaction), targetValues.satisfaction)
        });
      } else {
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  const stats = [
    {
      value: counters.years,
      suffix: '+',
      label: 'Years Experience',
      icon: '📅',
      color: 'from-blue-400 to-cyan-600'
    },
    {
      value: counters.projects,
      suffix: '+',
      label: 'Projects Completed',
      icon: '🚀',
      color: 'from-cyan-400 to-teal-600'
    },
    {
      value: counters.clients,
      suffix: '+',
      label: 'Happy Clients',
      icon: '😊',
      color: 'from-teal-400 to-green-600'
    },
    {
      value: counters.satisfaction,
      suffix: '%',
      label: 'Satisfaction',
      icon: '⭐',
      color: 'from-green-400 to-emerald-600'
    }
  ];

  const timeline = [
    {
      year: '2022 - Present',
      title: 'Full Stack Developer & Digital Marketer',
      company: 'Freelance',
      description: 'Developing modern web applications and managing digital marketing campaigns for various clients.',
      achievements: [
        'Built 10+ responsive websites using MERN stack',
        'Managed social media campaigns with 1000+ reach',
        'Optimized Google Ads campaigns for better ROI'
      ]
    },
    {
      year: '2021 - 2022',
      title: 'Junior Web Developer',
      company: 'Tech Startup',
      description: 'Assisted in developing and maintaining web applications using React and Node.js.',
      achievements: [
        'Contributed to 5+ client projects',
        'Improved website performance by 40%',
        'Implemented responsive design best practices'
      ]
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
            My Experience
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Track record of delivering quality web solutions and digital marketing results
          </p>
        </motion.div>

        {/* Animated Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass p-6 rounded-2xl text-center hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear", delay: index * 2 }}
                className={`w-16 h-16 mx-auto bg-gradient-to-br ${stat.color} rounded-full flex items-center justify-center text-2xl mb-4`}
              >
                {stat.icon}
              </motion.div>
              <motion.div
                key={`${stat.label}-${counters.years}-${counters.projects}-${counters.clients}-${counters.satisfaction}`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 100 }}
                className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2"
              >
                {stat.value}{stat.suffix}
              </motion.div>
              <p className="text-gray-300 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Timeline Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Career Journey</h2>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-cyan-400 to-blue-600"></div>
            
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.2 }}
                className={`flex items-center mb-12 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="w-full md:w-1/2 px-6">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="glass p-6 rounded-2xl hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
                  >
                    <div className="flex items-center mb-3">
                      <span className="text-cyan-400 font-semibold mr-3">{item.year}</span>
                      <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-cyan-400 mb-3">{item.company}</p>
                    <p className="text-gray-300 mb-4">{item.description}</p>
                    <ul className="space-y-1">
                      {item.achievements.map((achievement, achIndex) => (
                        <motion.li
                          key={achIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.8 + index * 0.2 + achIndex * 0.1 }}
                          className="flex items-center text-gray-400 text-sm"
                        >
                          <span className="text-cyan-400 mr-2">▶</span>
                          {achievement}
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
                
                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-cyan-400 rounded-full border-4 border-dark-blue"></div>
                
                <div className="hidden md:block w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills Progress Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Technical Proficiency</h2>
          
          <div className="space-y-6">
            {[
              { name: 'React.js', level: 90 },
              { name: 'Node.js', level: 85 },
              { name: 'Digital Marketing', level: 80 },
              { name: 'WordPress', level: 75 },
            ].map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 + index * 0.1 }}
                className="glass p-4 rounded-xl"
              >
                <div className="flex justify-between mb-2">
                  <span className="text-white font-semibold">{skill.name}</span>
                  <span className="text-cyan-400">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ delay: 1.2 + index * 0.1, duration: 1, ease: "easeOut" }}
                    className="bg-gradient-to-r from-cyan-400 to-blue-600 h-2 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Experience;

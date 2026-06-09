import React from 'react'
import { motion } from 'framer-motion'

function LearningHub() {
  const modules = [
    {
      level: 'Level 01: Core',
      duration: '4.5 hrs',
      title: 'Neural Network Fundamentals',
      desc: 'Learn the mathematical constructs behind forward propagation, backpropagation, and weights adjustment in neurons.',
      progress: 100,
      status: '100% COMPLETE',
      color: 'cyan'
    },
    {
      level: 'Level 02: Advanced',
      duration: '8.2 hrs',
      title: 'Transformer Model Architectures',
      desc: 'Understand how self-attention mechanisms and multi-head attention blocks revolutionized natural language parsing.',
      progress: 65,
      status: '65% ACTIVE',
      color: 'purple'
    },
    {
      level: 'Level 03: Expert',
      duration: '12.0 hrs',
      title: 'AGI & Reinforcement Loops',
      desc: 'Exploring policy gradients, Q-learning, and reward design configurations in simulated complex game environments.',
      progress: 15,
      status: '15% INITIALIZING',
      color: 'pink'
    }
  ]

  return (
    <section className="py-24 bg-cyber-dark" id="learning">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="font-sora text-3xl sm:text-5xl font-extrabold text-white mb-4">
            AI <span className="neon-gradient-text">Learning Hub</span>
          </h2>
          <p className="font-mono text-xs text-cyber-purple tracking-wider">UPGRADE YOUR COGNITIVE CAPACITY</p>
          <div className="h-0.5 w-24 bg-gradient-to-r from-cyber-purple to-cyber-cyan mx-auto mt-4"></div>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {modules.map((mod, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-panel p-6 rounded-xl border border-white/5"
            >
              <div className="flex justify-between items-center mb-4">
                <span className={`px-2 py-1 bg-cyber-${mod.color}/10 text-cyber-${mod.color} text-[9px] uppercase font-mono rounded border border-cyber-${mod.color}/25`}>
                  {mod.level}
                </span>
                <span className="font-mono text-[10px] text-slate-400">Duration: {mod.duration}</span>
              </div>
              
              <h3 className="font-sora text-lg font-bold text-white mb-2">{mod.title}</h3>
              <p className="font-inter text-xs text-slate-400 mb-6 leading-relaxed">{mod.desc}</p>
              
              <div className="space-y-2">
                <div className={`flex justify-between text-[9px] font-mono text-cyber-${mod.color}`}>
                  <span>MODULE STATUS</span>
                  <span>{mod.status}</span>
                </div>
                <div className="w-full bg-cyber-darker h-1.5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${mod.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className={`bg-cyber-${mod.color} h-full`}
                  ></motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LearningHub

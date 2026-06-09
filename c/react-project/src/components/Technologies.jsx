import React from 'react'
import { motion } from 'framer-motion'

function Technologies() {
  const cards = [
    {
      icon: 'neurology',
      title: 'Generative AI',
      desc: 'Architecting systems capable of generating multidimensional digital assets, codes, and interface layouts in milliseconds.',
      color: 'cyan'
    },
    {
      icon: 'visibility',
      title: 'Computer Vision',
      desc: 'Integrating multi-layered sensory pipelines that enable machine systems to scan, segment, and understand raw visual matrices.',
      color: 'purple'
    },
    {
      icon: 'terminal',
      title: 'NLP Systems',
      desc: 'Bridging human linguistic expressions with operational databases using contextual semantic understanding pipelines.',
      color: 'cyan'
    },
    {
      icon: 'precision_manufacturing',
      title: 'AI Robotics',
      desc: 'Structuring cognitive control units that allow physical robotics systems to safely navigate complex physical topographies.',
      color: 'purple'
    }
  ]

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 12 }
    }
  }

  return (
    <section className="py-24 bg-cyber-dark" id="tech">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="font-sora text-3xl sm:text-5xl font-extrabold text-white mb-4">
            Technological <span class="neon-gradient-text">Frontier</span>
          </h2>
          <p className="font-mono text-xs text-cyber-cyan tracking-wider">CORE PARADIGMS DEPLOYED</p>
          <div className="h-0.5 w-24 bg-gradient-to-r from-cyber-cyan to-cyber-purple mx-auto mt-4"></div>
        </div>

        {/* Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="glass-panel p-8 rounded-2xl relative overflow-hidden group border border-white/5"
            >
              <div className={`absolute top-0 right-0 w-24 h-24 bg-cyber-${card.color}/5 rounded-bl-full pointer-events-none`}></div>
              <span className={`material-symbols-outlined text-4xl text-cyber-${card.color} mb-6 block group-hover:scale-110 transition-transform duration-300`}>
                {card.icon}
              </span>
              <h3 className="font-sora text-xl font-bold text-white mb-4">{card.title}</h3>
              <p className="font-inter text-sm text-slate-400 leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Technologies

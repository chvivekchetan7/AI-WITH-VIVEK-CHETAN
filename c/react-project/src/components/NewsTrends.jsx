import React from 'react'
import { motion } from 'framer-motion'

function NewsTrends() {
  const articles = [
    {
      date: 'UPDATE // 09.06.2026',
      title: 'The Convergence of Quantum Compute and Neural Nets',
      desc: 'Recent trials confirm quantum hardware speeds up transformer optimization routines by an exponential coefficient.',
      img: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=400',
      color: 'cyan'
    },
    {
      date: 'UPDATE // 08.06.2026',
      title: 'Autonomous AI Swarms Redefine E-Commerce Frameworks',
      desc: 'Decentralized agents coordinate inventory logistics and price-point scaling dynamically without operators.',
      img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400',
      color: 'purple'
    }
  ]

  return (
    <section className="py-24 bg-cyber-darker/60" id="news">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="font-sora text-3xl sm:text-5xl font-extrabold text-white mb-4">
            Neural <span className="neon-gradient-text">News & Trends</span>
          </h2>
          <p className="font-mono text-xs text-cyber-cyan tracking-wider">LIVE TELEMETRY FROM GLOBAL MARKETS</p>
          <div className="h-0.5 w-24 bg-gradient-to-r from-cyber-cyan to-cyber-purple mx-auto mt-4"></div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map((art, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`glass-panel p-6 rounded-xl flex flex-col md:flex-row gap-6 hover:border-cyber-${art.color}/30 transition-all duration-300`}
            >
              <div className="w-full md:w-40 h-40 rounded-lg overflow-hidden shrink-0">
                <img 
                  src={art.img} 
                  className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500" 
                  alt="News abstract graphic"
                />
              </div>
              
              <div className="flex flex-col justify-between py-1">
                <div>
                  <span className={`font-mono text-[9px] text-cyber-${art.color}`}>{art.date}</span>
                  <h3 className="font-sora text-lg font-bold text-white mt-1 mb-2 leading-snug">{art.title}</h3>
                  <p className="font-inter text-xs text-slate-400 leading-relaxed">{art.desc}</p>
                </div>
                
                <a href="#about" className={`text-xs font-mono text-cyber-${art.color} flex items-center gap-1 mt-4 hover:underline`}>
                  READ TELEMETRY <span className="material-symbols-outlined text-xs">arrow_outward</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default NewsTrends

import React from 'react'
import { motion } from 'framer-motion'

function About() {
  return (
    <section className="py-24 relative overflow-hidden bg-cyber-darker/60" id="about">
      {/* Glow background */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyber-cyan/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Left Graphic */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-cyber-cyan/10 blur-3xl opacity-30 group-hover:opacity-60 transition-opacity duration-700"></div>
          <div className="glass-panel aspect-square rounded-2xl overflow-hidden relative border border-white/5 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark/80 via-transparent to-transparent z-10"></div>
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#00f2ff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
            
            <img 
              className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-700 scale-105 group-hover:scale-100" 
              alt="Cybernetic processor core, macro high-tech silicon" 
              src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800"
            />
            
            <div className="absolute bottom-6 left-6 z-20 font-mono text-[9px] text-cyber-cyan bg-cyber-darker/70 px-3 py-1.5 rounded border border-cyber-cyan/25 backdrop-blur-md">
              SYS CORE: VC-INTELLIGENCE-NODE-9
            </div>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-sora text-3xl sm:text-5xl font-extrabold tracking-tight mb-8 text-white">
            Deciphering Universal <br/>
            <span className="neon-gradient-text">Cognitive Intelligence</span>
          </h2>
          
          <p className="font-inter text-slate-400 mb-10 leading-relaxed font-light">
            Vivek Chetan engineers algorithms that bridge the void between raw computing potential and sentient user-facing application layers. Adapting complex statistics into beautiful interfaces.
          </p>

          <div className="space-y-6">
            <div className="p-6 glass-panel rounded-xl border-l-4 border-cyber-cyan relative overflow-hidden group">
              <h3 className="font-sora text-lg font-bold text-white mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-cyber-cyan">schema</span>
                <span>Adaptive Machine Learning</span>
              </h3>
              <p className="font-inter text-sm text-slate-400">
                Dynamic systems designed to ingest complex metrics, adjusting model parameters on-the-fly to adapt to immediate network fluctuations.
              </p>
            </div>

            <div className="p-6 glass-panel rounded-xl border-l-4 border-cyber-purple relative overflow-hidden group">
              <h3 className="font-sora text-lg font-bold text-white mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined text-cyber-purple">psychology_alt</span>
                <span>Deep Neural Synthesis</span>
              </h3>
              <p className="font-inter text-sm text-slate-400">
                Layered neural network models configured to synthesize assets, translate protocols, and emulate conversational intelligence.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

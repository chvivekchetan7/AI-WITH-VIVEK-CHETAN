import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function ToolsShowcase() {
  const [activeTab, setActiveTab] = useState('all')

  const tabs = [
    { id: 'all', label: 'ALL' },
    { id: 'text', label: 'TEXT' },
    { id: 'visual', label: 'VISUAL' },
    { id: 'code', label: 'CODE' }
  ]

  const tools = [
    {
      id: 'chatgpt',
      letter: 'C',
      tag: 'TEXT ENGINE',
      title: 'ChatGPT Integration',
      desc: 'Connecting advanced conversational API logic to automate support channels and database indexing workflows.',
      color: 'cyan',
      cat: 'text'
    },
    {
      id: 'midjourney',
      letter: 'M',
      tag: 'VISUAL SYNTH',
      title: 'Midjourney Pipeline',
      desc: 'Custom visual pipelines for game designing, promotional materials, and UI/UX theme styling generation.',
      color: 'purple',
      cat: 'visual'
    },
    {
      id: 'copilot',
      letter: 'G',
      tag: 'DEV AGENT',
      title: 'Copilot Automation',
      desc: 'Deploying custom workspace AI compilers that auto-document, test, and write structural codebase elements.',
      color: 'cyan',
      cat: 'code'
    }
  ]

  const filteredTools = tools.filter(tool => activeTab === 'all' || tool.cat === activeTab)

  return (
    <section className="py-24 bg-cyber-darker/60" id="tools">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="font-sora text-3xl sm:text-5xl font-extrabold text-white mb-4">
              Neural <span className="neon-gradient-text">Utility Hub</span>
            </h2>
            <p className="font-inter text-slate-400">High-efficiency utility stacks configured for immediate deployment.</p>
          </div>
          
          {/* Tab buttons */}
          <div className="flex gap-2 bg-cyber-dark/80 p-1.5 rounded-lg border border-white/5 font-mono text-xs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-2 rounded-md transition-all duration-300 relative ${
                  activeTab === tab.id
                    ? 'text-cyber-cyan font-bold'
                    : 'text-slate-400 hover:text-cyber-cyan'
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-cyber-cyan/10 border border-cyber-cyan/20 rounded-md z-0"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tools list */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredTools.map((tool) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={tool.id}
                className={`glass-panel p-1 rounded-2xl border border-cyber-${tool.color}/20 group hover:border-cyber-${tool.color}/50`}
              >
                <div className="p-8 h-full bg-[#0b0813]/85 rounded-xl flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <div className={`w-12 h-12 rounded-lg bg-cyber-${tool.color}/10 flex items-center justify-center text-cyber-${tool.color} font-bold text-2xl border border-cyber-${tool.color}/35`}>
                        {tool.letter}
                      </div>
                      <span className={`px-3 py-1 bg-cyber-${tool.color}/10 text-cyber-${tool.color} text-[10px] uppercase font-mono tracking-wider rounded border border-cyber-${tool.color}/20`}>
                        {tool.tag}
                      </span>
                    </div>
                    
                    <h3 className="font-sora text-xl font-bold text-white mb-2">{tool.title}</h3>
                    <p className="font-inter text-sm text-slate-400 mb-6 leading-relaxed">{tool.desc}</p>
                  </div>
                  
                  <a className={`text-cyber-${tool.color} font-mono text-xs flex items-center gap-2 group-hover:translate-x-2 transition-transform duration-300`} href="#form">
                    Deploy Node <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

export default ToolsShowcase

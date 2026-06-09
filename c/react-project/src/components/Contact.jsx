import React, { useState } from 'react'

function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    const emailText = "chvivekchetan@gmail.com"
    navigator.clipboard.writeText(emailText).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 3000)
    })
  }

  return (
    <section className="py-24 bg-cyber-dark border-t border-white/5" id="contact">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="glass-panel p-8 md:p-12 rounded-2xl relative overflow-hidden inline-block w-full">
          {/* Corner glow decorators */}
          <div className="absolute -top-12 -left-12 w-32 h-32 bg-cyber-cyan/10 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-cyber-purple/10 rounded-full blur-2xl"></div>

          <span className="material-symbols-outlined text-4xl text-cyber-purple mb-4">mail</span>
          <h2 class="font-sora text-2xl sm:text-4xl font-extrabold text-white mb-6">Direct Channel Communication</h2>
          
          <div className="space-y-4 max-w-lg mx-auto">
            <p className="font-inter text-slate-400 text-sm sm:text-base leading-relaxed">
              If you want a customised website, contact me at:
            </p>
            <div className="flex items-center justify-center gap-3">
              <a href="mailto:chvivekchetan@gmail.com" className="font-mono text-lg sm:text-2xl font-bold text-cyber-cyan hover:text-cyber-purple transition-all duration-300">
                chvivekchetan@gmail.com
              </a>
              <button 
                onClick={copyEmail}
                className="w-8 h-8 rounded-full bg-cyber-cyan/15 hover:bg-cyber-cyan/35 text-cyber-cyan flex items-center justify-center transition-all" 
                title="Copy Email"
              >
                <span className="material-symbols-outlined text-sm">
                  {copied ? 'check' : 'content_copy'}
                </span>
              </button>
            </div>
            {copied && (
              <div className="text-[10px] font-mono text-cyber-cyan animate-pulse">
                EMAIL PROTOCOL COPIED TO SYSTEM CLIPBOARD
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

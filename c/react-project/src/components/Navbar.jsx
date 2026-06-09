import React, { useState } from 'react'

function Navbar({ darkMode, setDarkMode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { label: '01. ABOUT AI', href: '#about' },
    { label: '02. TECHNOLOGIES', href: '#tech' },
    { label: '03. TOOLS', href: '#tools' },
    { label: '04. EDUCATION', href: '#learning' },
    { label: '05. METRICS', href: '#metrics' },
    { label: '06. REQUEST', href: '#form' },
    { label: '07. CONTACT', href: '#contact' },
  ]

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0b0813]/50 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 h-20">
        {/* Logo */}
        <a href="#" className="font-sora text-xl md:text-2xl font-extrabold neon-gradient-text tracking-tight flex items-center gap-2">
          <span className="material-symbols-outlined text-cyber-cyan animate-pulse">grain</span>
          <span>Vivek Chetan</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex gap-8 items-center">
          {navLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              className={`font-mono text-xs ${
                idx === 0 ? 'text-cyber-cyan' : 'text-slate-400'
              } hover:text-cyber-cyan transition-all duration-300`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-cyber-cyan hover:text-cyber-purple transition-all duration-300"
          >
            <span className="material-symbols-outlined">
              {darkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 rounded-full glass-panel flex items-center justify-center text-slate-200"
          >
            <span className="material-symbols-outlined">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden w-full bg-[#0b0813] border-b border-cyber-cyan/20 px-6 py-6 space-y-4 font-mono text-sm">
          {navLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-400 hover:text-cyber-cyan"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

export default Navbar

import React from 'react'

function Footer() {
  return (
    <footer className="bg-cyber-darker text-slate-400 border-t border-cyber-cyan/10 py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Col 1 */}
        <div className="md:col-span-2 space-y-4">
          <div className="font-sora text-xl font-extrabold text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-cyber-cyan">grain</span>
            <span>Vivek Chetan</span>
          </div>
          <p className="font-inter text-xs text-slate-500 max-w-sm leading-relaxed">
            The intersection of structural programming, machine interfaces, and sentient graphics systems. Shaping digital realities one pixel at a time.
          </p>
          <div className="flex gap-4 pt-4">
            <a href="#" className="w-8 h-8 rounded-full border border-white/10 hover:border-cyber-cyan hover:text-cyber-cyan flex items-center justify-center transition-all">
              <span className="material-symbols-outlined text-sm">share</span>
            </a>
            <a href="#" className="w-8 h-8 rounded-full border border-white/10 hover:border-cyber-purple hover:text-cyber-purple flex items-center justify-center transition-all">
              <span className="material-symbols-outlined text-sm">terminal</span>
            </a>
            <a href="#" class="w-8 h-8 rounded-full border border-white/10 hover:border-cyber-cyan hover:text-cyber-cyan flex items-center justify-center transition-all">
              <span className="material-symbols-outlined text-sm">alternate_email</span>
            </a>
          </div>
        </div>

        {/* Col 2 */}
        <div>
          <h4 className="font-mono text-xs text-white uppercase tracking-wider mb-6">NAVIGATION</h4>
          <ul className="space-y-3 font-inter text-xs">
            <li><a className="hover:text-cyber-cyan transition-colors" href="#about">About Architecture</a></li>
            <li><a className="hover:text-cyber-cyan transition-colors" href="#tech">Technologies Frontier</a></li>
            <li><a className="hover:text-cyber-cyan transition-colors" href="#tools">Neural Utilities</a></li>
            <li><a className="hover:text-cyber-cyan transition-colors" href="#learning">Learning Hub</a></li>
          </ul>
        </div>

        {/* Col 3 */}
        <div>
          <h4 className="font-mono text-xs text-white uppercase tracking-wider mb-6">DIRECT PROTOCOL</h4>
          <div className="space-y-3 font-mono text-xs text-slate-500">
            <p className="text-cyber-cyan">chvivekchetan@gmail.com</p>
            <p>Silicon Valley Ecosystem</p>
            <p>Subgrid: V-2026 Proto-City</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="font-mono text-[9px] text-slate-600">
          © 2026 VIVEK CHETAN — THE FUTURE OF COGNITIVE SYSTEM INTERFACES
        </div>
        <div className="flex gap-6 font-mono text-[9px] text-slate-600">
          <a className="hover:text-cyber-cyan transition-colors" href="#">PRIVACY PARADIGM</a>
          <a className="hover:text-cyber-cyan transition-colors" href="#">TERMS OF SYNTHESIS</a>
          <a className="hover:text-cyber-cyan transition-colors" href="#">COOKIES POLICY</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer

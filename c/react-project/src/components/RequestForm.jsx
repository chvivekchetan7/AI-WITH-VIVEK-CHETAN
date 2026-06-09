import React, { useState } from 'react'

function RequestForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    category: '',
    type: '',
    description: '',
    budget: ''
  })
  
  const [feedback, setFeedback] = useState('')

  const handleInputChange = (e) => {
    const { id, value } = e.target
    setFormData(prev => ({
      ...prev,
      [id]: value
    }))
  }

  const handleBudgetChange = (value) => {
    setFormData(prev => ({
      ...prev,
      budget: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Form feedback log simulation
    setFeedback(`
      >> VERIFYING IDENTIFICATION SECURITY PROTOCOLS... [SUCCESS]
      >> COMPILATION STATUS: VALIDATED
      >> DISPATCHING MANIFEST:
         Client: ${formData.name} | Category: ${formData.category} | Allocation: ${formData.budget}
      >> SYSTEM LOG: REQUEST INITIALIZED. VIVEK CHETAN WILL RESPOND TO EMAIL [${formData.email}] WITHIN 12 HOURS.
    `)

    // Reset Form
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      category: '',
      type: '',
      description: '',
      budget: ''
    })
  }

  return (
    <section className="py-24 bg-cyber-darker/60" id="form">
      <div className="max-w-4xl mx-auto px-6">
        <div className="glass-panel p-8 md:p-12 rounded-3xl border-t border-t-cyber-cyan/20 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-1 bg-gradient-to-l from-cyber-cyan to-cyber-purple"></div>
          <div className="absolute top-0 left-0 p-4 font-mono text-[9px] text-cyber-cyan/40">SYSTEM://INJECT_FORM_ROUTINE</div>
          
          <div className="text-center mb-12 pt-4">
            <span className="material-symbols-outlined text-4xl text-cyber-cyan mb-2">settings_input_component</span>
            <h2 className="font-sora text-2xl sm:text-4xl font-extrabold text-white mb-2">Architect Your Custom Solution</h2>
            <p className="font-inter text-slate-400 text-sm">Submit your requirements to launch custom AI website development and optimization.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Client Name & Email */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="relative">
                <input 
                  type="text" 
                  id="name" 
                  required 
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-cyber-darker/60 border-b border-white/10 focus:border-cyber-cyan focus:ring-0 text-white font-inter py-3 px-4 rounded-t-lg transition-all placeholder-transparent peer" 
                  placeholder="Operator Name" 
                />
                <label htmlFor="name" className="absolute left-4 top-3 font-mono text-[10px] text-slate-500 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-cyber-cyan peer-focus:text-[9px] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-cyber-cyan peer-[:not(:placeholder-shown)]:text-[9px]">CLIENT NAME</label>
              </div>
              <div className="relative">
                <input 
                  type="email" 
                  id="email" 
                  required 
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-cyber-darker/60 border-b border-white/10 focus:border-cyber-cyan focus:ring-0 text-white font-inter py-3 px-4 rounded-t-lg transition-all placeholder-transparent peer" 
                  placeholder="Protocol" 
                />
                <label htmlFor="email" className="absolute left-4 top-3 font-mono text-[10px] text-slate-500 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-cyber-cyan peer-focus:text-[9px] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-cyber-cyan peer-[:not(:placeholder-shown)]:text-[9px]">EMAIL ADDRESS</label>
              </div>
            </div>

            {/* Phone & Address */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="relative">
                <input 
                  type="tel" 
                  id="phone" 
                  required 
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full bg-cyber-darker/60 border-b border-white/10 focus:border-cyber-cyan focus:ring-0 text-white font-inter py-3 px-4 rounded-t-lg transition-all placeholder-transparent peer" 
                  placeholder="Signal Link" 
                />
                <label htmlFor="phone" className="absolute left-4 top-3 font-mono text-[10px] text-slate-500 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-cyber-cyan peer-focus:text-[9px] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-cyber-cyan peer-[:not(:placeholder-shown)]:text-[9px]">PHONE NUMBER</label>
              </div>
              <div className="relative">
                <input 
                  type="text" 
                  id="address" 
                  required 
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full bg-cyber-darker/60 border-b border-white/10 focus:border-cyber-cyan focus:ring-0 text-white font-inter py-3 px-4 rounded-t-lg transition-all placeholder-transparent peer" 
                  placeholder="Vector Location" 
                />
                <label htmlFor="address" className="absolute left-4 top-3 font-mono text-[10px] text-slate-500 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-cyber-cyan peer-focus:text-[9px] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-cyber-cyan peer-[:not(:placeholder-shown)]:text-[9px]">PHYSICAL ADDRESS</label>
              </div>
            </div>

            {/* Category & Type */}
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="block font-mono text-[10px] text-slate-500 mb-2">WEBSITE CATEGORY</label>
                <select 
                  id="category" 
                  required 
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full bg-cyber-darker/60 border border-white/10 focus:border-cyber-cyan focus:ring-0 text-white rounded-lg py-3 px-4 font-inter text-sm"
                >
                  <option value="" disabled>Select Category</option>
                  <option value="AI Startup">AI Startup / Tech Ecosystem</option>
                  <option value="SaaS Platform">SaaS Product / Dashboard</option>
                  <option value="E-commerce">Futuristic E-Commerce</option>
                  <option value="Creative Portfolio">Creative Developer Portfolio</option>
                  <option value="Web3 Decentralized">Web3 Decentralized Application</option>
                </select>
              </div>
              <div>
                <label className="block font-mono text-[10px] text-slate-500 mb-2">TYPE OF WEBSITE NEEDED</label>
                <select 
                  id="type" 
                  required 
                  value={formData.type}
                  onChange={handleInputChange}
                  className="w-full bg-cyber-darker/60 border border-white/10 focus:border-cyber-cyan focus:ring-0 text-white rounded-lg py-3 px-4 font-inter text-sm"
                >
                  <option value="" disabled>Select Type</option>
                  <option value="Single Page App">Single Page App (SPA) + Shaders</option>
                  <option value="Multi-page Hub">Multi-page Portal Hub</option>
                  <option value="WebGL Dynamic">Interactive WebGL Experience</option>
                  <option value="Consulting Custom">Custom Enterprise Build</option>
                </select>
              </div>
            </div>

            {/* Budget Range & Description */}
            <div className="grid md:grid-cols-1 gap-8">
              <div>
                <label className="block font-mono text-[10px] text-slate-500 mb-2">BUDGET RANGE (RESOURCE ALLOCATION)</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {['1.5k-5k', '5k-15k', '15k-30k', '30k+'].map(val => (
                    <label 
                      key={val} 
                      className={`border rounded-lg p-3 text-center cursor-pointer hover:border-cyber-cyan hover:bg-cyber-cyan/5 transition-all block relative ${
                        formData.budget === val ? 'border-cyber-cyan bg-cyber-cyan/5' : 'border-white/10'
                      }`}
                    >
                      <input 
                        type="radio" 
                        name="budget" 
                        required 
                        checked={formData.budget === val}
                        onChange={() => handleBudgetChange(val)}
                        className="sr-only" 
                      />
                      <span className={`font-mono text-xs block ${
                        formData.budget === val ? 'text-cyber-cyan' : 'text-slate-300'
                      }`}>
                        {val === '30k+' ? '$30K+ (Enterprise)' : `$${val.replace('k', 'K').replace('-', ' - $')}`}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="relative">
                <textarea 
                  id="description" 
                  required 
                  rows="4" 
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full bg-cyber-darker/60 border-b border-white/10 focus:border-cyber-cyan focus:ring-0 text-white font-inter py-3 px-4 rounded-t-lg transition-all placeholder-transparent peer" 
                  placeholder="Manifest"
                ></textarea>
                <label htmlFor="description" className="absolute left-4 top-3 font-mono text-[10px] text-slate-500 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-cyber-cyan peer-focus:text-[9px] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-cyber-cyan peer-[:not(:placeholder-shown)]:text-[9px]">PROJECT DESCRIPTION & SPECIFICATIONS</label>
              </div>
            </div>

            {/* validation output */}
            {feedback && (
              <div className="whitespace-pre-line font-mono text-xs text-cyber-cyan p-4 border border-cyber-cyan/20 bg-cyber-cyan/5 rounded">
                {feedback}
              </div>
            )}

            {/* Submit Button */}
            <div className="text-center pt-4">
              <button type="submit" className="btn-cyber px-16 py-5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider text-cyber-dark w-full sm:w-auto">
                INITIALIZE REQUEST ROUTINE
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default RequestForm

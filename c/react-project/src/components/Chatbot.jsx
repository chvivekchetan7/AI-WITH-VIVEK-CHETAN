import React, { useState, useRef, useEffect } from 'react'

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Greeting Operator. I am the cognitive intelligence node of Vivek Chetan's workspace. What paradigm shall we explore?"
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef(null)

  const quickQueries = [
    { label: 'Who is Vivek?', text: 'Who is Vivek Chetan?' },
    { label: 'Request Site', text: 'How to build a website?' },
    { label: 'Tech Stack', text: 'Explore tech stack' }
  ]

  const handleSend = (text) => {
    if (!text.trim()) return

    setMessages(prev => [...prev, { sender: 'user', text }])
    
    setTimeout(() => {
      const reply = getBotResponse(text)
      setMessages(prev => [...prev, { sender: 'bot', text: reply }])
    }, 600)
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    handleSend(inputValue)
    setInputValue('')
  }

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages])

  const getBotResponse = (text) => {
    const lower = text.toLowerCase()
    if (lower.includes('who is') || lower.includes('vivek')) {
      return "Vivek Chetan is a premium AI architect specializing in high-performance web systems, custom WebGL visual pipelines, and AGI software engineering."
    }
    if (lower.includes('build') || lower.includes('website') || lower.includes('cost') || lower.includes('request')) {
      return "To build a custom AI website, please fill out the 'Architect Your Solution' request form on this page, or send details to chvivekchetan@gmail.com."
    }
    if (lower.includes('stack') || lower.includes('technology') || lower.includes('use')) {
      return "This system is built utilizing React.js, Next.js, Tailwind CSS grid frameworks, and Framer Motion animations for fluid user interaction layers."
    }
    if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
      return "Hello Operator! I am online. Ready to discuss AGI paradigms, web architectures, or developer telemetry."
    }
    return "Query logged. My cognitive subroutines recommend submitting a project request form or emailing Vivek directly at chvivekchetan@gmail.com."
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Glow bubble */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-cyber-cyan to-cyber-purple flex items-center justify-center text-cyber-dark shadow-[0_0_20px_rgba(0,242,255,0.4)] hover:scale-105 active:scale-95 transition-all duration-300 relative group"
      >
        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-cyber-cyan to-cyber-purple blur-md opacity-40 group-hover:opacity-80 transition-opacity"></span>
        <span className="material-symbols-outlined text-2xl relative z-10">
          {isOpen ? 'close' : 'smart_toy'}
        </span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-80 sm:w-96 glass-panel rounded-2xl border border-cyber-cyan/30 shadow-[0_15px_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col h-[480px]">
          {/* Header */}
          <div className="bg-gradient-to-r from-cyber-darker via-cyber-dark to-cyber-darker px-4 py-3 border-b border-cyber-cyan/20 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyber-cyan animate-pulse"></span>
              <span className="font-mono text-[10px] text-cyber-cyan font-bold">VC-BOT CORE V1.2</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white transition-colors">
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 font-inter text-xs bg-cyber-darker/80 scrollbar-thin">
            {messages.map((msg, idx) => (
              <div 
                key={idx}
                className={`flex gap-2 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border ${
                  msg.sender === 'user' 
                    ? 'bg-cyber-purple/15 border-cyber-purple/35 text-cyber-purple' 
                    : 'bg-cyber-cyan/15 border-cyber-cyan/35 text-cyber-cyan'
                }`}>
                  <span className="material-symbols-outlined text-xs">
                    {msg.sender === 'user' ? 'person' : 'smart_toy'}
                  </span>
                </div>
                
                <div className={`p-3 rounded-lg border ${
                  msg.sender === 'user' 
                    ? 'bg-cyber-purple/10 border-cyber-purple/20 text-slate-300' 
                    : 'bg-cyber-dark border-white/5 text-slate-300'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Chips */}
          <div className="px-4 py-2 border-t border-white/5 flex gap-2 overflow-x-auto scrollbar-none shrink-0 bg-cyber-dark/40">
            {quickQueries.map((q, idx) => (
              <button 
                key={idx}
                onClick={() => handleSend(q.text)}
                className="px-3 py-1 bg-cyber-cyan/5 hover:bg-cyber-cyan/10 border border-cyber-cyan/20 text-cyber-cyan text-[9px] font-mono rounded shrink-0 transition-colors"
              >
                {q.label}
              </button>
            ))}
          </div>

          {/* Input form */}
          <form onSubmit={handleFormSubmit} className="p-3 border-t border-white/5 flex gap-2 items-center bg-cyber-dark">
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              required 
              className="flex-1 bg-cyber-darker border border-white/10 rounded-lg py-2 px-3 text-white text-xs focus:ring-cyber-cyan focus:border-cyber-cyan" 
              placeholder="Signal query..." 
              autoComplete="off" 
            />
            <button type="submit" className="w-8 h-8 rounded-lg bg-cyber-cyan text-cyber-dark flex items-center justify-center shrink-0 hover:bg-cyber-purple hover:text-white transition-all">
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </form>
        </div>
      )}
    </div>
  )
}

export default Chatbot

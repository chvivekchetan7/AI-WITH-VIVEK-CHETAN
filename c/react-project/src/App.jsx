import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Technologies from './components/Technologies'
import ToolsShowcase from './components/ToolsShowcase'
import LearningHub from './components/LearningHub'
import NewsTrends from './components/NewsTrends'
import Dashboard from './components/Dashboard'
import RequestForm from './components/RequestForm'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'
import ParticlesBackground from './components/ParticlesBackground'
import CursorGlow from './components/CursorGlow'

function App() {
  const [loading, setLoading] = useState(true)
  const [darkMode, setDarkMode] = useState(true)
  const [activeTab, setActiveTab] = useState('all')
  const [bootConsole, setBootConsole] = useState([])
  const [bootProgress, setBootProgress] = useState(0)

  // System Boot Sequence
  useEffect(() => {
    const bootLines = [
      "SYSTEM INITIALIZE PROMPT: OK",
      "READING LOCAL PARADIGMS...",
      "INITIALIZING NEURAL NETS [OK]",
      "SETTING SHADER MATRICES [OK]",
      "CONFIGURING GPU CORE BUFFERS [OK]",
      "LOADING ASSETS FOR OPERATOR: VIVEK CHETAN...",
      "ENABLING CURSOR GLOW EMITTERS [OK]",
      "PREPARING DYNAMIC CHARTS METRIC PIPELINES [OK]",
      "SYSTEM STATUS: 100% STABLE",
      "DEPLOYING WEB PORTAL..."
    ]

    let currentLine = 0
    const executeBoot = () => {
      if (currentLine < bootLines.length) {
        setBootConsole(prev => [...prev, bootLines[currentLine]])
        currentLine++
        setBootProgress(Math.round((currentLine / bootLines.length) * 100))
        setTimeout(executeBoot, 150 + Math.random() * 200)
      } else {
        setTimeout(() => setLoading(false), 500)
      }
    }
    
    const timer = setTimeout(executeBoot, 500)
    return () => clearTimeout(timer)
  }, [])

  // Dark/Light Mode Side Effects
  useEffect(() => {
    const root = window.document.documentElement
    if (darkMode) {
      root.classList.add('dark')
      root.classList.remove('light')
      document.body.style.backgroundColor = '#0b0813'
      document.body.style.color = '#f1f5f9'
    } else {
      root.classList.add('light')
      root.classList.remove('dark')
      document.body.style.backgroundColor = '#f8fafc'
      document.body.style.color = '#1e293b'
    }
  }, [darkMode])

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#050308] z-[9999] flex flex-col justify-center items-center font-mono text-[#00f2ff] p-6">
        <div className="w-full max-w-lg flex flex-col gap-4">
          <div className="text-2xl font-bold flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined animate-spin text-3xl">sync_saved_locally</span>
            <span>SYSTEM ARCHITECTURE BOOT</span>
          </div>
          <div className="text-xs space-y-2 border border-cyber-cyan/30 bg-[#050308] p-4 rounded h-64 overflow-y-auto scrollbar-thin">
            {bootConsole.map((line, idx) => (
              <div key={idx} className="text-green-400">
                &gt;&gt; {line}
              </div>
            ))}
          </div>
          <div className="w-full bg-black/40 border border-cyber-cyan/20 h-4 rounded-full overflow-hidden relative">
            <div 
              className="h-full bg-gradient-to-r from-cyber-cyan to-cyber-purple transition-all duration-100 ease-out shadow-[0_0_10px_#00f2ff]"
              style={{ width: `${bootProgress}%` }}
            ></div>
          </div>
          <div className="flex justify-between items-center text-xs text-cyber-cyan/85">
            <span>OPERATOR: VIVEK CHETAN</span>
            <span>{bootProgress}%</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen">
      {/* Visual Ambient Overlays */}
      <CursorGlow />
      <div className="scanlines"></div>
      <ParticlesBackground />

      {/* Structured Sections */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Hero />
      <About />
      <Technologies />
      <ToolsShowcase activeTab={activeTab} setActiveTab={setActiveTab} />
      <LearningHub />
      <NewsTrends />
      <Dashboard darkMode={darkMode} />
      <RequestForm />
      <Contact />
      <Footer />
      <Chatbot />
    </div>
  )
}

export default App

import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

function Hero() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
    if (!gl) return

    const syncSize = () => {
      const w = canvas.clientWidth || 800
      const h = canvas.clientHeight || 600
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
    }

    syncSize()
    window.addEventListener('resize', syncSize)

    const vs = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `

    const fs = `
      precision highp float;
      varying vec2 v_texCoord;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;
      uniform float u_isLightMode;

      void main() {
        vec2 uv = v_texCoord;
        vec2 mouseNormal = u_mouse / u_resolution;
        float t = u_time * 0.15;
        
        vec3 baseDark = vec3(0.04, 0.02, 0.08);
        vec3 baseLight = vec3(0.97, 0.98, 1.0);
        vec3 color = mix(baseDark, baseLight, u_isLightMode);
        
        for(float i = 1.0; i < 4.0; i++) {
          uv.x += sin(uv.y * 2.5 * i + t) * 0.08;
          uv.y += cos(uv.x * 2.5 * i + t) * 0.08;
          float dist = length(uv - mouseNormal);
          float glow = 0.003 / (dist * dist + 0.001);
          
          vec3 glowColor = mix(vec3(0.0, 0.95, 1.0), vec3(0.71, 0.0, 0.97), sin(t) * 0.5 + 0.5);
          color += glowColor * glow * (0.8 / i) * (1.0 - u_isLightMode * 0.5);
        }
        
        vec2 grid = fract(uv * 18.0);
        float line = smoothstep(0.025, 0.0, abs(grid.x - 0.5)) + smoothstep(0.025, 0.0, abs(grid.y - 0.5));
        
        vec3 lineColor = mix(vec3(0.5, 0.0, 0.8), vec3(0.7, 0.8, 0.9), u_isLightMode);
        color += lineColor * line * (0.06 - u_isLightMode * 0.03);
        
        gl_FragColor = vec4(color, 1.0);
      }
    `

    const createShader = (type, src) => {
      const s = gl.createShader(type)
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }

    const prog = gl.createProgram()
    gl.attachShader(prog, createShader(gl.VERTEX_SHADER, vs))
    gl.attachShader(prog, createShader(gl.FRAGMENT_SHADER, fs))
    gl.linkProgram(prog)
    gl.useProgram(prog)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW)

    const posLoc = gl.getAttribLocation(prog, 'a_position')
    gl.enableVertexAttribArray(posLoc)
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

    const uTime = gl.getUniformLocation(prog, 'u_time')
    const uRes = gl.getUniformLocation(prog, 'u_resolution')
    const uMouse = gl.getUniformLocation(prog, 'u_mouse')
    const uLightMode = gl.getUniformLocation(prog, 'u_isLightMode')

    let mouse = { x: canvas.width / 2, y: canvas.height / 2 }
    const onMouseMove = (e) => {
      const r = canvas.getBoundingClientRect()
      const nx = (e.clientX - r.left) / r.width
      const ny = 1.0 - (e.clientY - r.top) / r.height
      mouse.x = nx * canvas.width
      mouse.y = ny * canvas.height
    }

    window.addEventListener('mousemove', onMouseMove)

    let reqId
    const draw = (t) => {
      syncSize()
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform1f(uTime, t * 0.001)
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform2f(uMouse, mouse.x, mouse.y)
      
      const isLight = document.documentElement.classList.contains('light') ? 1.0 : 0.0
      gl.uniform1f(uLightMode, isLight)

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      reqId = requestAnimationFrame(draw)
    }
    
    draw(0)

    return () => {
      window.removeEventListener('resize', syncSize)
      window.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(reqId)
    }
  }, [])

  return (
    <header className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-cyber-darker">
      {/* WebGL background */}
      <div className="absolute inset-0 w-full h-full z-0 opacity-40 mix-blend-screen">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center pt-12">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-block px-4 py-1 border border-cyber-cyan/30 rounded-full bg-cyber-cyan/5 backdrop-blur-md animate-pulse-slow"
        >
          <span className="font-mono text-xs text-cyber-cyan uppercase tracking-widest">Sentient Architecture 3.0</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-sora text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight text-white"
        >
          <span className="glitch-text block" data-text="The Future of AI">The Future of AI</span>
          <span className="neon-gradient-text block">Engineered with Precision</span>
        </motion.h1>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-inter text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-light"
        >
          High-fidelity neural network interfaces, production-grade AGI engineering, and autonomous ecosystem integration. Architecting the next century of digital cognition.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <a className="btn-cyber px-8 py-4 rounded-lg font-mono text-xs text-cyber-dark font-bold uppercase tracking-wider w-full sm:w-auto text-center" href="#form">
            Initialize Request
          </a>
          <a className="glass-panel px-8 py-4 rounded-lg font-mono text-xs text-cyber-cyan border border-cyber-cyan/20 w-full sm:w-auto text-center hover:bg-cyber-cyan/5 transition-all" href="#tools">
            Deploy AI Tools
          </a>
        </motion.div>
      </div>

      {/* Floating Cards */}
      <div className="hidden lg:block absolute bottom-12 left-12 z-20 animate-float">
        <div className="glass-panel p-6 w-64 rounded-xl border-l-4 border-cyber-cyan hologram-card">
          <div className="font-mono text-[10px] text-slate-400 mb-2">NEURAL NETWORK LATENCY</div>
          <div className="font-sora text-3xl text-cyber-cyan font-bold">1.8ms</div>
          <div className="w-full h-1 bg-cyber-dark/40 mt-4 relative overflow-hidden rounded-full">
            <div className="absolute h-full bg-cyber-cyan w-4/5 animate-pulse"></div>
          </div>
          <div className="font-mono text-[9px] text-cyber-cyan/70 mt-2">DOCKER NODE: VC-AGI-09</div>
        </div>
      </div>

      <div className="hidden lg:block absolute bottom-24 right-12 z-20 animate-float" style={{ animationDelay: '2s' }}>
        <div className="glass-panel p-6 w-64 rounded-xl border-r-4 border-cyber-purple hologram-card">
          <div className="font-mono text-[10px] text-slate-400 mb-2">AGI PROGRESSION RATE</div>
          <div className="flex items-end gap-2">
            <div class="font-sora text-3xl text-cyber-purple font-bold">92.4%</div>
            <div className="font-mono text-[9px] text-cyber-purple mb-1 animate-pulse">OPTIMIZED</div>
          </div>
          <div className="mt-4 flex gap-1 h-8 items-end">
            <div className="w-3 bg-cyber-purple/10 h-3 rounded-sm"></div>
            <div className="w-3 bg-cyber-purple/30 h-5 rounded-sm"></div>
            <div className="w-3 bg-cyber-purple/60 h-7 rounded-sm"></div>
            <div className="w-3 bg-cyber-purple h-8 rounded-sm animate-bounce"></div>
            <div className="w-3 bg-cyber-purple/40 h-4 rounded-sm"></div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Hero

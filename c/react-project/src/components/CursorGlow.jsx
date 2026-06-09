import React, { useEffect, useState } from 'react'

function CursorGlow() {
  const [coords, setCoords] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCoords({ x: e.clientX, y: e.clientY })
      if (!visible) setVisible(true)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [visible])

  if (!visible) return null

  return (
    <div 
      className="hidden md:block fixed w-[500px] height-[500px] rounded-full pointer-events-none z-[9] mix-blend-screen transition-all duration-75 ease-out"
      style={{
        left: `${coords.x}px`,
        top: `${coords.y}px`,
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(0, 242, 255, 0.08) 0%, rgba(182, 0, 248, 0.03) 50%, transparent 100%)',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none'
      }}
    />
  )
}

export default CursorGlow

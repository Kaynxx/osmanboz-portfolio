import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window
    if (isTouchDevice) return

    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      setVisible(true)
    }

    const handleOver = (e) => {
      if (e.target.closest('a, button, [role="button"], input, textarea, .cursor-pointer')) {
        setHovering(true)
      } else {
        setHovering(false)
      }
    }

    const handleLeave = () => setVisible(false)

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', handleOver)
    window.addEventListener('mouseout', handleLeave)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', handleOver)
      window.removeEventListener('mouseout', handleLeave)
    }
  }, [])

  if (!visible) return null

  return (
    <>
      <div
        className="fixed z-[9999] pointer-events-none rounded-full mix-blend-difference transition-transform duration-100"
        style={{
          left: pos.x - 4,
          top: pos.y - 4,
          width: 8,
          height: 8,
          backgroundColor: 'white',
          transform: hovering ? 'scale(3)' : 'scale(1)',
        }}
      />
      <div
        className="fixed z-[9998] pointer-events-none rounded-full border border-white/30 transition-all duration-300"
        style={{
          left: pos.x - 20,
          top: pos.y - 20,
          width: 40,
          height: 40,
          transform: hovering ? 'scale(1.8)' : 'scale(1)',
          opacity: hovering ? 0.5 : 0.3,
        }}
      />
    </>
  )
}

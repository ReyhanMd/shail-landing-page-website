import { useEffect, useState } from 'react'

export function CursorTracker() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Only enable on devices with a fine pointer (mouse/trackpad)
    if (!window.matchMedia('(pointer: fine)').matches) return

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
      if (!visible) setVisible(true)
    }

    const handleMouseOver = (e) => {
      const target = e.target.closest('button, a, [data-hover-glow="true"], input, textarea, select')
      if (target) {
        setHovering(true)
      } else {
        setHovering(false)
      }
    }

    const handleMouseLeaveWindow = () => {
      setVisible(false)
    }

    const handleMouseEnterWindow = () => {
      setVisible(true)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseleave', handleMouseLeaveWindow)
    document.addEventListener('mouseenter', handleMouseEnterWindow)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseleave', handleMouseLeaveWindow)
      document.removeEventListener('mouseenter', handleMouseEnterWindow)
    }
  }, [visible])

  if (!visible) return null

  return (
    <div
      className="fixed pointer-events-none z-50 rounded-full border mix-blend-difference hidden md:block"
      style={{
        left: 0,
        top: 0,
        width: '16px',
        height: '16px',
        borderColor: hovering ? '#3B8BD4' : 'rgba(255, 255, 255, 0.4)',
        backgroundColor: hovering ? 'rgba(59, 139, 212, 0.25)' : 'transparent',
        transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%) scale(${hovering ? 2.5 : 1})`,
        transition: 'transform 120ms cubic-bezier(0.1, 0.8, 0.2, 1), border-color 200ms ease, background-color 200ms ease',
        boxShadow: hovering ? '0 0 16px rgba(59, 139, 212, 0.5)' : 'none',
      }}
    />
  )
}

import React, { useRef, useEffect } from 'react'

const CreativeBackground = () => {
  const canvasRef = useRef(null)
  const mouse = useRef({ x: null, y: null, radius: 150 })
  const scrollSpeed = useRef(0)
  const lastScrollY = useRef(0)
  const scrollTimer = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
    }

    const handleMouseLeave = () => {
      mouse.current.x = null
      mouse.current.y = null
    }

    const handleScroll = () => {
      const currentScroll = window.scrollY
      const delta = currentScroll - lastScrollY.current
      lastScrollY.current = currentScroll

      // Calculate scroll speed with clamping to limit max warp
      scrollSpeed.current = Math.min(Math.max(delta * 0.15, -20), 20)

      // Decay scroll speed back to rest when scroll action stops
      if (scrollTimer.current) clearTimeout(scrollTimer.current)
      scrollTimer.current = setTimeout(() => {
        scrollSpeed.current = 0
      }, 100)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave, { passive: true })
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('scroll', handleScroll)
      if (scrollTimer.current) clearTimeout(scrollTimer.current)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId
    let particles = []
    
    const colors = ['#ff6a00', '#00f0ff']

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.scale(dpr, dpr)
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      initParticles()
    }

    class Particle {
      constructor() {
        this.x = Math.random() * window.innerWidth
        this.y = Math.random() * window.innerHeight
        this.vx = (Math.random() - 0.5) * 0.6
        this.vy = (Math.random() - 0.5) * 0.6
        this.baseRadius = Math.random() * 2 + 1
        this.radius = this.baseRadius
        this.color = colors[Math.floor(Math.random() * colors.length)]
        this.alpha = Math.random() * 0.5 + 0.3
      }

      update() {
        // Shift particle position based on scroll movement speed
        this.y -= scrollSpeed.current * 0.5

        // Drift speed vectors
        this.x += this.vx
        this.y += this.vy

        // Wrap around viewport bounds
        if (this.x < 0) this.x = window.innerWidth
        if (this.x > window.innerWidth) this.x = 0
        if (this.y < 0) this.y = window.innerHeight
        if (this.y > window.innerHeight) this.y = 0

        // Push away from active mouse cursor positions
        if (mouse.current.x !== null && mouse.current.y !== null) {
          const dx = this.x - mouse.current.x
          const dy = this.y - mouse.current.y
          const distance = Math.hypot(dx, dy)
          
          if (distance < mouse.current.radius) {
            const force = (mouse.current.radius - distance) / mouse.current.radius
            const angle = Math.atan2(dy, dx)
            const tx = this.x + Math.cos(angle) * force * 15
            const ty = this.y + Math.sin(angle) * force * 15
            
            // Elastic float interpolation towards pushed coordinate
            this.x += (tx - this.x) * 0.15
            this.y += (ty - this.y) * 0.15
            this.radius = this.baseRadius * (1 + force * 1.5)
          } else {
            this.radius += (this.baseRadius - this.radius) * 0.1
          }
        } else {
          this.radius += (this.baseRadius - this.radius) * 0.1
        }
      }

      draw() {
        ctx.save()
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = this.color
        ctx.globalAlpha = this.alpha
        
        // Render neon glow halos
        ctx.shadowBlur = 10
        ctx.shadowColor = this.color
        ctx.fill()
        ctx.restore()
      }
    }

    const initParticles = () => {
      const count = Math.min(Math.floor((window.innerWidth * window.innerHeight) / 9000), 120)
      particles = []
      for (let i = 0; i < count; i++) {
        particles.push(new Particle())
      }
    }

    const drawLines = () => {
      const maxDistance = 115
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.hypot(dx, dy)

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.18
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            
            // Linear gradient connection lines
            if (particles[i].color !== particles[j].color) {
              const grad = ctx.createLinearGradient(
                particles[i].x, particles[i].y, 
                particles[j].x, particles[j].y
              )
              grad.addColorStop(0, particles[i].color)
              grad.addColorStop(1, particles[j].color)
              ctx.strokeStyle = grad
            } else {
              ctx.strokeStyle = particles[i].color
            }

            ctx.lineWidth = 0.8
            ctx.globalAlpha = alpha
            ctx.stroke()
          }
        }
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      
      // Update and draw nodes
      particles.forEach(p => {
        p.update()
        p.draw()
      })

      // Draw connection vectors
      drawLines()

      animationFrameId = requestAnimationFrame(animate)
    }

    window.addEventListener('resize', resizeCanvas)
    resizeCanvas()
    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 bg-[#040405]"
    />
  )
}

export default CreativeBackground

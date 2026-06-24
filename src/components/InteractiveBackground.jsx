import React, { useEffect, useRef } from 'react'

const InteractiveBackground = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId
    let particles = []
    const mouse = { x: null, y: null, targetX: null, targetY: null, radius: 160 }
    
    // Grid scrolling offset
    let gridOffset = 0

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initParticles()
    }

    class Particle {
      constructor(x, y) {
        this.x = x
        this.y = y
        this.vx = (Math.random() - 0.5) * 0.5
        this.vy = (Math.random() - 0.5) * 0.5
        this.baseRadius = Math.random() * 2 + 1
        this.radius = this.baseRadius
        // Orange & Amber theme particle nodes
        this.color = Math.random() > 0.5 ? 'rgba(255, 106, 0, 0.35)' : 'rgba(255, 159, 69, 0.35)'
      }

      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = this.color
        ctx.fill()
      }

      update() {
        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy

        // Mouse repulsion physics
        if (mouse.x !== null && mouse.y !== null) {
          const dx = this.x - mouse.x
          const dy = this.y - mouse.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius
            const angle = Math.atan2(dy, dx)
            const targetX = this.x + Math.cos(angle) * force * 5
            const targetY = this.y + Math.sin(angle) * force * 5
            
            this.x += (targetX - this.x) * 0.1
            this.y += (targetY - this.y) * 0.1
            this.radius = this.baseRadius * 1.5
          } else {
            this.radius = this.baseRadius
          }
        }

        this.x += this.vx
        this.y += this.vy
      }
    }

    const initParticles = () => {
      particles = []
      const numberOfParticles = Math.floor((canvas.width * canvas.height) / 12000)
      for (let i = 0; i < numberOfParticles; i++) {
        const x = Math.random() * canvas.width
        const y = Math.random() * canvas.height
        particles.push(new Particle(x, y))
      }
    }

    const drawParticlesAndLines = () => {
      const maxDistance = 110
      particles.forEach((p) => {
        p.update()
        p.draw()
      })

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < maxDistance) {
            const opacity = (1 - distance / maxDistance) * 0.12
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            // Soft warm tint line connections
            ctx.strokeStyle = `rgba(255, 120, 40, ${opacity})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }
    }

    // Draws a 3D perspective cyber grid flowing downward
    const draw3DGrid = () => {
      const w = canvas.width
      const h = canvas.height
      
      // Calculate vanishing point relative to mouse coordinates (parallax tilt)
      const centerX = w / 2 + (mouse.x !== null ? (mouse.x - w / 2) * 0.05 : 0)
      const horizonY = h * 0.25 + (mouse.y !== null ? (mouse.y - h / 2) * 0.03 : 0)

      ctx.strokeStyle = 'rgba(255, 120, 40, 0.015)'
      ctx.lineWidth = 1

      // 1. Perspective vertical lines radiating from vanishing point
      const lineCount = 32
      for (let i = -lineCount / 2; i <= lineCount / 2; i++) {
        const anglePct = i / (lineCount / 2)
        const targetX = w / 2 + anglePct * (w * 1.5)
        
        ctx.beginPath()
        ctx.moveTo(centerX, horizonY)
        ctx.lineTo(targetX, h)
        ctx.stroke()
      }

      // 2. Horizontal perspective lines (exponentially closer as they approach the horizon)
      const horizLineCount = 20
      gridOffset += 0.45 // Speed of grid flow
      if (gridOffset > 40) gridOffset = 0

      for (let i = 0; i < horizLineCount; i++) {
        // Map line spacing exponentially
        const rawProgress = (i + gridOffset / 40) / horizLineCount
        const expProgress = Math.pow(rawProgress, 2.5) // Curve spacing
        
        const lineY = horizonY + expProgress * (h - horizonY)
        const opacity = expProgress * 0.06 // Fade out near horizon

        ctx.beginPath()
        ctx.moveTo(0, lineY)
        ctx.lineTo(w, lineY)
        ctx.strokeStyle = `rgba(255, 120, 40, ${opacity})`
        ctx.stroke()
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // 1. Draw grid
      draw3DGrid()
      
      // 2. Draw particle-node network
      drawParticlesAndLines()
      
      animationFrameId = requestAnimationFrame(animate)
    }

    window.addEventListener('resize', resizeCanvas)
    window.addEventListener('mousemove', (e) => {
      mouse.targetX = e.clientX
      mouse.targetY = e.clientY
      
      if (mouse.x === null) {
        mouse.x = e.clientX
        mouse.y = e.clientY
      } else {
        mouse.x += (mouse.targetX - mouse.x) * 0.15
        mouse.y += (mouse.targetY - mouse.y) * 0.15
      }
    })
    window.addEventListener('mouseleave', () => {
      mouse.targetX = null
      mouse.targetY = null
      mouse.x = null
      mouse.y = null
    })

    resizeCanvas()
    animate()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 bg-[#050505]"
    />
  )
}

export default InteractiveBackground

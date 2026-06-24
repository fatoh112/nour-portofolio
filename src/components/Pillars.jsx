import React from 'react'
import { Layout, Server, Cpu } from 'lucide-react'
import { motion } from 'framer-motion'
import Tilt from 'react-parallax-tilt'

const pillars = [
  {
    icon: <Layout className="w-8 h-8 text-[#ffb066]" />,
    title: "Frontend Engineering",
    desc: "Crafting beautiful, pixel-perfect, and highly interactive user interfaces using React, Vite, Tailwind CSS, and Framer Motion. Focused on bundle size, performance, and rich UX designs."
  },
  {
    icon: <Server className="w-8 h-8 text-[#ff6a00]" />,
    title: "Backend & Databases",
    desc: "Designing secure, modular API architectures with Node.js and Express. Experienced in relational/non-relational systems, Firebase serverless cloud functions, and database optimizations."
  },
  {
    icon: <Cpu className="w-8 h-8 text-[#ff9f45]" />,
    title: "AI & Automation Pipelines",
    desc: "Integrating webhook pipelines and custom automation logic. Built WhatsApp chatbot managers powered by OpenAI and automated server cron processes for business operations."
  }
]

const Pillars = () => {
  // Stagger animation container variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 40, 
      filter: "blur(10px)" 
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  }

  return (
    <section id="expertise" className="py-24 px-6 relative max-w-7xl mx-auto overflow-visible">
      {/* Subtle background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#ff6a00]/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="text-center mb-16 select-none">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">Core Operating Spheres</h2>
        <div className="h-1 w-12 bg-gradient-to-r from-[#ff6a00] to-[#ffb066] mx-auto rounded-full"></div>
      </div>

      {/* Grid container with motion reveal stagger */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 overflow-visible"
      >
        {pillars.map((pillar, index) => {
          const isEven = index % 2 === 0;
          return (
            <motion.div 
              key={index} 
              variants={cardVariants}
              className="overflow-visible h-full"
            >
              <Tilt
                perspective={1200}
                glareEnable={true}
                glareMaxOpacity={0.15}
                glareColor={isEven ? "#ff6a00" : "#00f0ff"}
                glareBorderRadius="16px"
                tiltMaxAngleX={10}
                tiltMaxAngleY={10}
                className="h-full"
              >
                <div className={`group rounded-2xl border border-white/5 bg-black/40 backdrop-blur-xl p-8 flex flex-col h-full transition-all duration-300 ${
                  isEven ? 'neon-border-glow-orange' : 'neon-border-glow-cyan'
                }`}>
                  <div 
                    style={{ transform: 'translateZ(50px)' }}
                    className={`mb-6 p-3 bg-white/5 w-fit rounded-xl border border-white/5 transition-colors duration-300 ${
                      isEven ? 'group-hover:border-[#ff6a00]/40' : 'group-hover:border-[#00F0FF]/40'
                    }`}
                  >
                    {pillar.icon}
                  </div>
                  <h3 
                    style={{ transform: 'translateZ(40px)' }}
                    className={`text-xl font-bold text-white mb-4 tracking-tight transition-colors duration-300 ${
                      isEven ? 'group-hover:text-[#ffb066]' : 'group-hover:text-[#00F0FF]'
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  <p 
                    style={{ transform: 'translateZ(30px)' }}
                    className="text-gray-400 text-sm leading-relaxed"
                  >
                    {pillar.desc}
                  </p>
                </div>
              </Tilt>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}

export default Pillars
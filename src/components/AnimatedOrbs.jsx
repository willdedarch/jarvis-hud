import { motion } from 'framer-motion'
import { useMemo } from 'react'

// Componente de Orbe Individual
const Orb = ({ size, position, delay, duration, color, glowSize }) => {
  const colors = {
    primary: {
      bg: 'rgba(56, 189, 248, 0.1)',
      border: 'rgba(56, 189, 248, 0.3)',
      glow: 'rgba(56, 189, 248, 0.4)',
    },
    secondary: {
      bg: 'rgba(34, 211, 238, 0.1)',
      border: 'rgba(34, 211, 238, 0.3)',
      glow: 'rgba(34, 211, 238, 0.4)',
    },
    success: {
      bg: 'rgba(52, 211, 153, 0.1)',
      border: 'rgba(52, 211, 153, 0.3)',
      glow: 'rgba(52, 211, 153, 0.4)',
    },
  }

  const orbColors = colors[color] || colors.primary

  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        left: position.x,
        top: position.y,
        background: `radial-gradient(circle at 30% 30%, ${orbColors.bg}, transparent 70%)`,
        border: `1px solid ${orbColors.border}`,
        boxShadow: `0 0 ${glowSize}px ${orbColors.glow}, inset 0 0 ${glowSize / 2}px ${orbColors.glow}`,
      }}
      animate={{
        x: [0, 20, -10, 0],
        y: [0, -15, 10, 0],
        scale: [1, 1.1, 0.95, 1],
        opacity: [0.6, 0.8, 0.6],
      }}
      transition={{
        duration: duration,
        delay: delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {/* Anel Interno */}
      <motion.div
        className="absolute rounded-full"
        style={{
          inset: '20%',
          border: `1px solid ${orbColors.border}`,
          opacity: 0.5,
        }}
        animate={{ rotate: 360 }}
        transition={{
          duration: duration * 0.5,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </motion.div>
  )
}

// Componente de Particula Flutuante
const FloatingParticle = ({ delay, duration }) => (
  <motion.div
    className="absolute w-1 h-1 rounded-full bg-jarvis-primary/60"
    initial={{ opacity: 0 }}
    animate={{
      y: [0, -100, 0],
      x: [0, Math.random() * 40 - 20, 0],
      opacity: [0, 1, 0],
    }}
    transition={{
      duration: duration,
      delay: delay,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
    style={{
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
    }}
  />
)

const AnimatedOrbs = ({ count = 6 }) => {
  // Gerar orbes em posicoes estrategicas
  const orbs = useMemo(() => {
    const positions = [
      { x: '5%', y: '15%' },   // Superior esquerdo
      { x: '90%', y: '20%' },  // Superior direito
      { x: '10%', y: '75%' },  // Inferior esquerdo
      { x: '85%', y: '80%' },  // Inferior direito
      { x: '20%', y: '45%' },  // Meio esquerdo
      { x: '80%', y: '50%' },  // Meio direito
    ]

    return positions.slice(0, count).map((pos, i) => ({
      id: i,
      size: 60 + Math.random() * 40,
      position: pos,
      delay: i * 0.5,
      duration: 6 + Math.random() * 4,
      color: ['primary', 'secondary', 'success'][i % 3],
      glowSize: 20 + Math.random() * 20,
    }))
  }, [count])

  // Gerar particulas
  const particles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      delay: Math.random() * 5,
      duration: 5 + Math.random() * 5,
    }))
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Orbes Principais */}
      {orbs.map((orb) => (
        <Orb key={orb.id} {...orb} />
      ))}

      {/* Particulas Flutuantes */}
      {particles.map((particle) => (
        <FloatingParticle key={particle.id} {...particle} />
      ))}

      {/* Efeito de Glow Central Sutil */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.05) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  )
}

export default AnimatedOrbs

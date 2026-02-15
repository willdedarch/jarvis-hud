import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Power, Cpu, Radio } from 'lucide-react'
import { useSound } from '../hooks/useSound'

const styles = {
  container: {
    position: 'relative',
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#020617',
  },
  gridBg: {
    position: 'absolute',
    inset: 0,
    backgroundImage: `linear-gradient(rgba(56, 189, 248, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.05) 1px, transparent 1px)`,
    backgroundSize: '50px 50px',
    opacity: 0.3,
  },
  centerContainer: {
    position: 'relative',
    zIndex: 10,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '48px',
  },
  logoCircle: {
    position: 'relative',
    width: '128px',
    height: '128px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(2, 6, 23, 0.7)',
    border: '1px solid rgba(56, 189, 248, 0.3)',
    backdropFilter: 'blur(12px)',
  },
  title: {
    fontFamily: 'Orbitron, sans-serif',
    fontSize: '64px',
    fontWeight: 'bold',
    letterSpacing: '0.3em',
    color: '#38bdf8',
    textShadow: '0 0 10px rgba(56, 189, 248, 0.8), 0 0 20px rgba(56, 189, 248, 0.6)',
  },
  subtitle: {
    marginTop: '16px',
    fontSize: '18px',
    color: 'rgba(56, 189, 248, 0.6)',
    letterSpacing: '0.5em',
    textTransform: 'uppercase',
  },
  button: {
    position: 'relative',
    padding: '16px 32px',
    fontFamily: 'Orbitron, sans-serif',
    fontSize: '14px',
    textTransform: 'uppercase',
    letterSpacing: '0.2em',
    color: '#38bdf8',
    background: 'transparent',
    border: '1px solid rgba(56, 189, 248, 0.5)',
    borderRadius: '4px',
    cursor: 'pointer',
    overflow: 'hidden',
  },
  particle: {
    position: 'absolute',
    borderRadius: '50%',
    background: 'rgba(56, 189, 248, 0.6)',
  },
  ring: {
    position: 'absolute',
    borderRadius: '50%',
    border: '1px dashed rgba(56, 189, 248, 0.3)',
  },
  infoText: {
    display: 'flex',
    alignItems: 'center',
    gap: '32px',
    color: 'rgba(56, 189, 248, 0.4)',
    fontSize: '14px',
    fontFamily: 'Rajdhani, sans-serif',
  },
  footer: {
    position: 'absolute',
    bottom: '32px',
    color: 'rgba(56, 189, 248, 0.3)',
    fontSize: '14px',
    letterSpacing: '0.1em',
  },
  corner: {
    position: 'absolute',
    color: 'rgba(56, 189, 248, 0.4)',
    fontSize: '12px',
    fontFamily: 'Rajdhani, sans-serif',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  statusDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: '#34d399',
  },
}

const Particle = ({ delay, duration, left, size }) => (
  <div
    style={{
      ...styles.particle,
      left: `${left}%`,
      width: `${size}px`,
      height: `${size}px`,
      animation: `float-up ${duration}s linear infinite`,
      animationDelay: `${delay}s`,
    }}
  />
)

const BootScreen = ({ onStart }) => {
  const [showButton, setShowButton] = useState(false)
  const [typedText, setTypedText] = useState('')
  const fullText = 'J.A.R.V.I.S.'
  const { playClick, playHover, playBoot } = useSound()

  const particles = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 7,
      left: Math.random() * 100,
      size: 2 + Math.random() * 4,
    }))
  }, [])

  useEffect(() => {
    let currentIndex = 0
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.slice(0, currentIndex))
        currentIndex++
      } else {
        clearInterval(interval)
        setTimeout(() => setShowButton(true), 500)
      }
    }, 200)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    playBoot()
  }, [playBoot])

  return (
    <motion.div
      style={styles.container}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1 }}
    >
      <div style={styles.gridBg} />

      {particles.map((particle) => (
        <Particle key={particle.id} {...particle} />
      ))}

      <div style={styles.centerContainer}>
        <motion.div
          style={{ position: 'relative' }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            style={{ ...styles.ring, width: '160px', height: '160px', top: '-16px', left: '-16px' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            style={{ ...styles.ring, width: '192px', height: '192px', top: '-32px', left: '-32px', borderColor: 'rgba(34, 211, 238, 0.2)' }}
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          />

          <motion.div
            style={styles.logoCircle}
            animate={{
              boxShadow: [
                '0 0 30px rgba(56, 189, 248, 0.4), 0 0 60px rgba(56, 189, 248, 0.2)',
                '0 0 50px rgba(56, 189, 248, 0.6), 0 0 100px rgba(56, 189, 248, 0.3)',
                '0 0 30px rgba(56, 189, 248, 0.4), 0 0 60px rgba(56, 189, 248, 0.2)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Cpu size={64} color="#38bdf8" strokeWidth={1.5} />
          </motion.div>
        </motion.div>

        <motion.div
          style={{ textAlign: 'center' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 style={styles.title}>
            {typedText}
            <motion.span
              style={{ display: 'inline-block', width: '4px', height: '56px', background: '#38bdf8', marginLeft: '4px', verticalAlign: 'middle' }}
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            />
          </h1>

          <motion.p
            style={styles.subtitle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 1 }}
          >
            Sistema de Interface Inteligente
          </motion.p>
        </motion.div>

        <motion.div
          style={styles.infoText}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Radio size={16} color="rgba(56, 189, 248, 0.6)" />
            <span>STARK INDUSTRIES</span>
          </div>
          <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(56, 189, 248, 0.4)' }} />
          <span>v3.0.1</span>
        </motion.div>

        <AnimatePresence>
          {showButton && (
            <motion.button
              style={styles.button}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 40px rgba(56, 189, 248, 0.6), 0 0 80px rgba(56, 189, 248, 0.3)',
                borderColor: '#38bdf8',
              }}
              whileTap={{ scale: 0.98 }}
              onHoverStart={playHover}
              onClick={() => {
                playClick()
                onStart()
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Power size={20} />
                <span>INICIAR SISTEMA</span>
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        style={styles.footer}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
      >
        STARK INDUSTRIES | SISTEMA JARVIS | INTERFACE HOLOGRAFICA
      </motion.div>

      <div style={{ ...styles.corner, top: '24px', left: '24px' }}>
        <motion.div
          style={styles.statusDot}
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <span>SISTEMA PRONTO</span>
      </div>

      <div style={{ ...styles.corner, top: '24px', right: '24px' }}>
        <span>ID: JRV-2024-ALPHA</span>
      </div>
    </motion.div>
  )
}

export default BootScreen

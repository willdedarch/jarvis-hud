import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Mic, MicOff, Volume2 } from 'lucide-react'
import { useSound } from '../hooks/useSound'

// Componente de Barra de Onda Individual
const WaveBar = ({ delay, isActive, height }) => (
  <motion.div
    className="w-1.5 rounded-full bg-jarvis-primary"
    initial={{ height: 4 }}
    animate={{
      height: isActive ? height : 4,
      opacity: isActive ? [0.5, 1, 0.5] : 0.3,
    }}
    transition={{
      height: {
        duration: 0.3,
        delay: delay,
        repeat: isActive ? Infinity : 0,
        repeatType: 'mirror',
        ease: 'easeInOut',
      },
      opacity: {
        duration: 0.5,
        delay: delay,
        repeat: isActive ? Infinity : 0,
        ease: 'easeInOut',
      },
    }}
    style={{
      boxShadow: isActive ? '0 0 10px rgba(56, 189, 248, 0.5)' : 'none',
    }}
  />
)

// Componente de Onda Circular
const CircularWave = ({ delay, isActive }) => (
  <motion.div
    className="absolute rounded-full border border-jarvis-primary/30"
    initial={{ scale: 1, opacity: 0.5 }}
    animate={isActive ? {
      scale: [1, 1.5, 2],
      opacity: [0.5, 0.3, 0],
    } : {}}
    transition={{
      duration: 1.5,
      delay: delay,
      repeat: isActive ? Infinity : 0,
      ease: 'easeOut',
    }}
    style={{ width: 80, height: 80 }}
  />
)

const VoiceWaveform = ({ isActive = false, onToggle }) => {
  const [audioLevel, setAudioLevel] = useState(0)
  const { playVoiceStart, playClick } = useSound()

  const handleToggle = () => {
    if (!isActive) {
      playVoiceStart()
    } else {
      playClick()
    }
    onToggle()
  }

  // Simular niveis de audio quando ativo
  useEffect(() => {
    if (!isActive) {
      setAudioLevel(0)
      return
    }

    const interval = setInterval(() => {
      setAudioLevel(Math.random() * 100)
    }, 100)

    return () => clearInterval(interval)
  }, [isActive])

  // Gerar alturas de barras
  const bars = useMemo(() => {
    return Array.from({ length: 32 }, (_, i) => ({
      id: i,
      delay: i * 0.02,
      height: 10 + Math.random() * 40 + (isActive ? audioLevel * 0.3 : 0),
    }))
  }, [isActive, audioLevel])

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Container Principal */}
      <motion.div
        className="relative w-48 h-24 glass rounded-xl flex items-center justify-center overflow-hidden"
        animate={{
          boxShadow: isActive
            ? '0 0 30px rgba(56, 189, 248, 0.4), 0 0 60px rgba(56, 189, 248, 0.2)'
            : '0 0 15px rgba(56, 189, 248, 0.2)',
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Ondas Circulares de Fundo */}
        <div className="absolute inset-0 flex items-center justify-center">
          <CircularWave delay={0} isActive={isActive} />
          <CircularWave delay={0.5} isActive={isActive} />
          <CircularWave delay={1} isActive={isActive} />
        </div>

        {/* Visualizador de Ondas */}
        <div className="relative flex items-center justify-center gap-1 h-16 z-10">
          {bars.map((bar) => (
            <WaveBar
              key={bar.id}
              delay={bar.delay}
              isActive={isActive}
              height={bar.height}
            />
          ))}
        </div>

        {/* Indicador de Estado */}
        <motion.div
          className="absolute top-2 right-2 flex items-center gap-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className={`w-2 h-2 rounded-full ${isActive ? 'bg-jarvis-success' : 'bg-jarvis-primary/50'}`}
            animate={isActive ? { opacity: [1, 0.5, 1] } : {}}
            transition={{ duration: 0.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>

      {/* Botao de Controle */}
      <motion.button
        className="flex items-center gap-3 px-4 py-2 rounded-full glass-light cursor-pointer"
        onClick={handleToggle}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div
          animate={{ scale: isActive ? [1, 1.1, 1] : 1 }}
          transition={{ duration: 0.5, repeat: isActive ? Infinity : 0 }}
        >
          {isActive ? (
            <Mic className="w-5 h-5 text-jarvis-success" />
          ) : (
            <MicOff className="w-5 h-5 text-jarvis-primary/50" />
          )}
        </motion.div>
        <span className="text-sm font-rajdhani text-jarvis-text tracking-wide">
          {isActive ? 'OUVINDO...' : 'COMANDO DE VOZ'}
        </span>
        {isActive && (
          <Volume2 className="w-4 h-4 text-jarvis-success animate-pulse" />
        )}
      </motion.button>

      {/* Texto de Status */}
      {isActive && (
        <motion.p
          className="text-xs text-jarvis-primary/50 font-rajdhani"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Diga um comando...
        </motion.p>
      )}
    </div>
  )
}

export default VoiceWaveform

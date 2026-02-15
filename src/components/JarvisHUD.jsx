import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import HolographicGrid from './HolographicGrid'
import AnimatedOrbs from './AnimatedOrbs'
import StatusBar from './StatusBar'
import CircularMenu from './CircularMenu'
import VoiceWaveform from './VoiceWaveform'
import ClockWidget from './ClockWidget'
import WeatherWidget from './WeatherWidget'
import SystemWidget from './SystemWidget'

const JarvisHUD = () => {
  const [systemStats, setSystemStats] = useState({
    cpu: 42,
    memory: 58,
    disk: 35,
  })
  const [isVoiceActive, setIsVoiceActive] = useState(false)

  // Simular atualizacao de estatisticas do sistema
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemStats(prev => ({
        cpu: Math.min(100, Math.max(10, prev.cpu + (Math.random() - 0.5) * 10)),
        memory: Math.min(100, Math.max(20, prev.memory + (Math.random() - 0.5) * 5)),
        disk: Math.min(100, Math.max(10, prev.disk + (Math.random() - 0.5) * 2)),
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  // Variantes de animacao para entrada
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
      },
    },
    exit: {
      opacity: 0,
      scale: 1.05,
      transition: { duration: 0.5 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  // Handler para toggle de voz
  const handleVoiceToggle = () => {
    setIsVoiceActive(prev => !prev)
  }

  return (
    <motion.div
      className="relative w-full h-full overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* Background - Grid Holografico */}
      <HolographicGrid opacity={0.12} gridSize={50} animated={true} />

      {/* Orbes Animadas */}
      <AnimatedOrbs count={6} />

      {/* Efeito de Gradiente Ambient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse at 20% 20%, rgba(56, 189, 248, 0.05) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 80%, rgba(34, 211, 238, 0.05) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(56, 189, 248, 0.03) 0%, transparent 70%)
          `,
        }}
      />

      {/* Barra de Status Superior */}
      <StatusBar systemStats={systemStats} />

      {/* Container Principal - Layout em Grid */}
      <div className="absolute inset-0 flex items-center justify-center pt-20 pb-8 px-8">
        <div className="w-full h-full max-w-7xl grid grid-cols-12 grid-rows-6 gap-4">
          {/* Coluna Esquerda - Widgets */}
          <motion.div
            className="col-span-3 row-span-6 flex flex-col gap-4"
            variants={itemVariants}
          >
            {/* Widget de Relogio */}
            <div className="flex-shrink-0">
              <ClockWidget size={160} />
            </div>

            {/* Widget de Sistema */}
            <div className="flex-1 min-h-0">
              <SystemWidget />
            </div>
          </motion.div>

          {/* Centro - Menu Circular e Visualizador de Voz */}
          <motion.div
            className="col-span-6 row-span-6 flex flex-col items-center justify-center gap-8"
            variants={itemVariants}
          >
            {/* Menu Circular Principal */}
            <CircularMenu onItemSelect={(item) => console.log('Selected:', item)} />

            {/* Visualizador de Voz */}
            <VoiceWaveform
              isActive={isVoiceActive}
              onToggle={handleVoiceToggle}
            />
          </motion.div>

          {/* Coluna Direita - Widget de Clima */}
          <motion.div
            className="col-span-3 row-span-6 flex flex-col justify-start pt-8"
            variants={itemVariants}
          >
            <WeatherWidget />
          </motion.div>
        </div>
      </div>

      {/* Linhas Decorativas nos Cantos */}
      <CornerDecorations />

      {/* Barra Inferior de Status */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-12 glass flex items-center justify-center gap-8 z-40"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <motion.div
          className="flex items-center gap-2"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-2 h-2 rounded-full bg-jarvis-success" />
          <span className="text-xs text-jarvis-primary/60 font-rajdhani tracking-wider">
            SISTEMA OPERACIONAL
          </span>
        </motion.div>

        <div className="h-4 w-px bg-jarvis-primary/20" />

        <span className="text-xs text-jarvis-primary/40 font-rajdhani">
          STARK INDUSTRIES
        </span>

        <div className="h-4 w-px bg-jarvis-primary/20" />

        <span className="text-xs text-jarvis-primary/40 font-rajdhani">
          JARVIS v3.0.1
        </span>

        <div className="h-4 w-px bg-jarvis-primary/20" />

        <span className="text-xs text-jarvis-primary/40 font-rajdhani">
          INTERFACE HOLOGRAFICA
        </span>
      </motion.div>
    </motion.div>
  )
}

// Componente de Decoracoes de Canto
const CornerDecorations = () => (
  <>
    {/* Canto Superior Esquerdo */}
    <svg className="absolute top-0 left-0 w-32 h-32 pointer-events-none" viewBox="0 0 100 100">
      <motion.path
        d="M 0 30 L 0 0 L 30 0"
        fill="none"
        stroke="rgba(56, 189, 248, 0.3)"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      />
    </svg>

    {/* Canto Superior Direito */}
    <svg className="absolute top-0 right-0 w-32 h-32 pointer-events-none" viewBox="0 0 100 100">
      <motion.path
        d="M 70 0 L 100 0 L 100 30"
        fill="none"
        stroke="rgba(56, 189, 248, 0.3)"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
      />
    </svg>

    {/* Canto Inferior Esquerdo */}
    <svg className="absolute bottom-12 left-0 w-32 h-32 pointer-events-none" viewBox="0 0 100 100">
      <motion.path
        d="M 0 70 L 0 100 L 30 100"
        fill="none"
        stroke="rgba(56, 189, 248, 0.3)"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay: 0.7 }}
      />
    </svg>

    {/* Canto Inferior Direito */}
    <svg className="absolute bottom-12 right-0 w-32 h-32 pointer-events-none" viewBox="0 0 100 100">
      <motion.path
        d="M 70 100 L 100 100 L 100 70"
        fill="none"
        stroke="rgba(56, 189, 248, 0.3)"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
      />
    </svg>
  </>
)

export default JarvisHUD

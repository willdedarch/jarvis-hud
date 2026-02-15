import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Loader2, Cpu, Database, Wifi, Shield, Zap, CheckCircle2 } from 'lucide-react'

// Etapas de carregamento do sistema
const LOADING_STEPS = [
  { id: 1, text: 'Inicializando nucleo do sistema...', icon: Cpu, duration: 800 },
  { id: 2, text: 'Carregando modulos de interface...', icon: Zap, duration: 700 },
  { id: 3, text: 'Conectando ao servidor principal...', icon: Wifi, duration: 900 },
  { id: 4, text: 'Verificando protocolos de seguranca...', icon: Shield, duration: 600 },
  { id: 5, text: 'Sincronizando banco de dados...', icon: Database, duration: 800 },
  { id: 6, text: 'Otimizando recursos do sistema...', icon: Loader2, duration: 700 },
  { id: 7, text: 'Preparando interface holografica...', icon: Zap, duration: 600 },
  { id: 8, text: 'Sistema pronto para uso.', icon: CheckCircle2, duration: 500 },
]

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
    backgroundImage: `
      linear-gradient(rgba(56, 189, 248, 0.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(56, 189, 248, 0.05) 1px, transparent 1px)
    `,
    backgroundSize: '50px 50px',
    opacity: 0.2,
  },
  spinnerContainer: {
    position: 'relative',
    width: '192px',
    height: '192px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerCircle: {
    width: '80px',
    height: '80px',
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
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#38bdf8',
    letterSpacing: '0.2em',
  },
  subtitle: {
    marginTop: '8px',
    color: 'rgba(56, 189, 248, 0.5)',
    fontSize: '14px',
    fontFamily: 'Rajdhani, sans-serif',
    letterSpacing: '0.1em',
  },
  progressContainer: {
    width: '320px',
    height: '8px',
    background: 'rgba(2, 6, 23, 0.5)',
    borderRadius: '4px',
    overflow: 'hidden',
    border: '1px solid rgba(56, 189, 248, 0.2)',
  },
  progressBar: {
    height: '100%',
    background: 'linear-gradient(90deg, rgba(56, 189, 248, 0.3) 0%, rgba(56, 189, 248, 0.8) 50%, rgba(56, 189, 248, 0.3) 100%)',
    backgroundSize: '200% 100%',
    borderRadius: '4px',
  },
  stepItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '8px 16px',
    borderRadius: '8px',
  },
  stepIcon: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    borderRadius: '50%',
    border: '2px solid rgba(56, 189, 248, 0.3)',
    borderTopColor: 'transparent',
    borderRightColor: 'transparent',
  },
}

// Componente de Anel Rotativo
const RotatingRing = ({ size, duration, direction, opacity }) => (
  <motion.div
    style={{
      ...styles.ring,
      width: `${size}px`,
      height: `${size}px`,
      opacity,
    }}
    animate={{ rotate: direction === 'cw' ? 360 : -360 }}
    transition={{
      duration: duration,
      repeat: Infinity,
      ease: 'linear',
    }}
  />
)

// Componente de Onda Expandindo
const RippleWave = ({ delay }) => (
  <motion.div
    className="absolute rounded-full"
    style={{
      width: 200,
      height: 200,
      border: '1px solid rgba(56, 189, 248, 0.3)',
    }}
    initial={{ scale: 0.8, opacity: 0.6 }}
    animate={{ scale: 2.5, opacity: 0 }}
    transition={{
      duration: 3,
      delay: delay,
      repeat: Infinity,
      ease: 'easeOut',
    }}
  />
)

// Componente de Etapa de Loading
const LoadingStep = ({ step, isActive, isCompleted }) => {
  const Icon = step.icon

  return (
    <motion.div
      style={{
        ...styles.stepItem,
        background: isActive ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
        border: isActive ? '1px solid rgba(56, 189, 248, 0.3)' : '1px solid transparent',
      }}
      initial={{ opacity: 0, x: -20 }}
      animate={{
        opacity: isActive || isCompleted ? 1 : 0.3,
        x: 0,
      }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        style={{
          ...styles.stepIcon,
          background: isCompleted
            ? 'rgba(52, 211, 153, 0.2)'
            : isActive
            ? 'rgba(56, 189, 248, 0.2)'
            : 'rgba(2, 6, 23, 0.5)',
        }}
        animate={isActive ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.5, repeat: isActive ? Infinity : 0 }}
      >
        {isCompleted ? (
          <CheckCircle2 size={20} color="#34d399" />
        ) : isActive ? (
          <Loader2 size={20} color="#38bdf8" className="animate-spin" />
        ) : (
          <Icon size={20} color="rgba(56, 189, 248, 0.3)" />
        )}
      </motion.div>
      <span
        style={{
          fontFamily: 'Rajdhani, sans-serif',
          fontSize: '14px',
          letterSpacing: '0.05em',
          color: isCompleted
            ? '#34d399'
            : isActive
            ? '#38bdf8'
            : 'rgba(56, 189, 248, 0.4)',
        }}
      >
        {step.text}
      </span>
    </motion.div>
  )
}

const LoadingScreen = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)

  // Efeito de progresso
  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const targetProgress = ((currentStep + 1) / LOADING_STEPS.length) * 100
        const increment = (targetProgress - prev) * 0.1
        return Math.min(prev + increment, 100)
      })
    }, 50)

    return () => clearInterval(progressInterval)
  }, [currentStep])

  // Efeito de transicao de etapas
  useEffect(() => {
    if (currentStep >= LOADING_STEPS.length) {
      setTimeout(() => {
        setProgress(100)
        setTimeout(onComplete, 500)
      }, 300)
      return
    }

    const timer = setTimeout(() => {
      setCurrentStep((prev) => prev + 1)
    }, LOADING_STEPS[currentStep].duration)

    return () => clearTimeout(timer)
  }, [currentStep, onComplete])

  return (
    <motion.div
      style={styles.container}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
    >
      {/* Grid de Fundo */}
      <div style={styles.gridBg} />

      {/* Scan Line Horizontal */}
      <motion.div
        style={{
          position: 'absolute',
          width: '100%',
          height: 2,
          background: 'linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.5), transparent)',
        }}
        animate={{ y: [-100, window.innerHeight] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
      />

      {/* Container Principal */}
      <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '48px' }}>
        {/* Spinner Multi-Anéis */}
        <div style={styles.spinnerContainer}>
          {/* Ondas Expansivas */}
          <RippleWave delay={0} />
          <RippleWave delay={1} />
          <RippleWave delay={2} />

          {/* Anéis Rotativos */}
          <RotatingRing size={180} duration={8} direction="cw" opacity={0.3} />
          <RotatingRing size={160} duration={6} direction="ccw" opacity={0.4} />
          <RotatingRing size={140} duration={4} direction="cw" opacity={0.5} />
          <RotatingRing size={120} duration={3} direction="ccw" opacity={0.6} />
          <RotatingRing size={100} duration={5} direction="cw" opacity={0.7} />

          {/* Anel Tracejado */}
          <motion.div
            style={{
              position: 'absolute',
              width: 192,
              height: 192,
              borderRadius: '50%',
              border: '2px dashed rgba(56, 189, 248, 0.3)',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          />

          {/* Centro do Spinner */}
          <motion.div
            style={styles.centerCircle}
            animate={{
              boxShadow: [
                '0 0 20px rgba(56, 189, 248, 0.3)',
                '0 0 40px rgba(56, 189, 248, 0.5)',
                '0 0 20px rgba(56, 189, 248, 0.3)',
              ],
            }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
              <Cpu size={40} color="#38bdf8" strokeWidth={1.5} />
            </motion.div>
          </motion.div>

          {/* Indicadores de Progresso no Spinner */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, index) => (
            <motion.div
              key={angle}
              style={{
                position: 'absolute',
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: index < Math.ceil((progress / 100) * 8)
                  ? 'rgba(56, 189, 248, 0.8)'
                  : 'rgba(56, 189, 248, 0.2)',
                transform: `rotate(${angle}deg) translateY(-90px)`,
              }}
              animate={index < Math.ceil((progress / 100) * 8) ? {
                scale: [1, 1.3, 1],
                opacity: [0.8, 1, 0.8],
              } : {}}
              transition={{ duration: 0.5, repeat: Infinity, delay: index * 0.1 }}
            />
          ))}
        </div>

        {/* Titulo */}
        <motion.div
          style={{ textAlign: 'center' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 style={styles.title}>INICIALIZANDO SISTEMA</h2>
          <p style={styles.subtitle}>Aguarde enquanto os modulos sao carregados</p>
        </motion.div>

        {/* Barra de Progresso */}
        <div style={{ position: 'relative' }}>
          <div style={styles.progressContainer}>
            <motion.div
              style={styles.progressBar}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
          <div style={{ marginTop: '8px', textAlign: 'center' }}>
            <span style={{ fontFamily: 'Orbitron, sans-serif', color: '#38bdf8', fontSize: '14px' }}>
              {Math.round(progress)}%
            </span>
          </div>
        </div>

        {/* Lista de Etapas */}
        <motion.div
          style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {LOADING_STEPS.map((step, index) => (
            <LoadingStep
              key={step.id}
              step={step}
              isActive={index === currentStep}
              isCompleted={index < currentStep}
            />
          ))}
        </motion.div>
      </div>

      {/* Informacoes de Rodape */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '32px',
          display: 'flex',
          alignItems: 'center',
          gap: '24px',
          color: 'rgba(56, 189, 248, 0.4)',
          fontSize: '12px',
          fontFamily: 'Rajdhani, sans-serif',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <motion.div
            style={{ width: 8, height: 8, borderRadius: '50%', background: '#fbbf24' }}
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
          <span>CARREGANDO</span>
        </div>
        <span>|</span>
        <span>STARK INDUSTRIES</span>
        <span>|</span>
        <span>JARVIS v3.0.1</span>
      </motion.div>
    </motion.div>
  )
}

export default LoadingScreen

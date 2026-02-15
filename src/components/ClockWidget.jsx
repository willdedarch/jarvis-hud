import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const styles = {
  container: {
    position: 'relative',
    background: 'rgba(2, 6, 23, 0.7)',
    backdropFilter: 'blur(12px)',
    borderRadius: '16px',
    padding: '20px',
    border: '1px solid rgba(56, 189, 248, 0.2)',
  },
  label: {
    fontSize: '10px',
    color: 'rgba(56, 189, 248, 0.5)',
    fontFamily: 'Rajdhani, sans-serif',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    textAlign: 'center',
    marginBottom: '16px',
  },
  clockFace: {
    position: 'relative',
    width: '180px',
    height: '180px',
    borderRadius: '50%',
    background: 'radial-gradient(circle at 30% 30%, rgba(56, 189, 248, 0.1) 0%, transparent 60%), rgba(2, 6, 23, 0.8)',
    border: '2px solid rgba(56, 189, 248, 0.3)',
    boxShadow: '0 0 30px rgba(56, 189, 248, 0.2), inset 0 0 30px rgba(56, 189, 248, 0.1)',
  },
  digitalTime: {
    fontFamily: 'Orbitron, sans-serif',
    fontSize: '32px',
    color: '#38bdf8',
    textAlign: 'center',
    letterSpacing: '0.15em',
    textShadow: '0 0 20px rgba(56, 189, 248, 0.8)',
    marginTop: '16px',
  },
  digitalDate: {
    fontSize: '11px',
    color: 'rgba(56, 189, 248, 0.5)',
    fontFamily: 'Rajdhani, sans-serif',
    textAlign: 'center',
    letterSpacing: '0.15em',
    marginTop: '4px',
    textTransform: 'uppercase',
  },
  secondsRing: {
    position: 'absolute',
    inset: '-8px',
    borderRadius: '50%',
    border: '1px dashed rgba(56, 189, 248, 0.2)',
  },
  innerRing: {
    position: 'absolute',
    inset: '8px',
    borderRadius: '50%',
    border: '1px solid rgba(56, 189, 248, 0.15)',
  },
  hourMarker: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  centerDot: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    background: '#38bdf8',
    transform: 'translate(-50%, -50%)',
    boxShadow: '0 0 15px rgba(56, 189, 248, 0.8)',
    zIndex: 10,
  },
  hand: {
    position: 'absolute',
    bottom: '50%',
    left: '50%',
    transformOrigin: 'bottom center',
    borderRadius: '4px',
  },
}

// Componente de Marcador de Hora
const HourMarker = ({ hour, rotation }) => (
  <div
    style={{
      ...styles.hourMarker,
      transform: `rotate(${rotation}deg)`,
    }}
  >
    <div
      style={{
        width: '3px',
        height: '12px',
        background: 'rgba(56, 189, 248, 0.7)',
        borderRadius: '2px',
        boxShadow: '0 0 8px rgba(56, 189, 248, 0.5)',
      }}
    />
    <span
      style={{
        position: 'absolute',
        top: '20px',
        fontFamily: 'Orbitron, sans-serif',
        fontSize: '11px',
        color: 'rgba(56, 189, 248, 0.6)',
        transform: `rotate(-${rotation}deg)`,
      }}
    >
      {hour}
    </span>
  </div>
)

// Componente de Marcador de Minuto
const MinuteMarker = ({ rotation }) => (
  <div
    style={{
      position: 'absolute',
      width: '100%',
      height: '100%',
      transform: `rotate(${rotation}deg)`,
    }}
  >
    <div
      style={{
        width: '1px',
        height: '6px',
        background: 'rgba(56, 189, 248, 0.25)',
        marginTop: '4px',
        marginLeft: '50%',
      }}
    />
  </div>
)

// Ponteiro do Relogio com Glow
const ClockHand = ({ rotation, length, width, color, glowColor }) => (
  <motion.div
    style={{
      ...styles.hand,
      width: `${width}px`,
      height: `${length}px`,
      marginLeft: `${-width / 2}px`,
      background: `linear-gradient(to top, ${color}, ${glowColor})`,
      boxShadow: `0 0 10px ${glowColor}, 0 0 20px ${glowColor}`,
    }}
    animate={{ rotate: rotation }}
    transition={{ duration: 0.3, ease: 'easeOut' }}
  />
)

const ClockWidget = ({ size = 180 }) => {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  // Calcular rotacoes dos ponteiros
  const seconds = time.getSeconds()
  const minutes = time.getMinutes()
  const hours = time.getHours() % 12

  const secondRotation = seconds * 6
  const minuteRotation = minutes * 6 + seconds * 0.1
  const hourRotation = hours * 30 + minutes * 0.5

  // Gerar marcadores
  const hourMarkers = Array.from({ length: 12 }, (_, i) => ({
    hour: i === 0 ? 12 : i,
    rotation: i * 30,
  }))

  const minuteMarkers = Array.from({ length: 60 }, (_, i) => ({
    rotation: i * 6,
  })).filter((_, i) => i % 5 !== 0)

  const formatTime = (date) => {
    return date.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('pt-BR', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
    }).toUpperCase()
  }

  return (
    <motion.div
      style={styles.container}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      {/* Label */}
      <div style={styles.label}>Horario Local</div>

      {/* Container do Relogio */}
      <div style={{ ...styles.clockFace, width: size, height: size, margin: '0 auto' }}>
        {/* Anel Externo Giratorio */}
        <motion.div
          style={styles.secondsRing}
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        />

        {/* Anel Interno */}
        <div style={styles.innerRing} />

        {/* Anel de Segundos com LED */}
        <motion.div
          style={{
            position: 'absolute',
            inset: '4px',
            borderRadius: '50%',
            border: '2px solid transparent',
            borderTopColor: 'rgba(248, 113, 113, 0.6)',
          }}
          animate={{ rotate: secondRotation }}
          transition={{ duration: 0.2, ease: 'linear' }}
        />

        {/* Marcadores de Minutos */}
        {minuteMarkers.map((marker, i) => (
          <MinuteMarker key={i} rotation={marker.rotation} />
        ))}

        {/* Marcadores de Horas com Numeros */}
        {hourMarkers.map((marker, i) => (
          <HourMarker key={i} hour={marker.hour} rotation={marker.rotation} />
        ))}

        {/* Ponteiro das Horas */}
        <ClockHand
          rotation={hourRotation}
          length={size * 0.22}
          width={5}
          color="#38bdf8"
          glowColor="rgba(56, 189, 248, 0.6)"
        />

        {/* Ponteiro dos Minutos */}
        <ClockHand
          rotation={minuteRotation}
          length={size * 0.32}
          width={3}
          color="#22d3ee"
          glowColor="rgba(34, 211, 238, 0.6)"
        />

        {/* Ponteiro dos Segundos */}
        <ClockHand
          rotation={secondRotation}
          length={size * 0.38}
          width={1.5}
          color="#f87171"
          glowColor="rgba(248, 113, 113, 0.8)"
        />

        {/* Centro do Relogio */}
        <motion.div
          style={styles.centerDot}
          animate={{
            boxShadow: [
              '0 0 10px rgba(56, 189, 248, 0.8), 0 0 20px rgba(56, 189, 248, 0.4)',
              '0 0 20px rgba(56, 189, 248, 1), 0 0 40px rgba(56, 189, 248, 0.6)',
              '0 0 10px rgba(56, 189, 248, 0.8), 0 0 20px rgba(56, 189, 248, 0.4)',
            ],
          }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Anéis Decorativos Extras */}
        <motion.div
          style={{
            position: 'absolute',
            inset: '30%',
            borderRadius: '50%',
            border: '1px solid rgba(56, 189, 248, 0.1)',
          }}
          animate={{ rotate: -360 }}
          transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* Relogio Digital */}
      <motion.div
        style={styles.digitalTime}
        animate={{ opacity: [1, 0.7, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
      >
        {formatTime(time)}
      </motion.div>

      <div style={styles.digitalDate}>
        {formatDate(time)}
      </div>
    </motion.div>
  )
}

export default ClockWidget

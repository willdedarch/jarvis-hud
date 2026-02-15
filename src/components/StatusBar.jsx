import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Wifi, Battery, Signal, Cpu, HardDrive, Activity } from 'lucide-react'

// Componente de Indicador de Status
const StatusIndicator = ({ icon: Icon, label, value, color = 'primary' }) => {
  const colors = {
    primary: 'text-jarvis-primary',
    success: 'text-jarvis-success',
    warning: 'text-jarvis-warning',
    error: 'text-jarvis-error',
  }

  return (
    <motion.div
      className="flex items-center gap-2 px-3 py-1.5 glass-light rounded-full"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
    >
      <Icon className={`w-4 h-4 ${colors[color]}`} />
      <span className="text-xs text-jarvis-primary/60 font-rajdhani">{label}</span>
      <span className={`text-xs font-orbitron ${colors[color]}`}>{value}</span>
    </motion.div>
  )
}

// Componente de Relogio
const Clock = () => {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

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
      year: 'numeric',
    }).toUpperCase()
  }

  return (
    <div className="flex items-center gap-4">
      <motion.div
        className="text-right"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="font-orbitron text-2xl text-jarvis-primary tracking-wider">
          {formatTime(time)}
        </div>
        <div className="text-xs text-jarvis-primary/50 font-rajdhani tracking-wider">
          {formatDate(time)}
        </div>
      </motion.div>
    </div>
  )
}

const StatusBar = ({ systemStats }) => {
  const [wifiStrength, setWifiStrength] = useState(100)
  const [batteryLevel, setBatteryLevel] = useState(85)

  // Simular variacoes nos indicadores
  useEffect(() => {
    const interval = setInterval(() => {
      setWifiStrength(80 + Math.random() * 20)
      setBatteryLevel(80 + Math.random() * 15)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  // Determinar cor baseada no nivel
  const getColor = (value, thresholds = { warning: 50, error: 20 }) => {
    if (value < thresholds.error) return 'error'
    if (value < thresholds.warning) return 'warning'
    return 'success'
  }

  return (
    <motion.div
      className="absolute top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      {/* Lado Esquerdo - Logo e Identificacao */}
      <div className="flex items-center gap-6">
        <motion.div
          className="flex items-center gap-3"
          whileHover={{ scale: 1.02 }}
        >
          <motion.div
            className="w-10 h-10 rounded-full glass flex items-center justify-center"
            animate={{
              boxShadow: [
                '0 0 10px rgba(56, 189, 248, 0.3)',
                '0 0 20px rgba(56, 189, 248, 0.5)',
                '0 0 10px rgba(56, 189, 248, 0.3)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="font-orbitron text-sm text-jarvis-primary font-bold">J</span>
          </motion.div>
          <div>
            <h1 className="font-orbitron text-lg text-jarvis-primary tracking-wider">
              J.A.R.V.I.S.
            </h1>
            <span className="text-xs text-jarvis-primary/50 font-rajdhani">
              STARK INDUSTRIES
            </span>
          </div>
        </motion.div>

        {/* Divisor */}
        <div className="h-8 w-px bg-gradient-to-b from-transparent via-jarvis-primary/30 to-transparent" />

        {/* Status do Sistema */}
        <div className="flex items-center gap-3">
          <StatusIndicator
            icon={Cpu}
            label="CPU"
            value={`${Math.round(systemStats?.cpu || 42)}%`}
            color={getColor(100 - (systemStats?.cpu || 42))}
          />
          <StatusIndicator
            icon={Activity}
            label="RAM"
            value={`${Math.round(systemStats?.memory || 58)}%`}
            color={getColor(100 - (systemStats?.memory || 58))}
          />
          <StatusIndicator
            icon={HardDrive}
            label="DISCO"
            value={`${Math.round(systemStats?.disk || 35)}%`}
            color={getColor(100 - (systemStats?.disk || 35))}
          />
        </div>
      </div>

      {/* Centro - Status Geral */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <motion.div
          className="w-2 h-2 rounded-full bg-jarvis-success"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <span className="text-xs text-jarvis-primary/70 font-rajdhani tracking-wider uppercase">
          Sistema Operacional
        </span>
      </motion.div>

      {/* Lado Direito - Conectividade e Relogio */}
      <div className="flex items-center gap-4">
        {/* Indicadores de Conectividade */}
        <div className="flex items-center gap-3">
          <StatusIndicator
            icon={Wifi}
            label="WIFI"
            value={`${Math.round(wifiStrength)}%`}
            color={getColor(wifiStrength)}
          />
          <StatusIndicator
            icon={Battery}
            label="BATERIA"
            value={`${Math.round(batteryLevel)}%`}
            color={getColor(batteryLevel)}
          />
        </div>

        {/* Divisor */}
        <div className="h-8 w-px bg-gradient-to-b from-transparent via-jarvis-primary/30 to-transparent" />

        {/* Relogio */}
        <Clock />
      </div>
    </motion.div>
  )
}

export default StatusBar

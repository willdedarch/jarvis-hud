import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Cpu, HardDrive, Activity, Wifi, Server, Database, Thermometer, Zap } from 'lucide-react'

// Componente de Barra de Progresso Circular
const CircularProgress = ({ value, size = 80, strokeWidth = 6, color = '#38bdf8', label, icon: Icon }) => {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (value / 100) * circumference

  // Determinar cor baseada no valor
  const getColor = () => {
    if (value > 80) return '#f87171' // red
    if (value > 60) return '#fbbf24' // amber
    return color
  }

  return (
    <motion.div
      className="relative flex flex-col items-center"
      whileHover={{ scale: 1.05 }}
    >
      <div className="relative" style={{ width: size, height: size }}>
        {/* Fundo do circulo */}
        <svg className="absolute inset-0 -rotate-90" width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(56, 189, 248, 0.1)"
            strokeWidth={strokeWidth}
          />
        </svg>

        {/* Barra de progresso */}
        <svg className="absolute inset-0 -rotate-90" width={size} height={size}>
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={getColor()}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{
              strokeDasharray: circumference,
              filter: `drop-shadow(0 0 6px ${getColor()})`,
            }}
          />
        </svg>

        {/* Centro com icone e valor */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Icon className="w-4 h-4 mb-0.5" style={{ color: getColor() }} />
          <span className="font-orbitron text-sm" style={{ color: getColor() }}>
            {value}%
          </span>
        </div>
      </div>

      {/* Label */}
      <span className="mt-2 text-xs text-jarvis-primary/50 font-rajdhani">{label}</span>
    </motion.div>
  )
}

// Componente de Barra Linear
const LinearStat = ({ label, value, max = 100, color = '#38bdf8', icon: Icon }) => {
  const percentage = (value / max) * 100

  return (
    <div className="flex items-center gap-3">
      <Icon className="w-4 h-4 text-jarvis-primary/60" />
      <div className="flex-1">
        <div className="flex justify-between mb-1">
          <span className="text-xs text-jarvis-primary/50">{label}</span>
          <span className="text-xs font-orbitron text-jarvis-primary">{value}</span>
        </div>
        <div className="h-1.5 bg-jarvis-bg/50 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: color }}
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      </div>
    </div>
  )
}

// Componente de Grafico de Historico Simples
const MiniChart = ({ data, color = '#38bdf8', height = 40 }) => {
  const max = Math.max(...data)
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * 100
    const y = height - (value / max) * height
    return `${x},${y}`
  }).join(' ')

  return (
    <svg className="w-full" height={height} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Area preenchida */}
      <motion.polygon
        points={`0,${height} ${points} 100,${height}`}
        fill={`url(#gradient-${color})`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      />
      {/* Linha */}
      <motion.polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        style={{ filter: `drop-shadow(0 0 4px ${color})` }}
      />
    </svg>
  )
}

const SystemWidget = () => {
  const [stats, setStats] = useState({
    cpu: 42,
    memory: 58,
    disk: 35,
    network: { up: 2.4, down: 15.8 },
    uptime: '12:34:56',
    processes: 156,
  })

  const [history, setHistory] = useState({
    cpu: Array(20).fill(0).map(() => Math.random() * 50 + 20),
    memory: Array(20).fill(0).map(() => Math.random() * 30 + 40),
  })

  // Simular atualizacao de stats
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        cpu: Math.min(100, Math.max(10, prev.cpu + (Math.random() - 0.5) * 15)),
        memory: Math.min(100, Math.max(20, prev.memory + (Math.random() - 0.5) * 5)),
        network: {
          up: Math.max(0.1, prev.network.up + (Math.random() - 0.5) * 2),
          down: Math.max(0.1, prev.network.down + (Math.random() - 0.5) * 5),
        },
      }))

      // Atualizar historico
      setHistory(prev => ({
        cpu: [...prev.cpu.slice(1), stats.cpu],
        memory: [...prev.memory.slice(1), stats.memory],
      }))
    }, 2000)

    return () => clearInterval(interval)
  }, [stats.cpu, stats.memory])

  return (
    <motion.div
      className="glass rounded-2xl p-4"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        boxShadow: '0 0 20px rgba(56, 189, 248, 0.2)',
      }}
    >
      {/* Cabecalho */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs text-jarvis-primary/50 font-rajdhani tracking-wider uppercase">
          Sistema
        </span>
        <div className="flex items-center gap-2">
          <motion.div
            className="w-2 h-2 rounded-full bg-jarvis-success"
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <span className="text-xs text-jarvis-success font-rajdhani">Online</span>
        </div>
      </div>

      {/* Circulos de Progresso Principal */}
      <div className="flex justify-around mb-4">
        <CircularProgress
          value={Math.round(stats.cpu)}
          label="CPU"
          icon={Cpu}
          color="#38bdf8"
        />
        <CircularProgress
          value={Math.round(stats.memory)}
          label="RAM"
          icon={Activity}
          color="#22d3ee"
        />
        <CircularProgress
          value={Math.round(stats.disk)}
          label="Disco"
          icon={HardDrive}
          color="#34d399"
        />
      </div>

      {/* Graficos de Historico */}
      <div className="space-y-3 mb-4">
        <div>
          <span className="text-xs text-jarvis-primary/50 mb-1 block">Historico CPU</span>
          <MiniChart data={history.cpu} color="#38bdf8" height={30} />
        </div>
        <div>
          <span className="text-xs text-jarvis-primary/50 mb-1 block">Historico RAM</span>
          <MiniChart data={history.memory} color="#22d3ee" height={30} />
        </div>
      </div>

      {/* Divisor */}
      <div className="h-px bg-gradient-to-r from-transparent via-jarvis-primary/30 to-transparent mb-3" />

      {/* Stats Adicionais */}
      <div className="space-y-2">
        <LinearStat
          label="Upload"
          value={`${stats.network.up.toFixed(1)} MB/s`}
          icon={Wifi}
          color="#38bdf8"
        />
        <LinearStat
          label="Download"
          value={`${stats.network.down.toFixed(1)} MB/s`}
          icon={Wifi}
          color="#34d399"
        />
        <LinearStat
          label="Processos"
          value={stats.processes.toString()}
          icon={Server}
          color="#22d3ee"
        />
        <LinearStat
          label="Uptime"
          value={stats.uptime}
          icon={Zap}
          color="#fbbf24"
        />
      </div>
    </motion.div>
  )
}

export default SystemWidget

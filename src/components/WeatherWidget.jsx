import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Cloud, Sun, CloudRain, CloudSnow, Wind, Droplets, Thermometer, Eye } from 'lucide-react'

// Dados simulados de clima
const WEATHER_DATA = {
  temperature: 24,
  humidity: 65,
  windSpeed: 12,
  condition: 'partly-cloudy', // sunny, cloudy, rainy, snowy, partly-cloudy
  visibility: 10,
  location: 'Sao Paulo, BR',
  forecast: [
    { day: 'Amanha', temp: 26, condition: 'sunny' },
    { day: 'Qua', temp: 23, condition: 'rainy' },
    { day: 'Qui', temp: 25, condition: 'partly-cloudy' },
  ]
}

// Componente de Icone de Clima Animado
const WeatherIcon = ({ condition, size = 48 }) => {
  const icons = {
    sunny: Sun,
    cloudy: Cloud,
    rainy: CloudRain,
    snowy: CloudSnow,
    'partly-cloudy': Cloud,
  }

  const Icon = icons[condition] || Sun

  return (
    <motion.div
      animate={{
        y: condition === 'rainy' ? [0, -5, 0] : [0, -3, 0],
        rotate: condition === 'sunny' ? [0, 5, 0, -5, 0] : 0,
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <Icon className="text-jarvis-warning" style={{ width: size, height: size }} />
    </motion.div>
  )
}

// Componente de Stat do Clima
const WeatherStat = ({ icon: Icon, label, value, unit, color }) => (
  <motion.div
    className="flex items-center gap-2"
    whileHover={{ scale: 1.05 }}
  >
    <Icon className={`w-4 h-4 ${color}`} />
    <span className="text-xs text-jarvis-primary/50">{label}</span>
    <span className={`text-xs font-orbitron ${color}`}>{value}{unit}</span>
  </motion.div>
)

// Componente de Previsao
const ForecastItem = ({ day, temp, condition }) => (
  <motion.div
    className="flex flex-col items-center gap-1 p-2 glass-light rounded-lg"
    whileHover={{ scale: 1.05 }}
  >
    <span className="text-xs text-jarvis-primary/50 font-rajdhani">{day}</span>
    <WeatherIcon condition={condition} size={24} />
    <span className="text-sm font-orbitron text-jarvis-primary">{temp}°</span>
  </motion.div>
)

const WeatherWidget = () => {
  const [weather, setWeather] = useState(WEATHER_DATA)
  const [time, setTime] = useState(new Date())

  // Atualizar hora
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000)
    return () => clearInterval(timer)
  }, [])

  // Simular variacoes de temperatura
  useEffect(() => {
    const interval = setInterval(() => {
      setWeather(prev => ({
        ...prev,
        temperature: prev.temperature + (Math.random() - 0.5) * 2,
        humidity: Math.min(100, Math.max(0, prev.humidity + (Math.random() - 0.5) * 5)),
      }))
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      className="glass rounded-2xl p-4 w-64"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      style={{
        boxShadow: '0 0 20px rgba(56, 189, 248, 0.2)',
      }}
    >
      {/* Cabecalho com Localizacao */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-jarvis-primary/50 font-rajdhani tracking-wider uppercase">
          Clima
        </span>
        <span className="text-xs text-jarvis-primary/70 font-rajdhani">
          {weather.location}
        </span>
      </div>

      {/* Temperatura Principal */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <WeatherIcon condition={weather.condition} size={56} />
          <div>
            <motion.div
              className="font-orbitron text-4xl text-jarvis-text"
              animate={{ opacity: [1, 0.8, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {Math.round(weather.temperature)}°
            </motion.div>
            <span className="text-xs text-jarvis-primary/50 capitalize">
              {weather.condition.replace('-', ' ')}
            </span>
          </div>
        </div>
      </div>

      {/* Estatisticas */}
      <div className="space-y-2 mb-4">
        <WeatherStat
          icon={Droplets}
          label="Umidade"
          value={Math.round(weather.humidity)}
          unit="%"
          color="text-jarvis-secondary"
        />
        <WeatherStat
          icon={Wind}
          label="Vento"
          value={weather.windSpeed}
          unit=" km/h"
          color="text-jarvis-primary"
        />
        <WeatherStat
          icon={Eye}
          label="Visibilidade"
          value={weather.visibility}
          unit=" km"
          color="text-jarvis-success"
        />
      </div>

      {/* Divisor */}
      <div className="h-px bg-gradient-to-r from-transparent via-jarvis-primary/30 to-transparent mb-3" />

      {/* Previsao */}
      <div>
        <span className="text-xs text-jarvis-primary/50 font-rajdhani block mb-2">
          Previsao
        </span>
        <div className="flex gap-2 justify-between">
          {weather.forecast.map((item, index) => (
            <ForecastItem key={index} {...item} />
          ))}
        </div>
      </div>

      {/* Ultima Atualizacao */}
      <div className="mt-3 text-center">
        <span className="text-xs text-jarvis-primary/30 font-rajdhani">
          Atualizado: {time.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </motion.div>
  )
}

export default WeatherWidget

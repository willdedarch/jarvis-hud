import { motion } from 'framer-motion'
import { useMemo, useState, useEffect } from 'react'

// Componente de Ponto de Grid Animado
const GridPoint = ({ x, y, delay }) => (
  <motion.circle
    cx={x}
    cy={y}
    r="1.5"
    fill="rgba(56, 189, 248, 0.3)"
    initial={{ opacity: 0, scale: 0 }}
    animate={{
      opacity: [0.2, 0.5, 0.2],
      scale: [0.8, 1.2, 0.8],
    }}
    transition={{
      duration: 3,
      delay: delay,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  />
)

// Componente de Linha de Grid
const GridLine = ({ x1, y1, x2, y2 }) => (
  <motion.line
    x1={x1}
    y1={y1}
    x2={x2}
    y2={y2}
    stroke="rgba(56, 189, 248, 0.08)"
    strokeWidth="1"
    initial={{ pathLength: 0, opacity: 0 }}
    animate={{ pathLength: 1, opacity: 1 }}
    transition={{ duration: 2, ease: 'easeOut' }}
  />
)

const HolographicGrid = ({ opacity = 0.15, gridSize = 50, animated = true }) => {
  const [dimensions, setDimensions] = useState({ width: 1920, height: 1080 })

  // Atualizar dimensoes quando a janela mudar de tamanho
  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    updateDimensions()
    window.addEventListener('resize', updateDimensions)
    return () => window.removeEventListener('resize', updateDimensions)
  }, [])

  const { width, height } = dimensions

  // Gerar pontos do grid
  const gridPoints = useMemo(() => {
    const points = []
    const cols = Math.ceil(width / gridSize) + 1
    const rows = Math.ceil(height / gridSize) + 1

    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        // Adicionar pontos apenas em algumas intersecoes para performance
        if (Math.random() > 0.7) {
          points.push({
            x: i * gridSize,
            y: j * gridSize,
            delay: Math.random() * 5,
          })
        }
      }
    }
    return points
  }, [gridSize, width, height])

  // Gerar linhas horizontais e verticais
  const gridLines = useMemo(() => {
    const lines = { horizontal: [], vertical: [] }
    const cols = Math.ceil(width / gridSize)
    const rows = Math.ceil(height / gridSize)

    for (let i = 0; i <= rows; i++) {
      lines.horizontal.push({
        x1: 0,
        y1: i * gridSize,
        x2: width,
        y2: i * gridSize,
      })
    }

    for (let i = 0; i <= cols; i++) {
      lines.vertical.push({
        x1: i * gridSize,
        y1: 0,
        x2: i * gridSize,
        y2: height,
      })
    }

    return lines
  }, [gridSize, width, height])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ opacity }}>
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Linhas do Grid */}
        <g className="grid-lines">
          {gridLines.horizontal.map((line, i) => (
            <GridLine key={`h-${i}`} {...line} />
          ))}
          {gridLines.vertical.map((line, i) => (
            <GridLine key={`v-${i}`} {...line} />
          ))}
        </g>

        {/* Pontos Animados nas Intersecoes */}
        {animated && (
          <g className="grid-points">
            {gridPoints.map((point, i) => (
              <GridPoint key={i} {...point} />
            ))}
          </g>
        )}
      </svg>

      {/* Efeito de Gradiente nas Bordas */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at center, transparent 0%, rgba(2, 6, 23, 0.8) 100%),
            linear-gradient(0deg, rgba(2, 6, 23, 0.9) 0%, transparent 10%, transparent 90%, rgba(2, 6, 23, 0.9) 100%),
            linear-gradient(90deg, rgba(2, 6, 23, 0.9) 0%, transparent 10%, transparent 90%, rgba(2, 6, 23, 0.9) 100%)
          `,
        }}
      />

      {/* Ondas de Radar Ocasionais */}
      {animated && (
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-jarvis-primary/10"
          initial={{ width: 0, height: 0, opacity: 0 }}
          animate={{
            width: ['0px', '800px', '1200px'],
            height: ['0px', '800px', '1200px'],
            opacity: [0, 0.3, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatDelay: 5,
            ease: 'easeOut',
          }}
        />
      )}
    </div>
  )
}

export default HolographicGrid

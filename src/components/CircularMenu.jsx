import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home,
  Settings,
  MessageSquare,
  Calendar,
  FileText,
  Camera,
  Music,
  Zap,
  Globe,
  Mail,
  X,
} from 'lucide-react'
import { useSound } from '../hooks/useSound'

// Itens do menu
const MENU_ITEMS = [
  { id: 'home', icon: Home, label: 'Inicio', color: '#38bdf8' },
  { id: 'messages', icon: MessageSquare, label: 'Mensagens', color: '#34d399' },
  { id: 'calendar', icon: Calendar, label: 'Agenda', color: '#fbbf24' },
  { id: 'files', icon: FileText, label: 'Arquivos', color: '#f87171' },
  { id: 'camera', icon: Camera, label: 'Camera', color: '#a78bfa' },
  { id: 'music', icon: Music, label: 'Musica', color: '#fb7185' },
  { id: 'browser', icon: Globe, label: 'Navegador', color: '#38bdf8' },
  { id: 'email', icon: Mail, label: 'Email', color: '#22d3ee' },
]

// Componente de Item do Menu
const MenuItem = ({ item, index, isOpen, toggleMenu, selectedIndex, setSelectedIndex, playClick, playHover }) => {
  const Icon = item.icon
  const angle = (index * 360) / MENU_ITEMS.length
  const radius = 120
  const isSelected = selectedIndex === index

  // Calcular posicao no circulo
  const x = Math.cos((angle - 90) * (Math.PI / 180)) * radius
  const y = Math.sin((angle - 90) * (Math.PI / 180)) * radius

  const itemVariants = {
    closed: {
      x: 0,
      y: 0,
      opacity: 0,
      scale: 0,
    },
    open: {
      x: x,
      y: y,
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 20,
        delay: index * 0.05,
      },
    },
  }

  return (
    <motion.button
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full glass flex items-center justify-center cursor-pointer group"
      variants={itemVariants}
      initial="closed"
      animate={isOpen ? 'open' : 'closed'}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => {
        setSelectedIndex(index)
        playClick()
        // Acao do item
        console.log(`Selecionado: ${item.label}`)
      }}
      onHoverStart={playHover}
      style={{
        boxShadow: isSelected
          ? `0 0 30px ${item.color}50, 0 0 60px ${item.color}30`
          : `0 0 15px ${item.color}30`,
        borderColor: `${item.color}50`,
      }}
    >
      <Icon
        className="w-6 h-6 transition-colors"
        style={{ color: item.color }}
      />

      {/* Label do Item */}
      <motion.div
        className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-1 rounded glass-light opacity-0 group-hover:opacity-100 transition-opacity"
        initial={{ opacity: 0, y: -5 }}
        whileHover={{ opacity: 1, y: 0 }}
      >
        <span className="text-xs text-jarvis-text font-rajdhani">{item.label}</span>
      </motion.div>

      {/* Efeito de selecao */}
      {isSelected && (
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ border: `2px solid ${item.color}` }}
          initial={{ scale: 1, opacity: 1 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      )}
    </motion.button>
  )
}

// Componente de Botao Central
const CenterButton = ({ isOpen, onClick, hoveredItem }) => (
  <motion.button
    className="relative w-20 h-20 rounded-full glass flex items-center justify-center cursor-pointer z-10"
    onClick={onClick}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    animate={{
      boxShadow: isOpen
        ? '0 0 40px rgba(56, 189, 248, 0.6), 0 0 80px rgba(56, 189, 248, 0.3)'
        : '0 0 20px rgba(56, 189, 248, 0.4), 0 0 40px rgba(56, 189, 248, 0.2)',
    }}
    transition={{ duration: 0.3 }}
  >
    {/* Anel Giratorio */}
    <motion.div
      className="absolute inset-0 rounded-full"
      style={{
        border: '2px dashed rgba(56, 189, 248, 0.4)',
      }}
      animate={{ rotate: isOpen ? 180 : 0 }}
      transition={{ duration: 0.5 }}
    />

    {/* Icone Central */}
    <AnimatePresence mode="wait">
      {isOpen ? (
        <motion.div
          key="close"
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <X className="w-8 h-8 text-jarvis-primary" />
        </motion.div>
      ) : (
        <motion.div
          key="menu"
          initial={{ rotate: 90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: -90, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Zap className="w-8 h-8 text-jarvis-primary" />
        </motion.div>
      )}
    </AnimatePresence>

    {/* Texto quando hover em item */}
    <AnimatePresence>
      {hoveredItem && isOpen && (
        <motion.div
          className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded glass"
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
        >
          <span className="text-sm text-jarvis-text font-rajdhani">{hoveredItem}</span>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.button>
)

// Componente de Anel Decorativo
const DecorativeRing = ({ size, duration, direction }) => (
  <motion.div
    className="absolute rounded-full border border-jarvis-primary/20"
    style={{ width: size, height: size }}
    animate={{ rotate: direction === 'cw' ? 360 : -360 }}
    transition={{ duration: duration, repeat: Infinity, ease: 'linear' }}
  />
)

const CircularMenu = ({ onItemSelect }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [hoveredItem, setHoveredItem] = useState(null)
  const { playMenuOpen, playMenuClose, playClick, playHover } = useSound()

  const toggleMenu = () => {
    if (isOpen) {
      playMenuClose()
    } else {
      playMenuOpen()
    }
    setIsOpen(!isOpen)
    if (isOpen) {
      setSelectedIndex(null)
    }
  }

  return (
    <div className="relative w-80 h-80 flex items-center justify-center">
      {/* Anéis Decorativos */}
      <DecorativeRing size={280} duration={30} direction="cw" />
      <DecorativeRing size={320} duration={40} direction="ccw" />
      <DecorativeRing size={360} duration={50} direction="cw" />

      {/* Anel Tracejado Interno */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 240,
          height: 240,
          border: '2px dashed rgba(56, 189, 248, 0.15)',
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      />

      {/* Itens do Menu */}
      <AnimatePresence>
        {MENU_ITEMS.map((item, index) => (
          <MenuItem
            key={item.id}
            item={item}
            index={index}
            isOpen={isOpen}
            toggleMenu={toggleMenu}
            selectedIndex={selectedIndex}
            setSelectedIndex={setSelectedIndex}
            playClick={playClick}
            playHover={playHover}
          />
        ))}
      </AnimatePresence>

      {/* Botao Central */}
      <CenterButton
        isOpen={isOpen}
        onClick={toggleMenu}
        hoveredItem={hoveredItem}
      />

      {/* Texto de Instrucao */}
      {!isOpen && (
        <motion.div
          className="absolute -bottom-16 left-1/2 -translate-x-1/2 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <span className="text-xs text-jarvis-primary/50 font-rajdhani tracking-wider">
            CLIQUE PARA ABRIR O MENU
          </span>
        </motion.div>
      )}
    </div>
  )
}

export default CircularMenu

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import BootScreen from './components/BootScreen'
import LoadingScreen from './components/LoadingScreen'
import JarvisHUD from './components/JarvisHUD'
import { useSound } from './hooks/useSound'

const SYSTEM_STATES = {
  BOOT: 'boot',
  LOADING: 'loading',
  READY: 'ready'
}

function App() {
  const [systemState, setSystemState] = useState(SYSTEM_STATES.BOOT)
  const [isLoadingComplete, setIsLoadingComplete] = useState(false)

  const { playTransition, playSuccess } = useSound()

  const handleStartSystem = useCallback(() => {
    playTransition()
    setSystemState(SYSTEM_STATES.LOADING)
  }, [playTransition])

  const handleLoadingComplete = useCallback(() => {
    setIsLoadingComplete(true)
    playSuccess()
    setTimeout(() => {
      setSystemState(SYSTEM_STATES.READY)
    }, 500)
  }, [playSuccess])

  useEffect(() => {
    const handleContextMenu = (e) => e.preventDefault()
    document.addEventListener('contextmenu', handleContextMenu)
    return () => document.removeEventListener('contextmenu', handleContextMenu)
  }, [])

  return (
    <div
      className="w-full h-screen overflow-hidden relative"
      style={{ backgroundColor: '#020617' }}
    >
      <div
        className="absolute inset-0 z-50 pointer-events-none"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(56, 189, 248, 0.03) 2px, rgba(56, 189, 248, 0.03) 4px)'
        }}
      />

      <AnimatePresence mode="wait">
        {systemState === SYSTEM_STATES.BOOT && (
          <BootScreen key="boot" onStart={handleStartSystem} />
        )}

        {systemState === SYSTEM_STATES.LOADING && (
          <LoadingScreen key="loading" onComplete={handleLoadingComplete} />
        )}

        {systemState === SYSTEM_STATES.READY && (
          <JarvisHUD key="hud" />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App

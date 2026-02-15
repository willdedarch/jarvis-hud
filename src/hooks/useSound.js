import { useCallback, useRef } from 'react'

/**
 * Hook para gerar sons futurísticos usando Web Audio API
 */
export const useSound = () => {
  const audioContextRef = useRef(null)

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)()
    }
    return audioContextRef.current
  }, [])

  const createTone = useCallback((frequency, duration, type = 'sine', volume = 0.3) => {
    const ctx = getAudioContext()
    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)

    oscillator.type = type
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime)

    gainNode.gain.setValueAtTime(0, ctx.currentTime)
    gainNode.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.01)
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)

    oscillator.start(ctx.currentTime)
    oscillator.stop(ctx.currentTime + duration)
  }, [getAudioContext])

  const playBoot = useCallback(() => {
    const ctx = getAudioContext()
    const frequencies = [220, 277, 330, 440, 554]

    frequencies.forEach((freq, i) => {
      setTimeout(() => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()

        osc.connect(gain)
        gain.connect(ctx.destination)

        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, ctx.currentTime)

        gain.gain.setValueAtTime(0, ctx.currentTime)
        gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.05)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8)

        osc.start(ctx.currentTime)
        osc.stop(ctx.currentTime + 0.8)
      }, i * 100)
    })
  }, [getAudioContext])

  const playClick = useCallback(() => {
    createTone(800, 0.08, 'sine', 0.2)
    setTimeout(() => createTone(1000, 0.05, 'sine', 0.15), 30)
  }, [createTone])

  const playHover = useCallback(() => {
    createTone(600, 0.05, 'sine', 0.08)
  }, [createTone])

  const playTransition = useCallback(() => {
    const ctx = getAudioContext()

    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.type = 'sine'
    osc.frequency.setValueAtTime(200, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.3)

    gain.gain.setValueAtTime(0, ctx.currentTime)
    gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.05)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4)

    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 0.4)

    setTimeout(() => createTone(440, 0.2, 'triangle', 0.1), 100)
  }, [getAudioContext, createTone])

  const playSuccess = useCallback(() => {
    const ctx = getAudioContext()
    const frequencies = [523, 659, 784]

    frequencies.forEach((freq, i) => {
      setTimeout(() => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()

        osc.connect(gain)
        gain.connect(ctx.destination)

        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, ctx.currentTime)

        gain.gain.setValueAtTime(0, ctx.currentTime)
        gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.05)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6)

        osc.start(ctx.currentTime)
        osc.stop(ctx.currentTime + 0.6)
      }, i * 50)
    })
  }, [getAudioContext])

  const playError = useCallback(() => {
    const ctx = getAudioContext()

    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(400, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.4)

    gain.gain.setValueAtTime(0, ctx.currentTime)
    gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5)

    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 0.5)
  }, [getAudioContext])

  const playNotification = useCallback(() => {
    createTone(880, 0.1, 'sine', 0.2)
    setTimeout(() => createTone(1100, 0.15, 'sine', 0.15), 100)
  }, [createTone])

  const playMenuOpen = useCallback(() => {
    const ctx = getAudioContext()

    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()

        osc.connect(gain)
        gain.connect(ctx.destination)

        osc.type = 'sine'
        osc.frequency.setValueAtTime(300 + i * 100, ctx.currentTime)

        gain.gain.setValueAtTime(0, ctx.currentTime)
        gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.02)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1)

        osc.start(ctx.currentTime)
        osc.stop(ctx.currentTime + 0.1)
      }, i * 30)
    }
  }, [getAudioContext])

  const playMenuClose = useCallback(() => {
    const ctx = getAudioContext()

    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()

        osc.connect(gain)
        gain.connect(ctx.destination)

        osc.type = 'sine'
        osc.frequency.setValueAtTime(700 - i * 80, ctx.currentTime)

        gain.gain.setValueAtTime(0, ctx.currentTime)
        gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.02)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08)

        osc.start(ctx.currentTime)
        osc.stop(ctx.currentTime + 0.08)
      }, i * 25)
    }
  }, [getAudioContext])

  const playVoiceStart = useCallback(() => {
    createTone(440, 0.15, 'sine', 0.15)
    setTimeout(() => createTone(550, 0.15, 'sine', 0.12), 80)
    setTimeout(() => createTone(660, 0.2, 'sine', 0.1), 160)
  }, [createTone])

  const playLoading = useCallback(() => {
    return () => {}
  }, [])

  return {
    playBoot,
    playClick,
    playHover,
    playLoading,
    playTransition,
    playSuccess,
    playError,
    playNotification,
    playMenuOpen,
    playMenuClose,
    playVoiceStart,
  }
}

export default useSound

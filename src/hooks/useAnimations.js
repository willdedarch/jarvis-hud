import { useState, useEffect, useCallback, useRef } from 'react'
import { useAnimation } from 'framer-motion'

/**
 * Hook para animacoes de entrada/saida com stagger
 */
export const useStaggerAnimation = (itemCount, delay = 0.1) => {
  const controls = useAnimation()

  const startAnimation = useCallback(() => {
    controls.start((i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * delay,
        duration: 0.5,
        ease: 'easeOut',
      },
    }))
  }, [controls, delay])

  const resetAnimation = useCallback(() => {
    controls.start({ opacity: 0, y: 20 })
  }, [controls])

  return {
    controls,
    startAnimation,
    resetAnimation,
    getItemProps: (index) => ({
      custom: index,
      initial: { opacity: 0, y: 20 },
      animate: controls,
    }),
  }
}

/**
 * Hook para animacao de typing effect
 */
export const useTypingEffect = (text, speed = 100, onComplete) => {
  const [displayText, setDisplayText] = useState('')
  const [isComplete, setIsComplete] = useState(false)
  const indexRef = useRef(0)

  useEffect(() => {
    if (indexRef.current < text.length) {
      const timer = setTimeout(() => {
        setDisplayText(text.slice(0, indexRef.current + 1))
        indexRef.current += 1
      }, speed)

      return () => clearTimeout(timer)
    } else if (!isComplete) {
      setIsComplete(true)
      onComplete?.()
    }
  }, [displayText, text, speed, isComplete, onComplete])

  const reset = useCallback(() => {
    indexRef.current = 0
    setDisplayText('')
    setIsComplete(false)
  }, [])

  return { displayText, isComplete, reset }
}

/**
 * Hook para animacao de pulse/glow
 */
export const usePulseAnimation = (interval = 2000) => {
  const [isPulsing, setIsPulsing] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setIsPulsing(true)
      setTimeout(() => setIsPulsing(false), 500)
    }, interval)

    return () => clearInterval(timer)
  }, [interval])

  return isPulsing
}

/**
 * Hook para animacao de hover com escala
 */
export const useHoverScale = (scale = 1.05) => {
  const [isHovered, setIsHovered] = useState(false)

  const hoverProps = {
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => setIsHovered(false),
    animate: { scale: isHovered ? scale : 1 },
    transition: { duration: 0.2 },
  }

  return { isHovered, hoverProps }
}

/**
 * Hook para animacao de contador
 */
export const useCountUp = (end, duration = 2000, start = 0) => {
  const [count, setCount] = useState(start)

  useEffect(() => {
    let startTime
    let animationFrame

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = (timestamp - startTime) / duration

      if (progress < 1) {
        setCount(Math.floor(start + (end - start) * progress))
        animationFrame = requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration, start])

  return count
}

/**
 * Hook para animacao de progresso
 */
export const useProgress = (targetProgress, duration = 1000) => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let startTime
    let animationFrame

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)

      setProgress(progress * targetProgress)

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationFrame)
  }, [targetProgress, duration])

  return progress
}

/**
 * Hook para animacao de fade in/out
 */
export const useFadeAnimation = (initialVisible = false) => {
  const [isVisible, setIsVisible] = useState(initialVisible)
  const controls = useAnimation()

  useEffect(() => {
    if (isVisible) {
      controls.start({
        opacity: 1,
        transition: { duration: 0.3 },
      })
    } else {
      controls.start({
        opacity: 0,
        transition: { duration: 0.3 },
      })
    }
  }, [isVisible, controls])

  const show = useCallback(() => setIsVisible(true), [])
  const hide = useCallback(() => setIsVisible(false), [])
  const toggle = useCallback(() => setIsVisible(prev => !prev), [])

  return { isVisible, controls, show, hide, toggle }
}

/**
 * Hook para animacao de slide
 */
export const useSlideAnimation = (direction = 'left', distance = 50) => {
  const [isSlid, setIsSlid] = useState(false)
  const controls = useAnimation()

  const directions = {
    left: { x: -distance, y: 0 },
    right: { x: distance, y: 0 },
    up: { x: 0, y: -distance },
    down: { x: 0, y: distance },
  }

  useEffect(() => {
    if (isSlid) {
      controls.start({
        x: 0,
        y: 0,
        opacity: 1,
        transition: { duration: 0.5, ease: 'easeOut' },
      })
    } else {
      controls.start({
        ...directions[direction],
        opacity: 0,
      })
    }
  }, [isSlid, controls, direction, directions])

  const slideIn = useCallback(() => setIsSlid(true), [])
  const slideOut = useCallback(() => setIsSlid(false), [])

  return { isSlid, controls, slideIn, slideOut }
}

/**
 * Hook para animacao de rotacao continua
 */
export const useContinuousRotation = (duration = 10) => {
  const [rotation, setRotation] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation(prev => (prev + 1) % 360)
    }, (duration * 1000) / 360)

    return () => clearInterval(interval)
  }, [duration])

  return rotation
}

export default {
  useStaggerAnimation,
  useTypingEffect,
  usePulseAnimation,
  useHoverScale,
  useCountUp,
  useProgress,
  useFadeAnimation,
  useSlideAnimation,
  useContinuousRotation,
}

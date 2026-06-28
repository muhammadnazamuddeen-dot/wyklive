import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { modernTap, modernTapLight } from './ClayPressable'

/**
 * ClayLink — A React Router Link wrapper with a clean press animation.
 */
export function ClayLink({ to, children, className, variant = 'default', ...props }) {
  const navigate = useNavigate()
  const [isNavigating, setIsNavigating] = useState(false)

  const tapVariant = variant === 'light' ? modernTapLight : modernTap

  const handleTap = useCallback(() => {
    if (isNavigating) return
    setIsNavigating(true)
    setTimeout(() => {
      navigate(to)
      setTimeout(() => setIsNavigating(false), 100)
    }, 100)
  }, [to, navigate, isNavigating])

  return (
    <motion.div
      className={className}
      whileTap={tapVariant}
      onClick={handleTap}
      style={{ cursor: 'pointer', transformOrigin: 'center center' }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/**
 * ClayLinkInline — Same as ClayLink but for inline text links.
 */
export function ClayLinkInline({ to, children, className, ...props }) {
  const navigate = useNavigate()
  const [isNavigating, setIsNavigating] = useState(false)

  const handleTap = useCallback(() => {
    if (isNavigating) return
    setIsNavigating(true)
    setTimeout(() => {
      navigate(to)
      setTimeout(() => setIsNavigating(false), 100)
    }, 80)
  }, [to, navigate, isNavigating])

  return (
    <motion.span
      className={className}
      whileTap={{ scale: 0.96, transition: { type: 'spring', stiffness: 400, damping: 17 } }}
      onClick={handleTap}
      style={{ cursor: 'pointer', display: 'inline-block', transformOrigin: 'center center' }}
      {...props}
    >
      {children}
    </motion.span>
  )
}

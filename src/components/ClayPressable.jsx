import { motion } from 'framer-motion'

/**
 * ModernPressable — Wraps any element with a clean, subtle press effect.
 *
 * On press:
 * - Gentle scale-down (scale 0.97)
 * - Shadow reduces slightly
 * - Springs back with a smooth ease
 */
export const modernTap = {
  scale: 0.97,
  boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
  transition: {
    type: 'spring',
    stiffness: 400,
    damping: 17,
    mass: 0.8,
  },
}

export const modernTapLight = {
  scale: 0.98,
  transition: {
    type: 'spring',
    stiffness: 400,
    damping: 17,
    mass: 0.8,
  },
}

export const modernCardTap = {
  scale: 0.985,
  boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
  transition: {
    type: 'spring',
    stiffness: 350,
    damping: 15,
    mass: 0.7,
  },
}

// Re-export ClayLink and ClayLinkInline for convenience
export { ClayLink, ClayLinkInline } from './ClayLink'

export default function ModernPressable({ children, className, onClick, variant = 'default', ...props }) {
  const tapVariant = variant === 'card' ? modernCardTap : variant === 'light' ? modernTapLight : modernTap

  return (
    <motion.div
      className={className}
      whileTap={tapVariant}
      onClick={onClick}
      style={{ cursor: 'pointer', transformOrigin: 'center center' }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

/**
 * Elite Motion Library
 * Apple-level animation curves for institutional-grade UX
 * No bouncing, no spring madness - just smooth, confident motion
 */

/**
 * Apple's signature ease curve
 * Used for: panels, cards, all main UI transitions
 * Duration: 0.55s (Apple standard)
 */
export const smoothIn = {
  hidden: { 
    opacity: 0, 
    y: 16, 
    scale: 0.98 
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] // Apple's cubic-bezier
    }
  }
}

/**
 * Faster variant for small elements
 * Used for: buttons, badges, status indicators
 * Duration: 0.35s
 */
export const quickFade = {
  hidden: { 
    opacity: 0, 
    scale: 0.96 
  },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1]
    }
  }
}

/**
 * Slide from bottom (elegant)
 * Used for: modals, alerts, success messages
 * Duration: 0.45s
 */
export const slideFromBottom = {
  hidden: { 
    opacity: 0, 
    y: 24 
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1]
    }
  },
  exit: {
    opacity: 0,
    y: 24,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1]
    }
  }
}

/**
 * Stagger container for lists
 * Used for: activity logs, order lists
 */
export const staggerContainer = {
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
}

export const staggerItem = {
  hidden: { 
    opacity: 0, 
    x: -12 
  },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1]
    }
  }
}

/**
 * Success animation
 * Used for: order confirmations
 * Features: slight bounce (controlled, not cartoonish)
 */
export const successPop = {
  hidden: { 
    opacity: 0, 
    scale: 0.8 
  },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.34, 1.56, 0.64, 1] // Subtle bounce
    }
  }
}

/**
 * Error shake animation
 * Used for: failed orders, validation errors
 * Subtle shake (not aggressive)
 */
export const errorShake = {
  shake: {
    x: [-4, 4, -4, 4, 0],
    transition: {
      duration: 0.4,
      ease: "easeInOut"
    }
  }
}

/**
 * Glow pulse for active elements
 * Used for: submit buttons when processing
 */
export const glowPulse = {
  scale: [1, 1.02, 1],
  opacity: [1, 0.8, 1],
  transition: {
    duration: 1.2,
    repeat: Infinity,
    ease: "easeInOut"
  }
}

/**
 * Hover lift for cards
 * Subtle, confident elevation
 */
export const hoverLift = {
  rest: {
    y: 0,
    scale: 1
  },
  hover: {
    y: -2,
    scale: 1.01,
    transition: {
      duration: 0.25,
      ease: [0.22, 1, 0.36, 1]
    }
  }
}

/**
 * Button press animation
 * Micro-interaction for tactile feedback
 */
export const buttonPress = {
  scale: 0.98,
  transition: {
    duration: 0.1,
    ease: "easeOut"
  }
}

/**
 * Gradient shift animation
 * Used for: loading states, processing indicators
 */
export const gradientShift = {
  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: "linear"
  }
}

/**
 * Number counter animation
 * Used for: stat cards, balance updates
 */
export const numberCount = {
  opacity: [0.6, 1],
  scale: [0.95, 1],
  transition: {
    duration: 0.3,
    ease: [0.22, 1, 0.36, 1]
  }
}

/**
 * Tab switch animation
 * Used for: order type toggles
 */
export const tabSwitch = {
  type: 'spring',
  bounce: 0.2,
  duration: 0.6
}

/**
 * Prefers-reduced-motion safe variants
 * Fallback animations for accessibility
 */
export const reducedMotion = {
  hidden: { opacity: 0 },
  show: { 
    opacity: 1,
    transition: { duration: 0.15 }
  }
}

/**
 * Page transition (for future multi-page expansion)
 */
export const pageTransition = {
  initial: { 
    opacity: 0,
    x: 20
  },
  animate: { 
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1]
    }
  },
  exit: { 
    opacity: 0,
    x: -20,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1]
    }
  }
}

/**
 * Utility: Get animation variant based on user preference
 * Respects prefers-reduced-motion
 */
export const getMotionVariant = (normalVariant) => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return prefersReducedMotion ? reducedMotion : normalVariant
}
